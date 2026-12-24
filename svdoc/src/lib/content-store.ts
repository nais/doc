/**
 * ContentStore - Central singleton for managing all markdown content
 *
 * This module provides a centralized store for:
 * - Parsing and caching markdown files (including full tokens and attributes)
 * - Building navigation trees from the cached documents
 * - Managing tags and metadata
 * - File watching for development hot reload
 *
 * Files are processed once and cached. Navigation and page serving
 * both use this cache, avoiding duplicate file reads.
 */

import type { Token, TokensList } from "marked";
import { readFile, readdir, stat } from "node:fs/promises";
import { dirname, relative, resolve } from "node:path";
import { IGNORED_DIRECTORIES } from "./constants";
import {
	extractHeadingsFromTokens,
	extractSummaryFromTokens,
	stripMarkdownTokens,
	type Heading,
} from "./helpers/markdown-utils";
import type { LlmsDocument } from "./llms";
import { processLinks } from "./helpers/process-links";
import { stripBase, stripMarkdownSuffix, withBase } from "./helpers/urls";
import { readMarkdownFile, type Attributes } from "./markdown";
import { tagToSlug } from "./utils";

// Resolve the docs directory relative to project root
const DOCS_DIR = resolve(process.cwd(), "../docs");

// Environment variables for tenant-based filtering
// TENANT: the current tenant (e.g., "ssb", "nav")
// NOT_TENANT: exclusion tag with "not-" prefix (e.g., "not-ssb", "not-nav")
const TENANT = process.env.TENANT?.toLowerCase() || "nav";
const NOT_TENANT = process.env.NOT_TENANT?.toLowerCase() || "";

// Log levels: "debug" | "info" | "warn" | "error" | "none"
const LOG_LEVEL = process.env.CONTENT_STORE_LOG_LEVEL?.toLowerCase() || "info";

const LOG_LEVELS = { debug: 0, info: 1, warn: 2, error: 3, none: 4 };
const currentLogLevel = LOG_LEVELS[LOG_LEVEL as keyof typeof LOG_LEVELS] ?? LOG_LEVELS.info;

const log = {
	debug: (...args: unknown[]) => {
		if (currentLogLevel <= LOG_LEVELS.debug) console.log("[content-store]", ...args);
	},
	info: (...args: unknown[]) => {
		if (currentLogLevel <= LOG_LEVELS.info) console.log("[content-store]", ...args);
	},
	warn: (...args: unknown[]) => {
		if (currentLogLevel <= LOG_LEVELS.warn) console.warn("[content-store]", ...args);
	},
	error: (...args: unknown[]) => {
		if (currentLogLevel <= LOG_LEVELS.error) console.error("[content-store]", ...args);
	},
};

log.debug(`Tenant filtering: TENANT="${TENANT}", NOT_TENANT="${NOT_TENANT}"`);

/**
 * Check if a file should be included based on its conditional frontmatter.
 *
 * The conditional frontmatter is an array of strings that controls visibility:
 *
 * 1. Exclude from specific tenants:
 *    conditional: [not-test-nais, not-nav]
 *    - Excluded when NOT_TENANT matches a value in conditional
 *    - NOT_TENANT already includes the "not-" prefix (e.g., NOT_TENANT=not-ssb)
 *
 * 2. Include only for specific tenants:
 *    conditional: [tenant, nav, ssb]
 *    - The keyword "tenant" indicates this is a tenant-specific page
 *    - Only included if TENANT matches one of the listed values (nav, ssb, etc.)
 *
 * @param conditional - The conditional array from frontmatter
 * @param filePath - Optional file path for logging
 * @returns true if the file should be included, false if it should be excluded
 */
