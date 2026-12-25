/* Hot Seat: character screen, locks, unlocks, outfits. Plain script, shares globals with the other files; keep the load order from index.html. */

var AVD={b:"m",s:3,h:0,f:0,e:{hair:"short",shirt:"redtee",pants:"jeans",shoes:"sneak"},m:null};
function clampI(v,max){v=parseInt(v,10);return isNaN(v)?0:Math.max(0,Math.min(max,v))}
var CP=/^[0-9a-f-]{36}\/[0-9a-f-]{36}\.png$/,CURL=CFG.url+"/storage/v1/object/public/creations/",PULLED={};
S.cust=[];S.outfits=[null,null,null];S.oslot=0;
function skinOrder(){var l=HSA.SKINS.map(function(c,i){var n=parseInt(c.slice(1),16);return [i,.3*(n>>16)+.59*((n>>8)&255)+.11*(n&255)]});l.sort(function(a,b){return b[1]-a[1]});return l.map(function(x){return x[0]})}
var REQSL=["shirt","pants","shoes"];
function cleanAv(a){if(!a||typeof a!=="object")return null;
  var o={b:a.b==="f"?"f":"m",s:clampI(a.s,HSA.SKINS.length-1),h:clampI(a.h,7),f:clampI(a.f,HSA.FACES.m.length-1),e:{},m:null},e=a.e&&typeof a.e==="object"?a.e:{};
  Object.keys(HSA.ITEMS).forEach(function(sl){var id=e[sl];if(id&&HSA.ITEMS[sl].some(function(i){return i.id===id}))o.e[sl]=id});
  if(["board","pad","horse","hover","saucer","donkey","bull","unicorn","carpet","dragon","dirtbike","car","rocket","buggy","brahmin","firework","pickup","siege","lantern","cannon","hoverbike","cart","airscrew"].indexOf(a.m)>-1)o.m=a.m;
  REQSL.forEach(function(sl){if(!o.e[sl])o.e[sl]=AVD.e[sl]});
  if(a.tw)o.tw=1;
  if(a.wa==="l"||a.wa==="b")o.wa=a.wa;
  if(typeof a.nt==="string"){var nt=a.nt.replace(/[<>&"\u0000-\u001f]/g,"").trim().slice(0,12);if(nt)o.nt=nt}
  if(typeof a.co==="string"&&CP.test(a.co))o.co=a.co;
  if(typeof a.cm==="string"&&CP.test(a.cm)){o.cm=a.cm;o.m=null}
  if(HSA.PETS.some(function(x){return x.id===a.p})){o.p=a.p;var pl=HSA.PALS[a.p];o.pc=clampI(a.pc,(pl?pl.a.length:HSA.PETC.length)-1);if(pl&&a.pd!=null)o.pd=clampI(a.pd,pl.b.length-1)}
  return o}
function avSVG(a,extra){a=cleanAv(a)||cleanAv(AVD);var o={skin:HSA.SKINS[a.s],hair:HSA.HAIRC[a.h],fem:a.b==="f",face:a.f,mount:a.m,facing:1,tw:a.tw?1:0,wa:a.wa||"r",nt:a.nt||"",co:a.co&&!PULLED[a.co]?CURL+a.co:null,cm:a.cm&&!PULLED[a.cm]?CURL+a.cm:null};for(var k in extra)o[k]=extra[k];return HSA.charSVG(a.e,o)}
function anonSVG(n,extra){var a=HSA.ANONLOOK[clampI(n,4)],o={skin:HSA.SKINS[a.s],hair:HSA.HAIRC[a.h],fem:a.b==="f",face:0,mount:null,facing:1};for(var k in extra)o[k]=extra[k];return HSA.charSVG(a.e,o)}
function anonBadge(n){return "<span class=\"av\">"+anonSVG(n,{vb:"56 -30 136 160"})+"</span>"}
function showAv(){return !S.room||S.room.show_avatars!==false}
function cardBadge(av,anon,aa){if(!showAv())return "";if(anon)return aa==null?"":anonBadge(aa);return avBadge(av)}
function avBadge(a){a=cleanAv(a);if(!a)return "";return "<span class=\"av\">"+avSVG(a,{mount:null,cm:null,vb:"56 -30 136 160"})+"</span>"+(a.p?"<span class=\"pet\">"+HSA.petSVG(a.p,a.pc,"",a.pd)+"</span>":"")}
var saveAvT=null;
function avChanged(){if(S.charOpen)stripLocked();S.avSet=true;if(!S.guest)ls("hs_av",JSON.stringify(S.av));clearTimeout(saveAvT);if(!S.guest&&sb)saveAvT=setTimeout(function(){sb.rpc("save_avatar",{p_avatar:S.av})},1000);render(true)}
var CSLOTS=[["all","All"],["look","Faces"],["face","Face gear"],["hair","Hair"],["hat","Hats"],["shirt","Shirts"],["coat","Coats"],["necklace","Necklaces"],["watch","Watches"],["pants","Pants"],["shoes","Shoes"],["pet","Pets"],["mount","Mounts"],["custom","Custom"]];
var CATW={look:"face faces expression",face:"face gear",hair:"hair hairstyle",hat:"hat hats cap",shirt:"shirt shirts top tee",coat:"coat coats jacket",necklace:"necklace necklaces neck chain",watch:"watch watches wrist",pants:"pants trousers legs",shoes:"shoes boots footwear",pet:"pet pets animal",mount:"mount mounts ride"};
var CVB={look:"66 16 118 118",hair:"40 -34 170 150",hat:"40 -34 170 150",face:"60 -10 130 130",shirt:"70 92 110 100",coat:"50 92 140 150",necklace:"70 92 110 100",watch:"70 100 90 80",pants:"70 150 110 100",shoes:"80 190 90 60"};
var RC={on:false,closed:false,scale:1,timers:[],data:null,preview:false};
function rcBack(){RC.timers.forEach(clearTimeout);RC.timers=[];var o=document.getElementById("recap");if(o)o.remove();var c=document.querySelector(".cf-box");if(c)c.remove();RC.on=false;RC.closed=false;RC.preview=false;RC.scale=1;S.screen="admin";render(true)}
function rcT(f,sec){RC.timers.push(setTimeout(f,sec*RC.scale*1000))}
function bigChar(av,key){var a=cleanAv(av);if(!a)return "";var st="";if(key){if(!S.bp||S.bp.k!==key)S.bp={k:key,t:Date.now()};var el=Date.now()-S.bp.t;if(el>=7000)return "";st=" style=\"animation-delay:-"+el+"ms\""}return "<div class=\"bigch\""+st+" aria-hidden=\"true\">"+avSVG(a)+"</div>"}
function rcCard(c){return "<div"+cardAttrs(c.f,c.k,c.r,!(c.av||c.aa!=null))+"><span class=\"ct\">"+esc(c.text)+"</span><div class=\"by\">Asked by "+esc(c.sender||"Anonymous")+"</div>"+cardBadge(c.av,c.aa!=null,c.aa)+"</div>"+bigChar(c.av)}
function xe(t){return String(t==null?"":t).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"}[c]})}
function wrapTxt(t,n,max){var w=String(t||"").replace(/\s+/g," ").trim().split(" "),L=[],c="";w.forEach(function(x){while(x.length>n){if(c){L.push(c);c=""}L.push(x.slice(0,n));x=x.slice(n)}if((c+" "+x).trim().length>n){L.push(c);c=x}else c=(c+" "+x).trim()});if(c)L.push(c);if(L.length>max){L=L.slice(0,max);L[max-1]=L[max-1].replace(/.{0,2}$/,"")+"…"}return L}
async function inlImgs(o){var m=o.match(/<image [^>]*href="https?:[^"]+"[^>]*\/>/g)||[],cache={};
  for(var i=0;i<m.length;i++){var tag=m[i],u=(tag.match(/href="([^"]+)"/)||[])[1];if(!u)continue;
    if(cache[u]===undefined){try{var r=await fetch(u,{mode:"cors"});if(!r.ok)throw 0;var bl=await r.blob();cache[u]=await new Promise(function(res,rej){var f=new FileReader();f.onload=function(){res(f.result)};f.onerror=rej;f.readAsDataURL(bl)})}catch(e){cache[u]=null}}
    o=o.split(tag).join(cache[u]?tag.replace(u,cache[u]):"")}
  return o}
function rcFig(av,cx,baseY,maxH,maxW,petH){var a=cleanAv(av)||cleanAv(AVD),sv=avSVG(a,{}),m=sv.match(/viewBox="([-\d.]+) ([-\d.]+) ([\d.]+) ([\d.]+)"/),vw=m?+m[3]:170,vh=m?+m[4]:284,k=Math.min(maxH/vh,maxW/vw),w=Math.round(vw*k),h=Math.round(vh*k),o;
  o=sv.replace("<svg ","<svg x=\""+Math.round(cx-w/2)+"\" y=\""+(baseY-h)+"\" width=\""+w+"\" height=\""+h+"\" preserveAspectRatio=\"xMidYMax meet\" ");
  if(a.p){var ph=petH,pw=Math.round(ph*120/92);o+=HSA.petSVG(a.p,a.pc,"",a.pd).replace("<svg ","<svg x=\""+Math.round(cx+w/2-pw*.25)+"\" y=\""+(baseY-ph)+"\" width=\""+pw+"\" height=\""+ph+"\" ")}
  return o}
async function rcImage(rc){var W=1080,H=1350,aw=(rc.awards||[]).slice().sort(function(a,b){return a.place-b.place}),cards=(rc.cards||[]).filter(function(c){return c.text}).slice(0,3);
  var host=(S.members||[]).filter(function(m){return m.role==="host"})[0],hn=rc.host||(host&&host.name?host.name:(isHost()?S.acctName:"")||""),date=new Date().toLocaleDateString(undefined,{month:"long",day:"numeric",year:"numeric"});
  var o="<svg xmlns=\"http://www.w3.org/2000/svg\" width=\""+W+"\" height=\""+H+"\" viewBox=\"0 0 "+W+" "+H+"\" font-family=\"system-ui,-apple-system,Segoe UI,Roboto,sans-serif\">"
   +"<defs><linearGradient id=\"bg\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#232f66\"/><stop offset=\".55\" stop-color=\"#141c46\"/><stop offset=\"1\" stop-color=\"#0a0d24\"/></linearGradient><linearGradient id=\"gd\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#f3cf6b\"/><stop offset=\"1\" stop-color=\"#b8862b\"/></linearGradient></defs>"
   +"<rect width=\""+W+"\" height=\""+H+"\" fill=\"url(#bg)\"/><rect x=\"22\" y=\"22\" width=\""+(W-44)+"\" height=\""+(H-44)+"\" rx=\"34\" fill=\"none\" stroke=\"#e8b94a\" stroke-width=\"6\"/><rect x=\"40\" y=\"40\" width=\""+(W-80)+"\" height=\""+(H-80)+"\" rx=\"24\" fill=\"none\" stroke=\"#d4152e\" stroke-width=\"3\"/>"
   +"<text x=\""+W/2+"\" y=\"150\" text-anchor=\"middle\" font-size=\"84\" font-weight=\"900\" letter-spacing=\"6\" fill=\"#fff\">STREAM RECAP</text>"
   +"<text x=\""+W/2+"\" y=\"205\" text-anchor=\"middle\" font-size=\"34\" fill=\"#e8b94a\" font-weight=\"700\">"+xe((hn?hn+" · ":"")+date)+"</text>";
  var hav=cleanAv(rc.hav)||(isHost()?cleanAv(S.av):null);
  if(hav)o+=rcFig(hav,W/2-10,388,166,150,52);
  // stats
  [[(rc.asked||0)+"","questions answered",300],[(rc.players||0)+"","players",780]].forEach(function(b){o+="<text x=\""+b[2]+"\" y=\"300\" text-anchor=\"middle\" font-size=\"84\" font-weight=\"900\" fill=\"#fff\">"+xe(b[0])+"</text><text x=\""+b[2]+"\" y=\"340\" text-anchor=\"middle\" font-size=\"28\" fill=\"#b8c2ff\">"+b[1]+"</text>"});
  // podium
  if(aw.length){o+="<text x=\""+W/2+"\" y=\"430\" text-anchor=\"middle\" font-size=\"36\" font-weight=\"800\" letter-spacing=\"3\" fill=\"#e8b94a\">TONIGHT'S STANDOUTS</text>";
    [[2,210,700,140],[1,540,670,180],[3,870,730,120]].forEach(function(sl){var w=aw.filter(function(x){return x.place===sl[0]})[0];if(!w)return;var a=cleanAv(w.av)||cleanAv(AVD),cx=sl[1],top=sl[2],bh=sl[3],ah=250,aw2=Math.round(ah*170/284);
      o+=rcFig(a,cx-20,top+30,250,250,70);
      o+="<rect x=\""+(cx-130)+"\" y=\""+(top+30)+"\" width=\"260\" height=\""+bh+"\" rx=\"16\" fill=\"url(#gd)\"/><text x=\""+cx+"\" y=\""+(top+30+58)+"\" text-anchor=\"middle\" font-size=\"56\" font-weight=\"900\" fill=\"#3a2a05\">"+sl[0]+"</text>"
       +"<text x=\""+cx+"\" y=\""+(top+30+bh+40)+"\" text-anchor=\"middle\" font-size=\"32\" font-weight=\"800\" fill=\"#fff\">"+xe(String(w.name||"").slice(0,16))+"</text>"
       +"<text x=\""+cx+"\" y=\""+(top+30+bh+76)+"\" text-anchor=\"middle\" font-size=\"25\" fill=\"#e8b94a\" font-weight=\"700\">"+xe(w.title)+"</text>"
       +"<text x=\""+cx+"\" y=\""+(top+30+bh+106)+"\" text-anchor=\"middle\" font-size=\"21\" fill=\"#b8c2ff\">"+xe(String(w.line||"").slice(0,30))+"</text>"})}
  // best questions
  var cy=aw.length?1042:420;
  if(cards.length){o+="<text x=\""+W/2+"\" y=\""+(cy-16)+"\" text-anchor=\"middle\" font-size=\"36\" font-weight=\"800\" letter-spacing=\"3\" fill=\"#e8b94a\">GREAT QUESTIONS</text>";
    var cw=296,gap=24,x0=(W-(cards.length*cw+(cards.length-1)*gap))/2,chh=aw.length?215:520,ls=aw.length?28:30;
    cards.forEach(function(c,i){var x=x0+i*(cw+gap),L=wrapTxt(c.text,22,aw.length?4:12);
      o+="<g transform=\"rotate("+((i-1)*1.6)+" "+(x+cw/2)+" "+(cy+chh/2)+")\"><rect x=\""+x+"\" y=\""+cy+"\" width=\""+cw+"\" height=\""+chh+"\" rx=\"10\" fill=\"#fffdf5\"/><rect x=\""+x+"\" y=\""+(cy+44)+"\" width=\""+cw+"\" height=\"3\" fill=\"#d4152e\" opacity=\".7\"/>";
      L.forEach(function(l,j){o+="<text x=\""+(x+18)+"\" y=\""+(cy+82+j*ls)+"\" font-size=\"22\" fill=\"#1c2733\" font-family=\"Georgia,serif\">"+xe(l)+"</text>"});
      o+="<text x=\""+(x+cw-14)+"\" y=\""+(cy+chh-12)+"\" text-anchor=\"end\" font-size=\"18\" fill=\"#5d6b73\">"+xe(c.sender?"Asked by "+String(c.sender).slice(0,16):"Anonymous")+"</text></g>"})}
  o+="<text x=\""+W/2+"\" y=\""+(H-62)+"\" text-anchor=\"middle\" font-size=\"32\" font-weight=\"900\" letter-spacing=\"5\" fill=\"#e8b94a\">HOT SEAT</text></svg>";
  o=await inlImgs(o);var img=new Image(),u="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(o);
  await new Promise(function(res,rej){img.onload=res;img.onerror=function(){rej(new Error("image"))};img.src=u});
  var c=document.createElement("canvas");c.width=W;c.height=H;c.getContext("2d").drawImage(img,0,0,W,H);return blobOf(c)}
async function rcShare(){if(!RC.data||RC.imgBusy)return;RC.imgBusy=true;try{var b=await rcImage(RC.data);if(!b)throw 0;var f=null;try{f=new File([b],"hot-seat-recap.png",{type:"image/png"})}catch(e){}
    if(f&&navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],title:"Hot Seat stream recap"});return}catch(e){if(e&&e.name==="AbortError")return}}
    var a=document.createElement("a");a.href=URL.createObjectURL(b);a.download="hot-seat-recap.png";document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},1500)}
  catch(e){toast("Couldn't make the recap image. Try again.")}finally{RC.imgBusy=false}}
