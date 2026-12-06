# Spec-Driven AI

Install skills for Codex and Claude Code from Matt Pocock, Lauren Tan's PStack, and Google Chrome's Modern Web Guidance.

## Install

Run this from your project's directory with Node.js 22 or later and Git.

```sh
npx --allow-git=root github:AhmedShura/spec-driven-ai install
```

Choose Codex, Claude Code, or both. Default skills start checked. Type to filter the list, press Space to check or uncheck any skill, and press Enter to review your choices.

npm 12 needs `--allow-git=root` to fetch the installer from GitHub. You can omit it if your npm version already allows Git packages. [npm configuration](https://docs.npmjs.com/cli/using-npm/config/#allow-git)

## Supported harnesses

| Installer option | Project skill folder | Harnesses that read it |
| --- | --- | --- |
| Codex | `.agents/skills/` | [Codex](https://learn.chatgpt.com/docs/build-skills#where-codex-loads-local-skills), [Cursor](https://forum.cursor.com/t/cursor-agent-skills-in-agents-skills/161142/13), [Gemini CLI](https://geminicli.com/docs/cli/skills/#discovery-tiers), [GitHub Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-skills), [OpenCode](https://opencode.ai/docs/skills), [Amp](https://ampcode.com/docs/customize/skills), [Pi](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/docs/skills.md#add-it-to-pi), [Grok Build Agents Window](https://docs.grok.com/build/agents-window/skills#where-each-surface-looks-for-skills), [Devin Local](https://docs.devin.ai/desktop/devin-local/customizations#skill-scopes) |
| Claude Code | `.claude/skills/` | [Claude Code](https://code.claude.com/docs/en/skills) |

Choose **Codex** to install one copy for the harnesses listed under `.agents/skills/`. Some skills require harness-specific tools or plugins.

## Default skills

| Source | Default skills |
| --- | --- |
| Matt Pocock | `codebase-design`, `domain-modeling`, `grill-me`, `improve-codebase-architecture`, `retro`, `wait-what` |
| Lauren Tan's PStack | `bro`, `create-verification-skill`, `maintain-verification-skill`, `recall`, `show-me-your-work`, `unslop` |
| Google Chrome | `modern-web-guidance` |

## Optional skills

The remaining Matt Pocock and PStack skills and the `specs` skill start unchecked. Select any of them in the picker. Check each skill's instructions for agent or plugin requirements.

## How installation works

`npx` runs the installer from this repo. After you confirm the preview, it downloads GitHub archives at the commits in the catalog and extracts only the selected skills, their dependencies, and licenses. The `specs` skill comes with the installer. [Installer](installer/cli.mjs) · [Catalog](installer/catalog.mjs)

```mermaid
---
config:
  flowchart:
    wrappingWidth: 300
---
flowchart TD
    Run["npx runs the installer"] --> Review["Choose skills and review changes"]
    Review -->|Confirm| Prepare["Prepare selected skills in a temporary folder"]
    Sources["Skill sources<br/>Pinned GitHub archives<br/>Matt Pocock's skills · Lauren Tan (PStack)<br/>Google Modern Web Guidance<br/><br/>Included with installer · specs"] --> Prepare
    Prepare -->|Codex option| Shared["Codex and compatible harnesses<br/>.agents/skills/"]
    Prepare -->|Claude Code option| Claude["Claude Code<br/>.claude/skills/"]
    style Sources width:330px
```

The installer checks archive paths and applies compatibility patches in a temporary folder. Both Matt Pocock and PStack provide `tdd` and `teach`. The installer adds `matt-` or `pstack-` to both the folder and skill name so the two versions can coexist. It copies skill scripts as data. Your agent can run them later when using the skill. [Compatibility patches](installer/patches/)

| Upstream revision | Compatibility changes |
| --- | --- |
| [Matt Pocock at `f72828b`](https://github.com/mattpocock/skills/tree/f72828b1963140a33111a18bb3c4c64ebac305bc) | Fallbacks for skill invocation and delegation. |
| [PStack at `ab87fbc`](https://github.com/cursor/plugins/tree/ab87fbc2134ca71833bfb23e44ac4cb398960053/pstack) | Agent-specific verification paths, history access, and review. |
| [Modern Web Guidance at `9eb7c28`](https://github.com/GoogleChrome/modern-web-guidance/tree/9eb7c2884b645e85d6da1731fcaa96f5146f01a6/skills/modern-web-guidance) | Local guides when Google's CLI is unavailable. |

Append `--dry-run` to preview changes. This runs the installer without downloading skill archives or changing project files.

## Update or uninstall

Rerun `install` in the same project. Check a skill to add it, uncheck it to remove it, or leave it checked to get any updates published in the collection. You can also run `update` or `uninstall` directly.

```sh
npx --allow-git=root github:AhmedShura/spec-driven-ai update
npx --allow-git=root github:AhmedShura/spec-driven-ai uninstall
```

Use `--agent codex`, `--agent claude`, or `--agent both` to choose where to apply changes. Use `--yes` to skip prompts. With `uninstall --yes`, pass `--skill <name>` for each skill to remove.

The installer preserves locally edited skills and copies installed by other tools. If you installed the same skill with Vercel, remove that copy with Vercel before reinstalling here.

<details>
<summary>Maintainer checks</summary>

Run `npm ci`, then `npm run update-pins` to refresh the upstream commits, skill list, and README links. The command checks that the selected skills still exist and that local compatibility patches apply before saving. Add `-- --dry-run` to preview and validate the refresh, or `-- --source matt`, `-- --source pstack`, or `-- --source google` to refresh one source. Review the diff before committing.

Preview local changes with `node installer/cli.mjs install --dry-run`. If you edit `guides/` or `templates/`, rebuild the `specs` bundle with Python 3.9 or later.

```sh
python3 scripts/bundle_skills.py
python3 scripts/bundle_skills.py --check
python3 -m unittest discover -s tests -v
npm test
```

[Behavior scenarios](tests/SCENARIOS.md)

</details>

## License

First-party files use the [MIT License](LICENSE). The installer copies the respective MIT licenses for Matt Pocock’s skills and PStack. Modern Web Guidance includes its [Apache 2.0 license](https://github.com/GoogleChrome/modern-web-guidance/blob/9eb7c2884b645e85d6da1731fcaa96f5146f01a6/LICENSE) and attribution for the guides under CC BY 4.0.
