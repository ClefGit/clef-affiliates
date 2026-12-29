import {json} from '../_lib.js';
export async function onRequestPost({request,env}){const m=(request.headers.get('cookie')||'').match(/aff=([a-f0-9]+)/);if(m)await env.DB.prepare('DELETE FROM affiliate_sessions WHERE token=?').bind(m[1]).run();return json({ok:true},200,{'set-cookie':'aff=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax'})}
