# Best practices: configurable components

## 1. Separate **data** from **rendering**

- **Config** = what appears (labels, hrefs, flags, order).
- **Component** = how it looks (layout, spacing, icons, a11y).
- Never encode visual rules inside JSON; keep config declarative (“what”), not presentational (“how”).

## 2. One **canonical shape** + optional **adapters**

- Define a **runtime model** (TypeScript types or Zod schema) that the UI consumes.
- If editors use YAML, CMS, or a “reduced” DSL, **parse → validate → map** into that model once at the boundary.
- Avoid the UI reading three different shapes.

## 3. **Validate at the boundary**

- Parse unknown input (JSON file, API, env) and **fail fast** with clear errors (which key, which row).
- Prefer **Zod** / **schema** for team scale; manual checks are fine for small projects.
- Invalid config should not silently render empty or wrong nav.

## 4. **Stable IDs** for keys and analytics

- Every row/link should have a stable `id` (not display text) for React keys, tests, and telemetry.
- Changing copy should not break keys.

## 5. **Defaults + overrides**

- Sensible defaults in code; config only overrides what differs.
- Avoid duplicating the whole tree for tiny changes.

## 6. **Version the schema** (when it grows)

- Add `"version": 1` to config or filename (`sidebar.v2.json`) when you make breaking changes.
- Migration script or adapter per version beats one mega parser.

## 7. **Where config lives**

| Source            | Good for                          | Watch out for                          |
|-------------------|-----------------------------------|----------------------------------------|
| TS const / object | Type-safety, refactors, same repo | Non-devs can’t edit without deploy     |
| JSON in repo      | Simple, diffable, portable        | No types until you validate            |
| YAML              | Human-friendly                    | Needs sync step or server-only parse   |
| CMS / API         | Marketing, frequent edits         | Loading, caching, auth, stale UI       |
| Env flags         | Dev/stage/prod toggles            | Not for large structure — use sparingly |

## 8. **Composition over giant config**

- Prefer **slots** (`header`, `children`, `footer`) or small **registered blocks** over one 200-field JSON.
- Config describes **structure + references**; heavy UI stays in components.

## 9. **Accessibility**

- Config should carry **machine meaning**: `ariaLabel`, `title` for icon-only controls, landmark roles where relevant.
- Don’t rely on pretty labels alone for screen readers.

## 10. **Test the parser, snapshot the UI**

- Unit tests: invalid config → expected error; valid minimal config → expected model.
- Optional: one snapshot or smoke test for the rendered shell.

## 11. **Documentation**

- One short **schema doc** (like `meta-mini-sidebar-config-format.md`): fields, enums, one full example.
- Keep examples **copy-paste valid**.

## 12. **Security**

- If config is ever user-supplied or from URL: **sanitize URLs** (allowlist paths), never `eval`, never raw HTML unless sanitized.

---

**Summary:** Define a single validated runtime model, parse everything into it at the edge, keep rendering dumb, use stable ids, and document one canonical format.