function startRecap(rc){if(RC.on||!rc)return;RC.on=true;RC.data=rc;
  var aw=(rc.awards||[]).slice().sort(function(a,b){return a.place-b.place}),cards=(rc.cards||[]).slice(0,10),el=document.createElement("div");el.className="rc s-intro";el.id="recap";el.setAttribute("role","region");el.setAttribute("aria-label","Stream recap");
  var pod=[2,1,3].map(function(pl){var w=aw.filter(function(x){return x.place===pl})[0];if(!w)return "";var a=cleanAv(w.av)||cleanAv(AVD);
    return "<div class=\"rc-slot\" data-p=\""+pl+"\"><div class=\"rc-ch\">"+avSVG(a).replace("<svg ","<svg preserveAspectRatio=\"xMidYMax meet\" ")+"</div><div class=\"rc-block\"><span>"+pl+"</span><span class=\"rc-nm\">"+esc(w.name)+"</span></div></div>"}).join("");
  el.innerHTML="<div class=\"rc-top\"><div class=\"rc-title\">That's a wrap!</div><div class=\"rc-sub\">Thanks for hanging out</div></div><div class=\"rc-pod\">"+pod+"</div><div class=\"rc-show\"><div class=\"stage\"></div></div><div class=\"rc-end\"></div>";
  document.body.appendChild(el);
  if(!STREAM){var sw=document.createElement("div");sw.className="rcs";sw.innerHTML="<button class=\"pri\" data-a=\"rcshare\">Save recap image</button>";el.appendChild(sw)}
  if(RC.preview){var bk=document.createElement("button");bk.className="rc-back pri";bk.dataset.a="rcback";bk.textContent="Back to admin";el.appendChild(bk)}
  var top=el.querySelector(".rc-top"),t=0;
  function step(cls,pl){el.className="rc "+cls;if(pl){el.querySelectorAll(".rc-slot").forEach(function(sl){var on=+sl.dataset.p===pl;sl.classList.toggle("on",on);if(on)sl.classList.add("done")})}}
  function say(html){top.innerHTML=html}
  function spot(w){say("<div class=\"rc-aw-t\">"+w.title.split("").map(function(ch,i){return "<span style=\"animation-delay:"+(i*.045)+"s\">"+esc(ch)+"</span>"}).join("")+"</div><div class=\"rc-aw-n\">"+esc(w.name)+"</div><div class=\"rc-aw-l\">"+esc(w.line)+"</div>");step("s-spot",w.place);try{applause()}catch(e){}clapFx()}
  t=3;
  if(aw.length){rcT(function(){step("s-podium");say("<div class=\"rc-title\" style=\"font-size:1.6em\">Tonight's standouts</div><div class=\"rc-sub\">Let's hear it for…</div>")},t);t+=4.5;
    [3,2,1].forEach(function(pl){var w=aw.filter(function(x){return x.place===pl})[0];if(!w)return;rcT(function(){spot(w)},t);t+=7});}
  if(cards.length){cards.forEach(function(c,i){rcT(function(){step("s-show");say(i?"<div class=\"rc-sub\">From the hot seat</div>":"<div class=\"rc-title\" style=\"font-size:1.5em\">Great questions</div><div class=\"rc-sub\">From tonight's hot seat</div>");el.querySelector(".rc-show .stage").innerHTML=rcCard(c);fit()},t);t+=4.5})}
  var endAt=t;rcT(function(){step("s-end");say("<div class=\"rc-title\" style=\"font-size:1.7em\">Thanks for playing!</div><div class=\"rc-sub\">"+(rc.asked||0)+" questions · "+(rc.players||0)+" players</div>");el.querySelector(".rc-end").textContent="The room is closing.";el.querySelectorAll(".rc-slot").forEach(function(sl){sl.classList.add("done")})},endAt);
  rcT(function(){RC.closed=true;if(!RC.preview){try{hbStop()}catch(x){}}var e=el.querySelector(".rc-end");if(e)e.textContent="This room has closed. You can leave this page open or refresh to go back."},Math.max(60,endAt+3))}
