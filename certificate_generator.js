// =======================================
// Maharajganj Poetry Club
// certificate-generator.js
// =======================================

// Get Participant From LocalStorage

function getParticipant() {

    const data = localStorage.getItem("currentParticipant");

    if (!data) {

        alert("Participant Data Not Found");

        return null;

    }

    return JSON.parse(data);

}

// Load Certificate

function loadCertificate() {

    const participant = getParticipant();

    if (!participant) return;

    document.getElementById("certificateName").innerHTML =
        participant.name;

    document.getElementById("certificateID").innerHTML =
        participant.id;

    document.getElementById("certificateCategory").innerHTML =
        participant.category;

    document.getElementById("certificateTitle").innerHTML =
        participant.title;

    document.getElementById("certificateDate").innerHTML =
        participant.date || new Date().toLocaleDateString();

}

// Print Certificate

function printCertificate() {

    window.print();

}

// Download PDF

function downloadCertificate() {

    window.print();

}

// Change Name

function changeName() {

    let name = prompt("Enter Participant Name");

    if (name != null && name != "") {

        document.getElementById("certificateName").innerHTML = name;

    }

}

// Generate Certificate Number

function generateCertificateNo() {

    return "CERT-" + Math.floor(

        Math.random() * 900000 + 100000

    );

}

// Show Certificate Number

function showCertificateNo() {

    const el = document.getElementById("certificateNo");

    if (el) {

        el.innerHTML = generateCertificateNo();

    }

}

// QR Data

function generateQRData() {

    const participant = getParticipant();

    if (!participant) return "";

    return JSON.stringify({

        id: participant.id,

        name: participant.name,

        category: participant.category,

        event: "Maharajganj Poetry Club Open Mic"

    });

}

// Create QR

function createQR() {

    if (typeof QRCode === "undefined") return;

    QRCode.toCanvas(

        document.getElementById("certificateQR"),

        generateQRData(),

        {

            width: 120

        }

    );

}

// Auto Load

window.onload = function () {

    loadCertificate();

    showCertificateNo();

    createQR();

};