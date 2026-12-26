console.log("Email.js file is connected!");

// Initialize EmailJS
emailjs.init({
  publicKey: "0oXVvk0lfoGskWO9s",
});

// Find the contact form
const contactForm = document.getElementById("contact-form");

const statusMessage = document.getElementById("status");

// Listen for form submission
contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  // Collect information
  const parms = {
    name: document.getElementById("n").value,
    email: document.getElementById("e").value,
    message: document.getElementById("m").value,
  };

  statusMessage.textContent = "Sending message...";

  // Send email through EmailJS
  emailjs
    .send("service_kb1y681", "template_mq24p98", parms)

    .then(function (response) {
      console.log("SUCCESS:", response);

      statusMessage.textContent = "Message sent successfully!";

      contactForm.reset();
    })

    .catch(function (error) {
      console.error("EMAIL ERROR:", error);

      statusMessage.textContent = "Failed to send message. Please try again.";
    });
});
