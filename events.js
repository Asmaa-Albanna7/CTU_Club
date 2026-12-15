// CTU University Club - Member 2 JavaScript
// Demo event data. Replace with approved real university event details before publishing.
const events = [
  {
    id: "1",
    name: "Web Development Workshop",
    date: "20 December 2026",
    time: "11:00 AM - 1:00 PM",
    location: "Computer Lab",
    category: "Workshop",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=80",
    description: "An introductory practical workshop where students learn the basics of building websites using HTML, CSS, and JavaScript.",
    requirements: "Open to university students. Bring a laptop if available."
  },
  {
    id: "2",
    name: "Arduino & IoT Workshop",
    date: "25 December 2026",
    time: "12:00 PM - 2:00 PM",
    location: "Technology Lab",
    category: "Workshop",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=80",
    description: "A hands-on introduction to Arduino boards, electronic components, and simple Internet of Things projects.",
    requirements: "No previous experience is required. Places are limited."
  },
  {
    id: "3",
    name: "Programming Competition",
    date: "30 December 2026",
    time: "10:00 AM - 1:00 PM",
    location: "Main Hall",
    category: "Competition",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1000&q=80",
    description: "A friendly programming challenge that encourages problem-solving, teamwork, and creative thinking.",
    requirements: "Students may participate individually or in teams of up to three."
  }
];

// Shared mobile navigation behavior
document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (menuButton && navLinks) {
    menuButton.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
    });
  }

  const page = document.body.dataset.page;

  if (page === "events") renderEvents();
  if (page === "details") renderEventDetails();
  if (page === "registration") setupRegistration();
});

function renderEvents() {
  const container = document.getElementById("eventsContainer");
  if (!container) return;

  container.innerHTML = events.map(event => `
    <article class="event-card">
      <img src="${event.image}" alt="${event.name}" loading="lazy">
      <div class="event-info">
        <p class="eyebrow">${event.category}</p>
        <h3>${event.name}</h3>
        <div class="event-meta">
          <span>📅 ${event.date}</span>
          <span>🕒 ${event.time}</span>
          <span>📍 ${event.location}</span>
        </div>
        <p class="event-description">${event.description}</p>
        <a class="button button-primary" href="event-details.html?id=${encodeURIComponent(event.id)}">View Details</a>
      </div>
    </article>
  `).join("");
}

function renderEventDetails() {
  const container = document.getElementById("eventDetails");
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const eventId = params.get("id");
  const event = events.find(item => item.id === eventId);

  if (!event) {
    container.innerHTML = `
      <div>
        <h1>Event not found</h1>
        <p class="muted">The event link may be incorrect. Please return to the events page.</p>
        <a class="button button-secondary" href="events.html">Browse Events</a>
      </div>`;
    return;
  }

  container.innerHTML = `
    <img class="details-image" src="${event.image}" alt="${event.name}">
    <div class="details-content">
      <p class="eyebrow">${event.category}</p>
      <h1>${event.name}</h1>
      <p>${event.description}</p>
      <ul class="details-list">
        <li><strong>Date:</strong> ${event.date}</li>
        <li><strong>Time:</strong> ${event.time}</li>
        <li><strong>Location:</strong> ${event.location}</li>
      </ul>
      <h3>Participation Requirements</h3>
      <p>${event.requirements}</p>
      <a class="button button-primary" href="event-registration.html?id=${encodeURIComponent(event.id)}">Register Now</a>
    </div>`;
}

function setupRegistration() {
  const form = document.getElementById("registrationForm");
  const select = document.getElementById("eventSelect");
  const selectedEventLabel = document.getElementById("selectedEvent");
  const message = document.getElementById("formMessage");
  if (!form || !select) return;

  events.forEach(event => {
    const option = document.createElement("option");
    option.value = event.id;
    option.textContent = event.name;
    select.appendChild(option);
  });

  const params = new URLSearchParams(window.location.search);
  const requestedId = params.get("id");
  if (events.some(event => event.id === requestedId)) {
    select.value = requestedId;
  }

  function updateSelectedEvent() {
    const selected = events.find(event => event.id === select.value);
    selectedEventLabel.textContent = selected
      ? `Selected event: ${selected.name}`
      : "Selected event: Please choose an event.";
  }
  select.addEventListener("change", updateSelectedEvent);
  updateSelectedEvent();

  form.addEventListener("submit", event => {
    event.preventDefault();
    clearErrors();
    message.textContent = "";
    message.className = "form-message";

    const name = document.getElementById("studentName").value.trim();
    const studentId = document.getElementById("studentId").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const eventId = select.value;

    let valid = true;

    if (name.length < 3) {
      showError("studentName", "nameError", "Please enter your full name (at least 3 characters).");
      valid = false;
    }
    if (!studentId) {
      showError("studentId", "idError", "Academic ID is required.");
      valid = false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showError("email", "emailError", "Please enter a valid email address.");
      valid = false;
    }
    if (!/^[0-9+\s()-]{8,15}$/.test(phone)) {
      showError("phone", "phoneError", "Please enter a valid phone number.");
      valid = false;
    }
    if (!events.some(item => item.id === eventId)) {
      showError("eventSelect", "eventError", "Please select an event.");
      valid = false;
    }

    if (!valid) {
      message.textContent = "Please correct the highlighted fields.";
      message.classList.add("error");
      return;
    }

    const selected = events.find(item => item.id === eventId);
    const registration = {
      name,
      studentId,
      email,
      phone,
      eventId,
      eventName: selected.name,
      submittedAt: new Date().toISOString()
    };

    // Demo only: save this registration in the current browser.
    const saved = JSON.parse(localStorage.getItem("ctuRegistrations") || "[]");
    saved.push(registration);
    localStorage.setItem("ctuRegistrations", JSON.stringify(saved));

    message.textContent = `Thank you, ${name}! Your registration for "${selected.name}" has been submitted successfully.`;
    message.classList.add("success");
    form.reset();
    updateSelectedEvent();
  });
}

function showError(inputId, errorId, text) {
  const input = document.getElementById(inputId);
  const error = document.getElementById(errorId);
  if (input) input.classList.add("invalid");
  if (error) error.textContent = text;
}

function clearErrors() {
  document.querySelectorAll(".error-message").forEach(item => item.textContent = "");
  document.querySelectorAll(".invalid").forEach(item => item.classList.remove("invalid"));
}
