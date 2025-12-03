const API_URL = "http://localhost:5000/users";
const form = document.getElementById("signupForm");
const submitBtn = form.querySelector(".btn");

function showMessage(message, type = "info") {
  const existing = document.querySelector(".message");
  if (existing) existing.remove();

  const div = document.createElement("div");
  div.className = "message " + type;
  div.textContent = message;

  div.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    padding: 12px 20px;
    border-radius: 5px;
    color: white;
    font-weight: bold;
    z-index: 1000;
    background-color: ${type === "error" ? "#dc3545" : "#28a745"};
  `;
  document.body.appendChild(div);
  setTimeout(() => div.remove(), 4000);
}

function validateForm(name, email, matric, password) {
  if (name.trim().length < 3) {
    showMessage("Name must be at least 3 characters", "error");
    return false;
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    showMessage("Enter a valid email", "error");
    return false;
  }
  if (password.length < 6) {
    showMessage("Password must be at least 6 characters", "error");
    return false;
  }
  if (!/\d/.test(password)) {
    showMessage("Password must contain at least one number", "error");
    return false;
  }
  if (!matric.trim()) {
    showMessage("Matric number is required", "error");
    return false;
  }
  return true;
}

async function getUsers() {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error("Failed to fetch users");
  return res.json();
}

async function createUser(userData) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userData),
  });
  if (!res.ok) throw new Error("Failed to create user");
  return res.json();
}

form.addEventListener("submit", async function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const matric = document.getElementById("matric").value;
  const password = document.getElementById("password").value;

  if (!validateForm(name, email, matric, password)) return;

  submitBtn.disabled = true;
  submitBtn.textContent = "Processing...";

  try {
    const users = await getUsers();
    if (users.some((u) => u.email === email)) {
      showMessage("User already exists. Please login.", "error");
      submitBtn.disabled = false;
      submitBtn.textContent = "Sign Up";
      return;
    }

    await createUser({ name, email, matric, password });
    showMessage(
      "Account created successfully! Redirecting to login...",
      "success"
    );
    form.reset();

    // Redirect directly
    setTimeout(() => {
      window.location.href = "../Login/login.html";
    }, 1500);
  } catch (err) {
    console.error(err);
    showMessage("Error creating account", "error");
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "Sign Up";
  }
});
