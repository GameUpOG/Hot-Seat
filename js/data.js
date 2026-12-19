/* Hot Seat: navigation, render() and the Supabase calls. Plain script, shares globals with the other files; keep the load order from index.html. */
/* ---------- navigation and rendering ---------- */
var VIEWS=[["room","Room"],["mod","Moderate"],["overlay","Stream"],["viewer","Ask"]];
function allowed(){var m=me();if(!m)return ["viewer"];if(isHost())return ["room","mod","overlay"];var a=[];if(m.role==="mod")a.push("mod");if(m.role!=="mod"||m.plays)a.push("viewer");return a}
function render(force){if(MPOP)return;renderBase(force);if(S.dirty)return;drawer();artMount();miniFit()}
window.addEventListener("resize",function(){miniFit()});
function drawer(){var root=document.getElementById("drawer-root");if(!root){root=document.createElement("div");root.id="drawer-root";document.body.appendChild(root)}
  var open=S.setOpen&&!S.charOpen&&!STREAM&&S.screen!=="loading";
  if(!open){if(root.dataset.open){root.innerHTML="";delete root.dataset.open;document.body.classList.remove("drawer-open")}return}
  var old=document.getElementById("drawer"),st=old?old.scrollTop:0,fresh=!root.dataset.open;root.dataset.open="1";document.body.classList.add("drawer-open");
  root.innerHTML="<button class=\"dback\" data-a=\"sdone\" aria-label=\"Close settings\"></button><aside id=\"drawer\" class=\""+(fresh?"in":"")+"\" role=\"dialog\" aria-label=\"Settings\">"+settingsView()+"</aside>";
  var d=document.getElementById("drawer");if(d&&st)d.scrollTop=st;fit();if(document.fonts)document.fonts.ready.then(fit)}
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&S.setOpen&&!S.charOpen){S.setOpen=false;render(true)}});
function renderBase(force){
  var ae=document.activeElement;
  if(!force&&S.drawing){S.dirty=true;return}
  if(!force&&ae&&(ae.tagName==="INPUT"||ae.tagName==="TEXTAREA")&&!ae.readOnly&&["color","range","file","checkbox"].indexOf(ae.type)<0){S.dirty=true;return}
  S.dirty=false;
  if(STREAM){document.body.className="pop";$("#nav").innerHTML="";$("#nav").className="";$("#app").innerHTML=streamView();fit();if(document.fonts)document.fonts.ready.then(fit);return}
  if(S.screen==="loading"){$("#nav").innerHTML="";$("#nav").className="";$("#app").innerHTML="<div class=\"hero\"><h1>Hot Seat</h1><p class=\"mut\">Connecting…</p></div>";return}
  if(S.del){$("#nav").innerHTML="";$("#nav").className="";$("#app").innerHTML=delView();return}
  if(S.screen==="admin"&&S.admin){$("#nav").innerHTML="";$("#nav").className="";$("#app").innerHTML=acctBar()+adminView();return}
  if(S.charOpen){$("#nav").innerHTML="";$("#nav").className="";$("#app").innerHTML=acctBar()+charView();charBind();return}
  if(S.screen==="start"||!S.room){$("#nav").innerHTML="";$("#nav").className="";$("#app").innerHTML=acctBar()+blockedBox()+start();return}
  var al=allowed();if(al.indexOf(S.view)<0)S.view=al[0];
  $("#nav").className=S.room.submissions_open?"live":"paused";
  $("#nav").innerHTML=VIEWS.filter(function(v){return al.indexOf(v[0])>-1}).map(function(v){var pn=v[0]==="mod"?S.cards.filter(function(c){return c.status==="pending"}).length:0,fn=v[0]==="mod"?S.cards.filter(function(c){return c.status==="filtered"}).length:0;return "<button data-v=\""+v[0]+"\" class=\""+(S.view===v[0]?"on":"")+"\">"+v[1]+(pn?"<span class=\"n\" aria-label=\""+pn+" pending\">"+pn+"</span>":"")+(fn?"<span class=\"n fl\" aria-label=\""+fn+" caught by the filter\" title=\"Caught by filter\">"+fn+"</span>":"")+"</button>"}).join("");
  var fn={room:lobby,mod:mod,overlay:overlay,viewer:viewer}[S.view];
  $("#app").innerHTML=acctBar()+fn()+"<p class=\"mut\" style=\"margin-top:28px\">Room "+(isHost()?codeTxt(S.room.code):esc(S.room.code))+" · "+(isHost()?"<button data-a=\"closeroom\">Close room</button> <button class=\"pri\" data-a=\"endroom\">Stream recap, close room</button>":"<button data-a=\"leave\">Leave room</button>")+" · <button data-a=\"legal\" data-id=\"rules\">Rules</button> <button data-a=\"legal\" data-id=\"privacy\">Privacy</button> <button data-a=\"contact\">Contact us</button></p>";
  fit();if(document.fonts)document.fonts.ready.then(fit);
}

