# NomadEnglishLearner — Developer roadmap

Status: delivery proposal updated with confirmed product decisions on **2026-11-21**; no learner session or learning result is claimed.
Scope: application development, from the first observed Developer lesson to a limited usable Developer release. Public relations and commercial launch are outside this plan.
Working codename: **NomadEnglishLearner**. The existing repository and prototype retain their current names.

Execution: [Linear application project](https://linear.app/nomadenglishlearner/project/pm-english-59b507a3e682/overview), milestone **M1 — First observed Developer lesson**, issues **NOM-8–NOM-13** (linked in section 5).

## 1. Confirmed direction and product decision

Build the first program around one complete, observable workflow:

**Reproduce a small Python bug → ask a useful technical question in English → interpret English help → apply and verify a fix → explain the result in English.**

### Decisions confirmed on 2026-11-21

| Topic | Confirmed direction | Planning consequence |
| --- | --- | --- |
| First programming language | **Python first.** | Prepare Python fixtures and source material. JavaScript is outside the initial program scope. |
| Delivery model | **Self-service.** | Normal lesson help, feedback, retry and completion must work without waiting for a person. |
| Client | **A mobile app is required; Expo is attractive.** | Evaluate Expo/React Native as the leading candidate against a real lesson. Expo is not yet a final stack decision. |
| Existing learner data | **Nothing is in production; there is no production data to preserve.** | Remove legacy-account/progress migration from the critical path. A fresh lesson/attempt schema is available. Code/content reuse remains a separate decision. |
| AI and code execution | The earlier question was unclear; no implementation choice has been made. | Explain live AI help, automated assessment and in-app Python execution separately in section 6. |
| Staffing and dates | The user's and Fedor's availability and development schedule will be settled later. | Keep responsibilities and effort components visible. Do not require capacity decisions now or invent dates. |

The first research deliverable is a tested lesson. A facilitator may observe it, supply the planned research materials and record interventions. **That research method does not make the release a human-reviewed service.** The application must eventually supply the routine help and feedback itself.

Self-service means that a learner can start, attempt, obtain help, interpret it, verify a fix, review feedback, retry and complete a lesson without staff approval or routine manual grading. A support channel for exceptional failures and human review of product quality remain compatible with this definition.

Start the natural-workflow observation in the learner's familiar Python environment. Use small scripts and familiar constructs; synthetic API-shaped records can provide a relevant context without a live bot or credentials. Mobile usability is a separate requirement to test, not a reason to distort the natural baseline.

The mobile workflow is still open: a complete lesson on the phone, or a mobile companion to Python work on a computer. Resolve this before implementing the full lesson. Do not silently promise phone-only completion while relying on desktop execution. The mobile app is a committed product requirement; first-platform order and distribution remain open.

The public prototype's five tracks are references and an optional observation surface. No code or content is automatically carried forward. There is no legacy-user migration obligation. A separate Product Management experiment may proceed independently and does not block Developer.

The first release is a small self-service Developer program for learners who already know the selected Python basics and want help using English technical assistance. Broad A2–C1 coverage, a general programming course and a five-program relaunch remain outside the initial scope.

## 2. Evidence available now

The repository was reviewed at [e004e8b](https://github.com/languages-with-cases/pm-english/commit/e004e8bf525391d3cf85ca0a5aaa6d095360a05d). These are historical source findings, not new live-browser or production-account tests. The branch later incorporated main's offline/artwork changes and renamed the changelog to CHANGELOG.md; this planning update preserves that work and does not re-audit every runtime component. The owner's 2026-11-21 clarification establishes that production learner-data migration is not required.

| Verified source finding | Consequence for this plan |
| --- | --- |
| The app is static, with content/data/src/assets separated and classic deferred scripts sharing browser globals. | A new backend or framework is not a prerequisite for observing a lesson. A modular-looking file layout does not by itself establish which implementation to retain. |
| The case controller scores authored choices; the Developer language stage selects tone and reproduces a target sentence. | Existing completion and XP cannot be used as the main evidence of independently asking, understanding or explaining. |
| Sentence assessment compares normalized token sequences with an authored target. | This is not semantic evaluation of an original technical question or explanation. |
| Progress chiefly stores XP, completed IDs and activity state; the cloud reconciliation selects the higher-XP snapshot, then more completed items, with a separate merge for practice completions. | Independently authored drafts, attempt revisions and feedback need their own data design. Adding them to the old snapshot without reviewing reconciliation risks losing evidence. |
| Word translation, code/material rendering, authored content and testing helpers already exist. | They are candidates for a focused review. Reuse must be justified by the new workflow. |
| Browser tests deliberately exclude external Firebase calls; the repository does not define deployed Firestore rules or authorized domains. | Existing tests do not verify real-account operation, external configuration or a new learning workflow. |

Sources: [current architecture](../../АРХИТЕКТУРА.md), [case controller](../../src/features/cases/controller.js), [lesson controller](../../src/features/lesson/controller.js), [state](../../src/app/state.js), [storage](../../src/core/storage.js), [account reconciliation](../../src/features/account.js), [translation UI](../../src/features/translations.js), [test boundaries](../../tests/README.md).

The current Linear proposals were read in full: [NOM-5: placement and adaptation](https://linear.app/nomadenglishlearner/issue/NOM-5), [NOM-6: professional theory cards](https://linear.app/nomadenglishlearner/issue/NOM-6), and [NOM-7: Voice Meeting Simulator](https://linear.app/nomadenglishlearner/issue/NOM-7). Subscription exploration appears in the project description and user brief; this plan does not assume an approved billing specification.

## 3. Outcomes and evidence rules

Assess four outcomes separately: **question, interpretation, verification, explanation**. Keep the code change and its technical correctness as evidence too. A working patch does not prove understanding; understandable English does not prove the patch is correct.

For an elicited, attempted outcome use 0 = absent/materially incorrect, 1 = incomplete in a consequential way, 2 = functional for this task. Use NE = not elicited and NO = not observed separately. The natural baseline does not require an English question or explanation: missing English output is not a measured inability. Grammar is relevant only when it obscures the necessary meaning.

Record assistance independently. The standard reviewed English answer or source is lesson input, not facilitator rescue: it may identify the technical mechanism. Grade whether the learner interprets and applies it. S2–S3 describe extra help that performs the learner’s remaining work, such as translating the explanation wholesale or choosing/applying the patch for them:

- **S0:** no support.
- **S1:** optional generic question checklist, small glossary or individual-word lookup, reread/highlight cue, or generic reminder to show evidence.
- **S2:** sentence-level translation, repeated reformulation, or a task-specific technical hint.
- **S3:** an additional helper, human or automated, supplies the learner's remaining diagnosis, patch, full question or explanation.

Record whether each support came from the product, an external tool or the facilitator. In M3–M5 self-service trials, allowed routine S1 help must come from the product or explicitly supported external tools, without staff intervention; record the source and test any required handoff. Staff rescue is recorded as a failure of that part of the self-service flow. An automatically rewritten question does not demonstrate independent question writing.

S0–S1 is the proposed meaning of *light scaffolding*. A response earns a quality score even after substantial help, but that combination must not be reported as independent performance.

For Russian switches, record the stage, preceding difficulty, the learner's stated reason where available, the purpose, and the outcome. A productive word lookup followed by independent use of English is compatible with success. The primary metric is successful communication and verification with bounded assistance, not English-only compliance or a low switch count.

Counts below are practical team decision thresholds, proposed in advance. They are not validated educational standards or statistical evidence of effectiveness. Preserve unsuccessful, interrupted and technically invalid attempts, explaining exclusions instead of counting only completions.

## 4. Phased roadmap

### M1 — Observe and test the first complete Developer lesson

**Outcome:** the team can describe where this learner's normal workflow breaks, whether light support helps, and what the next lesson iteration must change.

**Deliverables**

- Reviewed Python baseline task A and fresh comparable supported task B; optional unseen mini-probe C; a separate full task D reserved for follow-up, with independent starter states. Never reuse an exposed probe as an unseen task.
- A facilitator script, reviewed English help, a small optional support pack, and the four-outcome rubric.
- A normal-workflow baseline followed by a supported full lesson, with actual question drafts, interpretation, code change, verification and explanation.
- A short fresh probe if the learner has capacity; an explicitly recorded deferral or partial result otherwise.
- An observation log and restricted evidence references; a redacted decision memo.
- A focused prototype review and a bounded proposal for M2, including what the self-service mobile app must eventually supply instead of the facilitator.

**Dependencies:** access to the first learner and their familiar tools; one facilitator; technical and language/content review responsibilities; a suitable way to keep participant evidence restricted. No application build or second program is needed.

**Evidence to move forward:** the tasks are technically appropriate; the baseline exposes a meaningful opportunity; task B yields functional question, interpretation, verification and explanation with S0–S1 at each essential stage; the facilitator has not supplied the solution. The team can identify a specific useful scaffold and explain competing causes such as better help quality or an easier task.

Proceed to M2 to check repeatability. A partial or deferred C is explicitly unresolved and cannot support a transfer claim. If a stage requires S2–S3, revise and rerun that part on a fresh task. If setup or unfamiliar programming dominates, replace the task. If the baseline already meets the target and the learner sees little value, reconsider the communication demand or learner segment.

**Detailed execution:** [first lesson protocol](first-lesson-protocol.md). The six issues in section 5 form this milestone.

### M2 — Make the Python lesson repeatable and test the mobile/self-service design

**Outcome:** a stable enough lesson specification, feedback approach and mobile workflow to implement.

**Deliverables**

- Revised Python materials and reserved task D, kept unseen during M1, on a later available occasion. Hide the question template initially; replace D if it has been exposed.
- A second review of the actual artifacts using the same rubric; resolve consequential disagreement.
- A minimal versioned lesson definition, attempt record and feedback/evidence model, designed without legacy data migration.
- A self-service feedback prototype: reviewed guidance and meaningful self-review, automatic checks, model-assisted assessment, or a justified combination. State what is machine-checked versus self-reviewed.
- A reviewed set of valid paraphrases, incomplete questions, plausible wrong explanations and correct/broken patches for testing the selected feedback approach. Keep evaluation examples separate from examples used to tune it.
- A focused Expo feasibility check on the intended mobile workflow: reading/code context, text input, copying/editing or computer handoff, save/resume, feedback and retry. Resolve phone-only versus companion use, initial mobile OS scope and the Python execution route.
- A disposition for prototype reuse and an effort breakdown. Ownership, available hours and dates remain deferred until the team supplies capacity.

**Dependencies:** interpretable M1 evidence, learner follow-up, technical/content reviewers and access to representative target phones for the feasibility check. Product Management and legacy-data migration are not dependencies. Unsettled capacity does not block agreeing the design or preparing research.

**Evidence to move forward:** a full fresh Python task produces functional outcomes with bounded support; instructions and artifacts are interpretable by another reviewer; the candidate mobile workflow is feasible; and the selected feedback supports review/retry without routine human intervention. Evaluation identifies how materially wrong explanations, incomplete evidence and correct paraphrases are treated. Do not select an evaluator solely because it agrees with a single reference wording.

If fresh-task performance fails, revise the lesson. If automated personalized assessment is unreliable, narrow the claimed assessment or improve it before relying on it; do not replace it with an undisclosed human queue. Research raters may judge performance offline, but they are not a release dependency.

### M3 — Ship one complete self-service mobile lesson

**Outcome:** an invited learner completes the Python workflow in the supported mobile experience without staff coaching or grading.

**Deliverables**

- A mobile lesson brief, original English question draft and optional revision aids.
- Reviewed English help or a justified dynamic-help path, clarification, and interpretation before editing.
- The selected Python execution/verification route: phone-contained or an explicitly supported computer handoff. Capture actual outputs and distinguish observed/checked results from self-report.
- A short English cause/change/evidence explanation and usable self-service feedback, review, retry and completion.
- Draft persistence, revision history, interruption/resume and recoverable save errors.
- Explicit evidence status: attempted, checked, self-reviewed, needs revision or assessment unavailable, as applicable. “Submitted” and “self-reviewed” must not be presented as demonstrated mastery.
- Minimal event capture for stage entry, support use, review/retry and failures; versioned content, fixtures and feedback configuration.

**Dependencies:** M2 lesson, feedback and execution choices; selected initial mobile platform(s); engineering capacity when implementation is scheduled. Any chosen AI/backend/execution service has explicit quality, cost and failure-handling work.

**Evidence to move forward:** a learner completes the whole supported mobile path, gets useful feedback and retries without an engineer repairing state or a person supplying missing instruction. Required artifacts survive interruption. The evaluated feedback remains correct on the reviewed example set. Failure or uncertainty provides a clear retry/reference route and does not falsely mark success.

Check a representative physical device for every platform claimed at this stage. If the app uses custom native dependencies, validate the corresponding development build, not only an Expo Go preview. A desktop observation or responsive prototype alone does not demonstrate this mobile gate.

### M4 — Check the self-service Developer program with additional learners

**Outcome:** establish recurring needs and usability failures beyond the first learner's habits.

**Deliverables**

- A proposed four additional learners familiar with the selected Python concepts, with different English confidence and documentation/translation habits.
- The same lesson version and a consistent protocol on the supported mobile workflow, with human observation separated from human rescue.
- A proposed three reviewed lessons addressing observed bottlenecks, each retaining the full workflow, plus reserved unseen checkpoint variants.
- Later fresh tasks with reduced visible support; invitations, actual returns, first attempts and retests recorded separately.
- Outcome-by-stage, product support used, staff interventions, feedback errors, technical failures, content effort and operating costs.

**Dependencies:** M3 self-service path, recruitment, research-review capacity and representative target devices. A researcher may score artifacts after a session without delaying the learner's progress.

**Proposed gate:** at least 3 of 4 new learners complete a full lesson with functional outcomes and S0–S1 from the product or explicitly supported external tools, without staff intervention; at least 2 of 4 complete a full fresh checkpoint with the same bounded support. Any required staff correction, manual grading or navigation rescue is recorded as a failure of that trial's self-service path. Resolve and retest repeated critical blockers and material feedback errors.

Report the initial learner separately as longitudinal evidence. Count comparable lesson versions and distinguish first attempts from retests. These are operational thresholds, not population success-rate estimates or causal learning claims. If recruitment changes, document the resulting evidence limits.

### M5 — First usable self-service Developer mobile release

**Outcome:** invited target learners can start, complete, return to and review a small useful Python program on the supported mobile platform(s), without routine staff intervention.

**Deliverables**

- The reviewed lesson path, unseen checkpoint, prerequisites and expected outputs.
- A distributable mobile build and tested install/start/resume/retry/feedback path; initial OS and distribution channel explicitly selected.
- The complete agreed code-verification workflow, including any computer handoff, with no hidden facilitator dependency.
- Versioned lessons, attempts and feedback configuration, release notes and rollback. Content corrections do not silently reinterpret prior attempts.
- Honest self-service assessment labels and a recovery path for network, AI, execution or saving failures selected for the release.
- Real-device checks for supported platforms; account/access-isolation checks if accounts/cloud are used.
- Operational ownership and cost/capacity planning when the team is ready to schedule release. No legacy-account/progress migration work is required.

**Dependencies:** M4 evidence and closed critical failures; supported mobile workflow/platform/distribution decisions; implementation and operating capacity established later. Billing, promotion, other career tracks and PM are not dependencies.

**Evidence of readiness:** at least two target learners install/start, complete, retry and later return through the deployed mobile flow without navigation coaching, manual assessment or staff approval. Evidence remains intact, normal feedback is available without a human queue, and material false-success/failure cases have been addressed. Test the actual selected execution route, rather than claiming verification from an unobserved pasted result.

Limited self-review can be a deliberate self-service design if its limits are explicit and research shows that learners can use it. Personalized assessment claims require evaluated automated feedback. An exceptional support channel is compatible with self-service; routine manual grading is not. Scheduled follow-ups do not establish organic retention.

## 5. First milestone: six actionable issues

The existing issues remain proposed backlog work. Their descriptions are updated for Python, self-service and mobile. Task fixtures, lesson software and learner evidence still need to be produced; this roadmap is not a completed task pack.

### 1. [NOM-8 — Finalize the Developer session protocol and evidence rubric](https://linear.app/nomadenglishlearner/issue/NOM-8)

**Acceptance criteria**

- Finalizes the workflow, baseline-before-support sequence, optional mini-probe and later full transfer plan.
- Defines functional criteria for question, interpretation, verification and explanation; keeps technical correctness and assistance separate.
- Adopts or explicitly revises 0–2 quality and S0–S3 assistance, with NE/NO for outcomes not elicited/observed; distinguishes standard English lesson input from additional rescue and includes ambiguous examples.
- Specifies language-switch logging, task-familiarity checks, stop/revise/reframe rules and how invalid attempts are retained.
- Identifies facilitator/reviewer responsibilities and a restricted location for participant evidence, with recording optional.
- Reviews the protocol with the person delivering it; records preparation needs without requiring staffing or calendar commitments now.

- Distinguishes facilitated Python research from later self-service mobile trials; records staff intervention separately from supports supplied by the product.

**Dependencies:** none; can overlap task preparation and preliminary prototype review.

### 2. [NOM-9 — Prepare Python debugging tasks and unseen checks](https://linear.app/nomadenglishlearner/issue/NOM-9)

**Acceptance criteria**

- Supplies separate A baseline, B supported and D full follow-up starter states with one principal defect each, expected behavior, reproduction, reviewed solution and at least an original and a boundary/regression check. If an immediate mini-probe is used, supplies a separate C that does not expose D.
- Uses familiar Python constructs and the learner's usual Python environment; synthetic API-shaped data is acceptable. No new framework, live bot credentials or external service is required.
- Reviews A/B comparability: code size, concept familiarity, debugging steps, reading demand and expected effort; B changes the scenario and mechanism rather than merely variable names.
- A technical reviewer demonstrates the seeded failure and successful checks without revealing the answer in learner materials.
- Documents a simpler substitute Python task if a concept is unfamiliar. JavaScript is outside the initial program scope.
- Tracks exposure: C is an optional mini-probe; D stays unseen for the later full check. A partially completed or exposed task is never relabeled unseen.

- Separates fixture content and objective checks from the eventual execution environment so the tasks can inform the mobile workflow decision without assuming phone-only or desktop-companion use.

**Dependencies:** protocol agreement for final calibration; fixture preparation can start in parallel.

### 3. [NOM-10 — Prepare the minimal English help and support pack](https://linear.app/nomadenglishlearner/issue/NOM-10)

**Acceptance criteria**

- Provides a task-specific reviewed English answer or accurate source excerpt, source/version attribution and a check of technical meaning.
- Includes optional question fields, a small relevant glossary, an interpretation prompt, and cause/change/evidence cues.
- Contains one prepared clarification for an underspecified question; does not silently repair the learner's request.
- Distinguishes standard English answer/source input from extra support; classifies extra aids as S1 or greater. Generic scaffolds do not reveal the defect or patch.
- Can be delivered manually during research, and specifies how the learner could obtain the same help, clarification and review without waiting for staff. Live AI, accounts and voice are not assumed.
- A reviewer confirms that the language and technical load fit the chosen tasks and that help quality is recorded as a potential comparison difference.

- Includes a worked reference and review criteria for a Python attempt; identifies where authored feedback/self-review suffices and where personalized automatic feedback would need evaluation.

**Dependencies:** issues 1 and 2.

### 4. [NOM-11 — Run the baseline and fresh supported Developer session](https://linear.app/nomadenglishlearner/issue/NOM-11)

**Acceptance criteria**

- Confirms Python/tool familiarity, consent for evidence collection and chosen task variants.
- Observes A using normal tools and languages before revealing any English lesson template.
- Runs B through question, interpretation, code change, verification and explanation; captures first and revised outputs.
- Logs support and language switches with observed facts separated from the learner's report and the facilitator's interpretation.
- Runs C if feasible; otherwise records a partial/deferred check and the later full-check requirement.
- Scores or marks missing evidence for every stage; retains failures, setup problems and confounds.
- Captures a brief debrief about usefulness, burden and what the learner would use again.

- Records what the facilitator supplied that the self-service app must later provide. Tests any mobile interaction separately after the natural-workflow comparison, or marks the device change as a confound; the session alone does not validate the mobile release.

**Dependencies:** issues 1, 2 and 3.

### 5. [NOM-12 — Review prototype reuse for the Python mobile lesson](https://linear.app/nomadenglishlearner/issue/NOM-12)

**Acceptance criteria**

- Reviews specific content, translation, lesson, state/storage and test paths against the Python workflow and required mobile app; distinguishes reusable ideas/data from browser-specific DOM/CSS code.
- Produces a table of reuse after verification / adapt / leave in prototype / unresolved, with reason, dependency and next check for every candidate.
- Checks a small sample of Developer content for technical fit; makes no commitment to port the whole catalogue.
- Records the confirmed absence of production learner data: legacy-account/progress migration is not required. Defines a fresh versioned lesson/attempt model; any backend reuse is evaluated for the new mobile requirements.
- Explains why authored-choice scores, target-sentence matching and XP-based reconciliation do not establish the new learning outcomes or preserve arbitrary new attempt histories.
- Identifies the smallest implementation boundary and any unresolved decision that would change it.

- Defines a focused Expo feasibility check for reading/code context, text entry, save/resume, feedback and the selected Python execution route; keeps Expo provisional and identifies phone-only versus computer-companion use as an unresolved product choice.

**Dependencies:** preliminary source review can run before the session; final recommendations incorporate issue 4 findings. It must not delay the first learner session.

### 6. [NOM-13 — Review M1 evidence and scope the repeatable lesson](https://linear.app/nomadenglishlearner/issue/NOM-13)

**Acceptance criteria**

- Links restricted evidence and a redacted synthesis; separates observations, participant reports and hypotheses.
- Reviews all four outcomes with support levels and the technical checks, including negative/invalid results.
- Records proceed to M2 / revise and repeat / reframe, with reasons against the published gate.
- Documents fresh-probe status and remaining transfer uncertainty; creates a full follow-up task if necessary.
- Defines the smallest M2 lesson changes and the decisions deferred until more learners or a second program.
- Records the work and responsibility roles needed. Fedor's and the user's availability, ownership and schedule are explicitly deferred; they do not block agreeing the scope or preparing research. Estimate capacity before committing delivery dates later.
- Keeps personally identifying details, raw transcripts and learner code out of public planning documents.

- Carries Python, mobile and self-service into M2–M5 gates; removes routine staff grading and production-data migration as release dependencies. Separates live AI help, automatic assessment and Python execution choices.

**Dependencies:** issues 4 and 5.

### Working order

Protocol, Python task preparation and preliminary reuse review can proceed in parallel. Task-specific support follows the fixtures. The session precedes evidence synthesis. Availability and scheduling are deferred; they do not block the planning decisions or preparation material.

## 6. Engineering sequence and the AI/execution choices

### What the earlier question meant

These are separate implementation questions, not a requirement to adopt an AI tutor or code runner:

| Choice | Meaning in this project | Example |
| --- | --- | --- |
| Dynamic AI help | A model produces a reply at lesson time from the learner's actual question, code or follow-up. This is separate from using AI to develop the app. | The learner asks why a filtered Python result is empty; the app asks for missing input or explains the relevant rule in English. |
| Automatic assessment | Software evaluates an original question, interpretation or explanation and provides feedback. It can use deterministic rules, a model, or a combination. | The app recognizes a valid paraphrase but flags that the explanation contradicts the actual test output. |
| Integrated execution | The learner runs Python and checks from the lesson interface. | Edit a small snippet, tap Run, inspect the output, change it and rerun the failing and regression cases. |

A static reviewed English answer can support a self-service lesson. Automatic code checks can work without a language model. AI feedback can work without executing code. Passing checks demonstrates behavior on those cases, not comprehension of the English explanation.

**Current recommendation:** keep reviewed content and a constrained Python task as the initial reference. Evaluate what feedback the learner needs to review and improve their own work. If personalized free-text feedback is necessary, evaluate model-assisted assessment in M2 rather than assuming either a chatbot or exact-answer matching will solve it. Choose code execution after choosing the mobile workflow.

### Define content, attempt and feedback separately

- **Lesson:** stable identity, content/rubric versions, Python prerequisites and fixture, expected behavior, reviewed English sources, permitted support and required artifacts.
- **Attempt:** lesson/version, original and revised question, actual answer/source, interpretation, code change, verification outputs, explanation, assistance source/level and status.
- **Feedback:** source/method, feedback configuration or model version where relevant, per-outcome result, evidence basis, revision request and uncertainty status.

There is no production-data migration requirement. Design these contracts for the new workflow; old XP and completed IDs do not constrain them. Preserve the evidence collected from the new pilot once it begins.

### Resolve the mobile workflow early

| Workflow | Required design work |
| --- | --- |
| Entire lesson on a phone | Readable Python/code and answer context, usable editing and keyboard behavior, an execution or genuinely adequate verification route, feedback, interruption and retry. |
| Mobile companion to Python on a computer | Clear transfer of task/code and results, attempt identity across the handoff, return/resume and feedback without facilitator assistance. Cross-device persistence is considered only if this chosen workflow requires it. |

Neither option is selected yet. The baseline may still use the learner's usual computer; test the chosen mobile experience separately before claiming mobile usability. A phone-based quiz that omits the actual debugging/verification stage would change the learning objective.

Expo/React Native is the leading candidate to test because the user expressed interest in it. Expo supports Android, iOS and web through React Native and JavaScript/TypeScript tooling; Python here is the lesson language, not a decision about the mobile client's implementation language. Source: [Expo core concepts](https://docs.expo.dev/core-concepts/).

Validate the difficult lesson interactions before committing the stack. Existing browser DOM/CSS handlers are not directly reusable as native React Native views; distinguish useful content and platform-independent logic from UI code. If native libraries are needed, use an appropriate development build for the feasibility check. Source: [Expo development builds](https://docs.expo.dev/develop/development-builds/introduction/). Expo does not itself select the Python runtime or assessment approach.

### Self-service feedback is release work

Start with the research rubric and reviewed references. For each outcome, decide whether the product can provide a meaningful check, an explicit self-review, or evaluated personalized feedback. Do not relabel a stored response as a correct answer merely to avoid a grader.

For any automatic evaluator, compare results with independently reviewed examples: correct paraphrases, irrelevant but fluent text, omitted evidence, negation/meaning errors, copied code without explanation, and plausible wrong diagnoses. Record false passes, false failures and unresolved judgments. Version feedback changes and provide a retry/reference path when assessment is unavailable.

Human reviewers can design content and audit results without participating in the normal lesson path. Self-service removes the per-attempt human queue; it does not remove quality review.

### Python execution should follow the selected scope

The first observed session can use the existing local Python interpreter. If integrated execution is chosen, investigate small controlled Python fixtures first, with a defined version and supported libraries.

For on-device execution, verify the actual runtime and dependencies on each target OS, startup/resource behavior and how execution is interrupted. For hosted execution, define isolation, time/memory limits, permitted filesystem/network access, cost and recovery from service failure. Initial fixtures can avoid real Telegram credentials, network calls and unrestricted third-party packages.

If external execution is selected, test the handoff and be precise about which results are self-reported versus checked by the app. Avoid choosing a remote execution service before knowing whether the product needs it.

### Verify the selected complete path

Implement the complete lesson before growing the catalogue. Test draft/revision survival across app interruption, safe display of learner text/code, version traceability, correct evidence/completion labels, feedback/retry, and recovery from the selected services' failures. Include the actual mobile keyboard and navigation behavior.

Network/offline behavior, accounts, sync and backend hosting remain explicit choices. Existing prototype offline caching is a reference, not a guarantee that AI or code execution can work offline in the new mobile app.

## 7. Focused reuse review without legacy migration

| Candidate | Focus of review | Provisional disposition |
| --- | --- | --- |
| Developer cases and explanations | Select examples about clarification and evidence, then check their Python/domain fit and language load. | Reference/selective adaptation; no bulk commitment. |
| Translation/vocabulary and material presentation | Do the interaction ideas help on the observed mobile workflow? | Candidate UX/content reuse; native implementation evaluated separately. |
| Case/tone/build and practice mechanisms | Can any platform-independent logic or useful control behavior support original writing and explanations? | Review small parts; redesign assessment and state where needed. |
| Authoring/generation and tests | Are stable IDs, versioning, provenance and deterministic fixture checks useful? | Reuse techniques without preserving the old baseline as the new schema. |
| State/storage and accounts | What persistence and access does the new mobile flow require? | Fresh contracts are allowed; legacy-account/progress migration is out of scope. |
| Delivery/assets | Which artwork/content can carry forward, and what does mobile distribution require? | Selective reuse after review; do not treat the static web deployment as the native app architecture. |

The user's clarification removes production-data preservation as a design constraint. It does not require deleting the prototype or its history, and it does not imply that no content or code is useful. This change updates planning only; existing runtime data and files are not reset.

## 8. Decisions informed now versus later

**The first lesson can inform:** Python task difficulty and technical prerequisites; where the learner needs assistance; useful question fields; glossary granularity; answer length/chunking; clarification needs; external-tool handoff; evidence and feedback fields; whether written explanation is enough; the distinction between content, interface and programming blockers.

**Additional Developer learners must inform:** recurring entry profiles; support differences; self-directed usability; repeated use; evaluator consistency; feedback effort; realistic content breadth; whether the first lesson is representative.

**A tested second program should inform:** shared lesson abstractions, professional competency taxonomies, cross-program prerequisites and progress, generalized branching, shared adaptation, course/authoring administration and reusable instructor workflows. Fedor's PM exploration may produce that evidence independently. Developer can ship first.

Ordinary boundaries—versioned content, attempts, feedback and program IDs—are useful now. An account/storage service can be chosen for actual mobile needs without assuming that the two programs share the same educational model.

## 9. Existing proposals: priority and trigger

| Proposal | Decision for the Developer pilot | Reconsider when |
| --- | --- | --- |
| NOM-5: A2–C1 placement | Defer the broad test. Use a short technical-familiarity and functional-English entry task. Do not assign a CEFR level from a reported exam total. | Multiple learners have distinct entry needs and the test result would change a specific next action; validate the assessment separately. |
| NOM-5: adaptation | Start with visible optional supports selected by the learner, logging what helped. Researcher selection is permitted during discovery only. | Repeated learner evidence supports a useful routing rule and reviewers can identify wrong routing. |
| NOM-6: professional theory cards | At most a short optional reminder needed for the current task. Recalibrate if unfamiliar programming dominates. | A recurring concept gap can be addressed briefly without changing the program into programming instruction. |
| NOM-7: Voice Meeting Simulator | Defer beyond the written workflow. Existing speech repetition is not a validated meeting lesson. | Spoken clarification/meetings are an observed priority; test a human role-play before investing in ASR, intent models, dialogue branching or mobile model performance. |
| Subscriptions | Defer payment implementation and entitlement design. Commercial launch is outside this app roadmap. | A repeatable useful experience, operating/review cost and a concrete paid offer exist. Commercial research can run separately without blocking the lesson. |

These are sequencing recommendations. Existing proposal issues remain available; they are not declared invalid or silently closed.

## 10. Assumptions, deferred capacity and remaining decisions

### Confirmed constraints

Python is first; the release must be self-service; a mobile app is required; Expo is a candidate; there is no production learner-data migration requirement. Staffing, availability and development dates will be settled later.

### Explicit assumptions

- **Research:** the first learner already uses Python, but familiarity with the chosen constructs and the four English outcomes still requires observation. A reported exam total is not a technical-English placement rule.
- **Session design:** approximately 60–75 minutes for the first observed session and 15–25 minutes for a later full check remain protocol timeboxes, not delivery estimates.
- **Human roles:** facilitation, technical/content review, engineering and operations are necessary responsibilities. These are not assumed hires or current assignments. Human research review is distinct from the self-service lesson path.
- **Implementation:** original source findings are dated and bounded. Existing offline/PWA work is preserved; this revision does not claim to have validated an Expo app, Python runner or automated evaluator.
- **Platform:** mobile is required. Android/iOS order, release distribution and phone-only versus computer-companion use are still undecided. No desktop-only release is treated as fulfilling the mobile requirement.

### Remaining decisions that change scope

| Decision | Why it matters | When to resolve |
| --- | --- | --- |
| Whole lesson on a phone, or mobile plus computer? | Determines code editing/execution, handoff and possible sync. | M2, before implementing the complete mobile path. |
| Which mobile OS first and what distribution path? | Determines real-device checks, build/release work and access for testers. | During the focused mobile feasibility check. |
| Is reviewed help sufficient, or are dynamic AI replies needed? | Changes response behavior, cost, quality evaluation and fallback. | Against observed clarification needs in M1/M2. |
| What feedback is promised for original writing? | Meaningful self-review and personalized automatic assessment require different engineering and validation. | M2; make limitations explicit before M3. |
| Where does Python execute, and which features must work without network? | Determines runtime/library constraints, service cost, recovery and the mobile interaction. | With the chosen mobile workflow in M2. |
| What code/content is worth reusing? | Affects implementation effort; old progress compatibility is not required. | Focused review informed by M1. |

The user's and Fedor's availability and the development schedule are deliberately deferred. Continue scope/design and research preparation without requesting those decisions now. Record effort components as the plan becomes concrete; choose owners, compare work with available hours and commit dates only when capacity is supplied.

### Planning inventory

This commit contains the roadmap, first-session protocol, first-milestone issue specifications and links, evidence gates, engineering sequence, prototype review scope, feature deferrals and the confirmed decisions above. It does not contain completed Python task fixtures, task-specific reviewed answers, application code for the new lesson, an implemented Expo app, an AI evaluator, a Python runner or results from an actual learner session. Those remain work defined by the plan.

## 11. Limits of the evidence

One learner can reveal unclear instructions, an ill-calibrated task, a missing scaffold, a broken handoff and whether one complete lesson is feasible. They can provide a first fresh-task signal and concrete implementation requirements.

One learner cannot establish a representative difficulty, a population success rate, broad English-level coverage, causal learning gains, durable retention, commercial demand or shared requirements with PM. A small additional cohort improves formative coverage but still does not establish those broader claims. A separate evaluation would be needed if the team later wants to make them.

No participant result is recorded in this roadmap. Use participant codes in public synthesis and keep identifying details, recordings and raw evidence in the restricted location chosen for the session.
