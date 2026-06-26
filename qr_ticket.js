// ===========================================
// Maharajganj Poetry Club
// qr-ticket.js
// Auto QR Ticket Generator
// ===========================================

// HTML में यह CDN जोड़ें
// <script src="https://cdn.jsdelivr.net/npm/qrcode/build/qrcode.min.js"></script>

class TicketGenerator{

constructor(){

this.eventName="Maharajganj Poetry Club Open Mic";

this.eventDate="20 December 2026";

this.venue="Maharajganj, Uttar Pradesh";

}

generateTicket(data){

const ticket={

registrationId:data.id,

name:data.name,

mobile:data.mobile,

category:data.category,

title:data.title,

date:this.eventDate,

venue:this.venue,

status:"Approved"

};

return ticket;

}

generateQR(ticket){

const qrData=JSON.stringify(ticket);

QRCode.toCanvas(

document.getElementById("ticketQR"),

qrData,

{

width:220,

margin:2,

color:{

dark:"#000000",

light:"#ffffff"

}

},

function(error){

if(error){

console.log(error);

}

}

);

}

showTicket(ticket){

document.getElementById("ticketName").innerHTML=ticket.name;

document.getElementById("ticketID").innerHTML=ticket.registrationId;

document.getElementById("ticketCategory").innerHTML=ticket.category;

document.getElementById("ticketTitle").innerHTML=ticket.title;

document.getElementById("ticketDate").innerHTML=ticket.date;

document.getElementById("ticketVenue").innerHTML=ticket.venue;

this.generateQR(ticket);

}

downloadTicket(){

window.print();

}

}

// ==========================

const ticketSystem=new TicketGenerator();


// Example

/*

const participant={

id:"MPC20260001",

name:"Rahul Sharma",

mobile:"9876543210",

category:"Poetry",

title:"Maa"

};

const ticket=ticketSystem.generateTicket(participant);

ticketSystem.showTicket(ticket);

*/


// Verify QR

function verifyTicket(qrData){

try{

const ticket=JSON.parse(qrData);

if(ticket.status==="Approved"){

alert(

"Valid Entry\n\n"+

ticket.name+

"\n"+

ticket.registrationId

);

}else{

alert("Invalid Ticket");

}

}catch{

alert("QR Invalid");

}

}


// Print

function printTicket(){

window.print();

}


// Download JSON

function downloadTicketData(ticket){

const blob=new Blob(

[JSON.stringify(ticket,null,4)],

{

type:"application/json"

}

);

const a=document.createElement("a");

a.href=URL.createObjectURL(blob);

a.download=ticket.registrationId+".json";

a.click();

}