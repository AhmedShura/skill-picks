# Skill Picks

Pick and install curated skills for coding agents from Matt Pocock, Lauren Tan's PStack, and Google Chrome's Modern Web Guidance.

## Contents

- [Install](#install)
- [Supported harnesses](#supported-harnesses)
- [Recommended skills](#recommended-skills)
- [Extra skills](#extra-skills)
- [How installation works](#how-installation-works)
- [Patched skills](#patched-skills)
- [Update or uninstall](#update-or-uninstall)
- [Skill catalog](#skill-catalog)
- [Maintainer checks](#maintainer-checks)
- [License](#license)

## Install

Run this with Node.js 22 or later and Git.

```sh
npx --allow-git=root github:AhmedShura/skill-picks install
```

**Global** is the default. Pass `--global` to select it explicitly, or run from the repo root with `--project` to install in that repo.

npm 12 needs `--allow-git=root` to fetch the installer from GitHub. You can omit it if your npm version already allows Git packages. [npm configuration](https://docs.npmjs.com/cli/using-npm/config/#allow-git)

## Supported harnesses

| Installer option | Global skill folder | Project skill folder | Harnesses that read the skill folders |
| --- | --- | --- | --- |
| Codex and compatible agents | `~/.agents/skills/` | `.agents/skills/` | [Codex](https://learn.chatgpt.com/docs/build-skills#where-codex-loads-local-skills), [Cursor](https://forum.cursor.com/t/cursor-agent-skills-in-agents-skills/161142/13), [Gemini CLI](https://geminicli.com/docs/cli/skills/#discovery-tiers), [GitHub Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-skills), [OpenCode](https://opencode.ai/docs/skills), [Amp](https://ampcode.com/docs/customize/skills), [Pi](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/docs/skills.md#add-it-to-pi), [Grok Build Agents Window](https://docs.grok.com/build/agents-window/skills#where-each-surface-looks-for-skills), [Devin Local](https://docs.devin.ai/desktop/devin-local/customizations#skill-scopes) |
| Claude Code | `~/.claude/skills/` | `.claude/skills/` | [Claude Code](https://code.claude.com/docs/en/skills) |

**Codex and compatible agents** installs one shared copy in the selected scope's `.agents/skills/` folder. Some skills require harness-specific tools or plugins.

## Recommended skills

| Source | Recommended skills |
| --- | --- |
| Matt Pocock | `code-review`, `codebase-design`, `domain-modeling`, `grill-me`, `grill-with-docs`, `grilling`, `improve-codebase-architecture`, `retro`, `wait-what`, `writing-for-agents` |
| Lauren Tan's PStack | `bro`, `create-verification-skill`, `maintain-verification-skill`, `recall`, `show-me-your-work`, `unslop` |
| Google Chrome | `modern-web-guidance` |

## Extra skills

You can select other Matt Pocock and PStack skills and the `specs` skill in the picker. Check each skill’s instructions for agent or plugin requirements.

## How installation works

`npx` runs the installer from this repo. After you confirm the preview, it downloads GitHub archives at the commits in the catalog and extracts only the selected skills, their dependencies, and licenses. The `specs` skill comes with the installer. [Installer](installer/cli.mjs) · [Catalog](installer/catalog.mjs)

```mermaid
---
config:
  flowchart:
    wrappingWidth: 300
---
flowchart TD
    Run["npx runs the installer"] --> Review["Choose scope and skills, then review changes"]
    Review -->|Confirm| Prepare["Prepare selected skills in a temporary folder"]
    Sources["Skill sources<br/>Pinned GitHub archives<br/>Matt Pocock's skills · Lauren Tan (PStack)<br/>Google Modern Web Guidance<br/><br/>Included with installer · specs"] --> Prepare
    Prepare -->|Codex and compatible agents| Shared["Shared skills<br/>.agents/skills/"]
    Prepare -->|Claude Code option| Claude["Claude Code<br/>.claude/skills/"]
    style Sources width:330px
```

The installer checks archive paths and applies compatibility patches in a temporary folder. Both Matt Pocock and PStack provide `tdd` and `teach`. The installer adds `matt-` or `pstack-` to both the folder and skill name so the two versions can coexist. It copies skill scripts as data. Your agent can run them later when using the skill.

| Upstream revision | Compatibility changes |
| --- | --- |
| [Matt Pocock at `f72828b`](https://github.com/mattpocock/skills/tree/f72828b1963140a33111a18bb3c4c64ebac305bc) | Upstream skill instructions. |
| [PStack at `ab87fbc`](https://github.com/cursor/plugins/tree/ab87fbc2134ca71833bfb23e44ac4cb398960053/pstack) | [Patched skills](#patched-skills) |
| [Modern Web Guidance at `9eb7c28`](https://github.com/GoogleChrome/modern-web-guidance/tree/9eb7c2884b645e85d6da1731fcaa96f5146f01a6/skills/modern-web-guidance) | Upstream skill files with guide attribution. |

Append `--dry-run` to preview changes without downloading skill archives or writing files. Use `--global` (`-g`) or `--project` (`-p`) to set the scope explicitly. Without a scope flag, `--dry-run` and `--yes` use Global.

## Patched skills

The installer applies these patches to Lauren Tan’s PStack skills before copying them into place. Each patch adds `allow_implicit_invocation: false` in `agents/openai.yaml` so Codex preserves PStack’s explicit invocation setting.

| Skill | What we changed | Why it matters |
| --- | --- | --- |
| [`create-verification-skill`](installer/patches/create-verification-skill.patch) | Writes the generated `verify-*` skill to the active agent’s project skills directory. | The original skill writes to `.cursor/skills/`, where Codex or Claude Code can miss the generated files. |
| [`maintain-verification-skill`](installer/patches/maintain-verification-skill.patch) | Looks for the project’s `verify-*` skill in the directory used by the generator. | The original skill points to Cursor’s directory, so the agent could miss a verification skill generated under `.agents/skills/` or `.claude/skills/`. |
| [`recall`](installer/patches/recall.patch) | Uses the active project’s history tool or transcript location, with the visible chat as a fallback. | The original skill looks for Cursor’s transcript layout and can miss relevant chats in Codex or Claude Code. When only the current chat is available, the brief says what it could access. |
| [`show-me-your-work`](installer/patches/show-me-your-work.patch) | Checks the decision log against the active session’s transcript or visible evidence, can read `unslop` directly, and requires authorization for commits and cross-model review. | The original skill expects a Cursor transcript and a reviewer from another model provider. The log can still be checked when either is unavailable, and the final report records whether independent review happened. |
| [`bro`](installer/patches/bro.patch) | Adds Codex’s explicit invocation setting. | Codex could otherwise invoke the skill automatically. The setting keeps plain-language rewrites opt-in. |
| [`unslop`](installer/patches/unslop.patch) | Adds Codex’s explicit invocation setting. | Codex could otherwise invoke the skill automatically. The setting keeps writing cleanup opt-in. |

## Update or uninstall

Rerun `install` and choose the same scope. For project skills, run it from that project's root. Check a skill to add it, uncheck it to remove it, or leave it checked to get any updates published in the collection. You can also run `update` or `uninstall` directly.

```sh
npx --allow-git=root github:AhmedShura/skill-picks update
npx --allow-git=root github:AhmedShura/skill-picks uninstall
```

Use `--agent codex`, `--agent claude`, or `--agent both` to choose where to apply changes. Use `--yes` to skip prompts. With `uninstall --yes`, pass `--skill <name>` for each skill to remove.

The installer preserves locally edited skills and copies installed by other tools. If you installed the same skill with Vercel, remove that copy with Vercel before reinstalling here.

## Skill catalog

Recommended skills start checked on a fresh install. You can toggle recommended and extra skills. The installer adds required skills automatically.

<details>
<summary>Browse all skills</summary>

<!-- skill-catalog:start -->
| Skill | Selection | Description | Source |
| --- | --- | --- | --- |
| `grill-me` | Recommended | Pressure-test a plan or design with pointed questions. | Matt Pocock |
| `improve-codebase-architecture` | Recommended | Find ways to simplify a codebase and explore the changes in an HTML report. | Matt Pocock |
| `domain-modeling` | Recommended | Define project terms and record architectural decisions. | Matt Pocock |
| `codebase-design` | Recommended | Design clearer module interfaces and boundaries. | Matt Pocock |
| `grill-with-docs` | Recommended | Pressure-test a plan and record decisions in the glossary and ADRs. | Matt Pocock |
| `diagnosing-bugs` | Extra | Reproduce hard bugs and trace performance regressions to their cause. | Matt Pocock |
| `code-review` | Recommended | Check a diff against the spec and the repository's coding standards. | Matt Pocock |
| `matt-tdd` | Extra | Build features and fix bugs with a test-first loop. | Matt Pocock |
| `create-verification-skill` | Recommended | Create a project skill that exercises the app as a user would. | Lauren Tan (PStack) |
| `maintain-verification-skill` | Recommended | Check a verification skill against the current app and fix drift. | Lauren Tan (PStack) |
| `modern-web-guidance` | Recommended | Look up current browser guidance for frontend development. | Google Chrome |
| `to-spec` | Extra | Turn an agreed conversation into a spec on the project tracker. | Matt Pocock |
| `specs` | Extra | Create or update project specs, or review code against them. | Skill Picks |
| `to-tickets` | Extra | Split a plan into small tickets and record their dependencies. | Matt Pocock |
| `prototype` | Extra | Build a disposable demo to answer one design question. | Matt Pocock |
| `blast-radius` | Extra | Identify what a change could break and test the key safety assumption. | Lauren Tan (PStack) |
| `pstack-tdd` | Extra | Reproduce a bug with a focused failing test before fixing it. | Lauren Tan (PStack) |
| `implement` | Extra | Implement work from a spec or set of tickets. | Matt Pocock |
| `implement-spec` | Extra | Implement a spec prepared with to-spec and to-tickets. | Matt Pocock |
| `architect` | Extra | Sketch types, interfaces, and modules before implementation. | Lauren Tan (PStack) |
| `research` | Extra | Investigate a question with primary sources and save the findings. | Matt Pocock |
| `recall` | Recommended | Recover where work left off from history and the current project state. | Lauren Tan (PStack) |
| `show-me-your-work` | Recommended | Log decisions, evidence, and results during a long task. | Lauren Tan (PStack) |
| `handoff` | Extra | Summarize the conversation so another agent can continue the work. | Matt Pocock |
| `retro` | Recommended | Review a coding session and identify what to improve. | Matt Pocock |
| `unslop` | Recommended | Edit prose for clarity and remove repetitive AI phrasing. | Lauren Tan (PStack) |
| `pr` | Extra | Write a pull request description. | Matt Pocock |
| `triage` | Extra | Triage issues and pull requests and write briefs for follow-up work. | Matt Pocock |
| `technical-writing` | Extra | Write or review developer documentation and change descriptions. | Lauren Tan (PStack) |
| `how` | Extra | Explain how a subsystem works and where its responsibilities live. | Lauren Tan (PStack) |
| `why` | Extra | Trace why the code works the way it does using project evidence. | Lauren Tan (PStack) |
| `ketchup` | Extra | Summarize what changed since the user's last message and list open decisions. | Lauren Tan (PStack) |
| `interrogate` | Extra | Challenge a design or change and verify findings with real checks. | Lauren Tan (PStack) |
| `wait-what` | Recommended | Explain the last response again when it was unclear. | Matt Pocock |
| `bro` | Recommended | Restate the last message in plain language. | Lauren Tan (PStack) |
| `typescript-best-practices` | Extra | Apply TypeScript conventions when reading or editing code. | Lauren Tan (PStack) |
| `correct` | Extra | Turn recurring agent mistakes into checks that catch them. | Lauren Tan (PStack) |
| `reflect` | Extra | Use lessons from the current conversation to improve existing skills. | Lauren Tan (PStack) |
| `wayfinder` | Extra | Map a large project as a sequence of decisions on the issue tracker. | Matt Pocock |
| `figure-it-out` | Extra | Plan and document a complex task when no existing workflow fits. | Lauren Tan (PStack) |
| `sharpen` | Extra | Rewrite a task prompt to make the work more focused. | Lauren Tan (PStack) |
| `in-your-own-words` | Extra | Restate the goal and the problem the user is trying to solve. | Lauren Tan (PStack) |
| `matt-teach` | Extra | Teach a new topic over multiple sessions with lessons and exercises. | Matt Pocock |
| `pstack-teach` | Extra | Explain what a body of work does, how it works, and why it is built that way. | Lauren Tan (PStack) |
| `writing-for-agents` | Recommended | Write or edit skills and project instructions for agents. | Matt Pocock |
| `grilling` | Recommended | Ask focused follow-up questions to test a plan or decision. | Matt Pocock |
| `ask-matt` | Extra | Find the Matt Pocock skill or workflow that fits a task. | Matt Pocock |
| `setup-matt-pocock-skills` | Extra | Configure the issue tracker, triage labels, and domain docs. | Matt Pocock |
| `benchmark-checklist` | Extra | Check that a benchmark measures the intended work and is repeatable. | Lauren Tan (PStack) |
| `create-formal-verification-skill` | Extra | Create a project skill for model checks or proofs where tests fall short. | Lauren Tan (PStack) |
| `maintain-formal-verification-skill` | Extra | Update formal models and checks after the code changes. | Lauren Tan (PStack) |
| `statechart` | Extra | Check TLA+ models or Lean proofs and show the results in Mermaid. | Lauren Tan (PStack) |
| `swarm` | Extra | Split a task across parallel workers and combine their findings. | Lauren Tan (PStack) |
| `arena` | Extra | Compare independently produced solutions and combine their strongest parts. | Lauren Tan (PStack) |
| `automate-me` | Extra | Capture a user's working preferences in a reusable skill. | Lauren Tan (PStack) |
| `perfect-docs` | Extra | Plan or audit a library documentation site with tested examples. | Matt Pocock |
| `no-prose` | Extra | Turn enforceable agent instructions into code, types, lints, or tests. | Lauren Tan (PStack) |
| `no-comments` | Extra | Review code comments and encode useful constraints in the code. | Lauren Tan (PStack) |
| `reframe` | Extra | Describe a project more precisely using vocabulary from the relevant field. | Lauren Tan (PStack) |
| `to-questionnaire` | Extra | Turn unresolved decisions into questions another person can answer. | Matt Pocock |
| `wizard` | Extra | Generate a terminal wizard for steps a person needs to perform. | Matt Pocock |
| `setup-pre-commit` | Extra | Set up pre-commit formatting, type checking, and tests. | Matt Pocock |
| `git-guardrails-claude-code` | Extra | Set up Claude Code hooks that block destructive Git operations. | Matt Pocock |
| `setup-ts-deep-modules` | Extra | Enforce TypeScript module boundaries with dependency-cruiser. | Matt Pocock |
| `migrate-to-shoehorn` | Extra | Replace TypeScript test assertions with Shoehorn helpers. | Matt Pocock |
| `claude-handoff` | Extra | Hand the current conversation to a background agent. | Matt Pocock |
| `chief-of-staff` | Extra | Delegate tasks and record lessons in a dated project wiki. | Matt Pocock |
| `loop-me` | Extra | Ask questions to clarify the specs for a workflow the user wants to build. | Matt Pocock |
| `software-factory` | Extra | Define the tasks and services in an automated development workflow. | Matt Pocock |
| `make-bot-ui` | Extra | Build an interface that starts a bot and shows its progress. | Lauren Tan (PStack) |
| `ketchup-video` | Extra | Turn a progress recap into a short subtitled slide video. | Lauren Tan (PStack) |
| `setup-pstack` | Extra | Configure the models and reasoning budgets PStack uses. | Lauren Tan (PStack) |
| `poteto-help` | Extra | Find help with PStack setup and choosing skills. | Lauren Tan (PStack) |
| `poteto-mode` | Extra | Apply Lauren Tan's preferences for writing, delegation, and verification. | Lauren Tan (PStack) |
| `scaffold-exercises` | Extra | Create course folders with exercises, solutions, and explanations. | Matt Pocock |
| `writing-fragments` | Extra | Collect raw ideas and examples before structuring an article. | Matt Pocock |
| `writing-beats` | Extra | Arrange material into a sequence of ideas the reader can follow. | Matt Pocock |
| `writing-shape` | Extra | Turn raw material into a structured draft paragraph by paragraph. | Matt Pocock |
| `principle-prove-it-works` | Extra | Verify a change against the real artifact before calling it done. | Lauren Tan (PStack) |
| `principle-test-behavior-not-implementation` | Extra | Test what users can observe so internal refactors keep passing. | Lauren Tan (PStack) |
| `principle-fix-root-causes` | Extra | Find and fix the first point where the system went wrong. | Lauren Tan (PStack) |
| `principle-sequence-verifiable-units` | Extra | Split work into small steps that can each be verified. | Lauren Tan (PStack) |
| `principle-minimize-reader-load` | Extra | Reduce the layers and mutable state a reader has to track. | Lauren Tan (PStack) |
| `principle-model-the-domain` | Extra | Use explicit domain concepts to simplify state and branching. | Lauren Tan (PStack) |
| `principle-boundary-discipline` | Extra | Validate inputs at system boundaries and keep core logic simple. | Lauren Tan (PStack) |
| `principle-type-system-discipline` | Extra | Use types to rule out invalid states and check external inputs. | Lauren Tan (PStack) |
| `principle-make-operations-idempotent` | Extra | Design operations that reach the same result after retries. | Lauren Tan (PStack) |
| `principle-foundational-thinking` | Extra | Choose the right data structures and shared state before writing logic. | Lauren Tan (PStack) |
| `principle-subtract-before-you-add` | Extra | Remove obsolete code before adding its replacement. | Lauren Tan (PStack) |
| `principle-laziness-protocol` | Extra | Choose the smallest change that solves the problem. | Lauren Tan (PStack) |
| `principle-encode-lessons-in-structure` | Extra | Turn repeated guidance into checks, metadata, or code. | Lauren Tan (PStack) |
| `principle-attack-the-premise` | Extra | Test a shared assumption when several fixes keep failing. | Lauren Tan (PStack) |
| `principle-explain-the-number` | Extra | Identify what a measurement captures and what limits it. | Lauren Tan (PStack) |
| `principle-redesign-from-first-principles` | Extra | Revisit the design from the requirements when a new need changes it. | Lauren Tan (PStack) |
| `principle-migrate-callers-then-delete-legacy-apis` | Extra | Move callers to the new API and remove the old one in the same change. | Lauren Tan (PStack) |
| `principle-separate-before-serializing-shared-state` | Extra | Give concurrent writers separate state where possible. | Lauren Tan (PStack) |
| `principle-outcome-oriented-execution` | Extra | Sequence migration work around the target design. | Lauren Tan (PStack) |
| `principle-experience-first` | Extra | Prioritize the user experience in product and implementation tradeoffs. | Lauren Tan (PStack) |
| `principle-exhaust-the-design-space` | Extra | Compare competing prototypes before committing to an unfamiliar design. | Lauren Tan (PStack) |
| `principle-build-the-lever` | Extra | Build a reusable tool that does the work or proves the result. | Lauren Tan (PStack) |
| `principle-guard-the-context-window` | Extra | Keep large outputs out of the main conversation and bring back summaries. | Lauren Tan (PStack) |
| `principle-never-block-on-the-human` | Extra | Proceed with reversible work and surface the assumptions. | Lauren Tan (PStack) |
<!-- skill-catalog:end -->

</details>

## Maintainer checks

<details>
<summary>Commands and tests</summary>

Run `npm ci`, then `npm run update-pins` to refresh the upstream commits, README catalog, and source links. The command checks that the selected skills still exist and that local compatibility patches apply before saving. Add `-- --dry-run` to preview and validate the refresh, or `-- --source matt`, `-- --source pstack`, or `-- --source google` to refresh one source. Review the diff before committing.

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
