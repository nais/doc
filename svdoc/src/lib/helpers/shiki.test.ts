import { expect, it } from "vitest";
import { highlightCodeDual } from "./shiki";

it.each([
	["bash", "source <(nais completion bash)"],
	["zsh", "source <(nais completion zsh)"],
	["fish", "nais completion fish | source"],
	["powershell", "scoop install nais-cli"],
])("highlights %s commands in both themes", async (language, command) => {
	const { html } = await highlightCodeDual(command, language);
	expect(html).toMatch(/<span style="--shiki-light:[^;]+;--shiki-dark:/);
});
