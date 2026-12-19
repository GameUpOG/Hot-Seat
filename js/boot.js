/* Hot Seat: startup and the page listeners. Plain script, shares globals with the other files; keep the load order from index.html. */
async function boot(){
  if(MPOP){popBoot();return}
  if(STREAM){S.screen="stream";loadVol();loadPref();loadPl();sfxInit();render(true);loadPulled();setInterval(loadPulled,60000);if(sb){pollStream();setInterval(function(){if(!document.hidden)pollStream()},2000);setInterval(function(){rxTick(STREAM,rxFloat)},600)}return}
  if(window.HS_STEAM===true)ls("hs_steam","1");[].forEach(function(k){var im=new Image();im.onload=function(){window.HS_EMB[k]=1;try{render(true)}catch(e){}};im.src=k+"-logo.png"});S.watch=ls("hs_watch")!=="0";loadTheme();loadPref();loadVol();loadPl();sfxInit();applyTheme();try{S.av=cleanAv(JSON.parse(ls("hs_av")||"null"))}catch(e){}S.av=S.av||cleanAv(AVD);render(true);
  if(!sb){S.screen="start";S.err="Could not load the game. Check your connection and refresh.";render(true);return}
  try{
    var g=await sb.auth.getSession(),s=g.data&&g.data.session;
    if(!s){var n=await sb.auth.signInAnonymously();if(n.error)throw n.error;s=n.data.session}
    setAuth(s);
    var q=new URLSearchParams(location.search+"&"+location.hash.replace(/^#/,"")),ec=q.get("error_code")||q.get("error");
    var ed=(q.get("error_description")||"").replace(/\+/g," "),rt1=false;try{rt1=sessionStorage.getItem("hs_twretry")==="1"}catch(e){}
    if(ec&&!rt1&&/already|linked|identity/i.test(ed+" "+ec)){
      try{sessionStorage.setItem("hs_twretry","1")}catch(e){}
      history.replaceState(null,"",base());
      var r2=await sb.auth.signInWithOAuth({provider:"twitch",options:{redirectTo:base()}});
      if(!r2.error)return;
      S.showLogin=true;S.err="Login didn't finish: "+r2.error.message;ec=null}
    if(ec){history.replaceState(null,"",base());S.showLogin=true;S.err="Login didn't finish: "+(q.get("error_description")||ec).replace(/\+/g," ")}
    var pm=ls("hs_pending_mod");if(pm){if(!S.start.mod)S.start.mod=pm;ls("hs_pending_mod",null)}
    var pc=ls("hs_pending_code");if(pc){if(!S.start.code)S.start.code=pc.toUpperCase();ls("hs_pending_code",null)}
    sb.auth.onAuthStateChange(function(ev,ns){setTimeout(function(){if(!ns)return;var wasG=S.guest,changed=setAuth(ns);if(changed){S.room&&leaveRoom("");loadProfile().then(loadAdmin).then(tryRecover).then(loadMyStatus).then(function(){render(true);loadWarn()})}else if(wasG!==S.guest){loadProfile().then(loadAdmin).then(tryRecover).then(loadMyStatus).then(function(){render(true);loadWarn()})}},0)});
    try{await sb.rpc("sweep_rooms");sb.rpc("sweep_accounts")}catch(e){}
    var rc=(location.hash.match(/^#recover=([0-9a-f]{32,128})$/i)||[])[1];
    if(rc){ls("hs_rec",rc);history.replaceState(null,"",base());if(S.guest||!s.user||s.user.is_anonymous){S.showLogin=true;S.err="Log in with your normal account first. The recovery link finishes automatically after you log in."}}
    await loadProfile();await loadAdmin();await tryRecover();await loadMyStatus();if(location.hash==="#recover")recoverOpen();if(patchNew())setTimeout(function(){toast("Hot Seat updated to "+PATCHES[0].v+". See Settings, then Patch notes.")},800);loadCfg();loadWarn();
  }catch(e){S.screen="start";S.err="Could not connect: "+(e.message||e);render(true);return}
  var rid=ls("hs_room");if(rid&&!S.start.mod&&!S.start.code)await enter(rid,true);
  if(!S.room){S.screen="start"}
  if(S.admin&&location.hash==="#admin"){S.screen="admin";adLoad()}
  pollLoop();setInterval(hostRx,700);setInterval(miniPoll,2500);setInterval(rxTickM,700);render(true);if(/^#(rules|privacy)$/.test(location.hash))legalOpen(location.hash.slice(1));loadPulled();setInterval(loadPulled,90000);setInterval(function(){if(S.room&&!document.hidden)loadStanding()},45000);
}
document.addEventListener("keydown",function(e){if(e.key==="Enter"&&e.target&&e.target.id==="ad_q"){e.preventDefault();var bq=document.querySelector("[data-a=adq]");if(bq)bq.click()}});
window.addEventListener("hashchange",function(){
  if(MPOP||STREAM)return;var h=location.hash,j=(h.match(/^#join-([A-Za-z]{5})/)||[])[1],m=(h.match(/^#mod-([0-9a-f]{20,64})/i)||[])[1];
  if(/^#stream-/.test(h)){location.reload();return}
  if(/^#(rules|privacy)$/.test(h)){legalOpen(h.slice(1));return}
  if(h==="#recover"){recoverOpen();return}
  if(h==="#admin"&&S.admin&&S.screen!=="admin"){S.screen="admin";AD.d=null;render(true);adLoad();return}
  if(!j&&!m)return;
  if(j&&S.room&&S.room.code===j.toUpperCase())return;
  if(S.room&&isHost()){toast("You are hosting a room. Leave it first to join another.");return}
  var nm=S.start.name||(me()&&me().name)||S.draft.name||"";
  if(S.room)leaveRoom("");
  S.start.name=nm;S.draft={text:"",name:"",anon:false};S.err="";
  if(m){S.start.mod=m}else{S.start.mod="";S.start.code=j.toUpperCase();if(sb&&S.screen==="start")toast("Room code "+S.start.code+" is ready. Press Join.")}
  S.screen="start";render(true)});
boot();