S.admin=false;S.ms=null;S.cbans=[];S.lvn=[];S.stand=null;S.unl=[];S.comm=null;S.crew=[];S.rw={};S.glob={xp:0,per:100,level:1};
/* Global level needed for items built into the game. Anything not listed is level 1 (open to everyone).
   Add a line for each new item as we add it, as "slot:itemId":level. Slots: hair, hat, face, shirt, coat, necklace, watch, pants, shoes, pet, mount.
   Example:  "hat:crown":5, "pet:dragon":10, "mount:horse":3 */
var UNLOCK_AT={"hair:neonstreak":3,"hair:comet":5,"hat:helmet":3,"hat:antenna":5,"face:visor":3,"face:cybereye":5,"shirt:circuit":3,"shirt:astro":5,"coat:nebula":3,"coat:mech":5,"necklace:core":3,"necklace:halo":5,"watch:holo":3,"watch:gauntlet":5,"pants:neonlegs":3,"pants:cargo":5,"shoes:moon":3,"shoes:jet":5,"mount:hover":4,"mount:saucer":5,"hair:shaggy":7,"hair:sidebraid":9,"hat:cowboy":7,"hat:bowler":9,"face:bandana":7,"face:eyepatch":9,"shirt:plaid":7,"shirt:vest":9,"coat:poncho":7,"coat:duster":9,"necklace:neckerchief":7,"necklace:badge":9,"watch:pocketwatch":7,"watch:cuff":9,"pants:chaps":7,"pants:cowhide":9,"shoes:cowboyboot":7,"shoes:spurboot":9,"pet:fox":2,"pet:hamster":2,"pet:owl":3,"pet:penguin":3,"pet:turtle":4,"pet:dragon":8,"pet:alien":4,"pet:robot":5,"mount:donkey":6,"mount:dragon":10,"hair:uspatriot":19,"hair:usfire":21,"hat:ustop":19,"hat:uscap":21,"face:usface":19,"face:usshades":21,"shirt:usflag":19,"shirt:usfire":21,"coat:usbomber":19,"coat:ussam":21,"necklace:usmedal":19,"necklace:usbeads":21,"necklace:cross":5,"watch:usband":19,"watch:uscuff":21,"watch:vaultterm":19,"pants:usstripe":19,"pants:usjeans":21,"shoes:usred":19,"shoes:ustops":21,"mount:firework":11,"mount:pickup":12,"pet:husky":3,"pet:gift":7,"pet:jack":6,"pet:corgi":4,"pet:dalmatian":5,"pet:siamese":3,"pet:tuxedo":4,"pet:lop":3,"hair:dreads":17,"hair:tufts":17,"hat:scraphelm":17,"hat:hardhat":17,"face:gasmask":17,"face:goggles":17,"shirt:jumpsuit":17,"shirt:rag":17,"coat:leather":17,"coat:scrap":17,"necklace:bottlecap":17,"necklace:dogtags":17,"watch:wristcomp":17,"watch:bandage":17,"pants:patched":17,"pants:bunkpants":17,"shoes:combat":17,"mount:dirtbike":6,"mount:car":5,"mount:rocket":7,"mount:buggy":11,"mount:brahmin":12,"mount:bull":7,"hair:waves":11,"hair:crownbraid":13,"hat:knighthelm":11,"hat:hood":13,"hat:elfears":13,"face:wizbeard":11,"face:runepaint":13,"shirt:tunic":11,"shirt:mage":13,"coat:armor":11,"coat:cloak":13,"necklace:amulet":11,"necklace:leaf":13,"watch:bracer":11,"watch:runebangle":13,"pants:greaves":11,"pants:magetrou":13,"shoes:elfboot":11,"shoes:sabaton":13,"mount:unicorn":8,"mount:carpet":9,"hat:nightcap":25,"face:sleepmask":25,"shirt:pjtop":25,"shirt:pjstar":25,"coat:bathrobe":25,"pants:pjplaid":25,"pants:pjmoon":25,"shoes:slippers":25};
UNLOCK_AT["pet:falcon"]=21;UNLOCK_AT["mount:siege"]=21;UNLOCK_AT["pet:koi"]=23;UNLOCK_AT["mount:lantern"]=23;UNLOCK_AT["pet:monkey"]=23;UNLOCK_AT["mount:cannon"]=23;
UNLOCK_AT["hat:brainpan"]=24;UNLOCK_AT["shirt:zshirt"]=24;UNLOCK_AT["coat:zjacket"]=24;UNLOCK_AT["necklace:zbadge"]=24;UNLOCK_AT["watch:zcuff"]=24;UNLOCK_AT["pants:zpants"]=24;UNLOCK_AT["shoes:zshoe"]=24;UNLOCK_AT["face:zombieface"]=24;UNLOCK_AT["mount:cart"]=24;UNLOCK_AT["pet:wisp"]=24;["hat:steamtop","shirt:steamvest","coat:steamcoat","necklace:steamlocket","watch:steamgaunt","pants:steamtrou","shoes:steamboots","mount:airscrew","pet:loco"].forEach(function(k){UNLOCK_AT[k]=24});
UNLOCK_AT["hat:cyberhood"]=24;UNLOCK_AT["shirt:cybersuit"]=24;UNLOCK_AT["coat:neontrench"]=24;UNLOCK_AT["necklace:datachip"]=24;UNLOCK_AT["watch:holoband"]=24;UNLOCK_AT["pants:techcargo"]=24;UNLOCK_AT["shoes:neonkicks"]=24;UNLOCK_AT["mount:hoverbike"]=24;UNLOCK_AT["pet:dronepet"]=24;UNLOCK_AT["pet:jelly"]=24;UNLOCK_AT["pet:ramen"]=9;
["hat:knightplume","shirt:chainmail","coat:crusader","necklace:crestpend","watch:vambrace","pants:chausses","shoes:steelboot"].forEach(function(k){UNLOCK_AT[k]=21});["hat:kabuto","shirt:kosode","coat:haori","necklace:magatama","watch:kote","pants:hakama","shoes:geta","hat:tricorn","shirt:striper","coat:captain","necklace:doubloon","watch:compass","pants:breeches","shoes:buccaneer"].forEach(function(k){UNLOCK_AT[k]=23});
/* DLC packs: give an item a pack label (item.pack="name") and it is hidden from the picker, and cannot be worn from it, unless the player owns the pack.
   Admins see and wear everything. Owners wear pack items from level 1. Everyone still sees them on other players.
   Ownership comes from Steam: the Steam build sets window.HS_DLC=["pack"] (the web build has none). */
