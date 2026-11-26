# Quickstart: Campus Event & Club Hub

## Prerequisites

- A current desktop or mobile browser
- Python 3 available to serve the static files locally
- The application files `index.html`, `styles.css`, and `app.js` in the project root

## Run locally

From the project root, start a static server:

```powershell
python -m http.server 8000
```

Open `http://localhost:8000` in a browser. No package installation, build, account, or backend is required.

## End-to-end validation

1. **Upcoming list**: Confirm future sample events appear as cards with title, category, date/time, and location. Confirm past sample events are not shown.
2. **Category filtering**: Select Workshop, Social, and Sports in turn. Confirm every visible card matches the selected category. Select All and confirm all upcoming cards return.
3. **Empty state**: Select a category with no upcoming events and confirm the empty state is clear and All restores the list.
4. **Valid submission**: Submit an event with a title, supported category, future date/time, and location. Confirm it appears immediately, the form clears, and it appears under its category filter.
5. **Validation**: Try missing required fields and a past date/time. Confirm the form explains the problem and the event is not added.
6. **Persistence**: Reload the page after a valid submission. Confirm the event list is restored from `localStorage` and category filters still work.
7. **Storage failure**: With browser storage blocked or invalid event JSON present, confirm the app displays a warning and remains usable with in-memory seed events rather than claiming the data was saved.
8. **Responsive layout and keyboard use**: Check a narrow viewport and a desktop viewport; use Tab and Enter/Space to reach and operate form controls and filters.

Stop the server with Ctrl+C in the terminal.