function shouldIncludeFile(conditional?: string[], filePath?: string): boolean {
	if (!conditional || conditional.length === 0) {
		return true;
	}

	const normalizedConditional = conditional.map((c) => c.toLowerCase());

	// Check for NOT_TENANT exclusion
	// NOT_TENANT already has the "not-" prefix (e.g., "not-ssb")
	// Exclude if the file's conditional array contains this value
	if (NOT_TENANT && normalizedConditional.includes(NOT_TENANT)) {
		log.debug(`Excluding "${filePath}" - matches NOT_TENANT="${NOT_TENANT}"`);
		return false;
	}

	// Check for tenant-specific inclusion
	// If the file has "tenant" in conditional, it's a tenant-specific page
	// Only include if TENANT is set and matches one of the other values
	if (normalizedConditional.includes("tenant")) {
		if (!TENANT) {
			// No TENANT set, exclude tenant-specific pages
			log.debug(`Excluding "${filePath}" - tenant-specific but no TENANT set`);
			return false;
		}
		// Check if TENANT matches any of the values (excluding "tenant" keyword itself)
		const allowedTenants = normalizedConditional.filter((c) => c !== "tenant");
		if (!allowedTenants.includes(TENANT)) {
			log.debug(
				`Excluding "${filePath}" - TENANT="${TENANT}" not in allowed list [${allowedTenants.join(", ")}]`,
			);
			return false;
		}
	}

	return true;
}

/**
 * Represents a parsed markdown document with all its metadata and content
 */
interface ContentDocument {
	/** Absolute file path */
	filePath: string;
	/** URL path (e.g., "/workloads/how-to/access") */
	urlPath: string;
	/** Whether this is a README.md file */
	isReadme: boolean;
	/** Document title (from frontmatter or first heading) */
	title: string;
	/** Optional description from frontmatter */
	description?: string;
	/** Tags from frontmatter */
	tags: string[];
	/** Items to hide (e.g., "toc", "navigation") */
	hide: string[];
	/** Whether an ancestor .pages file hides this document from navigation */
	hiddenFromNavigation: boolean;
	/** Extracted headings for search/TOC */
	headings: Heading[];
	/** Stripped content for search indexing */
	searchContent: string;
	/** Summary extracted from first paragraphs */
	summary?: string;
	/** Last modified time */
	mtime: number;
	/** Full parsed tokens for rendering */
	tokens: Token[] | TokensList;
	/** Full attributes from frontmatter */
	attributes: Attributes;
}

/**
 * Represents tag information with associated pages
 */
interface TagInfo {
	/** Original tag name */
	name: string;
	/** URL-safe slug */
	slug: string;
	/** Number of pages with this tag */
	count: number;
}

/**
 * Represents a page associated with a tag
 */
interface TaggedPage {
	title: string;
	path: string;
	description?: string;
	summary?: string;
}

/**
 * Navigation item in the sidebar tree
 */
export interface NavItem {
	deprecated?: boolean;
	title: string;
	href: string;
	children?: NavItem[];
	hasContent: boolean;
}

/**
 * Flatten navigation into document paths. Directory README pages are included
 * through `hasContent`; the set prevents an explicitly listed README from
 * appearing again as a child entry.
 */
export function navigationDocumentPaths(items: NavItem[]): string[] {
	const paths: string[] = [];
	const seen = new Set<string>();

	const visit = (entries: NavItem[]) => {
		for (const item of entries) {
			if (item.hasContent) {
				const path = stripBase(item.href).replace(/\/+$/, "") || "/";
				if (!seen.has(path)) {
					seen.add(path);
					paths.push(path);
				}
			}
			if (item.children) visit(item.children);
		}
	};

	visit(items);
	return paths;
}

/**
 * Return navigation-visible documents in sidebar order. Documents that do not
 * have a navigation item are appended by URL path so an accidental `.pages`
 * omission cannot make otherwise visible documentation disappear.
 */
export function orderLlmsFullDocuments(
	documents: LlmsDocument[],
	navigation: NavItem[],
): LlmsDocument[] {
	const byPath = new Map(documents.map((document) => [document.urlPath, document]));
	const seen = new Set<string>();
	const ordered: LlmsDocument[] = [];
	const add = (document: LlmsDocument | undefined) => {
		if (
			!document ||
			document.hiddenFromNavigation ||
			document.hide.includes("navigation") ||
			seen.has(document.urlPath)
		)
			return;
		seen.add(document.urlPath);
		ordered.push(document);
	};

	for (const path of navigationDocumentPaths(navigation)) {
		add(byPath.get(path));
	}

	for (const document of [...documents].sort((a, b) => a.urlPath.localeCompare(b.urlPath))) {
		add(document);
	}
	return ordered;
}

/**
 * .pages file structure
 */
