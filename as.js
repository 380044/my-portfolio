
// 1. Dark Mode Toggle
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeBtn.textContent = "☀";
    } else {
        themeBtn.textContent = "☾";
    }
});


// 2. Current Year Automatically
document.getElementById("year").textContent =
    new Date().getFullYear();


// 3. Contact Form
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    // Get input values
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    const formNote = document.getElementById("formNote");

    // Check empty fields
    if (name === "" || email === "" || message === "") {
        formNote.textContent = "Please fill all fields!";
        return;
    }

    // Show success message
    formNote.textContent =
        `Thank you ${name}! Your message has been received in this demo.`;

    // Clear form
    contactForm.reset();
});
