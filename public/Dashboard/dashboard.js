// ------------------------------
// Configuration
// ------------------------------
const API_URL = "http://localhost:5000/users"; // JSON Server endpoint

// ------------------------------
// DOM Elements
// ------------------------------
const sidebar = document.getElementById("sidebar");
const hambtn = document.getElementById("hambtn");
const welcomeEl = document.getElementById("welcome");
const logoutBtn = document.getElementById("logoutBtn");
const metric1El = document.getElementById("metric1");
const metric2El = document.getElementById("metric2");
const metric3El = document.getElementById("metric3");

// ------------------------------
// Helper Functions
// ------------------------------

// Animate numbers smoothly
function animateNumber(el, to) {
  if (!el) return;
  let start = 0;
  const duration = 900;
  const step = Math.ceil(to / (duration / 16));
  const interval = setInterval(() => {
    start += step;
    if (start >= to) {
      start = to;
      clearInterval(interval);
    }
    el.textContent = start.toLocaleString();
  }, 16);
}

// Fetch total users from db.json
async function fetchUsersCount() {
  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error("Failed to fetch users");
    const users = await res.json();
    animateNumber(metric1El, users.length); // Metric1 = total students
  } catch (err) {
    console.error(err);
    if (metric1El) metric1El.textContent = "N/A";
  }
}

// ------------------------------
// Event Handlers
// ------------------------------

// Sidebar toggle
if (hambtn && sidebar) {
  hambtn.addEventListener("click", () => {
    sidebar.classList.toggle("open");
  });
}

// Logout
if (logoutBtn) {
  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("currentUser");
    window.location.href = "../sign up/login.html";
  });
}

// ------------------------------
// Initialize Dashboard
// ------------------------------
document.addEventListener("DOMContentLoaded", () => {
  // Get current user from localStorage
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  if (currentUser && currentUser.name) {
    if (welcomeEl) {
      welcomeEl.textContent = `WELCOME ${currentUser.name.toUpperCase()}!`;
    }
  } else {
    // Redirect to login if user not logged in
    window.location.href = "../sign up/login.html";
    return;
  }

  // Fetch total users for metric1
  fetchUsersCount();

  // Animate other metrics
  animateNumber(metric2El, 32);
  animateNumber(metric3El, 8);
});
