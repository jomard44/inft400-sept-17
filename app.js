const STORAGE_KEY = "bookTracker.books";

// DOM elements
const bookListEl = document.getElementById("bookList");
const emptyStateEl = document.getElementById("emptyState");
const bookCardTemplate = document.getElementById("bookCardTemplate");
const addBookBtn = document.getElementById("addBookBtn");
const bookModal = document.getElementById("bookModal");
const closeModal = document.getElementById("closeModal");
const bookForm = document.getElementById("bookForm");
const bookIdInput = document.getElementById("bookId");
const modalTitle = document.getElementById("modalTitle");
const cancelBtn = document.getElementById("cancelBtn");
const detailsModal = document.getElementById("detailsModal");
const detailsInner = document.getElementById("detailsInner");
const closeDetails = document.getElementById("closeDetails");
const searchInput = document.getElementById("search");
const genreFilter = document.getElementById("genreFilter");

let books = [];
let filter = { query: "", genre: "" };

// Utilities
function uid() {
  return (
    "b_" +
    Date.now().toString(36) +
    "_" +
    Math.random().toString(36).slice(2, 8)
  );
}

function loadBooks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) throw new Error("Invalid storage format");
    return parsed;
  } catch (e) {
    console.error("Failed to load books from storage:", e);
    if (confirm("Saved data is corrupted. Reset stored books?")) {
      localStorage.removeItem(STORAGE_KEY);
      return [];
    }
    return [];
  }
}

function saveBooks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
}

function openModal(edit = false) {
  bookModal.classList.remove("hidden");
  bookModal.querySelector("input,textarea,select").focus();
  modalTitle.textContent = edit ? "Edit Book" : "Add Book";
}

function closeModalFn() {
  bookModal.classList.add("hidden");
  bookForm.reset();
  bookIdInput.value = "";
}

function openDetails() {
  detailsModal.classList.remove("hidden");
  detailsModal.querySelector(".close").focus();
}

function closeDetailsFn() {
  detailsModal.classList.add("hidden");
  detailsInner.innerHTML = "";
}

function renderBooks() {
  // filter
  const q = filter.query.trim().toLowerCase();
  const genre = filter.genre;
  const visible = books.filter((b) => {
    const matchesQuery =
      !q ||
      (b.title && b.title.toLowerCase().includes(q)) ||
      (b.author && b.author.toLowerCase().includes(q));
    const matchesGenre = !genre || (b.genre && b.genre === genre);
    return matchesQuery && matchesGenre;
  });

  bookListEl.innerHTML = "";

  if (visible.length === 0) {
    emptyStateEl.style.display = "block";
  } else {
    emptyStateEl.style.display = "none";
  }

  visible.forEach((book) => {
    const node = bookCardTemplate.content.cloneNode(true);
    const card = node.querySelector(".book-card");
    const img = node.querySelector(".cover");
    const title = node.querySelector(".title");
    const author = node.querySelector(".author");
    const genreEl = node.querySelector(".genre");
    const viewBtn = node.querySelector(".view");
    const editBtn = node.querySelector(".edit");
    const delBtn = node.querySelector(".delete");

    title.textContent = book.title || "Untitled";
    author.textContent = book.author ? `by ${book.author}` : "";
    genreEl.textContent = book.genre || "";

    if (book.coverUrl) {
      img.src = book.coverUrl;
      img.alt = `${book.title} cover`;
      img.onerror = () => {
        img.src = "";
        img.classList.add("no-cover");
        img.alt = "No cover";
      };
    } else {
      img.src = "";
      img.classList.add("no-cover");
      img.alt = "No cover";
    }

    viewBtn.addEventListener("click", () => showDetails(book.id));
    editBtn.addEventListener("click", () => startEdit(book.id));
    delBtn.addEventListener("click", () => deleteBook(book.id));

    bookListEl.appendChild(node);
  });

  populateGenreFilter();
}

function populateGenreFilter() {
  const genres = Array.from(
    new Set(books.map((b) => (b.genre || "").trim()).filter(Boolean))
  ).sort();
  // remember selected
  const sel = genreFilter.value;
  genreFilter.innerHTML =
    '<option value="">All genres</option>' +
    genres
      .map((g) => `<option value="${escapeHtml(g)}">${escapeHtml(g)}</option>`)
      .join("");
  if (genres.includes(sel)) genreFilter.value = sel;
  else genreFilter.value = filter.genre || "";
}

