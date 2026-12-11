export const COLLECTIONS = ['clients','payments','invoices','tasks','studio','posts','insights','ads','growth','collabs','topposts','checkins','packages','approvals'];
export const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
