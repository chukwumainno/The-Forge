const chatMessages = document.getElementById("chatMessages");
const userInput = document.getElementById("userInput");

function addMessage(text, sender) {
  const msg = document.createElement("div");
  msg.classList.add("message", sender);
  msg.textContent = text;
  chatMessages.appendChild(msg);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Send message to backend
async function sendMessage() {
  const text = userInput.value;
  if (!text.trim()) return;

  addMessage(text, "user");
  userInput.value = "";

  // Show "Thinking..." message
  addMessage("Thinking...", "ai");

  try {
    // Fetch call to your Node.js backend
    const res = await fetch("http://localhost:3000/forge-ai", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: text }),
    });

    const data = await res.json();

    // Remove the "Thinking..." message
    chatMessages.lastChild.remove();

    // Add AI reply
    addMessage(data.reply, "ai");
  } catch (err) {
    chatMessages.lastChild.remove();
    addMessage("⚠️ Error contacting Forge AI", "ai");
    console.error(err);
  }
}

// Press Enter to send
userInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") sendMessage();
});
