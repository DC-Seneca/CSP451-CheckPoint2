/**
 * Auth branch: validation + UX improvements
 *
 * WHY this exists:
 * - Prevents invalid email/password before sending to backend
 * - Improves user experience with instant feedback
 * - Reduces unnecessary server requests
 * - Matches real-world authentication UX patterns
 */

const form = document.getElementById("loginForm");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const showPassword = document.getElementById("showPassword");
const message = document.getElementById("message");

const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");

const submitBtn = form.querySelector('button[type="submit"]');

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

function validate() {
  let valid = true;

  // Email validation
  if (!isValidEmail(emailInput.value)) {
    emailError.textContent = "Enter a valid email address (example: name@gmail.com)";
    valid = false;
  } else {
    emailError.textContent = "";
  }

  // Password validation
  if (passwordInput.value.length < 8) {
    passwordError.textContent = "Password must be at least 8 characters";
    valid = false;
  } else {
    passwordError.textContent = "";
  }

  submitBtn.disabled = !valid;
  return valid;
}

// Run validation immediately (forces red errors to appear)
validate();

// Validate while typing
emailInput.addEventListener("input", validate);
passwordInput.addEventListener("input", validate);

// Show / hide password
showPassword.addEventListener("change", () => {
  passwordInput.type = showPassword.checked ? "text" : "password";
});

// Submit handler
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  if (!validate()) {
    message.textContent = "Please fix the errors above.";
    return;
  }

  submitBtn.disabled = true;
  const oldText = submitBtn.textContent;
  submitBtn.textContent = "Logging in...";
  message.textContent = "";

  await new Promise((r) => setTimeout(r, 1200));

  submitBtn.textContent = oldText;
  validate();

  message.textContent =
    "Login submitted (stub). Implement authentication in your feature branch.";
});
