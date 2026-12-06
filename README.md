# Spec-Driven AI

Install skills for Codex and Claude Code from Matt Pocock, Lauren Tan's PStack, and Google Chrome's Modern Web Guidance.

## Install

Run this from your project's directory with Node.js 22 or later and Git.

```sh
npx --allow-git=root github:AhmedShura/spec-driven-ai install
```

Choose Codex, Claude Code, or both. Default skills start checked. Type to filter the list, press Space to check or uncheck any skill, and press Enter to review your choices. The installer fetches pinned revisions and includes the skills your choices depend on.

npm 12 needs `--allow-git=root` to fetch the installer from GitHub. You can omit it if your npm version already allows Git packages. [npm configuration](https://docs.npmjs.com/cli/using-npm/config/#allow-git)

## Default skills

| Source | Default skills |
| --- | --- |
| Matt Pocock | `codebase-design`, `domain-modeling`, `grill-me`, `improve-codebase-architecture`, `retro`, `wait-what` |
| Lauren Tan's PStack | `bro`, `create-verification-skill`, `maintain-verification-skill`, `recall`, `show-me-your-work`, `unslop` |
| Google Chrome | `modern-web-guidance` |

## Optional skills

The remaining Matt Pocock and PStack skills and the `specs` skill start unchecked. Select any of them in the picker. Both upstream sources have `tdd` and `teach` skills. Use the `matt-` or `pstack-` prefix to pick the version you want. Check each skill's instructions for agent or plugin requirements.

## Update or uninstall

Rerun `install` in the same project. Check a skill to add it, uncheck it to remove it, or leave it checked to get any updates published in the collection. You can also run `update` or `uninstall` directly.

```sh
npx --allow-git=root github:AhmedShura/spec-driven-ai update
npx --allow-git=root github:AhmedShura/spec-driven-ai uninstall
```

Use `--agent codex`, `--agent claude`, or `--agent both` to choose where to apply changes. Use `--dry-run` to preview or `--yes` to skip prompts. With `uninstall --yes`, pass `--skill <name>` for each skill to remove.

The installer writes to `.agents/skills/` for Codex and `.claude/skills/` for Claude Code. It preserves locally edited skills, copies installed by other tools, and files a skill created. If you installed the same skill with Vercel, remove that copy with Vercel before reinstalling here.

<details>
<summary>Sources and maintainer checks</summary>

| Upstream revision | Collection changes |
| --- | --- |
| [Matt Pocock Skills at `f72828b`](https://github.com/mattpocock/skills/tree/f72828b1963140a33111a18bb3c4c64ebac305bc) | Fallbacks for skill invocation and delegation. |
| [PStack at `ab87fbc`](https://github.com/cursor/plugins/tree/ab87fbc2134ca71833bfb23e44ac4cb398960053/pstack) | Host-specific verification paths, history access, and review. |
| [Modern Web Guidance at `9eb7c28`](https://github.com/GoogleChrome/modern-web-guidance/tree/9eb7c2884b645e85d6da1731fcaa96f5146f01a6/skills/modern-web-guidance) | Uses local guides when Google's CLI is unavailable. |

Preview local changes with `node installer/cli.mjs install --dry-run`. Run `npm ci` before testing downloads. If you edit `guides/` or `templates/`, rebuild the `specs` bundle with Python 3.9 or later.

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
