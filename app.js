// Key used in localStorage
const NOTE_KEY = "quick-notes-content";
const noteEl = document.getElementById("note");
const statusEl = document.getElementById("status");
// Load saved note on startup
function loadNote() {
  const saved = localStorage.getItem(NOTE_KEY);
  if (saved !== null) {
    noteEl.value = saved;
  }
  statusEl.textContent = "Saved";
}
function saveNote() {
  const value = noteEl.value;
  localStorage.setItem(NOTE_KEY, value);
  statusEl.textContent = "Saved";
}
// Show "Saving..." while typing, then save after a short delay
let saveTimeout = null;
noteEl.addEventListener("input", () => {
  statusEl.textContent = "Saving...";
  if (saveTimeout) {
    clearTimeout(saveTimeout);
  }
  saveTimeout = setTimeout(saveNote, 500);
});

// Initialize
loadNote();

// Register the service worker (PWA magic)
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("service-worker.js")
      .then(reg => {
        console.log("Service worker registered:", reg.scope);
      })
      .catch(err => {
        console.error("Service worker registration failed:", err);
      });
  });
}
