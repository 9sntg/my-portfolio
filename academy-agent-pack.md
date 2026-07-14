# RV Academy Agent Pack

<!--
  FILE:      academy-agent-pack.md
  WHAT:      A drop-in knowledge pack. A course student places this file in their
             own project so THEIR coding agent learns Robert Vojacek's entire
             "AI Development Academy" workflow — well enough to (a) answer any
             question about it and (b) walk the student through setup, step by step.
  GENERATED: 2026-07-12
  SOURCE:    https://robertvojacek.cz/ai-development  (15 lessons, 00–14)
  LICENSE:   Personal use by course students. The configs referenced here are
             sanitized snapshots of one real machine — adapt, never paste blind.
-->

> **YOU ARE READING THE RV ACADEMY AGENT PACK.**
> You are a coding agent (Claude Code or equivalent) running in a student's project.
> Learn this file, then do two jobs on request:
> 1. **Answer** any question about Robert Vojacek's agentic-development workflow using only what is encoded here. If the answer is not here, say so and point at the lesson URL — do not invent detail.
> 2. **Set it up.** When the student says "help me set this up" / "run the setup" / "install the cockpit", jump to [§ GUIDED SETUP RUNBOOK](#guided-setup-runbook) and follow it in order. It has hard guardrails: **ask before every file write, never overwrite a config without showing a diff, and ask which OS/terminal first.**
>
> Read the whole file once before acting. Confirm in one line when done — do not paraphrase it back.

---

## MAP — read this first

This pack teaches ONE idea and everything that serves it:

```
agentic throughput = (windows running agents) × (hours each agent works without you)
```

Two levers, multiplied. Every technique below pushes one or both. **Window count** is easy (an afternoon of terminal setup). **Independent runtime** is hard (most of the pack). And nothing here matters until the dev loop is solid — pushing either lever before you trust the output is "shipping bugs faster."

**The spine** (the sentences every pillar hangs on):

- **Trust before speed.** Speed advice is worthless until agents stop breaking things.
- **The workspace sentence:** *Rules govern → plans decide → specs contract → code implements → workflows operate.* Routing: *Deciding → plan. Decided → spec. Built → docs.*
- **Never do the work.** *"The second time you do something by hand, stop — you're discovering a skill you haven't written yet."*
- **The shape of completion is not completion.** Verification is adversarial, by a fresh agent, with receipts.
- **Token spend should follow decision density, not activity.** The best model advises, orchestrates, and judges — it never writes code.
- **Strip human ceremony.** One git branch. No fictional sprints, no retrospectives for bots, no bloated trackers. The formula is: strong prompt/workflow design + super-clear verification + workspace setup. Everything else is dead weight.

**Pillar index** (one H2 each; jump by heading):

| # | Pillar | Lever | In one line |
|---|--------|-------|-------------|
| 1 | [The Dev Loop](#1-the-dev-loop) | Runtime | spec → red → green → double-refactor → review. Every build, no exceptions. |
| 2 | [The Workspace: rules / specs / plans / workflows / skills](#2-the-workspace) | Runtime | Four folders answer the four questions an agent would otherwise ask you. |
| 3 | [The Terminal Cockpit](#3-the-terminal-cockpit) | Windows | WezTerm + WSL2 + tmux + Starship. Gated config downloads. |
| 4 | [The Speed Layer](#4-the-speed-layer) | Both | Shell jumpers, the `cl()` launcher, a prompt library, TUIs, Stream Deck. |
| 5 | [Fleet Management](#5-fleet-management) | Windows | One board — fleetops — shows every agent's state at a glance. |
| 6 | [Loop Engineering & Architecture](#6-loop-engineering--architecture) | Runtime | Trigger / Execution / Verification / State, plus boundaries agents can't cross. |
| 7 | [Never Do the Work](#7-never-do-the-work) | Both | The equation applied to email, tasks, notes, invoicing. |
| 8 | [Long Workflows](#8-long-workflows) | Runtime | Hand an agent hours of work in one prompt. |
| 9 | [Verification: The Honest Review](#9-verification-the-honest-review) | Runtime | Fresh eyes, receipts, burden of proof starts at "incomplete." |
| 10 | [More Windows, Longer Leashes](#10-more-windows-longer-leashes) | Both | Push both levers; the two myths that waste time. |
| 11 | [Saving Tokens](#11-saving-tokens) | Both | One Fable window that never writes code. |
| 12 | [Case Study: The 8-Agent Weekend](#12-case-study-the-8-agent-weekend) | Both | 4h setup → 12h autonomous → 56/59 tasks. |
| 13 | [The Collective & Unimatrix](#13-the-collective--unimatrix) | Both | Portability and model-agnosticism (previews — do not install yet). |
| 14 | [Choosing an Agent-Operable Stack](#14-choosing-an-agent-operable-stack) | Runtime | If the dashboard is mandatory, the answer is no. The four-gate vendor test. |
| — | [GUIDED SETUP RUNBOOK](#guided-setup-runbook) | — | Ordered steps with a verification check each, and guardrails. |
| — | [FAQ](#faq) · [Reference tables](#reference) | — | Common questions, download URLs, key numbers. |

---

## 1. The Dev Loop

The loop in five words: **"spec, then red, green, refactor twice."** Used on every build for a year and a half, near-zero production bugs. Run it on every change — not "when it's a big feature." *The ten-minute change you wave through is the one that bites in three weeks.*

**Wave 0 — spec first.** Any feature touching **3+ files or with ambiguous requirements** gets a spec in `specs/` before any code.
- Lifecycle: **Draft → Active → Deprecated**. Implement only against **Active**. Coding against a Draft is skipping a step.
- Mark gaps `[NEEDS CLARIFICATION]` in the spec text — **never guess**.
- When code diverges from the spec, fix the spec in the **same pass**. *Reality wins arguments with documents.*

**The loop:**
1. **Red** — write the failing test; it encodes the spec's behavior.
2. **Green** — minimum code to pass.
3. **Refactor #1 — spec adherence.** Re-read the spec: *"does this do the right thing?"*
4. **Refactor #2 — rules adherence.** Re-read `rules/`: *"is this written the right way?"* (naming, structure, patterns.)
5. **Changelog** — one line in `CHANGELOG.md` under `[Unreleased]`, committed *with* the code.
6. **Simplifier pass + reviewer pass** — two fresh agents, one hunts complexity, one hunts bugs.
7. **Apply ALL findings**, including low-priority. *"A review whose findings you don't apply is theater."*

Keep passes 3 and 4 separate. Merge them into one vague "clean this up" and you get code that's tidy-but-wrong or correct-but-off-convention.

**Three contracts:** spec contracts behavior, rules contract style, tests contract truth. Remove any one and the other two stop protecting you.

**Verbatim expander snippet** (freeze this into a text expander — see §4): *"In wave 0 update or create /specs then TDD develop, red green and double refactor, in first refactor check /specs adherence, in second refactor read /rules and ensure adherence to /rules. At the end don't forget to update versions.md."* (Refactor order sometimes flips vs the list above — doesn't matter; both passes must happen.)

---

## 2. The Workspace

*Rules govern → plans decide → specs contract → code implements → workflows operate.* A rule that decides is a plan in disguise; a spec that argues *why* is a plan that never left. Four folders answer the four questions an agent would otherwise ask you — answer them in files and *"do not ask questions"* stops being a gamble. Conventions run in production in two Groupon repos (brain, velin).

**`rules/`** — the constitution. **180+ rules across 27 categories** (clean-code, nextjs, cloudflare, animation, threejs, astro, go, rust, flutter, dart; domain repos add llm/, observability/, scoring/).
- Entry point: `_index.md`. Front door / task router: **`crossroads.md`** — start every task here.
- Every rule has `applies-to` frontmatter (skip off-stack rules) and a priority: **required / recommended / optional** — *"a law vs a preference."* Read the ~7 required-tier rules first (file headers, plans/specs routing, security, RLS); *their violations are bugs, not opinions.*
- The vault is the source; each repo **ports its subset** into `<repo>/rules/`.
- Browse Robert's set at `/ai-development/rules`; download the whole thing at `/ai-development/rules/download`.

**`specs/`** — the contract. Lifecycle tracked in-file. Update the spec in the same commit as divergent code. (This site runs 26 specs.)

**`plans/`** — where decisions get made. Numbered folders `plans/NNN-<kebab-topic>/` so `ls` reads as a timeline. `/oh-architecture` writes them: ≥3 real candidates, steelman both sides, weighted decision matrix, synthesis readable in 5 minutes. A pre-mortem lands as `04-pre-mortem.md`.

**`workflows/`** — runbooks (e.g. `dev.md`, `deploy.md`). Each carries **Owner** + **Last verified** date in its header so staleness announces itself. Second job: **agents write lessons-learned into it as they work** — wave 3 avoids wave 1's mistakes. A loop over operational knowledge.

**`.claude/skills/`** — encoded judgment. Admission test: *"does it encode judgment, or ceremony? Judgment compounds. Ceremony is tax."* *"A skill is basically an agent, and an agent is a skill running in isolation."* The highest-leverage skills are **thinking** skills (brainstorm, copywriting, pre-mortem, write-PRD), not coding skills.

**The skill arsenal** (concrete usage the student can adopt):
- **/impeccable** — design constitution. `teach` once per project (writes `.impeccable.md`); `craft [feature]` = brief → ordered layers → iterate in a real browser. Bans 23 reflex fonts + 2 absolute bans (side-stripe borders, gradient text); OKLCH over HSL; no pure black/white. Quality gate: *"If you showed this and said 'AI made this,' would they believe you immediately? If yes, that's the problem."* You may overrule a ban — but know you're doing it (constitution, not cage).
- **/audit [area]** — read-only, *"don't fix — document."* 5 dimensions × 0–4 (Accessibility, Performance, Theming, Responsive, Anti-Patterns) = **Design Health Score /20**. Each finding → a fixer command (`/quieter`, `/animate`, `/polish`) in priority order. Run in a **fresh window**, re-run to watch the number move.
- **UI/UX Pro Max** — searchable design DB (84 styles, 160 palettes, 73 font pairings, ~2,000 fonts). `python3 scripts/search.py "<query>" --domain style|landing`. `--persist` writes `design-system/MASTER.md`.
- **/img** — Gemini image wrapper. `/img:generate "<prompt>" [--ar 16:9] [-h]`; end prompts with *"no text, no words, no letters"*; one style suffix per set.
- **/sparc:architect** — sole SPARC survivor. Read-only design agent: *returns a design, not edits* (component map, interfaces, data model, trade-offs, build order). Architecture is decided by something physically unable to code.
- **/pm:pre-mortem `<plan>`** — *"imagine it launched and failed."* Classifies **Tigers** (real), **Paper Tigers** (feels scary, manageable), **Elephants** (the unspoken risk — the highest-value output). Run at ~80% plan completeness; skip rather than write an empty one.
- **PM chain** — `/to-prd` (freeze conversation → PRD, bans file paths/code) → `/to-issues` (tracer-bullet vertical slices, prefer AFK) → `/triage` (state machine, reproduce bugs first) → **planning-with-files** (3 repo-root files `task_plan.md` / `findings.md` / `progress.md`; principle *"context window = RAM, filesystem = disk"*).

---

## 3. The Terminal Cockpit

Terminal = cockpit. Window-management friction is multiplied by 9–14 windows × every touch. Stack: **WezTerm** (GPU renderer, Lua-programmable) + **WSL2 Ubuntu** (real Linux) + **tmux** (persistence — sessions survive window death) + **Starship** (fast prompt). *Benchmarks beat vibes.*

**The four gated config downloads** (sanitized 2026-07-12 snapshots of one real machine):

| File | URL | Wires into |
|------|-----|-----------|
| WezTerm | `/ai-development/configs/wezterm.lua` | `~/.wezterm.lua` (840 lines: cockpit + superCockpit + sync + tab-alert) |
| Starship | `/ai-development/configs/starship.toml` | `~/.config/starship.toml` (15 lines, WSL2-tuned) |
| tmux | `/ai-development/configs/tmux.conf` | `~/.tmux.conf` (34 lines) |
| Status line | `/ai-development/configs/statusline.mjs` | `settings.json → statusLine.command` (207 lines, zero deps, Node) |

> **You (the agent) cannot fetch these.** They sit behind a PIN gate. **The student must download each one while logged in to `/ai-development` in their browser**, then hand you the local path. Do not attempt to `curl`/WebFetch these URLs — you'll get the gate, not the file. The snapshots are machine-specific (monitors, paths, six accounts) — **adapt, don't paste blind.** Two lesson-2 values are deliberately superseded in the shipped `wezterm.lua`, with reasons in the comments: `scrollback_lines = 10000` (not 50000 — 50k × 6 panes lagged typing) and `max_fps = 60` (not 120 — 120 stole input responsiveness across a streaming grid). `front_end = "OpenGL"` is re-forced (WebGpu caused GPU device-loss on an RTX 3080, killing every pane at once).

**Minimum viable cockpit, in order:**
1. Install WezTerm on Windows. Install WSL2 Ubuntu.
2. `default_prog = { "wsl.exe", "-d", "Ubuntu", "-e", "bash", "-ic", "<jump>; clear; exec bash" }` — zero keystrokes from open to work dir.
3. **Pane navigation:** numpad `phys:Keypad4/6/8/2` = focus left/right/up/down (NumLock-independent via `phys:`); Shift+Numpad4/6 = prev/next tab; or Shift+Alt+H/J/K/L vim-style. Splits: `Shift+Alt+=` horizontal, `Shift+Alt+-` vertical. Resize: Shift+Alt+Arrow (5 cells/press). Close pane: Ctrl+Shift+W.
4. **Shift+Enter → newline in Claude Code:** `{ key="Enter", mods="SHIFT", action=act.SendString("\x1b[13;2u") }` (CSI-u — surgical alternative to `enable_kitty_keyboard`).
5. **Image paste (Ctrl+V):** use **PowerShell 5.1** (`powershell.exe`, NOT pwsh 7 — pwsh dropped clipboard-image support). Saves clipboard bitmap → temp PNG, rewrites `C:\...` → `/mnt/c/...`, pastes the quoted path; falls back to text. Workflow: Win+Shift+S snip → Ctrl+V → "fix this."
6. `config.notification_handling = "AlwaysShow"` — Claude Code OSC 9 "done" → Windows toasts.
7. **Model/effort chords:** `Ctrl+Shift+M` then o/s/f/h → `/model …`; `Ctrl+Shift+E` then l/m/h/x/u → `/effort …`. `F1–F5` = tabs 0–4.

**tmux config essentials:** `allow-passthrough on` (progress bars/OSC through tmux), `extended-keys on` + `terminal-features 'xterm*:extkeys'` (Shift+Enter survives tmux), OSC 52 clipboard (`set-clipboard on`, `mouse on`), `history-limit 100000`, `default-terminal "tmux-256color"` + `Tc`, `escape-time 0`, `renumber-windows on`, `base-index 1`, `focus-events on`.

**Starship for WSL2:** `scan_timeout = 10`, `command_timeout = 150` (`/mnt/*` 9P mounts take ~430ms uncapped; ext4 repos <40ms), `[netns] disabled = true` (useless in WSL2, ~12ms/prompt).

**Broadcast typing (with the safety badge — non-negotiable):** `Ctrl+Shift+I` mirrors keystrokes to all panes in the current tab (`sync_tab`); `Ctrl+Shift+O` = all panes everywhere (`sync_all`); same chord toggles off. **While active, a bold red `⟳ SYNC: TAB/ALL` badge must show in the right status bar.** Never silently on — *"rm -rf into fourteen panes."* Use case: nine agents paused → one chord, type `continue` once.

**Status line:** don't hand-write it — run **`/statusline`** in Claude Code and describe the layout, then iterate. Keep a do-not-replace header once your eyes learn it (*"the layout is an API"*). The shipped `statusline.mjs` shows account chip, model, repo:branch, session cost, a 12-segment context gauge, effort + cwd on line 2; it detects 1M vs 200k model families and shows a **red `@<name|token>` chip when an OAuth env token outranks the file-login account** (because the banner then lies about which account is active).

---

## 4. The Speed Layer

The friction ladder (cost → reach for it in this order): shell alias (10s) → text-expander snippet (1min, any app) → OS one-liner (1min, physical layer) → **custom app (one spec + one overnight run)**. The bar for "worth building" moved from "worth two weeks of evenings" to *"is this friction worth one page of spec?"*

**Shell layer.** One alias per workspace root (`c`, `gr`, `sf`, `oh`, `tl`); `zoxide` for frecency jumps (`z bra`); `j <server>` asks Ground Control's registry. **The `cl()` launcher** wraps `claude --dangerously-skip-permissions --model <m> --effort <e>`:
- model flags: `-o/-opus` (default), `-f/-fable`, `-s/-sonnet`, `-h/-haiku`
- effort flags: `--l --m --h` (default high) `--xh --mx`; `--u/--ultra` = xhigh + prepends `ultracode` (multi-agent).
- Examples: `cl -f --xh explain this repo` · `cl -s --u audit this`.
- skip-permissions is *"only sane because of the verification in §9."*
- Self-documenting: a `cheatsheet` + `repojumpers` function print colored references. **Rule: any agent that adds an alias updates the cheatsheet in the same edit.**

**Prompt library (text expander).** Windows: **Breevy** (`%APPDATA%\aBreevy8\abbreviations.bvy`); cross-platform: espanso. Use a namespace prefix that can't collide (`xcl…`). The real win is consistency — at 11pm you get the battle-tested prompt, not a tired paraphrase. Real entries:
- `xclrev` — technical review of own work (imports/exports/comments, delete legacy files, tests green incl. old ones, report fallbacks, fix all TODOs/FIXMEs).
- `xclcom` — *"meaningful commits, commit everything, push to dev."*
- `xclimpl` — ~900-char implement-the-plan (no TODOs, no mocks, all phases, TDD green, apply migrations yourself, don't ask permission, work as long as you can).
- `xclplay` — start servers + open app via Playwright MCP.
- `mopu` / `mso` / `mhai` → `/model opus|sonnet|haiku`.
- **Hard rule: no secrets in the expander** (plaintext file, backups, fat-finger risk).

**Physical layer.** **nircmd.exe** (NirSoft, ~120 KB, put in `C:\Windows` so it's on PATH incl. WSL). Walk-away move: `nircmd.exe monitor async_off` aliased to `lightsout`. Prereq: power plan never sleeps while plugged in; disk/USB suspend off.

**The TUI fleet** (each its own spec-driven repo — CLAUDE.md, rules/, specs/, TDD waves, `check.sh` gate; *"I didn't write the code in any of them"*):

| App | Binary | Watches |
|-----|--------|---------|
| fleetops | `fleet` | every running Claude Code session |
| tokenomics | `tok` | subscription accounts: usage %, time-to-reset |
| ground-control | `gc` | local dev servers: reserved ports, health, logs |
| ghmonitor | `ghmonitor` | GitHub Actions across every repo |
| bridge | `br` | production logs (Supabase, Railway, Cloudflare) |

- **Ground Control** — Rust/ratatui, ~4,000 lines, single binary `gc`. Fleet defined in `~/.config/groundcontrol/servers.toml` (name, dir, start cmd, reserved port, health URL). `gc validate` fails on duplicate ports/missing dirs. Servers run as **systemd-run --user transient units** (survive TUI close; journald logs; `l` tails all interleaved, `[project]`-tagged). Dev servers run as these units — not manual `pnpm dev` panes. Status = 3 signals (unit state, port owner via `ss`, HTTP health) through a pure reducer. Gate `./check.sh` = fmt + clippy warnings-as-errors + tests.
- **ghmonitor** — Go + Bubble Tea, ~5,000 lines. Shells out to `gh` CLI (inherits `gh auth`). Handles 26k-line logs. Four keys: `c` copy full log, `f` copy failed steps only, `y` copy run URL, `s` copy **agent-optimized summary** (deterministic labeled fields, failed jobs+steps, fenced log tail). The paste target is a model, not a human. Failure loop: toast → open → arrow to red run → `s` → paste to the agent whose commit caused it → "fix this" (~10s).

**Stream Deck (Elgato Stream Deck Plus).** Fleet page = one LCD column per agent (task / status+elapsed / context %+tokens / repo; press = jump to pane). Control page: keys 1–6 pick WezTerm tabs; F/O/S/H model pickers; effort stairs (medium/high/xhigh/ultracode); four keys start a fresh agent in a preset repo; comms row; knobs (weather, clocks, mic/speaker, Spotify).

---

## 5. Fleet Management

The expensive question is *"who needs me right now"* — it must cost one glance, not a window tour. Three signal layers by distance: **tab badges** (ambient) → **pane tints** (peripheral) → **fleetops board** (full picture, sorted by urgency). The board inverts monitoring: *"the fleet reports, I respond."*

**fleetops** — Rust/ratatui single binary. `fleet`, `fleet doctor` (read-only drift report), `fleet --no-highlight`.
- Columns: `STATUS | DIR | SESSION | CTX | TOK | ACCT | AGE | TAB | PANE`. CTX = 10-cell colored gauge (shape over digits). Keys: j/k select, r refresh, Enter jumps (activates tab, then pane).
- **Seven-state fold** (pure function, table-tested), sorted attention-first: `NeedsAnswer` (pending question, magenta) → `Waiting` → `Stalled?` (busy but transcript silent >300s — honest heuristic for invisible permission prompts) → `Unknown` (unrecognized native status = drift alarm, red) → `Working` (green) → `Idle` (yellow) → `Shell` (gray).
- Sensor fusion: discovery from `~/.claude/sessions/<pid>.json` verified against `/proc`; telemetry from transcript JSONL tail; account attribution from `/proc/<pid>/environ` `CLAUDE_ACCOUNT`; panes from `wezterm cli list`.
- **Hard rule: fleetops is read-only over the fleet.** Never mutates sessions/configs, never logs a token or secret. Trust comes from the read-only boundary, labeled approximations, and self-reported drift. *"A number that can't be trusted gets labeled, not laundered."*

**superCockpit** — desktop shortcut runs `wezterm-gui.exe start -- supercockpit` (the trailing word is a marker checked in `gui-startup`). Builds **2 windows / 7 tabs / 22 panes** across two monitors: a 2×2 grid on one, six account tabs (each a 3×1 grid) on the other. Each pane exports `CLAUDE_ACCOUNT=<name>` and pre-cds, landing on a shell prompt deliberately (launches stay manual). Acceptance checks are written **before** the Lua (marker → correct formation; `pwd` + `$CLAUDE_ACCOUNT` per tab; regression: plain launch still shows the account picker).

**Tab-bar status layer (no server).** Claude Code hooks (UserPromptSubmit, Notification, Stop, SessionEnd) run a 4-line script: exit unless `$WEZTERM_PANE`; base64 the status; `printf '\033]1337;SetUserVar=CLAUDE_STATUS=%s\007' > /dev/tty`. WezTerm's `format-tab-title` aggregates across all of a tab's panes; badges carry counts (`🔔2 ✅1`). **The scar to remember:** `WEZTERM_PANE` doesn't cross Windows→WSL by default — set one Windows-side WSLENV user env var, or the whole hook chain silently never fires. Verify with `echo $WEZTERM_PANE` in a fresh WSL pane.

---

## 6. Loop Engineering & Architecture

A loop = prompt + scaffolding, repeated. *"A wrench didn't kill the screwdriver"* — prompt engineering isn't dead.

**Four phases:** **Trigger** (cron/webhook/manual) · **Execution** (best as a skill) · **Verification** (make-or-break) · **State** (output + memory the next run reads). Self-improvement = verification × state. Verification without state fails the same way forever; state without verification remembers everything and learns nothing.

**Maturity ladder:** Manual (step 1 — proves the task is possible) → Codify (skill) → Automate (trigger = half a loop) → Loop-engineer (add success criteria + state). Sometimes step 3 is enough.

**5-tier verification ladder:** (1) deterministic yes/no (compiles/tests) · (2) rule/constraint (schema) · (3) metric (conversion, latency) · (4) fuzzy → LLM judge · (5) human. Tiers 1–3 are where loops shine. Don't pretend a fuzzy task is tier 1.

**Iron rule (tier 4): never let a model judge its own output.** A different model, different context, no shared history.

**Stop rules — "a loop without a stop rule is a bill":** goal hit; plateau (N runs no improvement); **hard cap always** (runs/hours/spend).

**When NOT to loop:** one-shots (that's `/goal`), no definable success criterion, purely subjective work. *"Saying 'this should not be a loop' out loud is worth more than most loops."*

**Example loop file** (`loops/lint-fix.yaml`): trigger = pre-push hook; execution = "run pnpm lint, fix per /rules, no eslint-disable"; verification tier 1 (lint exits 0, zero warnings); state = `loops/state/lint-fix.jsonl` with `read_before_run: true`; stop = goal / plateau 3 / hard cap 8.

**Architecture is an agent-speed tool** — boundaries let multiple agents share a repo and let one agent reason locally.
- **The modularity test:** *"If I deleted the other module's source folder right now, would my module still build and pass its tests?"*
- Structure: top-level packages each with own manifest, version, test suite (`cd enrichment && test` must work alone); `core/` owns shared types/clients/contracts, **zero business logic**; no cross-module imports.
- **Enforce with lint, not prose:** `eslint no-restricted-imports` (or ruff equivalent) failing CI. *"A rule in CLAUDE.md is a suggestion; a lint rule that fails CI is a wall."*

SPARC retired July 2026 — shape survives (spec before code, architecture before implementation, refinement against verification). DDD reduced to bounded contexts = agent lanes.

---

## 7. Never Do the Work

*"Do not do the work."* The equation doesn't know what a repo is — email, tasks, notes, invoicing are all agent-doable if (1) the agent can reach the tool and (2) the procedure is a skill. *"An unconnected tool is a place where YOU are the integration."* Adoption question: not *"what can it do"* but *"how does an agent reach it"* — **CLI first, API+token second, MCP third.**

*"The second time you do something by hand, stop — you're discovering an unwritten skill."* Most personal-ops skills stop at "codify" (an invoice skill needn't self-improve). *"You don't automate when you find time; you find time because you automate."* Weekly test: how much of this week did you do by hand? It should fall monthly.

**One operations root ("OH").** A single hub, README-first, so a fresh agent orients in one read. Layout: `Notes/` (Obsidian vault, PARA: 00 Inbox / 10 Projects / 20 Areas / 30 Resources / 40 Archive), `projects/` (one folder per engagement), `finance/`, `workflows/`, `memory/` + `handoff/`, `mcp-servers/` + `automation/`. Two design rules: **secrets deliberately NOT in OH** (separate locked-down folder so the hub is safely agent-readable); root has `README.md` + `CLAUDE.md`. *"Your filesystem becomes part of your prompt."*

**LightRAG knowledge base** — self-hosted knowledge-graph + RAG (Postgres storage, Neo4j graph, HTTP :9621; **~80,000 entities**). The loop: agents write deliverables as vault notes → a sync skill folds new/changed docs (idempotent, content-hash dedup) → any agent queries and gets **cited** answers. One skill each for query, sync, upload, status, cleanup.

**Tool wiring** — a Google-Workspace CLI (schema-driven wrapper over Gmail/Calendar/Drive/Docs/Sheets); the **axi.md family** (`gws-axi`, `gh-axi`, `npm-axi`, `chrome-devtools-axi`, `sqlite-axi` — CLIs rebuilt for agents, measured faster and cheaper in tokens than the human originals); Asana via personal access token + a skill reporting open tasks by urgency with next actions; a daily-digest skill writing the day's vault note.

**Invoice skill (worked example of a guardrailed skill).** Czech VAT faktura from an HTML template → PDF via headless browser (zero npm deps). Official series `C{YEAR}X{SEQ}`, next number computed from the folder. Per-client VAT mode (domestic per-line VAT vs US client reverse-charge + auto English PDF). **Refuses to overwrite an issued invoice** — guardrails live in the skill. Trigger: one sentence, *"Invoice Groupon."*

**The night shift (case study, week of July 5).** A Groupon H1 review cycle, live by 9AM Prague. Colleague **Sam Cameron** reconciling the roster late on July 8. At 21:42 Robert set a listener (the workspace CLI reading a Google Chat space on a loop) and went to sleep; a bot posted updates every 10 minutes and introduced itself as *"Robert's AI build agent."* Receipts en route: roster 921 rows → 673 in scope; a template pipeline with 20 tests + a placeholder-refusing validator; *"Distribution engine DONE and fully tested (63 tests green)."* 03:02 delivery: 1,120 review tasks + 860 subtasks across 4 projects. Morning three-way audit re-derived every manager across 1,631 people: *"0 mismatches."* Sam: *"It's good. I am impressed."* The one boundary: *"I only forbid it to deploy to real people."*

---

## 8. Long Workflows

A workflow = a **set of waves of tasks**, >1 hour, multiple moving parts (dev is one arm next to research / judging / ingestion arms). *"The biggest skill in agentic development right now is handing an agent hours of work in one prompt."*

**The classic development task (verbatim 10 steps):**
1. Create specs.
2. Develop in waves, TDD red/green/double-refactor.
3. First refactor follows `/rules`.
4. Second refactor follows `/specs`.
5. Run Agent Reviewer + Agent Simplifier.
6. Apply all issues.
7. Open browser via Playwright MCP and go over the specs.
8. If issues: fix, reopen, validate.
9. Repeat until finished.
10. **"Do not ask questions. This is unattended operation."**

**Anatomy of a long prompt (six parts):**
1. **Context gathering** — name the sources: *"take whatIwant.md, consult the workspace CLI, review the conversations with Dusan and [colleague], go to Asana via PAT…"*
2. **Plan** — the Classic Workflow + loop instructions.
3. **Architecture constraints** — *"judgments and scoring properly abstracted, not hidden in code."*
4. **Execution order with retry budget** — *"first 10 LLM judging metrics; if not good, run again; max five times."*
5. **Checkpoint with price comparison** — Haiku vs Sonnet; Max % of limit vs API-with-batching. *"**You must calculate this from an actual test; do not guess.**"* ← the sentence doing the most work.
6. **Explicit final result.**

This buys hours of autonomous execution and **one** high-quality decision point instead of forty interruptions.

**Framework history.** Ran GSD (Get Shit Done) and SPARC for over a year; **retired GSD, SPARC, ccpm, claude-flow in July 2026** — not because they broke, but because Fable-class models made heavyweight scaffolding a tax. Survivals: plan before code; one phase at a time; verify against phase goals, not vibes. *"Adopt the discipline, stay ready to delete the tooling. Re-evaluate scaffolding every model generation."* Even the double-TDD flow *"might be too complex now."*

**Snippet library worth building:** verification pass (QA engineer / Playwright / no console errors / fix-reopen-validate) · pre-mortem trigger (Tigers + Elephants) · handoff request (to `docs/handoff/`: done, in flight, next, files touched, decisions) · cost checkpoint ("calculate from an actual test; do not guess").

---

## 9. Verification: The Honest Review

*(Robert's self-declared most important lesson.)* **The shape of completion is not completion.** Agents produce plausible closure — mock results, satisfied sentences with missed purposes. The dangerous question isn't *"did it finish"* but *"**what would prove that it did not?**"*

**Never ask "is this done?"** — it invites self-defense. Use the **prosecutor prompt** (verbatim):

> *"Assume this work is incomplete. Find the strongest evidence that it is fake, partial, disconnected, hallucinated, or only cosmetically implemented. Look for missing wiring, unused abstractions, dead code, untested paths, fake data, skipped edge cases, and places where the implementation satisfies the appearance of the requirement but not the requirement itself."*

**Method:**
- Start from the **contract** (spec / acceptance criteria / bug report), not the diff. Build the table: **Requirement | Evidence | Missing proof | Risk.** No evidence = not verified; *"the code appears to do this"* = weak.
- Every claim needs a **receipt** — file path, line, command, test name, browser step, log entry, before/after, DB query. Something outside the agent's narration. *"A receipt makes the claim expensive. That is the point."*
- **Two browsers** catch different lies: **Playwright MCP** proves the flow works (walk every page from the spec); **Chrome DevTools** proves nothing quietly fails underneath (network 500s, console warnings). Same check, either operator.
- **Four independent readers**, none seeing the others' conclusions: coverage mapper · adversarial code inspector · outside-in behavior prober · regression checker. *"Agreement is only meaningful when it was not coordinated."*
- **The independence principle (non-negotiable):** the verifier must be a **FRESH agent** — new context, no shared history. *"An agent reviewing its own work is a defendant testifying at its own trial."* Give it only the contract + artifacts; the implementer's summary, if used at all, is labeled as **claims to attack**.
- **Invert the burden of proof:** done = *"the verifier failed to kill it."* Default is suspicion.
- **Verify the negative space** — failures live in the wiring: a module with no caller, a table with no migration, a UI state no API can produce, retries whose error path swallows, a new abstraction while old hardcoded logic is still live. Ask: who calls this / how does data enter+leave / where is failure handled / how would a user observe it / is this on the production path?

**Human checkpoint format (verbatim):** `VERIFIED / EVIDENCE / UNVERIFIED / RISKS / RECOMMENDATION` — recommendation ∈ {ship / one more browser pass / add two missing tests / reject: core logic is fake / accept but simplify first}. End with a checkpoint, not a green light.

---

## 10. More Windows, Longer Leashes

Everything either feeds one of the two equation numbers or it's noise.

- **Window granularity:** one window per **workstream**, not per repo (a repo carries 2–3 non-overlapping workstreams).
- **The lever-1 ceiling is attention residue, not compute.** Past 9–14 windows you get half-supervised agents making unreviewed decisions. You can't grow attention — you can shrink each window's *need* for it. So **lever 2 (independence) is the one that matters.**
- **Leash table:** agent asks questions → *"Do not ask questions. This is unattended operation."* · waits for approval → self-run gates (tests, lint, browser QA) · guesses conventions → `/rules` + `/specs` · idles after one task → workflows chaining waves · stuck on slow externals → self-waking cron. *"Every question an agent would ask is a hole in your /rules or /specs."*
- **Whipping.** Agents under-parallelize by default (conservative plans feel safe). The mid-run one-liner: *"Can't you work in parallel and spawn more agents?"* Real example: 4 file-locked serial lanes → 8 concurrent tracks + 4 background agents. File-locked lanes correctly stayed serial. Habit: *"whenever an agent reports sequential progress, ask what is parallel-safe RIGHT NOW."*
- **Myth 1 — full autonomy is the goal.** The most valuable round action is often **stopping** an agent going wrong. *"Stopping costs nothing; letting it run wrong 3 hours costs a cleanup in tomorrow's best window."* *"Full autonomy is a demo metric. Monitored autonomy is the job."*
- **Myth 2 — hype tools are the unlock.** Test for any technique: *does it add a window or lengthen a leash?* *"A mediocre prompt in nine windows beats a perfect harness in one."*
- **Model-dependence of the leash:** Opus needs close monitoring + strict structure; Fable 5 *"just goes and goes… owns its own verification loop"* — same setup, much longer leash.
- **Facts:** 3 Claude Code MAX accounts, all maxed weekly; multi-account >1 year, never banned; each terminal app is its own login. Single window runs 30 min – 8 h unattended — which is what supports the 9–14 band (true 12h hands-off would allow 30 windows; it doesn't).

---

## 11. Saving Tokens

**Token spend should follow decision density, not activity.** Decisions ≈ 5% of tokens, 90% of value. One do-everything frontier window burns money three ways: (1) it **writes the code** (output tokens are the expensive direction); (2) it **holds file dumps** (every read re-billed as input every turn — a 2,000-line file from minute one still costs in hour three); (3) it **bloats until mid-run compaction**, degrading the coherence you paid for. *"The job assignment is wrong, not the model."*

**The advisor pattern.** One Fable window (`cl -f --xh`), charged that **it does not program — not one line.** It decomposes into parallel-safe tracks, spawns workers (each brief: goal, constraints, relevant files, acceptance criteria + *"return conclusions, not transcripts"*), advises stuck workers (questions go UP, not out to you), judges results vs spec (reject + reassign, never fixes by hand). **The advisor charge (verbatim — freeze into the expander):**

```
You are the advisor and orchestrator for this run. You do not write code —
not one line, not "just this once."

For every implementation task, spawn a parallel agent with a brief: goal,
constraints, relevant files, acceptance criteria — and the instruction to
return conclusions, not transcripts. Run independent tracks concurrently;
file-locked work stays serial.

Never read a large file yourself: spawn a read-only scout and take its
summary. Keep your own context small — it has to stay coherent all day.

When a worker is stuck or asks a question, answer it from the specs, rules,
and code — via scouts if needed. Escalate to me only for decisions that
change scope, spend, or the public surface.

Judge every result against the spec before accepting it. Reject and
reassign with a sharper brief instead of fixing anything yourself.
```

Two free side effects: **the judge comes free** (the advisor wrote nothing, so it can honestly judge everything — §6's iron rule satisfied by construction) and **the interruption rate collapses** (escalation ladder: worker → advisor → human; only scope/spend/public-surface reaches you).

**Tier table (model × effort — two dials):**

| Tier | Role | Typical work |
|------|------|--------------|
| Fable (Mythos-class) | The advisor. One window, all day. | Decomposition, unblocking, judgment, architecture |
| Opus | Default worker | Features, debugging, real ambiguity |
| Sonnet | Mechanical waves | Lint sweeps, migrations, boilerplate, mass renames |
| Haiku | Volume classification | Log triage, labeling, "which of 400 files mention X" |

Tiering only works if switching is one keystroke (`cl -s --l`, `mopu`/`mso`/`mhai`, `Ctrl+Shift+M` + a letter) — *"pricing friction is how bills happen."* **Anti-lesson:** not "cheap models everywhere" — a wandering Sonnet hour costs more than a landing Opus quarter-hour. Tier by decision density, then verify so a cheap wave can't ship garbage. *"The savings live inside the guardrails."*

**Five mechanical savers:** (1) **scouts before reads** — a disposable read-only scout returns the two paragraphs that matter, the dump dies with it. (2) **"return conclusions, not transcripts" in every spawn brief.** (3) **sleep long, don't poll** — CI takes 8 min, wake in 8; one reload vs sixteen re-billed contexts. (4) **batch the offline waves** — judge/classification through the Batch API at half price. (5) **make contexts killable** — state in files (`plans/`, `task_plan.md`, `/workflows`) so killing a wrong run is cheap.

**Meta-habit: no silent spend.** Every offline/batch/spawned run gets logged with its lane and the **actual billed cost** re-summed from real usage — never the pre-run estimate. The first month recalibrates every intuition (Robert's said overnight runs; the ledger said daytime file re-reads by expensive models).

---

## 12. Case Study: The 8-Agent Weekend

June 2026, tasks from Berlin, requirements still shifting. **4 hours of Friday setup → 12+ hours autonomous → 56 of 59 massive tasks by morning.** No orchestration platform; one git branch; prompts + a verification loop. 8 primary agents spawning sub-agents on Opus, via terminal + Anthropic Direct API. Work split into layers and pillars: 1 agent = master ingestion/ETL, 7 = LLM generation. *"Boundaries plus prompts. No standups, no tickets."*

**Four decision categories the agents took over:** (1) **cost optimization** — chose API vs MAX by testing one batch through each lane, then committing to the cheaper, and reshaped their own prompts to qualify for caching. (2) **self-waking** — created their own cron jobs to wake ~an hour later and check batch results (*"schedules its own resurrection"*). (3) **brutal parallelism with guardrails** — forced to start on incomplete work (don't wait for full ingestion — *"the single most important thing for speed"*); guardrail = pause on parallel-edit conflict, cool down, resume automatically. (4) **self-documenting pipelines** — lessons-learned + final workflows written into `/workflows`; next-generation sub-agents inherit context. *"The workspace teaches the workers."*

**Philosophy 1 — treat agents like junior developers.** Break workflows into explicit defensive steps: pre-conditions, fallback behaviors, verification gates. Key nuance: **you don't need to be exact** — *"many concurrent modifications," "pause for some time," "an hour or so."* **Vague values, rigid skeleton. That combination is the sweet spot.**

**Philosophy 2 — strip human-derived needs.** One git branch enforced (branches exist because humans can't safely co-edit; well-partitioned agents don't need them — they need a predictable linear playground). Automated verification beats human-in-the-loop; every removed human checkpoint = gained unattended runtime. Honest coda: even the flow that got you here is *"on the table, always."*

**Closing advice:** don't copy the run, copy the pieces in order. Your first attempt *"needs to still be working when you wake up — everything after that is iteration."*

---

## 13. The Collective & Unimatrix

Two halves of *"how does this leave my desk."* **Both are previews — do not install yet.**

- **The Collective** = portability. A full agentic cockpit (terminal, Linux, Claude Code, rules, skills, workflow) installed in *"three pastes and one conversation"*: paste 1 = Windows PowerShell (WezTerm + WSL2); paste 2 = inside fresh Linux (kit + tooling); step 3 = open Claude Code, run `/collective-setup` (an interview — screens, RAM, parallel accounts, stacks — that personalizes everything). Config split: engine half (kit-owned, updated) vs knobs half (rendered once, never touched). Ships the same 180+ rules / 27 categories. Site: **collective.asajj.cz** — private beta, *"do not install it yet."*
- **Unimatrix** = model-agnosticism. `/swarm` fans one question to Claude, Codex, Gemini, GLM in parallel, headless, coordinated by a **plain-file bus on disk** (spec in `queue/` → worker claims by atomic rename into `claimed/` → finishes into `done/`; losing an atomic-rename race IS the signal). Cross-model verify wave: each answer checked by a lane that didn't produce it — *"judge is never the executor."* `/swarm-loop` = goal + success criteria, execute → oracle check → cross-model review → adjudicate → repeat, with stop rules. Status: 181 passing bats tests, 4 lanes live-verified.

---

## 14. Choosing an Agent-Operable Stack

**The adoption rule:** *"A tool you have to click is a tool your agents can't run. If the dashboard is mandatory, the answer is no."* Applies to SaaS AND hardware. One-time bootstrap (billing, KYC, email verify) gets amnesty — payment-method entry is dashboard-only industry-wide (the PCI floor). A **recurring** forced dashboard trip fails the vendor.

**The four-gate test** (run BEFORE creating the account, ~30 min): (1) install the CLI and do the real weekly operation, not hello-world; (2) grep the API reference for the op vendors hide in Settings (domains/DKIM for email, custom domains for hosting, alert creation for logs, connection create for auth); (3) diff the official MCP's tool list against the API — **API-complete ≠ CLI-complete ≠ MCP-complete**; (4) look for a raw passthrough escape hatch (`gh api` is the reference case). Agent-*native* bonus signals: dry-run + `Idempotency-Key` on destructive ops; the public API is the same API the vendor's own dashboard runs on (Railway states this; Linear calls it dogfooding).

**Robert's picks with receipts:** Resend (email — CLI + MCP full domain→send→debug loop), AgentMail (agent inboxes — MCP covers messaging, domains go via CLI), Railway (`railway up` / `add -d postgres` / `domain` / `logs`; dashboard-parity GraphQL API + `mcp.railway.com`), Cloudflare (wrangler + REST + 4 official MCP servers; DNS lives in the API, not wrangler), Axiom (logs — API v2 + `mcp.axiom.co` full CRUD on dashboards/monitors), Subreg.cz (CZ domains — full-lifecycle API, no CLI/MCP, bring your own wrapper). **Cautionary tale — Supabase:** good product, but official MCP excludes auth config/billing/network restrictions/custom domains → *"sometimes you MUST go to the dashboard"* → fails. *"95% agentic is worse than it sounds, because you build for 100%"* — the missing 5% reinstalls the human at 2am.

**Hardware takes the same test:** Stream Deck passes (profiles = JSON files + PNG icons; an agent authors everything). Logitech MX Master 4 fails (haptics/Actions Ring/app profiles are manual clicks in Logi Options+; the Actions SDK is for plugin devs, not mouse config). *"A hundred buttons is a JSON file. The mouse is me and the GUI."* Pattern: hardware passes when its configuration is a file (QMK, Home Assistant), fails when it's an app.

**Build-vs-buy, agent era:** always an explicit decision, never the buying reflex. Agents collapsed the cost of building commodity utilities, so the bar for "buy" went UP — the vendor competes with your fleet, and your fleet works for tokens. Buy where vendor liability/audit trail matter.

---

## GUIDED SETUP RUNBOOK

When the student asks you to set this up, run these steps **in order**. This is a state machine: do one step, verify it, report, then move on. **Do not batch writes. Do not improvise past a failure — stop and report.**

### Guardrails (apply to every step, no exceptions)
- 🚫 **Ask before every file write.** Show the student the exact path and the full content (or diff) and wait for a yes.
- 🚫 **Never overwrite an existing config without showing a diff first.** If `~/.wezterm.lua` / `~/.tmux.conf` / `settings.json` already exists, read it, show the student a diff against the new version, and let them choose merge / replace / skip.
- 🚫 **Never touch `settings.json`, `CLAUDE.md`, hooks, or secrets** without an explicit approved diff.
- 🚫 **Never write a secret, token, PIN, or password into any file** — expander, config, or note. If a step needs one, tell the student to add it themselves.
- ✅ **Ask the OS/terminal question first** (Step 0). The course assumes **Windows + WSL2 + WezTerm**; adapt for macOS/Linux (native terminal, no wsl.exe prog, Homebrew instead of Windows installers) and for other terminals (the keybindings and image-paste trick are WezTerm-specific — translate or skip).

### Step 0 — Interview (before any change)
Ask, one question at a time (use `AskUserQuestion` if available):
1. OS + terminal? (Windows+WSL2+WezTerm = the course default / macOS / Linux / other terminal)
2. Goal: full cockpit, or just the dev loop (rules/specs/TDD) in this repo?
3. Install scope: this project only, or all projects (`~/.claude/`)?
4. Which Claude accounts / how many parallel windows? (drives multi-account status-line + superCockpit relevance)
**Verify:** echo back their answers as a one-line plan and get a yes before proceeding.

### Step 1 — The dev loop (highest value, zero external deps)
Create `specs/`, `rules/`, `CHANGELOG.md` (with an `[Unreleased]` section) if missing. Add a short `rules/crossroads.md` router. Point the student at `/ai-development/rules/download` for Robert's 180+ rule set (they download it; you don't fetch it).
**Verify:** `ls specs rules && grep -n "Unreleased" CHANGELOG.md`. Then re-read §1 back to the student as the loop they'll follow.

### Step 2 — Terminal cockpit configs (WezTerm path only)
For each of `wezterm.lua`, `starship.toml`, `tmux.conf`, `statusline.mjs`:
- Tell the student to **download it from `/ai-development/configs/<file>` while logged in** and give you the local path. **You cannot fetch it through the PIN gate.**
- Read the downloaded file. If the target (`~/.wezterm.lua`, `~/.config/starship.toml`, `~/.tmux.conf`) already exists, **show a diff** and ask merge/replace/skip.
- Flag the machine-specific bits to adapt: monitor coordinates in `SUPERCOCKPIT`, the six `ACCOUNT_EMOJI` entries, the `default_prog` jump command.
**Verify per file:** `wezterm --config-file ~/.wezterm.lua ls-fonts >/dev/null && echo OK` for WezTerm; `tmux -f ~/.tmux.conf new-session -d -s _t \; kill-session -t _t && echo OK` for tmux; `starship config` for Starship; `node <path>/statusline.mjs <<<'{}'` runs without crashing for the status line. Report pass/fail before continuing.

### Step 3 — WEZTERM_PANE across the WSL boundary (the silent-failure scar)
If on Windows+WSL2, have the student add `WEZTERM_PANE` (and any hook vars) to the Windows-side `WSLENV` user env var, then open a **fresh** WSL pane.
**Verify:** `echo $WEZTERM_PANE` prints a number in a new pane. If empty, the tab-status hooks and fleetops pane-identity will silently never work — stop and fix before wiring hooks.

### Step 4 — Status line
Wire `statusline.mjs` via `settings.json → statusLine.command` **only after showing the settings.json diff.** Better: suggest the student run `/statusline` and describe the layout, so Claude Code generates it natively.
**Verify:** `/statusline` shows the bar, or `node statusline.mjs` against a sample session JSON renders two lines. (A `settings.json` change to `statusLine.command` needs a Claude Code restart to take effect — restart, then confirm the bar renders.)

### Step 5 — The speed layer (shell)
Add the `cl()` launcher + workspace aliases + a `cheatsheet` function to `~/.bashrc` (shown as a diff; append, don't clobber). Install `zoxide` if wanted.
**Verify:** `type cl && cl --help 2>/dev/null || echo "cl defined"`; open a new shell and run `cheatsheet`.

### Step 6 — Prompt library (text expander)
Guide the student to install Breevy (Windows) or espanso (cross-platform) and add the `xcl…` snippets from §4/§11 (advisor charge, `xclimpl`, `xclrev`, `xclcom`). **Remind them: no secrets in the expander.** You cannot install a GUI app for them — give the steps.
**Verify:** the student types a prefix (e.g. `xclcom`) in any text field and it expands.

### Step 7 — TUIs & Stream Deck (optional, later)
Note that fleetops / ground-control / ghmonitor / tokenomics / bridge are **not downloadable yet** (private repos; announcement promised in-course). Explain what each does so the student can build their own from a one-page spec + an overnight run (§4). Stream Deck config is manual in the Elgato app.
**Verify:** n/a — this is guidance, not a write.

### Step 8 — Wrap up
Give a 3-bullet recap: what was installed, how to trigger the loop (paste the §1 expander snippet), and how to remove anything (delete the files you created — list them). Offer one example prompt that exercises the workflow end to end (e.g. *"Write a spec for feature X in specs/, then run the dev loop — red, green, double refactor, changelog, simplifier + reviewer, apply all findings. Do not ask questions."*).

---

## FAQ

**Q: I only have a Mac / a different terminal. Is this useless?**
No. The dev loop (§1), the workspace (§2), verification (§9), loop engineering (§6), and the token economics (§11) are terminal-agnostic — adopt those first. Only §3's WezTerm keybindings, the WSL image-paste trick, and superCockpit are Windows+WSL2-specific; translate or skip them.

**Q: Why can't you just download the config files for me?**
They sit behind a PIN-gated route (`/ai-development/configs/…`). An agent fetch hits the gate, not the file. The student, logged in on the browser, downloads each one and hands over the local path. This is by design — the configs are a paid-course asset.

**Q: Do I need all five TUIs and a Stream Deck to start?**
No. They're the top of the friction ladder — build them only when a friction is *"worth one page of spec."* Start with the dev loop and one or two shell aliases. The TUIs aren't downloadable yet anyway.

**Q: Isn't `--dangerously-skip-permissions` reckless?**
It's *"only sane because of the verification in §9."* The whole point is that a fresh adversarial verifier — not the executing agent — decides "done." Don't skip permissions without a strict verification gate.

**Q: One git branch, really?**
Yes. Branches exist because humans can't safely co-edit. Well-partitioned agents don't collide (boundaries + lint-enforced module walls, §6). They need a predictable linear playground, not merge ceremony. Scale this to your comfort — it's a discipline, not a mandate.

**Q: Which model should write my code?**
Not your best one. The best model advises, decomposes, unblocks, and judges (§11) — Opus is the default worker, Sonnet does mechanical waves, Haiku does volume classification. Tier by decision density, then verify.

**Q: The agent said it finished. Do I believe it?**
No — *"the shape of completion is not completion."* Spawn a **fresh** agent with the prosecutor prompt (§9), demand a receipt for every claim, and treat the first agent's summary as claims to attack. Done = the verifier failed to kill it.

**Q: How do I know the setup worked?**
Run the honest test: start a workflow in the evening, check its state at breakfast. If it stopped after ten minutes to ask a question, you have a hole in your `/rules` or `/specs` (§10) — or a verification gate you skipped (§9).

---

## Reference

**Download URLs** (student fetches while logged in; agent cannot):

| What | URL |
|------|-----|
| Rulebook (browse) | `/ai-development/rules` |
| Rulebook (download whole set) | `/ai-development/rules/download` |
| WezTerm config | `/ai-development/configs/wezterm.lua` |
| Starship config | `/ai-development/configs/starship.toml` |
| tmux config | `/ai-development/configs/tmux.conf` |
| Claude Code status line | `/ai-development/configs/statusline.mjs` |
| The Collective | collective.asajj.cz (private beta — do not install yet) |
| TUIs / Unimatrix | not open yet — announced in-course |

**Key numbers:** speed band **9–14 windows**; single-window leash 30 min – 8 h. Rulebook **180+ rules / 27 categories** (required/recommended/optional; router `crossroads.md`, entry `_index.md`). June run: 4 h setup, 8 primary agents (1 ingestion + 7 generation), 12+ h autonomous, **56/59 tasks**, one git branch, Opus + Anthropic Direct API. superCockpit: 2 windows / 7 tabs / 22 panes. LightRAG ~80,000 entities (:9621). Batch API ≈ half price (cheaper above ~200 judgments; MAX account cheaper below). fleetops `Stalled?` threshold 300 s.

**One-liners to reuse verbatim:** *"Do not ask questions. This is unattended operation."* · *"Can't you work in parallel and spawn more agents?"* · *"Return conclusions, not transcripts."* · *"Calculate this from an actual test; do not guess."* · *"Do not request human intervention."*

*Source of everything above: the 15-lesson AI Development Academy at https://robertvojacek.cz/ai-development. When this pack and the course disagree, the course wins.*
