// ==========================================
// Maharajganj Poetry Club
// Firebase Storage
// ==========================================

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
getStorage,
ref,
uploadBytes,
getDownloadURL
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-storage.js";

const firebaseConfig = {

apiKey:"YOUR_API_KEY",

authDomain:"YOUR_PROJECT.firebaseapp.com",

projectId:"YOUR_PROJECT",

storageBucket:"YOUR_PROJECT.appspot.com",

messagingSenderId:"000000000",

appId:"YOUR_APP_ID"

};

const app = initializeApp(firebaseConfig);

const storage = getStorage(app);


// ==========================
// Upload Profile Photo
// ==========================

export async function uploadProfile(file){

try{

const filename="profile/"+Date.now()+"_"+file.name;

const storageRef=ref(storage,filename);

await uploadBytes(storageRef,file);

const url=await getDownloadURL(storageRef);

return url;

}catch(e){

console.log(e);

return null;

}

}


// ==========================
// Upload Payment Screenshot
// ==========================

export async function uploadPayment(file){

try{

const filename="payment/"+Date.now()+"_"+file.name;

const storageRef=ref(storage,filename);

await uploadBytes(storageRef,file);

const url=await getDownloadURL(storageRef);

return url;

}catch(e){

console.log(e);

return null;

}

}


// ==========================
// Example
// ==========================

/*

const profile=document
.getElementById("profile")
.files[0];

const payment=document
.getElementById("payment")
.files[0];

const profileURL=
await uploadProfile(profile);

const paymentURL=
await uploadPayment(payment);

console.log(profileURL);

console.log(paymentURL);

*/