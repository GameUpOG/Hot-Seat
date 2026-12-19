/* Hot Seat: Twitch chat cards and chat votes. Plain script, shares globals with the other files; keep the load order from index.html. */
/* ---------- twitch chat cards: the host's open page listens to chat, nothing to install ---------- */
var TW={ws:null,ch:ls("hs_twitch")||"",want:false,st:"off",n:0,help:0,retry:0,t:null,note:""};
var TWDEF={ask:"ask",anon:"askanon",help:"askhelp",wyr:"wyr"};
function twWord(v){v=String(v||"").trim().toLowerCase().replace(/^!+/,"");return /^[a-z0-9_]{2,25}$/.test(v)?v:""}
function twCmds(){var o={};try{o=JSON.parse(ls("hs_twcmd")||"{}")||{}}catch(e){}return {ask:twWord(o.ask)||TWDEF.ask,anon:twWord(o.anon)||TWDEF.anon,help:twWord(o.help)||TWDEF.help,wyr:twWord(o.wyr)||TWDEF.wyr}}
TW.cmd=twCmds();TW.d=null;
function twHelp(){var c=TW.cmd;return "Ask the streamer anything! Type !"+c.ask+" followed by your question to send a card. Type !"+c.anon+" followed by your question to send it without your name on stream. Cards can be up to 300 characters, and the streamer picks which ones get shown. For Would You Rather, type !"+c.wyr+" followed by two options split with a | (like: !"+c.wyr+" pizza | tacos)."}
function twChan(v){v=String(v||"").trim().toLowerCase().replace(/^https?:\/\/(www\.)?twitch\.tv\//,"").replace(/^#/,"").replace(/[\/?].*$/,"");return /^[a-z0-9_]{3,25}$/.test(v)?v:""}
function twStatus(){
  if(TW.st==="off")return "Not connected.";
  if(TW.st==="connecting")return "Connecting to #"+TW.ch+"…";
  if(TW.st==="retry")return "Lost the connection. Reconnecting…";
  if(TW.st==="error")return "Could not connect. Check the channel name and try again.";
  return "Listening to #"+TW.ch+". Cards from chat: "+TW.n+(TW.help?" · !"+TW.cmd.help+" requests: "+TW.help:"")+(TW.note?" · "+TW.note:"")}
function twShow(){var e=$("#twst");if(e)e.textContent=twStatus()}
function twStart(ch){twStop(true);TW.ch=ch;ls("hs_twitch",ch);ls("hs_twauto","1");TW.want=true;TW.retry=0;TW.n=0;TW.help=0;TW.note="";twOpen()}
function twStop(keep){TW.want=false;clearTimeout(TW.t);if(TW.ws){try{TW.ws.onclose=null;TW.ws.close()}catch(e){}TW.ws=null}TW.st="off";if(!keep){ls("hs_twauto",null);twShow()}}
function twOpen(){
  if(!TW.want)return;TW.st="connecting";twShow();var ws;
  try{ws=new WebSocket("wss://irc-ws.chat.twitch.tv:443")}catch(e){TW.st="error";twShow();return}
  TW.ws=ws;
  ws.onopen=function(){ws.send("CAP REQ :twitch.tv/tags twitch.tv/commands");ws.send("PASS SCHMOOPIIE");ws.send("NICK justinfan"+(10000+Math.floor(Math.random()*80000)));ws.send("JOIN #"+TW.ch)};
  ws.onmessage=function(ev){String(ev.data).split("\r\n").forEach(twLine)};
  ws.onclose=function(){TW.ws=null;if(!TW.want)return;TW.st="retry";twShow();TW.retry++;TW.t=setTimeout(twOpen,Math.min(30000,1500*Math.pow(2,Math.min(TW.retry,5))))};
  ws.onerror=function(){}}
function twLine(line){
  if(!line||!TW.ws)return;
  if(line.indexOf("PING")===0){try{TW.ws.send("PONG :tmi.twitch.tv")}catch(e){}return}
  if(/ ROOMSTATE #| 366 | JOIN #/.test(line)&&TW.st!=="on"){TW.st="on";TW.retry=0;twShow()}
  var m=line.match(/^(?:@(\S+) )?:([^! ]+)![^ ]+ PRIVMSG #\S+ :([\s\S]*)$/);if(!m)return;
  var tags={};(m[1]||"").split(";").forEach(function(x){var i=x.indexOf("=");if(i>0)tags[x.slice(0,i)]=x.slice(i+1)});
  var name=String(tags["display-name"]||m[2]).replace(/\\s/g," ").slice(0,25),text=m[3];
  if(text.indexOf("\u0001ACTION")===0)return;
  var tm=text.match(/^!([a-z0-9_]+)(?![a-z0-9_])\s*([\s\S]*)$/i);if(!tm)return;
  var word=tm[1].toLowerCase(),cm=TW.cmd;
  if(/^(a|b|c|1|2|3)$/.test(word)&&!tm[2].trim()){twVote(tags["user-id"]||("n:"+name.toLowerCase()),{a:0,"1":0,b:1,"2":1,c:2,"3":2}[word]);return}
  if(word===cm.help){TW.help++;twShow();return}
  if(word===cm.wyr){if(!S.room||!isHost())return;var wp=wyrParse(tm[2]);if(!wp)return;
    sb.rpc("host_submit_wyr",{p_room:S.room.id,p_a:wp[0],p_b:wp[1],p_name:name}).then(function(r){if(r.error)TW.note="a chat option failed: "+r.error.message;else if(r.data&&r.data.ok){TW.w=(TW.w||0)+1;TW.note="";wyrLoad(true)}twShow()});return}
  if(word!==cm.ask&&word!==cm.anon)return;
  var body=tm[2].trim();if(!body||!S.room||!isHost())return;
  var anonC=word===cm.anon,cargs={p_room:S.room.id,p_body:body,p_name:name,p_anon:anonC};if(!anonC&&!TW.noav)cargs.p_avatar=twAvatar(name);
  sb.rpc("host_submit_card",cargs).then(function(r0){if(r0.error&&cargs.p_avatar&&/p_avatar|function|schema cache/i.test(r0.error.message||"")){TW.noav=true;delete cargs.p_avatar;return sb.rpc("host_submit_card",cargs)}return r0}).then(function(r){
    if(r.error)TW.note="a chat card failed: "+r.error.message;
    else if(r.data&&r.data.ok){TW.n++;TW.note=""}
    else if(r.data&&r.data.reason==="paused")TW.note="questions are paused, so chat cards are ignored";
    twShow()})}
function pickFace(b,r){var ok=["Friendly","Cheerful","Cool","Sweet","Bright","Winged","Wink","Smirk","Laughing","Silly","Surprised"],l=[];HSA.FACES[b].forEach(function(fc,i){if(ok.indexOf(fc.name)>-1)l.push(i)});return l[Math.floor(r*l.length)]||0}
function twAvatar(name){var h=2166136261,nm=String(name||"chat").toLowerCase();for(var i=0;i<nm.length;i++){h^=nm.charCodeAt(i);h=Math.imul(h,16777619)>>>0}
  function rnd(){h=(Math.imul(h,1664525)+1013904223)>>>0;return h/4294967296}
  function pick(l){return l[Math.floor(rnd()*l.length)]}
  function basic(sl){return HSA.ITEMS[sl].filter(function(i){return !PERK[sl+":"+i.id]&&!HSA.SETOF[sl+":"+i.id]&&lockLv(sl,i.id)===1})}
  var a0b=rnd()<.5?"m":"f",a={b:a0b,s:Math.floor(rnd()*HSA.SKINS.length),h:Math.floor(rnd()*8),f:pickFace(a0b,rnd()),e:{},m:null,tw:1};
  ["hair","shirt","pants","shoes"].forEach(function(sl){var l=basic(sl);if(l.length)a.e[sl]=pick(l).id});
  if(rnd()<.35){var hl=basic("hat");if(hl.length)a.e.hat=pick(hl).id}
  return a}
function wyrParse(t){t=String(t||"").trim();var m=t.split(/\s*\|\s*/);if(m.length<2)m=t.split(/\s+or\s+/i);if(m.length<2)return null;var a=m[0].replace(/^(would you rather|wyr)\s*/i,"").trim(),b=m.slice(1).join(" ").trim();return a&&b?[a.slice(0,80),b.slice(0,80)]:null}
function wyrLoad(force){if(!S.room||!isHost()||S.room.mode!=="wyr")return;if(S.wqBusy)return;S.wqBusy=true;sb.rpc("host_wyr_list",{p_room:S.room.id}).then(function(r){S.wqBusy=false;if(r.error||!Array.isArray(r.data))return;var sig=JSON.stringify(r.data.map(function(x){return x.id+x.st}));S.wq=r.data;if(sig!==S.wqSig){S.wqSig=sig;var ae=document.activeElement;if(force||!(ae&&/^(INPUT|TEXTAREA)$/.test(ae.tagName)))render(true)}},function(){S.wqBusy=false})}
setInterval(function(){if(document.hidden)return;wyrLoad(false)},5000);
function wyrQueue(){var q=S.wq||[];var h="<h2>Suggested by chat</h2><div class=\"box\">";
  if(!q.length)return h+"<p class=\"mut\">Nothing yet. Chat can type <b>!"+esc(TW.cmd.wyr)+" option one | option two</b>"+(S.room.submissions_open?"":" (new submissions are paused)")+", and viewers in the room can suggest pairs from their own page.</p></div>";
  h+="<div class=\"row\"><span class=\"mut\">"+q.length+" waiting</span><button data-a=\"wyrclr\">Clear all</button></div>";
  q.forEach(function(x){var bad=x.st==="filtered";h+="<div class=\"row\" style=\"margin-top:8px;align-items:center;gap:6px\"><div style=\"flex:1;min-width:0\"><b>"+esc(x.a)+"</b> <span class=\"mut\">or</span> <b>"+esc(x.b)+"</b><div class=\"mut\" style=\"font-size:.85em\">"+esc(x.name)+(x.src==="twitch"?" · chat":"")+(bad?" · caught by your word filter":"")+"</div></div>"+(S.room.poll&&!pollEnded(S.room.poll)?"":"<button class=\"pri\" data-a=\"wyrgo\" data-id=\""+esc(x.id)+"\">Start</button>")+"<button data-a=\"wyrno\" data-id=\""+esc(x.id)+"\" aria-label=\"Dismiss\">\u00d7</button></div>"});
  return h+"</div>"}
function wyrNextBtn(){var n=(S.wq||[]).filter(function(x){return x.st==="pending"}).length;return "<button class=\"mbtn\" data-a=\"wyrnext\""+(n&&!(S.room.poll&&!pollEnded(S.room.poll))?"":" disabled")+">"+NEXTIC+"<span>Chat pick"+(n?" ("+n+")":"")+"</span></button>"}
function wyrForm(){var d=S.wsub||{a:"",b:""};return "<div class=\"box\"><b>Suggest a pair</b><p class=\"mut\">Send two options for the host to pick from.</p><input id=\"sa\" maxlength=\"80\" placeholder=\"Option A\" value=\""+esc(d.a)+"\"><input id=\"sb2\" maxlength=\"80\" placeholder=\"Option B\" value=\""+esc(d.b)+"\" style=\"margin-top:6px\"><button class=\"pri\" data-a=\"wyrsend\" style=\"margin-top:8px\""+(S.room.submissions_open?"":" disabled")+">Send</button>"+(S.room.submissions_open?"":"<p class=\"mut\">The host has paused new suggestions.</p>")+"</div>"}
function twVote(uid,ch){var p=S.room&&S.room.poll;if(!p||!isHost()||pollEnded(p))return;if(ch>=(p.kind==="ttl"?3:2))return;if(!TW.pv||TW.pv.id!==p.id)TW.pv={id:p.id,v:{},sent:""};TW.pv.v[uid]=ch;clearTimeout(TW.pt);TW.pt=setTimeout(twPush,700)}
async function twPush(force){var q=TW.pv,p=S.room&&S.room.poll;if(!q||!p||p.id!==q.id||(!force&&pollEnded(p))||!sb)return;if(p.kind==="ttl"){var cc=[0,0,0];Object.keys(q.v).forEach(function(k){var j=q.v[k];if(j>=0&&j<3)cc[j]++});var sg2="t"+cc.join(",");if(sg2===q.sent)return;q.sent=sg2;var r2=await sb.rpc("host_chat_ttl",{p_room:S.room.id,p_poll:p.id,p_a:cc[0],p_b:cc[1],p_c:cc[2]});if(r2.error){q.sent="";if(!TW.pnote){TW.pnote=1;toast("Chat votes need the latest database update.")}}return}var a=0,b=0;Object.keys(q.v).forEach(function(k){if(q.v[k]===0)a++;else b++});var sg=a+","+b;if(sg===q.sent)return;q.sent=sg;var r=await sb.rpc("host_chat_votes",{p_room:S.room.id,p_poll:p.id,p_a:a,p_b:b});if(r.error){q.sent="";if(!TW.pnote){TW.pnote=1;toast("Chat votes need the latest database update.")}}}
setInterval(function(){var p=S.room&&S.room.poll;if(!p||!p.end||p.closed||!isHost()||S.pcl===p.id)return;if(Date.now()>=p.end+400){S.pcl=p.id;var rm0=S.room.id;twPush(true).then(function(){sb.rpc("host_close_poll",{p_room:rm0})})}},500);
function twBox(){var on=TW.want,c=TW.d||TW.cmd;
  function ci(k,l){return "<label class=\"mut\" style=\"flex:1;min-width:110px\">"+l+"<input id=\"twc-"+k+"\" data-twc=\""+k+"\" maxlength=\"26\" autocapitalize=\"off\" autocomplete=\"off\" aria-label=\""+l+" command\" placeholder=\"!"+TWDEF[k]+"\" value=\"!"+esc(c[k])+"\"></label>"}
  return "<h2>Twitch chat</h2><div class=\"box\"><p class=\"mut\">Chatters type <b>!"+esc(TW.cmd.ask)+"</b> or <b>!"+esc(TW.cmd.anon)+"</b> and their message becomes a card. During a Would You Rather poll they vote with <b>!a</b> or <b>!b</b>. In Two Truths and a Lie they vote with <b>!1</b>, <b>!2</b> or <b>!3</b>. Keep this page open while you stream.</p><div class=\"row\"><input id=\"twch\" placeholder=\"Your Twitch channel name\" maxlength=\"60\" autocapitalize=\"off\" autocomplete=\"off\" value=\""+esc(TW.ch)+"\"><button data-a=\"twgo\" class=\""+(on?"":"pri")+"\">"+(on?"Disconnect":"Connect")+"</button></div><div class=\"mut\" id=\"twst\">"+esc(twStatus())+"</div><details style=\"margin-top:10px\""+(TW.d?" open":"")+"><summary>Chat commands</summary><p class=\"mut\">Pick your own words if these clash with another bot or command. Letters, numbers and underscores only.</p><div class=\"row\">"+ci("ask","Question")+ci("anon","Anonymous question")+ci("help","Help")+ci("wyr","Would you rather")+"</div><div class=\"row\"><button data-a=\"twcmd\" class=\"pri\">Save commands</button><button data-a=\"twdef\">Reset to default</button></div></details><details style=\"margin-top:10px\"><summary>Help message for your chat</summary><p class=\"mut\">Twitch only lets bots post in chat, so add this as a custom <b>!"+esc(TW.cmd.help)+"</b> command in Nightbot, StreamElements or a similar bot.</p><textarea readonly rows=\"4\" aria-label=\"Help message\">"+esc(twHelp())+"</textarea><div class=\"row\"><button data-a=\"copy\">Copy message</button></div></details></div>"}

