// Version 1 of the naistrix clidoc export. Ignore additional fields.
interface Flag {
	name: string;
	shorthand?: string;
	type: string;
	description?: string;
}

interface Argument {
	name: string;
	description?: string;
	repeatable?: boolean;
	sensitive?: boolean;
	choices?: string[];
	dynamicChoices?: boolean;
	choicesCaseInsensitive?: boolean;
	autoCompleteExtensions?: string[];
}

interface Command {
	name: string;
	fullName: string;
	title: string;
	synopsis: string;
	description?: string;
	aliases?: string[];
	topLevelAliases?: string[];
	wizard?: string;
	arguments?: Argument[];
	flags?: Flag[];
	inheritedFlags?: Flag[];
	examples?: { description?: string; command: string }[];
	commands?: Command[];
	deprecation?: { replacement?: string[]; dynamicReplacement?: boolean };
}

interface Document {
	schemaVersion: number;
	name: string;
	commands: Command[];
	configuration: {
		defaultsCommand: string;
		keys: { name: string; title: string; description?: string }[];
	};
}

function text(value: string, field: string) {
	if (typeof value !== "string" || !value.trim()) throw new Error(`Missing CLI ${field}`);
	return value.trim();
}

function section(title: string, lines: string[]) {
	return lines.length ? `## ${title}\n\n${lines.join("\n")}` : "";
}

function flags(title: string, items: Flag[] = []) {
	return section(
		title,
		items.map((flag) => {
			const short = flag.shorthand ? `\`-${flag.shorthand}\`, ` : "";
			const name = text(flag.name, "flag name");
			const description = flag.description?.trim().replaceAll(/\n(?=.)/g, "\n    ") || "—";
			return `${short}\`--${name}\` (\`${text(flag.type, "flag type")}\`)\n:   ${description}\n`;
		}),
	).trimEnd();
}

function tableCell(value: string) {
	return value.trim().replaceAll(/\r?\n/g, " ").replaceAll("|", "\\|");
}

function argumentTable(args: Argument[] = []) {
	const rows = args.map((arg) => {
		const name = text(arg.name, "argument name").toUpperCase();
		const labels = [arg.repeatable && "*Repeatable*", arg.sensitive && "*Sensitive*"].filter(
			Boolean,
		);
		const details = [arg.description?.trim() ?? ""];
		if (arg.choices?.length) {
			const choices = arg.choices.map((choice) => `\`${choice}\``).join(", ");
			details.push(
				`Allowed values: ${choices}${arg.choicesCaseInsensitive ? " (case-insensitive)" : ""}`,
			);
		} else if (arg.dynamicChoices && arg.choicesCaseInsensitive) {
			details.push("Case-insensitive");
		} else if (arg.dynamicChoices && !arg.description) {
			details.push("The CLI looks up valid values at runtime");
		}
		if (arg.autoCompleteExtensions?.length) {
			const extensions = arg.autoCompleteExtensions.map((ext) => `\`.${ext}\``).join(", ");
			details.push(`Shell completion suggests files ending in ${extensions}`);
		}
		const description = details.filter(Boolean).map(tableCell).join("<br>");
		return { name: [`\`${name}\``, ...labels].join(" "), description, labelled: labels.length > 0 };
	});
	// The synopsis already lists positional arguments that have no additional metadata.
	if (!rows.some((row) => row.description || row.labelled)) return "";
	return section("Arguments", [
		"| Argument | Description |",
		"| --- | --- |",
		...rows.map(({ name, description }) => `| ${name} | ${description || "—"} |`),
	]);
}

function commandTable(commands: Command[], prefix = "") {
	if (!commands.length) return [];
	return [
		"| Command | Description |",
		"| --- | --- |",
		...commands.map((cmd) => {
			const status = cmd.deprecation ? " *:octicons-alert-16: Deprecated*" : "";
			const title = tableCell(cmd.title);
			return `| [\`${cmd.fullName}\`](${prefix}${cmd.name}/README.md)${status} | ${title} |`;
		}),
	];
}

function warning(cmd: Command, commands: Command[]) {
	const args = cmd.deprecation?.replacement;
	const heading = '!!! warning "Deprecated command"\n    ';
	if (cmd.deprecation?.dynamicReplacement)
		return heading + "The CLI determines the replacement when you run this command.";
	if (!args?.length) return heading + "This command is deprecated.";
	// Replacement arguments may include flags or values after the command path.
	const path: string[] = [];
	for (const arg of args) {
		const next = commands.find((candidate) => candidate.name === arg);
		if (!next) break;
		path.push(next.name);
		commands = next.commands ?? [];
	}
	const label = `\`nais ${args.join(" ")}\``;
	const root = "../".repeat(cmd.fullName.split(" ").length - 1);
	const replacement = path.length ? `[${label}](${root}${path.join("/")}/README.md)` : label;
	return `${heading}Use ${replacement} instead.`;
}

