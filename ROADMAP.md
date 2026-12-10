# Roadmap — trip-planner

**Current stage: Ship**
**Next up:** a final `/repo-review` before the next feature spec. Parked major upgrades:
TypeScript 7, then Prisma 8 once it is generally available.

Lifecycle: Define → Plan → Build → Verify → Review → Ship.
Agents: read this file at session start, state the current stage and next unchecked item before
any other work, and update it before ending. Product and design decisions belong to the user:
ask, never decide for them.

## 1 · Define — done

`docs/Trip_Planner_Product_Scope.md`. Skills: superpowers:brainstorming, grill-with-docs,
feature-scope-docs.

## 2 · Plan — done

`docs/Trip_Planner_Tech_Scope.md` and `docs/adr/`; ADR-0019 is the design direction.
Skills: superpowers:writing-plans, to-issues, hallmark.

## 3 · Build — done (the only stage where feature code happens)

Phases 1-4 merged and live. Skills: tdd, ponytail.

## 4 · Verify — done

Playwright suites, production smoke (`npm run test:e2e:prod`), 2026-08 UI audit.
Skills: run, webapp-testing, diagnose.

## 5 · Review — done

2026-09 full-repo pass. Skills: code-review, simplify, web-design-guidelines.

## 6 · Ship — recruiter-ready

- [x] README with screenshots.
- [x] Deployed demo: https://trip-planner-cyan-five.vercel.app
- [ ] Final `/repo-review` clean after the 2026-09 pass.

API docs are not needed unless the extension API grows (ADR-0017); revisit at the next feature
spec. Exit: `/repo-review` comes back clean. Skills: repo-review.

Docs before code, the backend enforces, never skip a stage (shrink it instead).
