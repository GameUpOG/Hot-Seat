/* Hot Seat: applause and the sounds made in the browser. Plain script, shares globals with the other files; keep the load order from index.html. */
/* ---------- applause ---------- */
var AC=null,VOL={m:100,s:70,u:60};
function loadVol(){try{var d=JSON.parse(ls("hs_vol")||"null");if(d)["m","s","u"].forEach(function(k){if(d[k]>=0&&d[k]<=100)VOL[k]=d[k]|0})}catch(e){}}
function saveVol(){ls("hs_vol",JSON.stringify(VOL))}
function sfxLevel(){return VOL.m/100*VOL.s/100}
function musicLevel(){return VOL.m/100*VOL.u/100}
function audioCtx(){try{if(!AC){var C=window.AudioContext||window.webkitAudioContext;if(C)AC=new C()}if(AC&&AC.state==="suspended")AC.resume()}catch(e){}return AC}
var SFX={a:null,k:0,dead:false};
function clapIcon(sz){return "<svg viewBox=\"0 0 48 48\" width=\""+sz+"\" height=\""+sz+"\" fill=\"currentColor\" aria-hidden=\"true\"><g stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" fill=\"none\"><path d=\"M24 3.5v5.5\"/><path d=\"M11.5 7.5l3.2 4.5\"/><path d=\"M36.5 7.5l-3.2 4.5\"/></g><g transform=\"translate(3.2 0) rotate(-17 17 31)\"><path d=\"M10 22.5a3 3 0 016 0V16a3 3 0 016 0v14.5c0 6.4-4 11-9.6 11C8.6 41.5 6 37.8 6 33.5V26a3 3 0 013-3 3 3 0 011 .2z\"/></g><g transform=\"translate(-3.2 0) rotate(17 31 31)\"><path d=\"M38 22.5a3 3 0 00-6 0V16a3 3 0 00-6 0v14.5c0 6.4 4 11 9.6 11 3.8 0 6.4-3.7 6.4-8V26a3 3 0 00-3-3 3 3 0 00-1 .2z\"/></g></svg>"}
function sfxCands(){var o=[],dirs=["sfx/","Sfx/","SFX/","sounds/","Sounds/","sound effects/","Sound Effects/",""],nm=["clapping","Clapping"],ex=["wav","WAV"];
  dirs.forEach(function(d){nm.forEach(function(n){ex.forEach(function(e){o.push(d.split("/").map(encodeURIComponent).join("/")+n+"."+e)})})});return o}
function sfxInit(){try{sndLoad(audioCtx())}catch(e){}if(SFX.a||SFX.dead)return;var c=sfxCands(),a=new Audio();a.preload="auto";
  a.addEventListener("error",function(){if(SFX.k<c.length-1){SFX.k++;a.src=c[SFX.k]}else{SFX.dead=true;SFX.a=null}});
  SFX.a=a;a.src=c[0]}

/* ---------- card and drawing sounds (made in the browser, no files) ---------- */
var SND={bufs:{},v:null,d:null,fb:{},fl:0};
/* the pen, pencil and eraser sounds are real recordings in the sfx folder, evened out to the same loudness. If a file is missing the built-in version plays instead. */
function sndLoad(ac){if(SND.fl||!ac||!window.fetch)return;SND.fl=1;["pen","pencil","eraser"].forEach(function(k){var C=k.charAt(0).toUpperCase()+k.slice(1),nm=[k,k+"s",C,C+"s"],c=[];["sfx/","SFX/","Sfx/",""].forEach(function(d){nm.forEach(function(n){c.push(d+n+".mp3")})});
 (function go(i){if(i>=c.length)return;fetch(c[i]).then(function(r){if(!r.ok)throw 0;return r.arrayBuffer()}).then(function(b){return new Promise(function(res,rej){var p=ac.decodeAudioData(b,res,rej);if(p&&p.catch)p.catch(rej)})}).then(function(buf){SND.fb[k]=buf}).catch(function(){go(i+1)})})(0)})}
