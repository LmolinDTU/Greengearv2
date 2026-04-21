// Logger ind
function loginUser(event) {
  event.preventDefault();

  let username = document.getElementById("loginUsername").value;
  let password = document.getElementById("loginPassword").value;
  let savedUsername = localStorage.getItem("savedUsername");
  let savedPassword = localStorage.getItem("savedPassword");
  let message = document.getElementById("loginMessage");

  if (username === "" || password === "") {
    message.textContent = "Du skal udfylde begge felter.";
    message.style.color = "red";
    return;
  }

  if (username === savedUsername && password === savedPassword) {
    localStorage.setItem("loggedInUser", username);
    message.textContent = "Login lykkedes. Velkommen " + username + "!";
    message.style.color = "green";
  } else {
    message.textContent = "Forkert brugernavn eller kodeord.";
    message.style.color = "red";
  }
}

// Logger ud
function logoutUser() {
  localStorage.removeItem("loggedInUser");

  let currentUserMessage = document.getElementById("currentUserMessage");
  if (currentUserMessage) {
    currentUserMessage.textContent = "Du er nu logget ud.";
  }
}

// Viser login-status på siden
function showLoginStatus() {
  let currentUser = getCurrentUser();
  let currentUserMessage = document.getElementById("currentUserMessage");

  if (!currentUserMessage) return;

  if (currentUser) {
    currentUserMessage.textContent = "Logget ind som: " + currentUser;
  } else {
    currentUserMessage.textContent = "Du er ikke logget ind.";
  }
}
