import { describe, expect, it } from "vitest";
import { renderReference } from "./cli-reference";

const doc = {
	schemaVersion: 1,
	name: "nais",
	commands: [
		{
			name: "defaults",
			fullName: "nais defaults",
			title: "Settings",
			synopsis: "nais defaults COMMAND",
			commands: [
				{
					name: "list",
					fullName: "nais defaults list",
					title: "List settings",
					synopsis: "nais defaults list",
					aliases: ["ls"],
					topLevelAliases: ["settings"],
					wizard: "Start the wizard.",
					flags: [{ name: "all", shorthand: "a", type: "bool", description: "Show all\nsettings" }],
					inheritedFlags: [{ name: "team", type: "string", description: "Team name" }],
					examples: [{ description: "Show all", command: "nais defaults list --all" }],
				},
				{
					name: "old",
					fullName: "nais defaults old",
					title: "Old",
					synopsis: "nais defaults old",
					deprecation: { replacement: ["defaults", "list"] },
				},
			],
		},
	],
	configuration: {
		defaultsCommand: "nais defaults",
		keys: [{ name: "team", title: "Default team", description: "Use `--team`." }],
	},
};

describe("CLI reference", () => {
	it("renders the command tree and configuration with relative Markdown links", () => {
		const pages = renderReference(doc, "# Configuration", "v12.5.0");
		expect(pages.get("reference/README.md")).toContain("Nais CLI **v12.5.0**");
		expect(pages.get("reference/README.md")).toContain(
			"https://github.com/nais/cli/releases/latest",
		);
		expect(pages.get("reference/README.md")).toContain(
			"| [`nais defaults`](defaults/README.md) | Settings |",
		);
		expect(pages.has("reference/configuration.md")).toBe(false);
		expect(pages.get("configuration.md")).toContain("(reference/defaults/list/README.md)");
		expect(pages.get("configuration.md")).toContain("### team\n\nDefault team\n\nUse `--team`.");
		expect(pages.get("reference/defaults/README.md")).toContain(
			'```bash title="Usage"\nnais defaults COMMAND\n```',
		);
		expect(pages.get("reference/defaults/README.md")).toContain("(list/README.md)");
		const page = pages.get("reference/defaults/list/README.md");
		for (const value of [
			"nais defaults ls",
			"nais settings",
			"Start the wizard.",
			"`-a`, `--all` (`bool`)\n:   Show all\n    settings",
			"`--team`",
			"nais defaults list --all",
		])
			expect(page).toContain(value);
	});

	it("marks deprecated commands in navigation and lists and links their replacements", () => {
		const pages = renderReference(doc, "# Configuration", "local");
		const page = pages.get("reference/defaults/old/README.md");
		expect(page).toContain("---\ndeprecated: true\n---");
		expect(page).toContain("Use [`nais defaults list`](../../defaults/list/README.md) instead.");
		expect(pages.get("reference/defaults/README.md")).toContain(
			"[`nais defaults old`](old/README.md) *:octicons-alert-16: Deprecated*",
		);
		expect(pages.has("reference/defaults/.pages")).toBe(false);
		expect(pages.get("reference/README.md")).toContain("Local preview");
		expect(pages.get("reference/README.md")).not.toContain("releases/latest");
	});

	it("links replacement commands with arguments and skips unresolved links", () => {
		const old = { name: "legacy", fullName: "nais legacy", title: "Old", synopsis: "nais legacy" };
		for (const [replacement, expected] of [
			[["defaults", "list", "--all"], "[`nais defaults list --all`](../defaults/list/README.md)"],
			[["unknown"], "`nais unknown`"],
		] as [string[], string][]) {
			const commands = [...doc.commands, { ...old, deprecation: { replacement } }];
			const pages = renderReference({ ...doc, commands }, "# Configuration", "local");
			expect(pages.has("reference/.pages")).toBe(false);
			expect(pages.get("reference/legacy/README.md")).toContain(`Use ${expected} instead.`);
		}
	});

	it("does not guess a replacement when the CLI chooses one at runtime", () => {
		const defaults = doc.commands[0];
		const old = { ...defaults.commands[1], deprecation: { dynamicReplacement: true } };
		const commands = [{ ...defaults, commands: [defaults.commands[0], old] }];
		const pages = renderReference({ ...doc, commands }, "# Configuration", "local");
		expect(pages.get("reference/defaults/old/README.md")).toContain(
			"The CLI determines the replacement",
		);
	});

	it("documents positional arguments in order with choices and completion hints", () => {
		const cmd = {
			name: "apply",
			fullName: "nais apply",
			title: "Apply",
			synopsis: "nais apply MODE FILE",
			arguments: [
				{
					name: "mode",
					description: "Use test | live",
					choices: ["test", "live"],
					choicesCaseInsensitive: true,
				},
				{
					name: "file",
					description: "Manifest",
					autoCompleteExtensions: ["yaml", "yml"],
					repeatable: true,
					sensitive: true,
				},
			],
		};
		const pages = renderReference(
			{ ...doc, commands: [...doc.commands, cmd] },
			"# Configuration",
			"local",
		);
		expect(pages.get("reference/apply/README.md")).toContain(
			[
				"## Arguments",
				"",
				"| Argument | Description |",
				"| --- | --- |",
				"| `MODE` | Use test \\| live<br>Allowed values: `test`, `live` (case-insensitive) |",
				"| `FILE` *Repeatable* *Sensitive* | Manifest<br>Shell completion suggests files ending in `.yaml`, `.yml` |",
			].join("\n"),
		);
		expect(pages.get("reference/defaults/README.md")).not.toContain("## Arguments");
	});

	it("rejects unsupported, empty, duplicate and unsafe exports", () => {
		const cmd = doc.commands[0];
		for (const invalid of [
			{ ...doc, schemaVersion: 2 },
			{ ...doc, commands: [] },
			{ ...doc, configuration: { ...doc.configuration, defaultsCommand: "nais missing" } },
			{ ...doc, commands: [{ ...cmd, commands: [] }] },
			{ ...doc, commands: [cmd, cmd] },
			{ ...doc, commands: [cmd, { ...cmd, name: "../other", fullName: "nais ../other" }] },
		])
			expect(() => renderReference(invalid, "# Configuration", "local")).toThrow();
	});
});
