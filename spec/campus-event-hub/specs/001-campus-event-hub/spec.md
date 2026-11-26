# Feature Specification: Campus Event & Club Hub

**Feature Branch**: `001-campus-event-hub`

**Created**: 2026-11-26

**Status**: Draft

**Input**: User description: "Build a simple Campus Event & Club Hub web app where students can view upcoming campus events on cards, filter events by category (Workshop, Social, Sports), and submit a new event using a simple form. No login or database required for this MVP. Include User Stories and Given/When/Then Acceptance Criteria."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Browse Upcoming Events (Priority: P1)

As a student, I want to view upcoming campus events on cards so that I can quickly find activities to attend.

**Why this priority**: Discovering events is the hub's core value and works independently as the simplest useful version of the MVP.

**Independent Test**: Open the hub with example events available and verify upcoming events are shown as readable cards while past events are not.

**Acceptance Scenarios**:

1. **Given** example events with both past and future dates, **When** a student opens the hub, **Then** each future event is shown on a card with its title, category, date and time, and location, and past events are not shown.
2. **Given** there are no upcoming events, **When** a student opens the hub, **Then** a clear empty state explains that no upcoming events are available.

### User Story 2 - Filter Events by Category (Priority: P2)

As a student, I want to filter events by Workshop, Social, or Sports so that I can focus on the activities I am interested in.

**Why this priority**: Category filtering makes event discovery faster while building on the event list.

**Independent Test**: Open a list containing events from all three categories, choose each category, and verify only matching upcoming events remain visible.

**Acceptance Scenarios**:

1. **Given** upcoming events in Workshop, Social, and Sports, **When** a student selects one category, **Then** only upcoming events in that category are shown.
2. **Given** a category is selected, **When** a student selects All, **Then** all upcoming events are shown again.
3. **Given** no upcoming event matches the selected category, **When** a student selects that category, **Then** a clear empty state is shown.

### User Story 3 - Submit a New Event (Priority: P2)

As a student, I want to submit a campus event using a simple form so that other students can discover it.

**Why this priority**: Student submissions keep the hub's event list useful, while browsing and filtering remain independently valuable.

**Independent Test**: Submit an event with valid details and verify it appears in the upcoming list immediately without a page reload or sign-in.

**Acceptance Scenarios**:

1. **Given** the event form is open, **When** a student submits a title, category, future date and time, and location, **Then** the new event appears in the upcoming list immediately and the form is cleared.
2. **Given** a required field is missing or the date and time are not in the future, **When** a student submits the form, **Then** the event is not added and a clear validation message identifies what needs correction.
3. **Given** a student has submitted an event, **When** they filter by that event's category, **Then** the submitted event is shown in the filtered results.
4. **Given** a student has submitted an event, **When** they reload the page, **Then** the submitted event is no longer required to remain in the list.

### Edge Cases

- A selected category has no upcoming events; show an empty state and allow returning to All.
- A submission is missing a required field; identify the missing information without adding the event.
- A submission's date and time are in the past or equal to the current time; reject it as not upcoming.
- The list has no upcoming events, whether because there are no sample events or all events have passed; show an empty state.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The hub MUST let students view upcoming campus events as cards.
- **FR-002**: Each event card MUST show the event title, category, date and time, and location.
- **FR-003**: The hub MUST offer All, Workshop, Social, and Sports filters; selecting a category MUST show only upcoming events in that category.
- **FR-004**: The hub MUST provide a form to submit an event with a title, category, date and time, and location; a description MAY also be provided.
- **FR-005**: The hub MUST require a title, one of the three supported categories, a future date and time, and a location before accepting a submission.
- **FR-006**: After a valid submission, the hub MUST show the new event in the upcoming list without requiring a page reload.
- **FR-007**: The hub MUST provide a clear empty state when no events match the current view.
- **FR-008**: Students MUST be able to browse, filter, and submit events without logging in.
- **FR-009**: The MVP MUST NOT require a database; submitted events MUST remain available in the current page session but are not required to persist after a reload.

### Key Entities

- **Event**: A campus activity with a title, category (Workshop, Social, or Sports), date and time, location, and optional description. It is considered upcoming only while its date and time are in the future.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: In a test list containing future and past events, 100% of future events appear and 0% of past events appear in the default view.
- **SC-002**: For each of the three categories, 100% of shown events match the selected category; choosing All restores every upcoming event.
- **SC-003**: A student can submit a valid event and see it in the list within one interaction, without signing in or reloading the page.
- **SC-004**: All invalid submissions tested for missing required details or non-future dates are rejected with an actionable message, and no invalid event is added.

## Assumptions

- The initial view includes a small set of example campus events so the MVP can demonstrate browsing and filtering without a database.
- Submitted events are temporary and do not need to survive a page reload.
- Event date and time are interpreted in the student's local campus time.
- This MVP covers event discovery and submission only; club profiles, event registration, moderation, and account management are out of scope.