function sndOn(){var lv=sfxLevel();if(lv<=0||(MU.bgm&&document.hidden))return 0;return lv}
function sndCtx(){var lv=sndOn();if(!lv)return null;var ac=audioCtx();return ac&&ac.state==="running"?ac:null}
function sndNoise(ac,kind){if(SND.bufs[kind])return SND.bufs[kind];var n=ac.sampleRate,b=ac.createBuffer(1,n,n),d=b.getChannelData(0),i,g=1,q=0;
 if(kind==="pen"){for(i=0;i<n;i++){q=q*.97+(Math.random()*2-1)*.03;d[i]=q*5}}
 else if(kind==="pencil"){for(i=0;i<n;i++){if(i%96===0)g=.15+Math.random()*.85;d[i]=(Math.random()*2-1)*g}}
 else{for(i=0;i<n;i++){q=q*.8+(Math.random()*2-1)*.2;d[i]=q*2.2*(.55+.45*Math.sin(i/n*Math.PI*2*7))}}
 SND.bufs[kind]=b;return b}
function sndTone(ac,o){var t0=ac.currentTime+(o.at||0),os=ac.createOscillator(),g=ac.createGain(),lv=sfxLevel();os.type=o.type||"sine";os.frequency.setValueAtTime(o.f,t0);if(o.f2)os.frequency.exponentialRampToValueAtTime(o.f2,t0+o.d);
 g.gain.setValueAtTime(.0001,t0);g.gain.exponentialRampToValueAtTime(Math.max(.0002,(o.a||.2)*lv),t0+.008);g.gain.exponentialRampToValueAtTime(.0001,t0+o.d);os.connect(g);g.connect(ac.destination);os.start(t0);os.stop(t0+o.d+.03)}
function sndSwoosh(ac,o){var t0=ac.currentTime+(o.at||0),src=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain(),lv=sfxLevel(),n=Math.floor(ac.sampleRate*o.d),b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);
 for(var i=0;i<n;i++)d[i]=Math.random()*2-1;src.buffer=b;f.type="bandpass";f.Q.value=1.2;f.frequency.setValueAtTime(o.f,t0);f.frequency.exponentialRampToValueAtTime(o.f2,t0+o.d);
 g.gain.setValueAtTime(.0001,t0);g.gain.exponentialRampToValueAtTime(Math.max(.0002,(o.a||.18)*lv),t0+o.d*.35);g.gain.exponentialRampToValueAtTime(.0001,t0+o.d);src.connect(f);f.connect(g);g.connect(ac.destination);src.start(t0)}
/* sent a card: a soft whoosh and a little pip */
function sndSend(){var ac=sndCtx();if(!ac)return;sndSwoosh(ac,{f:500,f2:3200,d:.3,a:.27});sndTone(ac,{f:1046,f2:1568,d:.16,a:.27,at:.24,type:"triangle"})}
/* each shape and tool has its own sound */
function sndShape(t,placed){var ac=sndCtx();if(!ac)return;var a=placed?1:.7,TR={line:1.29,rect:1,ellipse:1,tri:1.72,star:2.37,heart:.95};a*=TR[t]||1;
 if(t==="line")sndTone(ac,{f:420,f2:1300,d:.09,a:.14*a});
 else if(t==="rect"){sndTone(ac,{f:330,f2:240,d:.08,a:.2*a,type:"triangle"});sndTone(ac,{f:165,d:.1,a:.12*a})}
 else if(t==="ellipse")sndTone(ac,{f:300,f2:720,d:.14,a:.18*a});
 else if(t==="tri")sndTone(ac,{f:880,d:.2,a:.12*a,type:"triangle"});
 else if(t==="star"){sndTone(ac,{f:1320,d:.14,a:.1*a,type:"triangle"});sndTone(ac,{f:1760,d:.18,a:.09*a,at:.07,type:"triangle"});sndTone(ac,{f:2349,d:.2,a:.07*a,at:.14,type:"triangle"})}
 else if(t==="heart"){sndTone(ac,{f:262,f2:220,d:.1,a:.2*a});sndTone(ac,{f:262,f2:220,d:.12,a:.17*a,at:.11})}}
