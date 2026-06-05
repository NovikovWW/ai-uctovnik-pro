
async function askAI(){
const q=document.getElementById('question').value;
const r=await fetch('/.netlify/functions/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({question:q})});
const d=await r.json();
document.getElementById('answer').innerText=d.answer||d.error;
}
async function sendContact(){
const payload={name:name.value,phone:phone.value,message:message.value};
await fetch('/.netlify/functions/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});
document.getElementById('contactResult').innerText='Správa odoslaná';
}
