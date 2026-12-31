(() => {
"use strict";
const KEY = "crisilu_world_2026_v2";
const defaults = {answers:{},garden:[],award:"",choices:[],song:"",songNote:"",photos:[],finished:false};
let data = load();
function load(){try{return {...defaults,...JSON.parse(localStorage.getItem(KEY)||"{}")}}catch(e){return {...defaults}}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(data));const s=document.querySelector("#saveStatus");if(s)s.innerHTML="● <span>Saved here</span>"}catch(e){toast("Storage is full. Try removing a few large photos.");}}
function toast(msg){const t=document.querySelector("#toast");t.textContent=msg;t.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>t.classList.remove("show"),2400)}
const screens=[...document.querySelectorAll(".screen")];
function go(id){if(!document.getElementById(id))return;screens.forEach(s=>s.classList.toggle("active",s.id===id));history.replaceState(null,"","#"+id);window.scrollTo({top:0,behavior:"smooth"});if(id==="observatory")renderQuestion();if(id==="attic")renderPhotos()}
document.addEventListener("click",e=>{const b=e.target.closest("[data-go]");if(b){e.preventDefault();go(b.dataset.go)}});
document.querySelectorAll(".seat").forEach(s=>s.addEventListener("click",()=>{if(s.dataset.seat==="11"){s.classList.add("found");document.querySelector("#seatHint").textContent="You found it. Table 6. The third seat to the left. September 7, 2026.";toast("A beginning, hidden in plain sight.");setTimeout(()=>go("beginning"),850)}else{document.querySelector("#seatHint").textContent="Not that one. Think: the third seat to the left.";}}));

const questions=[
["HOW IT STARTED","What was your first impression of me?","text"],
["HOW IT STARTED","Did you expect us to become this close?","choice",["Absolutely not 😂","Maybe a little","I had a feeling","Never expected this, but I'm glad it happened"]],
["HOW IT STARTED","What's something about me that surprised you?","text"],
["MEMORY LANE","What's your favourite memory of us?","text"],
["MEMORY LANE","What moment made you laugh the hardest?","text"],
["MEMORY LANE","What's a small thing I did that you still remember?","text"],
["MEMORY LANE","If you could relive one day or moment, which would it be?","text"],
["THROUGH YOUR EYES","Describe me in three words.","text"],
["THROUGH YOUR EYES","What's my best quality?","text"],
["THROUGH YOUR EYES","What's one thing I should improve about myself?","text"],
["THROUGH YOUR EYES","What's something about myself that you think I don't realise?","text"],
["OUR LITTLE CONNECTION","How would you describe our connection?","choice",["Partners in crime","Comfort person","Chaos duo","Unexpectedly important people","Something I can't quite describe"]],
["OUR LITTLE CONNECTION","How comfortable do you feel being yourself around me?","choice",["Very comfortable","Mostly comfortable","Still getting there","It depends on the day"]],
["OUR LITTLE CONNECTION","What would you miss most about having me around?","text"],
["THINGS LEFT UNSAID","Is there something you've wanted to tell me but never did?","text"],
["THINGS LEFT UNSAID","Have I ever unintentionally hurt or disappointed you? (You can skip this.)","text"],
["THINGS LEFT UNSAID","What's one thing you wish I understood better?","text"],
["BEFORE THE YEAR ENDS","If you could leave me with one message before we enter 2027, what would you say?","text"]
];
let qi=0;
function renderQuestion(){const q=questions[qi];document.querySelector("#questionCount").textContent=`QUESTION ${String(qi+1).padStart(2,"0")} OF 18`;document.querySelector("#questionChapter").textContent=q[0];document.querySelector("#questionText").textContent=q[1];document.querySelector("#questionPercent").textContent=`${Math.round(Object.keys(data.answers).length/18*100)}% complete`;document.querySelector("#questionBar").style.width=`${Object.keys(data.answers).length/18*100}%`;let val=data.answers[qi]||"";const wrap=document.querySelector("#questionInput");wrap.innerHTML="";if(q[2]==="choice"){const box=document.createElement("div");box.className="choice-list";q[3].forEach(opt=>{const btn=document.createElement("button");btn.textContent=opt;if(val===opt)btn.classList.add("selected");btn.addEventListener("click",()=>{data.answers[qi]=opt;save();renderQuestion()});box.append(btn)});wrap.append(box)}else{const ta=document.createElement("textarea");ta.placeholder="Write whatever comes to mind...";ta.value=val;ta.addEventListener("input",()=>{data.answers[qi]=ta.value;save();updateDots()});wrap.append(ta)}document.querySelector("#prevQuestion").disabled=qi===0;document.querySelector("#nextQuestion").textContent=qi===17?"Save answer ✓":"Save & next →";updateDots();document.querySelector("#questionFeedback").textContent=""}
function updateDots(){const d=document.querySelector("#questionDots");d.innerHTML="";questions.forEach((q,i)=>{const b=document.createElement("button");b.textContent=i+1;if(data.answers[i])b.classList.add("done");b.title=`Question ${i+1}`;b.addEventListener("click",()=>{qi=i;renderQuestion()});d.append(b)})}
document.querySelector("#prevQuestion").addEventListener("click",()=>{if(qi>0){qi--;renderQuestion()}});
document.querySelector("#nextQuestion").addEventListener("click",()=>{const q=questions[qi];const el=document.querySelector("#questionInput textarea");if(el)data.answers[qi]=el.value.trim();save();if(qi<17){qi++;renderQuestion()}else{document.querySelector("#questionFeedback").textContent="All 18 questions have been visited. You can still change any answer using the numbers below.";toast("Your answers are saved on this device.")} });
document.querySelector("#saveGardenMemory").addEventListener("click",()=>{const v=document.querySelector("#gardenMemory").value.trim();if(!v){toast("Write a little memory first.");return}data.garden.push(v);save();document.querySelector("#gardenMemory").value="";document.querySelector("#gardenFeedback").textContent="Planted. A new little memory is growing here.";renderGarden()});
function renderGarden(){const box=document.querySelector("#plantedMemories");box.innerHTML="";data.garden.forEach(v=>{const p=document.createElement("div");p.className="planted-memory";p.textContent="✦ "+v;box.append(p)})}renderGarden();

