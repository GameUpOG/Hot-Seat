/* Hot Seat: tutorials and the settings screen. Plain script, shares globals with the other files; keep the load order from index.html. */
/* ---------- tutorials ---------- */
var GUIDES={
 tour:{host:1,t:"Host tour",d:"The basics of running a room.",steps:[
  {t:"Invite people",go:{view:"room"},b:"Share the <b>5-letter code</b> or press <b>Copy invite link</b>."},
  {t:"Moderate",go:{view:"mod"},b:"New cards wait here. <b>Remove</b> drops one, and the <b>Accepting questions</b> switch pauses new ones. Add banned or censored words under <b>Word filters</b>."},
  {t:"Go on stream",go:{view:"overlay"},b:"<b>Show next card</b> picks a random card, and <b>Turn over</b> reveals it. The clapping hands give applause and bonus XP. <b>Pop out stream window</b> is the clean view to capture."},
  {t:"Modes",go:{view:"room"},b:"Switch between Hot Seat, Would You Rather, Two Truths and a Lie, Speed Round and Trivia from the mode list. Chat plays along on Twitch."},
  {t:"Wrap up",go:{view:"room"},b:"<b>Stream recap, close room</b> shows everyone the awards and best cards. Rooms also close on their own after 30 minutes away."}]},
 obs:{host:1,t:"OBS setup",d:"Add the stream view as a Browser Source.",steps:[
  {t:"Copy the link",go:{set:"obs"},b:"In <b>Settings → OBS</b>, press <b>Copy OBS link</b>. Keep it private, because anyone with it sees your stream view."},
  {t:"Add it to OBS",go:{set:"obs"},b:"Add a <b>Browser</b> source, paste the link into <b>URL</b>, and use the width and height shown on that page."},
  {t:"Test",go:{view:"overlay"},b:"Press <b>Show next card</b> and check it appears. No Browser Source? Use <b>Window Capture</b> on the pop-out window."}]},
 twitch:{host:1,t:"Twitch chat",d:"Let chat send cards and vote.",steps:[
  {t:"Connect",go:{set:"room"},b:"In <b>Settings → Room → Twitch chat</b>, enter your channel and press <b>Connect</b>. It says <b>Listening</b> when ready."},
  {t:"Commands",go:{set:"room"},b:"Chat sends cards with <b>!ask</b> or <b>!askanon</b>, and votes with <b>!a</b> <b>!b</b> or <b>!1</b> <b>!2</b> <b>!3</b>. You can rename the card commands. Copy the help message into Nightbot or StreamElements."},
  {t:"Keep the page open",b:"Chat only works while this page is open and connected. Chat cards go through your word filters like any other."}]},
 comm:{host:1,t:"Your community",d:"XP, levels and rewards.",steps:[
  {t:"XP",go:{set:"community"},b:"Logged-in players earn XP in your community for sending cards, getting shown and getting applause. Guests can't keep XP."},
  {t:"Tune it",go:{set:"community"},b:"Change the XP amounts, level size and level names in <b>Settings → Community</b>."},
  {t:"Rewards and bans",go:{set:"community"},b:"Unlock your custom items at a level or give them as gifts. <b>Kick</b> removes someone for now, and <b>Ban</b> keeps them out of all your rooms."}]},
 mods:{mod:1,t:"Moderator guide",d:"Keeping the pile clean.",steps:[
  {t:"Waiting cards",go:{view:"mod"},b:"The <b>Next card</b> box shows what goes on stream next. <b>Skip</b> picks another, <b>Remove</b> deletes one, and <b>Reveal sender</b> shows who sent an anonymous card."},
  {t:"Filters and drawings",go:{view:"mod"},b:"A banned word keeps a card out, and you can restore it under <b>Caught by filter</b>. A censored word is masked. Check any drawings before they go on stream."},
  {t:"Bans",go:{view:"mod"},b:"<b>Ban sender</b> blocks that account from rejoining. Only the host can ban moderators."}]},
 play:{t:"How to play",d:"Quick start for players.",steps:[
  {t:"Join",b:"Use the streamer's invite link, or enter the 5-letter code and your name."},
  {t:"Play along",go:{view:"viewer"},b:"Send a card (300 characters, anonymous if you like) and vote when the host runs a poll. Cards go one at a time, so wait for the button countdown."},
  {t:"Keep your progress",b:"Guests can always play. Log in from the cog to keep your character and XP on every device."}]}
};
function guideGo(g){var st=GUIDES[g.id].steps[g.i];if(!st||!st.go||!S.room)return;if(st.go.set?!stabs().some(function(x){return x[0]===st.go.set}):allowed().indexOf(st.go.view)<0)return;S.charOpen=false;
  if(st.go.set){S.setOpen=true;S.stab=st.go.set}else{S.setOpen=false;S.view=st.go.view}render(true)}
function guideRender(){var e=$("#guide");if(!e)return;document.body.classList.toggle("guiding",!!S.guide);
  if(!S.guide){e.innerHTML="";return}
  var G=GUIDES[S.guide.id],n=G.steps.length,i=S.guide.i,st=G.steps[i],last=i===n-1;
  e.innerHTML='<div class="gs" role="dialog" aria-label="'+esc(G.t)+'"><div class="row"><b>'+esc(G.t)+'</b><span class="mut">Step '+(i+1)+' of '+n+'</span><button data-a="gclose" aria-label="Close tutorial" style="margin-left:auto">✕</button></div><div class="gdots">'+G.steps.map(function(x,k){return '<i'+(k===i?' class="on"':'')+'></i>'}).join("")+'</div><h3>'+esc(st.t)+'</h3><p>'+st.b+'</p><div class="row"><button data-a="gprev"'+(i?'':' disabled')+'>Back</button><button class="pri" data-a="gnext">'+(last?'Done':'Next')+'</button></div></div>'}
