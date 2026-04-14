const formTitle = document.getElementById("form-title");
const toggleBtn = document.getElementById("toggle-btn");
const toggleText = document.getElementById("toggle-text");
const emailField = document.getElementById("email");
const form = document.getElementById("auth-form");

let isLogin = true;

// Toggle between login and signup
toggleBtn.addEventListener("click", () => {
  isLogin = !isLogin;

  if (isLogin) {
    formTitle.textContent = "Login";
    emailField.classList.add("hidden");
    toggleText.innerHTML = `Don't have an account? <span id="toggle-btn">Sign Up</span>`;
  } else {
    formTitle.textContent = "Sign Up";
    emailField.classList.remove("hidden");
    toggleText.innerHTML = `Already have an account? <span id="toggle-btn">Login</span>`;
  }

  // Re-bind toggle button after innerHTML change
  document.getElementById("toggle-btn").addEventListener("click", () => {
    toggleBtn.click();
  });
});

// Handle form submission
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  const email = document.getElementById("email").value;

  if (!isLogin) {
    // Sign up
    localStorage.setItem("user", JSON.stringify({ username, email, password }));
    alert("Account created! You can now log in.");
  } else {
    // Login
    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (
      storedUser &&
      storedUser.username === username &&
      storedUser.password === password
    ) {
      alert("Login successful!");
    } else {
      alert("Invalid credentials!");
    }
  }
});

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  const email = document.getElementById("email").value;

  if (!isLogin) {
    // Sign up
    localStorage.setItem("user", JSON.stringify({ username, email, password }));
    alert("Account created!");

    // Redirect to login or dashboard
    window.location.href = "Note.html";
  } else {
    // Login
    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (
      storedUser &&
      storedUser.username === username &&
      storedUser.password === password
    ) {
      alert("Login successful!");

      // Redirect after login
      window.location.href = "Note.html";
    } else {
      alert("Invalid credentials!");
    }
  }
});