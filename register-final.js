import { createParticipant } from "./firestore.js";
import { generateRegistrationID } from "./id-generator.js";

const form = document.getElementById("registrationForm");

form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const btn = document.getElementById("submitBtn");
    btn.disabled = true;
    btn.innerText = "Registering...";

    try {

        const participant = {

            registrationId: generateRegistrationID(),

            name: document.getElementById("name").value.trim(),

            mobile: document.getElementById("mobile").value.trim(),

            email: document.getElementById("email").value.trim(),

            category: document.getElementById("category").value,

            title: document.getElementById("title").value.trim(),

            paymentStatus: "Pending",

            approvalStatus: "Pending",

            certificateGenerated: false,

            ticketGenerated: false,

            createdAt: new Date().toISOString()

        };

        await createParticipant(participant);

        alert(
            "Registration Successful!\n\nRegistration ID : "
            + participant.registrationId
        );

        form.reset();

    } catch (err) {

        console.error(err);

        alert("Registration Failed");

    }

    btn.disabled = false;
    btn.innerText = "Register Now";

});