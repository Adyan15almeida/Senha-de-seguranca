const passwordEl = document.getElementById("password");
const copyBtn = document.getElementById("copyBtn");
const generateBtn = document.getElementById("generateBtn");
const lengthEl = document.getElementById("length");
const lengthValue = document.getElementById("lengthValue");
const lowerEl = document.getElementById("lower");
const upperEl = document.getElementById("upper");
const numbersEl = document.getElementById("numbers");
const symbolsEl = document.getElementById("symbols");
const strengthBar = document.getElementById("strengthBar");
const strengthText = document.getElementById("strengthText");

const lowerChars = "abcdefghijklmnopqrstuvwxyz";
const upperChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const numberChars = "0123456789";
const symbolChars = "!@#$%^&*()_+-=[]{}|;:,.<>?";

// Update character length display dynamically
lengthEl.addEventListener("input", () => {
  lengthValue.textContent = lengthEl.value;
});

// Event Listeners
generateBtn.addEventListener("click", generatePassword);

copyBtn.addEventListener("click", () => {
  if (!passwordEl.value) return;

  navigator.clipboard.writeText(passwordEl.value).then(() => {
    const originalText = copyBtn.textContent;
    copyBtn.textContent = "Copied!";
    setTimeout(() => {
      copyBtn.textContent = originalText;
    }, 1500);
  });
});

// Main Generate Function
function generatePassword() {
  let validChars = "";
  let generatedPassword = "";

  if (lowerEl.checked) validChars += lowerChars;
  if (upperEl.checked) validChars += upperChars;
  if (numbersEl.checked) validChars += numberChars;
  if (symbolsEl.checked) validChars += symbolChars;

  // Refuse generation if no character sets are selected
  if (validChars === "") {
    passwordEl.value = "";
    updateStrength(0);
    alert("Please select at least one character type!");
    return;
  }

  const length = parseInt(lengthEl.value, 10);

  // Generate random characters using Cryptographically Secure Random Number Generator (CSPRNG)
  const randomValues = new Uint32Array(length);
  window.crypto.getRandomValues(randomValues);

  for (let i = 0; i < length; i++) {
    generatedPassword += validChars[randomValues[i] % validChars.length];
  }

  passwordEl.value = generatedPassword;
  calculateStrength(generatedPassword);
}

// Password Strength Evaluator
function calculateStrength(password) {
  let score = 0;

  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++;
  if (/\d/.test(password)) score++;
  if (/[^a-zA-Z0-9]/.test(password)) score++;

  updateStrength(score);
}

// UI Strength Indicator Updates
function updateStrength(score) {
  let width = "0%";
  let color = "#e0e0e0";
  let text = "Weak";

  if (score === 0) {
    text = "";
  } else if (score <= 2) {
    width = "25%";
    color = "#ff4d4d";
    text = "Weak";
  } else if (score <= 4) {
    width = "65%";
    color = "#ffa500";
    text = "Medium";
  } else {
    width = "100%";
    color = "#2ecc71";
    text = "Strong";
  }

  if (strengthBar) {
    strengthBar.style.width = width;
    strengthBar.style.backgroundColor = color;
  }

  if (strengthText) {
    strengthText.textContent = text;
  }
}