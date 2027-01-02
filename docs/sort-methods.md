## Sort Methods

Choose how tasks are ordered using the sort method dropdown.

Every sort except Default and Keyword breaks ties the same way: keyword group and position, then file path and line number.

### 1. Default (File Path + Line Number)

Tasks sorted alphabetically by vault file path and file name. Within each file, tasks are sorted by line number.

### 2. Scheduled Date

Tasks sorted by their SCHEDULED date, earliest first. Tasks without a scheduled date appear at the end.

### 3. Deadline Date

Tasks sorted by their DEADLINE date, earliest first. Tasks without a deadline appear at the end.

### 4. Closed Date

Tasks sorted by their CLOSED date (when the task was marked completed), earliest first. Tasks without a closed date appear at the end.

### 5. Started Date

Tasks sorted by their STARTED date (when the task entered an active state), earliest first. Tasks without a started date appear at the end.

### 6. Priority

Tasks sorted by priority: High (`[#A]`) > Medium (`[#B]`) > Low (`[#C]`) > No priority. Within each level, ties use the shared order above.

### 7. Urgency

Tasks sorted by calculated urgency score (highest to lowest). Urgency is calculated based on multiple factors including due dates, priority, tags, and task state. Tasks with no urgency score appear at the end, and completed tasks are not included in urgency sorting.

### 8. Keyword

Tasks are sorted by effective keyword group and keyword order from your settings. That means custom keywords and advanced built-in overrides both affect this sort.

Tasks are classified into 4 ordered groups:

| Group         | Keywords                 |
| ------------- | ------------------------ |
| 1 - Active    | Active group keywords    |
| 2 - Inactive  | Inactive group keywords  |
| 3 - Waiting   | Waiting group keywords   |
| 4 - Completed | Completed group keywords |

**Example:**

If you have current tasks with keywords DOING, TODO, and WAIT, they will be ordered as:

1. DOING tasks (Group 1 - Active)
2. TODO tasks (Group 2 - Inactive)
3. WAIT tasks (Group 3 - Waiting)

Within each group, tasks follow the keyword order currently defined in settings.

### Inverting Sort Order

Use the **Invert sort order** toggle button next to the sort dropdown in the Task List toolbar to reverse the active sort method's direction. You can also set the default direction under **Settings → Task list → Invert sort order**, or override it per [Saved Search](search.md#saved-searches).

Inverting follows four shared rules across all sort methods:

- **Primary direction reverses**: Default sorts file paths from Z to A and line numbers from high to low (useful for showing tasks from newer dated journal notes such as `Journal/2026-12-31.md` before `Journal/2026-01-01.md`); date sorts order latest first; Priority orders Low (`[#C]`) → Medium (`[#B]`) → High (`[#A]`); Urgency orders lowest to highest; and Keyword reverses both the group order and keyword order within each group.
- **Blocks keep their position**: When future or completed tasks are set to sort to the end, the main, future, and completed blocks remain in that order and each block is inverted independently.
- **Missing fields stay at the end**: Tasks without the sorted field (no date, no priority, or no urgency score) always remain at the end of their block.
- **Tie-breaking stays stable**: When two tasks share the same primary sort value (or both lack it), secondary tie-breaking keeps its normal forward order.

### Note on Warning Periods

Warning periods (`-Nd` syntax on SCHEDULED/DEADLINE dates) affect when tasks become visible in the task list (their effective visibility date), but do not change how tasks are sorted within their block. Sort methods use the actual scheduled/deadline dates, not the effective visibility dates.
