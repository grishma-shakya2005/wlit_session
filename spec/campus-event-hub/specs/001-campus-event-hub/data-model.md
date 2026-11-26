# Data Model: Campus Event & Club Hub

## Event

Represents one campus event shown in the upcoming list.

| Field | Type | Required | Rules |
|---|---|---:|---|
| `id` | String | Yes | Unique within the local event list; assigned to each seeded or submitted event |
| `title` | String | Yes | Must contain non-whitespace text |
| `category` | String | Yes | Exactly one of `Workshop`, `Social`, or `Sports` |
| `startsAt` | ISO date-time string | Yes | Must parse as a valid date and time; submitted events must be in the future |
| `location` | String | Yes | Must contain non-whitespace text |
| `description` | String | No | Optional event details |

## Relationships and State

- The event list is a collection of `Event` records initialized from the seed array and maintained in browser `localStorage`.
- A submitted event is added to the same collection as the seeded events and is immediately available to category filtering.
- The default view contains only events whose `startsAt` is later than the current time, ordered earliest first.
- The selected category is view state (`All` or one supported category), not part of an event record.

## Persistence

- On first use, initialize storage from the JavaScript seed array.
- Persist accepted event submissions in the same browser profile so they remain available after reload.
- No user identity, account, server-side record, or synchronization between browsers is part of this model.
- If storage data cannot be parsed, show a warning and use the seed data in memory; do not silently treat the read as a successful save.
