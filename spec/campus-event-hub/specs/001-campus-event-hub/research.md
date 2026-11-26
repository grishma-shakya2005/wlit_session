# Research: Campus Event & Club Hub

## Decisions

### Plain browser-native application

- **Decision**: Use only HTML5, CSS3 with Flexbox/Grid, and vanilla ES6+ JavaScript, organized as `index.html`, `styles.css`, and `app.js`.
- **Rationale**: This is the explicit technology and file-structure constraint. The feature is a single-page MVP and does not need a framework, build step, or server.
- **Alternatives considered**: A component framework or a separate backend. Both add setup and complexity without supporting a requirement in the MVP.

### Seed array with browser-local persistence

- **Decision**: Keep example events in a JavaScript array and initialize the browser's event list in `localStorage`; save accepted submissions back to `localStorage`.
- **Rationale**: This satisfies the requested mock-data approach without a database. New events can remain available after reload on the same browser profile, while no account or cross-device synchronization is implied.
- **Alternatives considered**: In-memory-only state, which loses submissions on reload; a server/database, which violates the MVP constraint.

### Graceful local-storage failure

- **Decision**: If stored JSON is malformed or browser storage cannot be read or written, continue with an in-memory event list and show a visible warning that changes may not persist.
- **Rationale**: Browsing should remain useful even when browser storage is unavailable, while persistence failures must not be presented as successful saves.
- **Alternatives considered**: Silently replacing invalid or unavailable storage with an empty list, which can hide the problem and make existing user data appear to have vanished.

### Client-side discovery and validation

- **Decision**: Filter upcoming events by category and validate required fields and future date/time in the browser. Display events in chronological order.
- **Rationale**: The MVP has one local event list and no remote source; client-side behavior is sufficient and keeps the implementation limited to the requested files.
- **Alternatives considered**: Server-side filtering or validation, which would require an unrequested backend.

## Resolved Unknowns

- The user specified the language, styling approach, source files, mock-data representation, and persistence mechanism. No technology choices remain unresolved.
- No external service, API, or third-party dependency is needed.
