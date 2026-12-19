/* Hot Seat: accounts, start screen, rules and privacy. Plain script, shares globals with the other files; keep the load order from index.html. */
/* ---------- accounts ---------- */
function setAuth(s){var u=s&&s.user;if(!u)return false;var was=S.uid;S.uid=u.id;S.user=u;S.guest=!!u.is_anonymous;
  if(!S.guest){var md=u.user_metadata||{};S.acctName=String(md.preferred_username||md.name||md.full_name||md.user_name||(u.email?u.email.split("@")[0]:"")||"").slice(0,40)}else S.acctName="";
  return !!was&&was!==u.id}
async function tryRecover(){var t=ls("hs_rec");if(!t||S.guest)return;ls("hs_rec",null);var r=await rpc("claim_owner_recovery",{p_token:t});if(r.ok){await loadAdmin();toast("Owner access restored.");render(true)}}
function recoverOpen(){var o=document.getElementById("recm");if(o)o.remove();var d=document.createElement("div");d.id="recm";d.className="repm";d.setAttribute("role","dialog");d.setAttribute("aria-modal","true");
 d.innerHTML="<div class=\"repb\"><b>Recover owner access</b><p class=\"mut\" style=\"margin:0\">This sends a one-time link to the owner's private inbox. Log in to Hot Seat with the account that should be Owner, then open the link in the email within 1 hour.</p><p id=\"rec_msg\" class=\"mut\" style=\"margin:0\" role=\"status\"></p><div class=\"row\"><button class=\"pri\" data-a=\"recsend\">Email me a recovery link</button><button data-a=\"recx\">Close</button></div></div>";document.body.appendChild(d)}
async function loadProfile(){if(S.guest){S.blocks=[];S.del=null;return}loadBlocks();loadDeletion();
  var r=await sb.from("profiles").select("*").eq("user_id",S.uid).maybeSingle();S.xp=(r.data&&r.data.xp)|0;
  if(r.error)return;
  if(r.data&&r.data.theme){S.theme=Object.assign(S.theme,r.data.theme,{img:S.theme.img||""});applyTheme();try{ls("hs_theme",JSON.stringify(Object.assign({},S.theme,{img:""})))}catch(e){}}
  else{var t=Object.assign({},S.theme);delete t.img;await sb.rpc("save_profile",{p_name:S.acctName||null,p_theme:t})}
  if(r.data&&r.data.avatar){var ca=cleanAv(r.data.avatar);if(ca){S.av=ca;ls("hs_av",JSON.stringify(ca))}}
  else if(ls("hs_av")){await sb.rpc("save_avatar",{p_avatar:S.av})}
  S.outfits=cleanSlots(r.data&&r.data.outfits);await loadCust();S.unl=[];loadGlobal();
  if(!S.start.name)S.start.name=(r.data&&r.data.name)||S.acctName;
  if(!S.draft.name)S.draft.name=(r.data&&r.data.name)||S.acctName}
async function loginTwitch(){
  try{sessionStorage.removeItem("hs_twretry")}catch(e){}
  ls("hs_pending_code",S.start.code||"");ls("hs_pending_mod",S.start.mod||"");
  var o={provider:"twitch",options:{redirectTo:base()}},r;
  if(S.guest){r=await sb.auth.linkIdentity(o);if(r.error)r=await sb.auth.signInWithOAuth(o)}
  else r=await sb.auth.signInWithOAuth(o);
  if(r&&r.error)toast(r.error.message||"Could not start Twitch login")}
async function loginEmail(){
  var em=(($("#em")||{}).value||"").trim();if(!/^\S+@\S+\.\S+$/.test(em))return toast("Enter a valid email address");
  ls("hs_pending_code",S.start.code||"");ls("hs_pending_mod",S.start.mod||"");
  var eo={emailRedirectTo:base()},r;
  if(S.guest){r=await sb.auth.updateUser({email:em},eo);if(r.error&&/already|registered|exists/i.test(r.error.message))r=await sb.auth.signInWithOtp({email:em,options:Object.assign({shouldCreateUser:false},eo)})}
  else r=await sb.auth.signInWithOtp({email:em,options:eo});
  if(r.error)return toast(r.error.message);
  S.sent=em;render(true)}
async function logout(){
  await sb.auth.signOut();ls("hs_achseen",null);achSeen={};ls("hs_room",null);ls("hs_theme",null);ls("hs_av",null);S.av=cleanAv(AVD);S.avSet=false;S.charOpen=false;S.outfits=[null,null,null];S.cust=[];S.title="";S.ach=null;S.unl=[];S.stand=null;S.comm=null;S.glob={xp:0,per:100,level:1};S.gseen=false;
  var n=await sb.auth.signInAnonymously();if(n.error){S.err="Could not reset: "+n.error.message;render(true);return}
  setAuth(n.data.session);S.showLogin=false;S.sent="";S.start.name="";S.draft.name="";leaveRoom("")}

