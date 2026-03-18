// PETAL EFFECT

function createPetal(){

const petal=document.createElement("div");

petal.innerHTML="🌸";

petal.style.position="fixed";
petal.style.top="-50px";
petal.style.left=Math.random()*100+"vw";
petal.style.fontSize=(30+Math.random()*30)+"px";

petal.style.animation="fall "+(8+Math.random()*6)+"s linear";

document.body.appendChild(petal);

setTimeout(()=>{
petal.remove();
},12000);

}

setInterval(createPetal,600);



// COUNTDOWN

const weddingDate = new Date("April 19, 2026 19:00:00").getTime();

setInterval(function(){

const now = new Date().getTime();

const distance = weddingDate - now;

const days = Math.floor(distance / (1000 * 60 * 60 * 24));
const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
const seconds = Math.floor((distance % (1000 * 60)) / 1000);

document.getElementById("days").innerHTML = days;
document.getElementById("hours").innerHTML = hours;
document.getElementById("minutes").innerHTML = minutes;
document.getElementById("seconds").innerHTML = seconds;

},1000);



// INTRO ANIMATION

gsap.from(".intro-family",{opacity:0,y:40,duration:1.5});
gsap.from(".intro-invite",{opacity:0,y:40,delay:0.5,duration:1.5});
gsap.from(".royal-card",{opacity:0,scale:0.8,delay:1,duration:1.5});



// OPEN CARD

const card=document.getElementById("royalCard");

card.addEventListener("click",()=>{

gsap.to(".card-left",{
rotationY:-120,
duration:1.4,
transformOrigin:"left center"
});

gsap.to(".card-right",{
rotationY:120,
duration:1.4,
transformOrigin:"right center"
});

setTimeout(()=>{

document.getElementById("wowIntro").style.display="none";
const hero=document.querySelector(".hero");

hero.style.display="flex";

gsap.from(hero,{
opacity:0,
y:60,
duration:1.4
});;

},1500);

});

for(let i=0;i<20;i++){

const sparkle=document.createElement("div");

sparkle.innerHTML="✨";

sparkle.style.position="fixed";
sparkle.style.left="50%";
sparkle.style.top="50%";
sparkle.style.fontSize="20px";

sparkle.style.transform=`translate(${Math.random()*200-100}px,${Math.random()*200-100}px)`;

document.body.appendChild(sparkle);

setTimeout(()=>{
sparkle.remove();
},1000);

}