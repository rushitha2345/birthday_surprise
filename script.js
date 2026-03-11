let messages = [
"I have something special for you...",
"Please wait a moment...",
"Loading surprise...",
"Are you ready Nikhil?"
];

let line = 0;
let charIndex = 0;

function typeLines(){

if(line < messages.length){

if(charIndex < messages[line].length){

document.getElementById("typing").innerHTML += messages[line].charAt(charIndex);

charIndex++;

setTimeout(typeLines,80);

}else{

document.getElementById("typing").innerHTML += "<br>";

line++;
charIndex = 0;

setTimeout(typeLines,700);

}

}else{

setTimeout(showBirthday,1200);

}

}

function showBirthday(){

document.getElementById("terminal").style.display="none";

document.getElementById("birthday").style.display="block";

document.getElementById("music").play();

showSlides();

}

window.onload = typeLines;

function showMessage(){

document.getElementById("message").style.display="block";

}

let slideIndex = 0;

function showSlides(){

let slides = document.getElementsByClassName("slide");

for(let i=0;i<slides.length;i++){
slides[i].style.display="none";
}

slideIndex++;

if(slideIndex > slides.length){
slideIndex = 1;
}

slides[slideIndex-1].style.display="block";

setTimeout(showSlides,2000);

}