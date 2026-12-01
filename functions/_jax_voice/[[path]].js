export async function onRequest({request,env}) {
  const url=new URL(request.url)
  const path=url.pathname.replace(/^\/_jax_voice/,'')||'/'
  if(!['/audio','/transcribe','/health'].includes(path)&&!/^\/audio\/[0-9a-f-]{36}$/i.test(path))return Response.json({error:'Not found.'},{status:404})
  if(request.headers.get('origin')&&request.headers.get('origin')!==url.origin)return Response.json({error:'Origin not allowed.'},{status:403})
  const headers=new Headers()
  for(const name of ['content-type','content-length','range'])if(request.headers.has(name))headers.set(name,request.headers.get(name))
  const target='https://jaxtwin-mobile-voice.xzc0318.workers.dev'+path+url.search
  const upstream=new Request(target,{method:request.method,headers,body:['GET','HEAD'].includes(request.method)?undefined:request.body})
  try{return env.JAX_MOBILE_VOICE?.fetch?await env.JAX_MOBILE_VOICE.fetch(upstream):await fetch(upstream)}
  catch{return Response.json({error:'Voice service is temporarily unavailable.'},{status:502})}
}