function dlcList(){if(Array.isArray(window.HS_DLC))return window.HS_DLC;try{var r=JSON.parse(ls("hs_dlc")||"[]");return Array.isArray(r)?r:[]}catch(e){return[]}}
function hasDlc(p){return !!S.admin||dlcList().indexOf(p)>-1}
function itemOf(sl,id){var l=sl==="pet"?HSA.PETS:sl==="mount"?HSA.MOUNTS:(HSA.ITEMS[sl]||[]);for(var i=0;i<l.length;i++)if(l[i].id===id)return l[i];return null}
function packOf(sl,id){var it=itemOf(sl,id);return it&&it.pack||""}
function dlcLocked(sl,id){var p=packOf(sl,id);return !!p&&!hasDlc(p)}
function hiddenItem(sl,id){return S.admin?false:(perkLocked(sl,id)||dlcLocked(sl,id))}
function lockLv(sl,id){return UNLOCK_AT[sl+":"+id]||1}
var PERK={"shirt:twitch":"twitch","shirt:steamhoodie":"steam"};
function hasTwitch(){var u=S.user;if(!u||S.guest)return false;var ids=u.identities||[],pv=(u.app_metadata&&u.app_metadata.providers)||[];return ids.some(function(i){return i.provider==="twitch"})||pv.indexOf("twitch")>-1}
function hasSteam(){return window.HS_STEAM===true||ls("hs_steam")==="1"}
function perkOk(k){return k==="twitch"?hasTwitch():k==="steam"?hasSteam():true}
function perkLocked(sl,id){var k=PERK[sl+":"+id];return !!k&&!perkOk(k)}
function lockWhy(sl,id){var k=PERK[sl+":"+id];return k==="twitch"?"Log in with Twitch or connect Twitch to unlock it.":k==="steam"?"Play on Steam to unlock it.":"It unlocks at global level "+lockLv(sl,id)+"."}
function isLocked(sl,id){return !S.admin&&!!id&&(perkLocked(sl,id)||dlcLocked(sl,id)||lockLv(sl,id)>(S.glob?S.glob.level:1))}
function seenKey(){return "hs_seen_"+(S.uid||"x")}
function seenSet(){if(!S._seen||S._seenFor!==S.uid){S._seenFor=S.uid;var r=ls(seenKey());try{S._seen=r?JSON.parse(r):null}catch(e){S._seen=null}}return S._seen}
function allKeys(){var o=[];Object.keys(HSA.ITEMS).forEach(function(sl){HSA.ITEMS[sl].forEach(function(i){o.push([sl,i.id])})});HSA.PETS.forEach(function(i){o.push(["pet",i.id])});HSA.MOUNTS.forEach(function(i){o.push(["mount",i.id])});return o}
function seenInit(){if(S.guest||!S.uid||seenSet())return;var m={};allKeys().forEach(function(k){if(lockLv(k[0],k[1])>1&&!isLocked(k[0],k[1]))m[k[0]+":"+k[1]]=1});S._seen=m;ls(seenKey(),JSON.stringify(m))}
function isNew(sl,id){if(S.guest||S.admin||!S.globLoaded||!id)return false;var m=seenSet();return !!m&&lockLv(sl,id)>1&&!isLocked(sl,id)&&!m[sl+":"+id]}
function catNew(t){if(t==="look"||t==="custom")return false;if(t==="all")return CSLOTS.some(function(x){return x[0]!=="all"&&catNew(x[0])});var l=t==="pet"?HSA.PETS:t==="mount"?HSA.MOUNTS:(HSA.ITEMS[t]||[]);return l.some(function(i){return isNew(t,i.id)})}
function markSeen(sl,id){if(!isNew(sl,id))return;S._seen[sl+":"+id]=1;ls(seenKey(),JSON.stringify(S._seen))}
function ndot(c){return "<i class=\"ndot"+(c?" "+c:"")+"\" role=\"img\" aria-label=\"New\"></i>"}
function lockTag(sl,id){if(!isLocked(sl,id))return "";var k=PERK[sl+":"+id];return "<span class=\"mut\">🔒 "+(k==="twitch"?"Twitch":k==="steam"?"Steam":"Level "+lockLv(sl,id))+"</span>"}
function stripLocked(){if(S.admin)return false;var a=S.av,ch=false;Object.keys(a.e||{}).forEach(function(sl){if(isLocked(sl,a.e[sl])){if(REQSL.indexOf(sl)>-1)a.e[sl]=AVD.e[sl];else delete a.e[sl];ch=true}});if(a.p&&isLocked("pet",a.p)){delete a.p;delete a.pc;ch=true}if(a.m&&isLocked("mount",a.m)){a.m=null;ch=true}return ch}
function avFix(){S.pv=null;if(!stripLocked())return;S.avSet=true;if(!S.guest)ls("hs_av",JSON.stringify(S.av));clearTimeout(saveAvT);if(!S.guest&&sb)saveAvT=setTimeout(function(){sb.rpc("save_avatar",{p_avatar:S.av})},400)}
function pvName(sl,id){var l=sl==="pet"?HSA.PETS:sl==="mount"?HSA.MOUNTS:(HSA.ITEMS[sl]||[]),x=l.filter(function(i){return i.id===id})[0];return x?x.name:id}
function pvToggle(sl,id){var v=S.pv=S.pv||{e:{}},on;if(sl==="pet"){on=v.p!==id;v.p=on?id:null}else if(sl==="mount"){on=v.m!==id;v.m=on?id:null}else{on=v.e[sl]!==id;if(on)v.e[sl]=id;else delete v.e[sl]}
  if(on)toast(pvName(sl,id)+": "+lockWhy(sl,id)+" Previewing it now.");render(true)}
function pvAv(){var a=S.av,v=S.pv;if(!v)return a;var o=JSON.parse(JSON.stringify(a));if(v.e)for(var k in v.e)o.e[k]=v.e[k];if(v.p){var pd=HSA.PETS.filter(function(x){return x.id===v.p})[0];o.p=v.p;o.pc=pd?pd.c:0;delete o.pd}if(v.m){o.m=v.m;o.cm=null}return o}
function pvBar(){var v=S.pv;if(!v)return "";var n=[];if(v.e)for(var k in v.e)n.push([pvName(k,v.e[k]),lockLv(k,v.e[k]),k,v.e[k]]);if(v.p)n.push([pvName("pet",v.p),lockLv("pet",v.p),"pet",v.p]);if(v.m)n.push([pvName("mount",v.m),lockLv("mount",v.m),"mount",v.m]);if(!n.length)return "";
  return "<div class=\"pvbar\" role=\"status\"><div><b>Previewing</b> "+n.map(function(x){return esc(x[0])+" <span class=\"mut\">("+(PERK[x[2]+":"+x[3]]?(PERK[x[2]+":"+x[3]]==="twitch"?"Twitch":"Steam"):"global level "+x[1])+")</span>"}).join(", ")+"<div class=\"mut\">Preview only. You can wear it once you unlock it.</div></div><button data-a=\"pvclear\">Clear</button></div>"}
function cthumb(kind,path){var a=S.av;return kind==="outfit"?avSVG({b:a.b,s:a.s,h:a.h,f:a.f,e:{hair:a.e.hair},m:null,co:path},{vb:"-40 -34 320 284"}):avSVG({b:a.b,s:a.s,h:a.h,f:a.f,e:{hair:a.e.hair},cm:path})}
async function loadGlobal(){if(S.guest||!sb)return;loadAch();sb.rpc("my_title").then(function(t){if(!t.error&&(t.data||"")!==(S.title||"")){S.title=t.data||"";if(S.setOpen)render(true)}});var g=await sb.rpc("global_standing");if(g.error||!g.data)return;var old=S.glob.level;S.glob=g.data;S.globLoaded=true;seenInit();if(S.gseen&&g.data.level>old)toast("Global level "+g.data.level+"! New items may be unlocked.");S.gseen=true;if(g.data.level!==old)render()}
var LVN=["Newcomer","Regular","Fan","Supporter","Superfan","Insider","VIP","Champion","Legend","Hall of Famer"];
function lvName(l,names){if(Array.isArray(names)&&names.length){var nm=names[0].name;for(var i=0;i<names.length;i++){if(l>=names[i].from)nm=names[i].name}return nm}return LVN[Math.min(LVN.length,Math.max(1,l))-1]}
function lvBanner(l,names){var o=document.getElementById("lvup");if(o)o.remove();var d=document.createElement("div");d.id="lvup";d.className="lvup";d.setAttribute("role","status");d.innerHTML="<b>Level up!</b>Level "+l+" · "+esc(lvName(l,names));document.body.appendChild(d);try{applause()}catch(e){}try{clapFx()}catch(e){}setTimeout(function(){d.remove()},4600)}
async function loadStanding(){if(!S.room||S.guest||!sb)return;var ac=await sb.rpc("community_active",{p_owner:S.room.host_id});if(!ac.error&&ac.data===false){S.stand=null;S.standFor=S.room.host_id;return}var r=await sb.rpc("community_standing",{p_owner:S.room.host_id});if(r.error||!r.data)return;
  var ch=JSON.stringify(r.data)!==JSON.stringify(S.stand);if(S.stand&&S.standFor===S.room.host_id&&r.data.level>S.stand.level&&!isHost())lvBanner(r.data.level,r.data.names);S.stand=r.data;S.standFor=S.room.host_id;
  await loadGlobal();
  var u=await sb.from("unlocks").select("kind,path,name,owner,source").order("created_at");if(!u.error&&Array.isArray(u.data)){var uc=JSON.stringify(u.data)!==JSON.stringify(S.unl);S.unl=u.data;ch=ch||uc}
  if(ch)render()}
function standBox(){if(!S.room)return "";
  if(S.guest)return "<div class=\"box\"><b>Community XP</b><p class=\"mut\">Log in to earn XP and unlock rewards in this community.</p></div>";
  var st=S.stand;if(!st)return "";var inl=st.xp%st.per,pc=Math.round(inl/st.per*100),rw=st.rewards||[],nxt=rw.filter(function(x){return !x.gift&&x.level>st.level})[0];
  return "<div class=\"box\"><div class=\"row\"><b style=\"flex:1\">"+esc(st.name)+"</b><span>Level "+st.level+" · "+esc(lvName(st.level,st.names))+"</span></div><div class=\"xpbar\" role=\"progressbar\" aria-valuemin=\"0\" aria-valuemax=\""+st.per+"\" aria-valuenow=\""+inl+"\" aria-label=\"Progress to level "+(st.level+1)+"\"><i style=\"width:"+pc+"%\"></i></div><p class=\"mut\" style=\"margin:0\">Global level "+S.glob.level+" · "+inl+" / "+st.per+" XP to community level "+(st.level+1)+(nxt?" · Next reward: "+esc(nxt.name)+" at level "+nxt.level:"")+"</p>"+
   (rw.length?"<details class=\"fl\" data-keep=\"ropen\""+(S.ropen?" open":"")+"><summary>Rewards ("+rw.length+")</summary>"+rw.map(function(x){return "<div class=\"item\"><div>"+esc(x.name)+" <span class=\"mut\">("+x.kind+")</span></div><span class=\"mut\">"+(x.got?"Yours ✓":x.gift?"Gift only":"Level "+x.level)+"</span></div>"}).join("")+"</details>":"")+"</div>"}
