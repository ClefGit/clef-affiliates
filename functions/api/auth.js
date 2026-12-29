import{ensure,hashPw,json,session,cleanCode,token}from'../_lib.js';
export async function onRequestPost({request,env}){await ensure(env.DB);const b=await request.json().catch(()=>({}));
 const email=String(b.email||'').trim().toLowerCase(),pw=String(b.password||'');
 if(!email.includes('@')||pw.length<6)return json({error:'Enter email and password (6+).'},400);
 if(b.action==='login'){const a=await env.DB.prepare('SELECT * FROM affiliates WHERE email=?').bind(email).first();
  if(!a||await hashPw(pw,a.salt)!==a.password_hash)return json({error:'Wrong email or password.'},401);
  return json({ok:true},200,{'set-cookie':await session(env.DB,a.id)})}
 const name=String(b.name||'').trim(),wa=String(b.whatsapp||'').trim();
 if(!name||wa.replace(/\D/g,'').length<10)return json({error:'Enter name and WhatsApp.'},400);
 let code=cleanCode(name.split(' ')[0])||'aff';let base=code,n=1;
 while(await env.DB.prepare('SELECT id FROM affiliates WHERE code=?').bind(code).first())code=base+(++n);
 const salt=token().slice(0,32);
 try{const r=await env.DB.prepare('INSERT INTO affiliates(name,email,whatsapp,password_hash,salt,code) VALUES(?,?,?,?,?,?)').bind(name,email,wa,await hashPw(pw,salt),salt,code).run();
 return json({ok:true,code},200,{'set-cookie':await session(env.DB,r.meta.last_row_id)})}
 catch{return json({error:'Email already joined. Log in.'},409)}}
