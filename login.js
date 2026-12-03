
const loginButton = document.getElementById("log_in");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");

loginButton.addEventListener("click", () => {
    const username = usernameInput.value.trim();
    const password = passwordInput.value;

    let error = document.getElementById("error-message");

    if (!error) {
        error = document.createElement("p");
        error.id = "error-message";
        document.getElementById("login-box").appendChild(error);
    }

    if (!username || !password) {
        error.textContent = "Please enter both fields.";
        return;
    }

    if (username === "admin" && password === "admin") {
        window.location.href = "dashboard.html";
    } else {
        error.textContent = "Incorrect username or password.";
    }
});


[usernameInput, passwordInput].forEach(input => {
    input.addEventListener("keydown", event => {
        if (event.key === "Enter") {
            loginButton.click();
        }
    });
});
