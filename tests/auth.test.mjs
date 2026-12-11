import { onRequest } from '../functions/_middleware.js';
const kp = await crypto.subtle.generateKey({name:'RSASSA-PKCS1-v1_5',modulusLength:2048,publicExponent:new Uint8Array([1,0,1]),hash:'SHA-256'},true,['sign','verify']);
const other = await crypto.subtle.generateKey({name:'RSASSA-PKCS1-v1_5',modulusLength:2048,publicExponent:new Uint8Array([1,0,1]),hash:'SHA-256'},true,['sign','verify']);
const jwk = {...await crypto.subtle.exportKey('jwk',kp.publicKey),kid:'k1'};
globalThis.fetch = async () => new Response(JSON.stringify({keys:[jwk]}));
const b = o => Buffer.from(JSON.stringify(o)).toString('base64url');
const env = {ACCESS_TEAM_DOMAIN:'mems.cloudflareaccess.com',ACCESS_AUD:'aud1',ALLOWED_EMAILS:'a@x.com, B@x.com',ALLOWED_SERVICE_TOKENS:'tok1.access'};
async function tok(p,key=kp.privateKey){const h=b({alg:'RS256',kid:'k1'}),pl=b(p);const s=Buffer.from(await crypto.subtle.sign('RSASSA-PKCS1-v1_5',key,new TextEncoder().encode(h+'.'+pl))).toString('base64url');return h+'.'+pl+'.'+s}
const good={email:'b@x.com',aud:['aud1'],iss:'https://mems.cloudflareaccess.com',exp:Date.now()/1000+60};
async function run(name,token,useCookie,method='GET'){const headers=new Headers();if(token){useCookie?headers.set('cookie','CF_Authorization='+token):headers.set('cf-access-jwt-assertion',token)}
 const ctx={request:new Request('https://h/',{headers,method}),env,data:{},next:async()=>new Response('OK')};const r=await onRequest(ctx);console.log(name.padEnd(24),r.status,ctx.data.email||'');return r.status}
const R={};const T=async(n,want,...a)=>{const got=await run(n,...a);if(got!==want){console.error('FAIL',n,'expected',want);process.exitCode=1}};
await run('allowed (header)',await tok(good));
await run('allowed (cookie)',await tok(good),true);
await run('no login',null);
await run('not on list',await tok({...good,email:'c@x.com'}));
await run('expired',await tok({...good,exp:1}));
await run('wrong app',await tok({...good,aud:['zzz']}));
await run('forged signature',await tok(good,other.privateKey));

const agent={common_name:'tok1.access',aud:['aud1'],iss:'https://mems.cloudflareaccess.com',exp:Date.now()/1000+60};
await T('agent read',200,await tok(agent));
await T('agent save',200,await tok(agent),false,'PUT');
await T('agent delete',403,await tok(agent),false,'DELETE');
await T('unknown agent',403,await tok({...agent,common_name:'other.access'}));
await T('owner',200,await tok(good));
await T('no login',403,null);
await T('stranger',403,await tok({...good,email:'c@x.com'}));
await T('expired',403,await tok({...good,exp:1}));
await T('wrong app',403,await tok({...good,aud:['zzz']}));
await T('forged',403,await tok(good,other.privateKey));
