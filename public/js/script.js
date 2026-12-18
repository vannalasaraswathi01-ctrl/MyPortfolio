

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
        formStatus.textContent = "Please fill all fields.";
        return;
    }

    try {
        formStatus.textContent = "Sending message...";

        const response = await fetch("/api/contact", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: name,
                email: email,
                message: message
            })
        });

        const result = await response.json();

        if (response.ok) {
            formStatus.textContent = result.message;
            contactForm.reset();
        } else {
            formStatus.textContent = result.message || "Unable to send message.";
        }

    } catch (error) {
        formStatus.textContent = "Server connection failed. Please try again.";
        console.error(error);
    }
});