function escapeHtml(str) {
  return String(str).replace(
    /[&<>"]+/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])
  );
}

function addBookFromForm() {
  const id = bookIdInput.value || uid();
  const data = {
    id,
    title: document.getElementById("title").value.trim(),
    author: document.getElementById("author").value.trim(),
    genre: document.getElementById("genre").value.trim(),
    date: document.getElementById("date").value || "",
    rating: parseInt(document.getElementById("rating").value) || null,
    notes: document.getElementById("notes").value.trim(),
    coverUrl: document.getElementById("coverUrl").value.trim(),
    createdAt: "",
    updatedAt: new Date().toISOString(),
  };

  if (!data.title || !data.author) {
    alert("Title and Author are required.");
    return false;
  }
  if (data.rating !== null && (data.rating < 1 || data.rating > 5)) {
    alert("Rating must be between 1 and 5.");
    return false;
  }

  const existingIndex = books.findIndex((b) => b.id === id);
  if (existingIndex > -1) {
    data.createdAt = books[existingIndex].createdAt || new Date().toISOString();
    books[existingIndex] = { ...books[existingIndex], ...data };
  } else {
    data.createdAt = new Date().toISOString();
    books.push(data);
  }
  saveBooks();
  renderBooks();
  closeModalFn();
  return true;
}

function startEdit(id) {
  const book = books.find((b) => b.id === id);
  if (!book) return;
  bookIdInput.value = book.id;
  document.getElementById("title").value = book.title || "";
  document.getElementById("author").value = book.author || "";
  document.getElementById("genre").value = book.genre || "";
  document.getElementById("date").value = book.date || "";
  document.getElementById("rating").value = book.rating || "";
  document.getElementById("notes").value = book.notes || "";
  document.getElementById("coverUrl").value = book.coverUrl || "";
  openModal(true);
}

function deleteBook(id) {
  const book = books.find((b) => b.id === id);
  if (!book) return;
  if (!confirm(`Delete "${book.title}"? This cannot be undone.`)) return;
  books = books.filter((b) => b.id !== id);
  saveBooks();
  renderBooks();
}

function showDetails(id) {
  const book = books.find((b) => b.id === id);
  if (!book) return;
  detailsInner.innerHTML = "";
  const container = document.createElement("div");
  container.className = "details-row";

  const img = document.createElement("img");
  img.className = "cover-large";
  if (book.coverUrl) {
    img.src = book.coverUrl;
    img.alt = `${book.title} cover`;
    img.onerror = () => {
      img.remove();
    };
  }

  const meta = document.createElement("div");
  meta.className = "details-meta";
  meta.innerHTML = `
    <h3>${escapeHtml(book.title)}</h3>
    <p><strong>Author:</strong> ${escapeHtml(book.author)}</p>
    ${
      book.genre
        ? `<p><strong>Genre:</strong> ${escapeHtml(book.genre)}</p>`
        : ""
    }
    ${book.date ? `<p><strong>Date:</strong> ${escapeHtml(book.date)}</p>` : ""}
    ${
      book.rating
        ? `<p><strong>Rating:</strong> ${escapeHtml(String(book.rating))}/5</p>`
        : ""
    }
    ${
      book.notes
        ? `<h4>Notes</h4><p>${escapeHtml(book.notes).replace(
            /\n/g,
            "<br>"
          )}</p>`
        : ""
    }
    <div style="margin-top:1rem; display:flex; gap:.5rem;">
      <button id="detailsEdit">Edit</button>
      <button id="detailsDelete">Delete</button>
    </div>
  `;

  if (img.src) container.appendChild(img);
  container.appendChild(meta);
  detailsInner.appendChild(container);

  // wire up actions
  document.getElementById("detailsEdit").addEventListener("click", () => {
    closeDetailsFn();
    startEdit(book.id);
  });
  document.getElementById("detailsDelete").addEventListener("click", () => {
    closeDetailsFn();
    deleteBook(book.id);
  });

  openDetails();
}

// Debounce helper
function debounce(fn, wait = 200) {
  let t;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), wait);
  };
}

// Event bindings
addBookBtn.addEventListener("click", () => {
  bookForm.reset();
  bookIdInput.value = "";
  openModal(false);
});

closeModal.addEventListener("click", closeModalFn);
cancelBtn.addEventListener("click", closeModalFn);

bookForm.addEventListener("submit", (e) => {
  e.preventDefault();
  addBookFromForm();
});

closeDetails.addEventListener("click", closeDetailsFn);

searchInput.addEventListener(
  "input",
  debounce((e) => {
    filter.query = e.target.value;
    renderBooks();
  }, 200)
);

genreFilter.addEventListener("change", (e) => {
  filter.genre = e.target.value;
  renderBooks();
});

// Initialize
function init() {
  books = loadBooks();
  renderBooks();
}

init();
