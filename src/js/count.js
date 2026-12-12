/* Counts visits with GoatCounter: no cookies, and nothing of theirs is loaded, this is a single request.
   Only the live site counts, and the hive in a shared link is never sent. */
if(location.hostname==="hiveutils.github.io"&&!navigator.webdriver){
 const q=new URLSearchParams({p:location.pathname,t:document.title,r:document.referrer,s:[screen.width,screen.height,devicePixelRatio||1].join(","),rnd:Math.random().toString(36).slice(2,8)});
 new Image().src="https://hiveutils.goatcounter.com/count?"+q}
