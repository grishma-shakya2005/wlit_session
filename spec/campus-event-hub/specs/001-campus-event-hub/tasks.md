# Tasks: Campus Event & Club Hub

**Input**: Design documents from `specs/001-campus-event-hub/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/ui-contract.md, quickstart.md

**Tests**: No automated test tasks are included; the specification does not request a test framework. Validate each story against its independent test and run the manual scenarios in `quickstart.md`.

**Organization**: Tasks are grouped by user story. Application source is limited to `index.html`, `styles.css`, and `app.js`.

## Phase 1: Setup

**Purpose**: Create the three-file static application scaffold.

- [ ] T001 [P] Create the semantic HTML5 document shell and link `styles.css` and deferred `app.js` in `index.html`.
- [ ] T002 [P] Create the base responsive stylesheet and shared layout defaults in `styles.css`.
- [ ] T003 [P] Create the vanilla ES6+ application entry point in `app.js`.

## Phase 2: Foundational

**Purpose**: Blocking prerequisites shared by all user stories.

No separate foundational tasks are required. The application has no framework, backend, database, or shared infrastructure; the event model is introduced with User Story 1.

## Phase 3: User Story 1 - Browse Upcoming Events (Priority: P1) - MVP

**Goal**: Show upcoming campus events as cards with the event details students need.

**Independent Test**: Load the page with future and past seed events. Confirm future events appear with title, category, date/time, and location, past events are excluded, and an empty state appears when there are no upcoming events.

### Implementation for User Story 1

- [ ] T004 [P] [US1] Define sample events and render upcoming event cards in chronological order in `app.js`; use [data-model.md](data-model.md) for `Event.id` (unique identifier), `Event.title` (nonblank text), `Event.category` (supported category), `Event.startsAt` (valid date-time and future for submissions), `Event.location` (nonblank text), and `Event.description` (optional details). Include future examples across all categories and a past example.
- [ ] T005 [P] [US1] Add the event-list region and no-upcoming-events empty state to `index.html`, following [contracts/ui-contract.md](contracts/ui-contract.md).
- [ ] T006 [P] [US1] Style event cards and the empty state for narrow and wide layouts in `styles.css`.

**Checkpoint**: The page independently demonstrates browsing upcoming events without filtering or submission.

## Phase 4: User Story 2 - Filter Events by Category (Priority: P2)

**Goal**: Let students filter upcoming cards by Workshop, Social, or Sports and restore all events.

**Independent Test**: With future events in all three categories, select each category and confirm only matching cards remain. Select All and confirm all upcoming cards return; verify a category with no upcoming events shows the empty state.

### Implementation for User Story 2

- [ ] T007 [US2] Add All, Workshop, Social, and Sports filter controls to `index.html` in the event-list region.
- [ ] T008 [US2] Implement category selection, matching upcoming-event results, and the no-match state in `app.js`, reusing the User Story 1 event renderer.
- [ ] T009 [P] [US2] Style filter controls, selected state, and visible keyboard focus in `styles.css`.

**Checkpoint**: Category filtering works independently over the event list from User Story 1.

## Phase 5: User Story 3 - Submit a New Event (Priority: P2)

**Goal**: Let students add a valid future event and see it in the list without signing in.

**Independent Test**: Submit an event with all required details, verify it appears immediately and under its category, then reload and verify the locally stored list is restored. Confirm missing fields and past dates are rejected with a clear message.

### Implementation for User Story 3

- [ ] T010 [US3] Add the event submission form with required title, category, date/time, and location fields, optional description, and a feedback status region to `index.html`.
- [ ] T011 [US3] Validate form values, add a valid event to the current list, refresh the cards, and clear the form in `app.js`; use [data-model.md](data-model.md) for `Event.id` (unique identifier), `Event.title` (nonblank text), `Event.category` (supported category), `Event.startsAt` (valid future date-time), `Event.location` (nonblank text), and `Event.description` (optional details).
- [ ] T012 [P] [US3] Style the event form, validation messages, and submission feedback in `styles.css`.
- [ ] T013 [US3] Initialize and persist the event list in browser `localStorage` from `app.js`; on missing storage seed it from the sample array, and on malformed or unavailable storage keep the app usable in memory while showing a warning instead of claiming changes were saved.

**Checkpoint**: Event submission, validation, and same-browser persistence work without login or a database.

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Confirm accessibility, responsive behavior, and end-to-end requirements.

- [ ] T014 Review keyboard operation, visible focus, associated form labels, status announcements, and narrow-screen layout in `index.html` and `styles.css`; correct any gaps against [contracts/ui-contract.md](contracts/ui-contract.md).
- [ ] T015 Run the manual scenarios in `quickstart.md` against the page served from the project root and correct any failures in `index.html`, `styles.css`, or `app.js`.

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies; create the source-file scaffold first.
- **Foundational (Phase 2)**: No separate tasks; no shared infrastructure blocks story work.
- **User Story 1 (Phase 3)**: Depends on Setup; delivers the first usable increment.
- **User Story 2 (Phase 4)**: Depends on User Story 1's event list and card renderer.
- **User Story 3 (Phase 5)**: Depends on User Story 1's event list and renderer; it follows User Story 2 in the default sequence because both edit the same source files.
- **Polish (Phase 6)**: Depends on the desired user stories being implemented.

### User Story Dependencies

- **US1 (P1)**: Depends only on Setup.
- **US2 (P2)**: Depends on US1 to provide events and cards to filter.
- **US3 (P2)**: Depends on US1 so accepted events can be added to and rendered by the existing list. US2 and US3 share source files, so implement them sequentially unless changes are coordinated.

### Within-Story Dependencies and Parallel Opportunities

- Setup tasks T001-T003 can run in parallel because each creates a different file.
- US1 tasks T004-T006 can run in parallel against the shared UI contract and distinct source files.
- In US2, complete T007 before T008 and T009; T008 and T009 can then run in parallel because they edit different files.
- In US3, complete T010 before T011 and T012; T011 and T012 can run in parallel. T013 depends on T011's event-submission flow in `app.js`.
- US2 and US3 are not parallelized because each modifies the same application files.

## Parallel Example: User Story 1

```text
Task: T004 Define seed events and upcoming-card rendering in app.js
Task: T005 Add the event-list and empty-state regions in index.html
Task: T006 Style event cards and the empty state in styles.css
```

## Implementation Strategy

### MVP First (User Story 1)

1. Complete Setup (T001-T003).
2. Complete User Story 1 (T004-T006).
3. Validate its independent test and stop for an MVP demonstration if appropriate.

### Incremental Delivery

1. Add User Story 2 to filter the existing upcoming cards.
2. Add User Story 3 to validate submissions and persist the event list locally.
3. Complete cross-cutting checks in T014-T015.

## Notes

- `[P]` indicates tasks that can proceed in parallel without editing the same file.
- `[US1]`, `[US2]`, and `[US3]` map to the corresponding stories in `spec.md`.
- The only application source files are `index.html`, `styles.css`, and `app.js`.
- Automated test tasks are omitted because none were requested in the specification.
