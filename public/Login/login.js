// API endpoint (port 5000)
const API_URL = "http://localhost:5000/users";

// Select form and button
const loginForm = document.getElementById("loginForm");
const loginBtn = loginForm.querySelector(".btn");

// Show messages
function showMessage(message, type = "info") {
  const existing = document.querySelector(".message");
  if (existing) existing.remove();

  const div = document.createElement("div");
  div.className = "message " + type;
  div.textContent = message;

  div.style.cssText = `
    position: fixed; top: 20px; right: 20px;
    padding: 12px 20px; border-radius: 5px;
    color: white; font-weight: bold; z-index: 1000;
    background-color: ${type === "error" ? "#dc3545" : "#28a745"};
  `;
  document.body.appendChild(div);
  setTimeout(() => div.remove(), 4000);
}

// Fetch users
async function getUsers() {
  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error("Failed to fetch users");
    return res.json();
  } catch (err) {
    showMessage("Error connecting to server", "error");
    console.error(err);
    return [];
  }
}

// Login submit
loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const matric = document.getElementById("matric").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!matric || !password) {
    showMessage("Please enter matric number and password", "error");
    return;
  }

  loginBtn.disabled = true;
  loginBtn.textContent = "Checking...";

  try {
    const users = await getUsers();
    const user = users.find(
      (u) => u.matric === matric && u.password === password
    );

    if (user) {
      showMessage(`Welcome ${user.name}! Redirecting...`, "success");
      // Save user info for dashboard access
      localStorage.setItem("currentUser", JSON.stringify(user));

      // Redirect to dashboard.html
      setTimeout(() => {
        window.location.href = "../Dashboard/dashboard.html";
      }, 1500);
    } else {
      showMessage("Invalid matric number or password", "error");
    }
  } catch (err) {
    console.error(err);
    showMessage("Error logging in", "error");
  } finally {
    loginBtn.disabled = false;
    loginBtn.textContent = "Login";
  }
});
