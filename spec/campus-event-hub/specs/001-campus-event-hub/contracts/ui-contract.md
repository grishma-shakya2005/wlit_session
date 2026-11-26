# User Interface Contract

## Main page

- Present a clear Campus Event & Club Hub heading.
- Provide category controls for All, Workshop, Social, and Sports.
- Show upcoming events as cards. Each card includes the title, category, date/time, and location; show the optional description when present.
- Order upcoming event cards by start date/time, earliest first.
- Show a clear empty state when the current view has no matching upcoming events.
- Provide a simple event form with required title, category, date/time, and location fields and an optional description.
- Do not require a login or ask for student identity information.

## Interactions

- Selecting a category updates the visible cards without a page reload. Selecting All restores all upcoming cards.
- Submitting valid event details adds the event to the current list, persists the list locally, updates the cards, and clears the form.
- Submitting incomplete details or a non-future event displays a clear validation message and does not add the event.
- If local persistence is unavailable or invalid, keep the page usable with in-memory events and show a visible warning that changes may not persist.

## Accessibility and responsive behavior

- Give every form field a visible, programmatically associated label.
- Make filters and submission operable with a keyboard and provide visible focus indication.
- Announce submission, validation, and storage-warning feedback through an accessible status area.
- Reflow cards and controls for narrow screens without horizontal page scrolling.
