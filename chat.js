
const OpenAI=require('openai');
exports.handler=async(event)=>{
try{
const {question}=JSON.parse(event.body||'{}');
const openai=new OpenAI({apiKey:process.env.OPENAI_API_KEY});
const c=await openai.chat.completions.create({
model:'gpt-4.1-mini',
messages:[
{role:'system',content:'Si slovenský účtovník.'},
{role:'user',content:question}
]});
return {statusCode:200,body:JSON.stringify({answer:c.choices[0].message.content})};
}catch(e){
return {statusCode:500,body:JSON.stringify({error:e.message})};
}};
