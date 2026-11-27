const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  primaryNav.classList.toggle("is-open", !isExpanded);
});

primaryNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    primaryNav.classList.remove("is-open");
  }
});

const workshopEvents = [
  {
    name: "From idea to tiny website",
    date: new Date("2026-12-12T10:00:00+05:30"),
  },
  {
    name: "Make your ideas make sense",
    date: new Date("2026-12-19T13:00:00+05:30"),
  },
  {
    name: "AI, without the mystery",
    date: new Date("2027-01-09T11:00:00+05:30"),
  },
];

const countdownEvent = document.querySelector("#countdown-event");
const countdownUnits = {
  days: document.querySelector("#days"),
  hours: document.querySelector("#hours"),
  minutes: document.querySelector("#minutes"),
  seconds: document.querySelector("#seconds"),
};

function updateCountdown() {
  const now = new Date();
  const nextEvent = workshopEvents.find((event) => event.date > now);

  if (!nextEvent) {
    countdownEvent.textContent = "That’s a wrap! Look out for the next series.";
    Object.values(countdownUnits).forEach((unit) => {
      unit.textContent = "00";
    });
    return;
  }

  countdownEvent.textContent = `Next up: ${nextEvent.name}`;
  const remainingSeconds = Math.max(0, Math.floor((nextEvent.date - now) / 1000));
  countdownUnits.days.textContent = String(Math.floor(remainingSeconds / 86400)).padStart(2, "0");
  countdownUnits.hours.textContent = String(Math.floor((remainingSeconds % 86400) / 3600)).padStart(2, "0");
  countdownUnits.minutes.textContent = String(Math.floor((remainingSeconds % 3600) / 60)).padStart(2, "0");
  countdownUnits.seconds.textContent = String(remainingSeconds % 60).padStart(2, "0");
}

updateCountdown();
window.setInterval(updateCountdown, 1000);

const registrationForm = document.querySelector("#registration-form");
const formMessage = document.querySelector("#form-message");
const fields = {
  name: {
    input: document.querySelector("#student-name"),
    error: document.querySelector("#name-error"),
    validate(value) {
      if (value.trim().length < 2) {
        return "Please enter your name (at least 2 characters).";
      }
      return "";
    },
  },
  email: {
    input: document.querySelector("#student-email"),
    error: document.querySelector("#email-error"),
    validate(value) {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) {
        return "Enter a valid email address.";
      }
      return "";
    },
  },
  department: {
    input: document.querySelector("#student-department"),
    error: document.querySelector("#department-error"),
    validate(value) {
      return value ? "" : "Choose your department.";
    },
  },
  workshop: {
    input: document.querySelector("#student-workshop"),
    error: document.querySelector("#workshop-error"),
    validate(value) {
      return value ? "" : "Choose a workshop.";
    },
  },
};

function validateField(field) {
  const message = field.validate(field.input.value);
  field.error.textContent = message;
  field.input.setAttribute("aria-invalid", String(Boolean(message)));
  return !message;
}

Object.values(fields).forEach((field) => {
  field.input.addEventListener("input", () => validateField(field));
  field.input.addEventListener("change", () => validateField(field));
});

document.querySelectorAll("[data-workshop]").forEach((link) => {
  link.addEventListener("click", () => {
    document.querySelector("#student-workshop").value = link.dataset.workshop;
  });
});

registrationForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const isValid = Object.values(fields).map(validateField).every(Boolean);

  if (!isValid) {
    formMessage.textContent = "A couple of details need your attention above.";
    formMessage.classList.add("is-error");
    const firstInvalidField = registrationForm.querySelector('[aria-invalid="true"]');
    firstInvalidField.focus();
    return;
  }

  const studentName = fields.name.input.value.trim().split(/\s+/)[0];
  const selectedWorkshop = fields.workshop.input.value;
  formMessage.textContent = `You’re on the list, ${studentName}! We’ve saved your seat for ${selectedWorkshop}.`;
  formMessage.classList.remove("is-error");
  registrationForm.reset();
  Object.values(fields).forEach((field) => {
    field.input.removeAttribute("aria-invalid");
    field.error.textContent = "";
  });
});
