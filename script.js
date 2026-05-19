"use strict";
// Get Input Values
function getInputs() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    return { username, password };
}
// Display Message
function showMessage(msg, color) {
    const message = document.getElementById("message");
    message.innerText = msg;
    message.style.color = color;
}
// Create Account
function createAccount() {
    const { username, password } = getInputs();
    if (!username || !password) {
        showMessage("Please fill all fields", "red");
        return;
    }
    const user = {
        username,
        password
    };
    localStorage.setItem(username, JSON.stringify(user));
    showMessage("Account Created Successfully", "green");
}
// Login
function login() {
    const { username, password } = getInputs();
    const storedUser = localStorage.getItem(username);
    if (!storedUser) {
        showMessage("Account does not exist", "red");
        return;
    }
    const user = JSON.parse(storedUser);
    if (user.password === password) {
        showMessage("Login Successful", "green");
    }
    else {
        showMessage("Incorrect Password", "red");
    }
}
// Delete Account
function deleteAccount() {
    const { username } = getInputs();
    if (localStorage.getItem(username)) {
        localStorage.removeItem(username);
        showMessage("Account Deleted", "orange");
    }
    else {
        showMessage("User not found", "red");
    }
}
