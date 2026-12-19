/* Hot Seat: music player and stream window. Plain script, shares globals with the other files; keep the load order from index.html. */
/* ---------- music player ---------- */
var PL=[{id:"lovely-morning",name:"Lovely Morning",src:"music/lovely-morning.mp3",alt:["music/Lovely_Morning.mp3","music/lovely_morning.mp3","music/Lovely-Morning.mp3","Lovely_Morning.mp3","lovely-morning.mp3"],dur:115},{id:"lovely-night",name:"Lovely Night",src:"music/lovely-night.mp3",alt:["music/Lovely_Night.mp3","music/lovely_night.mp3","music/Lovely-Night.mp3","Lovely_Night.mp3","lovely-night.mp3"],dur:135},{id:"window-light",name:"Window Light",src:"music/window-light.mp3",alt:["music/Window_Light.mp3","music/window_light.mp3","music/Window-Light.mp3","Window_Light.mp3","window-light.mp3"],dur:64},{id:"night-sky",name:"Night Sky",src:"music/night-sky.mp3",alt:["music/Night_Sky.mp3","music/night_sky.mp3","music/Night-Sky.mp3","Night_Sky.mp3","night-sky.mp3"],dur:160},{id:"cold-seat",name:"Cold Seat",src:"music/cold-seat.mp3",alt:["music/Cold_Seat.mp3","music/cold_seat.mp3","music/Cold-Seat.mp3","Cold_Seat.mp3","cold-seat.mp3"],dur:106},{id:"decorating",name:"Decorating",src:"music/decorating.mp3",alt:["music/Decorating.mp3","music/decorating.mp3","music/Decorating.mp3","Decorating.mp3","decorating.mp3"],dur:107},{id:"no-tricks",name:"No Tricks",src:"music/no-tricks.mp3",alt:["music/No_Tricks.mp3","music/no_tricks.mp3","music/No-Tricks.mp3","No_Tricks.mp3","no-tricks.mp3"],dur:68},{id:"purple-town",name:"Purple Town",src:"music/purple-town.mp3",alt:["music/Purple_Town.mp3","music/purple_town.mp3","music/Purple-Town.mp3","Purple_Town.mp3","purple-town.mp3"],dur:127},{id:"workshop-joy",name:"Workshop Joy",src:"music/workshop-joy.mp3",alt:["music/Workshop_Joy.mp3","music/workshop_joy.mp3","music/Workshop-Joy.mp3","Workshop_Joy.mp3","workshop-joy.mp3"],dur:66}];
var MU={i:0,play:false,open:false,off:{},a:null,sh:false,rp:"off",hist:[],played:[],auto:true,bgm:false,armed:false,did:false,k:0};
var IC={
 pop:"M19 19H5V5h7V3H5a2 2 0 00-2 2v14a2 2 0 002 2h14c1.1 0 2-.9 2-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z",
 shuf:"M10.59 9.17L5.41 4 4 5.41l5.17 5.17 1.42-1.41zM14.5 4l2.04 2.04L4 18.59 5.41 20 17.96 7.46 20 9.5V4h-5.5zm.33 9.41l-1.41 1.41 3.13 3.13L14.5 20H20v-5.5l-2.04 2.04-3.13-3.13z",
 rep:"M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4z",
 rep1:"M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4zm-4-2V9h-1l-2 1v1h1.5v4H13z",
 play:"M8 5v14l11-7z",pause:"M6 19h4V5H6v14zm8-14v14h4V5h-4z",
 next:"M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z",prev:"M6 6h2v12H6zm3.5 6l8.5 6V6z",
 vol:"M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0014 7.97v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z",
 list:"M15 6H3v2h12V6zm0 4H3v2h12v-2zM3 16h8v-2H3v2zM17 6v8.18c-.31-.11-.65-.18-1-.18-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3V8h3V6h-5z"};
