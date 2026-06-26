// =====================================
// Maharajganj Poetry Club
// Global Configuration
// =====================================

const CONFIG = {

    // Club Details
    clubName: "Maharajganj Poetry Club",

    slogan: "Giving Every Talent A Stage",

    // Event Details
    eventName: "Open Mic Show 2026",

    eventDate: "20 December 2026",

    eventTime: "02:00 PM",

    reportingTime: "01:00 PM",

    venue: "Maharajganj, Uttar Pradesh",

    // Registration
    registrationFee: 199,

    currency: "₹",

    maxParticipants: 300,

    // Contact
    whatsapp: "919876543210",

    email: "info@maharajganjpoetryclub.in",

    instagram: "@maharajganjpoetryclub",

    // Payment
    upiId: "maharajganjpoetryclub@upi",

    qrImage: "images/qr.png",

    // Organizer
    organizer: "Maharajganj Poetry Club",

    // Certificate
    certificatePrefix: "MPC-CERT-",

    // Ticket
    ticketPrefix: "MPC-TICKET-",

    // Dashboard
    adminEmail: "admin@mpc.com"

};

// ============================
// Utility Functions
// ============================

function getEventName(){

    return CONFIG.eventName;

}

function getVenue(){

    return CONFIG.venue;

}

function getFee(){

    return CONFIG.registrationFee;

}

function getWhatsApp(){

    return "https://wa.me/" + CONFIG.whatsapp;

}

function getInstagram(){

    return CONFIG.instagram;

}

function getUPI(){

    return CONFIG.upiId;

}

function getCertificateNumber(){

    return CONFIG.certificatePrefix +

    Math.floor(Math.random()*100000);

}

function getTicketNumber(){

    return CONFIG.ticketPrefix +

    Math.floor(Math.random()*100000);

}

function getCurrentYear(){

    return new Date().getFullYear();

}

console.log("Configuration Loaded Successfully");