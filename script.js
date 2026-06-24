 // Show/Hide Password Toggle Logic
const passwordInput = document.getElementById('password');
const togglePasswordButton = document.getElementById('togglePassword');

togglePasswordButton.addEventListener('click', function () {
    // Check current type attribute
    const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
    passwordInput.setAttribute('type', type);
    
    // Toggle button text label
    this.textContent = type === 'password' ? 'Show' : 'Hide';
});

// Form Submission Logic
document.getElementById('loginForm').addEventListener('submit', function(event) {
    event.preventDefault();
    
    const email = document.getElementById('email').value.trim();
    const password = passwordInput.value.trim();
    const errorMessage = document.getElementById('errorMessage');

    if (email === "user@example.com" && password === "password123") {
        errorMessage.style.color = "#4caf50";
        errorMessage.textContent = "Login successful! Redirecting...";
    } else {
        errorMessage.style.color = "#ff5252";
        errorMessage.textContent = "Invalid email or password.";
    }
});