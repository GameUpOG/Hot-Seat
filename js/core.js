/* Hot Seat: settings, save layer, theme and card look. Plain script, shares globals with the other files; keep the load order from index.html. */
/* ---------- device settings (volume, motion, saved values) ---------- */
var CFG={url:"https://ixijtxuclptamlyvquoa.supabase.co",key:"sb_publishable_AzneRyiauirBy_liSSMZnw_8EtTVM6L"};
var $=function(s){return document.querySelector(s)};
var MPOP=location.hash==="#mplayer";
var H=location.hash,STREAM=(H.match(/^#stream-([0-9a-fA-F-]{36})/)||[])[1],JC=(H.match(/^#join-([A-Za-z]{5})/)||[])[1]||"",MJ=(H.match(/^#mod-([0-9a-f]{20,64})/i)||[])[1]||"";
var sb=window.supabase?window.supabase.createClient(CFG.url,CFG.key):null;
/* version + patch notes: the Patch notes tab shows the newest 3. Add the newest entry FIRST, e.g. {v:"v0.2",date:"2027-01-10",title:"Pets update",notes:["New pet: ..."]} */
var APP_VER="v2.0",PATCHES=[{v:"v2.0",title:"Packs, a new mode and a bigger wardrobe",date:"Dec 19, 2026",notes:["New mode: Two Truths and a Lie. The host writes three statements, chat votes with !1, !2 or !3, and the stream shows the votes fill up before the reveal.","Custom countdowns on polls and rounds, anywhere from 5 seconds to 10 minutes.","Three DLC packs: Cyberpunk, Steampunk and Zombie Infection, each with a full outfit, a mount and a pet.","Pets now have two colors to change, and the cart, hoverbike and aerial screw mounts carry your pet along.","New outfits for Knights, Samurai and Pirates, plus more hats, faces and hair.","Your character slides onto the stream when your card is shown, once, and it now shows on the host's Stream tab too.","Clearer room code and timer font, so a 5 and an 8 can't be mixed up.","Shorter, simpler tutorials.","Fairer unlocks: items only stay on your character while you meet their level, Twitch, Steam or pack requirement.","No community levels in rooms hosted by someone who is not logged in."]},{v:"v0.1",title:"Launch",date:"Dec 11, 2026",notes:["Game modes: Hot Seat, Would You Rather, Speed Round and Trivia. The host picks one and the stream shows it.", "Would You Rather polls with an optional countdown, and Twitch chat can vote with !a and !b.", "Reactions and a tomato to throw, plus custom emotes from the streamer. They show on stream and on the small watch screen.", "Players get a small screen to watch the stream from their own page.", "Global XP and levels, 10 achievements with their own titles, and a title you can pick.", "Stream recap with awards and the best questions, and a picture you can save and share.", "A save backup you can download and restore in Settings, Account."]}];
/* error tracker: reports script errors to the owner's Errors tab (max 5 distinct per visit) */
(function(){var n=0,seen={};function send(m,st,pl){if(!sb||n>=5)return;var k=String(m).slice(0,120);if(seen[k])return;seen[k]=1;n++;try{sb.rpc("log_client_error",{p_msg:String(m),p_stack:st?String(st):null,p_place:pl||null,p_ver:APP_VER,p_ua:navigator.userAgent}).then(function(){},function(){})}catch(e){}}
window.addEventListener("error",function(e){if(!e.message||e.message==="Script error.")return;send(e.message,e.error&&e.error.stack,(e.filename||"").split("/").pop()+":"+(e.lineno||0))});
window.addEventListener("unhandledrejection",function(e){var r=e.reason;send((r&&r.message)||String(r||"Promise rejected"),r&&r.stack,"promise")})})();
var S={screen:"loading",view:"room",uid:null,room:null,members:[],cards:[],filters:[],token:null,peek:false,rev:{},err:"",
  draft:{text:"",name:"",anon:false},user:null,guest:true,av:null,charOpen:false,cmot:"walk",cfacing:1,ctab:"all",acctName:"",avSet:false,guide:null,modLink:"",hb:null,fopen:false,setOpen:false,stab:"sound",fromSet:false,showLogin:false,sent:"",bans:[],start:{code:JC.toUpperCase(),name:"",mod:MJ},shown:null,sig:"",ssig:"",dirty:false,ch:null,rtFor:null,busy:false,
  theme:{preset:"stage",base:"stage",bg:"#0b0b14",sf:"#151a36",ac:"#d4152e",tl:"#e8b94a",pat:"stars",ink:"#f3ece0",img:"",dim:65}};
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v);if(window.SAVE)SAVE.note(k)}catch(e){}return null}
/* ---------- save layer ----------
   Everything the game keeps on this computer goes through ls(). SAVE decides which keys are part of the player's save
   (profile or host settings) and which stay on this machine. A backend (Steam Cloud later) plugs in with SAVE.setBackend({load,save}).
   Save format: {app, v, saved, items:{key:{v:"raw string",t:ms}}}. Merge rules per key: "newest" or "union". */
