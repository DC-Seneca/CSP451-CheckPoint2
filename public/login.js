// public/login.js
// Feature: user-authentication
// Adds client-side validation + better UX feedback (disable button, messages)

(() => {
  const form = document.getElementById("loginForm");
  if (!form) return;

  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");

  // This project already has <p id="message" class="muted"></p>
  const messageBox = document.getElementById("message");

  // You should add this div in login.html:
  // <div id="formError" style="margin-bottom:10px; color:#b00020; font-weight:600;"></div>
  const errorBox = document.getElementById("formError");

  const submitBtn =
    form.querySelector('button[type="submit"]') ||
    form.querySelector('input[type="submit"]');

  function setText(el, text) {
    if (!el) return;
    el.textContent = text;
  }

  function showError(text) {
    setText(errorBox, text);
    // keep muted message separate
    setText(messageBox, "");
  }

  function showMessage(text) {
    setText(messageBox, text);
    setText(errorBox, "");
  }

  function isValidEmail(email) {
    // simple email check (good enough for client-side)
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function setSubmitting(isSubmitting) {
    if (!submitBtn) return;

    submitBtn.disabled = isSubmitting;
    if (submitBtn.tagName.toLowerCase() === "button") {
      submitBtn.textContent = isSubmitting ? "Signing in..." : "Sign in";
    } else {
      submitBtn.value = isSubmitting ? "Signing in..." : "Sign in";
    }
  }

  // Extra UX: clear errors when user types
  emailInput?.addEventListener("input", () => setText(errorBox, ""));
  passwordInput?.addEventListener("input", () => setText(errorBox, ""));

  form.addEventListener("submit", (e) => {
    const email = (emailInput?.value || "").trim();
    const password = (passwordInput?.value || "").trim();

    // Clear previous messages
    setText(errorBox, "");
    setText(messageBox, "");

    // Validation rules
    if (!email || !password) {
      e.preventDefault();
      showError("Email and password are required.");
      return;
    }

    if (!isValidEmail(email)) {
      e.preventDefault();
      showError("Please enter a valid email address.");
      return;
    }

    if (password.length < 6) {
      e.preventDefault();
      showError("Password must be at least 6 characters.");
      return;
    }

    // UX improvements
    setSubmitting(true);
    showMessage("Submitting login...");

    // Safety: prevent double submit even if user spam-clicks
    // (If server responds with an error page, user can refresh and try again.)
  });
})();
