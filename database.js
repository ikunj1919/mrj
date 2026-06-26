// ===============================
// Maharajganj Poetry Club
// database.js
// ===============================

// Get Participants
function getParticipants() {

    let data = localStorage.getItem("participants");

    if (data == null) {
        return [];
    }

    return JSON.parse(data);

}

// Save Participants

function saveParticipants(list) {

    localStorage.setItem(
        "participants",
        JSON.stringify(list)
    );

}

// Generate Registration ID

function generateID() {

    let id = "MPC" + Date.now();

    return id;

}

// Add Participant

function addParticipant(obj) {

    let participants = getParticipants();

    participants.push(obj);

    saveParticipants(participants);

}

// Register Form

const form = document.getElementById("registrationForm");

if (form) {

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        const participant = {

            id: generateID(),

            name: document.getElementById("name").value,

            mobile: document.getElementById("mobile").value,

            email: document.getElementById("email").value,

            category: document.getElementById("category").value,

            title: document.getElementById("title").value,

            status: "Pending",

            payment: "Pending"

        };

        addParticipant(participant);

        alert("Registration Successful");

        window.location = "success.html";

    });

}

// Load Participants

function loadParticipants() {

    let tbody = document.getElementById("tableBody");

    if (!tbody) return;

    tbody.innerHTML = "";

    let participants = getParticipants();

    participants.forEach((p, index) => {

        tbody.innerHTML += `

<tr>

<td>${index + 1}</td>

<td>${p.id}</td>

<td>${p.name}</td>

<td>${p.mobile}</td>

<td>${p.category}</td>

<td>${p.status}</td>

<td>

<button onclick="approve('${p.id}')">

Approve

</button>

<button onclick="deleteParticipant('${p.id}')">

Delete

</button>

</td>

</tr>

`;

    });

}

// Approve

function approve(id) {

    let participants = getParticipants();

    participants.forEach(function (p) {

        if (p.id == id) {

            p.status = "Approved";

        }

    });

    saveParticipants(participants);

    loadParticipants();

}

// Delete

function deleteParticipant(id) {

    let participants = getParticipants();

    participants = participants.filter(

        p => p.id != id

    );

    saveParticipants(participants);

    loadParticipants();

}

// Search

function searchParticipant() {

    let keyword = document

        .getElementById("search")

        .value

        .toLowerCase();

    let rows = document.querySelectorAll("#tableBody tr");

    rows.forEach(function (row) {

        if (
            row.innerText.toLowerCase().includes(keyword)
        ) {

            row.style.display = "";

        } else {

            row.style.display = "none";

        }

    });

}

// Export CSV

function exportCSV() {

    let participants = getParticipants();

    let csv = "ID,Name,Mobile,Category,Status\n";

    participants.forEach(function (p) {

        csv +=

            `${p.id},${p.name},${p.mobile},${p.category},${p.status}\n`;

    });

    let blob = new Blob([csv], {

        type: "text/csv"

    });

    let a = document.createElement("a");

    a.href = URL.createObjectURL(blob);

    a.download = "participants.csv";

    a.click();

}

// Dashboard

window.onload = function () {

    loadParticipants();

};