const express=require('express');
const app=express();
app.use(express.json({limit:'10kb'}));
app.use(express.static('public'));

app.post('/api/order', async (req,res)=>{
  const {username, phone, display='', pack}=req.body||{};
  const cleanPhone=String(phone||'').trim();
  if(!/^[a-zA-Z0-9._]{1,30}$/.test(username||'') ||
     !/^\\+?[0-9 ()-]{7,20}$/.test(cleanPhone) ||
     ![100,200,300,500,1000,5000].includes(Number(pack))){
    return res.status(400).json({ok:false,error:'invalid_input'});
  }
  const token=process.env.BOT_TOKEN;
  const chat=process.env.CHAT_ID;
  if(!token || !chat){
    console.error('Telegram config missing: BOT_TOKEN or CHAT_ID');
    return res.status(500).json({ok:false,error:'telegram_config_missing'});
  }
  const msg=`FOLLOW FLOW\\nUsername: @${username}\\nPhone: ${cleanPhone}\\nDisplay name: ${String(display).slice(0,80)||'-'}\\nPackage: ${Number(pack)} followers`;
  try{
    const r=await fetch(`https://api.telegram.org/bot${token}/sendMessage`,{
      method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({chat_id:chat,text:msg})
    });
    const data=await r.json();
    if(!data.ok){
      console.error('Telegram sendMessage failed:',data.error_code,data.description);
      return res.status(502).json({ok:false,error:'telegram_send_failed'});
    }
    return res.json({ok:true});
  }catch(e){
    console.error('Telegram request error:',e.message);
    return res.status(502).json({ok:false,error:'telegram_network_error'});
  }
});
app.listen(process.env.PORT||3000);