var SAVE=(function(){
  var VER=1,MAX=262144,META="hs_savemeta",
  RULES=[["hs_av","profile","newest"],["hs_steam","profile","newest"],["hs_seen_","profile","union"],["hs_pv","profile","newest"],["hs_ink","profile","newest"],
         ["hs_theme","host","newest"],["hs_twitch","host","newest"],["hs_twcmd","host","newest"],["hs_twauto","host","newest"],["hs_ib_","host","newest"]];
  // Stays on this computer and is never synced: hs_vol hs_pl hs_plpos hs_mu (sound and music), hs_room hs_pending_code hs_pending_mod hs_rec (session and one-time links).
  var be=null,timer=0,busy=false;
  function rule(k){for(var i=0;i<RULES.length;i++){var r=RULES[i];if(k===r[0]||(r[0].slice(-1)==="_"&&k.indexOf(r[0])===0))return r}return null}
  function meta(){try{return JSON.parse(localStorage.getItem(META)||"{}")||{}}catch(e){return{}}}
  function setMeta(m){try{localStorage.setItem(META,JSON.stringify(m))}catch(e){}}
  function note(k){if(k===META||!rule(k))return;var m=meta();m[k]=Date.now();setMeta(m);if(be){clearTimeout(timer);timer=setTimeout(sync,1500)}}
  function exportAll(){var m=meta(),items={},n=0;
    for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(!rule(k))continue;var v=localStorage.getItem(k);if(v==null||v.length>MAX/4)continue;n+=v.length;if(n>MAX)break;items[k]={v:v,t:m[k]||0}}
    return {app:"hot-seat",v:VER,saved:Date.now(),items:items}}
  function mergeUnion(a,b){try{var x=JSON.parse(a)||{},y=JSON.parse(b)||{};if(typeof x!=="object"||typeof y!=="object"||Array.isArray(x)||Array.isArray(y))return null;return JSON.stringify(Object.assign({},y,x))}catch(e){return null}}
  // Folds a save from elsewhere into this computer. Returns how many keys changed.
  function importAll(d){if(!d||d.app!=="hot-seat"||typeof d.items!=="object"||!(d.v>=1))return -1;if(d.v>VER)return -2;
    var m=meta(),ch=0;
    Object.keys(d.items).forEach(function(k){var r=rule(k),it=d.items[k];if(!r||!it||typeof it.v!=="string"||it.v.length>MAX/4)return;
      var cur=localStorage.getItem(k),ct=m[k]||0,nt=+it.t||0,nv=null;
      if(cur==null)nv=it.v;
      else if(r[2]==="union"){var u=mergeUnion(cur,it.v);if(u!==null&&u!==cur)nv=u}
      else if(nt>ct&&it.v!==cur)nv=it.v;
      if(nv!==null){try{localStorage.setItem(k,nv);m[k]=Math.max(ct,nt)||Date.now();ch++}catch(e){}}});
    setMeta(m);return ch}
  async function sync(){if(!be||busy)return 0;busy=true;var ch=0;try{var rem=await be.load();if(rem)ch=importAll(rem);await be.save(exportAll())}catch(e){}finally{busy=false}return ch}
  function setBackend(b){be=b&&typeof b.load==="function"&&typeof b.save==="function"?b:null;return be?sync():0}
  return {note:note,exportAll:exportAll,importAll:importAll,sync:sync,setBackend:setBackend,rule:rule}})();
