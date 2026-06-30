function registerUser() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!name || !email || !password) {
    alert("Please fill all fields.");
    return;
  }

  const user = {
    name,
    email,
    password
  };

  localStorage.setItem("taskflowUser", JSON.stringify(user));
  alert("Account created successfully!");
  window.location.href = "dashboard.html";
}

function loginUser() {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  const savedUser = JSON.parse(localStorage.getItem("taskflowUser"));

  if (!savedUser) {
    alert("No account found. Please register first.");
    return;
  }

  if (savedUser.email === email && savedUser.password === password) {
    alert("Login successful!");
    window.location.href = "dashboard.html";
  } else {
    alert("Invalid email or password.");
  }
}