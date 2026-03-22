# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What This Is

**Obsidian Dataview** - An Obsidian plugin that treats a vault as a queryable database. Users write DQL (Dataview Query Language) or JavaScript queries in codeblocks to render tables, lists, tasks, and calendars from frontmatter/inline fields.

Four query modes: DQL (`dataview` block), inline expressions (`= expression`), DataviewJS (`dataviewjs` block), inline JS (`$= expression`).

## Commands

```bash
bun run dev          # Watch mode → outputs to test-vault/.obsidian/plugins/dataview/
bun run build        # Production build → build/
bun run lib          # Library-only build → lib/
bun run test         # Run Jest tests
bun run bdd          # Jest watch mode
bun run format       # Prettier format
bun run check-format # Check formatting
```

For local dev: run `bun run dev`, then open `test-vault/` in Obsidian with the Dataview plugin enabled.

To run a single test file: `bun run jest src/test/path/to/file.test.ts`

## Architecture

### Data Flow

```
Obsidian file change
  → data-import/ (parse markdown, inline fields, CSV)
  → data-index/FullIndex (vault-wide index: files, tags, links, metadata)
  → query/engine.ts (execute DQL against index)
  → ui/ (render results as Preact components)
```

### Key Directories

| Dir | Purpose |
|-----|---------|
| `src/main.ts` | Plugin entry point — registers codeblock processors, initializes index & API |
| `src/api/` | Public API (`DataviewApi`, `DataviewInlineApi`), `DataArray` (query result wrapper) |
| `src/data-index/` | `FullIndex` — maps vault paths → metadata; handles tags, links, backlinks |
| `src/data-import/` | Markdown parsing, inline field extraction, CSV import; web worker for async parsing |
| `src/data-model/` | Core types: `Literal`, `Link`, `PageMetadata`, `DataObject`, `Widget` |
| `src/expression/` | Expression parser (Parsimmon) and evaluator; function implementations |
| `src/query/` | DQL parser, AST types, query execution engine |
| `src/ui/` | Preact components for tables/lists/tasks; CodeMirror extensions for Live Preview |

### Build System

- **Rollup** bundles everything; dev build targets `test-vault/`, prod targets `build/`
- External (not bundled): `obsidian`, all `@codemirror/*` packages
- Web workers (in `data-import/`) are bundled separately via rollup web-worker plugin
- JSX uses **Preact** (`h` factory) — not React

### Key Types

- `Literal` — the core value type (string, number, boolean, Date, Link, array, object, etc.)
- `PageMetadata` — all extracted data from a single markdown file
- `FullIndex` — the main in-memory index, subscribed to Obsidian vault events
- `DataArray<T>` — lazy functional array with query/sort/group methods (in `api/data-array.ts`)

### Testing

Tests live in `src/test/`. Uses Jest + ts-jest, jsdom environment. Module paths resolve from `src/` as base.