interface PagesFile {
	nav?: (string | Record<string, string>)[];
	hide?: boolean;
	title?: string;
	/**
	 * Section-level tenant gating, using the same semantics as per-page
	 * frontmatter `conditional` (see {@link shouldIncludeFile}). When present on
	 * a directory's `.pages`, it gates the entire subtree (all pages and nav
	 * entries) for the current tenant.
	 */
	conditional?: string[];
}

/**
 * Convert a disk path under the docs directory to a URL path (no `BASE_PATH`,
 * no trailing slash, no anchor) and report whether the source file is a
 * `README.md` (which affects how relative links are resolved on that page).
 *
 * Lives in the content store rather than `helpers/urls.ts` so the latter
 * stays browser-safe (no `node:path`).
 */
function filePathToUrlPath(
	filePath: string,
	docsDir: string,
): { urlPath: string; isReadme: boolean } {
	const relativePath = filePath.startsWith(docsDir)
		? filePath.slice(docsDir.length)
		: relative(docsDir, filePath);

	const isReadme = /\/README\.md$/i.test(filePath) || relativePath.toLowerCase() === "readme.md";

	const withLeadingSlash = relativePath.startsWith("/") ? relativePath : "/" + relativePath;
	const urlPath = stripMarkdownSuffix(withLeadingSlash).replace(/\/+/g, "/") || "/";

	return { urlPath, isReadme };
}

/**
 * Convert a filename or directory name to a title
 */
function filenameToTitle(name: string): string {
	const baseName = stripMarkdownSuffix(name);

	if (baseName.toLowerCase() === "readme") {
		return "Overview";
	}

	return baseName
		.split("-")
		.map((word) => word.charAt(0).toUpperCase() + word.slice(1))
		.join(" ");
}

/**
 * The main ContentStore class - singleton for managing all content
 */
class ContentStore {
	private documents: Map<string, ContentDocument> = new Map();
	private documentsByUrlPath: Map<string, ContentDocument> = new Map();
	private navigation: NavItem[] | null = null;
	private tags: Map<string, TagInfo> = new Map();
	private tagPages: Map<string, TaggedPage[]> = new Map();
	private allPaths: string[] | null = null;
	private initialized = false;
	private initializing: Promise<void> | null = null;

	/**
	 * Initialize the store by scanning all markdown files
	 */
	async initialize(): Promise<void> {
		// Prevent multiple simultaneous initializations
		if (this.initializing) {
			return this.initializing;
		}

		if (this.initialized) {
			return;
		}

		this.initializing = this.doInitialize();
		await this.initializing;
		this.initializing = null;
	}

	private async doInitialize(): Promise<void> {
		const startTime = Date.now();
		log.info("Initializing...");

		// Clear existing data
		this.documents.clear();
		this.documentsByUrlPath.clear();
		this.tags.clear();
		this.tagPages.clear();
		this.navigation = null;
		this.allPaths = null;

		// Scan all markdown files
		const files = await this.findMarkdownFiles(DOCS_DIR);
		log.debug(`Found ${files.length} markdown files`);

		// Process files in parallel for faster initialization
		await Promise.all(files.map((filePath) => this.processFile(filePath)));

		// Build derived data
		this.buildTagsIndex();
		this.navigation = await this.buildNavigation();

		this.initialized = true;
		log.info(`Initialized in ${Date.now() - startTime}ms with ${this.documents.size} documents`);
	}

	/**
	 * Invalidate a specific file (called when file changes)
	 */
	async invalidateFile(filePath: string): Promise<void> {
		const absolutePath = resolve(filePath);

		// Find and remove old document
		const oldDoc = this.documents.get(absolutePath);
		if (oldDoc) {
			this.documentsByUrlPath.delete(oldDoc.urlPath);
		}
		this.documents.delete(absolutePath);

		// Re-process the file
		try {
			await this.processFile(absolutePath);
		} catch {
			// File might have been deleted
			this.documents.delete(absolutePath);
		}

		// Rebuild derived data
		this.buildTagsIndex();
		this.navigation = await this.buildNavigation();
		this.allPaths = null;
	}

	/**
	 * Invalidate all content (full rebuild)
	 */
	async invalidateAll(): Promise<void> {
		this.initialized = false;
		await this.initialize();
	}

