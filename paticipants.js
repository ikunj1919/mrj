import { getParticipant } from "./firestore.js";

export async function loadParticipant(id){

const p=

await getParticipant(id);

if(!p)return;

document.getElementById("pName").innerHTML=p.name;

document.getElementById("pEmail").innerHTML=p.email;

document.getElementById("pMobile").innerHTML=p.mobile;

document.getElementById("pCategory").innerHTML=p.category;

document.getElementById("pStatus").innerHTML=p.status;

}