function sndTool(t){var ac=sndCtx();if(!ac)return;
 if(t==="pen")sndTone(ac,{f:520,f2:440,d:.09,a:.09,type:"sine"});
 else if(t==="pencil"){sndSwoosh(ac,{f:5200,f2:3200,d:.07,a:.12});sndTone(ac,{f:1200,f2:900,d:.05,a:.07,type:"triangle"})}
 else if(t==="eraser")sndTone(ac,{f:230,f2:140,d:.1,a:.2});
 else sndShape(t,false)}
function sndColor(hex){var ac=sndCtx();if(!ac)return;var h=parseInt(String(hex).slice(1),16)%12,f=360*Math.pow(2,h/12);sndTone(ac,{f:f,f2:f*1.5,d:.11,a:.18})}
function sndToggle(on){var ac=sndCtx();if(!ac)return;sndTone(ac,{f:on?900:600,f2:on?1200:420,d:.06,a:.23,type:"triangle"})}
function sndRedo(){var ac=sndCtx();if(!ac)return;sndTone(ac,{f:300,f2:640,d:.12,a:.215,type:"triangle"})}
function sndUndo(){var ac=sndCtx();if(!ac)return;sndTone(ac,{f:640,f2:300,d:.12,a:.215,type:"triangle"})}
function sndClear(){var ac=sndCtx();if(!ac)return;sndSwoosh(ac,{f:2800,f2:300,d:.3,a:.66})}
/* while drawing: the pen glides, the pencil scratches, the eraser rubs */
/* eraser: a rubbery scrub, with low body, a quiet middle and a bright hiss, in short rubs. Tuned to a recording of a real eraser. */
function sndEraseBuild(ac,dest,P){P=P||{};var sr=ac.sampleRate,b=SND.bufs.er;
 if(!b||b.sampleRate!==sr){b=ac.createBuffer(1,sr*2,sr);var d=b.getChannelData(0);for(var i=0;i<d.length;i++)d[i]=Math.random()*2-1;SND.bufs.er=b}
 var src=ac.createBufferSource();src.buffer=b;src.loop=true;
 var mix=ac.createGain(),bands=P.bands||[["lowpass",240,.7,2],["bandpass",480,1.4,1.5],["bandpass",2400,.5,.55],["highpass",3800,.7,.3]];
 bands.forEach(function(x){var f=ac.createBiquadFilter(),g=ac.createGain();f.type=x[0];f.frequency.value=x[1];f.Q.value=x[2];g.gain.value=x[3];src.connect(f);f.connect(g);g.connect(mix)});
 var top=ac.createBiquadFilter();top.type="lowpass";top.frequency.value=11500;
 var am=ac.createGain();am.gain.value=0;mix.connect(top);top.connect(am);am.connect(dest);
 /* the scrub rhythm: short rubs with small gaps, like the real recording */
 var R=4000,L=Math.floor(R*1.37),eb=SND.bufs.erEnv;
 if(!eb){eb=ac.createBuffer(1,L,R);var e=eb.getChannelData(0),t=0,fl=P.floor==null?.14:P.floor;for(var k=0;k<L;k++)e[k]=fl;
  while(t<L){var len=Math.floor(R*(.08+Math.random()*.13)),gap=Math.floor(R*(.025+Math.random()*.06)),amp=.55+Math.random()*.45,ri=R*.012,fa=R*.035;
   for(var j=0;j<len&&t+j<L;j++){var u=j<ri?j/ri:j>len-fa?Math.max(0,(len-j)/fa):1;e[t+j]=Math.max(e[t+j],fl+(amp-fl)*u*(.85+.15*Math.random()))}
   t+=len+gap}
  SND.bufs.erEnv=eb}
 var es=ac.createBufferSource();es.buffer=eb;es.loop=true;es.connect(am.gain);
 return {src:src,es:es,stop:function(t){try{src.stop(t);es.stop(t)}catch(x){}},start:function(t){src.start(t);es.start(t)}}}
function sndEraseTap(ac){var t0=ac.currentTime,n=Math.floor(ac.sampleRate*.04),b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0),s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain(),lv=sfxLevel();
 for(var i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,2);s.buffer=b;f.type="highpass";f.frequency.value=4200;g.gain.value=.22*lv;s.connect(f);f.connect(g);g.connect(ac.destination);s.start(t0)}
