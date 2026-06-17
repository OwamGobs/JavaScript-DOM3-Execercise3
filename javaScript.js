// Get elements
const loginForm = document.getElementById("loginForm");
const username = document.getElementById("username");
const password = document.getElementById("password");

const errorModal = document.getElementById("errorModal");
const closeModal = document.getElementById("closeModal");

const sidebar = document.getElementById("sidebar");
const toggleBtn = document.getElementById("toggleBtn");

// Hide modal when page loads
errorModal.style.display = "none";

// LOGIN VALIDATION
loginForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const validUsername = "admin";
    const validPassword = "1234";

    if (
        username.value === validUsername &&
        password.value === validPassword
    ) {
        window.location.href = "index.html";
    } else {
        errorModal.style.display = "flex";
    }
});

// CLOSE MODAL
closeModal.addEventListener("click", function() {
    errorModal.style.display = "none";
});

// SIDEBAR TOGGLE
let isOpen = false;

toggleBtn.addEventListener("click", function() {

    isOpen = !isOpen;

    if (isOpen) {
        sidebar.style.width = "272px";
        toggleBtn.style.transform = "rotate(90deg)";

        sidebar.querySelectorAll("a").forEach(link => {
            link.style.opacity = "1";
        });

    } else {
        sidebar.style.width = "50px";
        toggleBtn.style.transform = "rotate(0deg)";

        sidebar.querySelectorAll("a").forEach(link => {
            link.style.opacity = "0";
        });
    }
});