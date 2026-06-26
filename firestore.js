// ============================================
// Maharajganj Poetry Club
// Firestore Manager v1.0
// ============================================

import { db } from "./firebase.js";

import {

collection,
doc,
addDoc,
setDoc,
getDoc,
getDocs,
updateDoc,
deleteDoc,
query,
where,
orderBy,
limit,
onSnapshot

} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";


// ============================================
// COLLECTIONS
// ============================================

const PARTICIPANTS = collection(db,"participants");
const JUDGES = collection(db,"judges");
const SCORES = collection(db,"scores");
const EVENTS = collection(db,"events");
const ANNOUNCEMENTS = collection(db,"announcements");


// ============================================
// PARTICIPANTS
// ============================================

export async function createParticipant(data){

    return await addDoc(PARTICIPANTS,data);

}

export async function updateParticipant(id,data){

    return await updateDoc(

        doc(db,"participants",id),

        data

    );

}

export async function deleteParticipant(id){

    return await deleteDoc(

        doc(db,"participants",id)

    );

}

export async function getParticipant(id){

    const snap=

    await getDoc(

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

export async function getAllParticipants(){

    const list=[];

    const snapshot=

    await getDocs(PARTICIPANTS);

    snapshot.forEach(doc=>{

        list.push({

            id:doc.id,

            ...doc.data()

        });

    });

    return list;

}


// ============================================
// SEARCH
// ============================================

export async function searchByName(name){

    const q=query(

        PARTICIPANTS,

        where("name","==",name)

    );

    const data=[];

    const snapshot=

    await getDocs(q);

    snapshot.forEach(doc=>{

        data.push({

            id:doc.id,

            ...doc.data()

        });

    });

    return data;

}


// ============================================
// LIVE LISTENER
// ============================================

export function liveParticipants(callback){

    return onSnapshot(

        PARTICIPANTS,

        (snapshot)=>{

            const list=[];

            snapshot.forEach(doc=>{

                list.push({

                    id:doc.id,

                    ...doc.data()

                });

            });

            callback(list);

        }

    );

}


// ============================================
// SCORE
// ============================================

export async function saveScore(

participantId,

judgeId,

score

){

    return await addDoc(

        SCORES,

        {

            participantId,

            judgeId,

            score,

            createdAt:new Date()

        }

    );

}


// ============================================
// ANNOUNCEMENTS
// ============================================

export async function publishAnnouncement(text){

    return await addDoc(

        ANNOUNCEMENTS,

        {

            text,

            createdAt:new Date()

        }

    );

}


// ============================================
// EVENT SETTINGS
// ============================================

export async function saveEventSettings(data){

    return await setDoc(

        doc(db,"events","main"),

        data

    );

}


// ============================================
// LEADERBOARD
// ============================================

export async function getLeaderboard(){

    const q=query(

        SCORES,

        orderBy("score","desc"),

        limit(10)

    );

    const list=[];

    const snapshot=

    await getDocs(q);

    snapshot.forEach(doc=>{

        list.push({

            id:doc.id,

            ...doc.data()

        });

    });

    return list;

}

console.log("✅ Firestore Connected Successfully");