/* pen: a smooth drag, a soft hump of sound around 1 kHz that slides up with speed. Tuned to a recording of a real pen. */
function sndPenBuild(ac,dest,P){P=P||{};var sr=ac.sampleRate,b=SND.bufs.w;
 if(!b||b.sampleRate!==sr){b=ac.createBuffer(1,sr*2,sr);var d=b.getChannelData(0);for(var i=0;i<d.length;i++)d[i]=Math.random()*2-1;SND.bufs.w=b}
 var src=ac.createBufferSource();src.buffer=b;src.loop=true;
 var bp=ac.createBiquadFilter();bp.type="bandpass";bp.frequency.value=P.fc||820;bp.Q.value=P.q||1.9;
 var lo=ac.createBiquadFilter();lo.type="lowpass";lo.frequency.value=P.lof||240;
 var hi=ac.createBiquadFilter();hi.type="highpass";hi.frequency.value=P.hif||1800;
 var gb=ac.createGain(),gl=ac.createGain(),gh=ac.createGain(),mix=ac.createGain(),am=ac.createGain();
 gb.gain.value=P.gb||1;gl.gain.value=P.gl||.3;gh.gain.value=P.gh||.03;am.gain.value=.86;
 src.connect(bp);bp.connect(gb);gb.connect(mix);src.connect(lo);lo.connect(gl);gl.connect(mix);src.connect(hi);hi.connect(gh);gh.connect(mix);var top=ac.createBiquadFilter();top.type="lowpass";top.frequency.value=11500;mix.connect(top);top.connect(am);am.connect(dest);
 /* a faint wobble in the drag, like the real pen */
 var lf=ac.createOscillator(),lg=ac.createGain();lf.frequency.value=4.6;lg.gain.value=.14;lf.connect(lg);lg.connect(am.gain);
 return {src:src,bp:bp,start:function(t){src.start(t);lf.start(t)},stop:function(t){try{src.stop(t);lf.stop(t)}catch(x){}}}}
/* pencil: grainy, scratchy and woody (a tone near 500 Hz), in short strokes. Tuned to a recording of a real pencil. */
function sndPencilBuild(ac,dest,P){P=P||{};var sr=ac.sampleRate,b=SND.bufs.pc;
 if(!b||b.sampleRate!==sr){b=ac.createBuffer(1,sr*2,sr);var d=b.getChannelData(0),g=1,ch=Math.max(4,Math.round(sr*(P.ch||.0005)));for(var i=0;i<d.length;i++){if(i%ch===0)g=Math.pow(Math.random(),P.pw||2.6);d[i]=(Math.random()*2-1)*g}SND.bufs.pc=b}
 var src=ac.createBufferSource();src.buffer=b;src.loop=true;
 var top=ac.createBiquadFilter();top.type="lowpass";top.frequency.value=P.top||3000;top.Q.value=.6;
 var hp=ac.createBiquadFilter();hp.type="highpass";hp.frequency.value=90;
 var pk=(P.pk||[[300,5,1.4],[520,8,2.2],[1170,3,2],[2100,-2.5,.9]]).map(function(x){var f=ac.createBiquadFilter();f.type="peaking";f.frequency.value=x[0];f.gain.value=x[1];f.Q.value=x[2];return f});
 var am=ac.createGain();am.gain.value=0;src.connect(top);top.connect(hp);var n=hp;pk.forEach(function(f){n.connect(f);n=f});n.connect(am);am.connect(dest);
 /* short scratchy strokes with tiny gaps between them */
 var R=4000,L=Math.floor(R*1.31),eb=SND.bufs.pcEnv;
 if(!eb){eb=ac.createBuffer(1,L,R);var e=eb.getChannelData(0),t=0,fl=P.floor==null?.1:P.floor;for(var k=0;k<L;k++)e[k]=fl;
  while(t<L){var len=Math.floor(R*(.06+Math.random()*.14)),gap=Math.floor(R*(.02+Math.random()*.06)),amp=.5+Math.random()*.5,ri=R*.01,fa=R*.03;
   for(var j=0;j<len&&t+j<L;j++){var u=j<ri?j/ri:j>len-fa?Math.max(0,(len-j)/fa):1;e[t+j]=Math.max(e[t+j],fl+(amp-fl)*u*(.7+.3*Math.random()))}
   t+=len+gap}
  SND.bufs.pcEnv=eb}
 var es=ac.createBufferSource();es.buffer=eb;es.loop=true;es.connect(am.gain);
 return {src:src,es:es,start:function(t){src.start(t);es.start(t)},stop:function(t){try{src.stop(t);es.stop(t)}catch(x){}}}}