var ACH=[["speak_up","Speak Up","Submit 10 cards","Mic Check","sent",10],["ovation","Standing Ovation","Get applause on a card you submitted","Crowd Pleaser","applause",1],["fresh","Fresh Look","Customize your character","Style Icon"],["hotseat","In The Hot Seat","Answer 50 submitted cards","Unshakable","answered",50],["ice","Break the Ice","Answer 50 Ice Breaker cards","Chill Host","ice",50],["party","Party Crashers","Join 5 games","Life of the Party","joined",5],["rising","Rising Star","Reach rank 5","Next Big Thing","level",5],["pet","Pet Parent","Equip a pet","Animal Whisperer"],["artist","Artist","Send a card with a drawing","Doodle Master"],["full","Full House","Have 10 players in your room at once","Packed House"]];
var TITLES=[[1,"Newcomer"],[2,"Curious Mind"],[3,"Regular"],[4,"Chatterbox"],[5,"Up and Comer"],[6,"Question Slinger"],[7,"Crowd Favorite"],[8,"Spotlight Seeker"],[9,"Fan Favorite"],[10,"Headliner"],[12,"Legend"],[15,"Hall of Famer"],[20,"Top Billing"],[25,"Living Legend"],[50,"Immortal"]];
function achGot(k){return !!(S.ach&&S.ach.got&&S.ach.got.some(function(g){return g.k===k}))}
function achTrophy(on){return "<svg viewBox=\"0 0 24 24\" width=\"30\" height=\"30\" fill=\"none\" stroke=\""+(on?"#e8b94a":"#6b7480")+"\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z\"/><path d=\"M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3\"/></svg>"}
function achView(){if(S.guest)return "<div class=\"box\"><b>Achievements</b><p class=\"mut\">Log in to earn achievements and titles.</p></div>";var st=(S.ach&&S.ach.stats)||{},n=ACH.filter(function(a){return achGot(a[0])}).length;
  return "<div class=\"row\"><b style=\"flex:1\">Achievements</b><span>"+n+" of "+ACH.length+"</span></div><div class=\"xpbar\" role=\"progressbar\" aria-valuemin=\"0\" aria-valuemax=\""+ACH.length+"\" aria-valuenow=\""+n+"\" aria-label=\"Achievements unlocked\"><i style=\"width:"+Math.round(n/ACH.length*100)+"%\"></i></div>"+ACH.map(function(a){var on=achGot(a[0]),g=on&&S.ach.got.filter(function(x){return x.k===a[0]})[0],v=Math.min(st[a[4]]|0,a[5]||0);
    return "<div class=\"box ach"+(on?" on":"")+"\"><div class=\"row\" style=\"flex-wrap:nowrap;align-items:flex-start\"><span class=\"atro\">"+achTrophy(on)+"</span><div style=\"flex:1;min-width:0\"><b>"+esc(a[1])+"</b><div class=\"mut\">"+esc(a[2])+"</div>"
      +(on?"<div class=\"mut\">Unlocked "+esc(new Date(g.t).toLocaleDateString())+"</div>":(a[4]&&a[5]>1?"<div class=\"xpbar\" style=\"margin:6px 0 2px\" role=\"progressbar\" aria-valuemin=\"0\" aria-valuemax=\""+a[5]+"\" aria-valuenow=\""+v+"\" aria-label=\""+esc(a[1])+" progress\"><i style=\"width:"+Math.round(v/a[5]*100)+"%\"></i></div><div class=\"mut\">"+v+" / "+a[5]+"</div>":""))
      +"<div class=\"mut\">Title: <b class=\"ttl\">"+esc(a[3])+"</b>"+(on?"":" (locked)")+"</div></div></div></div>"}).join("")}
var achQ=[],achShowing=false;
function achPop(a){achQ.push(a);if(!achShowing)achNext()}
function achNext(){var a=achQ.shift();if(!a){achShowing=false;return}achShowing=true;var d=document.createElement("div");d.className="achpop";d.setAttribute("role","status");
  d.innerHTML=achTrophy(true)+"<div><small>Achievement unlocked</small><b>"+esc(a[1])+"</b><span>"+esc(a[2])+" \u00b7 Title: "+esc(a[3])+"</span></div>";document.body.appendChild(d);
  setTimeout(function(){d.classList.add("out")},5200);setTimeout(function(){d.remove();achNext()},5800)}
var achSeen=(function(){var o={};try{(JSON.parse(ls("hs_achseen")||"[]")||[]).forEach(function(k){o[k]=1})}catch(e){}return o})(),achBusy=false;
async function loadAch(){if(S.guest||!sb||STREAM||achBusy)return;achBusy=true;try{var r=await sb.rpc("my_achievements");if(r.error||!r.data||!r.data.stats)return;S.ach=r.data;
  var fresh=(r.data.got||[]).filter(function(g){return !g.n&&!achSeen[g.k]}),keys=[];
  fresh.forEach(function(g){var a=ACH.filter(function(x){return x[0]===g.k})[0];achSeen[g.k]=1;keys.push(g.k);if(a)achPop(a)});
  if(fresh.length){ls("hs_achseen",JSON.stringify(Object.keys(achSeen)));var ak=await sb.rpc("ack_achievements",{p_keys:keys});if(ak.error)sb.rpc("ack_achievements")}
  if(S.setOpen&&(S.stab==="ach"||S.stab==="account"))render(true)}finally{achBusy=false}}
