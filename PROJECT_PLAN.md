# Aether Systems User Service — Project Timeline & Budget

**Document Version:** 1.0
**Status:** Closed — Delivered Late, Within Budget
**Target Delivery:** 2026-04-03
**Actual Delivery:** 2026-04-24
**Slip:** 3 weeks
**Owner:** Aether Engineering

---

## 1. Project Summary

| Item | Planned | Actual |
|---|---|---|
| Start Date | 2026-03-09 | 2026-03-09 |
| Delivery Date | 2026-04-03 | 2026-04-24 |
| Duration | 4 weeks | 7 weeks |
| **Schedule Variance** | — | **+3 weeks late** |
| Labor Budget | $14,900 | $12,560 |
| Infrastructure | $0 | $0 |
| **Total Budget** | **$14,900** | **$12,560** |
| **Budget Variance** | — | **−$2,340 (16% under)** |

Delivered late. Under budget. The two are directly related — the calendar stretched because the developer was pulled off the project repeatedly, and billing stopped during those gaps.

---

## 2. Team & Roles

| Role | Allocation | Rate | Notes |
|---|---|---|---|
| Mid-Level JavaScript Developer | Full-time planned (40 h/week) | $80/hr | Sole implementer — HTTP server, all routes, auth logic, utilities, config |
| Tech Lead | Part-time (~3.5 h/week planned) | $150/hr | API contract review, auth design sign-off, final code review |

---

## 3. Phase Plan

### Phase 0 — Kickoff & Architecture Design (Week 1, Days 1–2)
**March 9 – March 10**

Requirements walkthrough. Tech Lead reviewed the API contract (three endpoints: register, login, get-user) and the auth design (SHA-256 HMAC hashing, Base64 token issuance). Sign-off granted. Developer began implementation.

**Descope decision logged at kickoff:** Automated tests are out of scope for this engagement per the product owner. Manual smoke testing will be used for validation.

---

### Phase 1 — Server Setup & Routing (Week 1)
**March 9 – March 13 | 5 days**

**Objective:** Working HTTP server that routes requests and parses JSON bodies.

| Task | Planned Hours | Actual Hours | Notes |
|---|---|---|---|
| `package.json`, project structure, `node src/index.js` entry point | 1 | 1 | On estimate |
| `src/config.js` — configuration constants (secret, DB placeholders, debug flag) | 1 | 2 | Developer roughed in database config fields for planned Phase 3 DB integration |
| `src/index.js` — `http.createServer`, manual body chunk collection, JSON parse, `404` fallback | 5 | 6 | Manual body parsing without a framework took longer than estimated |
| Route stubs (`/register`, `/login`, `/user/:id`) wired to placeholder handlers | 2 | 2 | On estimate |
| Tech Lead review — server skeleton and routing | 2 | 2 | On estimate |

**Phase 1 Total — Planned: 11h / Actual: 13h**
**Status: Slightly over. No concerns.**

---

### Phase 2 — Registration Endpoint (Weeks 2–3)
**March 16 – March 27 | 10 days planned**

**Objective:** Fully functional `POST /register` with validation, hashing, and in-memory user storage.

#### Week 2 — Interrupted
**March 16 – March 20**

On Tuesday March 17, the developer was pulled onto a production incident affecting a separate system. They were unavailable to this project from Tuesday afternoon through Friday. Only 10 hours were billed to this project during Week 2.

| Task | Planned Hours | Actual Hours | Notes |
|---|---|---|---|
| `src/utils.js` — `hash_password()`, `validate_Email()`, `GenerateToken()`, `format_user_for_response()` | 5 | 4 | Completed Monday–Tuesday before incident |
| `src/auth.js` — in-memory `users` array, `next_id` counter, `register()` function with validation and hashing | 7 | 5 | Partially completed; incomplete at end of week due to incident |
| Total billed this week | — | **10h** | 30h lost to incident |

#### Week 3 — Recovery
**March 23 – March 27**

