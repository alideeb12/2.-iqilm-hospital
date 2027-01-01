// إعدادات Ollama: غيّر العنوان واسم النموذج من هنا أو من زر الإعدادات
const AI={url:'http://localhost:11434/api/chat',model:'qwen2.5:0.5b'};
try{Object.assign(AI,JSON.parse(store.get('ai'))||{})}catch(e){}
async function sendToAI(messages){
 const r=await fetch(AI.url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({model:AI.model,messages,stream:false})});
 if(!r.ok)throw new Error('HTTP '+r.status);
 return (await r.json()).message.content;
}
