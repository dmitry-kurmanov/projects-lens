# Feature Specification: Scheduler with Pomodoros

**Feature Branch**: `scheduler-spec`
**Created**: 2026-12-29
**Status**: Draft
**Input**: A list of Pomodoros for today or the next few days. Each Pomodoro is linked to a Project or Subitem. The Scheduler shows what to do today and how many Pomodoros go to each Project. A Project with open Pomodoros is In progress. A Project without them is Later. This is an experiment.

Terms are defined in [GLOSSARY.md](../../GLOSSARY.md). The status rules come from [ADR 0001](../../docs/adr/0001-status-follows-pomodoros.md).

## User Scenarios & Testing

### User Story 1 - Plan the day (Priority: P1)

The user clicks the tomato button on a Project, a Subitem or a checkbox line in a note. A Pomodoro appears at the end of the Scheduler. The user puts the Pomodoros in the order of work. The user closes each Pomodoro with a tick when the work is done.

**Why this priority**: Without this, there is no Scheduler.

**Independent Test**: Add Pomodoros from two Projects, reorder them, close one, and check the open list and Completed.

**Acceptance Scenarios**:

1. **Given** a Project "Visa". **When** the user clicks its tomato button. **Then** a Pomodoro with the text "Visa" appears at the end of the open list. Its subtitle is "Visa".
2. **Given** a checkbox line "Collect current info" in the note of the Subitem "Digital nomad". **When** the user clicks the tomato button of that line. **Then** a Pomodoro with the text "Collect current info" appears. It is linked to "Digital nomad". The checkbox does not change.
3. **Given** an open Pomodoro. **When** the user clicks "One more pomodoro". **Then** a copy with the same text and link appears directly below it.
4. **Given** three open Pomodoros. **When** the user drags the last one to the top. **Then** it stays at the top after a reload. It is also at the top on other devices after sync.
5. **Given** an open Pomodoro. **When** the user ticks it. **Then** it moves to Completed under today's date, and the user cannot untick it.
6. **Given** an open Pomodoro. **When** the user edits its text in the Scheduler. **Then** the text changes and the Project or Subitem does not change.

---

### User Story 2 - Status follows the Scheduler (Priority: P1)

The board shows In progress for exactly the items with planned work. The user does not have to set In progress or Later by hand to keep the board correct.

**Why this priority**: This is the goal of the experiment.

**Independent Test**: Add and close Pomodoros on a Subitem and check its status and the status of its Project after each step.

**Acceptance Scenarios**:

1. **Given** a Subitem in Later with no Pomodoros. **When** the user adds a Pomodoro to it. **Then** the Subitem and every item above it are In progress.
2. **Given** a Subitem with one open Pomodoro, in a Project with no other open Pomodoros. **When** the user closes that Pomodoro. **Then** the Subitem and the Project become Later.
3. **Given** a Project with open Pomodoros on it and on its Subitems. **When** the user sets the Project to Later by hand. **Then** the Project and all its Subitems are Later. The app deletes all their open Pomodoros. Their Closed Pomodoros stay.
4. **Given** the same Project. **When** the user sets it to Done by hand. **Then** the result is the same as in scenario 3, but the status is Done.
5. **Given** an item in Later. **When** the user sets it to In progress by hand. **Then** a Pomodoro "Next step for <name>" is added.
6. **Given** a Project. **When** the user creates a new Subitem in it. **Then** the Subitem is In progress and has a Pomodoro "First step for <name>".
7. **Given** a Project whose Subitems are all Done and that has no open Pomodoros. **When** the board shows it. **Then** its status is Later and its progress is 100%.

---

### User Story 3 - Done is an archive (Priority: P2)

A Done item stays as it is, so the user can come back to it later.

**Why this priority**: Without this rule, the user could add work to a Done item. The board would then show Done for work that is not finished.

**Independent Test**: Set a Project to Done and try to change it.

**Acceptance Scenarios**:

1. **Given** a Done item. **When** the user opens it. **Then** it has no tomato button and no way to add a Subitem. The user cannot edit its note or name.
2. **Given** a Done item. **When** the user sets it to In progress. **Then** the user can change the item again. The item has a Pomodoro "Next step for <name>".

---

### User Story 4 - Review the week (Priority: P2)

The user opens Completed to see what was done in the last days, then deletes the old Closed Pomodoros.

**Why this priority**: This is the only purpose of Closed Pomodoros.

**Independent Test**: Close Pomodoros on two different days and check the groups in Completed.

**Acceptance Scenarios**:

1. **Given** Pomodoros closed today and yesterday. **When** the user expands Completed. **Then** they are in two groups, "Today" and "Yesterday", the newest group first.
2. **Given** Closed Pomodoros. **When** the user clicks "Delete all". **Then** all Closed Pomodoros are deleted, and no status changes.

---

### User Story 5 - Open the Scheduler anywhere (Priority: P3)

The user opens the Scheduler with one tomato icon on a computer and on a phone.

**Why this priority**: The layout matters less than the rules, and its details are left for the design step.

**Independent Test**: Open and close the Scheduler on a wide and a narrow screen.

**Acceptance Scenarios**:

1. **Given** any screen. **When** the user clicks the tomato icon. **Then** the Scheduler opens in place of the board, and the address ends with `#scheduler`. The × button or a second click closes it.
2. **Given** the address with `#scheduler`. **When** the user opens it. **Then** the app shows the Scheduler.
3. **Given** five open Pomodoros. **When** the user looks at the tomato icon. **Then** it shows 5.

### Edge Cases