	/**
	 * Process a single markdown file and add it to the cache
	 */
	private async processFile(filePath: string): Promise<void> {
		try {
			const fileStat = await stat(filePath);
			const { urlPath, isReadme } = filePathToUrlPath(filePath, DOCS_DIR);
			const { tokens: rawTokens, attributes } = await readMarkdownFile(filePath);

			// Rewrite all `.md` hrefs to clean site URLs. This is the single
			// place where the page's URL context is joined with the parsed
			// markdown tree — keep it here so the markdown parser stays
			// URL-agnostic.
			const tokens = processLinks(rawTokens, urlPath, isReadme);

			// Check if file should be included based on conditional frontmatter
			if (!shouldIncludeFile(attributes.conditional, filePath)) {
				return;
			}

			const title = attributes.title || "Untitled";
			const headings = extractHeadingsFromTokens(tokens);
			const searchContent = stripMarkdownTokens(tokens).slice(0, 10000);
			const summary = extractSummaryFromTokens(tokens);

			const doc: ContentDocument = {
				filePath,
				urlPath,
				isReadme,
				title,
				description: attributes.description,
				tags: attributes.tags || [],
				hide: attributes.hide || [],
				hiddenFromNavigation: await this.isHiddenFromNavigation(filePath),
				headings,
				searchContent,
				summary,
				mtime: fileStat.mtimeMs,
				tokens,
				attributes,
			};

			this.documents.set(filePath, doc);
			this.documentsByUrlPath.set(urlPath, doc);
		} catch (err) {
			log.warn(`Failed to process markdown file ${filePath}:`, err);
		}
	}

	/**
	 * Build the tags index from all documents
	 */
	private buildTagsIndex(): void {
		this.tags.clear();
		this.tagPages.clear();

		for (const doc of this.documents.values()) {
			for (const tag of doc.tags) {
				const slug = tagToSlug(tag);

				// Update tag count
				const existing = this.tags.get(slug);
				if (existing) {
					existing.count++;
				} else {
					this.tags.set(slug, { name: tag, slug, count: 1 });
				}

				// Add page to tag
				const pages = this.tagPages.get(slug) || [];
				pages.push({
					title: doc.title,
					path: withBase(doc.urlPath),
					description: doc.description,
					summary: doc.summary,
				});
				this.tagPages.set(slug, pages);
			}
		}

		// Sort pages within each tag
		for (const pages of this.tagPages.values()) {
			pages.sort((a, b) => a.title.localeCompare(b.title));
		}
	}

	/**
	 * Recursively find all markdown files
	 */
	private async findMarkdownFiles(dirPath: string): Promise<string[]> {
		const files: string[] = [];

		// Section-level tenant gating. A directory's `.pages` may carry a
		// `conditional` (e.g. `conditional: [tenant, nav]`) that gates the whole
		// subtree for the current tenant — mirroring the mkdocs-awesome-nav
		// `.pages` contract and the per-page frontmatter `conditional`. If it
		// doesn't match the current tenant, skip the entire directory so its
		// pages never enter the store (which in turn drops them from navigation
		// and prerendering). Checked per directory as we recurse, so nested
		// `.pages` conditionals are honoured too.
		const dirPages = await this.readPagesFile(dirPath);
		if (!shouldIncludeFile(dirPages?.conditional, dirPath)) {
			log.debug(`Excluding directory "${dirPath}" - .pages conditional excludes current tenant`);
			return files;
		}

		try {
			const entries = await readdir(dirPath, { withFileTypes: true });

			for (const entry of entries) {
				if (entry.name.startsWith(".")) continue;
				if (IGNORED_DIRECTORIES.has(entry.name.toLowerCase())) continue;

				const fullPath = `${dirPath}/${entry.name}`;

				if (entry.isDirectory()) {
					const subFiles = await this.findMarkdownFiles(fullPath);
					files.push(...subFiles);
				} else if (entry.name.endsWith(".md")) {
					files.push(fullPath);
				}
			}
		} catch (err) {
			log.warn(`Failed to scan directory ${dirPath}:`, err);
		}

		return files;
	}

	// ============ Public API ============

	/**
	 * Get all documents
	 */
	async getAllDocuments(): Promise<ContentDocument[]> {
		await this.initialize();
		return Array.from(this.documents.values());
	}

