# PM English changelog

This log gives contributors and Codex a shared record of changes. Start with the [architecture](АРХИТЕКТУРА.md) and the latest entries below, then read the code relevant to your task. See [AGENTS.md](AGENTS.md) for update requirements and [PROGRESS.md](PROGRESS.md) for detailed implementation notes and earlier reports.

Add new entries at the top. Each entry describes one coherent change and is committed with it. Include the UTC timestamp, purpose, scope, affected files, compatibility, verification, and remaining work. Mark incomplete work explicitly. Keep entries from both sides when merging branches.

## Entries

### 2026-11-21 19:01:08 UTC — Confirm Python-first self-service mobile planning

- **Status and references** Planning-only update to draft [PR #10](https://github.com/languages-with-cases/pm-english/pull/10), branch `docs/nomadenglishlearner-developer-roadmap`, based on [c099652](https://github.com/languages-with-cases/pm-english/commit/c0996528d99a86b6016426679204c9cbaa9800b6). The prior merge from main and CHANGELOG.md translation/rename are preserved.
- **Decisions and purpose** Recorded the owner's 2026-11-21 choices: Python is the first lesson language; the target release is self-service; a mobile app is required and Expo is a candidate; no production learner data needs migration; availability and schedules will be settled later. Separated live AI help, automatic assessment and integrated Python execution, leaving unresolved implementation choices explicit.
- **Plan changes** Reworked M2–M5 around self-service feedback, the selected mobile/Python workflow, physical-device checks and completion without routine staff intervention. Retained facilitated M1 research, separate unseen follow-up tasks, bounded evidence claims and independent PM exploration. Removed legacy-data migration and mandatory human grading from release dependencies. Added a clear inventory of committed planning versus unimplemented fixtures/software.
- **Files** `docs/nomadenglishlearner/developer-roadmap.md`, `docs/nomadenglishlearner/first-lesson-protocol.md`, the planning note in `АРХИТЕКТУРА.md`, and this log. Corresponding Linear M1 issue descriptions and project roadmap summary are updated to the same direction.
- **Compatibility** Runtime code, content, IDs, XP, persistence, authentication, offline assets and deployment are unchanged by this revision. No existing files/data are reset. No Expo application, Python runner, automated evaluator or learner result is claimed.
- **Verification** Checked the original planning inventory, current PR/branch and repository instructions; checked relevant Expo documentation; reviewed the revised gates for consistency; checked relative links, issue IDs, catalogue entries and whitespace. Game/runtime tests are unnecessary for this Markdown-only revision. Mobile, learner and real-service validation remain future work.
- **Next steps** Finalize the Python protocol/fixtures and collect M1 evidence. During M2, settle phone-only versus computer-companion use, initial mobile platforms, self-service feedback and Python execution. Record availability and delivery dates later.

### 2026-11-21 18:36:12 UTC — Merge the Developer roadmap with main and translate the changelog

- **Status and references** Draft [PR #10](https://github.com/languages-with-cases/pm-english/pull/10) on `docs/nomadenglishlearner-developer-roadmap`. The merge commit incorporates `main` at `15c74f8`.
- **Changes and scope** Resolved the changelog conflict by keeping both branches’ entries in reverse chronological order. A separate commit translates the full log into English, renames it to `CHANGELOG.md`, and updates the current links in `AGENTS.md`, `README.md`, and `АРХИТЕКТУРА.md`. Historical filenames remain in historical records.
- **Compatibility** The translation is documentation-only. The merge brings in the offline and artwork changes documented below.
- **Verification** Compared the dated entries and their historical link targets, checked the local Markdown links, ran the structure and file-catalog checks, and ran `git diff --check`.

### 2026-11-20 12:29:02 UTC — Fullscreen splash screen and PNG icons

- **Status** Prepared on `fix/fullscreen-splash-png-icons`, based on `main` at `aed4a43`. Deployment was unconfirmed at the time.
- **Changes** `object-fit: cover` fills the viewport with the splash artwork and allows cropping. A dedicated opaque 180×180 PNG replaced the JPEG as the Apple touch icon. The manifest uses 192×192 and 512×512 PNGs. A 32×32 favicon and iOS standalone metadata were added. The PNGs were exported from the previous square source with its design intact. The CSS cache version and offline snapshot were updated.
- **Files** HTML, manifest, `career.css`, four PNGs, `offline-assets.js`, the architecture guide, the changelog, and `PROGRESS.md`. Tracks, chapters, stages, exercises, IDs, XP, progress, and authentication were unaffected.
- **Remaining work** The latest photo was visible in chat, but the environment had access only to the two previous JPEGs. The previous portrait image is still in use pending receipt of the latest photo as a file.
- **Verification** All four structure and offline unit checks passed, as did the full offline browser suite, Prettier, and `git diff --check`. Chromium verified cover behavior at 390×844, 375×667, and 1280×800, decoded the 180×180, 192×192, and 512×512 PNGs, and checked the HTML links. Adding the shortcut on a physical iPhone could not be tested.

### 2026-11-20 12:03:28 UTC — New PM English splash screen and square icon

- **Status** Prepared on `feat/new-launch-artwork`, based on `main` at `04fbf32`. Deployment was unconfirmed at the time.
- **Changes** The first attached image became the portrait splash screen. The second became the square icon in the manifest and Apple touch icon. The original JPEGs were copied byte for byte. Removing the previous scaling, masking, and offsets let the full splash image appear on phones and desktops. The superseded `app-icon.svg` was removed. The historical `splash.jpg` was retained so the previous artwork’s provenance could be checked.
- **Files** `index.html`, manifest, launch and app-icon JPEGs, career and lesson CSS, `offline-assets.js`, the architecture guide, and the changelog. The CSS cache versions were updated.
- **Compatibility** Tracks, chapters, stages, exercises, IDs, XP, authentication, storage keys, and thresholds were unaffected. Regenerating the offline snapshot includes the updated assets.
- **Verification** All four structure and offline unit checks passed. Chromium displayed the full splash image without masking or distortion at 390×844, 375×667, and 1280×800 and verified the icon link. The full offline browser suite passed for all five tracks, saved progress, reloads, cache updates, and recovery after a checksum rejection. Prettier and `git diff --check` passed. A physical iPhone was unavailable. An existing shortcut may need to be removed and added again.

### 2026-11-20 11:38:58 UTC — Use launch artwork for the iPhone icon

- **Status** Prepared on `fix/iphone-launch-icon`, based on `main` at `6eb81f7`. Deployment was unconfirmed at the time.
- **Changes** The Apple touch icon in the HTML points to the same `splash.jpg` shown during launch. The iPhone and iPad Home Screen label is PM English. The original image was reused byte for byte, and the offline snapshot checksum was updated.
- **Files** `index.html`, `offline-assets.js`, the architecture guide, and the changelog. Tracks, chapters, stages, IDs, XP, thresholds, authentication, and persistence were unaffected.
- **Verification** HTML structure, the icon link, all four offline and structure checks, the original image, the full file catalog, the offline snapshot, Prettier for HTML, and `git diff --check` passed. Installation on a physical iPhone was unavailable in this environment.
- **User instructions** After receiving the update, remove the old shortcut and add the site again from Safari while retaining its site data.

### 2026-11-20 11:22:45 UTC — Verify the deployed offline mode

- **References** [PR #11](https://github.com/languages-with-cases/pm-english/pull/11) merged into `main` at [b2221c3](https://github.com/languages-with-cases/pm-english/commit/b2221c3534ff25b0edf35403cd3df2d58486a733). The deploy job in [Pages run 44726990338](https://github.com/languages-with-cases/pm-english/actions/runs/44726990338) completed successfully at **2026-11-20 11:22:31 UTC**.
- **Verification** On the live HTTPS site, a real Chromium service worker downloaded all 60 assets, verified each SHA-256 checksum, and used the scope `/pm-english/`. With the network disabled, a cold reload restored saved XP, career and Additional exercises worked for all five tracks, and the offline indicator appeared. The viewport was 390 px wide and the page reported zero errors. The isolated profile kept user accounts out of the test.
- **Files** The architecture guide, the changelog, and `PROGRESS.md`. Code, tracks, chapters, stages, IDs, XP, unlock rules, storage, and Firebase configuration were unaffected. The verification notes were prepared in `docs/offline-release-verification` based on `b2221c3`.
- **Limits** Physical iOS and Android devices and real Firebase sign-in were outside verification. Authentication and cloud sync require an internet connection. Push notifications were outside scope. Offline mode implementation was complete.

### 2026-11-20 11:18:17 UTC — Load the app and learn offline

- **Status** Implemented on `feat/offline-loading`, based on `main` at `e004e8b`, and deployed through [PR #11](https://github.com/languages-with-cases/pm-english/pull/11). The entry above records deployment confirmation and live verification.
- **Changes** Added a complete, verifiable cache of the materials for all five tracks, a manifest and icon, and an offline readiness indicator under Progress → Settings. An update waits for the old tabs to close before replacing the application cache. The first visit requires an internet connection. Firebase Spark is sufficient. Push and a new backend were outside scope.
- **Persistence** Local writes continue while Firebase acknowledgments are pending. Cloud snapshots are sent in order, with a user ID check and a retry on reconnection. Storage keys, `RESET_TAG`, the legacy format, IDs, XP, chapter thresholds, exercises, and tracks were unaffected.
- **Files** `index.html`, manifest, service worker and offline asset list, new icon, offline feature, boot, storage and progress modules, generator, npm scripts, new unit and browser tests, and documentation. See the architecture guide for the full catalog.
- **Verification** `npm test` passed 9 of 9 tests, and `check`, `format:check`, and `git diff --check` passed. Chromium tested offline reloads and exercises in all five tracks with progress persistence, a mobile viewport, cache replacement after the old client closed, rejection of a bad checksum, and recovery on a later download, all under the Pages subpath and with zero page errors. Unit tests cover stalled and failed cloud writes, queuing, reconnecting, and user ID checks. Additional regression checks passed for 15 correct and 15 incorrect attempts, 44 steps, keyboard selection, ordering and matching, reloads, legacy progress, track switching, and six mobile screens.
- **Limits** Sign-in, sync, and other network features require internet access. Physical iOS and Android devices and real Firebase were outside verification. Browsers may evict the cache.

### 2026-11-18 21:27:41 UTC — Plan the first NomadEnglishLearner Developer lesson and release

- **Status and references** Documentation prepared on `docs/nomadenglishlearner-developer-roadmap`, based on [e004e8b](https://github.com/languages-with-cases/pm-english/commit/e004e8bf525391d3cf85ca0a5aaa6d095360a05d). This work covered planning. The learner session, lesson implementation, merge, and deployment were outside scope.
- **Changes and purpose** Proposed a sequence from observing the learner’s usual debugging workflow to a limited Developer release. Defined what to assess when the learner asks a question in English, interprets an answer, verifies a fix, and explains the result. Documented separate scores for quality and assistance, criteria for proceeding or repeating the lesson, and what can be inferred from one learner and a small new cohort. Prepared the protocol, topics for focused reuse and migration review, and decisions on NOM-5, NOM-6, NOM-7, and subscriptions.
- **Linear** Created the PM English milestone “M1 — First observed Developer lesson” and issues [NOM-8](https://linear.app/nomadenglishlearner/issue/NOM-8), [NOM-9](https://linear.app/nomadenglishlearner/issue/NOM-9), [NOM-10](https://linear.app/nomadenglishlearner/issue/NOM-10), [NOM-11](https://linear.app/nomadenglishlearner/issue/NOM-11), [NOM-12](https://linear.app/nomadenglishlearner/issue/NOM-12), and [NOM-13](https://linear.app/nomadenglishlearner/issue/NOM-13). All six were in Backlog with assignees and deadlines open. Learner results were still pending.
- **Files** `docs/nomadenglishlearner/developer-roadmap.md`, `docs/nomadenglishlearner/first-lesson-protocol.md`, their links and catalog entries in `АРХИТЕКТУРА.md`, and this entry in the original `Изменения.md`.
- **Compatibility** The work left production code, all five tracks, learning data, case and task IDs, persistence, `RESET_TAG`, XP, points, thresholds, Firebase, and deployment unchanged. Decisions about carrying forward existing code, content, and data remain open.
- **Verification** Checked the findings against source at the base revision and the full descriptions of NOM-5, NOM-6, and NOM-7. Verified the protocol includes a separate unseen transfer task, accounts for standard help and additional assistance correctly, uses NE and NO for baseline skills that were not assessed, and tracks new and returning participants separately. Checked relative links, the file catalog, and diff whitespace. This Markdown-only change was verified without running the game tests, live UI, or real-account checks. Learner outcomes remain open.
- **Next steps** Finish preparing M1 and run the session. Use the observed results to decide what M2 should cover and estimate capacity before committing to dates. The roadmap remains a proposal for review.

### 2026-11-17 18:13:19 UTC — Verify the deployed app structure

- **Status and references** Code [67c4422](https://github.com/languages-with-cases/pm-english/commit/67c44220d9c0734fe20b7ae1a22fc098433d4487) from [PR #8](https://github.com/languages-with-cases/pm-english/pull/8) is in `main`. The completed deploy job records a successful [GitHub Pages deployment](https://github.com/languages-with-cases/pm-english/actions/runs/44144849542) at **2026-11-17 18:10:35 UTC**. The heading records when this entry was written.
- **Changes** Verified the live site after the reorganization. All 57 HTML, JS, CSS, and image assets matched the locally tested bytes. All 45 screens and the complete datasets for the five tracks matched the version before the reorganization. Checks also covered the original articles, emails, event, word preparation, and touch overscroll.
- **Compatibility** The legacy progress payload loaded successfully. All nine embedded practice formats were completed on the live site and their progress survived reload. All 126 variants were registered and the background was preserved. Checks used an isolated browser without a real account.
- **Files** `АРХИТЕКТУРА.md`, the original `Изменения.md`, and `PROGRESS.md`. This entry records verification of the existing code and data.
- **Verification** Live asset equality and differential browser parity passed. Relative links and the diff were checked when recording the results. Real Firebase sign-in, a hardware microphone, and physical devices were outside these checks.
- **Next steps** Implementation was complete.

### 2026-11-17 18:01:27 UTC — Split the monolithic HTML into an application structure

- **Status** Implemented and deployed through [PR #8](https://github.com/languages-with-cases/pm-english/pull/8) on `refactor/modular-static-app`, based on [c6d5a78](https://github.com/languages-with-cases/pm-english/commit/c6d5a78344c40e8e5ff0f1a005a53d97875b0d00). The heading records when this entry was written. The deployment timestamp is recorded above.
- **Changes** Slimmed `index.html` to a shell and moved inline CSS, JS, and base64 assets out of it. Organized `src/` into app, core, features, and UI, formatted the code, and moved styles and three images into assets. Career data was split into five tracks, and other data was grouped by purpose. The generator now reads a frozen source contract in `content/baseline.json`, with a provenance and checksum check, in place of executing the old HTML. Removed duplicate legacy case and LX data, preserved Product articles, emails, the event and text, and replaced the old render and case-entry hooks with explicit continuation functions.
- **Files** See `АРХИТЕКТУРА.md` for the full map. Added a README, npm lockfile and scripts, and Prettier. The generator writes to `data/career/`. Tests are organized into unit, browser, and helpers. Updated `AGENTS.md` for the new paths.
- **Compatibility** Preserved 470 cases and 678 steps, 15 Additional exercises, 126 embedded exercises, all IDs, plans, data, XP, thresholds, persistence, Firebase configuration, and visual presentation. Production remains static and requires neither a bundler nor a new backend. Small classic scripts preserve the shared HTML handler contract.
- **Verification at the time** Unit, structure, and formatting checks passed. Full data and configuration matched for all five tracks, and all 45 screens matched pixel for pixel. Word preparation, the article quiz, all 10 emails, the five event levels, and touch overscroll matched. Checks passed for 2,034 career choices, 1,410 tone choices, 470 build targets, all 126 embedded flows, 15 Additional exercises, legacy progress, keyboard and touch use, and targeted UI tests. Also verified the unchanged bytes of the baseline and images, all links, and the catalog of every resulting file.
- **Next steps** Implementation was complete. The entry above confirms the merge and successful Pages deployment. Real Firebase sign-in, a hardware microphone, and physical phones were outside these tests.

### 2026-11-17 17:27:24 UTC — Shared architecture guide and changelog for Codex sessions

- **Status** Added and checked the documentation on `docs/architecture-and-change-history`, based on [eef5496](https://github.com/languages-with-cases/pm-english/commit/eef549648f7475e68326f308f6ad205cd6715b55). The entry is included in the same commit as the documents, whose SHA is recorded by Git. The heading gives the preparation time.
- **Changes and purpose** Added a current description of the static app, a file map, and pointers for focused reading. Introduced a dated changelog with recent updates reconstructed from the record. The root `AGENTS.md` directs Codex to read the shared context and update the log as part of each change.
- **Files** `AGENTS.md`, `АРХИТЕКТУРА.md`, the original `Изменения.md`, and a short entry in `PROGRESS.md`.
- **Compatibility** The application, content, IDs, progress, XP, thresholds, authentication, and styles were unaffected. The agent doing the work writes the entry as instructed. No Git hook or CI generator was added.
- **Verification** Checked the facts against the modules, state container, generator, and Git history. The dataset contains 470 cases and 678 steps, 15 Additional exercises, and 126 embedded variants. Verified relative Markdown links, the existence of referenced commits, UTC dates, and `git diff --check`. Game browser tests were outside this Markdown-only change.
- **Next steps** Follow these instructions for future changes. Record unverified deployments and unfinished work separately from implementation.

### Historical entries and their timestamps

The entries below were reconstructed from commits on `main` and reports in `PROGRESS.md`. The timestamps are the corresponding Git commit times in UTC. The checks are the results recorded at each stage. Exact Pages deployment times and verification runs are documented in their own entries.

### 2026-11-17 15:51:07 UTC — Business Analyst: 42 embedded variants

- **References** [PR #6](https://github.com/languages-with-cases/pm-english/pull/6), [eef5496](https://github.com/languages-with-cases/pm-english/commit/eef549648f7475e68326f308f6ad205cd6715b55), included in `main`.
- **Changes** Replaced the third stage at levels 2, 4, 6, 8, 10, and 12 in all seven Business Analyst chapters. The 42 variants comprise 14 clarification questions with prepared answers, 14 processes with exceptions, and 14 Given / When / Then matching exercises. Difficulty builds toward contracts, evidence, and authority. Four processes accept either order for independent steps.
- **Files** `business-analyst-career-practice-data.js`, `career-practice.js`, script includes in `index.html`, Business Analyst styles scoped in `practice.css), Business Analyst unit and UI tests, and the shared browser test.
- **Compatibility** Preserved the existing 84 Product and Project variants, old IDs, the first and second stages, odd-numbered levels, Additional exercises, points, and saved progress.
- **Verification** Covered all 42 complete Business Analyst flows, answer keys against the facts and constraints, all valid orderings, persistence and XP, keyboard use, mobile width, isolation across three tracks, and the existing unit, UI, and Additional suites. Real Firebase sign-in and physical phones were outside these browser checks.

### 2026-11-17 15:11:55 UTC — Project Management: 42 embedded variants

- **References** [PR #5](https://github.com/languages-with-cases/pm-english/pull/5), [8b9cc36](https://github.com/languages-with-cases/pm-english/commit/8b9cc36f913ee74c2f572f1cb95cbc28685f54ae), included in `main`.
- **Changes** Replaced the third stage at those same six even-numbered levels in all seven chapters with 42 variants. They cover Gantt charts and dependencies, feasible scope-change emails, and project status. Added resource dependencies, schedule slack, release windows, financial constraints, and reusable status categories.
- **Files** `project-career-practice-data.js`, the shared career adapter, an optional chart day range in `practice.js`, a Project-specific style for pinned categories, and tests.
- **Compatibility** The filter uses `track` to distinguish matching case IDs. Preserved all 42 Product variants and their data, the existing Additional chart's 12 days in June, XP, and thresholds.
- **Verification** Covered all 42 Project flows and regression checks for all 42 Product flows, dependency and window calculations and constraints, retries, persistence, keyboard and touch use, the 32-day chart, and data isolation. Real accounts and devices were outside these checks.

### 2026-11-17 14:41:08 UTC — Product: extend practice through chapters 3–7

- **References** [PR #4](https://github.com/languages-with-cases/pm-english/pull/4), [d59dd7c](https://github.com/languages-with-cases/pm-english/commit/d59dd7cdf5b54b68e204b097d52b5b61d993a000), included in `main`.
- **Changes** Added 30 standalone variants, bringing the total to 42 exercises at 14 per format. Later chapters cover confidence and RICE, net value, risk, multiple guardrails, non-inferiority, comparable cohorts, and constraints on strategic decisions.
- **Files** `career-practice-data.js`, allowed slots in `career-practice.js`, script version updates, and checks.
- **Compatibility** Kept the original 12 variants intact. The scope was the Product track. Chapter points, progress, and other tracks were preserved.
- **Verification** Checked answer keys and calculations for all 42 variants, full flows, incorrect and incomplete answers, retries, keyboard and touch use, reloads, and Additional regressions.

### 2026-11-17 01:58:06 UTC — Product: pilot the third stage in chapters 1–2

- **References** [PR #3](https://github.com/languages-with-cases/pm-english/pull/3), [62926e7](https://github.com/languages-with-cases/pm-english/commit/62926e72d800d836e6d1b1a5afde64de33b57113), included in `main`.
- **Changes** Added 12 different exercises at levels 2, 4, 6, 8, 10, and 12 of the first two chapters, covering funnels, feature ordering, and A/B decisions. Task 3 of 3 takes the place of building a sentence from words and sometimes has two steps of its own.
- **Files** Added `career-practice-data.js` and `career-practice.js`. Extracted shared attempt creation and step rendering from `practice.js` and hooked into `lxToBuild()`.
- **Compatibility** Preserved the main decision and tone activities. Reused the existing XP slot `lx[caseId].b` so completing the old word-building exercise would not award a second bonus. Completion IDs merge independently of XP. After three errors, the learner can skip the exercise without earning the bonus.
- **Verification** Checked 12 full flows, answer keys and dependencies, legacy progress, retries, keyboard use, phone and touch behavior, and Additional regressions.

### 2026-11-17 01:27:21 UTC — Light blue background

- **References** [ee993f1](https://github.com/languages-with-cases/pm-english/commit/ee993f1562fa9a956c5fab4495493d56f669f7b4), included in `main`.
- **Changes** Changed the main background to `#E6F3FF` and coordinated the translucent gradients in navigation and on the Words screen.
- **Files** Styles in `index.html` and an entry in `PROGRESS.md`.
- **Compatibility** The change was visual. Data and progress were unaffected.
- **Verification** Checked the computed background at 375 px wide on Home, Levels, Words, Progress, and Additional.

### 2026-11-17 01:11:43 UTC — Rewrite all five career tracks and add Additional exercises

- **References** [a29248b](https://github.com/languages-with-cases/pm-english/commit/a29248b2b9baf282b4aeaad324e47c4f33324a69), the combined version on `main`. Work on Additional started on 2026-11-16. The heading records when the combined work landed.
- **Changes** Rewrote answers and explanations for 470 cases and 678 steps, as well as professional vocabulary and storylines for all five tracks. Added 15 Additional exercises using three shared mechanics. Moved the source material to `content/` and a deterministic generator.
- **Files** `content/`, `scripts/build-career.cjs`, `career-content.js`, `practice-data.js`, `practice.js`, `practice.css`, HTML integration, and tests.
- **Compatibility** Preserved case IDs, plans, maximum scores, storage keys, the reset tag, and existing authentication. Chapter pass scores exclude Additional.
- **Verification** Checked the contracts for 470 cases, 2,034 career choices, 1,410 tone choices, and story paths. Checks covered 15 Additional exercises, local save and merge, keyboard use, and mobile layout. See `PROGRESS.md` for the detailed reports. SDK behavior and physical devices require their own verification.

## New entry template

Copy this template to the top of Entries, fill it in, and remove any unused prompts. State when deployment is still pending. Use a confirmed deployment time and link when available.

```markdown
### YYYY-MM-DD HH:MM:SS UTC — Specific change

- **Status and references** Branch and base revision, and any known PR or commit. Record the actual implementation, verification, merge, and deployment status.
- **Changes and purpose** The problem and resulting behavior. Identify the affected tracks, chapters, and stages, or specify another precise scope.
- **Files** Paths, the purpose of each edit, and what the next contributor should read.
- **Compatibility** Effect on IDs, persistence, XP, points, thresholds, data, and integrations. State when these are unaffected.
- **Verification** Commands or scenarios actually exercised, their results, and any gaps.
- **Next steps** Remaining work or confirmation that implementation is complete. Include the time and link for a confirmed deployment.
```
