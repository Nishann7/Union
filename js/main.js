
// COUNTERS
function count(id, value){
let i = 0;
let el = document.getElementById(id);

if(!el) return;

let t = setInterval(()=>{
i++;
el.innerText = i;
if(i >= value) clearInterval(t);
},20);
}

// HOME ONLY
count("m1", 500);
count("m2", 25);
count("m3", 100);

// DARK MODE
let btn = document.getElementById("darkToggle");

if(btn){
btn.addEventListener("click", ()=>{
document.body.classList.toggle("dark");
});
}

/* ---------------------------
LOGIN SYSTEM (FAKE)
----------------------------*/
function login(){

let email = document.getElementById("email").value;
let pass = document.getElementById("pass").value;

if(email && pass){

localStorage.setItem("user", email);

document.getElementById("msg").innerText =
"Login successful ✔";

}else{
document.getElementById("msg").innerText =
"Enter details";
}

}

/* ---------------------------
GRIEVANCE SYSTEM
----------------------------*/
function submitGrievance(){

let name = document.getElementById("gname").value;
let sub = document.getElementById("gsub").value;
let desc = document.getElementById("gdesc").value;

if(!name || !sub || !desc){
alert("Fill all fields");
return;
}

let data = JSON.parse(localStorage.getItem("grievances") || "[]");

data.push({
name:name,
sub:sub,
desc:desc
});

localStorage.setItem("grievances", JSON.stringify(data));

showGrievances();

}

function showGrievances(){

let list = document.getElementById("list");

if(!list) return;

let data = JSON.parse(localStorage.getItem("grievances") || "[]");

list.innerHTML = "";

data.forEach((g)=>{
list.innerHTML += `
<div style="background:#f1f1f1;padding:10px;margin:10px;border-radius:8px;">
<h3>${g.sub}</h3>
<p>${g.name}</p>
<p>${g.desc}</p>
</div>
`;
});

}

showGrievances();