function ntName(){return String((S.room?myName():S.acctName)||S.acctName||S.start.name||"").replace(/[<>&"\u0000-\u001f]/g,"").trim().slice(0,12)}
function titleBox(){if(S.guest)return "";var lv=S.glob?S.glob.level:1,cur=S.title||"";
  function opt(t,ok,why){return "<option value=\""+esc(t)+"\""+(cur===t?" selected":"")+(ok?"":" disabled")+">"+esc(t)+(ok?"":" ("+why+")")+"</option>"}
  return "<div class=\"box\"><b>Title</b><p class=\"mut\">Shows next to your name on your cards. Titles unlock with your level and with achievements.</p><select id=\"ttl\" aria-label=\"Title\"><option value=\"\">No title</option><optgroup label=\"Levels\">"+TITLES.map(function(t){return opt(t[1],t[0]<=lv,"level "+t[0])}).join("")+"</optgroup><optgroup label=\"Achievements\">"+ACH.map(function(a){return opt(a[3],achGot(a[0]),a[1])}).join("")+"</optgroup></select></div>"}
function byLine(name,title){return esc(name)+(title?" \u00b7 <span class=\"ttl\">"+esc(title)+"</span>":"")}
function saveBox(){return "<div class=\"box\"><b>Save data</b><p class=\"mut\">Your look, settings and progress markers on this computer. Download a backup, or restore one to bring it onto another device.</p><input type=\"file\" id=\"savefile\" accept=\"application/json,.json\" hidden><div class=\"row\"><button data-a=\"savedl\">Download backup</button><button data-a=\"saveup\">Restore backup</button></div></div>"}
function saveDownload(){var j=JSON.stringify(SAVE.exportAll()),a=document.createElement("a");a.href=URL.createObjectURL(new Blob([j],{type:"application/json"}));a.download="hot-seat-save.json";document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},1500)}
async function saveRestore(file){if(file.size>300000)return toast("That file is too big to be a Hot Seat save.");var d;try{d=JSON.parse(await file.text())}catch(e){return toast("That file could not be read.")}
  var n=SAVE.importAll(d);if(n===-2)return toast("That save is from a newer version of the game. Update first.");if(n<0)return toast("That is not a Hot Seat save file.");
  toast(n?"Restored "+n+" setting"+(n===1?"":"s")+". Reloading\u2026":"Nothing new to restore.");if(n)setTimeout(function(){location.reload()},900)}
function esc(t){var d=document.createElement("div");d.textContent=t==null?"":String(t);return d.innerHTML}
function toast(m){var t=$("#toast");t.textContent=m;t.className="show";clearTimeout(toast.h);toast.h=setTimeout(function(){t.className=""},2200)}
function base(){return location.origin+location.pathname}
function me(){return S.members.filter(function(m){return m.user_id===S.uid})[0]}
function isHost(){var m=me();return !!m&&(m.role==="host"||(m.role==="mod"&&S.admin))}
function isStaff(){var m=me();return !!m&&(m.role==="host"||m.role==="mod")}
async function rpc(name,args){var r=await sb.rpc(name,args||{});if(r.error){var m=r.error.message||"Something went wrong";if(/^LOGIN_REQUIRED:/.test(m)){m=m.replace(/^LOGIN_REQUIRED:\s*/,"");S.showLogin=true;r.error.message=m;r.error.login=true;render(true)}if(/You can appeal from the start screen/.test(m)){loadMyStatus().then(function(){render(true)})}toast(m);return {ok:false,error:r.error}}return {ok:true,data:r.data}}

/* ---------- theme ---------- */
var PRE={stage:{n:"Stage Night",bg:"#0b0b14",sf:"#151a36",ac:"#d4152e",tl:"#e8b94a",pat:"stars"},lofi:{n:"Lo-fi Lamp",bg:"#1a120d",sf:"#2c1f17",ac:"#e0703a",tl:"#f2c14e"},neon:{n:"Neon Arcade",bg:"#0a0618",sf:"#1a1038",ac:"#ff2e88",tl:"#3de7ff"},forest:{n:"Midnight Forest",bg:"#0a1512",sf:"#12261f",ac:"#3ecf8e",tl:"#f2d16b"},pond:{n:"Rayney Pond",bg:"#35565f",sf:"#436b78",ac:"#2a7f4e",tl:"#fbe98a",ink:"#f4f8f2",pat:"pond"},horror:{n:"Horror",bg:"#0a0607",sf:"#1e1214",ac:"#b3121f",tl:"#a9c7a0",ink:"#ebe5d8",pat:"horror"},hallow:{n:"Halloween",bg:"#1a0f2e",sf:"#2e1a4c",ac:"#ff7a1a",tl:"#a7e84f",ink:"#f8f0e4",pat:"hallow"},xmas:{n:"Christmas",bg:"#0b1f16",sf:"#17462f",ac:"#d1202f",tl:"#f5d776",ink:"#fffaf0",pat:"xmas"},newyear:{n:"New Year",bg:"#07070e",sf:"#131328",ac:"#c99a2e",tl:"#7fd0ff",ink:"#f7f3e8",pat:"newyear"},bday:{n:"Birthday",bg:"#231046",sf:"#3a1d6e",ac:"#ff3d8b",tl:"#ffd23f",ink:"#ffffff",pat:"bday"},anniv:{n:"Anniversary",bg:"#2b0f1a",sf:"#481a2c",ac:"#d4506e",tl:"#f3cf9b",ink:"#fff3ec",pat:"anniv"}};
var SW="<svg xmlns='http://www.w3.org/2000/svg' width='380' height='320'>",SCN={};
function burst(x,y,r,c){var s="<g stroke='"+c+"' stroke-width='2' stroke-linecap='round' opacity='.7'>";for(var i=0;i<14;i++){var g=i*Math.PI/7,u=Math.cos(g),v=Math.sin(g);s+="<path d='M"+(x+u*r*.45).toFixed(1)+" "+(y+v*r*.45).toFixed(1)+"L"+(x+u*r).toFixed(1)+" "+(y+v*r).toFixed(1)+"'/>"}return s+"</g>"}
function heart(x,y,k,c,o){return "<path transform='translate("+x+","+y+") scale("+k+")' d='M0 8C-20 -8 -12 -24 0 -12C12 -24 20 -8 0 8Z' fill='"+c+"' fill-opacity='"+o+"'/>"}
function tree(x,y,k){return "<g opacity='.6' transform='translate("+x+","+y+") scale("+k+")'><rect x='-5' y='20' width='10' height='14' fill='#5a3a22'/><path d='M0 -40L26 -6H-26Z M0 -22L32 14H-32Z M0 -2L38 26H-38Z' fill='#1f7a45'/><path d='M0 -48l4 9h10l-8 6 3 10-9-6-9 6 3-10-8-6h10z' fill='#f2d479'/><circle cx='-10' cy='6' r='4' fill='#d1202f'/><circle cx='12' cy='14' r='4' fill='#f2d479'/><circle cx='-2' cy='-10' r='3.5' fill='#5ad1ff'/></g>"}
function flake(x,y,r){return "<path d='M"+(x-r)+" "+y+"H"+(x+r)+"M"+x+" "+(y-r)+"V"+(y+r)+"M"+(x-r*.7)+" "+(y-r*.7)+"L"+(x+r*.7)+" "+(y+r*.7)+"M"+(x-r*.7)+" "+(y+r*.7)+"L"+(x+r*.7)+" "+(y-r*.7)+"' stroke='#fff' stroke-opacity='.35' stroke-width='1.6' stroke-linecap='round'/>"}
function balloon(x,y,c){return "<g opacity='.7'><ellipse cx='"+x+"' cy='"+y+"' rx='20' ry='25' fill='"+c+"'/><path d='M"+x+" "+(y+25)+"q-6 18 4 38' stroke='#fff' stroke-opacity='.5' fill='none'/><ellipse cx='"+(x-7)+"' cy='"+(y-9)+"' rx='4' ry='7' fill='#fff' fill-opacity='.35'/></g>"}
function pump(x,y,k){return "<g opacity='.75' transform='translate("+x+","+y+") scale("+k+")'><ellipse rx='34' ry='28' fill='#f06a10'/><ellipse rx='13' ry='28' fill='#ff8f33' fill-opacity='.7'/><rect x='-4' y='-40' width='8' height='13' rx='2' fill='#4c8a2a'/><path d='M-20 -6L-10 6H-30ZM20 -6L30 6H10Z' fill='#1a0f2e'/><path d='M-18 13Q0 28 18 13' stroke='#1a0f2e' stroke-width='4' fill='none' stroke-linecap='round'/></g>"}
function bat(x,y,k){return "<path transform='translate("+x+","+y+") scale("+k+")' d='M0 0Q-18 -14 -34 -4Q-24 -2 -20 6Q-16 0 -10 1Q-6 -5 0 4Q6 -5 10 1Q16 0 20 6Q24 -2 34 -4Q18 -14 0 0Z' fill='#05030a' fill-opacity='.7'/>"}
SCN.horror=function(a,t){return SW+"<g fill='#fff' fill-opacity='.035'><ellipse cx='90' cy='255' rx='130' ry='22'/><ellipse cx='290' cy='130' rx='110' ry='18'/></g><circle cx='305' cy='58' r='26' fill='#e9e4d8' fill-opacity='.09'/><path d='M62 320V228M62 262L32 238M62 246L90 216M62 282L40 264M90 216L98 196M32 238L24 218' stroke='#000' stroke-opacity='.6' stroke-width='3' fill='none' stroke-linecap='round'/><g fill='"+a+"'><ellipse cx='205' cy='185' rx='8' ry='4.5'/><ellipse cx='229' cy='185' rx='8' ry='4.5'/></g><g fill='#000'><circle cx='205' cy='185' r='2'/><circle cx='229' cy='185' r='2'/></g><path d='M0 0H95M0 0V95M0 0L66 66M34 0Q30 30 0 34M62 0Q56 56 0 62M90 0Q80 80 0 90' stroke='#fff' stroke-opacity='.13' fill='none'/><path d='M310 250l8 14-14-4 3 16' stroke='"+a+"' stroke-opacity='.45' stroke-width='3' fill='none' stroke-linecap='round'/></svg>"};
SCN.hallow=function(a,t){return SW+"<circle cx='310' cy='60' r='32' fill='#ffe9a8' fill-opacity='.14'/>"+bat(70,60,1)+bat(150,130,.7)+bat(330,170,.8)+pump(240,260,1)+pump(70,275,.7)+"<g fill='"+t+"' fill-opacity='.4'><circle cx='160' cy='40' r='2'/><circle cx='210' cy='95' r='1.6'/><circle cx='20' cy='160' r='1.8'/></g></svg>"};
SCN.xmas=function(a,t){return SW+tree(80,250,1)+tree(300,230,.8)+tree(210,95,.6)+flake(40,60,9)+flake(160,170,7)+flake(340,80,10)+flake(250,20,6)+flake(120,300,6)+"</svg>"};
SCN.newyear=function(a,t){return SW+burst(80,80,50,t)+burst(290,200,60,a)+burst(190,275,30,"#ffffff")+"<g fill='"+t+"' fill-opacity='.5'><circle cx='200' cy='60' r='2'/><circle cx='20' cy='210' r='2'/><circle cx='340' cy='40' r='2.4'/><circle cx='140' cy='170' r='1.6'/></g></svg>"};
SCN.bday=function(a,t){return SW+balloon(70,70,a)+balloon(300,110,t)+balloon(180,230,"#5ad1ff")+"<path d='M0 160Q50 130 100 160T200 160T300 160T400 160' stroke='"+t+"' stroke-opacity='.4' stroke-width='3' fill='none'/><g fill-opacity='.7'><rect x='120' y='40' width='9' height='4' fill='"+a+"' transform='rotate(30 124 42)'/><rect x='250' y='60' width='9' height='4' fill='"+t+"' transform='rotate(-40 254 62)'/><rect x='30' y='200' width='9' height='4' fill='#5ad1ff' transform='rotate(70 34 202)'/><rect x='330' y='260' width='9' height='4' fill='"+a+"' transform='rotate(15 334 262)'/><rect x='110' y='290' width='9' height='4' fill='"+t+"' transform='rotate(-20 114 292)'/></g></svg>"};
SCN.anniv=function(a,t){return SW+heart(70,70,1.6,a,.35)+heart(300,200,1.2,t,.3)+heart(190,270,.8,a,.3)+heart(220,60,.7,t,.3)+"<circle cx='300' cy='70' r='20' fill='none' stroke='"+t+"' stroke-opacity='.45' stroke-width='3'/><circle cx='322' cy='70' r='20' fill='none' stroke='"+t+"' stroke-opacity='.45' stroke-width='3'/>"+burst(90,240,14,t)+"</svg>"};
SCN.pond=function(a,t){var q=function(cx,cy,r,o){var A=(o+25)*Math.PI/180,B=(o+335)*Math.PI/180;return "<path d='M"+cx+" "+cy+"L"+(cx+r*Math.cos(A)).toFixed(1)+" "+(cy+r*Math.sin(A)).toFixed(1)+"A"+r+" "+r+" 0 1 1 "+(cx+r*Math.cos(B)).toFixed(1)+" "+(cy+r*Math.sin(B)).toFixed(1)+"Z'/>"};return "<svg xmlns='http://www.w3.org/2000/svg' width='520' height='380'><g fill='none' stroke='#fff' stroke-opacity='.16'><circle cx='90' cy='300' r='22'/><circle cx='90' cy='300' r='40'/><circle cx='90' cy='300' r='58'/><circle cx='400' cy='110' r='18'/><circle cx='400' cy='110' r='36'/><circle cx='400' cy='110' r='54'/><circle cx='430' cy='320' r='14'/><circle cx='430' cy='320' r='30'/></g><g fill='#1f6b3e' fill-opacity='.85'>"+q(80,70,38,20)+q(200,260,30,110)+q(330,190,26,200)+q(450,50,22,60)+"</g><ellipse cx='270' cy='90' rx='15' ry='23' fill='#fbe98a' transform='rotate(35 270 90)'/><circle cx='258' cy='72' r='10' fill='#fbe98a'/><ellipse cx='251' cy='67' rx='3' ry='5' fill='#f0a868' transform='rotate(35 251 67)'/></svg>"};
var TH=document.createElement("style");document.head.appendChild(TH);
function mix(a,b,t){var x=parseInt(a.slice(1),16),y=parseInt(b.slice(1),16),r=Math.round((x>>16)*(1-t)+(y>>16)*t),g=Math.round(((x>>8)&255)*(1-t)+((y>>8)&255)*t),k=Math.round((x&255)*(1-t)+(y&255)*t);return "#"+((1<<24)+(r<<16)+(g<<8)+k).toString(16).slice(1)}
function rgba(h,a){var n=parseInt(h.slice(1),16);return "rgba("+(n>>16)+","+((n>>8)&255)+","+(n&255)+","+a+")"}
function lum(h){var n=parseInt(h.slice(1),16);return((n>>16)*.299+((n>>8)&255)*.587+(n&255)*.114)/255}
function applyTheme(){var T=S.theme,L=[],Z=[],bg=T.bg,sf=T.sf,ac=T.ac,tl=T.tl,sf2=mix(sf,bg,.5),ln=mix(sf,"#ffffff",.14),pt=lum(ac)>.55?"#0a0a0f":"#fff",ink=T.ink||"#f3ece0";
if(T.pat==="grid"){L.push("linear-gradient("+rgba(tl,.07)+" 1px,transparent 1px)","linear-gradient(90deg,"+rgba(tl,.07)+" 1px,transparent 1px)");Z.push("44px 44px","44px 44px")}
if(T.pat==="dots"){L.push("radial-gradient(rgba(255,255,255,.14) 1.5px,transparent 1.8px)");Z.push("26px 26px")}
if(T.pat==="stars"){L.push("radial-gradient(1.5px 1.5px at 20px 30px,#fff,transparent)","radial-gradient(1px 1px at 90px 80px,rgba(255,255,255,.7),transparent)","radial-gradient(2px 2px at 150px 20px,"+rgba(tl,.9)+",transparent)");Z.push("200px 140px","200px 140px","200px 140px")}
if(SCN[T.pat]){L.push("url(\"data:image/svg+xml,"+encodeURIComponent(SCN[T.pat](ac,tl))+"\")");Z.push(T.pat==="pond"?"520px 380px":"380px 320px")}
if(T.pat==="snow"){L.push("radial-gradient(3px 3px at 30px 40px,rgba(255,255,255,.85),transparent)","radial-gradient(2px 2px at 110px 110px,rgba(255,255,255,.65),transparent)","radial-gradient(4px 4px at 170px 20px,rgba(255,255,255,.5),transparent)");Z.push("220px 160px","220px 160px","220px 160px")}
if(T.pat==="confetti"){L.push("radial-gradient(4px 4px at 25px 35px,"+ac+",transparent)","radial-gradient(3px 3px at 100px 90px,"+tl+",transparent)","radial-gradient(3px 3px at 160px 25px,#5ad1ff,transparent)","radial-gradient(4px 4px at 60px 130px,#ffffff,transparent)");Z.push("200px 160px","200px 160px","200px 160px","200px 160px")}
if(T.pat==="lines"){L.push("repeating-linear-gradient(0deg,rgba(255,255,255,.035) 0 1px,transparent 1px 3px)");Z.push("auto")}
L.push("radial-gradient(900px 480px at 50% -10%,"+rgba(tl,.13)+",transparent 65%)","radial-gradient(700px 400px at 105% 105%,"+rgba(ac,.22)+",transparent 60%)");Z.push("auto","auto");
if(T.img){var d=rgba(bg,T.dim/100);L.push("linear-gradient("+d+","+d+")","url(\""+T.img+"\")");Z.push("auto","cover")}
TH.textContent=":root{--bg:"+bg+";--sf:"+sf+";--ac:"+ac+";--tl:"+tl+";--ln:"+ln+";--wn:"+tl+";--ink:"+ink+";--mut:"+mix(ink,bg,.35)+"}body:not(.pop){background-color:"+bg+";background-image:"+L.join(",")+";background-size:"+Z.join(",")+";background-position:center;background-attachment:fixed}nav{background:"+rgba(bg,.92)+"}.box{background:linear-gradient(180deg,"+sf+","+sf2+");border-color:"+ln+";border-left-color:"+rgba(ac,.7)+"}button{background:"+sf+"}button.on,button.pri{background:linear-gradient("+mix(ac,"#ffffff",.15)+","+mix(ac,"#000000",.25)+");color:"+pt+";border-color:"+mix(ac,"#ffffff",.3)+";box-shadow:0 0 14px "+rgba(ac,.45)+"}nav::before,.stage::before{color:"+pt+"}input,textarea,select{background:"+mix(bg,sf,.4)+"}.stage{background:radial-gradient(ellipse 75% 60% at 50% -5%,rgba(255,255,255,.18),transparent 65%),radial-gradient(circle at 0% 55%,"+rgba(ac,.4)+",transparent 48%),radial-gradient(circle at 100% 55%,"+rgba(tl,.26)+",transparent 48%),radial-gradient(circle,rgba(255,255,255,.08) 1px,transparent 1.6px) 0 0/22px 22px,linear-gradient(180deg,"+mix(sf,"#ffffff",.06)+" 0%,"+mix(sf,bg,.5)+" 55%,"+mix(bg,"#000000",.4)+" 100%)}body.pop .stage{background:none}.hero h1{background:linear-gradient("+mix(tl,"#ffffff",.5)+","+tl+");-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 0 14px "+rgba(ac,.5)+")}";
}
var saveT=null;
function shareTheme(){if(!isHost()||!S.room)return;clearTimeout(saveT);saveT=setTimeout(function(){var t=Object.assign({},S.theme);delete t.img;rpc("set_theme",{p_room:S.room.id,p_theme:t})},700)}
var profT=null;
function saveProfileSoon(){if(S.guest||!sb)return;clearTimeout(profT);profT=setTimeout(function(){var t=Object.assign({},S.theme);delete t.img;sb.rpc("save_profile",{p_name:S.acctName||null,p_theme:t})},1200)}
function localTheme(){try{ls("hs_theme",JSON.stringify(Object.assign({},S.theme,{img:""})))}catch(e){}saveProfileSoon()}
function loadTheme(){try{var d=JSON.parse(ls("hs_theme")||"null");if(d)S.theme=Object.assign(S.theme,d)}catch(e){}}
var lastShared="";
function syncTheme(){var t=S.room&&S.room.theme;if(!t||isHost())return;var j=JSON.stringify(t);if(j!==lastShared){lastShared=j;S.theme=Object.assign({},S.theme,t);applyTheme()}}

/* ---------- card look ---------- */
var INK=["#17172b","#1d3f9c","#b3261e","#116b33","#5b2a9e","#000000"];
var INKN=["Midnight","Blue","Red","Green","Purple","Black"],FONTN=["Marker","Brush","Handwritten","Casual","Rock Salt"];
var PREF={f:-1,k:-1};
function loadPref(){try{var d=JSON.parse(ls("hs_ink")||"null");if(d){PREF.f=d.f>=0&&d.f<5?d.f|0:-1;PREF.k=d.k>=0&&d.k<INK.length?d.k|0:-1}}catch(e){}}
function savePref(){ls("hs_ink",JSON.stringify(PREF))}
function cardAttrs(f,k,r,na){if(PREF.f>=0)f=PREF.f;if(PREF.k>=0)k=PREF.k;return " class=\"play f"+(f|0)+(na?" na":"")+"\" style=\"color:"+INK[k|0]+";transform:rotate("+(+r||0)+"deg)\""}
function fit(){document.querySelectorAll(".play:not(.mini)").forEach(function(card){var ct=card.querySelector(".ct");if(!ct)return;
  card.style.removeProperty("--lh");ct.style.fontSize="";ct.style.marginTop="0";
  var base=parseFloat(getComputedStyle(ct).fontSize),ft=parseFloat(getComputedStyle(card).getPropertyValue("--ft"))||56;
  ct.style.display="none";var H=card.offsetHeight;ct.style.display="";
  var sc=1,n=0,lh=23,av;
  function apply(){lh=Math.max(12,Math.round(23*sc));card.style.setProperty("--lh",lh+"px");ct.style.fontSize=(base*sc)+"px";av=H-lh-ft}
  apply();while(ct.offsetHeight>av&&sc>.58&&n<30){sc-=.03;apply();n++}
  var l=Math.round(ct.offsetHeight/lh),room=Math.floor(av/lh);ct.style.marginTop=Math.max(0,Math.floor((room-l)/2))*lh+"px"})}

