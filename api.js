// =============================================
// Maharajganj Poetry Club
// API Manager v1.0
// =============================================

// Firebase Imports
import {
collection,
addDoc,
getDocs,
updateDoc,
deleteDoc,
doc,
getDoc,
query,
where
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

import { db } from "./firebase.js";


// =============================================
// PARTICIPANTS
// =============================================

export async function addParticipant(data){

    try{

        const ref=await addDoc(
            collection(db,"participants"),
            data
        );

        return ref.id;

    }catch(e){

        console.log(e);

    }

}

export async function getParticipants(){

    let list=[];

    const snapshot=await getDocs(
        collection(db,"participants")
    );

    snapshot.forEach(doc=>{

        list.push({

            id:doc.id,

            ...doc.data()

        });

    });

    return list;

}

export async function getParticipant(id){

    const snap=await getDoc(

        doc(db,"participants",id)

    );

    if(snap.exists()){

        return{

            id:snap.id,

            ...snap.data()

        };

    }

    return null;

}

export async function updateParticipant(id,data){

    await updateDoc(

        doc(db,"participants",id),

        data

    );

}

export async function deleteParticipant(id){

    await deleteDoc(

        doc(db,"participants",id)

    );

}


// =============================================
// APPROVAL
// =============================================

export async function approveParticipant(id){

    await updateParticipant(id,{

        approvalStatus:"Approved"

    });

}

export async function rejectParticipant(id){

    await updateParticipant(id,{

        approvalStatus:"Rejected"

    });

}


// =============================================
// PAYMENT
// =============================================

export async function verifyPayment(id){

    await updateParticipant(id,{

        paymentStatus:"Paid"

    });

}

export async function rejectPayment(id){

    await updateParticipant(id,{

        paymentStatus:"Rejected"

    });

}


// =============================================
// TICKET
// =============================================

export async function issueTicket(id){

    await updateParticipant(id,{

        ticketGenerated:true,

        ticketDate:new Date().toISOString()

    });

}


// =============================================
// CERTIFICATE
// =============================================

export async function issueCertificate(id){

    await updateParticipant(id,{

        certificateGenerated:true

    });

}


// =============================================
// SEARCH
// =============================================

export async function searchParticipant(keyword){

    const q=query(

        collection(db,"participants"),

        where("name","==",keyword)

    );

    const result=[];

    const snapshot=await getDocs(q);

    snapshot.forEach(doc=>{

        result.push({

            id:doc.id,

            ...doc.data()

        });

    });

    return result;

}


// =============================================
// ANALYTICS
// =============================================

export async function analytics(){

    const data=

    await getParticipants();

    return{

        total:data.length,

        approved:data.filter(

        x=>x.approvalStatus==="Approved"

        ).length,

        pending:data.filter(

        x=>x.approvalStatus==="Pending"

        ).length,

        paid:data.filter(

        x=>x.paymentStatus==="Paid"

        ).length

    };

}


// =============================================
// JUDGE SCORE
// =============================================

export async function saveScore(

participantId,

judge,

score

){

    await addDoc(

        collection(db,"scores"),

        {

            participantId,

            judge,

            score,

            created:new Date()

        }

    );

}


// =============================================
// ANNOUNCEMENT
// =============================================

export async function addAnnouncement(message){

    await addDoc(

        collection(db,"announcements"),

        {

            message,

            created:new Date()

        }

    );

}


// =============================================
// GALLERY
// =============================================

export async function addGalleryImage(url){

    await addDoc(

        collection(db,"gallery"),

        {

            image:url,

            created:new Date()

        }

    );

}


// =============================================
// SETTINGS
// =============================================

export async function updateSettings(data){

    await updateDoc(

        doc(db,"settings","main"),

        data

    );

}


// =============================================
// EVENT LOG
// =============================================

export async function log(action,user){

    await addDoc(

        collection(db,"logs"),

        {

            action,

            user,

            time:new Date()

        }

    );

}

console.log("✅ API Loaded Successfully");