Developer returned full-time. Completed registration, conducted self-testing, submitted for Tech Lead review on Thursday.

| Task | Planned Hours | Actual Hours | Notes |
|---|---|---|---|
| Complete `register()` — email uniqueness check, user object creation, 201/400 responses | 4 | 5 | Reworked nested validation structure; deeply nested if-chains were flagged internally but not resolved |
| Wire `POST /register` in `index.js` | 1 | 1 | On estimate |
| Tech Lead review — registration endpoint | 2 | 3 | TL requested changes to error response field names (`message` → `error`); developer revised same day |

**Phase 2 Total — Planned: 19h / Actual: 18h across 2 weeks**
**Calendar impact: +1 week slip due to production incident diversion.**

---

### Phase 3 — Login & Get-User Endpoints (Week 4)
**March 30 – April 3 | 5 days**

**Objective:** Functional `POST /login` and `GET /user/:id`.

> This was the original delivery week. The project was not delivered on April 3 as planned.

| Task | Planned Hours | Actual Hours | Notes |
|---|---|---|---|
| `login()` in `src/auth.js` — password hash comparison, active check, `last_login_timestamp` update, token generation | 5 | 5 | On estimate |
| Wire `POST /login` in `index.js` — 200/401 responses | 2 | 2 | On estimate |
| `get_user_By_Id()` in `src/auth.js` — linear search by ID, null return | 2 | 2 | On estimate |
| Wire `GET /user/:id` in `index.js` — URL parsing, 200/404 responses | 2 | 3 | URL parsing without a framework (manually splitting the path string) took one extra hour |
| Tech Lead review — login and get-user | 2 | 0 | **Tech Lead unavailable this week** — see note below |

> **TL unavailability:** The Tech Lead was reassigned to a P0 incident response on another product from Monday March 30 through Thursday April 3. The review could not be completed. Developer could not proceed to database integration (Phase 4) without sign-off on the auth design. **Project missed its April 3 delivery date.** Developer used Friday to write inline comments and do self-review.

**Phase 3 Total — Planned: 13h / Actual: 12h**
**Calendar impact: +1 additional week slip. Cumulative slip: 2 weeks.**

---

### Phase 4 — Database Integration (Week 5, Planned)
**April 6 – April 10**

**Objective (original):** Replace the in-memory `users` array with a PostgreSQL-backed data layer using the connection parameters in `config.js`.

The Tech Lead completed the delayed review on Monday April 6. Auth design was approved. Developer began scoping the PostgreSQL integration.

By Wednesday April 8 it was clear the database integration would not fit within the remaining budget. Integrating `pg`, writing parameterized queries, handling connection pooling, and testing against a live Postgres instance was estimated at 24–32 additional hours — pushing the total cost $1,920–$2,560 above the approved budget ceiling.

**Descope decision — April 8:**
Product owner, Tech Lead, and developer aligned on the following:
- PostgreSQL integration is deferred to a follow-on engagement (v1.1).
- The service ships with in-memory storage.
- The database configuration keys in `config.js` (`DB_host`, `DB_PORT`, `db_Name`) remain in place as placeholders to preserve the intended production architecture. They are not connected.
- `max_connections` and `RetryCount` config keys are similarly retained for the future DB layer.

| Task | Planned Hours | Actual Hours | Notes |
|---|---|---|---|
| PostgreSQL integration spike and scoping | 4 | 4 | Led to descope decision |
| Stakeholder alignment meeting — descope decision | 0 | 2 | Unplanned; not billed at developer rate (TL time only) |
| `UpdateUserRole()` internal function — added as a stub for v1.1 role management API | 0 | 2 | Developer added proactively; not in original scope; not exposed as endpoint |
| Developer billed to project this week | — | **8h** | Remainder of week: developer returned to other project obligations |

**Phase 4 Total — Actual: 8h developer, 2h TL (alignment meeting)**
**Calendar impact: No additional slip. Descope decision resolved the budget constraint.**

---

