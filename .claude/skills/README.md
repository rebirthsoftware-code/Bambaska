# Project skills

Third-party design skills vendored into this repository so that every Claude Code
session on it (cloud or local) loads them. They are guidance documents only: no
executables, hooks or network calls are installed.

| Skill | Source | Commit | License | What is here |
| --- | --- | --- | --- | --- |
| `impeccable` | github.com/pbakaus/impeccable | `c4e8ace` | Apache 2.0 | `SKILL.md` and `reference/` playbooks, unmodified |
| `emil-design-eng` | github.com/emilkowalski/skills | `82d613b` | MIT | unmodified |
| `review-animations` | github.com/emilkowalski/skills | `82d613b` | MIT | unmodified |
| `fix-layout-shift` | github.com/emilkowalski/skills | `82d613b` | MIT | unmodified |

## Deliberately left out

- **impeccable `scripts/`** (launcher, downloaded engine binary, live-browser
  scripts) and its Claude Code hooks. The engine is a platform binary fetched at
  run time that would execute on every edit. The skill documents a
  "Launcher unavailable" path, which is what applies here: read the playbooks
  directly and verify pages with the project's own browser checks.
- The other 20 skills in `emilkowalski/skills` (Swift, Expo, mobile-native and
  similar) are not relevant to this Next.js site.

To update a skill, re-copy the same paths from a newer upstream commit and change
the commit column above.
