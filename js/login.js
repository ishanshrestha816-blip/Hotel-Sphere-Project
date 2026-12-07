function showLogin() {
    document.getElementById("login-form").classList.add("show");
    document.getElementById("signup-form").classList.remove("show");

    document.getElementById("login-tab").classList.add("active");
    document.getElementById("signup-tab").classList.remove("active");

    document.getElementById("message").innerHTML = "";
}

function showSignup() {
    document.getElementById("signup-form").classList.add("show");
    document.getElementById("login-form").classList.remove("show");

    document.getElementById("signup-tab").classList.add("active");
    document.getElementById("login-tab").classList.remove("active");

    document.getElementById("message").innerHTML = "";
}

function loginUser(event) {
    event.preventDefault();

    const email = document.getElementById("login-email").value;
    const password = document.getElementById("login-password").value;

    if (email.trim() === "" || password.trim() === "") {
        alert("Please enter your email and password.");
        return false;
    }

    window.location.href = "home.html";
    return false;
}

function signupUser(event) {
    event.preventDefault();

    const name = document.getElementById("full-name").value;
    const email = document.getElementById("signup-email").value;
    const password = document.getElementById("signup-password").value;
    const confirmPassword = document.getElementById("confirm-password").value;

    if (password !== confirmPassword) {
        alert("Passwords do not match. Please try again.");
        return false;
    }

    alert("Your account has been created successfully!");

    window.location.href = "home.html";
    return false;
}