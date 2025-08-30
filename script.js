// script.js
const passwordInput = document.getElementById("password");
const strengthBar = document.querySelector(".strength-bar");
const strengthText = document.getElementById("strength-text");

// Password Strength Checker
passwordInput.addEventListener("input", () => {
  const password = passwordInput.value;
  let strength = 0;

  if (password.length >= 8) strength++;
  if (/[A-Z]/.test(password)) strength++;
  if (/[0-9]/.test(password)) strength++;
  if (/[^A-Za-z0-9]/.test(password)) strength++;

  if (strength === 0) {
    strengthBar.style.width = "0%";
    strengthText.textContent = "Strength: ";
  } else if (strength <= 2) {
    strengthBar.style.width = "40%";
    strengthBar.style.background = "red";
    strengthText.textContent = "Strength: Weak 🔴";
  } else if (strength === 3) {
    strengthBar.style.width = "70%";
    strengthBar.style.background = "orange";
    strengthText.textContent = "Strength: Medium 🟠";
  } else {
    strengthBar.style.width = "100%";
    strengthBar.style.background = "limegreen";
    strengthText.textContent = "Strength: Strong 🟢";
  }
});

// -----------------------------
// Show / Hide Password Toggle
// -----------------------------
const toggleBtn = document.createElement("span");
toggleBtn.textContent = "👁️";
toggleBtn.style.cursor = "pointer";
toggleBtn.style.marginLeft = "8px";
toggleBtn.style.userSelect = "none";
toggleBtn.title = "Show/Hide Password";

// Insert toggle icon after password input
passwordInput.parentNode.insertBefore(toggleBtn, passwordInput.nextSibling);

let showPassword = false;
toggleBtn.addEventListener("click", () => {
  showPassword = !showPassword;
  passwordInput.type = showPassword ? "text" : "password";
  toggleBtn.textContent = showPassword ? "🙈" : "👁️";
});
