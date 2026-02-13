// DARK MODE
function toggleMode(){
document.body.classList.toggle("dark");
}

// TIMER
let timerInterval,totalSeconds=0;

function startTimer(){
clearInterval(timerInterval);
timerInterval=setInterval(()=>{
totalSeconds++;
updateTimer();
},1000);
}

function pauseTimer(){clearInterval(timerInterval);}

function resetTimer(){
clearInterval(timerInterval);
totalSeconds=0;
updateTimer();
}

function updateTimer(){
const m=String(Math.floor(totalSeconds/60)).padStart(2,'0');
const s=String(totalSeconds%60).padStart(2,'0');
document.getElementById("timer").textContent=`${m}:${s}`;
}

// SCOREBOARD
let scoreA=0,scoreB=0;

function addGoal(team){
document.getElementById("goalSound").play();

const eventList=document.getElementById("event-list");
const time=document.getElementById("timer").textContent;

let teamName;

if(team==='A'){
scoreA++;
document.getElementById("scoreA").textContent=scoreA;
teamName=document.getElementById("teamAName").value||"Team A";
}else{
scoreB++;
document.getElementById("scoreB").textContent=scoreB;
teamName=document.getElementById("teamBName").value||"Team B";
}

document.querySelectorAll("#event-list li")
.forEach(li=>li.classList.remove("latest-goal"));

const li=document.createElement("li");
li.textContent=`[${time}] ⚽ هدف من ${teamName}`;
li.classList.add("latest-goal");

eventList.appendChild(li);
saveData();
}

function resetMatch(){
scoreA=0;scoreB=0;
document.getElementById("scoreA").textContent=0;
document.getElementById("scoreB").textContent=0;
document.getElementById("event-list").innerHTML="";
resetTimer();
saveData();
}

// LOGO
function loadLogo(e,team){
const img=team==='A'?logoA:logoB;
img.src=URL.createObjectURL(e.target.files[0]);
}

// POSSESSION
let posA=50,posB=50;

function addPossession(team){
if(team==="A" && posA<100){posA+=5;posB-=5;}
if(team==="B" && posB<100){posB+=5;posA-=5;}

posA=Math.max(0,posA);
posB=Math.max(0,posB);

document.getElementById("posA").textContent=posA+"%";
document.getElementById("posB").textContent=posB+"%";
saveData();
}

// CARDS
let cards={A:{yellow:0,red:0},B:{yellow:0,red:0}};

function addCard(team,type){
cards[team][type]++;
updateCards();
saveData();
}

function updateCards(){
cardsA.textContent=`${cards.A.yellow} 🟨 | ${cards.A.red} 🟥`;
cardsB.textContent=`${cards.B.yellow} 🟨 | ${cards.B.red} 🟥`;
}

// LEAGUE
let leagueData={};

function addLeagueMatch(){
const t1=leagueTeam1.value;
const t2=leagueTeam2.value;
const s1=parseInt(leagueScore1.value);
const s2=parseInt(leagueScore2.value);

if(!t1||!t2||isNaN(s1)||isNaN(s2))return alert("أدخل المعلومات!");

updateLeague(t1,s1,t2,s2);
renderLeague();
saveData();
}

function updateLeague(t1,s1,t2,s2){
if(!leagueData[t1])leagueData[t1]={P:0,W:0,D:0,L:0,Pts:0};
if(!leagueData[t2])leagueData[t2]={P:0,W:0,D:0,L:0,Pts:0};

leagueData[t1].P++;leagueData[t2].P++;

if(s1>s2){leagueData[t1].W++;leagueData[t1].Pts+=3;leagueData[t2].L++;}
else if(s2>s1){leagueData[t2].W++;leagueData[t2].Pts+=3;leagueData[t1].L++;}
else{leagueData[t1].D++;leagueData[t2].D++;leagueData[t1].Pts++;leagueData[t2].Pts++;}
}

function renderLeague(){
const tbody=document.querySelector("#leagueTable tbody");
tbody.innerHTML="";

Object.entries(leagueData)
.sort((a,b)=>b[1].Pts-a[1].Pts)
.forEach(([team,data])=>{
tbody.innerHTML+=`
<tr>
<td>${team}</td>
<td>${data.P}</td>
<td>${data.W}</td>
<td>${data.D}</td>
<td>${data.L}</td>
<td><strong>${data.Pts}</strong></td>
</tr>`;
});
}

function resetLeague(){
leagueData={};
renderLeague();
saveData();
}

// LOCAL STORAGE
function saveData(){
localStorage.setItem("footballData",JSON.stringify({
scoreA,scoreB,posA,posB,cards,leagueData,totalSeconds
}));
}

function loadData(){
const data=JSON.parse(localStorage.getItem("footballData"));
if(!data)return;

scoreA=data.scoreA||0;
scoreB=data.scoreB||0;
posA=data.posA||50;
posB=data.posB||50;
cards=data.cards||cards;
leagueData=data.leagueData||{};
totalSeconds=data.totalSeconds||0;

scoreAEl.textContent=scoreA;
scoreBEl.textContent=scoreB;
posAEl.textContent=posA+"%";
posBEl.textContent=posB+"%";

updateCards();
renderLeague();
updateTimer();
}

window.onload=loadData;
