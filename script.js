const loginButton = document.getElementById('log_in');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');

loginButton.addEventListener('click', function() {
    if (usernameInput.value === 'admin' && passwordInput.value === 'admin') {
        window.location.href = "dashboard.html";
    } else {
        alert('Invalid username or password');
    }
});