function ico(k,sz){return "<svg viewBox=\"0 0 24 24\" width=\""+(sz||24)+"\" height=\""+(sz||24)+"\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\""+IC[k]+"\"/></svg>"}
function loadPl(){S.plBottom=ls("hs_plpos")==="b";try{(JSON.parse(ls("hs_pl")||"[]")||[]).forEach(function(id){MU.off[id]=1})}catch(e){}
  try{var m=JSON.parse(ls("hs_mu")||"null");if(m){MU.sh=!!m.sh;MU.rp=["off","all","one"].indexOf(m.rp)>-1?m.rp:"off";MU.auto=m.au!==false;MU.bgm=!!m.bg}}catch(e){}}
function savePl(){ls("hs_pl",JSON.stringify(Object.keys(MU.off).filter(function(k){return MU.off[k]})))}
function saveMu(){ls("hs_mu",JSON.stringify({sh:MU.sh,rp:MU.rp,au:MU.auto,bg:MU.bgm}))}
function rgs(v,mn,mx){return " style=\"--p:"+((v-mn)/((mx-mn)||1)).toFixed(4)+"\""}
function fmt(t){t=Math.max(0,Math.floor(t||0));return Math.floor(t/60)+":"+("0"+t%60).slice(-2)}
function fmtD(t){return fmt(Math.round(t||0))}
function muOn(i){return !MU.off[PL[i].id]}
function muDur(){var a=MU.a;return a&&isFinite(a.duration)&&a.duration||PL[MU.i].dur||0}
function muApply(){if(MU.a){MU.a.volume=Math.max(0,Math.min(1,musicLevel()));MU.a.muted=!!(MU.bgm&&document.hidden)}}
function muRefresh(){if(S.view==="overlay"&&!S.setOpen&&!S.charOpen&&S.room)render(true)}
function muCands(t){var w=t.name.split(" "),lo=w.join(" ").toLowerCase(),names=[t.id,w.join("_"),w.join("_").toLowerCase(),w.join("-"),t.name,lo,w.join(""),w.join("").toLowerCase()],o=[];
  ["music/","Music/",""].forEach(function(d){names.forEach(function(n){["mp3","MP3"].forEach(function(e){var u=d+encodeURIComponent(n)+"."+e;if(o.indexOf(u)<0)o.push(u)})})});return o}
function muPlay(){var a=muA(),pr=a.play();if(pr&&pr.then)pr.then(function(){MU.blocked=false}).catch(function(e){if(e&&e.name==="NotAllowedError"){MU.blocked=true;muArm();muRefresh()}});else MU.blocked=false}
function muA(){if(!MU.a){var a=new Audio();a.preload="metadata";
  a.addEventListener("timeupdate",muTick);
  a.addEventListener("loadedmetadata",function(){if(isFinite(a.duration)){PL[MU.i].dur=a.duration;PL[MU.i].url=a.currentSrc||a.src;muArt(MU.i);muTick()}});
  a.addEventListener("error",function(){var t=PL[MU.i],c=muCands(t);if(MU.k<c.length-1){MU.k++;a.src=c[MU.k];muPlay()}else{MU.play=false;toast("Couldn't find "+t.name+". Check the music folder in GitHub.");muRefresh()}});
  a.addEventListener("ended",function(){muStep(1,true)});
  a.addEventListener("play",function(){MU.play=true;muRefresh()});
  a.addEventListener("pause",function(){MU.play=false;muRefresh()});
  MU.a=a;muApply()}return MU.a}
function muTick(){var a=MU.a;if(!a)return;var d=muDur(),sk=$("#mu-seek");if(sk&&document.activeElement!==sk){var sv=d?Math.round(a.currentTime/d*1000):0;sk.value=sv;sk.style.setProperty("--p",(sv/1000).toFixed(4))}var c=$("#mu-cur");if(c)c.textContent=fmt(a.currentTime);var t=$("#mu-dur");if(t)t.textContent=fmtD(d)}
function muArt(i){var t=PL[i];if(t.art!==undefined||!t.url||t.tryArt)return;t.tryArt=true;var base=t.url.replace(/\.mp3(\?.*)?$/i,"");
  var exts=[".jpg",".jpeg",".png",".webp"],n=0;(function next(){if(n>=exts.length){t.art="";return}var im=new Image(),u=base+exts[n++];im.onload=function(){t.art=u;muRefresh()};im.onerror=next;im.src=u})()}
