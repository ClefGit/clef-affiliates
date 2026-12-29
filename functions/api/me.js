import{me,json,links,commission}from'../_lib.js';
export async function onRequestGet({request,env}){const a=await me(request,env.DB);if(!a)return json({error:'Log in.'},401);
 const src='aff-'+a.code;
 const clicks=await env.DB.prepare(`SELECT COUNT(*) n FROM traffic_events WHERE source=? AND kind='view' AND bot=0`).bind(src).first().catch(()=>({n:0}));
 const orders=(await env.DB.prepare(`SELECT buyer_email,amount_kobo,status FROM orders WHERE traffic_source=?`).bind(src).all().catch(()=>({results:[]}))).results||[];
 const seen=new Set(),paidSeen=new Set();let earned=0,paid=0;
 for(const o of orders){seen.add((o.buyer_email||'').toLowerCase()+'|'+o.amount_kobo);
  const self=(o.buyer_email||'').toLowerCase()===a.email.toLowerCase(),key=(o.buyer_email||'').toLowerCase()+'|'+o.amount_kobo;
  if(o.status==='paid'&&!paidSeen.has(key)){paidSeen.add(key);const c=commission(o.amount_kobo,o.status,self);if(c){paid++;earned+=c}}}
 const paidOut=(await env.DB.prepare(`SELECT COALESCE(SUM(amount),0)n FROM affiliate_payouts WHERE affiliate_id=? AND status='paid'`).bind(a.id).first()).n;
 return json({name:a.name,code:a.code,clicks:clicks?.n||0,starts:seen.size,paid,earned,owed:Math.max(0,earned-paidOut),paidOut,links:links(a.code),bank:{bank:a.bank||'',account_number:a.account_number||'',account_name:a.account_name||''}})}
export async function onRequestPost({request,env}){const a=await me(request,env.DB);if(!a)return json({error:'Log in.'},401);const b=await request.json().catch(()=>({}));
 await env.DB.prepare('UPDATE affiliates SET bank=?,account_number=?,account_name=? WHERE id=?').bind(String(b.bank||'').slice(0,60),String(b.account_number||'').replace(/\D/g,'').slice(0,20),String(b.account_name||'').slice(0,80),a.id).run();return json({ok:true})}
