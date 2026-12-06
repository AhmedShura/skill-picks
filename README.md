# Skill Picks

Pick and install curated skills for coding agents from Matt Pocock, Lauren Tan's PStack, and Google Chrome's Modern Web Guidance.

## Contents

- [Install](#install)
- [Supported harnesses](#supported-harnesses)
- [Default skills](#default-skills)
- [Optional skills](#optional-skills)
- [How installation works](#how-installation-works)
- [Update or uninstall](#update-or-uninstall)
- [Skill catalog](#skill-catalog)
- [Maintainer checks](#maintainer-checks)
- [License](#license)

## Install

Run this from your project's directory with Node.js 22 or later and Git.

```sh
npx --allow-git=root github:AhmedShura/skill-picks install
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
npx --allow-git=root github:AhmedShura/skill-picks update
npx --allow-git=root github:AhmedShura/skill-picks uninstall
```

Use `--agent codex`, `--agent claude`, or `--agent both` to choose where to apply changes. Use `--yes` to skip prompts. With `uninstall --yes`, pass `--skill <name>` for each skill to remove.

The installer preserves locally edited skills and copies installed by other tools. If you installed the same skill with Vercel, remove that copy with Vercel before reinstalling here.

## Skill catalog

Default skills start checked. Optional skills start unchecked, and the installer adds supporting skills when your choices require them.

<details>
<summary>Browse all skills</summary>

<!-- skill-catalog:start -->
| Skill | Selection | Description | Source |
| --- | --- | --- | --- |
| `grill-me` | Default | Pressure-test a plan or design with pointed questions. | Matt Pocock |
| `improve-codebase-architecture` | Default | Find ways to simplify a codebase and explore the changes in an HTML report. | Matt Pocock |
| `domain-modeling` | Default | Define project terms and record architectural decisions. | Matt Pocock |
| `codebase-design` | Default | Design clearer module interfaces and boundaries. | Matt Pocock |
| `grill-with-docs` | Optional | Pressure-test a plan and record decisions in the glossary and ADRs. | Matt Pocock |
| `diagnosing-bugs` | Optional | Reproduce hard bugs and trace performance regressions to their cause. | Matt Pocock |
| `code-review` | Optional | Check a diff against the spec and the repository's coding standards. | Matt Pocock |
| `matt-tdd` | Optional | Build features and fix bugs with a test-first loop. | Matt Pocock |
| `create-verification-skill` | Default | Create a project skill that exercises the app as a user would. | Lauren Tan (PStack) |
| `maintain-verification-skill` | Default | Check a verification skill against the current app and fix drift. | Lauren Tan (PStack) |
| `modern-web-guidance` | Default | Look up current browser guidance for frontend development. | Google Chrome |
| `to-spec` | Optional | Turn an agreed conversation into a spec on the project tracker. | Matt Pocock |
| `specs` | Optional | Create or update project specs, or review code against them. | Skill Picks |
| `to-tickets` | Optional | Split a plan into small tickets and record their dependencies. | Matt Pocock |
| `prototype` | Optional | Build a disposable demo to answer one design question. | Matt Pocock |
| `blast-radius` | Optional | Identify what a change could break and test the key safety assumption. | Lauren Tan (PStack) |
| `pstack-tdd` | Optional | Reproduce a bug with a focused failing test before fixing it. | Lauren Tan (PStack) |
| `implement` | Optional | Implement work from a spec or set of tickets. | Matt Pocock |
| `implement-spec` | Optional | Implement a spec prepared with to-spec and to-tickets. | Matt Pocock |
| `architect` | Optional | Sketch types, interfaces, and modules before implementation. | Lauren Tan (PStack) |
| `research` | Optional | Investigate a question with primary sources and save the findings. | Matt Pocock |
| `recall` | Default | Recover where work left off from history and the current project state. | Lauren Tan (PStack) |
| `show-me-your-work` | Default | Log decisions, evidence, and results during a long task. | Lauren Tan (PStack) |
| `handoff` | Optional | Summarize the conversation so another agent can continue the work. | Matt Pocock |
| `retro` | Default | Review a coding session and identify what to improve. | Matt Pocock |
| `unslop` | Default | Edit prose for clarity and remove repetitive AI phrasing. | Lauren Tan (PStack) |
| `pr` | Optional | Write a pull request description. | Matt Pocock |
| `triage` | Optional | Triage issues and pull requests and write briefs for follow-up work. | Matt Pocock |
| `technical-writing` | Optional | Write or review developer documentation and change descriptions. | Lauren Tan (PStack) |
| `how` | Optional | Explain how a subsystem works and where its responsibilities live. | Lauren Tan (PStack) |
| `why` | Optional | Trace why the code works the way it does using project evidence. | Lauren Tan (PStack) |
| `ketchup` | Optional | Summarize what changed since the user's last message and list open decisions. | Lauren Tan (PStack) |
| `interrogate` | Optional | Challenge a design or change and verify findings with real checks. | Lauren Tan (PStack) |
| `wait-what` | Default | Explain the last response again when it was unclear. | Matt Pocock |
| `bro` | Default | Restate the last message in plain language. | Lauren Tan (PStack) |
| `typescript-best-practices` | Optional | Apply TypeScript conventions when reading or editing code. | Lauren Tan (PStack) |
| `correct` | Optional | Turn recurring agent mistakes into checks that catch them. | Lauren Tan (PStack) |
| `reflect` | Optional | Use lessons from the current conversation to improve existing skills. | Lauren Tan (PStack) |
| `wayfinder` | Optional | Map a large project as a sequence of decisions on the issue tracker. | Matt Pocock |
| `figure-it-out` | Optional | Plan and document a complex task when no existing workflow fits. | Lauren Tan (PStack) |
| `sharpen` | Optional | Rewrite a task prompt to make the work more focused. | Lauren Tan (PStack) |
| `in-your-own-words` | Optional | Restate the goal and the problem the user is trying to solve. | Lauren Tan (PStack) |
| `matt-teach` | Optional | Teach a new topic over multiple sessions with lessons and exercises. | Matt Pocock |
| `pstack-teach` | Optional | Explain what a body of work does, how it works, and why it is built that way. | Lauren Tan (PStack) |
| `writing-for-agents` | Optional | Write or edit skills and project instructions for agents. | Matt Pocock |
| `grilling` | Optional | Ask focused follow-up questions to test a plan or decision. | Matt Pocock |
| `ask-matt` | Optional | Find the Matt Pocock skill or workflow that fits a task. | Matt Pocock |
| `setup-matt-pocock-skills` | Optional | Configure the issue tracker, triage labels, and domain docs. | Matt Pocock |
| `benchmark-checklist` | Optional | Check that a benchmark measures the intended work and is repeatable. | Lauren Tan (PStack) |
| `create-formal-verification-skill` | Optional | Create a project skill for model checks or proofs where tests fall short. | Lauren Tan (PStack) |
| `maintain-formal-verification-skill` | Optional | Update formal models and checks after the code changes. | Lauren Tan (PStack) |
| `statechart` | Optional | Check TLA+ models or Lean proofs and show the results in Mermaid. | Lauren Tan (PStack) |
| `swarm` | Optional | Split a task across parallel workers and combine their findings. | Lauren Tan (PStack) |
| `arena` | Optional | Compare independently produced solutions and combine their strongest parts. | Lauren Tan (PStack) |
| `automate-me` | Optional | Capture a user's working preferences in a reusable skill. | Lauren Tan (PStack) |
| `perfect-docs` | Optional | Plan or audit a library documentation site with tested examples. | Matt Pocock |
| `no-prose` | Optional | Turn enforceable agent instructions into code, types, lints, or tests. | Lauren Tan (PStack) |
| `no-comments` | Optional | Review code comments and encode useful constraints in the code. | Lauren Tan (PStack) |
| `reframe` | Optional | Describe a project more precisely using vocabulary from the relevant field. | Lauren Tan (PStack) |
| `to-questionnaire` | Optional | Turn unresolved decisions into questions another person can answer. | Matt Pocock |
| `wizard` | Optional | Generate a terminal wizard for steps a person needs to perform. | Matt Pocock |
| `setup-pre-commit` | Optional | Set up pre-commit formatting, type checking, and tests. | Matt Pocock |
| `git-guardrails-claude-code` | Optional | Set up Claude Code hooks that block destructive Git operations. | Matt Pocock |
| `setup-ts-deep-modules` | Optional | Enforce TypeScript module boundaries with dependency-cruiser. | Matt Pocock |
| `migrate-to-shoehorn` | Optional | Replace TypeScript test assertions with Shoehorn helpers. | Matt Pocock |
| `claude-handoff` | Optional | Hand the current conversation to a background agent. | Matt Pocock |
| `chief-of-staff` | Optional | Delegate tasks and record lessons in a dated project wiki. | Matt Pocock |
| `loop-me` | Optional | Ask questions to clarify the specs for a workflow the user wants to build. | Matt Pocock |
| `software-factory` | Optional | Define the tasks and services in an automated development workflow. | Matt Pocock |
| `make-bot-ui` | Optional | Build an interface that starts a bot and shows its progress. | Lauren Tan (PStack) |
| `ketchup-video` | Optional | Turn a progress recap into a short subtitled slide video. | Lauren Tan (PStack) |
| `setup-pstack` | Optional | Configure the models and reasoning budgets PStack uses. | Lauren Tan (PStack) |
| `poteto-help` | Optional | Find help with PStack setup and choosing skills. | Lauren Tan (PStack) |
| `poteto-mode` | Optional | Apply Lauren Tan's preferences for writing, delegation, and verification. | Lauren Tan (PStack) |
| `scaffold-exercises` | Optional | Create course folders with exercises, solutions, and explanations. | Matt Pocock |
| `writing-fragments` | Optional | Collect raw ideas and examples before structuring an article. | Matt Pocock |
| `writing-beats` | Optional | Arrange material into a sequence of ideas the reader can follow. | Matt Pocock |
| `writing-shape` | Optional | Turn raw material into a structured draft paragraph by paragraph. | Matt Pocock |
| `principle-prove-it-works` | Optional | Verify a change against the real artifact before calling it done. | Lauren Tan (PStack) |
| `principle-test-behavior-not-implementation` | Optional | Test what users can observe so internal refactors keep passing. | Lauren Tan (PStack) |
| `principle-fix-root-causes` | Optional | Find and fix the first point where the system went wrong. | Lauren Tan (PStack) |
| `principle-sequence-verifiable-units` | Optional | Split work into small steps that can each be verified. | Lauren Tan (PStack) |
| `principle-minimize-reader-load` | Optional | Reduce the layers and mutable state a reader has to track. | Lauren Tan (PStack) |
| `principle-model-the-domain` | Optional | Use explicit domain concepts to simplify state and branching. | Lauren Tan (PStack) |
| `principle-boundary-discipline` | Optional | Validate inputs at system boundaries and keep core logic simple. | Lauren Tan (PStack) |
| `principle-type-system-discipline` | Optional | Use types to rule out invalid states and check external inputs. | Lauren Tan (PStack) |
| `principle-make-operations-idempotent` | Optional | Design operations that reach the same result after retries. | Lauren Tan (PStack) |
| `principle-foundational-thinking` | Optional | Choose the right data structures and shared state before writing logic. | Lauren Tan (PStack) |
| `principle-subtract-before-you-add` | Optional | Remove obsolete code before adding its replacement. | Lauren Tan (PStack) |
| `principle-laziness-protocol` | Optional | Choose the smallest change that solves the problem. | Lauren Tan (PStack) |
| `principle-encode-lessons-in-structure` | Optional | Turn repeated guidance into checks, metadata, or code. | Lauren Tan (PStack) |
| `principle-attack-the-premise` | Optional | Test a shared assumption when several fixes keep failing. | Lauren Tan (PStack) |
| `principle-explain-the-number` | Optional | Identify what a measurement captures and what limits it. | Lauren Tan (PStack) |
| `principle-redesign-from-first-principles` | Optional | Revisit the design from the requirements when a new need changes it. | Lauren Tan (PStack) |
| `principle-migrate-callers-then-delete-legacy-apis` | Optional | Move callers to the new API and remove the old one in the same change. | Lauren Tan (PStack) |
| `principle-separate-before-serializing-shared-state` | Optional | Give concurrent writers separate state where possible. | Lauren Tan (PStack) |
| `principle-outcome-oriented-execution` | Optional | Sequence migration work around the target design. | Lauren Tan (PStack) |
| `principle-experience-first` | Optional | Prioritize the user experience in product and implementation tradeoffs. | Lauren Tan (PStack) |
| `principle-exhaust-the-design-space` | Optional | Compare competing prototypes before committing to an unfamiliar design. | Lauren Tan (PStack) |
| `principle-build-the-lever` | Optional | Build a reusable tool that does the work or proves the result. | Lauren Tan (PStack) |
| `principle-guard-the-context-window` | Optional | Keep large outputs out of the main conversation and bring back summaries. | Lauren Tan (PStack) |
| `principle-never-block-on-the-human` | Optional | Proceed with reversible work and surface the assumptions. | Lauren Tan (PStack) |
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
