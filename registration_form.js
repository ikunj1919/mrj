// =========================
// Maharajganj Poetry Club
// Main JavaScript
// =========================

// Loading Screen
window.addEventListener("load", () => {

const loader = document.getElementById("loader");

if(loader){

loader.style.opacity="0";

setTimeout(()=>{

loader.style.display="none";

},600);

}

});

// Navbar Scroll Effect

window.addEventListener("scroll",()=>{

const header=document.querySelector("header");

if(window.scrollY>50){

header.classList.add("sticky");

}else{

header.classList.remove("sticky");

}

});

// Back To Top

const topBtn=document.getElementById("topBtn");

window.addEventListener("scroll",()=>{

if(topBtn){

if(window.scrollY>300){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

}

});

if(topBtn){

topBtn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

}

}

// Countdown

const eventDate=new Date("2026-12-20T10:00:00").getTime();

function updateCountdown(){

const now=new Date().getTime();

const distance=eventDate-now;

if(distance<0){

return;

}

const days=Math.floor(distance/(1000*60*60*24));

const hours=Math.floor((distance%(1000*60*60*24))/(1000*60*60));

const minutes=Math.floor((distance%(1000*60*60))/(1000*60));

const seconds=Math.floor((distance%(1000*60))/1000);

if(document.getElementById("days")){

document.getElementById("days").innerHTML=days;

document.getElementById("hours").innerHTML=hours;

document.getElementById("minutes").innerHTML=minutes;

document.getElementById("seconds").innerHTML=seconds;

}

}

setInterval(updateCountdown,1000);

updateCountdown();


// Gallery Hover

const gallery=document.querySelectorAll(".gallery img");

gallery.forEach(img=>{

img.addEventListener("mouseover",()=>{

img.style.transform="scale(1.08)";

});

img.addEventListener("mouseout",()=>{

img.style.transform="scale(1)";

});

});


// Registration Validation

const form=document.querySelector("form");

if(form){

form.addEventListener("submit",(e)=>{

const name=document.querySelector("#name");

const mobile=document.querySelector("#mobile");

if(name && name.value.length<3){

alert("Please Enter Valid Name");

e.preventDefault();

return;

}

if(mobile && mobile.value.length!=10){

alert("Please Enter Valid Mobile Number");

e.preventDefault();

return;

}

});

}


// Dark Mode

const darkBtn=document.getElementById("darkMode");

if(darkBtn){

darkBtn.onclick=()=>{

document.body.classList.toggle("dark");

}

}


// Scroll Animation

const reveals=document.querySelectorAll(".reveal");

window.addEventListener("scroll",()=>{

reveals.forEach(el=>{

const top=el.getBoundingClientRect().top;

const height=window.innerHeight;

if(top<height-100){

el.classList.add("active");

}

});

});


// Typing Effect

const text="Welcome To Maharajganj Poetry Club";

const typing=document.getElementById("typing");

let i=0;

function type(){

if(typing && i<text.length){

typing.innerHTML+=text.charAt(i);

i++;

setTimeout(type,80);

}

}

type();