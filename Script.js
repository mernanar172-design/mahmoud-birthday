
const noBtn=document.getElementById("noBtn");
const message=document.getElementById("gameMessage");
let escapes=0;

function moveNo(){
escapes++;
const x=(Math.random()-.5)*Math.min(260,window.innerWidth*.65);
const y=(Math.random()-.5)*150;
noBtn.style.transform=`translate(${x}px,${y}px) rotate(${Math.random()*18-9}deg)`;
message.textContent=["Nice try 😂","Mahmoud, you KNOW the answer is yes!","The NO button has resigned!","Just press YES, birthday king! 👑"][Math.min(escapes-1,3)];
}

noBtn.addEventListener("mouseenter",moveNo);
noBtn.addEventListener("touchstart",e=>{e.preventDefault();moveNo()},{passive:false});
noBtn.addEventListener("click",moveNo);

document.getElementById("yesBtn").addEventListener("click",()=>{
message.textContent="CORRECT ANSWER! 🎉 SURPRISE!";
document.querySelector(".party-art").scrollIntoView({behavior:"smooth"});
burst(90);
});

function burst(count=55){
const layer=document.querySelector(".confetti");
const colors=["#ff719d","#ffd166","#78e6c1","#8ca8ff","#fff"];
for(let n=0;n<count;n++){
const bit=document.createElement("i");
bit.style.left=Math.random()*100+"vw";
bit.style.background=colors[Math.floor(Math.random()*colors.length)];
bit.style.animationDuration=(2+Math.random()*2)+"s";
layer.appendChild(bit);
setTimeout(()=>bit.remove(),4500);
}
}

document.getElementById("celebrateBtn").addEventListener("click",()=>burst(140));
