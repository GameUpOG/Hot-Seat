/* Hot Seat: motion and performance. Plain script, shares globals with the other files; keep the load order from index.html.
   1. Animated characters, pets and mounts are paused while they are off screen, and everything is paused while the tab is in the background.
   2. "Reduce motion" follows the device setting, and can also be switched on in Settings, Sound. It stops endless loops but keeps one-time effects. */
var MOT=(function(){
  var io=null,seen=typeof WeakSet==="function"?new WeakSet():null,cbs=typeof WeakMap==="function"?new WeakMap():null,T=0;
  function mk(){
    if(io||!("IntersectionObserver" in window))return io;
    io=new IntersectionObserver(function(es){es.forEach(function(e){var t=e.target;t.classList.toggle("anp",!e.isIntersecting);var f=cbs&&cbs.get(t);if(f)f(e.isIntersecting)})},{rootMargin:"60px"});
    return io}
  /* Start watching one element. cb(visible) is optional. */
  function watch(el,cb){var o=mk();if(!o||!el)return;if(cb&&cbs)cbs.set(el,cb);if(seen){if(seen.has(el))return;seen.add(el)}o.observe(el)}
  /* Find new animated pictures (anything with a moving part) and watch them. */
  function scan(){T=0;if(!mk())return;var l=document.querySelectorAll("svg");for(var i=0;i<l.length;i++){var e=l[i];if(seen&&seen.has(e))continue;if(e.querySelector("[data-p]"))watch(e)}}
  function later(){if(!T)T=setTimeout(scan,120)}
  function reduced(){return !!(window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches)||ls("hs_rm")==="1"}
  function apply(){document.documentElement.classList.toggle("rm",ls("hs_rm")==="1")}
  apply();
  document.addEventListener("visibilitychange",function(){document.documentElement.classList.toggle("tabhid",document.hidden)});
  if(window.MutationObserver&&document.body){
    new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){var a=ms[i].addedNodes;for(var j=0;j<a.length;j++)if(a[j].nodeType===1){later();return}}}).observe(document.body,{childList:true,subtree:true})}
  later();
  return {watch:watch,scan:scan,reduced:reduced,apply:apply}
})();