function muEnabled(){return PL.map(function(x,i){return i}).filter(muOn)}
function muLoad(i,back){MU.i=i;var a=muA();MU.k=0;a.src=muCands(PL[i])[0];muApply();
  if(!back){if(MU.hist[MU.hist.length-1]!==i)MU.hist.push(i);if(MU.hist.length>50)MU.hist.shift();if(MU.played.indexOf(i)<0)MU.played.push(i)}muPlay()}
function muFirst(){var e=muEnabled();if(!e.length)return -1;if(MU.sh)return e[Math.floor(Math.random()*e.length)];return muOn(MU.i)?MU.i:e[0]}
function muToggle(){var a=muA();if(a.getAttribute("src")&&a.src&&muOn(MU.i)){if(a.paused)muPlay();else a.pause();return}
  if(!a.paused)a.pause();var j=muFirst();if(j<0)return toast("Tick at least one song in the playlist");muLoad(j)}
function muForward(ended){var e=muEnabled();if(!e.length)return -1;
  if(MU.sh){var bag=e.filter(function(i){return MU.played.indexOf(i)<0});
    if(!bag.length){if(ended&&MU.rp==="off")return -1;MU.played=[MU.i];bag=e.filter(function(i){return i!==MU.i});if(!bag.length)bag=[MU.i]}
    return bag[Math.floor(Math.random()*bag.length)]}
  var n=PL.length;for(var k=1;k<=n;k++){var j=(MU.i+k)%n;if(muOn(j)){if(ended&&MU.rp==="off"&&j<=MU.i)return -1;return j}}return -1}
function muStep(dir,ended){var a=muA();
  if(ended&&MU.rp==="one"){a.currentTime=0;return muPlay()}
  if(dir<0){if(a.currentTime>3){a.currentTime=0;return}
    if(MU.hist.length>1){MU.hist.pop();var pj=MU.hist[MU.hist.length-1];if(pj!==undefined&&muOn(pj))return muLoad(pj,true)}
    var n=PL.length;for(var k=1;k<=n;k++){var q=(((MU.i-k)%n)+n)%n;if(muOn(q))return muLoad(q,true)}
    return toast("Tick at least one song in the playlist")}
  var j=muForward(ended);
  if(j<0){if(ended){a.pause();a.currentTime=0;return}if(!muEnabled().length){a.pause();return toast("Tick at least one song in the playlist")}j=MU.i}
  if(j===MU.i&&a.getAttribute("src")){a.currentTime=0;return muPlay()}muLoad(j)}
function muSong(id){MU.none=false;var i=PL.map(function(x){return x.id}).indexOf(id);if(i<0)return;MU.off[id]=MU.off[id]?0:1;savePl();
  if(MU.off[id]&&i===MU.i&&MU.a&&MU.play){var j=muForward(false);if(j<0||j===i)MU.a.pause();else muLoad(j)}render(true)}
function muStop(){if(MU.a)MU.a.pause();MU.play=false}
/* start music automatically when the host opens the app */
function muArm(){if(MU.armed)return;MU.armed=true;
  var evs=["pointerdown","keydown","touchstart","click"];
  var go=function(e){if(e&&e.target&&e.target.closest&&e.target.closest(".mp"))return;
    evs.forEach(function(t){document.removeEventListener(t,go,true)});MU.armed=false;
    if(MU.blocked&&!MU.play&&MU.a){MU.blocked=false;muPlay()}};
  evs.forEach(function(t){document.addEventListener(t,go,true)})}
