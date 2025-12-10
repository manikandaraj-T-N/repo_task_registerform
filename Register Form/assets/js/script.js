const form = document.getElementById("registerForm");

form.addEventListener("submit", function (e) {
    e.preventDefault(); // stop form submit

    // get values
    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const password = document.getElementById("password");
    const confirmPassword = document.getElementById("confirmPassword");

    // clear old errors
    clearErrors();

    let isValid = true;

    // Name validation
    if (name.value.trim() === "") {
        showError(name, "Name is required");
        isValid = false;
    }

    // Email validation
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (email.value.trim() === "") {
        showError(email, "Email is required");
        isValid = false;
    } else if (!emailPattern.test(email.value)) {
        showError(email, "Enter a valid email");
        isValid = false;
    }

    // Password validation
    if (password.value.trim() === "") {
        showError(password, "Password is required");
        isValid = false;
    }

    // Confirm password validation
    if (confirmPassword.value.trim() === "") {
        showError(confirmPassword, "Please confirm your password");
        isValid = false;
    } else if (password.value !== confirmPassword.value) {
        showError(confirmPassword, "Passwords do not match");
        isValid = false;
    }

    if (isValid) {
        alert("Registration Successful!");
        form.reset();
    }
});

// Show error message
function showError(input, message) {
    const parent = input.parentElement;
    parent.querySelector(".error-text").textContent = message;
}

// Clear all errors
function clearErrors() {
    document.querySelectorAll(".error-text").forEach(err => err.textContent = "");
}
