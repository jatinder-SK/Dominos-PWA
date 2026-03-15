const API_URL = "https://script.google.com/macros/s/AKfycbxzj6dAsGAlkqBoskwqKOfwtZQ8i16DHp1KGO5pEolEY5fVz2KlatRLAEtMB0v8YB9D/exec";

async function ping(){
const res = await fetch(API_URL + "?api=ping");
const data = await res.json();
document.getElementById("pingResult").innerText = JSON.stringify(data,null,2);
}

async function loadRecent(){
const pin = document.getElementById("pin").value;
const res = await fetch(API_URL + "?api=recent&pin=" + pin);
const data = await res.json();
document.getElementById("result").innerText = JSON.stringify(data,null,2);
}

if('serviceWorker' in navigator){
navigator.serviceWorker.register('sw.js');
}