async function loadComm(){if(S.guest||!sb)return;var a=await sb.rpc("my_community"),b=await sb.from("community_rewards").select("item,level,gift_only"),c=await sb.rpc("community_members");
  if(!a.error){S.comm=a.data;S.lvn=(S.comm&&Array.isArray(S.comm.level_names)?S.comm.level_names:[]).map(function(x){return {from:x.from,name:x.name}})}if(!b.error){S.rw={};(b.data||[]).forEach(function(x){S.rw[x.item]=x})}if(!c.error)S.crew=c.data||[];var dq=await sb.rpc("community_banned");if(!dq.error)S.cbans=dq.data||[];await loadCust();if(S.setOpen&&S.stab==="community")render()}
function commNum(id,t,v,mn,mx){return "<label style=\"display:block;margin:8px 0\"><span class=\"mut\">"+t+"</span><input type=\"number\" inputmode=\"numeric\" id=\""+id+"\" min=\""+mn+"\" max=\""+mx+"\" value=\""+v+"\"></label>"}
function commView(){if(S.guest)return "<div class=\"box\"><b>Community</b><p class=\"mut\">Log in to run a community with XP, levels and rewards.</p></div>"+loginPanel();
  var c=S.comm;if(!c)return "<p class=\"mut\">Loading your community…</p>";
  var h="<div class=\"box\"><b>Your community</b><p class=\"mut\">Everyone who plays in any of your rooms shares one XP total and level here. Only logged-in players earn XP; guests can't keep it.</p><label style=\"display:block;margin:8px 0\"><span class=\"mut\">Community name</span><input id=\"cm_name\" maxlength=\"30\" value=\""+esc(c.name)+"\"></label>"
   +commNum("cm_sent","XP for sending a card",c.xp_sent,0,1000)+commNum("cm_shown","XP when a card goes on stream",c.xp_shown,0,1000)+commNum("cm_app","Applause booster: extra XP when you applaud a card",c.xp_applause,0,5000)+commNum("cm_per","XP needed for each level",c.xp_per_level,10,100000)
   +"<button class=\"pri\" data-a=\"csave\">Save community</button></div>";
  h+="<div class=\"box\"><b>Rewards</b><p class=\"mut\">Choose what your custom items do. Players who already unlocked an item keep it, even if you delete it later.</p>";
  if(!S.cust.length)h+="<p class=\"mut\">Upload a custom outfit or mount first (Customize, Custom tab). It will show up here.</p><div class=\"row\"><button data-a=\"setchar\">Edit character</button></div>";
  else h+=S.cust.map(function(it){var rw=S.rw[it.id],md=!rw?"none":rw.gift_only?"gift":"level";
    return "<div class=\"item\" data-rw=\""+it.id+"\"><div style=\"flex:1\"><b>"+esc(it.name)+"</b> <span class=\"mut\">"+it.kind+"</span></div><div class=\"row\"><select data-rwm aria-label=\"Reward type for "+esc(it.name)+"\"><option value=\"none\""+(md==="none"?" selected":"")+">Not a reward</option><option value=\"level\""+(md==="level"?" selected":"")+">Unlocks at a level</option><option value=\"gift\""+(md==="gift"?" selected":"")+">Gift only</option></select>"+(md==="level"?"<input type=\"number\" data-rwl min=\"2\" max=\"100\" value=\""+rw.level+"\" aria-label=\"Level\" style=\"width:80px\">":"")+"</div></div>"}).join("");
  h+="</div><div class=\"box\"><b>Gift an item</b><p class=\"mut\">Give any of your items to a player in your community. Good for competition prizes, and for gift-only items.</p>";
  if(!S.cust.length||!S.crew.length)h+="<p class=\"mut\">"+(!S.cust.length?"You need a custom item to gift. ":"")+(!S.crew.length?"Players appear here once they send a card in one of your rooms while logged in.":"")+"</p>";
  else h+="<select id=\"gf_item\" aria-label=\"Item to gift\">"+S.cust.map(function(it){return "<option value=\""+it.id+"\">"+esc(it.name)+"</option>"}).join("")+"</select><select id=\"gf_user\" aria-label=\"Player\">"+S.crew.map(function(m){return "<option value=\""+m.user_id+"\">"+esc(m.name)+" · Level "+m.level+" · "+m.xp+" XP</option>"}).join("")+"</select><button class=\"pri\" data-a=\"cgift\">Gift it</button>";
  h+="</div>"+lvnBox()+"<div class=\"box\"><b>Community members</b><p class=\"mut\">Kick removes someone from your rooms right now, and they can come back. Ban keeps them out of all your rooms.</p>";
  h+=S.crew.length?S.crew.map(function(m){return "<div class=\"item\"><div>"+esc(m.name)+" <span class=\"mut\">Level "+m.level+" · "+esc(lvName(m.level,S.comm&&S.comm.level_names))+"</span></div><div class=\"row\"><button data-a=\"ckick\" data-id=\""+m.user_id+"\" data-n=\""+esc(m.name)+"\">Kick</button><button data-a=\"cban\" data-id=\""+m.user_id+"\" data-n=\""+esc(m.name)+"\">Ban</button></div></div>"}).join(""):"<p class=\"mut\">Nobody yet.</p>";
  if(S.cbans.length)h+="<b>Banned</b>"+S.cbans.map(function(m){return "<div class=\"item\"><div>"+esc(m.name)+(m.reason?" <span class=\"mut\">"+esc(m.reason)+"</span>":"")+"</div><button data-a=\"cunban\" data-id=\""+m.user_id+"\">Unban</button></div>"}).join("");
  return h+"</div>"}
function lvnBox(){var L=S.lvn,h="<div class=\"box\"><b>Level names</b><p class=\"mut\">Name your levels. Each name starts at the level you pick and lasts until the next one starts. For example: 1 Noob, 2 Focused, 3 Expert. Or: 1 Noob, 5 Expert, which makes levels 1 to 4 Noob and 5 and up Expert.</p>";
  if(!L.length)return h+"<p class=\"mut\">Using the default names.</p><button data-a=\"lvadd\">Set my own names</button></div>";
  h+=L.map(function(x,i){var nx=L[i+1],rg=nx?(nx.from-1>x.from?"Levels "+x.from+"–"+(nx.from-1):"Level "+x.from):"Level "+x.from+" and up";
    return "<div class=\"item\"><div class=\"row\" style=\"flex:1;flex-wrap:wrap\"><label class=\"mut\">From level <input type=\"number\" inputmode=\"numeric\" data-lvf min=\"1\" max=\"1000\" value=\""+x.from+"\" style=\"width:80px\"></label><input data-lvn maxlength=\"20\" value=\""+esc(x.name)+"\" placeholder=\"Name\" aria-label=\"Level name\"></div><span class=\"mut\">"+rg+"</span><button data-a=\"lvdel\" data-id=\""+i+"\" aria-label=\"Remove this name\">×</button></div>"}).join("");
  return h+"<div class=\"row\" style=\"flex-wrap:wrap;margin-top:8px\"><button data-a=\"lvadd\">Add a name</button><button class=\"pri\" data-a=\"lvsave\">Save names</button><button data-a=\"lvreset\">Use defaults</button></div></div>"}
function lvRead(){var f=document.querySelectorAll("[data-lvf]"),n=document.querySelectorAll("[data-lvn]"),o=[];for(var i=0;i<f.length;i++)o.push({from:Math.max(1,Math.round(+f[i].value)||1),name:(n[i].value||"").trim()});if(o.length)S.lvn=o.sort(function(a,b){return a.from-b.from})}
function slotName(i){return (S.outfits[i]&&S.outfits[i].n)||"Outfit "+(i+1)}
function slotLbl(i){var sl=S.outfits[i];return esc(slotName(i))+(sl&&sl.a?"":" <small>(empty)</small>")}
function slotsBar(){var h="<div class=\"mut\">Outfit slots</div><div class=\"row\">",sl=S.outfits[S.oslot];
  for(var i=0;i<3;i++)h+="<button class=\"slotb"+(S.oslot===i?" on":"")+"\" data-a=\"oslot\" data-id=\""+i+"\" aria-pressed=\""+(S.oslot===i)+"\">"+slotLbl(i)+"</button>";
  return h+"</div><div class=\"row\"><input id=\"oname\" maxlength=\"20\" placeholder=\"Outfit "+(S.oslot+1)+"\" value=\""+esc((sl&&sl.n)||"")+"\" aria-label=\"Name this outfit slot\" style=\"flex:1;min-width:120px\"><button data-a=\"osave\">Save my look here</button>"+(sl&&sl.a?"<button data-a=\"oclr\">Empty</button>":"")+"</div>"+(S.guest?"<p class=\"mut\">Log in to keep your outfit slots after you close the page.</p>":"")}
