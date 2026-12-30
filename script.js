const sections=["home","story","memories","dreams","secrets","birthday"];
const launchDate=new Date("2027-01-11T00:00:00");
const birthdayDate=new Date("2027-01-26T00:00:00");
const progressKey="littleUniverseProgressV1";
let progress=JSON.parse(localStorage.getItem(progressKey)||'{"story":false,"memories":false,"dreams":false,"secrets":false}');
let active="home",quizIndex=0,answered=false,cakePieces=0;
const $=s=>document.querySelector(s);
const $$=s=>[...document.querySelectorAll(s)];
function save(){localStorage.setItem(progressKey,JSON.stringify(progress));}
function canOpen(id){if(id==="home")return true;const i=sections.indexOf(id);return sections.slice(1,i).every(s=>progress[s]);}
function updateNav(){ $$(".nav-item").forEach(b=>{let id=b.dataset.section;b.classList.toggle("current",id===active);b.classList.toggle("locked",!canOpen(id));let lock=b.querySelector("i");if(lock)lock.textContent=canOpen(id)?"✓":"⌑";});}
function showSection(id){if(!canOpen(id)){toast("Open the chapters in order to unlock this one ♡");return;}if(id==="birthday"&&new Date()<birthdayDate){toast("The birthday surprise is waiting for 26 January ✧");return;}active=id;$$(".section").forEach(s=>s.classList.toggle("active",s.id===id));updateNav();window.scrollTo({top:0,behavior:"smooth"});if(id==="birthday")celebrate();}
function toast(t){let el=$("#toast");el.textContent=t;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2400);}
$$("[data-next]").forEach(b=>b.addEventListener("click",()=>showSection(b.dataset.next)));
$$(".nav-item").forEach(b=>b.addEventListener("click",()=>showSection(b.dataset.section)));
$$(".finish-section").forEach(b=>b.addEventListener("click",()=>{progress[b.dataset.complete]=true;save();updateNav();toast("Chapter saved. The next one is waiting ♡");setTimeout(()=>{let next=sections[sections.indexOf(b.dataset.complete)+1];if(next)showSection(next)},850)}));
function timeParts(target){let ms=Math.max(0,target-Date.now()),d=Math.floor(ms/86400000),h=Math.floor(ms%86400000/3600000),m=Math.floor(ms%3600000/60000),s=Math.floor(ms%60000/1000);return [d,h,m,s];}
function drawCountdown(el,target){if(!el)return;let [d,h,m,s]=timeParts(target);el.innerHTML=[[d,"DAYS"],[h,"HOURS"],[m,"MINUTES"],[s,"SECONDS"]].map(x=>`<div><strong>${String(x[0]).padStart(2,"0")}</strong><small>${x[1]}</small></div>`).join("");}
function clock(){drawCountdown($("#lockedCountdown"),birthdayDate);if(new Date()>=birthdayDate){$("#birthdayLock").classList.add("hidden");$("#birthdayContent").classList.remove("hidden");drawCountdown($("#birthdayCountdown"),birthdayDate);} }
setInterval(clock,1000);clock();
const questions=[
 ["Who fell first?",["Me","You","At exactly the same time"],0,"I had a feeling you'd remember that one ♡"],
 ["Who is more stubborn?",["Definitely me","Definitely you","We're both impossible"],2,"Okay… that sounds about right."],
 ["Who is more likely to start laughing at the wrong moment?",["Me","You","Both of us"],2,"Some moments are just too funny."],
 ["Who remembers the tiniest details?",["Me","You","We both do"],1,"The little details matter."],
 ["Who usually wants to fix things after an argument?",["Me","You","Whoever misses the other first"],2,"That last answer feels very us."],
 ["What's our most special early memory?",["Our first outing","A random ordinary day","The first pickleball days"],0,"27 November deserves its own little frame."],
 ["What's the best part of our story?",["The beginning","Finding our way back","Everything still ahead"],2,"And there's so much more to write."]
];
function renderQuestion(){let q=questions[quizIndex];$("#quizQuestion").textContent=q[0];$("#quizCount").textContent=`${String(quizIndex+1).padStart(2,"0")} / 07`;$("#quizProgress").style.width=((quizIndex+1)/7*100)+"%";$("#quizOptions").innerHTML=q[1].map((a,i)=>`<button type="button" data-answer="${i}">${a}</button>`).join("");$("#quizFeedback").textContent="Pick the answer that feels right ♡";$("#nextQuestion").disabled=true;$("#nextQuestion").textContent=quizIndex===6?"Finish the little quiz →":"Next little secret →";answered=false;$$("[data-answer]").forEach(b=>b.addEventListener("click",()=>{if(answered)return;answered=true;$$("[data-answer]").forEach(x=>x.classList.remove("selected"));b.classList.add("selected");$("#quizFeedback").textContent=questions[quizIndex][3];$("#nextQuestion").disabled=false;}));}
$("#nextQuestion").addEventListener("click",()=>{if(!answered)return;if(quizIndex<6){quizIndex++;renderQuestion()}else{progress.secrets=true;save();updateNav();$("#quizFeedback").textContent="You made it through all seven. Here's to many more memories ♡";$("#nextQuestion").disabled=true;toast("Little secrets unlocked ♡");}});
renderQuestion();
function eatCake(){if(new Date()<birthdayDate){toast("Not yet… the cake is for 26 January ♡");return;}if(cakePieces>=3)return;cakePieces++;$("#cake").className="cake eaten-"+cakePieces;$("#cakeProgress").style.width=(cakePieces/3*100)+"%";$("#cakeCount").textContent=`${cakePieces} / 3 pieces enjoyed`;if(cakePieces===3){$("#cakeInstruction").textContent="A wish made, a little sweetness shared. ♡";$("#birthdayLetter").classList.remove("hidden");confetti(220);setTimeout(()=>$("#birthdayLetter").scrollIntoView({behavior:"smooth",block:"center"}),450);}else{$("#cakeInstruction").textContent=["One little piece…","Two little pieces…"][cakePieces-1]+" make a birthday.";confetti(45);}}
$("#cake").addEventListener("click",eatCake);$("#cake").addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();eatCake();}});
const canvas=$("#celebration"),ctx=canvas.getContext("2d");let particles=[],raf=0;
function resize(){canvas.width=innerWidth*devicePixelRatio;canvas.height=innerHeight*devicePixelRatio;ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0)}addEventListener("resize",resize);resize();
function confetti(n=120){for(let i=0;i<n;i++)particles.push({x:Math.random()*innerWidth,y:-20-Math.random()*innerHeight*.5,vx:(Math.random()-.5)*4,vy:2+Math.random()*4,r:2+Math.random()*4,life:130+Math.random()*80,h:Math.random()<.5?338:Math.random()*55+35,rot:Math.random()*6});if(!raf)animate();}
function fireworks(){for(let k=0;k<6;k++){let cx=innerWidth*(.18+Math.random()*.64),cy=innerHeight*(.12+Math.random()*.42);for(let i=0;i<55;i++){let a=Math.PI*2*i/55,sp=1.5+Math.random()*4;particles.push({x:cx,y:cy,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp, r:2+Math.random()*2,life:65+Math.random()*40,h:Math.random()<.5?340:45,rot:0,fire:true});}}if(!raf)animate();}
function animate(){ctx.clearRect(0,0,innerWidth,innerHeight);particles=particles.filter(p=>p.life-->0);for(let p of particles){p.x+=p.vx;p.y+=p.vy;if(p.fire)p.vy+=.025;else{p.vy+=.035;p.rot+=.08;}ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.rot);ctx.fillStyle=`hsla(${p.h},70%,${p.fire?70:65}%,${Math.min(1,p.life/35)})`;ctx.fillRect(-p.r,-p.r,p.r*1.5,p.r*2.5);ctx.restore();}if(particles.length)raf=requestAnimationFrame(animate);else{cancelAnimationFrame(raf);raf=0;ctx.clearRect(0,0,innerWidth,innerHeight);}}
let celebrated=false;function celebrate(){if(!celebrated){celebrated=true;fireworks();setTimeout(()=>confetti(160),700);setTimeout(fireworks,1300);}}
let audioCtx=null,playing=false,musicTimer=null;$("#musicBtn").addEventListener("click",()=>{playing=!playing;$("#musicBtn").querySelector("span").textContent=playing?"sound on":"sound off";if(playing){try{audioCtx=audioCtx||new(window.AudioContext||window.webkitAudioContext)();playChime();}catch(e){toast("Sound isn't available in this browser.");}}else if(musicTimer)clearTimeout(musicTimer);});
function playChime(){if(!playing||!audioCtx)return;let notes=[523.25,659.25,783.99,659.25];notes.forEach((f,i)=>{let o=audioCtx.createOscillator(),g=audioCtx.createGain();o.type="sine";o.frequency.value=f;g.gain.setValueAtTime(.0001,audioCtx.currentTime+i*.22);g.gain.exponentialRampToValueAtTime(.045,audioCtx.currentTime+i*.22+.04);g.gain.exponentialRampToValueAtTime(.0001,audioCtx.currentTime+i*.22+.38);o.connect(g);g.connect(audioCtx.destination);o.start(audioCtx.currentTime+i*.22);o.stop(audioCtx.currentTime+i*.22+.4)});musicTimer=setTimeout(playChime,2200);}
updateNav();