function sndStroke(t){sndStrokeEnd();var ac=sndCtx();if(!ac)return;sndLoad(ac);var fb=SND.fb[t];if(fb){var fs=ac.createBufferSource(),fg=ac.createGain();fs.buffer=fb;fs.loop=true;fg.gain.value=0;fs.connect(fg);fg.connect(ac.destination);fs.start(0,Math.random()*fb.duration);SND.v={ac:ac,src:fs,g:fg,t:t,last:performance.now(),idle:0,file:1};return}if(t==="pencil"){var cg=ac.createGain();cg.gain.value=0;cg.connect(ac.destination);var ch=sndPencilBuild(ac,cg);ch.start(ac.currentTime);SND.v={ac:ac,src:ch,g:cg,t:t,last:performance.now(),idle:0};return}if(t==="pen"){var pg=ac.createGain();pg.gain.value=0;pg.connect(ac.destination);var ph=sndPenBuild(ac,pg);ph.start(ac.currentTime);SND.v={ac:ac,src:ph,bp:ph.bp,g:pg,t:t,last:performance.now(),idle:0};return}if(t==="eraser"){var eg=ac.createGain();eg.gain.value=0;eg.connect(ac.destination);var eh=sndEraseBuild(ac,eg);eh.start(ac.currentTime);SND.v={ac:ac,src:eh,g:eg,t:t,last:performance.now(),idle:0};sndEraseTap(ac);return}var src=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();
 src.buffer=sndNoise(ac,t);src.loop=true;f.type=t==="pen"?"lowpass":"bandpass";f.frequency.value=t==="pen"?700:t==="pencil"?4200:650;f.Q.value=t==="pen"?.5:t==="pencil"?.9:.6;
 g.gain.value=0;src.connect(f);f.connect(g);g.connect(ac.destination);src.start();SND.v={ac:ac,src:src,g:g,t:t,last:performance.now(),idle:0};
 if(t!=="pen")sndTone(ac,{f:t==="pencil"?900:300,d:.05,a:.06,type:"triangle"})}
function sndStrokeMove(dist){var v=SND.v;if(!v)return;var now=performance.now(),dt=Math.max(8,now-v.last);v.last=now;var sp=Math.min(1,dist/dt/(v.file?.8:1.1)),mx=v.t==="pen"?.55:v.t==="pencil"?.85:.45;
 v.g.gain.setTargetAtTime((v.file?(.55+.45*sp)*.95:sp*mx*.5)*sfxLevel(),v.ac.currentTime,.03);if(v.bp)v.bp.frequency.setTargetAtTime(520+sp*620,v.ac.currentTime,.06);clearTimeout(v.idle);v.idle=setTimeout(function(){if(SND.v===v)v.g.gain.setTargetAtTime(0,v.ac.currentTime,.05)},90)}
function sndStrokeEnd(){var v=SND.v;if(!v)return;SND.v=null;clearTimeout(v.idle);try{v.g.gain.setTargetAtTime(0,v.ac.currentTime,.04);v.src.stop(v.ac.currentTime+.25)}catch(e){}}
/* while dragging out a shape: a soft tone that rises with its size */
function sndDragEnd(){var d=SND.d;if(!d)return;SND.d=null;try{d.g.gain.setTargetAtTime(0,d.ac.currentTime,.03);d.os.stop(d.ac.currentTime+.2)}catch(e){}}
function applause(){var lv=sfxLevel();if(lv<=0||(MU.bgm&&document.hidden))return false;
  sfxInit();var a=SFX.a;
  if(a&&!SFX.dead){a.volume=Math.min(1,lv*.45);try{a.currentTime=0}catch(e){}var pr=a.play();
    if(pr&&pr.catch)pr.catch(function(e){if(e&&e.name==="NotAllowedError"){if(S.screen==="stream"){S.needSound=true;render(true)}}else if(e&&e.name!=="AbortError"){applauseSynth(lv)}});return true}
  return applauseSynth(lv)}
