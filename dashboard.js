import {
    getAllParticipants,
    approveParticipant,
    deleteParticipant
} from "./firestore.js";

const tbody = document.getElementById("participantsTable");

async function loadParticipants() {

    tbody.innerHTML = `
    <tr>
        <td colspan="8" style="text-align:center;">
            Loading...
        </td>
    </tr>`;

    const participants = await getAllParticipants();

    if (participants.length === 0) {

        tbody.innerHTML = `
        <tr>
            <td colspan="8" style="text-align:center;">
                No Registration Found
            </td>
        </tr>`;

        return;
    }

    tbody.innerHTML = "";

    participants.forEach(p => {

        tbody.innerHTML += `

        <tr>

        <td>${p.registrationId || "-"}</td>

        <td>${p.name}</td>

        <td>${p.mobile}</td>

        <td>${p.category}</td>

        <td>${p.paymentStatus}</td>

        <td>${p.approvalStatus}</td>

        <td>

        <button onclick="approve('${p.id}')">

        ✅ Approve

        </button>

        </td>

        <td>

        <button onclick="removeParticipant('${p.id}')">

        🗑 Delete

        </button>

        </td>

        </tr>

        `;

    });

}

window.approve = async function(id){

    if(confirm("Approve this participant?")){

        await approveParticipant(id);

        loadParticipants();

    }

}

window.removeParticipant = async function(id){

    if(confirm("Delete this participant?")){

        await deleteParticipant(id);

        loadParticipants();

    }

}

loadParticipants();

import { markPaymentPaid } from "./payment.js";
import { getParticipant } from "./firestore.js";
import { generateTicket } from "./ticket-generator.js";

window.verifyPayment = async function(id){

    await markPaymentPaid(id);

    loadParticipants();

}

window.createTicket = async function(id){

    const participant = await getParticipant(id);

    const ticket = await generateTicket(participant);

    localStorage.setItem(

        "currentTicket",

        JSON.stringify(ticket)

    );

    window.open(

        "../participant/ticket.html",

        "_blank"

    );

}