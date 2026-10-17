# Spec-Driven AI

*From intent to specs, and specs to software.*

Spec-Driven AI provides four skills for your AI coding agent: turn an idea into written requirements, document an existing application, maintain those requirements, and build software from them.

The skills organize your project into **an application overview**, **four detailed specification files** covering behavior, data, engineering, and interface, plus **a progress file** that tracks delivery. A root `AGENTS.md` points your agent to these documents so it can use your decisions across sessions. When your intent changes, update the specs, then bring the software into alignment.

## Start here

Choose the skill that matches what you want to accomplish:

| I want to… | Skill | What it does |
| --- | --- | --- |
| Define what my product should do | `create-specs` | Asks about your intent and writes specs progressively, for a new or existing project. |
| Document what my existing code does | `adopt-specs` | Inspects code, tests, and docs to write specs, and asks about uncertain intent or suspected defects. |
| Change requirements or check code against my specs | `update-specs` | Maintains established specs and records implementation gaps. |
| Build from my specs | `implement-specs` | Implements the work you choose, verifies it, and updates delivery progress. |

Start with whichever skill fits; you do not need to run all four in sequence or create empty files first. If you already have code but want to define the intended requirements yourself, use `create-specs`. Use `adopt-specs` when you want the existing implementation to be the starting point.