	/**
	 * Get a document by its URL path
	 */
	async getDocumentByPath(urlPath: string): Promise<ContentDocument | undefined> {
		await this.initialize();

		// Normalize the path
		const normalizedPath = urlPath.startsWith("/") ? urlPath : `/${urlPath}`;
		return this.documentsByUrlPath.get(normalizedPath);
	}

	/**
	 * Get a document by its file path
	 */
	async getDocumentByFilePath(filePath: string): Promise<ContentDocument | undefined> {
		await this.initialize();
		return this.documents.get(resolve(filePath));
	}

	/**
	 * Get parsed markdown content for a URL path
	 * Returns the cached tokens and attributes directly from the store
	 */
	async getContent(
		urlPath: string,
	): Promise<{ tokens: Token[] | TokensList; attributes: Attributes } | null> {
		await this.initialize();

		const doc = await this.getDocumentByPath(urlPath);
		if (!doc) return null;

		return {
			tokens: doc.tokens,
			attributes: doc.attributes,
		};
	}

	/**
	 * Get all tags with their counts
	 */
	async getAllTags(): Promise<TagInfo[]> {
		await this.initialize();
		return Array.from(this.tags.values()).sort((a, b) => a.name.localeCompare(b.name));
	}

	/**
	 * Get a tag by its slug
	 */
	async getTag(slug: string): Promise<TagInfo | undefined> {
		await this.initialize();
		return this.tags.get(slug);
	}

	/**
	 * Get all pages for a tag
	 */
	async getTagPages(slug: string): Promise<TaggedPage[]> {
		await this.initialize();
		return this.tagPages.get(slug) || [];
	}

	/**
	 * Get the navigation tree
	 */
	async getNavigation(): Promise<NavItem[]> {
		await this.initialize();
		return this.navigation || [];
	}

	/**
	 * Get all URL paths for static site generation
	 */
	async getAllPaths(): Promise<string[]> {
		await this.initialize();

		if (this.allPaths) {
			return this.allPaths;
		}

		const navigation = await this.getNavigation();
		const paths = this.extractPaths(navigation);

		// Add root path if we have a root document
		if (this.documentsByUrlPath.has("/")) {
			paths.unshift("");
		}

		this.allPaths = paths;
		return this.allPaths;
	}

	/**
	 * Get every routable document's Markdown route. Unlike HTML page entries,
	 * this deliberately includes pages hidden from navigation: `hide:
	 * [navigation]` hides a sidebar item, not the document itself.
	 */
	async getMarkdownPaths(): Promise<string[]> {
		await this.initialize();
		return Array.from(this.documentsByUrlPath.values())
			.filter((document) => !document.hiddenFromNavigation)
			.map((document) => (document.urlPath === "/" ? "index" : document.urlPath.slice(1)))
			.sort();
	}

	/**
	 * Get documents for llms-full.txt in navigation order. Pages that are
	 * visible but absent from navigation (for example, because a `.pages`
	 * entry was accidentally omitted) follow in URL-path order, making the
	 * fallback deterministic while retaining discoverability.
	 */
	async getLlmsFullDocuments(): Promise<LlmsDocument[]> {
		await this.initialize();
		return orderLlmsFullDocuments(
			Array.from(this.documentsByUrlPath.values()),
			this.navigation ?? [],
		);
	}

	/** Get all tenant-visible documents for llms.txt curation. */
	async getLlmsDocuments(): Promise<LlmsDocument[]> {
		await this.initialize();
		return Array.from(this.documentsByUrlPath.values());
	}

	/**
	 * Get search index data
	 */
	async getSearchIndex(): Promise<
		Array<{
			id: string;
			title: string;
			path: string;
			headings: Heading[];
			content: string;
		}>
	> {
		await this.initialize();

		const documents: Array<{
			id: string;
			title: string;
			path: string;
			headings: Heading[];
			content: string;
		}> = [];

		for (const doc of this.documents.values()) {
			// Skip hidden documents
			if (doc.hide.includes("navigation")) continue;

			documents.push({
				id: doc.filePath,
				title: doc.title,
				path: withBase(doc.urlPath),
				headings: doc.headings,
				content: doc.searchContent,
			});
		}

		return documents;
	}

	// ============ Navigation Building ============

