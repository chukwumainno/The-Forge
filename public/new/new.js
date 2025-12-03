// Example notifications
const notifications = [
  {
    title: "🔥 New Features Added!",
    text: "The Forge has been updated with new UI improvements and better mobile performance.",
    time: "Just now",
  },
  {
    title: "⚙️ System Maintenance",
    text: "Scheduled maintenance will occur this weekend. Expect brief downtime.",
    time: "1 hour ago",
  },
  {
    title: "📢 Announcement",
    text: "A new student tools update is coming soon.",
    time: "2 days ago",
  },
];

const container = document.getElementById("newsContainer");

// Insert notifications into the page
notifications.forEach((note, index) => {
  const item = document.createElement("div");
  item.classList.add("news-item");

  item.innerHTML = `
        <div class="news-title">${note.title}</div>
        <div class="news-time">${note.time}</div>
        <div class="news-text">${note.text}</div>

        <div class="btn-row">
          <button class="read-btn">Mark as Read</button>
          <button class="delete-btn">Delete</button>
        </div>
      `;

  container.appendChild(item);

  // animate appearance
  setTimeout(() => {
    item.classList.add("show");
  }, 100 * index);

  // Mark as read
  item.querySelector(".read-btn").addEventListener("click", () => {
    item.style.borderLeft = "5px solid #28a745";
    item.style.opacity = "0.6";
  });

  // Delete
  item.querySelector(".delete-btn").addEventListener("click", () => {
    item.style.transition = "0.4s";
    item.style.opacity = "0";
    item.style.transform = "translateX(-30px)";

    setTimeout(() => item.remove(), 400);
  });
});