document.querySelectorAll("#detectiveChoices button").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll("#detectiveChoices button").forEach(x=>x.classList.remove("selected"));b.classList.add("selected");document.querySelector("#detectiveFeedback").textContent=b.dataset.answer==="correct"?"Correct! December 13 — the legendary mall day.":"Not quite. Try another memory."}));
document.querySelector("#saveAward").addEventListener("click",()=>{const v=document.querySelector("#awardSelect").value;if(!v){toast("Choose an award first.");return}data.award=v;save();document.querySelector("#awardFeedback").textContent=`Officially awarded: ${v}. No returns.`});
let pairSelections={};document.querySelectorAll(".this-pair").forEach((pair,i)=>{[...pair.querySelectorAll("span")].forEach((sp,j)=>sp.addEventListener("click",()=>{pair.querySelectorAll("span").forEach(x=>x.classList.remove("chosen"));sp.classList.add("chosen");pairSelections[i]=sp.textContent}))});
document.querySelector("#saveChoices").addEventListener("click",()=>{data.choices=pairSelections;save();document.querySelector("#choicesFeedback").textContent="Choices saved. Your official chaos profile is on record."});
document.querySelectorAll("#songChoices button").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll("#songChoices button").forEach(x=>x.classList.remove("selected"));b.classList.add("selected");data.song=b.textContent;save()}));
document.querySelector("#saveSong").addEventListener("click",()=>{data.songNote=document.querySelector("#songNote").value;save();document.querySelector("#songFeedback").textContent="Saved. This song now has your answer attached to it."});

const photoInput=document.querySelector("#photoInput");
photoInput.addEventListener("change",async()=>{const files=[...photoInput.files];let added=0;for(const file of files){if(!file.type.startsWith("image/"))continue;if(file.size>1800000){document.querySelector("#photoFeedback").textContent="Some photos were skipped because each must be under about 1.8 MB. Resize them and try again.";continue}const url=await new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=reject;r.readAsDataURL(file)});data.photos.push({url,caption:"A little moment"});added++}save();renderPhotos();if(added)document.querySelector("#photoFeedback").textContent=`Added ${added} photograph(s).`;photoInput.value=""});
function renderPhotos(){const grid=document.querySelector("#photoGrid");grid.innerHTML="";if(!data.photos.length){grid.innerHTML='<div class="photo-empty">Your little gallery is waiting for its photographs.</div>';return}data.photos.forEach((p,i)=>{const card=document.createElement("div");card.className="photo-item";card.style.setProperty("--tilt",`${i%2?1.4:-1.2}deg`);const img=document.createElement("img");img.src=p.url;img.alt=p.caption||"Memory photograph";const input=document.createElement("input");input.value=p.caption;input.setAttribute("aria-label","Photo caption");input.addEventListener("change",()=>{data.photos[i].caption=input.value;save()});const del=document.createElement("button");del.textContent="Remove photo";del.addEventListener("click",()=>{data.photos.splice(i,1);save();renderPhotos()});card.append(img,input,del);grid.append(card)})}
document.querySelector("#openLetter").addEventListener("click",()=>{document.querySelector("#letterContent").classList.remove("hidden");document.querySelector("#openLetter").parentElement.classList.add("hidden");document.querySelector("#letterContent").scrollIntoView({behavior:"smooth",block:"start"})});
document.querySelector("#closeLetter").addEventListener("click",()=>{document.querySelector("#letterContent").classList.add("hidden");document.querySelector(".envelope-wrap").classList.remove("hidden")});
document.querySelector("#finishWorld").addEventListener("click",()=>{data.finished=true;save();document.querySelector("#letterContent").classList.add("hidden");document.querySelector("#completion").classList.remove("hidden");document.querySelector("#completion").scrollIntoView({behavior:"smooth"})});
document.querySelector("#exportData").addEventListener("click",()=>{const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="crisilu-world-answers.json";a.click();URL.revokeObjectURL(a.href);toast("Your answers export has started.")});
document.querySelector("#resetData").addEventListener("click",()=>{if(!confirm("This clears answers, photos and progress saved in this browser on this device. Continue?"))return;localStorage.removeItem(KEY);data={...defaults};qi=0;renderQuestion();renderGarden();renderPhotos();toast("This device has been reset.")});
document.querySelector("#soundToggle").addEventListener("click",()=>toast("The soundtrack opens on YouTube. Tap play there when you're ready."));
document.querySelector("#saveStatus").addEventListener("click",()=>toast("Your answers and photos are saved in this browser on this device."));
const hash=location.hash.slice(1);if(hash&&document.getElementById(hash))go(hash);else go("home");
renderQuestion();renderPhotos();
})();