/* ---------- start ---------- */
function popBoot(){document.title="Hot Seat Music";document.body.className="mpop";var nav=$("#nav");if(nav){nav.innerHTML="";nav.className=""}var app=$("#app"),sig="",last=0;
  function O(){try{var o=window.opener;if(o&&!o.closed&&o.MU&&typeof o.player==="function")return o}catch(e){}return null}
  function gone(){app.innerHTML="<div class=\"hero\"><h2>Music player</h2><p class=\"mut\">The Hot Seat page it controls is closed. Close this window and pop the player out again from the Stream tab.</p></div>"}
  function sync(){var o=O();if(!o){if(sig!=="gone"){sig="gone";gone()}return}
    var m=o.MU,ns=JSON.stringify([m.play,m.i,m.sh,m.rp,m.open,m.off,m.blocked,m.none,o.PL.map(function(x){return x.art||""}),o.VOL.u,o.VOL.m,o.TH.textContent.length]);
    if(ns!==sig){sig=ns;if(TH.textContent!==o.TH.textContent)TH.textContent=o.TH.textContent;app.innerHTML=o.player()}
    var a=m.a,d=o.muDur(),sk=$("#mu-seek");if(sk&&document.activeElement!==sk){var sv=d&&a?Math.round(a.currentTime/d*1000):0;sk.value=sv;sk.style.setProperty("--p",(sv/1000).toFixed(4))}
    var c=$("#mu-cur");if(c&&a)c.textContent=o.fmt(a.currentTime);var t=$("#mu-dur");if(t)t.textContent=o.fmtD(d)}
  document.addEventListener("click",function(e){e.stopImmediatePropagation();var b=e.target.closest&&e.target.closest("button");if(!b)return;var o=O();if(!o)return;var a=b.dataset.a;if(!a||a==="mpop")return;try{o.act(a,b.dataset.id,b)}catch(err){}setTimeout(sync,60)},true);
  document.addEventListener("input",function(e){e.stopImmediatePropagation();var t=e.target,o=O();if(!o||!t.dataset)return;
    if(t.type==="range")t.style.setProperty("--p",((t.value-t.min)/((t.max-t.min)||1)).toFixed(4));
    if(t.dataset.mseek){var ma=o.MU.a,md=o.muDur();if(ma&&md)ma.currentTime=+t.value/1000*md}
    else if(t.dataset.vol){o.VOL[t.dataset.vol]=+t.value;o.saveVol();o.muApply();var vv=$("#vv-"+t.dataset.vol);if(vv)vv.textContent=t.value+"%"}},true);
  sync();setInterval(sync,250)}


