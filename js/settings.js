const user = JSON.parse(localStorage.getItem("taskflowUser"));

if (user) {
  document.getElementById("profileName").value = user.name;
  document.getElementById("profileEmail").value = user.email;
}

const savedTheme = localStorage.getItem("theme") || "light";
document.getElementById("themeSelect").value = savedTheme;

if (savedTheme === "dark") {
  document.body.classList.add("dark");
}

function saveSettings() {
  const name = document.getElementById("profileName").value.trim();
  const email = document.getElementById("profileEmail").value.trim();
  const theme = document.getElementById("themeSelect").value;

  const updatedUser = {
    ...user,
    name,
    email
  };

  localStorage.setItem("taskflowUser", JSON.stringify(updatedUser));
  localStorage.setItem("theme", theme);

  alert("Settings saved successfully!");
  window.location.reload();
}