/* ---------- data ---------- */
/* One refresh at a time. A call that arrives while one is running is folded into a single follow-up run, and callers wait for it. */
var LA={p:null,again:false,force:false};
function loadAll(force){
  if(LA.p){LA.again=true;if(force)LA.force=true;return LA.p}
  LA.p=(async function(){try{var f=!!force;do{LA.again=false;await loadAll1(f);f=LA.force;LA.force=false}while(LA.again)}finally{LA.p=null}})();
  return LA.p}
/* Cards, filters and bans are only re-read for staff when realtime said that table changed, when asked to force it, or every 20 seconds as a safety net. */
async function loadAll1(force){
  if(!S.room||S.busy||RC.closed)return;
  var id=S.room.id;
  var r=await Promise.all([sb.from("rooms").select("*").eq("id",id).maybeSingle(),sb.from("members").select("*").eq("room_id",id).order("joined_at")]);
  if(r[0].error||r[1].error){toast("Connection problem. Retrying…");return}
  if(!r[0].data){if(RC.on){RC.closed=true;return}leaveRoom("That room is closed. Rooms close 30 minutes after the host's page is closed.");return}
  if(!isHost()&&Date.now()-(S.lastSweep||0)>120000){S.lastSweep=Date.now();sb.rpc("sweep_rooms")}
  S.room=r[0].data;S.members=r[1].data||[];
  if(S.room.ended_at&&S.room.recap&&!RC.on)startRecap(S.room.recap);
  if(!me()){loadMyStatus().then(function(){render(true)});leaveRoom("You are no longer in that room.");return}
  if(isStaff()){
    var dt=S.dirty=S.dirty||{},stale=!S.stT||Date.now()-S.stT>20000,tb={cards:force||stale||dt.cards,filters:force||stale||dt.filters,bans:force||stale||dt.bans},qs=[];
    if(tb.cards)qs.push(["cards",sb.from("cards").select("*").eq("room_id",id).order("created_at",{ascending:false}).limit(400)]);
    if(tb.filters)qs.push(["filters",sb.from("filters").select("*").eq("room_id",id)]);
    if(tb.bans)qs.push(["bans",sb.from("bans").select("*").eq("room_id",id)]);
    if(isHost()&&!S.token)qs.push(["token",sb.from("stream").select("token").eq("room_id",id).maybeSingle()]);
    S.dirty={};if(tb.cards&&tb.filters&&tb.bans)S.stT=Date.now();
    var a=await Promise.all(qs.map(function(x){return x[1]}));
    qs.forEach(function(x,i){var o=a[i];if(x[0]==="token"){if(o&&o.data)S.token=o.data.token;return}if(o.error){S.dirty[x[0]]=1;return}S[x[0]]=o.data||[]});
  }else{S.cards=[];S.filters=[];S.bans=[]}
  syncTheme();ensureRealtime();ensureNext();loadEmotes();if(Date.now()-(S.achT||0)>20000){S.achT=Date.now();loadAch()}
  var sig=JSON.stringify([Object.assign({},S.room,{host_seen:0}),S.members,S.cards,S.filters,S.token,S.bans,S.guest,S.showLogin]);
  if(sig!==S.sig){S.sig=sig;if(!S.charOpen)render()}
}
var rt=null;function sched(){clearTimeout(rt);rt=setTimeout(loadAll,250)}
function ensureRealtime(){var want=S.room.id,stf=isStaff();want=want+(stf?"":"-p");if(S.rtFor===want)return;if(S.ch){sb.removeChannel(S.ch);S.ch=null}S.rtFor=want;if(!want)return;
  var rid=S.room.id,ch=sb.channel("room-"+want);
  (stf?["cards","members","filters","bans"]:[]).forEach(function(t){ch.on("postgres_changes",{event:"*",schema:"public",table:t,filter:"room_id=eq."+rid},function(){(S.dirty=S.dirty||{})[t]=1;sched()})});
  ch.on("postgres_changes",{event:"*",schema:"public",table:"rooms",filter:"id=eq."+rid},sched);
  ch.subscribe();S.ch=ch}