function muAutoStart(){if(!MU.auto||!isHost()||!S.room)return;var j=muFirst();MU.none=j<0;if(j<0){muRefresh();return}muLoad(j)}
function muAuto(){if(MU.did)return;MU.did=true;muAutoStart()}
function muClock(){var d=new Date(),h=d.getHours(),m=d.getMinutes();return (h%12||12)+":"+("0"+m).slice(-2)+" "+(h<12?"AM":"PM")}
setInterval(function(){var c=document.getElementById("mp-clock");if(c)c.textContent=muClock()},15000);
function player(){var t=PL[MU.i],d=muDur(),cur=MU.a?MU.a.currentTime:0,hue=(MU.i*70+150)%360;
  var art="<div class=\"mp-art"+(MU.play?" on":"")+"\" style=\"background:linear-gradient(135deg,hsl("+hue+",60%,42%),hsl("+((hue+55)%360)+",65%,24%))\" aria-hidden=\"true\">"+(t.art?"<img src=\""+esc(t.art)+"\" alt=\"\">":"<svg viewBox=\"0 0 24 24\" width=\"56\" height=\"56\" fill=\"rgba(255,255,255,.88)\"><path d=\"M12 3v10.55A4 4 0 1014 17V7h4V3h-6z\"/></svg>")+"<i></i></div>";
  var rpK=MU.rp==="one"?"rep1":"rep",rpL="Repeat: "+(MU.rp==="off"?"off":MU.rp==="all"?"all songs":"one song");
  var wave="<svg class=\"mp-wave\" viewBox=\"0 0 400 90\" preserveAspectRatio=\"none\" aria-hidden=\"true\"><path style=\"fill:var(--ac)\" opacity=\".28\" d=\"M0 50C60 20 120 80 200 50S340 20 400 52V90H0z\"/><path style=\"fill:var(--tl)\" opacity=\".2\" d=\"M0 66C70 40 140 92 220 64S350 44 400 68V90H0z\"/></svg>";
  var h="<div class=\"mpd\"><div class=\"mp-glass\"><div class=\"mp-screen\">"+wave
  +"<div class=\"mp-status\"><span class=\"mp-clock\" id=\"mp-clock\">"+muClock()+"</span><span class=\"mp-ind\">"+(MU.sh?ico("shuf",15):"")+(MU.rp!=="off"?ico(rpK,15):"")+"<svg class=\"mp-bat\" viewBox=\"0 0 30 14\" width=\"30\" height=\"14\" aria-hidden=\"true\"><rect x=\"1\" y=\"1\" width=\"25\" height=\"12\" rx=\"3\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/><rect x=\"27\" y=\"5\" width=\"2.4\" height=\"4\" rx=\"1\" fill=\"currentColor\"/><rect x=\"3.5\" y=\"3.5\" width=\"5.5\" height=\"7\" rx=\"1\" fill=\"currentColor\"/><rect x=\"10.5\" y=\"3.5\" width=\"5.5\" height=\"7\" rx=\"1\" fill=\"currentColor\"/><rect x=\"17.5\" y=\"3.5\" width=\"5.5\" height=\"7\" rx=\"1\" fill=\"currentColor\"/></svg></span></div>"
  +art
  +"<div class=\"mp-info\"><div class=\"mp-title\" id=\"mu-name\">"+esc(t.name)+"</div><div class=\"mp-sub\">"+(MU.none&&!MU.play?"All songs are unticked":MU.blocked&&!MU.play?"Tap anywhere to start the music":"Hot Seat \u00B7 Song "+(MU.i+1)+" of "+PL.length)+"</div></div>"
  +"<div class=\"mp-seekw\"><input type=\"range\" min=\"0\" max=\"1000\" value=\""+(d?Math.round(cur/d*1000):0)+"\""+rgs(d?Math.round(cur/d*1000):0,0,1000)+" id=\"mu-seek\" data-mseek=\"1\" aria-label=\"Song position\"><div class=\"mp-times\"><span id=\"mu-cur\">"+fmt(cur)+"</span><span id=\"mu-dur\">"+fmtD(d)+"</span></div></div>"
  +"<div class=\"mp-ctl\"><button class=\"mp-b"+(MU.sh?" act":"")+"\" data-a=\"msh\" aria-pressed=\""+MU.sh+"\" aria-label=\"Shuffle: "+(MU.sh?"on":"off")+"\" title=\"Shuffle\">"+ico("shuf",22)+"</button>"
  +"<button class=\"mp-b\" data-a=\"mpv\" aria-label=\"Previous song\">"+ico("prev",30)+"</button>"
  +"<button class=\"mp-play\" data-a=\"mpp\" aria-label=\""+(MU.play?"Pause":"Play")+"\">"+ico(MU.play?"pause":"play",32)+"</button>"
  +"<button class=\"mp-b\" data-a=\"mnx\" aria-label=\"Next song\">"+ico("next",30)+"</button>"
  +"<button class=\"mp-b"+(MU.rp!=="off"?" act":"")+"\" data-a=\"mrp\" aria-label=\""+rpL+"\" title=\""+rpL+"\">"+ico(rpK,22)+"</button></div>"
  +"<div class=\"mp-foot\"><label class=\"mp-vol\"><span aria-hidden=\"true\">"+ico("vol",18)+"</span><input type=\"range\" min=\"0\" max=\"100\" value=\""+VOL.u+"\""+rgs(VOL.u,0,100)+" data-vol=\"u\" aria-label=\"Music volume\"><span class=\"vval\" id=\"vv-u\">"+VOL.u+"%</span></label>"
  +"<button class=\"mp-b\" data-a=\"mpop\" aria-label=\"Pop out player\" title=\"Pop out player\">"+ico("pop",20)+"</button><button class=\"mp-b"+(MU.open?" act":"")+"\" data-a=\"mpl\" aria-expanded=\""+(!!MU.open)+"\" aria-label=\"Playlist\" title=\"Playlist\">"+ico("list",22)+"</button></div></div></div></div>";
  if(MU.open)h+="<div class=\"box plist\"><b>Playlist</b><p class=\"mut\">Untick songs you don't want. Greyed songs are skipped.</p>"+PL.map(function(x,i){var on=muOn(i);return "<div class=\"pli"+(on?"":" off")+(i===MU.i&&MU.play?" now":"")+"\"><button data-a=\"mtog\" data-id=\""+x.id+"\" role=\"checkbox\" aria-checked=\""+on+"\" class=\"chkb\">"+(on?"\u2611":"\u2610")+" "+esc(x.name)+"<span class=\"mut\"> "+fmtD(x.dur)+"</span></button>"+(on?"<button data-a=\"mpick\" data-id=\""+x.id+"\" aria-label=\"Play "+esc(x.name)+"\">"+ico("play",18)+"</button>":"")+"</div>"}).join("")+"</div>";
  return h+"<p class=\"mut mp-note2\">Plays from this page. Using your own music? Just pause it. Volume is the Music slider in Settings \u2192 Sound.</p>"}
/* ---------- stream window ---------- */
async function pollStream(){var r=await sb.rpc("get_stream",{p_token:STREAM});if(r.error)return;if(S.rxFail)rxHandle(r.data&&r.data.rx);if(r.data&&r.data.recap&&!RC.on)startRecap(r.data.recap);var d=r.data&&(r.data.text||r.data.poll||r.data.rend)?r.data:null,cl=d&&d.clap||0,first=S.ssig==="";if(d&&d.now)S.skew=d.now-Date.now();if(d){var d2=Object.assign({},d);delete d2.clap;delete d2.now;delete d2.rx;var sig=JSON.stringify(d2)}else var sig=JSON.stringify(d);if(sig!==S.ssig){S.ssig=sig;S.shown=d;render(true)}if(first)S.lastClap=cl;else if(cl&&cl!==S.lastClap){S.lastClap=cl;clapNow()}}

