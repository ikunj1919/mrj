import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
    getFirestore,
    collection,
    addDoc,
    getDocs,
    deleteDoc,
    doc,
    updateDoc
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

import {
    getAuth,
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    signOut
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const firebaseConfig = {
    apiKey: "AIzaSyAPMCDsIieIm5jxhmf9BSUSV7jKpHa40Kk",
    authDomain: "mrjpoetryclub-e7576.firebaseapp.com",
    projectId: "mrjpoetryclub-e7576",
    storageBucket: "mrjpoetryclub-e7576.firebasestorage.app",
    messagingSenderId: "214224240083",
    appId: "1:214224240083:web:cc3ab51cae5f78cf8f4326"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

export async function registerParticipant(data) {
    try {
        await addDoc(collection(db, "participants"), data);
        alert("Registration Saved");
    } catch (e) {
        console.log(e);
        throw e;
    }
}

export async function loadParticipants() {
    const querySnapshot = await getDocs(collection(db, "participants"));
    querySnapshot.forEach(doc => {
        console.log(doc.id, doc.data());
    });
}

export async function deleteParticipant(id) {
    await deleteDoc(doc(db, "participants", id));
    alert("Deleted");
}

export async function approveParticipant(id) {
    await updateDoc(doc(db, "participants", id), { status: "Approved" });
    alert("Approved");
}

export async function adminLogin(email, password) {
    try {
        await signInWithEmailAndPassword(auth, email, password);
        window.location = "admin.html";
    } catch (e) {
        alert(e.message);
    }
}

export async function createAdmin(email, password) {
    try {
        await createUserWithEmailAndPassword(auth, email, password);
        alert("Admin Created");
    } catch (e) {
        alert(e.message);
    }
}

export async function logout() {
    await signOut(auth);
    window.location = "login.html";
}