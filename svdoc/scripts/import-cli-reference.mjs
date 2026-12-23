import { mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { renderReference } from "../src/lib/cli-reference.ts";

const [jsonFile, tag, revision, sourceDir] = process.argv.slice(2);
if (
	!jsonFile ||
	!sourceDir ||
	!/^(local|v\d+\.\d+\.\d+)$/.test(tag) ||
	!/^[0-9a-f]{40}$/.test(revision)
) {
	throw new Error(
		"Usage: node svdoc/scripts/import-cli-reference.mjs <cli.json> <tag|local> <sha> <cli-docs-directory>",
	);
}

const cliDocsDir = fileURLToPath(new URL("../../docs/operate/cli/", import.meta.url));
const referenceDir = join(cliDocsDir, "reference");
const [json, index, intro] = await Promise.all([
	readFile(jsonFile, "utf8"),
	readFile(join(sourceDir, "_index.md"), "utf8"),
	readFile(join(sourceDir, "_configuration.md"), "utf8"),
]);
if (!index.startsWith("# ") || !intro.startsWith("# ")) throw new Error("Missing CLI page heading");
const pages = renderReference(JSON.parse(json), intro, tag, revision);

async function update(file, content) {
	const existing = await readFile(file, "utf8").catch((error) => {
		if (error.code !== "ENOENT") throw error;
	});
	if (existing === content) return;
	await mkdir(dirname(file), { recursive: true });
	await writeFile(file, content);
}

// Only trigger Vite reloads for pages that actually changed.
await update(
	join(cliDocsDir, "README.md"),
	`<!-- Imported from nais/cli docs/_index.md. Edit the upstream file. -->\n\n${index.trim()}\n`,
);
for (const [path, content] of pages) await update(join(cliDocsDir, path), content);
for (const path of await readdir(referenceDir, { recursive: true })) {
	if (path.endsWith(".md") && !pages.has(`reference/${path.replaceAll("\\", "/")}`))
		await rm(join(referenceDir, path));
}
