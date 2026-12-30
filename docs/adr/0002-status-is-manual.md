# Status is set by hand, and Pomodoros do not change it

The user sets each **Item** to In progress, Later or Done by hand. **Pomodoros** never change a status. The board shows Done for an **Item** set to Done. Otherwise it shows In progress when the **Item** is set to In progress or when one of its **Subitems** shows In progress. Otherwise it shows Later. We chose this because the user decides which **Projects** are active, and that choice is not the same as the work planned in the **Scheduler**.

## Considered Options

- **Status follows open Pomodoros** (ADR 0001, used first): an **Item** was In progress only when it or one of its **Subitems** had an open **Pomodoro**. Dropped after use, for two reasons. The user wants some **Projects** to stay In progress without **Pomodoros**. Also, when the user deleted **Pomodoros**, the whole board changed order.
- **Status calculated only from Subitems** (the code before the **Scheduler**): a parent could not have its own status. Dropped because the user wants to set a **Project** with **Subitems** to In progress.
- **Done set automatically when all Subitems are Done**: dropped because Done is an archive, and an archive must not appear without the user's action.

## Consequences

- The status line in the README file of an **Item** holds only the user's choice. A parent can show In progress while its file says Later.
- Setting Later or Done by hand gives the same status to all **Subitems**. Done also deletes the open **Pomodoros** of the **Item** and its **Subitems**. Later keeps them.
- The app does not restore the statuses that the rules of ADR 0001 saved. The user sets them again by hand.