function custPanel(){var a=S.av,h="<input type=\"file\" id=\"cfile\" accept=\"image/png,image/jpeg\" hidden>";
  if(S.guest)return h+"<p class=\"mut\">Log in to upload your own outfits and mounts.</p>";
  [["outfit","Custom outfits","640 × 568","Covers the body from the neck down. Hair, hats and faces still show on top. Take off the default shirts and pants so nothing peeks through."],["mount","Custom mounts","640 × 660","Sits behind your character, who stands on it. Mounts show in this editor."]].forEach(function(k){
    var list=S.cust.filter(function(x){return x.kind===k[0]});
    h+="<h3 style=\"margin:14px 0 6px\">"+k[1]+" ("+list.length+" of 5)</h3>";
    if(list.length)h+="<div class=\"cgrid\">"+list.map(function(it){var on=(k[0]==="outfit"?a.co:a.cm)===it.path,sv=k[0]==="outfit"?avSVG({b:a.b,s:a.s,h:a.h,f:a.f,e:{hair:a.e.hair},m:null,co:it.path},{vb:"-40 -34 320 284"}):avSVG({b:a.b,s:a.s,h:a.h,f:a.f,e:{hair:a.e.hair},cm:it.path});
      return "<div><button class=\"cchip"+(on?" on":"")+"\" data-a=\"cequip\" data-id=\""+it.id+"\" aria-pressed=\""+on+"\" title=\"Tap to wear or take off\">"+sv+esc(it.name)+"</button><div class=\"row\" style=\"justify-content:center;margin-top:4px\"><button data-a=\"cren\" data-id=\""+it.id+"\">Rename</button><button data-a=\"cdelc\" data-id=\""+it.id+"\">Delete</button></div></div>"}).join("")+"</div>";
    h+="<div class=\"row\"><button class=\"pri\" data-a=\"cup\" data-id=\""+k[0]+"\""+(list.length>=5?" disabled":"")+">Upload "+k[0]+"</button><button data-a=\"ctpl\" data-id=\""+k[0]+"\">Get template</button></div><p class=\"mut\">PNG with a transparent background, "+k[2]+". "+k[3]+"</p>"});
  var ul=S.unl.filter(function(u){return !PULLED[u.path]});
  if(ul.length)h+="<h3 style=\"margin:14px 0 6px\">Unlocked rewards ("+ul.length+")</h3><div class=\"cgrid\">"+ul.map(function(u){var on=(u.kind==="outfit"?a.co:a.cm)===u.path;return "<button class=\"cchip"+(on?" on":"")+"\" data-a=\"cequipu\" data-id=\""+u.path+"\" aria-pressed=\""+on+"\" title=\"Tap to wear or take off\">"+cthumb(u.kind,u.path)+esc(u.name)+(u.source==="gift"?" 🎁":"")+"</button>"}).join("")+"</div><p class=\"mut\">These came from community levels or gifts. They are yours to keep, even if their creator deletes them.</p>";
  return h+"<p class=\"mut\">Your items go live right away. Keep them friendly: reported items are pulled, and repeat offenders lose uploads.</p>"}
function loadCust(){if(S.guest||!sb)return Promise.resolve();return sb.from("custom_items").select("id,kind,name,path").eq("status","live").order("created_at").then(function(r){if(!r.error)S.cust=r.data||[]})}
function loadPulled(){if(!sb)return;sb.rpc("pulled_items").then(function(r){if(r.error||!Array.isArray(r.data))return;var m={};r.data.forEach(function(x){m[x]=1});var ch=Object.keys(m).sort().join()!==Object.keys(PULLED).sort().join();PULLED=m;if(ch)render(true)})}
var soT=null;
function saveOutfits(){clearTimeout(soT);if(S.guest||!sb)return;soT=setTimeout(function(){sb.rpc("save_outfits",{p_outfits:S.outfits})},700)}
function cleanSlots(x){var o=[null,null,null];if(Array.isArray(x))for(var i=0;i<3;i++){var v=x[i];if(v&&typeof v==="object")o[i]={n:String(v.n||"").slice(0,20),a:cleanAv(v.a)}}return o}
function blobOf(c){return new Promise(function(res){try{c.toBlob(function(b){res(b)},"image/png")}catch(e){res(null)}})}
/* Give a canvas's memory back right away (phones keep it around otherwise). */
function freeCanvas(c){if(c){c.width=0;c.height=0}}
/* One place for upload problems, so every failure says something clear and the busy flag always clears. */
function upFail(why){toast(why||"The upload did not work. Check your connection and try again.")}
function upMsg(e,fallback){var m=e&&e.message?String(e.message):"";return /fetch|network|failed to|load failed/i.test(m)?"The upload did not work. Check your connection and try again.":(m||fallback||"")}
async function custUpload(file){var kind=S.upKind==="mount"?"mount":"outfit",W=640,H=kind==="mount"?660:568;
  if(S.upBusy)return;if(S.guest)return toast("Log in to upload your own items.");
  if(S.cust.filter(function(x){return x.kind===kind}).length>=5)return toast("You already have 5 custom "+kind+"s. Delete one first.");
  if(file.size>12e6)return toast("That file is too big. Try one under 12 MB.");
  var bm=null,path=null,stored=false;
  S.upBusy=true;
  try{
    try{bm=await createImageBitmap(file)}catch(e){return upFail("That file could not be read as a picture.")}
    toast("Uploading\u2026");
    var blob=null,k=[1,.75,.6,.5];
    for(var i=0;i<k.length&&!blob;i++){
      var c=document.createElement("canvas");c.width=Math.round(W*k[i]);c.height=Math.round(H*k[i]);
      var cx=c.getContext("2d"),sc=Math.min(c.width/bm.width,c.height/bm.height);
      cx.drawImage(bm,(c.width-bm.width*sc)/2,(c.height-bm.height*sc)/2,bm.width*sc,bm.height*sc);
      var b=await blobOf(c);freeCanvas(c);if(b&&b.size<=400000)blob=b}
    bm.close();bm=null;
    if(!blob)return upFail("That picture is too detailed to upload. Try a simpler one.");
    path=S.uid+"/"+crypto.randomUUID()+".png";
    var up=await sb.storage.from("creations").upload(path,blob,{contentType:"image/png",upsert:false});blob=null;
    if(up.error){path=null;return upFail(upMsg(up.error,"Upload failed"))}
    stored=true;
    var nm=file.name.replace(/\.[^.]+$/,"").replace(/[_-]+/g," ").trim().slice(0,24)||("Custom "+kind),r2=await rpc("add_custom_item",{p_kind:kind,p_name:nm,p_path:path});
    if(!r2.ok){stored=false;try{await sb.storage.from("creations").remove([path])}catch(e){}return}
    stored=false;
    try{await loadCust()}catch(e){}
    if(kind==="outfit")S.av.co=path;else{S.av.cm=path;S.av.m=null}
    toast("Added! It's live now.");avChanged()
  }catch(e){upFail(upMsg(e))}
  finally{
    if(bm){try{bm.close()}catch(e){}}
    if(stored&&path){try{await sb.storage.from("creations").remove([path])}catch(e){}}
    S.upBusy=false}}
async function custTemplate(kind){var m=kind==="mount",W=640,H=m?660:568,a=S.av,
  svg=avSVG({b:a.b,s:a.s,h:a.h,f:a.f,e:{hair:a.e.hair},m:null},{vb:m?VBM_C:"-40 -34 320 284",co:null,cm:null}).replace("<svg ","<svg width=\""+W+"\" height=\""+H+"\" ");
  var img=new Image(),u=URL.createObjectURL(new Blob([svg],{type:"image/svg+xml"}));
  await new Promise(function(res){img.onload=res;img.onerror=res;img.src=u});
  var c=document.createElement("canvas");c.width=W;c.height=H;var cx=c.getContext("2d");
  cx.globalAlpha=.4;try{cx.drawImage(img,0,0,W,H)}catch(e){}cx.globalAlpha=1;URL.revokeObjectURL(u);img.onload=img.onerror=null;img.src="";
  cx.strokeStyle="#d62828";cx.fillStyle="#d62828";cx.lineWidth=2;cx.setLineDash([10,8]);cx.strokeRect(1,1,W-2,H-2);
  var ly=m?540:280;cx.beginPath();cx.moveTo(0,ly);cx.lineTo(W,ly);cx.stroke();cx.setLineDash([]);
  cx.font="bold 18px sans-serif";var tx=m?["MOUNT TEMPLATE  "+W+" x "+H,"Your character stands on the dashed line.","Draw the mount on a NEW layer.","Hide or delete this guide layer, then export a PNG."]:["OUTFIT TEMPLATE  "+W+" x "+H,"Draw from the dashed line (the neck) down.","Draw on a NEW layer. Hide or delete this guide layer,","then export a PNG with a transparent background."];
  tx.forEach(function(t,i){cx.fillText(t,12,26+i*24)});
  var b=await blobOf(c);freeCanvas(c);if(!b)return upFail("Could not make the template. Try again.");var al=document.createElement("a");al.href=URL.createObjectURL(b);al.download="hot-seat-"+kind+"-template.png";document.body.appendChild(al);al.click();setTimeout(function(){URL.revokeObjectURL(al.href);al.remove()},1500)}
var VBM_C="-40 -34 320 330";
function rptBtn(av,cid){var a=cleanAv(av);return a&&a.co?"<button data-a=\"rptc\" data-id=\""+cid+"\">Report outfit</button>":""}
function charTools(t){if(t==="custom"||t==="look")return"";
  var h="<div class=\"row\" style=\"flex-wrap:wrap\"><input id=\"cq\" type=\"search\" placeholder=\"Search items\u2026\" value=\""+esc(S.cq||"")+"\" aria-label=\"Search items\" style=\"flex:1;min-width:140px\">";
  if(t==="all")h+="<select id=\"ccat\" aria-label=\"Category\"><option value=\"\">All categories</option>"+CSLOTS.filter(function(x){return x[0]!=="all"&&x[0]!=="custom"}).map(function(x){return "<option value=\""+x[0]+"\""+(S.ccat===x[0]?" selected":"")+">"+x[1]+"</option>"}).join("")+"</select>";
  return h+"<label class=\"chk\"><input type=\"checkbox\" id=\"cown\""+(S.cown?" checked":"")+"> Only items I own</label></div>"}