/* ---------- rules and privacy ---------- */
var LEGAL_UPDATED="December 6, 2026";
var LEGAL={
rules:{t:"Rules & Terms",h:"<h2>Community Rules &amp; Terms of Use</h2><p class=\"mut\">Last updated "+LEGAL_UPDATED+"</p>"+
"<h3>1. Welcome</h3><p>Hot Seat is a game where viewers send questions to streamers. By using it you agree to these rules. There is no minimum age to play Hot Seat. If you sign in with a service like Twitch, that service has its own age rules, and they still apply to your account there.</p>"+
"<h3>2. Be respectful</h3><p>Treat other players, moderators and streamers with respect. Everyone is here to have a good time.</p>"+
"<h3>3. Streamers look after their own community</h3><p>The streamer who hosts a room is its community leader. They decide what is welcome in their room and community. They can remove cards, remove people, and ban people from their community. If something bothers you, tell the streamer or a moderator in the room first.</p>"+
"<h3>4. Keep it legal</h3><p>Everything you send or upload must stay within the law. That covers cards, drawings, names, and custom outfits and mounts. You may not use Hot Seat for:</p><ul><li>Threats of violence or harm to anyone</li><li>Nudity or sexually explicit material</li><li>Content that shows or promotes serious harm, or anything else that is illegal</li><li>Sharing other people's private information</li><li>Scams, malware, or spam</li><li>Pictures or art you do not have the right to use</li></ul>"+
"<h3>5. Your uploads and cards</h3><p>You keep ownership of what you make. By sending a card or uploading an item you give us permission to show it in rooms and on streams, and to store it while it is needed to run the game. Upload only art you made or have permission to use.</p>"+
"<h3>6. Reporting</h3><p>You can report cards, players and custom items from inside the game. Reports go to the Hot Seat team, who look at them as soon as they can. We focus on content that breaks the law or section 4.</p>"+
"<h3>7. What we may do</h3><p>We may remove content, pull uploaded items, and suspend or ban accounts. For serious things we may act without warning. If your account is restricted you can appeal from the start screen, and we will review it.</p>"+
"<h3>8. Accounts</h3><p>Logging in is optional. Guests can play, but guest progress can be lost. Keep your login safe. You are responsible for what happens on your account.</p>"+
"<h3>9. The fine print</h3><p>Hot Seat is provided as is and may change or stop at any time. We do not control what other players send, and to the extent the law allows we are not responsible for it or for losses from using the game.</p>"+
"<h3>10. Changes</h3><p>We may update these rules. If you keep using Hot Seat after a change, you accept the new version.</p>"},
privacy:{t:"Privacy",h:"<h2>Privacy Policy</h2><p class=\"mut\">Last updated "+LEGAL_UPDATED+"</p>"+
"<h3>What we collect</h3><ul><li><b>If you choose to log in:</b> your email address and/or your Twitch name. That is the only personal information we ask for. Logging in is optional, and guests can play without giving us either.</li><li><b>What you make in the game:</b> the display name you type, your character, cards, drawings, uploaded outfits and mounts, XP and levels, and your settings and theme.</li><li><b>Basic technical data:</b> our service providers may log things like your IP address and device type to keep the game running and secure. A sign-in token is stored on your device so you stay signed in.</li></ul>"+
"<h3>How we use it</h3><p>To run the game, show your cards and character in rooms and on streams, save your progress, keep the community safe (reports, suspensions, bans and appeals), and answer you when you contact us. We do not sell your information and we do not show ads.</p>"+
"<h3>Who can see it</h3><ul><li>The streamer, their moderators and the people in a room can see your display name, character and cards. Cards that go on stream are public to the stream's viewers.</li><li>If you send a card anonymously, your name is hidden from viewers, but the streamer, moderators and the Hot Seat team can still see who sent it.</li></ul>"+
"<h3>Services we rely on</h3><p>Supabase (database and login), Vercel (hosting), Twitch (only if you choose to log in with it), Google Fonts and jsDelivr (to load fonts and code). These providers process data to run their services under their own policies.</p>"+
"<h3>How long we keep it</h3><ul><li>Rooms and the cards sent in them are deleted when the room closes.</li><li>Your account details, character, XP and uploaded items are kept until you ask us to delete them.</li><li>Reports, bans and appeals are kept for as long as we need them to keep the community safe.</li></ul>"+
"<h3>Your choices</h3><p>You can ask to see or delete the data we hold about you. Use <b>Contact us</b> in the game and choose \"My data\". We never ask for your email to answer you, and we reply inside the game.</p>"+
"<h3>Children</h3><p>Anyone can play Hot Seat, at any age. We collect as little as we can, and guests do not need to give us anything. A parent or guardian can ask us to delete a child's data at any time with Contact us, and players can delete their own account in Settings.</p>"+
"<h3>Security</h3><p>We take reasonable steps to protect your information, but no online service is completely secure.</p>"+
"<h3>Changes</h3><p>We may update this policy. The date above shows the latest version.</p>"}};
function legalLinks(){return "<p class=\"mut\" style=\"text-align:center;margin-top:20px\"><button data-a=\"legal\" data-id=\"rules\">Rules</button> <button data-a=\"legal\" data-id=\"privacy\">Privacy</button> <button data-a=\"contact\">Contact us</button></p>"}
function legalOpen(w){if(!LEGAL[w])w="rules";var o=document.getElementById("legal");if(o)o.remove();var d=document.createElement("div");d.id="legal";d.className="legal";d.setAttribute("role","dialog");d.setAttribute("aria-modal","true");d.setAttribute("aria-label",LEGAL[w].t);
 d.innerHTML="<div class=\"lg-in\"><div class=\"lg-top\"><button data-a=\"legal\" data-id=\"rules\" class=\""+(w==="rules"?"on":"")+"\" aria-pressed=\""+(w==="rules")+"\">Rules</button><button data-a=\"legal\" data-id=\"privacy\" class=\""+(w==="privacy"?"on":"")+"\" aria-pressed=\""+(w==="privacy")+"\">Privacy</button><button data-a=\"contact\">Contact us</button><span style=\"flex:1\"></span><button class=\"pri\" data-a=\"legalx\">Close</button></div>"+LEGAL[w].h+"</div>";document.body.appendChild(d);d.scrollTop=0;try{history.replaceState(null,"","#"+w)}catch(e){}}
function legalClose(){var o=document.getElementById("legal");if(o)o.remove();if(/^#(rules|privacy)$/.test(location.hash)){try{history.replaceState(null,"",base())}catch(e){}}}

