const routes=new Set(['/','/en/','/privacy/','/terms/','/cookies/','/en/privacy/','/en/terms/','/en/cookies/']);
export default {async fetch(request,env){
 const url=new URL(request.url);
 if(['amswaterpark.com','www.amswaterpark.com'].includes(url.hostname)&&(url.protocol!=='https:'||url.hostname!=='amswaterpark.com')){url.protocol='https:';url.hostname='amswaterpark.com';return Response.redirect(url.toString(),301);}
 if(url.pathname!=='/'&&routes.has(url.pathname+'/')){url.pathname+='/';return Response.redirect(url.toString(),301);}
 if(url.pathname==='/api/weather'){
  if(!['GET','HEAD'].includes(request.method))return new Response(null,{status:405,headers:{Allow:'GET, HEAD'}});
  return new Response(request.method === 'HEAD' ? null : 'Weather endpoint retired', {status:410,headers:{'Cache-Control':'no-store'}});
 }
 const explicitError=/^\/404(?:\.html)?\/?$/.test(url.pathname);
 const response=await env.ASSETS.fetch(explicitError?new Request(new URL('/404',url),request):request);
 if(explicitError||response.status===404){const headers=new Headers(response.headers);headers.set('X-Robots-Tag','noindex, follow');return new Response(request.method==='HEAD'?null:response.body,{status:404,headers});}return response;
}};