function charGrid(t){
  var a=S.av,q=(S.cq||"").toLowerCase().trim().split(/\s+/).filter(Boolean),own=!!S.cown,all=t==="all";
  function thumb(e,x){return avSVG({b:a.b,s:a.s,h:a.h,f:a.f,e:e,m:null},x)}
  function okq(sl,name){if(!q.length)return true;var hay=(name+" "+(CATW[sl]||"")).toLowerCase();return q.every(function(w){return hay.indexOf(w)>-1})}
  function okown(sl,id){return !own||!isLocked(sl,id)}
  function gear(sl){return (HSA.ITEMS[sl]||[]).filter(function(it){return !hiddenItem(sl,it.id)&&okq(sl,it.name)&&okown(sl,it.id)}).map(function(it){var e={};e[sl]=it.id;var lk=isLocked(sl,it.id);return "<button class=\"cchip"+(a.e[sl]===it.id?" on":"")+(lk?" locked":"")+(S.pv&&S.pv.e&&S.pv.e[sl]===it.id?" pv":"")+"\" data-a=\"cslot\" data-slot=\""+sl+"\" data-id=\""+it.id+"\""+(lk?" aria-disabled=\"true\"":"")+">"+(isNew(sl,it.id)?ndot("nd-i"):"")+thumb(e,{vb:CVB[sl]})+it.name+lockTag(sl,it.id)+"</button>"}).join("")}
  function pets(){return HSA.PETS.filter(function(pt){return !hiddenItem("pet",pt.id)&&okq("pet",pt.name)&&okown("pet",pt.id)}).map(function(pt){var lk=isLocked("pet",pt.id);return "<button class=\"cchip"+(a.p===pt.id?" on":"")+(S.pv&&S.pv.p===pt.id?" pv":"")+(lk?" locked":"")+"\" data-a=\"cpet\" data-id=\""+pt.id+"\""+(lk?" aria-disabled=\"true\"":"")+">"+(isNew("pet",pt.id)?ndot("nd-i"):"")+"<span class=\"pet pth\">"+HSA.petSVG(pt.id,a.p===pt.id?a.pc:pt.c,"walk",a.p===pt.id?a.pd:0)+"</span>"+pt.name+lockTag("pet",pt.id)+"</button>"}).join("")}
  function mounts(grouped){return [["stand","Standing"],["sit","Riding"],["ride","Sitting (covers the legs)"]].map(function(gr){var ms=HSA.MOUNTS.filter(function(m){return m.t===gr[0]&&!hiddenItem("mount",m.id)&&okq("mount",m.name)&&okown("mount",m.id)});if(!ms.length)return"";return (grouped?"<h3 style=\"grid-column:1/-1;margin:8px 0 0\">"+gr[1]+"</h3>":"")+ms.map(function(m){var lk=isLocked("mount",m.id);return "<button class=\"cchip"+(a.m===m.id?" on":"")+(S.pv&&S.pv.m===m.id?" pv":"")+(lk?" locked":"")+"\" data-a=\"cmount\" data-id=\""+m.id+"\""+(lk?" aria-disabled=\"true\"":"")+">"+(isNew("mount",m.id)?ndot("nd-i"):"")+avSVG({b:a.b,s:a.s,h:a.h,f:a.f,e:a.e,m:m.id})+m.name+lockTag("mount",m.id)+"</button>"}).join("")}).join("")}
  function faces(){return HSA.FACES[a.b].map(function(fc,i){return okq("look",fc.name)?"<button class=\"cchip"+(a.f===i?" on":"")+"\" data-a=\"cface\" data-id=\""+i+"\">"+avSVG({b:a.b,s:a.s,h:a.h,f:i,e:{hair:a.e.hair},m:null},{vb:CVB.look})+fc.name+"</button>":""}).join("")}
  function one(x){return x==="look"?faces():x==="pet"?pets():x==="mount"?mounts(!q.length&&!own):gear(x)}
  if(all){var h="",only=S.ccat||"";CSLOTS.forEach(function(x){if(x[0]==="all"||x[0]==="custom"||(only&&only!==x[0]))return;var c=one(x[0]);if(c)h+="<h3 style=\"grid-column:1/-1;margin:8px 0 0\">"+x[1]+"</h3>"+c});return h||"<p class=\"mut\" style=\"grid-column:1/-1\">Nothing matches.</p>"}
  if(t==="look")return faces();
  if(t==="pet")return (q.length||own?"":"<button class=\"cchip none"+(!a.p?" on":"")+"\" data-a=\"cpet\" data-id=\"\">No pet</button>")+pets();
  if(t==="mount")return (q.length||own?"":"<button class=\"cchip none"+(!a.m?" on":"")+"\" data-a=\"cmount\" data-id=\"\">None</button>")+mounts(!q.length&&!own);
  return (REQSL.indexOf(t)>-1||q.length||own?"":"<button class=\"cchip none"+(!a.e[t]?" on":"")+"\" data-a=\"cslot\" data-slot=\""+t+"\" data-id=\"\">None</button>")+gear(t)}
function charView(){
  var a=S.av,t=S.ctab,pa=S.pa=pvAv();
  function skinSw(cur){return skinOrder().map(function(i){return "<button class=\"sw"+(i===cur?" on":"")+"\" data-a=\"cs\" data-id=\""+i+"\" style=\"background:"+HSA.SKINS[i]+"\" aria-label=\"Skin tone "+(i+1)+"\"></button>"}).join("")}
  function sw(act,list,cur){return list.map(function(c,i){return "<button class=\"sw"+(i===cur?" on":"")+"\" data-a=\""+act+"\" data-id=\""+i+"\" style=\"background:"+c+"\" aria-label=\"Color "+(i+1)+"\"></button>"}).join("")}
  function seg(act,list,cur){return "<span class=\"seg\">"+list.map(function(x){return "<button data-a=\""+act+"\" data-id=\""+x[0]+"\" class=\""+(cur===x[0]?"on":"")+"\">"+x[1]+"</button>"}).join("")+"</span>"}
  var h="<div class=\"row\"><h2 style=\"margin:0;flex:1\">Your character</h2><button class=\"pri\" data-a=\"cdone\">Done</button></div>"+(S.guest?"<p class=\"mut\">Guest character: it resets when you close the page. Log in to save it.</p>":"");
  h+="<div id=\"cstage\""+cstageAttr()+"><button type=\"button\" id=\"cgrip\" aria-label=\"Move the preview\" title=\"Drag to move the preview out of the way. Double-click to put it back.\">\u2725</button><div id=\"cwrap\""+((pa.m==="car"||pa.m==="buggy"||pa.m==="pickup"||pa.m==="siege")?" class=\"m-car\"":pa.m==="airscrew"?" class=\"m-fly\"":pa.m==="cart"?" class=\"m-cart\"":"")+">"+avSVG(pa,{facing:S.cfacing})+(pa.p?"<div id=\"cpet\" class=\"pet\" data-f=\""+(S.cfacing<0?"-1":"1")+"\" style=\"left:"+(S.cfacing<0?"174":"36")+"px;"+(S.cfacing<0?"transform:scaleX(-1)":"")+"\">"+HSA.petSVG(pa.p,pa.pc,S.cmot!=="still"?"walk":"",pa.pd)+"</div>":"")+"</div></div>";
  h+=pvBar();
  h+="<div class=\"row\">"+seg("cb",[["m","Male"],["f","Female"]],a.b)+"<button data-a=\"cturn\">Turn around</button></div>";
  h+="<div class=\"row\">"+seg("cmot",[["still","Still"],["walk","Walk"],["roam","Roam"]],S.cmot)+"</div>";
  var zsk=a.e&&a.e.face==="zombieface";h+="<div class=\"mut\">Skin tone"+(zsk?" (the Zombie face gives its own skin)":"")+"</div><div class=\"row\" style=\"flex-wrap:wrap"+(zsk?";opacity:.35;pointer-events:none\" aria-disabled=\"true":"")+"\">"+skinSw(a.s)+"</div>";
  h+=slotsBar();
  h+="<div class=\"ctabs\">"+CSLOTS.map(function(x){return "<button data-a=\"ctab\" data-id=\""+x[0]+"\" class=\""+(t===x[0]?"on":"")+"\">"+(catNew(x[0])?ndot("nd-t"):"")+x[1]+"</button>"}).join("")+"</div>";
  if(t==="pet"&&a.p){var plp=HSA.PALS[a.p],fc=function(x){return Array.isArray(x)?x[0]:x};if(plp)h+="<div class=\"row\"><span class=\"mut\">"+plp.l1+"</span>"+sw("cpc",plp.a.map(fc),a.pc)+"</div><div class=\"row\"><span class=\"mut\">"+plp.l2+"</span>"+sw("cpd",plp.b.map(fc),a.pd||0)+"</div>";else h+="<div class=\"row\"><span class=\"mut\">Pet color</span>"+sw("cpc",HSA.PETC,a.pc)+"</div>"}
  if(t==="hair"){var pat=pa.e&&pa.e.hair==="uspatriot";h+="<div class=\"row\""+(pat?" style=\"opacity:.35;pointer-events:none\" aria-disabled=\"true\"":"")+"><span class=\"mut\">Hair color"+(pat?" (Patriot is always red, white and blue)":"")+"</span>"+sw("chc",HSA.HAIRC,a.h)+"</div>"}
  if(t==="watch"&&a.e.watch)h+="<div class=\"row\"><span class=\"mut\">Wear on</span>"+seg("cwa",[["l","Left arm"],["r","Right arm"],["b","Both"]],a.wa||"r")+"</div>";
  h+=charTools(t);
  h+=(t==="custom"?custPanel():"<div class=\"cgrid\" id=\"cgrid\">"+charGrid(t)+"</div>");
  var tagName=ntName();
  h+="<div class=\"box\"><div class=\"row\"><b style=\"flex:1\">\u201cHello, my name is\u201d tag</b><button data-a=\"cnt\" aria-pressed=\""+(a.nt?"true":"false")+"\" class=\""+(a.nt?"on":"")+"\">"+(a.nt?"On":"Off")+"</button></div><p class=\"mut\">Wear a name tag on your shirt"+(tagName?" that says <b>"+esc(tagName)+"</b>":"")+". It shows wherever your character does.</p></div>";
  h+=titleBox();
  h+="<p class=\"mut\">"+(S.guest?"Saved on this device. Log in to keep your character on every device.":"Saved to your account.")+" Your character appears next to your name on cards you send, unless you send them anonymously.</p>";
  return h}
