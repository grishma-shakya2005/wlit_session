# Feature Specification: Safe Support Finder

**Feature Branch**: `002-safe-support-finder`

**Created**: 2026-11-26

**Status**: Draft

**Input**: User description: "Build a simple Safe Support Finder web app where survivors of gender-based violence can chat with a bot to find nearby support facilities (shelters, hospitals, legal aid, counseling, helplines) in Nepali or English, and where government/NGO officials can update facility information. Use a static facility list (no real login or database for this MVP), and let users share their location by district or ward, with anonymous use by default and no personal data stored. Include User Stories and Given/When/Then Acceptance Criteria."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Find Nearby Support (Priority: P1)

As a person seeking support, I want to chat in Nepali or English and find relevant facilities by district or ward so that I can identify support options in my area.

**Why this priority**: Connecting people with appropriate, trustworthy support is the primary purpose of the service.

**Independent Test**: Use the finder without an account, choose a district and optional ward, ask for a supported type of help in either language, and verify that results come only from the verified facility list.

**Acceptance Scenarios**:

1. **Given** a person chooses Nepali or English and shares a district, **When** they ask for a supported type of help, **Then** the bot replies in that language with matching, verified facilities from that district and their approved public contact or safe contact instructions.
2. **Given** a district and optional ward are selected, **When** the person asks for facilities in a supported category, **Then** matching results for that ward are prioritized where available and results clearly identify their district and ward when known.
3. **Given** no verified facility matches the selected area and need, **When** the person asks for help, **Then** the bot says no verified match is listed and offers to broaden the search area or view listed helplines without inventing a facility or contact detail.
4. **Given** a person indicates immediate danger, **When** the bot responds, **Then** it makes clear that it is not an emergency response service and shows only verified emergency helplines present in the facility list, or clearly says none are listed.

### User Story 2 - Use the Finder Anonymously (Priority: P1)

As a person seeking support, I want to use the finder without giving my identity or precise location so that I can explore options privately.

**Why this priority**: Privacy and anonymity are essential for a service used by people who may face safety risks.

**Independent Test**: Open the finder without signing in, use chat and district/ward search, then clear or end the session and verify no identity details were required and the conversation and chosen area are not retained.

**Acceptance Scenarios**:

1. **Given** a person opens the finder, **When** they browse or search for support, **Then** they can do so without creating an account or providing their name, phone number, or incident details.
2. **Given** location sharing is optional, **When** a person chooses to share their area, **Then** they can enter a district and optionally a ward without granting precise device location access.
3. **Given** a person has used chat or selected an area, **When** they clear the session or close the page, **Then** the conversation and selected area are not retained by the app or sent to an external chat service.

### User Story 3 - Propose a Facility Information Update (Priority: P2)

As a government or NGO official, I want to propose a correction or addition to facility information so that the published directory can be reviewed and kept accurate.

**Why this priority**: Current, trustworthy listings matter, but proposed changes must not become public until reviewed because false or exposed support information could put people at risk.

**Independent Test**: Prepare a facility update proposal and verify it is clearly identified as a proposal, is not immediately published, and requires verification before appearing in the public directory.

**Acceptance Scenarios**:

1. **Given** an official has a facility correction or addition, **When** they complete the update proposal, **Then** the app produces a proposal they can pass to the directory maintainer through the established review channel without requiring an account or storing the proposal.
2. **Given** a proposal has not been verified and approved, **When** a person searches the public directory, **Then** the proposed information is not shown as an established facility listing.
3. **Given** a maintainer has verified and approved a proposal, **When** the static facility list is updated and republished, **Then** the approved information appears with its verification date and only its approved public contact or safe contact instructions.

### Edge Cases

- The selected district or ward has no verified listing; state this clearly and offer an area-wide or helpline search without implying the directory is complete.
- A facility's location or contact method is confidential; do not expose it, and show only the provider-approved safe contact instructions.
- A listing has not been verified recently or its operating status is unknown; clearly identify the last verification date or that status is unknown, and do not imply availability is confirmed.
- A person asks for counseling or emergency help beyond the bot's resource-finding role; do not present the bot as a counselor or emergency responder, and show verified relevant listings where available.
- A proposed update contains missing, unverified, or potentially confidential information; do not publish those details.
- A person enters a name, incident narrative, phone number, or other sensitive information despite the bot not requesting it; do not retain or transmit it beyond the current interaction.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The finder MUST let a person search a static directory of shelters, hospitals, legal aid, counseling, and helplines through a conversational interface.
- **FR-002**: The interface and bot MUST support Nepali and English and MUST respond in the language selected by the person.
- **FR-003**: The finder MUST allow a person to optionally select a district and optionally a ward; it MUST NOT require precise device location.
- **FR-004**: Results MUST show only information approved for public listing, including the facility type, service area, and approved public contact details or safe contact instructions. Confidential shelter addresses or contact details MUST NOT be exposed.
- **FR-005**: The bot MUST only present facilities and contact information contained in the verified static directory; it MUST clearly disclose when no verified match is listed.
- **FR-006**: The bot MUST be described as a resource-finding tool, not as counseling, medical care, or emergency response, and MUST NOT claim to monitor or respond to emergencies.
- **FR-007**: The finder MUST be usable without an account and MUST NOT request a person's name, phone number, or details of an incident to search the directory.
- **FR-008**: Chat content and selected district or ward MUST remain only for the current page session, MUST NOT be sent to an external chat service, and MUST be cleared when the person clears or ends the session.
- **FR-009**: The finder MUST provide an update-proposal flow for government and NGO officials; a proposal MUST NOT appear in public results until a directory maintainer verifies and approves it and republishes the static list.
- **FR-010**: The update-proposal flow MUST NOT require an account or store the proposal or submitter's personal information in the app.
- **FR-011**: Public facility information MUST identify its last verification date when known; unverified information MUST NOT be presented as confirmed.
- **FR-012**: The MVP MUST use a static facility list and MUST NOT require a database or real login.

### Key Entities

- **Facility Listing**: An approved support resource with a name, service category, services, district and optional ward, approved public contact details or safe contact instructions, language/accessibility information when available, operating status when known, and last verification date.
- **Update Proposal**: A suggested addition or correction to a facility listing. It remains separate from the public directory until a maintainer verifies and approves it; it is not stored by the app.
- **Support Conversation**: The current-session exchange used to identify relevant directory entries. It may include a selected language, optional district/ward, and support category; the app does not retain it after the session ends.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: In test searches across every supported facility category and area, 100% of returned facility names and contact details match approved entries in the static directory.
- **SC-002**: For supported test requests in Nepali and English, the interface and bot respond in the selected language and identify matching results or clearly state that none are listed.
- **SC-003**: A person can search without signing in, providing identity details, or granting precise device location access.
- **SC-004**: After a session is cleared or ended, 0 chat messages or selected district/ward values are retained by the app or sent to an external chat service.
- **SC-005**: 100% of unverified proposals remain absent from public results; every published listing shows its verification date when known and excludes information not approved for public release.

## Assumptions

- The initial directory is intended for Nepal, based on the requested Nepali language and district/ward location model.
- The directory includes only areas and facility details for which information has been verified and approved for public release; it does not claim complete nationwide coverage.
- Officials prepare update proposals for an established directory maintainer to verify and incorporate into the static list outside the app. The MVP does not authenticate officials or publish edits directly.
- The bot helps locate listed services only; it does not provide therapy, legal advice, medical advice, or emergency response.
- District and ward selection is optional. When a ward is unknown or not covered, the person can search by district.
- A facility's exact location or direct contact details may be withheld when the provider has not approved their public release; safe contact instructions are used instead.