	/**
	 * Extract paths from navigation items
	 */
	private extractPaths(items: NavItem[]): string[] {
		const paths: string[] = [];

		for (const item of items) {
			const path = stripBase(item.href).replace(/^\//, "");
			paths.push(path);

			if (item.children) {
				paths.push(...this.extractPaths(item.children));
			}
		}

		return paths;
	}

	/**
	 * Read and parse a .pages file
	 */
	private async readPagesFile(dirPath: string): Promise<PagesFile | null> {
		try {
			const { parse: parseYaml } = await import("yaml");
			const pagesPath = `${dirPath}/.pages`;
			const content = await readFile(pagesPath, "utf-8");
			return parseYaml(content) as PagesFile;
		} catch {
			return null;
		}
	}

	/**
	 * Get directory contents from filesystem
	 */
	private async getDirectoryContents(dirPath: string): Promise<string[]> {
		try {
			const entries = await readdir(dirPath, { withFileTypes: true });
			return entries
				.filter((entry) => {
					if (entry.name.startsWith(".")) return false;
					if (IGNORED_DIRECTORIES.has(entry.name.toLowerCase())) return false;
					return entry.isDirectory() || entry.name.endsWith(".md");
				})
				.map((entry) => entry.name)
				.sort();
		} catch {
			return [];
		}
	}

	/**
	 * `.pages` can hide a whole directory, including partials that remain
	 * routable by URL. Keep that distinction for llms-full.txt, whose fallback
	 * must include only documents omitted from navigation accidentally.
	 */
	private async isHiddenFromNavigation(filePath: string): Promise<boolean> {
		let directory = dirname(filePath);
		while (directory.startsWith(DOCS_DIR)) {
			const pagesFile = await this.readPagesFile(directory);
			if (pagesFile?.hide === true) return true;
			if (directory === DOCS_DIR) return false;
			directory = dirname(directory);
		}
		return false;
	}

	/**
	 * Check if a directory has a README.md that is included in the store
	 */
	private hasIncludedReadme(dirPath: string): boolean {
		const readmePath = `${dirPath}/README.md`;
		const document = this.documents.get(readmePath);
		return document !== undefined && !document.hide.includes("navigation");
	}

	/**
	 * Check if an item (file or directory) should be included in navigation
	 */
	private isItemIncluded(fullPath: string, isDir: boolean): boolean {
		if (isDir) {
			// A directory is included if it has any documents underneath it
			for (const doc of this.documents.values()) {
				if (doc.filePath.startsWith(fullPath + "/")) {
					return true;
				}
			}
			return false;
		} else {
			// A file is included if it's in the documents map
			const mdPath = fullPath.endsWith(".md") ? fullPath : `${fullPath}.md`;
			const document = this.documents.get(mdPath);
			return document !== undefined && !document.hide.includes("navigation");
		}
	}

	/**
	 * Get title for a path from the documents cache
	 */
	private getTitleForPath(fullPath: string): string | null {
		const mdPath = fullPath.endsWith(".md") ? fullPath : `${fullPath}.md`;
		const doc = this.documents.get(mdPath);
		return doc?.title || null;
	}

	/**
	 * Check if path is a directory
	 */
	private async isDirectory(path: string): Promise<boolean> {
		try {
			const s = await stat(path);
			return s.isDirectory();
		} catch {
			return false;
		}
	}

	/**
	 * Build the navigation tree from cached documents
	 */
	private async buildNavigation(): Promise<NavItem[]> {
		return this.buildNavForDirectory(DOCS_DIR);
	}

	/**
	 * Process a single navigation item
	 */
	private async processNavItem(
		dirPath: string,
		path: string,
		explicitTitle: string | null,
	): Promise<NavItem | null> {
		const fullPath = `${dirPath}/${path}`;
		const isDir = await this.isDirectory(fullPath);

		// Check if this item should be included
		if (!this.isItemIncluded(fullPath, isDir)) {
			return null;
		}

		// Check for hidden directory
		let dirPagesFile: PagesFile | null = null;
		if (isDir) {
			dirPagesFile = await this.readPagesFile(fullPath);
			if (dirPagesFile?.hide === true) {
				return null;
			}
		}

		let title = explicitTitle || filenameToTitle(path);

		if (isDir) {
			const children = await this.buildNavForDirectory(fullPath);
			const hasContent = this.hasIncludedReadme(fullPath);

			// If no children and no content, skip
			if (children.length === 0 && !hasContent) {
				return null;
			}

			// Resolve title in priority order:
			//   1. Explicit override from parent's nav entry
			//   2. The directory's own .pages `title:` field
			//   3. The h1 of the directory's README.md
			//   4. Fallback derived from the directory name
			if (!explicitTitle) {
				if (dirPagesFile?.title) {
					title = dirPagesFile.title;
				} else {
					const readmeTitle = this.getTitleForPath(`${fullPath}/README.md`);
					if (readmeTitle) {
						title = readmeTitle;
					}
				}
			}

			// Build URL path for this directory
			const urlPath = fullPath.slice(DOCS_DIR.length) || "/";

			return {
				title,
				href: withBase(urlPath),
				children: children.length > 0 ? children : undefined,
				deprecated: this.documents.get(`${fullPath}/README.md`)?.attributes.deprecated,
				hasContent,
			};
		} else {
			const mdPath = path.endsWith(".md") ? fullPath : `${fullPath}.md`;

			if (!explicitTitle) {
				const fileTitle = this.getTitleForPath(mdPath);
				if (fileTitle) {
					title = fileTitle;
				}
			}

			// Get URL path from document
			const doc = this.documents.get(mdPath);
			const urlPath = doc?.urlPath || filePathToUrlPath(mdPath, DOCS_DIR).urlPath;

			return {
				title,
				href: withBase(urlPath),
				deprecated: doc?.attributes.deprecated,
				hasContent: true,
			};
		}
	}

	/**
	 * Build navigation for a directory
	 */
	private async buildNavForDirectory(dirPath: string): Promise<NavItem[]> {
		const pagesFile = await this.readPagesFile(dirPath);
		const items: NavItem[] = [];

		if (pagesFile?.hide === true) {
			return [];
		}

		const nav = pagesFile?.nav;

		if (!nav) {
			// No .pages file - use directory contents
			const contents = await this.getDirectoryContents(dirPath);
			for (const name of contents) {
				if (name.toLowerCase() === "readme.md") continue;
				const item = await this.processNavItem(dirPath, name, null);
				if (item) items.push(item);
			}
			return items;
		}

		// Process .pages nav entries
		const explicitPaths = new Set<string>();

		for (const entry of nav) {
			if (
				entry === "..." ||
				entry === "" ||
				(typeof entry === "object" && Object.keys(entry)[0] === "")
			) {
				continue;
			}
			const path = typeof entry === "string" ? entry : Object.values(entry)[0];
			explicitPaths.add(path);
			explicitPaths.add(stripMarkdownSuffix(path));
		}

		for (const entry of nav) {
			if (entry === "" || (typeof entry === "object" && Object.keys(entry)[0] === "")) {
				continue;
			}

			if (entry === "...") {
				// Include all non-explicit items
				const allContents = await this.getDirectoryContents(dirPath);

				for (const name of allContents) {
					const nameWithoutExt = stripMarkdownSuffix(name);
					if (explicitPaths.has(name) || explicitPaths.has(nameWithoutExt)) continue;
					if (name.toLowerCase() === "readme.md") continue;

					const item = await this.processNavItem(dirPath, name, null);
					if (item) items.push(item);
				}
				continue;
			}

			let title: string | null = null;
			let path: string;

			if (typeof entry === "string") {
				path = entry;
			} else {
				const key = Object.keys(entry)[0];
				title = key;
				path = entry[key];
			}

			if ((path === "README.md" || path.toLowerCase() === "readme.md") && !title) {
				continue;
			}

			const item = await this.processNavItem(dirPath, path, title);
			if (item) items.push(item);
		}

		return items;
	}
}

// Use globalThis to ensure singleton is shared across all module contexts
// This is necessary because Vite plugin and SvelteKit server may have different module instances
const CONTENT_STORE_KEY = Symbol.for("nais-doc-content-store");

function getContentStore(): ContentStore {
	const globalAny = globalThis as unknown as { [key: symbol]: ContentStore };
	if (!globalAny[CONTENT_STORE_KEY]) {
		globalAny[CONTENT_STORE_KEY] = new ContentStore();
	}
	return globalAny[CONTENT_STORE_KEY];
}

// Export singleton instance
export const contentStore = getContentStore();
