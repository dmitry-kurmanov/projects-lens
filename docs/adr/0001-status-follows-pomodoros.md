# Status follows open Pomodoros, and Done is a manual archive

A **Project** or **Subitem** is In progress when it has an open **Pomodoro** or a **Subitem** that is In progress. Otherwise it is Later. The user sets Done only by hand, and the app never sets it automatically. A Done **Item** is an archive. It gets no new **Pomodoros** or **Subitems**, and its note does not change. This stays so until the user sets it back to In progress or Later. We chose this so that the **Scheduler** sets the status. The board shows exactly which **Items** get planned work, and Done means "finished by decision", not "everything inside happens to be done".

## Considered Options

- **Status calculated only from Subitems** (the earlier code): a parent with Subitems could not have its own status or Pomodoros. Dropped because work on the parent itself, or from a checkbox in its note, could not be planned.
- **Pomodoros only on items without Subitems**: dropped for the same reason.
- **Done set automatically when all Subitems are Done**: dropped because an archive that nothing can change must not appear without the user's action.

## Consequences

- Setting In progress by hand adds a "Next step for <name>" **Pomodoro**. Creating an item adds a "First step for <name>" **Pomodoro**.
- Setting Later or Done by hand gives the same status to all **Subitems** and deletes the open **Pomodoros** of the item and its **Subitems**. **Closed Pomodoros** stay until deleted explicitly.
- Closing a **Pomodoro** is final: it cannot be opened again, and it never changes the work it was made from (a checkbox is not ticked).
- A **Project** whose **Subitems** are all Done shows Later with 100% progress until it is set Done by hand.
- On the first start with the **Scheduler**, each item without **Subitems** that is In progress gets a "Next step for <name>" **Pomodoro**. This way, no status changes without the user's action.