- A Pomodoro made from a checkbox in the note of an item with Subitems is linked to that item and makes it In progress.
- Renaming an item changes the subtitle of its Pomodoros, not their text.
- Deleting an item deletes the open Pomodoros of the item and its Subitems. Their Closed Pomodoros stay in Completed with the last known name of the item.
- The user cannot change the status of a Subitem of a Done Project, because the Project is an archive. The user first sets the Project to In progress or Later.
- Setting a Project to In progress by hand does not change the status of its Subitems.
- On the first start with the Scheduler, each item without Subitems that is In progress gets a Pomodoro "Next step for <name>". This way, no status changes.
- Undo after closing or deleting a Pomodoro brings it back, together with the statuses that changed.

## Requirements

### Functional Requirements

**Creating Pomodoros**

- **FR-001**: Each Project, each Subitem and each checkbox line in a note MUST have a tomato button. One click MUST create a Pomodoro at the end of the open list, without a dialog.
- **FR-002**: The text of a new Pomodoro MUST be the name of the item, or the text of the checkbox line.
- **FR-003**: A Pomodoro MUST be linked to one Project or Subitem. A Pomodoro made from a checkbox line MUST be linked to the item whose note holds that line. The Pomodoro MUST NOT be linked to the checkbox line itself.
- **FR-004**: Each open Pomodoro MUST have a "One more pomodoro" button that creates a copy directly below it.
- **FR-005**: The tomato button of an item MUST show the number of open Pomodoros of the item and all its Subitems. It MUST show the number only when it is above 0.

**The Scheduler list**

- **FR-006**: The Scheduler MUST show the open Pomodoros as one list without dates, in the order the user sets.
- **FR-007**: The user MUST be able to reorder open Pomodoros by dragging a grip, as with checkbox lines in notes.
- **FR-008**: Each Pomodoro MUST show its text and, under it, the current name of its item.
- **FR-009**: The user MUST be able to edit the text of a Pomodoro in the Scheduler. This MUST NOT change the item.
- **FR-010**: The user MUST be able to delete an open Pomodoro.
- **FR-011**: A tick MUST close a Pomodoro and record the date. A Closed Pomodoro MUST NOT be opened again.
- **FR-012**: Closing a Pomodoro MUST NOT change its item or the checkbox it was made from, except for the status rules below.
- **FR-013**: Completed MUST be a collapsible section with the title "Completed N", where N is the number of Closed Pomodoros. It MUST group them by the day they were closed, the newest day first.
- **FR-014**: Completed MUST have a "Delete all" button that deletes all Closed Pomodoros. The user MUST also be able to delete one Closed Pomodoro.

**Status**

- **FR-015**: An item that is not Done MUST be In progress when it has an open Pomodoro or a Subitem that is In progress. Otherwise it MUST be Later.
- **FR-016**: Done MUST be set only by hand. The app MUST NOT set Done automatically.
- **FR-017**: Every item, also one with Subitems, MUST let the user set In progress, Later or Done by hand.
- **FR-018**: Setting In progress by hand MUST add a Pomodoro "Next step for <name>" to the item.
- **FR-019**: Setting Later or Done by hand MUST give the same status to all Subitems of the item. It MUST also delete the open Pomodoros of the item and of all its Subitems. Closed Pomodoros MUST stay.
- **FR-020**: Creating a Project or Subitem MUST give it the status In progress and a Pomodoro "First step for <name>".
- **FR-021**: A Done item MUST NOT be changed: no new Pomodoros, no new Subitems, no edits to its name or note. Only its status can change.

**Changes to items**

- **FR-022**: Renaming an item MUST update the subtitle of its Pomodoros and MUST NOT change their text.
- **FR-023**: Deleting an item MUST delete the open Pomodoros of the item and of all its Subitems. Their Closed Pomodoros MUST stay, with the last known name of the item.

**Opening the Scheduler**

- **FR-024**: The app MUST show a large tomato icon at all times. It MUST show the number of open Pomodoros, and a click MUST open or close the Scheduler.
- **FR-025**: The Scheduler MUST open as its own view in place of the board, as a centered column, on every screen width. A × button at the top right of the view MUST close it.
- **FR-026**: The Scheduler view MUST have its own address, `#scheduler`. Opening and closing the view MUST change the address without a page reload. Back, Forward and a direct load of the address MUST work.

**Storage**

- **FR-027**: The Scheduler MUST be stored in one file, `Scheduler.md`, in the root folder `Yagodno Zhivem`. It MUST sync with Google Drive in the same way as notes, and MUST work offline.
- **FR-028**: Undo and redo MUST cover all changes in the Scheduler, together with the status changes they cause.
- **FR-029**: On the first start with the Scheduler, each item without Subitems that is In progress MUST get a Pomodoro "Next step for <name>".

### Key Entities

- **Scheduler**: the ordered list of open Pomodoros, plus Completed.
- **Pomodoro**: text, the linked Project or Subitem, open or closed, the date it was closed, and its place in the list. A Closed Pomodoro also keeps the last known name of its item.

## Success Criteria

### Measurable Outcomes

- **SC-001**: The user adds a Pomodoro to any Project, Subitem or checkbox line with one click.
- **SC-002**: After every action in the acceptance scenarios, the status of every item matches FR-015 and FR-016. Automated tests show no mismatch.
- **SC-003**: After sync, a phone and a computer show the same Scheduler in the same order.
- **SC-004**: The user can see all Pomodoros closed in the last 7 days, grouped by day, without leaving the Scheduler.

## Assumptions

- One user, for personal use, as for the rest of Projects Lens.
- There is no timer in the app. The user uses a timer outside the app.
- Pomodoros cannot be dragged from the board or a note into the Scheduler. The tomato button is the only way to add one.
- Icons, sizes and the exact place of the tomato icon are decided in the design step.
- A Done item can still be deleted.
