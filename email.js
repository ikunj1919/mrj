// ===============================
// Maharajganj Poetry Club
// EmailJS Integration
// ===============================

// CDN:
// <script src="https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js"></script>

// Initialize EmailJS
emailjs.init({
    publicKey: "YOUR_PUBLIC_KEY"
});

// Send Registration Email
function sendRegistrationEmail(data){

    const templateParams = {

        participant_name : data.name,

        participant_email : data.email,

        participant_mobile : data.mobile,

        category : data.category,

        registration_id : data.id,

        performance_title : data.title,

        event_name : "Maharajganj Poetry Club Open Mic",

        event_date : "20 December 2026",

        venue : "Maharajganj"

    };

    emailjs.send(

        "YOUR_SERVICE_ID",

        "YOUR_TEMPLATE_ID",

        templateParams

    )

    .then(function(){

        alert("Confirmation Email Sent Successfully");

    })

    .catch(function(error){

        console.log(error);

    });

}


// Send Admin Notification

function notifyAdmin(data){

    emailjs.send(

        "YOUR_SERVICE_ID",

        "ADMIN_TEMPLATE",

        {

            participant_name:data.name,

            participant_email:data.email,

            participant_mobile:data.mobile,

            category:data.category,

            registration_id:data.id

        }

    )

    .then(()=>{

        console.log("Admin Notified");

    });

}


// Registration Success

function completeRegistration(data){

    addParticipant(data);

    sendRegistrationEmail(data);

    notifyAdmin(data);

    window.location="success.html";

}


// Example

/*
completeRegistration({

id:"MPC1001",

name:"Rahul",

mobile:"9876543210",

email:"rahul@gmail.com",

category:"Poetry",

title:"Maa"

});
*/


// Resend Email

function resendEmail(data){

sendRegistrationEmail(data);

}


// Certificate Email

function sendCertificate(data,link){

emailjs.send(

"YOUR_SERVICE_ID",

"CERTIFICATE_TEMPLATE",

{

participant_name:data.name,

participant_email:data.email,

certificate_link:link

}

);

}


// Reminder Email

function sendReminder(data){

emailjs.send(

"YOUR_SERVICE_ID",

"REMINDER_TEMPLATE",

{

participant_name:data.name,

participant_email:data.email,

event_date:"20 December 2026",

reporting_time:"01:00 PM"

}

);

}