/* walking preview: a 3/4 view walk, far limbs behind and darker, feet flat, body leans into the step */
var CLOOP=false,CREF={},cLast=0,cX=0,CW=290;
/* one pose for a character + mount at time t; used by the big stage and by the little mount previews */
function POSE(mt,t,mv,co){
  var amp=mv?1:(HSA.RM?0:.15),p=t*(HSA.QUAD[mt]?12:7),sn=Math.sin(p)*amp,cs=Math.cos(p)*amp,q={lN:0,lF:0,uN:0,uF:0,aN:0,aF:0,bob:0,lean:0,all:"",hd:0,h:null,amp:amp,p:p};
  if(!mt){q.lN=20*sn;q.lF=-20*sn;q.uN=6*Math.max(0,-cs);q.uF=6*Math.max(0,cs);q.aN=-24*sn;q.aF=24*sn;q.bob=2.5*Math.abs(sn);q.lean=mv?4:1;q.hd=2*sn}
  else if(mt==="board"||mt==="hover"){q.lN=12;q.lF=-12;q.aN=28+6*sn;q.aF=-28+6*sn;q.lean=8;q.all="rotate("+(4*Math.sin(t*2.2)*Math.max(amp,.4))+" 122 242)"}
  else if(mt==="pad"||mt==="saucer"||mt==="carpet"||mt==="airscrew"){q.aN=-8*sn;q.aF=8*sn;q.lean=2;q.all="translate(0 "+(-3*Math.sin(t*2.4)*Math.max(amp,.5))+") rotate("+(2*Math.sin(t*1.7)*Math.max(amp,.5))+" 122 240)"}
  else if(HSA.RIDE[mt]){q.aN=-28;q.aF=-28;q.lean=2;q.bob=(mv?1.4:.3)*Math.abs(sn);q.all="rotate("+((mv?.8:.3)*Math.sin(p)*amp)+" 122 250)"}
  else if(HSA.QUAD[mt]){q.aN=-35;q.aF=-35;q.lean=6;q.lN=-26+5*sn;q.lF=24-5*sn;q.bob=(mv?5:3)*Math.abs(sn);if(mv)q.all="rotate("+(2.4*Math.sin(p)*amp)+" 122 240)";
    var g=function(x,ph){return "rotate("+((mv?36:28)*Math.sin(p+ph)*amp)+" "+(x+7)+" 236)"};q.h={h1:g(58,Math.PI),h2:g(76,Math.PI+.5),h3:g(160,0),h4:g(178,.5)}}
  if(co){q.lN=q.lF=q.uN=q.uF=q.aN=q.aF=0}
  return q}
function POSEAPPLY(R,q){function c(k,v){if(R[k])R[k].setAttribute("transform",v)}
  if(q.h)for(var k in q.h)c(k,q.h[k]);
  c("all",q.all);c("mountB","translate(0 "+(-q.bob)+")");c("mountF","translate(0 "+(-q.bob)+")");
  c("body","translate(0 "+(-q.bob)+") rotate("+q.lean+" 122 232)");
  c("legN","translate(0 "+(-q.uN)+") rotate("+q.lN+" 112 174)");c("legF","translate(0 "+(-q.uF)+") rotate("+q.lF+" 130 174)");
  c("footN","rotate("+(-q.lN)+" 112 222) "+HSA.FTN);c("footF","rotate("+(-q.lF)+" 130 222) "+HSA.FTF);
  c("armN","rotate("+q.aN+" 109 116)");c("armF","rotate("+q.aF+" 143 116)");c("head","rotate("+q.hd+" 124 106)");c("headB","rotate("+q.hd+" 124 106)")}
var THUMBS=[];
function cCenter(){var st=$("#cstage");if(!st)return;cX=Math.max(0,(st.clientWidth-CW)/2);$("#cwrap").style.left=cX+"px"}
function charBind(){var ctb=$(".ctabs");if(ctb){if(S.ctx)ctb.scrollLeft=S.ctx;ctb.onscroll=function(){S.ctx=ctb.scrollLeft}}CREF={};document.querySelectorAll("#cwrap>svg [data-p]").forEach(function(e){CREF[e.dataset.p]=e});THUMBS=[];if(!HSA.RM)document.querySelectorAll(".cgrid .cchip[data-a=cmount] svg").forEach(function(sv,n){var R={};sv.querySelectorAll("[data-p]").forEach(function(e){R[e.dataset.p]=e});sv.classList.add("run");var th={R:R,mt:sv.parentNode.dataset.id,off:n*.7,vis:true};THUMBS.push(th);if(window.MOT)MOT.watch(sv,function(v){th.vis=v})});cCenter();if(!CLOOP){CLOOP=true;requestAnimationFrame(charFrame)}}
function charFrame(ts){
  if(!S.charOpen||!$("#cwrap")){CLOOP=false;return}
  var dt=Math.min(.05,(ts-cLast)/1000||0);cLast=ts;var t=ts/1000;
  var pa=S.pa||S.av,mv=S.cmot!=="still",mt=pa.m||(pa.cm?"pad":null),q=POSE(mt,t,mv,!!pa.co);
  var rsv=$("#cwrap>svg");if(rsv)rsv.classList.toggle("run",mv&&!!mt);
  var cpe=$("#cpet");if(cpe){var psv=cpe.firstChild;if(psv&&psv.classList)psv.classList.toggle("walk",mv);var pw=S.cfacing<0?"-1":"1";if(cpe.dataset.f!==pw){cpe.dataset.f=pw;cpe.style.left=pw==="-1"?"174px":"36px";cpe.style.transform=pw==="-1"?"scaleX(-1)":""}}
  POSEAPPLY(CREF,q);THUMBS.forEach(function(th){if(th.vis===false)return;if(th.R.body||th.R.legN)POSEAPPLY(th.R,POSE(th.mt,t+th.off,true,false))});
  if(S.cmot==="roam"){
    var W=$("#cstage").clientWidth,max=Math.max(0,W-CW),ft=function(){return S.cfacing<0?"translate(244 0) scale(-1 1)":""};
    cX+=S.cfacing*(HSA.RIDE[mt]?105:HSA.QUAD[mt]?95:(mt==="board"||mt==="hover")?85:60)*dt;
    if(cX>=max){cX=max;S.cfacing=-1;if(CREF.flip)CREF.flip.setAttribute("transform",ft())}
    if(cX<=0){cX=0;S.cfacing=1;if(CREF.flip)CREF.flip.setAttribute("transform",ft())}
    $("#cwrap").style.left=cX+"px";
  }
  requestAnimationFrame(charFrame)}


/* The character preview can be dragged out of the way (grab the handle in its corner). Double-click the handle to put it back. */
function cpos(){if(S.cpos===undefined){var v=null;try{v=JSON.parse(ls("hs_cpos")||"null")}catch(e){}S.cpos=v&&isFinite(v.x)&&isFinite(v.y)&&isFinite(v.w)?v:null}return S.cpos}
function cscale(){return innerHeight<=520?.5:innerHeight<=700?.68:1}
function cstageAttr(){var p=cpos();if(!p)return "";var W=innerWidth,H=innerHeight,sc=cscale(),w=Math.min(p.w,(W-8)/sc),x=Math.max(4,Math.min(p.x,W-w*sc-4)),y=Math.max(4,Math.min(p.y,H-60));return " class=\"cmoved\" style=\"left:"+Math.round(x)+"px;top:"+Math.round(y)+"px;width:"+Math.round(w)+"px\""}
(function(){var dr=null;
  document.addEventListener("pointerdown",function(e){var g=e.target.closest&&e.target.closest("#cgrip");if(!g)return;var st=document.getElementById("cstage");if(!st)return;e.preventDefault();
    var r=st.getBoundingClientRect(),sc=r.width/(st.offsetWidth||r.width)||1;dr={st:st,dx:e.clientX-r.left,dy:e.clientY-r.top,w:st.offsetWidth,sc:sc,id:e.pointerId};
    st.classList.add("cmoved");st.style.width=dr.w+"px";st.style.left=r.left+"px";st.style.top=r.top+"px";
    try{g.setPointerCapture(e.pointerId)}catch(x){}});
  document.addEventListener("pointermove",function(e){if(!dr||e.pointerId!==dr.id)return;var vw=innerWidth,vh=innerHeight,w=dr.w*dr.sc,x=Math.max(4,Math.min(e.clientX-dr.dx,vw-w-4)),y=Math.max(4,Math.min(e.clientY-dr.dy,vh-60));dr.st.style.left=x+"px";dr.st.style.top=y+"px";dr.nx=x;dr.ny=y});
  function end(e){if(!dr||e.pointerId!==dr.id)return;var d=dr;dr=null;if(d.nx!=null){S.cpos={x:d.nx,y:d.ny,w:d.w};ls("hs_cpos",JSON.stringify(S.cpos))}}
  document.addEventListener("pointerup",end);document.addEventListener("pointercancel",end);
  document.addEventListener("dblclick",function(e){if(!(e.target.closest&&e.target.closest("#cgrip")))return;S.cpos=null;ls("hs_cpos",null);render(true)});
})();