function renderCommand(cmd: Command, parent: string, commands: Command[]) {
	const aliases = [
		...(cmd.aliases ?? []).map((alias) => `${parent} ${alias}`),
		...(cmd.topLevelAliases ?? []).map((alias) => `nais ${alias}`),
	];
	const examples = (cmd.examples ?? []).map((example) => {
		const description = example.description?.trim().replaceAll("\n", "\n# ");
		return `${description ? `# ${description}\n` : ""}${text(example.command, "example command")}`;
	});
	return (
		[
			cmd.deprecation && "---\ndeprecated: true\n---",
			`# ${cmd.fullName}`,
			cmd.deprecation && warning(cmd, commands),
			`\`\`\`shell\n${text(cmd.synopsis, "synopsis")}\n\`\`\``,
			cmd.description?.trim() || cmd.title,
			section(
				"Aliases",
				aliases.map((alias) => `- \`${alias}\``),
			),
			cmd.wizard && `## Interactive wizard\n\n${cmd.wizard.trim()}`,
			section("Available commands", commandTable(cmd.commands ?? [])),
			argumentTable(cmd.arguments),
			flags("Options", cmd.flags),
			flags("Inherited options", cmd.inheritedFlags),
			examples.length > 0 && `## Examples\n\n\`\`\`bash\n${examples.join("\n\n")}\n\`\`\``,
		]
			.filter(Boolean)
			.join("\n\n") + "\n"
	);
}

// Render and validate the complete export before changing any files on disk.
export function renderReference(doc: Document, intro: string, tag: string, revision: string) {
	if (doc.schemaVersion !== 1 || doc.name !== "nais") throw new Error("Unsupported CLI export");
	if (!Array.isArray(doc.commands) || !doc.commands.length) throw new Error("Missing CLI commands");
	const pages = new Map<string, string>();
	function visit(commands: Command[], parent: string, prefix: string) {
		if (!Array.isArray(commands)) throw new Error(`Invalid commands under ${parent}`);
		for (const cmd of commands) {
			const path = `${prefix}${cmd.name}/README.md`;
			if (
				typeof cmd.name !== "string" ||
				!/^[a-z0-9-]+$/.test(cmd.name) ||
				cmd.fullName !== `${parent} ${cmd.name}` ||
				pages.has(path)
			) {
				throw new Error(`Invalid or duplicate CLI command: ${cmd.fullName}`);
			}
			text(cmd.title, "command title");
			pages.set(path, renderCommand(cmd, parent, doc.commands));
			visit(cmd.commands ?? [], cmd.fullName, `${prefix}${cmd.name}/`);
		}
	}
	visit(doc.commands, doc.name, "reference/");
	if (!Array.isArray(doc.configuration?.keys)) throw new Error("Missing CLI configuration keys");
	const defaults = doc.commands.find((cmd) => cmd.fullName === doc.configuration.defaultsCommand);
	if (!defaults?.commands?.length) throw new Error("Missing CLI defaults commands");
	const keys = doc.configuration.keys.map((key) =>
		[`### ${text(key.name, "key name")}`, text(key.title, "key title"), key.description?.trim()]
			.filter(Boolean)
			.join("\n\n"),
	);
	pages.set(
		"configuration.md",
		[
			intro.trim(),
			section(
				"Managing configuration",
				commandTable(defaults.commands, `reference/${defaults.name}/`),
			),
			section(
				"Configuration keys",
				keys.map((key) => `${key}\n`),
			).trimEnd(),
		]
			.filter(Boolean)
			.join("\n\n") + "\n",
	);
	const source =
		tag === "local"
			? "Local preview"
			: `[nais ${tag} :octicons-link-external-16:](https://github.com/nais/cli/releases/tag/${tag})`;
	pages.set(
		"reference/README.md",
		`# CLI commands\n\n${source} · [\`${revision.slice(0, 12)}\`:octicons-link-external-16:](https://github.com/nais/cli/commit/${revision})\n\n${commandTable(doc.commands).join("\n")}\n`,
	);
	return pages;
}
