// Theme toggle
const themeToggle = document.getElementById("themeToggle");
const themeLabel = document.getElementById("themeLabel");

themeToggle.addEventListener("change", () => {
  if (themeToggle.checked) {
    document.body.style.background = "#1e1e1e";
    document.body.style.color = "#f0f0f0";
    themeLabel.textContent = "Dark Mode";
  } else {
    document.body.style.background = "#f0f0f0";
    document.body.style.color = "#000";
    themeLabel.textContent = "Light Mode";
  }
});

// Notifications toggle
const notifToggle = document.getElementById("notifToggle");
notifToggle.addEventListener("change", () => {
  alert(
    notifToggle.checked ? "Notifications enabled" : "Notifications disabled"
  );
});

// Password change simulation
document.getElementById("changePasswordBtn").addEventListener("click", () => {
  alert("Password changed successfully!");
});

// Logout button
document.getElementById("logoutBtn").addEventListener("click", () => {
  alert("Logged out!");
  // Redirect to login page if needed
  // window.location.href = "login.html";
});
document.getElementById("logoutBtn").addEventListener("click", () => {
  window.location.href = "../Login/login.html";
});