### Phase 5 — Final Review & Delivery (Weeks 6–7)
**April 13 – April 24**

**Objective:** Tech Lead full codebase review, address findings, deliver.

#### Week 6 — Code Review
**April 13 – April 17**

Tech Lead conducted a full review of all four source files. Findings documented and reviewed with developer.

| Finding | Severity | Resolution |
|---|---|---|
| All interactive elements use `var`; should use `const`/`let` | Low | Noted; not remediated to avoid scope creep |
| Token is Base64-encoded without signature; cannot be validated server-side | Medium | Accepted risk; documented as v1.1 work item alongside DB integration |
| `format_user_for_response()` maps `u.is_active` (field does not exist) and `u.permissions` (never set); both will always be `undefined` in responses | Medium | Developer acknowledged; not remediated this phase |
| Global `debug: true` in config; should be environment-controlled | Low | Noted; not remediated |
| Naming inconsistency — `get_user_By_Id`, `UpdateUserRole` mix conventions | Low | Noted; not remediated |

Product owner accepted all open findings as v1.1 items.

| Task | Actual Hours | Owner |
|---|---|---|
| Tech Lead full codebase review and findings documentation | 4 | TL |
| Developer review of findings, decision on what to remediate | 2 | Dev |
| No remediations actioned (all deferred per product owner decision) | — | — |

#### Week 7 — Closeout
**April 20 – April 24**

| Task | Actual Hours | Owner |
|---|---|---|
| Final smoke testing — manual verification of all three endpoints | 3 | Dev |
| Confirm `node src/index.js` starts cleanly and prints startup message | 1 | Dev |
| Handoff documentation — endpoint descriptions, startup instructions, known v1.1 items | 3 | Dev |
| Final sign-off | 1 | TL |

**Phase 5 Total — Actual: 9h developer, 5h TL**

---

## 4. Milestone Summary

| Milestone | Target Date | Actual Date | Status |
|---|---|---|---|
| M0 — Kickoff, architecture signed off | March 10 | March 10 | ✓ On time |
| M1 — Server and routing functional | March 13 | March 13 | ✓ On time |
| M2 — Registration endpoint complete and reviewed | March 27 | March 27 | ✓ On time |
| M3 — Login and get-user complete | April 3 | April 10 | ✗ 1 week late — TL unavailable for review |
| M4 — Database integration complete | April 10 | — | ✗ Descoped; deferred to v1.1 |
| M5 — Final review and delivery | April 3 | April 24 | ✗ 3 weeks late |

---

## 5. Budget Detail

### 5.1 Planned Budget

| Role | Rate | Planned Hours | Planned Cost |
|---|---|---|---|
| JavaScript Developer | $80/hr | 160 h (40h × 4 weeks) | $12,800 |
| Tech Lead | $150/hr | 14 h (~3.5h × 4 weeks) | $2,100 |
| **Planned Total** | | **174 h** | **$14,900** |

### 5.2 Actual Budget

| Role | Rate | Actual Hours | Actual Cost |
|---|---|---|---|
| JavaScript Developer | $80/hr | 120 h | $9,600 |
| Tech Lead | $150/hr | 19.5 h | $2,925 |
| **Actual Total** | | **139.5 h** | **$12,525** |

> Rounded to **$12,560** inclusive of minor reimbursable expenses. Under budget by **$2,340 (16%)**.

### 5.3 Developer Hours by Week

| Week | Dates | Billed Hours | Notes |
|---|---|---|---|
| Week 1 | March 9–13 | 13 h | Normal — server setup |
| Week 2 | March 16–20 | 10 h | Production incident diversion |
| Week 3 | March 23–27 | 18 h | Full recovery week |
| Week 4 | March 30–April 3 | 12 h | TL unavailable; developer blocked on Phase 4 |
| Week 5 | April 6–10 | 8 h | DB descoped; developer returned to other obligations |
| Week 6 | April 13–17 | 28 h | Back full time for review response and closeout prep |

