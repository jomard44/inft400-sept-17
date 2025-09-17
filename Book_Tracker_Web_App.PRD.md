# **Project Requirements Document: Book Tracker Web App**

## Overview

The Book Tracker Web App is a lightweight single-page application (SPA) that allows users to create, view, edit, search/filter, and delete book entries. Data is stored persistently in the browser using localStorage so users can retain their data between visits without a server. The app targets desktop and mobile browsers and focuses on a simple, usable interface for tracking reading progress and notes.

## Scope

In scope:
- Full CRUD (Create, Read, Update, Delete) operations for book entries.
- Viewing a list of books and a detailed view for each book.
- Search and filter by title, author, and genre.
- Persistent storage using localStorage.
- Responsive UI for mobile and desktop.

Out of scope (for initial release):
- User authentication and multi-user accounts.
- Cloud sync or cross-device synchronization.
- Social sharing or exporting beyond a simple JSON export/import (optional future work).

## Definitions

- Book entry: an object representing a single book with metadata (title, author, genre, date, rating, notes, cover image URL, id).
- CRUD: Create, Read, Update, Delete operations.

---

## Functional Requirements (detailed)

For each functional requirement (FR###) below the Acceptance Criteria (AC) and UI/Implementation Notes are provided.

| Requirement ID | Description | Priority |
|---------------:|-------------|---------:|
| FR001 | Create a New Book Entry | High |
| FR002 | View Book List | High |
| FR003 | Edit a Book Entry | High |
| FR004 | Delete a Book Entry | High |
| FR005 | View Book Details | Medium |
| FR006 | Search and Filter Books | Medium |
| FR007 | Responsive Design | High |
| FR008 | Persistent Storage (localStorage) | High |
| FR009 | User Authentication (Optional) | Low |
| FR010 | Share Book List (Optional) | Low |

FR001 — Create a New Book Entry
- Description: Provide a form to input the book title, author, genre, date (read or added), rating (1-5), notes, and cover image (image URL). The book will be assigned a unique id.
- Acceptance Criteria:
  - A user can open an "Add Book" form.
  - Required fields: Title, Author. Optional: Genre, Date, Rating, Notes, Cover Image URL.
  - Form validation prevents submission when required fields are missing.
  - On successful submission the new book appears in the book list and is saved to localStorage.
- UI/Implementation Notes: Modal or slide-over form; clear call-to-action button "Add Book"; client-side validation with friendly messages.

FR002 — View Book List
- Description: Display all saved book entries in a scrollable list or grid with thumbnail cover images and summary metadata.
- Acceptance Criteria:
  - All books saved in localStorage are displayed on page load.
  - Each item shows title, author, genre, optional small cover image and quick actions (View, Edit, Delete).
  - Empty state: show message and CTA to add first book.
- UI/Implementation Notes: Card UI for each book; provide sorting by date added or title (optional).

FR003 — Edit a Book Entry
- Description: Allow users to update any field of an existing book entry.
- Acceptance Criteria:
  - User can open an edit form pre-populated with the book's current data.
  - After saving, changes are reflected immediately in the list and persisted to localStorage.
  - Editing preserves the book's id.
- UI/Implementation Notes: Reuse the add-book form for editing; change CTA to "Save"; confirm on cancel if changes made.

FR004 — Delete a Book Entry
- Description: Allow users to remove a book entry from their list.
- Acceptance Criteria:
  - Each book item has a delete button.
  - Deletion prompts for confirmation before removing.
  - After confirmation the book is removed from the list and localStorage.
- UI/Implementation Notes: Use a confirmation dialog; provide undo (toast) for a short window (optional).

FR005 — View Book Details
- Description: Show a full-detail view for a selected book including full-size cover image and notes.
- Acceptance Criteria:
  - Clicking "View" opens a details panel or modal showing all fields.
  - The details view provides Edit and Delete actions.
- UI/Implementation Notes: Modal or dedicated details section; readable typography for notes.

FR006 — Search and Filter Books
- Description: Allow users to search by title/author and filter by genre.
- Acceptance Criteria:
  - The app provides a search input that filters the visible list in real time by title and author (case-insensitive).
  - The app provides a genre filter (dropdown or chips) that filters books by selected genre.
  - Search and filter can be combined.
- UI/Implementation Notes: Debounce search input (e.g., 200ms) for performance; show "no results" state when applicable.

FR007 — Responsive Design
- Description: UI adapts to different screen sizes.
- Acceptance Criteria:
  - Layout stacks vertically on small screens with readable tap targets.
  - Grid or multi-column layout used on wider screens.
- UI/Implementation Notes: Use CSS Flexbox/Grid and media queries.

FR008 — Persistent Storage
- Description: Store book entries using localStorage under a single key (e.g., "bookTracker.books").
- Acceptance Criteria:
  - On save/update/delete the localStorage value is kept in sync.
  - On app load, data is loaded from localStorage and displayed.
- Implementation Notes: Use JSON.stringify/parse; handle malformed data with graceful fallback (reset to empty list or offer import).

FR009 — User Authentication (Optional)
- Description: Optional future feature for accounts.
- Acceptance Criteria: Not in initial release.

FR010 — Share Book List (Optional)
- Description: Optional future feature to export or generate shareable view.
- Acceptance Criteria: Not in initial release; consider JSON export/import as minimum.

---

## Data Model

Book object schema (stored in localStorage as an array of books):

- id: string (UUID or timestamp-based unique id)
- title: string (required)
- author: string (required)
- genre: string (optional)
- date: string (ISO date) (optional)
- rating: number (1-5) (optional)
- notes: string (optional)
- coverUrl: string (optional)
- createdAt: string (ISO date)
- updatedAt: string (ISO date)

LocalStorage key:
- bookTracker.books => JSON.stringify(Array<Book>)

Example entry:
{
  "id": "bks_1623456789000",
  "title": "Example Book",
  "author": "Jane Doe",
  "genre": "Fiction",
  "date": "2025-09-10",
  "rating": 4,
  "notes": "Great read",
  "coverUrl": "https://example.com/cover.jpg",
  "createdAt": "2025-09-17T12:00:00.000Z",
  "updatedAt": "2025-09-17T12:00:00.000Z"
}

---

## UI / UX

Core screens/components:
- Header: App name, Add Book button, search input, filter control.
- Book List: Card/grid layout showing summary info and quick actions.
- Add/Edit Book Form: Modal or panel with form inputs and validation.
- Book Details: Modal or panel showing all metadata and cover image.
- Empty State: Instructional content to encourage adding books.
- Toasts/Notifications: For success/failure messages (e.g., "Book saved", "Book deleted").

Accessibility:
- Use semantic HTML (form labels, buttons, headings).
- Ensure color contrast and keyboard navigability.

Responsive behavior:
- Mobile: single column, large tap targets, collapsible header controls.
- Desktop: multi-column grid, persistent sidebar (optional).

---

## User Flows

1. Add a Book
   - Click "Add Book" -> Fill form -> Submit -> Validate -> Save to localStorage -> Return to list with new item visible.

2. Edit a Book
   - Click "Edit" on a book -> Edit form appears with data -> Save -> Persist changes -> Update list.

3. Delete a Book
   - Click "Delete" -> Confirm -> Remove from localStorage -> Update list.

4. View Details
   - Click "View" on a book -> Details modal shows metadata and notes.

5. Search / Filter
   - Enter query in search -> List updates in real time by title/author -> Use genre filter to narrow results.

---

## Error Handling & Data Validation

- Validate required fields (title, author) before saving.
- Validate rating is within 1-5 if provided.
- Validate cover image URL format (optional) and handle image load failures by showing placeholder.
- Handle localStorage read errors (e.g., corrupted data) by falling back to an empty list and showing a message with an option to reset or import.

---

## Non-Functional Requirements

- Performance: App should load and render the list quickly for up to 1,000 books (reasonable for localStorage). Use efficient DOM updates.
- Security: No sensitive data stored. Sanitize any HTML in notes if rendering as HTML (recommend plain text with line breaks).
- Compatibility: Works on modern browsers (Chrome, Firefox, Safari, Edge) mobile and desktop.
- Maintainability: Simple, well-documented JavaScript with modular functions.

---

## Acceptance Tests / Test Cases

1. Add Book — required fields missing
   - Steps: Open add form, leave Title empty, submit.
   - Expected: Validation error shown and book not saved.

2. Add Book — success
   - Steps: Fill required fields and submit.
   - Expected: Book appears in list and localStorage contains the entry.

3. Edit Book
   - Steps: Edit existing book title and save.
   - Expected: Title updates in list and localStorage entry updated.

4. Delete Book
   - Steps: Delete a book and confirm.
   - Expected: Item removed from list and localStorage.

5. Search and Filter
   - Steps: Add multiple books with different titles/authors/genres, run search/filter.
   - Expected: Results match query and filters.

6. Page Reload Persistence
   - Steps: Add books, reload page.
   - Expected: Books persist and show after reload.

7. Malformed localStorage
   - Steps: Simulate corrupt data in localStorage (non-JSON).
   - Expected: App warns and offers to reset storage.

---

## Metrics for Success

- Users can add, edit, view, and delete books without errors.
- Data persists across sessions (localStorage).
- App UI functions correctly on desktop and mobile screens.

---

## Implementation Notes / Tech Stack

- Plain HTML, CSS, and vanilla JavaScript (no build step required).
- Optional: small utility library for UUID generation (or generate simple unique ids with timestamp + random suffix).
- Use localStorage for persistence under key: "bookTracker.books".

---

## Deliverables

- index.html: main UI
- styles.css: responsive styles
- app.js: JavaScript handling data and UI interactions
- README.md: brief setup and usage instructions
- (Optional) images/placeholder.png

---

## Timeline / Milestones (example for small project)

- Day 1: Design UI and data model, create basic HTML skeleton.
- Day 2: Implement add/view/list functionality with localStorage.
- Day 3: Implement edit/delete and details view.
- Day 4: Add search/filter, responsive styles, and accessibility improvements.
- Day 5: Testing, bug fixes, README and final polish.

---

## Constraints & Assumptions

- Single-user, client-side only application.
- localStorage size limits apply (typically several MB) — acceptable for text metadata and image URLs.
- No server-side components in the initial release.

---

## Future Enhancements (optional)

- User authentication and cloud sync.
- Import/export (JSON/CSV) and shareable URLs.
- Tagging, sorting, and custom lists (e.g., "To Read", "Finished").
- Ratings aggregation and visual charts for reading stats.

---

## Appendix: Sample LocalStorage Utilities (conceptual)

- loadBooks(): reads key and returns parsed array or [] on error
- saveBooks(books): stringifies and writes to key
- addBook(book): push to array, save
- updateBook(bookId, changes): find and update, save
- deleteBook(bookId): remove, save


---

# Original Functional Requirements Summary

The following table outlines the detailed functional requirements of the Book Tracker Web App.

| Requirement ID | Description | User Story | Expected Behavior/Outcome |
|----------------|-------------|------------|----------------------------|
| **FR001** | Create a New Book Entry | As a user, I want to add a new book entry to my reading list so I can keep track of books I’ve read or want to read. | The system should provide a form to input the book title, author, genre, date, rating, notes, and cover image (image URL). Upon submission, the entry is saved to the user's list. |
| **FR002** | View Book List | As a user, I want to view all the book entries I’ve saved so I can browse my reading list. | The system should display a list of all saved book entries with their details and cover images. |
| **FR003** | Edit a Book Entry | As a user, I want to edit a book entry if I made a mistake or want to update the information. | The system should allow users to modify any field of an existing book entry and save the changes. |
| **FR004** | Delete a Book Entry | As a user, I want to delete a book entry if I no longer want it in my reading list. | The system should provide a delete option for each entry, removing it from the list upon confirmation. |
| **FR005** | View Book Details | As a user, I want to click on a book entry to view its full details. | The system should show a detailed view of the selected book entry, including all metadata and the cover image. |
| **FR006** | Search and Filter Books | As a user, I want to search or filter my book list by title, author, or genre so I can find entries quickly. | The system should provide search and filter functionality based on book metadata. |
| **FR007** | Responsive Design | As a user, I want the app to work well on mobile and desktop devices. | The UI should adapt to different screen sizes and remain fully functional across devices. |
| **FR008** | Persistent Storage | As a user, I want my book list to be saved and accessible later. | The system should store data persistently using localStorage and retrieve it on revisit. |
| **FR009** | User Authentication (Optional) | As a user, I want to log in to manage my personal book list securely. | The system should support user accounts and restrict access to each user's book list. |
| **FR010** | Share Book List (Optional) | As a user, I want to share my reading list with others. | The system should generate a shareable link or export option for the book list. |