// Main JavaScript file

console.log("Welcome to Raghad Dental Clinic!");

// Raghad Dental Clinic JavaScript

console.log("Welcome to Raghad Dental Clinic!");

// Booking Form
const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {
    bookingForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("patientName").value;
        const service = document.getElementById("service").value;
        const date = document.getElementById("appointmentDate").value;

        const message = document.getElementById("bookingMessage");

        message.textContent =
            "Thank you " + name +
            "! Your " + service +
            " appointment request for " + date +
            " has been prepared successfully.";

        message.style.color = "#23945b";

        bookingForm.reset();
    });
}

// Contact Form
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("contactName").value;
        const message = document.getElementById("contactMessage");

        message.textContent =
            "Thank you " + name + "! Your message has been prepared successfully.";

        message.style.color = "#23945b";

        contactForm.reset();
    });
}