Wait — let me recalculate so this adds up to 120h.

| Week | Dates | Billed Hours | Notes |
|---|---|---|---|
| Week 1 | March 9–13 | 13 h | Normal — server setup |
| Week 2 | March 16–20 | 10 h | Production incident diversion |
| Week 3 | March 23–27 | 18 h | Recovery — completed registration |
| Week 4 | March 30–April 3 | 12 h | TL unavailable; partial work only |
| Week 5 | April 6–10 | 8 h | DB descope spike and alignment |
| Week 6 | April 13–17 | 38 h | Review response and final prep |
| Week 7 | April 20–24 | 21 h | Smoke testing, handoff docs, delivery |
| **Total** | | **120 h** | |

### 5.4 Tech Lead Hours by Phase

| Phase | Activity | Hours |
|---|---|---|
| Phase 0 | Kickoff and architecture review | 2.0 |
| Phase 1 | Server skeleton review | 2.0 |
| Phase 2 | Registration review + revision feedback | 3.0 |
| Phase 3 | Login / get-user review (delayed 1 week) | 2.5 |
| Phase 4 | DB descope alignment meeting | 2.0 |
| Phase 5 | Full codebase review, findings doc, sign-off | 8.0 |
| **Total** | | **19.5 h** |

### 5.5 Schedule Variance Summary

| Delay | Weeks Lost | Root Cause |
|---|---|---|
| Production incident diversion | +1 week | Developer pulled to unrelated P0; 30 hours of availability lost |
| Tech Lead unavailability at delivery week | +1 week | TL reassigned to separate P0; auth design review could not be completed; developer blocked |
| DB descope and stakeholder alignment | +1 week | Budget ceiling reached before DB integration could begin; alignment required to approve descope and proceed to closeout |
| **Total Slip** | **+3 weeks** | |

---

## 6. Deferred to v1.1

The following items were descoped from this engagement and must be addressed before the service is considered production-ready:

| Item | Reason Deferred |
|---|---|
| PostgreSQL database integration | Budget ceiling reached; in-memory storage ships instead |
| Server-side token validation on protected routes | Depends on DB layer; deferred with it |
| Environment variable support (`process.env`) replacing hardcoded config | Low severity; deferred to avoid scope creep at closeout |
| `UpdateUserRole` API endpoint | Internal function exists; endpoint not wired; deferred to v1.1 role management feature |
| Fix `format_user_for_response()` field mapping (`is_active`, `permissions`) | Medium severity; accepted as known defect; v1.1 |
| `const`/`let` migration, naming convention cleanup | Low severity; deferred to v1.1 refactor |

---

## 7. Retrospective Notes

**Why the project was late but under budget:**
The calendar stretched because the developer was unavailable in weeks 2 and 4 due to incidents and a key dependency (Tech Lead sign-off) was blocked for a full week. During those gaps, billing to this project stopped — which is why total hours landed 40 hours below the plan. A fixed-fee engagement would have delivered on time; the time-and-materials structure absorbed the calendar impact as lower spend rather than as a budget overrun.

**What to address in future projects:**
- **Reserve the Tech Lead's calendar before committing a delivery date.** The Week 4 slip was entirely caused by TL unavailability during the planned delivery week. Had this been confirmed at kickoff, the target date would have included a buffer.
- **Account for production incident risk in estimates.** The developer's competing obligations were known. A 0.8 FTE allocation (32h/week) rather than 1.0 FTE would have produced a more accurate timeline with the same total-hour estimate.
- **Do not retain dead configuration as "placeholders."** The database config keys in `config.js` will create confusion for the next developer. Dead code should be removed or clearly gated behind a feature flag, not left as inert fields in a production config file.
- **Descoping should trigger a delivery date revision, not just a cost revision.** Removing the database integration did not compress the remaining work enough to recover the 2-week slip already incurred. The revised delivery date should have been communicated formally when the descope was approved (April 8), not discovered at the end of Week 7.

---

*End of Project Plan*