Next, [install the skills](#install-the-skills) and [try a prompt](#use-the-skills). Want to understand the files first? See [the specification files](#the-specification-files).

## Install the skills

Run this command with Node.js/npm available:

```sh
npx skills add AhmedAlaa23/spec-driven-ai
```

The [skills CLI](https://github.com/vercel-labs/skills) prompts you to choose your agents, skills, and installation scope. Codex and Claude Code are the initial targets. Each skill includes its own guides and templates, so you do not need to clone this repository or install the other skills.

<details>
<summary>More installation options</summary>

```sh
# Install one skill for this project, targeting Codex and Claude Code
npx skills add AhmedAlaa23/spec-driven-ai --skill create-specs -a codex -a claude-code

# Install all four for use across projects
npx skills add AhmedAlaa23/spec-driven-ai --skill create-specs adopt-specs update-specs implement-specs -g

# From a local clone, install the current working copy
npx skills add .
```

The GitHub commands install published repository contents; use the local-clone command to install unpublished changes.

For manual installation, copy a whole folder from [`skills/`](skills/), including its bundled resources, into your agent's skill directory. For project-local discovery, use `.agents/skills/` for Codex or `.claude/skills/` for Claude Code.

Updating installed skills does not regenerate your project's specifications. Node.js/npm is needed for the installer; the [manual template workflow](#examples-and-manual-setup) requires no installation.

</details>

## Use the skills

Open your project in your coding agent and ask it to use a skill by name. In Codex, you can invoke `$create-specs`, `$adopt-specs`, `$update-specs`, or `$implement-specs`. In Claude Code, use `/create-specs`, `/adopt-specs`, `/update-specs`, or `/implement-specs`.

Try a request that fits your project:

| Skill | Example prompt |
| --- | --- |
| `create-specs` | “Use create-specs to help me specify a shared reading-list app. Ask questions and save decisions as we go.” |
| `adopt-specs` | “Use adopt-specs to document this application's current behavior. Flag contradictions and missing intent.” |
| `update-specs` | “Use update-specs to add team accounts while keeping personal accounts.” |
| `implement-specs` | “Use implement-specs to build the reading-list sharing feature described in my specs.” |

Creation, adoption, and update save specifications, delivery progress, and agent routing. They preserve existing decisions and leave application implementation for `implement-specs`. You can resume unfinished creation or adoption without resetting drafts. For a blank starting structure, ask `create-specs` to create templates only.

Once requirements are established, use `implement-specs` with a feature, a progress item ID such as `P03`, or “all remaining items.” If you invoke it without a scope, the agent asks you to choose the work. It checks existing code, keeps what already satisfies the requirements, implements gaps, and records verification and remaining work in `progress.md`. Missing decisions are raised before dependent work proceeds.

When requirements change, use `update-specs` before implementing the change. You can also ask it to compare code against the specs: differences become implementation gaps or questions about intent, rather than silently changing requirements to match the code.

## The specification files

The overview introduces the application, its users, and product boundaries. The four detailed specs describe what to build and the constraints it must satisfy. The progress file records delivery against those requirements.

| File | What belongs here | Writing guide |
| --- | --- | --- |
| `overview.md` | Application purpose, users, product scope, and optional Open Questions | [Overview](guides/overview-guide.md) |
| `behavior.md` | Capabilities, triggers, business rules, and observable outcomes | [Behavior](guides/behavior-guide.md) |
| `data-model.md` | Stored-data meaning, ownership, lifecycle, and invariants | [Data model](guides/data-model-guide.md) |
| `engineering.md` | Stack, architecture, dependencies, testing, and operational constraints | [Engineering](guides/engineering-guide.md) |
| `interface.md` | Presentation, interactions, states, accessibility, and copy | [Interface](guides/interface-guide.md) |
| `progress.md` | Scope coverage, current focus, implementation status, remaining work, and verification evidence | [Progress](guides/progress-guide.md) |

Default project layout:

```text
AGENTS.md
specs/
  overview.md
  behavior.md
  data-model.md
  engineering.md
  interface.md
  progress.md
  schemas/              # Schema definitions for application-owned structured data
```

**Agent routing.** The skills create or merge a specification map into the root `AGENTS.md`, preserving existing project instructions. See the [agent-instructions template](templates/AGENTS.md) for the specification map and working rules.

**Schemas.** Create readable definitions under `specs/schemas/` for application-owned structured data, including when executable schemas already exist. Use DBML for relational databases and an appropriate format for nested or non-relational data. Spec schemas own documented structures and constraints; the data model explains meaning, lifecycle, runtime enforcement, and consistency checks. Code links do not replace these definitions. Stateless products and blank-template requests need no invented schema files. See the [schema ownership guidance](guides/data-model-guide.md#keep-schema-ownership-unambiguous).

**Application context.** Read `overview.md` first. It starts with a short purpose paragraph, followed by Users and Scope; include Open Questions only while questions remain. It has no Draft/Ready status. Detailed requirements stay in their owning specs. Existing projects do not need an automatic migration just because an overview is absent.

**Required template structure.** Skill-created specs must match the maintained template headings, hierarchy, order, fields, and formats exactly. Fill placeholders concisely; do not add unsolicited prose, fields, or sections. Use only template-defined repetitions and variants, including one color-table column per theme. Put necessary detail in the owning field; ask before introducing a structural extension or replacing manually customized/uncertain-origin structure unless already authorized. Correct known skill-generated drift within the current scope. Structural conformance, requirement completeness, and implementation verification remain separate checks.

**Unresolved decisions.** Specs have no document-level status. The four detailed specs record unresolved questions and coverage gaps in `Open Questions`; the overview uses optional `Open Questions`. Settled requirements can guide work while unrelated questions remain open. Resolve material gaps before dependent implementation.

**Delivery progress.** `progress.md` accounts for agreed scope and records selected work separately in Current Focus. Items use `Not started`, `In progress`, `Blocked`, `Done`, or `Needs review`. Done requires the full item's requirements and required checks to be satisfied; unknown implementation remains Needs review. See the [progress guide](guides/progress-guide.md) for scope selection, dependencies, and verification.

For writing principles, cross-file consistency, and handling existing implementations, read the [shared spec-writing guide](guides/spec-writing-guide.md). These documents complement source code, tests, API contracts, and architectural decision records.

## Examples and manual setup

Explore the [social-app specification example](example/) to see the files together, including the [overview](example/overview.md), [behavior](example/behavior.md), [interface](example/interface.md), and a [delivery inventory](example/progress.md). It demonstrates specifications for an app using MySQL and Redis, including DBML schemas; it is not an implemented application. The example stays in this repository and is not bundled with the skills.

If you prefer to write the documents yourself, the templates and guides work without installing anything:

1. Copy `overview.md`, the four detailed spec templates, and `progress.md` from [`templates/`](templates/) into `specs/`, preserving existing specifications.
2. Create a root `AGENTS.md` from the [agent-instructions template](templates/AGENTS.md), or merge its map and working rules into your existing file.
3. Fill in settled decisions using the [spec-writing guide](guides/spec-writing-guide.md). Record unresolved questions in the owning spec's Open Questions section. Create and link schema definitions for application-owned structured data under `specs/schemas/`.
4. Map agreed scope into `progress.md` using the [progress guide](guides/progress-guide.md), then review consistency, coverage, and unresolved decisions. Keep specs, progress, code, and tests synchronized as you implement.

## Contributing

Contributions should be practical, technology-neutral where possible, and consistent with the overview, four detailed specs, and progress structure.

| Folder | Purpose |
| --- | --- |
| [`skills/`](skills/) | The four skill entrypoints and their bundled resources |
| [`templates/`](templates/) | Copy-ready document structures |
| [`guides/`](guides/) | Shared writing rules and focused guidance |
| [`example/`](example/) | A complete social-app specification example |

The root `guides/` and `templates/` directories are the maintained sources shared by developers and agents. Each skill contains generated copies so it can be installed independently. Edit the root sources, then regenerate; do not edit bundled copies directly. The root `example/` is maintained separately and is never bundled. Skill entrypoints remain hand-authored.

Maintainer checks use Python 3.9+ and its standard library:

```sh
python3 scripts/bundle_skills.py
python3 scripts/bundle_skills.py --check
python3 -m unittest discover -s tests -v
```

The bundler manages `guides/`, `templates/`, and a copy of the root `LICENSE` inside the four known skill folders and removes their obsolete generated `example/` directories from earlier bundles. It preserves the root example, skill entrypoints, and unrelated files. Edit the root license rather than its bundled copies. Check mode reports missing, changed, or obsolete resources without writing. Tests verify resource links, independent bundles with their license and without the application example, synchronization, reruns, and preservation of unrelated files. Run the [behavior scenarios](tests/SCENARIOS.md) in available target agents before a release; packaging tests alone do not establish model behavior.

## License

This repository's skills, guides, templates, example, and scripts are licensed under the [MIT License](LICENSE). Each independently installable skill includes a copy of the license.
