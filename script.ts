interface User {
  username: string;
  password: string;
}

// Get Input Values
function getInputs() {
  const username = (document.getElementById("username") as HTMLInputElement).value;
  const password = (document.getElementById("password") as HTMLInputElement).value;

  return { username, password };
}

// Display Message
function showMessage(msg: string, color: string) {
  const message = document.getElementById("message") as HTMLElement;

  message.innerText = msg;
  message.style.color = color;
}

// Create Account
function createAccount(): void {
  const { username, password } = getInputs();

  if (!username || !password) {
    showMessage("Please fill all fields", "red");
    return;
  }

  const user: User = {
    username,
    password
  };

  localStorage.setItem(username, JSON.stringify(user));

  showMessage("Account Created Successfully", "green");
}

// Login
function login(): void {
  const { username, password } = getInputs();

  const storedUser = localStorage.getItem(username);

  if (!storedUser) {
    showMessage("Account does not exist", "red");
    return;
  }

  const user: User = JSON.parse(storedUser);

  if (user.password === password) {
    showMessage("Login Successful", "green");
  } else {
    showMessage("Incorrect Password", "red");
  }
}

// Delete Account
function deleteAccount(): void {
  const { username } = getInputs();

  if (localStorage.getItem(username)) {
    localStorage.removeItem(username);
    showMessage("Account Deleted", "orange");
  } else {
    showMessage("User not found", "red");
  }
}