function pollLoop(){setTimeout(function(){if(!document.hidden&&S.room)loadAll();pollLoop()},isStaff()?8000:10000)}
async function enter(roomId,fresh){
  var r=await sb.from("rooms").select("*").eq("id",roomId).maybeSingle();
  if(r.error){S.err="Couldn't open the room: "+r.error.message;render(true);return false}
  if(fresh&&r.data&&r.data.ended_at){ls("hs_room",null);S.screen="start";return false}
  if(!r.data){ls("hs_room",null);S.err="Couldn't open the room (no access). The database may be missing read permissions.";render(true);return false}
  S.room=r.data;S.members=[];S.cards=[];S.filters=[];S.token=null;S.sig="";S.rtFor=null;S.stT=0;S.dirty={};
  var m=await sb.from("members").select("*").eq("room_id",roomId);
  if(m.error){S.room=null;S.err="Couldn't load the room: "+m.error.message;render(true);return false}
  S.members=m.data||[];
  if(!me()){S.room=null;ls("hs_room",null);S.err="Couldn't find you in that room.";render(true);return false}
  S.err="";S.screen="game";S.view=isHost()?"room":"viewer";hbStart();loadStanding();muAuto();S.draft.name=S.draft.name||(me().name||"");
  ls("hs_room",roomId);
  if(isHost()&&ls("hs_twauto")==="1"&&twChan(TW.ch)&&!TW.want)twStart(TW.ch);
  if(isHost()){var th=ls("hs_theme");if(!r.data.theme&&th)shareTheme()}
  await loadAll();render(true);return true}
function hbStop(){clearInterval(S.hb);S.hb=null}
function hbPing(){if(S.room&&isHost()&&sb)sb.rpc("host_ping",{p_room:S.room.id})}
function hbStart(){hbStop();if(!isHost())return;hbPing();S.hb=setInterval(hbPing,60000)}
document.addEventListener("visibilitychange",function(){if(!document.hidden)hbPing()});
function dlg(o){var old=document.getElementById("dlgm");if(old)old.remove();var d=document.createElement("div");d.id="dlgm";d.className="repm";d.setAttribute("role","dialog");d.setAttribute("aria-modal","true");d.setAttribute("aria-labelledby","dlgT");
  d.innerHTML="<div class=\"repb dlg\"><div class=\"dlgi\" aria-hidden=\"true\">"+(o.icon||"")+"</div><b id=\"dlgT\">"+esc(o.title)+"</b><p class=\"mut\">"+esc(o.body)+"</p>"+o.btns.map(function(b,i){return "<button data-i=\""+i+"\" class=\""+(b.cls||"")+"\">"+esc(b.t)+"</button>"}).join("")+"</div>";
  d.addEventListener("click",function(e){var t=e.target.closest("button[data-i]");if(t){var f=o.btns[+t.dataset.i].fn;d.remove();if(f)f();return}if(e.target===d)d.remove()});
  document.body.appendChild(d);var f1=d.querySelector("button");if(f1)f1.focus()}
var DOORIC="<svg viewBox=\"0 0 24 24\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"#e8b94a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M14 3h5v18h-5M10 17l-5-5 5-5M5 12h10\"/></svg>";
function recapAsk(){dlg({icon:DOORIC,title:"Show the stream recap?",body:"Everyone sees the awards and the best cards, then the room closes about a minute later. Nobody new can join.",btns:[{t:"Yes, show the recap and close the room",cls:"pri",fn:doEndRoom},{t:"No, keep playing"}]})}
async function doEndRoom(){if(!S.room||!isHost())return;var r=await rpc("end_room",{p_room:S.room.id});if(r.ok){S.setOpen=false;render(true);startRecap(r.data)}}
function closeAsk(){dlg({icon:DOORIC,title:"Close the room?",body:"You will leave the room, and it closes by itself 30 minutes later. Its cards are deleted. Want to show the stream recap first?",btns:[{t:"Yes, close the room",cls:"danger",fn:function(){leaveRoom("")}},{t:"No, keep it open"},{t:"Stream recap, close room",cls:"pri",fn:recapAsk}]})}
function leaveRoom(msg){hbStop();muStop();MU.did=false;MU.blocked=false;twStop(true);S.setOpen=false;S.modLink="";ls("hs_room",null);if(S.ch){sb.removeChannel(S.ch);S.ch=null}S.rtFor=null;S.room=null;S.stand=null;S.members=[];S.cards=[];S.filters=[];S.bans=[];S.token=null;S.sig="";S.screen="start";S.err=msg||"";render(true)}