function tutView(){var host=!S.room||isHost();
  return '<div class="box"><b>Tutorials</b><p class="mut">Step-by-step guides that take you to the real screens.'+(host&&!S.room?' Host a game first to follow along on them.':'')+'</p></div>'+Object.keys(GUIDES).filter(function(k){var g=GUIDES[k];return g.host?host:g.mod?isStaff():true}).map(function(k){var g=GUIDES[k];return '<div class="box"><div class="row"><div><b>'+g.t+'</b><div class="mut">'+g.d+' '+g.steps.length+' steps</div></div><button class="pri" data-a="gstart" data-id="'+k+'">Start</button></div></div>'}).join("")}

/* ---------- settings screen ---------- */
function patchNew(){return PATCHES.length>0&&ls("hs_pv")!==PATCHES[0].v}
function patchView(){var h="<div class=\"box\"><b>Patch notes</b><p class=\"mut\">You are playing Hot Seat "+esc(APP_VER)+".</p></div>";
 if(!PATCHES.length)return h+"<div class=\"box\"><p class=\"mut\" style=\"margin:0\">This is the base game, so there is nothing to list yet. What changes in each update will show up here, and a red dot will appear on the settings cog when there is something new to read.</p></div>";
 return h+PATCHES.slice(0,3).map(function(x){return "<div class=\"box\"><div class=\"row\"><b style=\"flex:1\">"+esc(x.v)+(x.title?" · "+esc(x.title):"")+"</b><span class=\"mut\">"+esc(x.date||"")+"</span></div><ul>"+(x.notes||[]).map(function(n){return "<li>"+esc(n)+"</li>"}).join("")+"</ul></div>"}).join("")}
function stabs(){var t=[["sound","Sound"]],h=S.room&&isHost();if(h){t.push(["room","Room"]);t.push(["community","Community"]);t.push(["look","Appearance"])}t.push(["cards","Card text"]);if(h)t.push(["obs","OBS"]);t.push(["account","Account"]);if(!S.guest)t.push(["ach","Achievements"]);t.push(["tutorial","Tutorial"]);t.push(["patch","Patch notes"+(patchNew()?" <span class=\"pdot\" aria-label=\"new\"></span>":"")]);return t}
function acctInfo(){if(S.guest)return loginPanel();var u=S.user||{},pv=(u.app_metadata&&u.app_metadata.provider)||"",em=u.email||"";
  return "<div class=\"box\"><b>Account</b><p>Name: <b>"+esc(S.acctName||"Not set")+"</b></p>"+(pv?"<p class=\"mut\">Signed in with "+esc(pv==="twitch"?"Twitch":pv==="email"?"email":pv)+(em?" ("+esc(em)+")":"")+"</p>":"")+"<p class=\"mut\">Your theme and character are saved to this account. XP and levels belong to each streamer community, and you see yours on the Ask tab.</p><div class=\"row\"><button data-a=\"logout\">Log out</button></div></div>"+blockList()+saveBox()+delBox()}
function roomSet(){var r=S.room;function tg(a,on,t,d){return "<div class=\"box\"><div class=\"row\"><b>"+t+"</b><button data-a=\""+a+"\" aria-pressed=\""+on+"\" class=\""+(on?"on":"")+"\">"+(on?"On":"Off")+"</button></div><p class=\"mut\">"+d+"</p></div>"}
  return tg("ra",r.allow_art!==false,"Let players draw on their cards",r.allow_art!==false?"Players can decorate the front and back of a card. Moderators and you see every drawing before it goes on stream.":"Drawing is off. Cards go through as plain text.")+tg("rl",!!r.require_login,"Require login to join and ask",r.require_login?"Guests are blocked. Everyone logs in with Twitch or email first, so a ban follows their account.":"Guests can play. Turn this on if you want everyone to log in.")
  +tg("sa",r.show_avatars!==false,"Show avatars on cards",r.show_avatars!==false?"Each card shows the character of whoever sent it. Anonymous cards show a mystery stand-in.":"Cards show no characters.")
  +tg("cc",!!r.allow_creator_content,"Allow other creators' content","Lets cards, themes and other items made by community creators be used in this room. Saved now, and takes effect when creator content is added to the game.")
  +cdBox()+"<div class=\"box\"><b>Room lifetime</b><p class=\"mut\">Your room stays open while this page is open. If this page is closed for 30 minutes, the room closes and its cards are deleted. Being idle never closes it.</p></div>"+twBox()}
function settingsView(){var t=stabs();if(!t.some(function(x){return x[0]===S.stab}))S.stab=t[0][0];
  var body=S.stab==="account"?acctInfo():S.stab==="ach"?achView():S.stab==="look"?themeView():S.stab==="tutorial"?tutView():S.stab==="patch"?patchView():S.stab==="obs"?obsSet():S.stab==="cards"?inkView():S.stab==="sound"?soundView():S.stab==="community"?commView():roomSet();
  return "<div class=\"row\"><h2 style=\"margin:0;flex:1\">Settings</h2><button data-a=\"sdone\" aria-label=\"Close settings\">Close ✕</button></div><div class=\"stabs\">"+t.map(function(x){return "<button data-a=\"stab\" data-id=\""+x[0]+"\" class=\""+(S.stab===x[0]?"on":"")+"\">"+x[1]+"</button>"}).join("")+"</div>"+body}

