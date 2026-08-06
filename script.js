// ===============================
// Night Mare Club
// script.js
// ===============================

// تبديل التشكيلات

const formationButtons = document.querySelectorAll(".formation-btn");

const formations = document.querySelectorAll(".formation");

function showFormation(name){

formations.forEach(form=>{

form.classList.remove("active");

});

formationButtons.forEach(btn=>{

btn.classList.remove("active");

});

document
.getElementById("formation"+name)
.classList.add("active");

event.target.classList.add("active");

}

// ===============================
// زر الرجوع للأعلى
// ===============================

const topBtn=document.getElementById("topBtn");

window.addEventListener("scroll",()=>{

if(window.scrollY>350){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

});

topBtn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};

// ===============================
// ظهور العناصر عند النزول
// ===============================

const observer=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";

entry.target.style.transform="translateY(0)";

}

});

},{threshold:0.15});

document.querySelectorAll(".card").forEach(el=>{

el.style.opacity="0";

el.style.transform="translateY(50px)";

el.style.transition=".7s";

observer.observe(el);

});

document.querySelectorAll(".rule-card").forEach(el=>{

el.style.opacity="0";

el.style.transform="translateY(50px)";

el.style.transition=".7s";

observer.observe(el);

});

document.querySelectorAll(".table-container").forEach(el=>{

el.style.opacity="0";

el.style.transform="translateY(50px)";

el.style.transition=".7s";

observer.observe(el);

});

// ===============================
// تأثير اللاعبين
// ===============================

const players=document.querySelectorAll(".player");

players.forEach(player=>{

player.addEventListener("mouseenter",()=>{

player.style.transform="scale(1.15)";

});

player.addEventListener("mouseleave",()=>{

player.style.transform="scale(1)";

});

});

// ===============================
// عداد الأرقام
// ===============================

const numbers=document.querySelectorAll(".card p");

numbers.forEach(number=>{

const value=number.innerText;

if(!isNaN(value)){

let start=0;

const end=parseInt(value);

const timer=setInterval(()=>{

start++;

number.innerText=start;

if(start>=end){

clearInterval(timer);

}

},150);

}

});

// ===============================
// تأثير أزرار القائمة
// ===============================

const navLinks=document.querySelectorAll("nav a");

navLinks.forEach(link=>{

link.addEventListener("click",()=>{

navLinks.forEach(a=>a.classList.remove("selected"));

link.classList.add("selected");

});

});

// ===============================
// رسالة ترحيب
// ===============================

window.addEventListener("load",()=>{

setTimeout(()=>{

console.log("Welcome To Night Mare Club");

},500);

});