function applauseSynth(lv){var ac=audioCtx();if(!ac)return false;if(ac.state!=="running"){if(S.screen==="stream"){S.needSound=true;render(true)}return false}
  var D=3,t0=ac.currentTime+.03,out=ac.createGain();
  out.gain.setValueAtTime(.0001,t0);out.gain.linearRampToValueAtTime(.85*lv,t0+.15);out.gain.setValueAtTime(.85*lv,t0+.45);out.gain.linearRampToValueAtTime(0,t0+D);out.connect(ac.destination);
  var len=Math.floor(ac.sampleRate*.065),buf=ac.createBuffer(1,len,ac.sampleRate),d=buf.getChannelData(0);
  for(var i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,2.6);
  var t=0;while(t<D-.05){var k=1-t/D,rate=2+19*Math.pow(k,1.25);
    var src=ac.createBufferSource();src.buffer=buf;
    var bp=ac.createBiquadFilter();bp.type="bandpass";bp.frequency.value=900+Math.random()*2400;bp.Q.value=.8+Math.random()*.8;
    var g=ac.createGain();g.gain.value=(.35+Math.random()*.65)*(.55+.45*k);
    var node=src;src.connect(bp);bp.connect(g);
    if(ac.createStereoPanner){var pn=ac.createStereoPanner();pn.pan.value=Math.random()*1.4-.7;g.connect(pn);pn.connect(out)}else g.connect(out);
    src.start(t0+t);t+=(.45+Math.random()*1.1)/rate}
  return true}
function clapFx(){if(window.MOT?MOT.reduced():window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches)return;
  var W=window.innerWidth,H=window.innerHeight,box=document.createElement("div");box.className="cf-box";document.body.appendChild(box);
  var cols=["#ff4d6d","#ffd166","#06d6a0","#4cc9f0","#b388ff","#ff9f1c","#ffffff"],R=Math.random;
  function piece(){var e=document.createElement("i"),w=6+R()*7,h=w*(.5+R()*1.1);e.style.cssText="width:"+w+"px;height:"+h+"px;background:"+cols[Math.floor(R()*cols.length)]+";border-radius:"+(R()<.3?"50%":"2px");box.appendChild(e);return e}
  for(var i=0;i<70;i++){var e=piece(),x0=R()*W,dx=(R()-.5)*180,rot=(360+R()*720)*(R()<.5?-1:1);
    e.animate([{transform:"translate("+x0+"px,-30px) rotate(0deg)",opacity:1},{transform:"translate("+(x0+dx)+"px,"+(H+40)+"px) rotate("+rot+"deg)",opacity:1}],{duration:2400+R()*2400,delay:R()*700,easing:"cubic-bezier(.3,.6,.5,1)",fill:"forwards"})}
  for(var j=0;j<50;j++){var f=piece(),sx=W*(j%2?.25:.75),sy=H*.82,px=sx+(R()-.5)*W*.5,py=H*(.12+R()*.3),ex=px+(R()-.5)*120,rt=(360+R()*540)*(R()<.5?-1:1);
    f.animate([{transform:"translate("+sx+"px,"+sy+"px) rotate(0deg)",opacity:1,offset:0},{transform:"translate("+px+"px,"+py+"px) rotate("+rt/2+"deg)",opacity:1,offset:.38,easing:"cubic-bezier(.3,.6,.5,1)"},{transform:"translate("+ex+"px,"+(H+40)+"px) rotate("+rt+"deg)",opacity:1,offset:1}],{duration:2800+R()*1800,delay:R()*250,easing:"cubic-bezier(.2,.7,.4,1)",fill:"forwards"})}
  setTimeout(function(){if(box.parentNode)box.parentNode.removeChild(box)},6200)}
function clapNow(){S.needSound=false;applause();clapFx()}
