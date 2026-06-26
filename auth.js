// ===========================================
// Maharajganj Poetry Club
// Authentication System v2.0
// ===========================================

import { auth } from "./firebase.js";

import {

createUserWithEmailAndPassword,
signInWithEmailAndPassword,
signOut,
onAuthStateChanged,
sendPasswordResetEmail,
updateProfile

} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";


// ===========================================
// Register
// ===========================================

export async function register(name,email,password){

try{

const user=

await createUserWithEmailAndPassword(

auth,

email,

password

);

await updateProfile(user.user,{

displayName:name

});

alert("Registration Successful");

return user.user;

}catch(e){

alert(e.message);

}

}


// ===========================================
// Login
// ===========================================

export async function login(

email,

password

){

try{

const user=

await signInWithEmailAndPassword(

auth,

email,

password

);

alert("Welcome "+user.user.displayName);

return user.user;

}catch(e){

alert(e.message);

}

}


// ===========================================
// Logout
// ===========================================

export async function logout(){

await signOut(auth);

window.location="login.html";

}


// ===========================================
// Current User
// ===========================================

export function currentUser(callback){

onAuthStateChanged(

auth,

(user)=>{

callback(user);

}

);

}


// ===========================================
// Forgot Password
// ===========================================

export async function forgotPassword(email){

try{

await sendPasswordResetEmail(

auth,

email

);

alert(

"Password Reset Email Sent"

);

}catch(e){

alert(e.message);

}

}


// ===========================================
// Role Manager
// ===========================================

export function checkRole(user){

if(!user){

window.location="login.html";

return;

}

const email=user.email;

if(email==="admin@mpc.com"){

window.location="admin/dashboard.html";

}else{

window.location=

"participant/dashboard.html";

}

}


// ===========================================
// Session Check
// ===========================================

currentUser(function(user){

if(user){

console.log(

"Logged In",

user.email

);

}else{

console.log(

"No Active Session"

);

}

});