
exports.handler=async(event)=>{
try{
const {name,phone,message}=JSON.parse(event.body||'{}');
const text=`Nový kontakt\n${name}\n${phone}\n${message}`;
await fetch(`https://api.telegram.org/bot${process.env.TG_BOT_TOKEN}/sendMessage`,{
method:'POST',
headers:{'Content-Type':'application/json'},
body:JSON.stringify({chat_id:process.env.TG_CHAT_ID,text})
});
return {statusCode:200,body:JSON.stringify({success:true})};
}catch(e){
return {statusCode:500,body:JSON.stringify({error:e.message})};
}};
