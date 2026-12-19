/* Hot Seat: the big switch for every button (data-a). Plain script, shares globals with the other files; keep the load order from index.html. */
/* ---------- actions ---------- */
async function act(a,id,b){
  var rm=S.room&&S.room.id,r;
  switch(a){
  case "host":r=await rpc("create_room",{p_name:S.acctName||"Streamer"});if(r.ok){await enter(r.data.room_id)}else{S.err="Couldn't start a game: "+r.error.message;render(true)}return;
  case "join":{var code=($("#jc").value||"").trim().toUpperCase(),nm=($("#jn").value||"").trim();S.start.code=code;S.start.name=nm;if(code.length!==5)return toast("Enter the 5-letter room code");if(!nm)return toast("Enter your name");r=await rpc("join_room",{p_code:code,p_name:nm});if(r.ok){S.err="";S.draft.name=nm;await enter(r.data.room_id)}else{S.err=r.error.message;render(true)}return}
  case "mkmod":{var rr=await rpc("create_mod_invite",{p_room:rm});if(rr.ok){S.modLink=base()+"#mod-"+rr.data;render(true)}return}
  case "rvmod":{var rv=await rpc("revoke_mod_invites",{p_room:rm});if(rv.ok){S.modLink="";render(true);toast("Unused links cancelled")}return}
  case "acceptmod":{var mn=($("#jn").value||"").trim();S.start.name=mn;if(!mn)return toast("Enter your name");var ar=await rpc("accept_mod_invite",{p_token:S.start.mod,p_name:mn});if(ar.ok){S.err="";S.start.mod="";S.draft.name=mn;try{history.replaceState(null,"",base())}catch(x){}await enter(ar.data.room_id)}else{S.err=ar.error.message;render(true)}return}
  case "declinemod":S.start.mod="";try{history.replaceState(null,"",base())}catch(x){}return render(true);
  case "leave":return leaveRoom("");
  case "legal":{legalOpen(id);return}
  case "legalx":{legalClose();return}
  case "appeal":{appealOpen();return}
  case "contact":{contactOpen();return}
  case "contactsend":{var cm=(document.getElementById("ct_msg")||{}).value||"";if(!cm.trim()){toast("Write a message first.");return}var ctt=document.getElementById("ct_topic").value,cts=SUBR[ctt]?document.getElementById("ct_sub").value:"";r=await rpc("send_contact",{p_topic:ctt,p_message:(cts?"["+cts+"] ":"")+cm});if(r.ok){toast("Message sent. Thank you.");contactOpen()}return}
  case "appealsend":{var am=(document.getElementById("ap_msg")||{}).value||"";if(!am.trim()){toast("Tell us why you are appealing.");return}r=await rpc("file_appeal",{p_message:am,p_contact:null});if(r.ok){var ad2=document.getElementById("repm");if(ad2)ad2.remove();toast("Appeal sent. Thank you.");await loadMyStatus();render(true)}return}
  case "rep":{if(b.dataset.k!=="pick"&&!S.room)return;repOpen(b.dataset.k,id,S.room&&S.room.id,b.dataset.l||"");return}
  case "repx":{var rd=document.getElementById("repm");if(rd)rd.remove();return}
  case "repsend":{var rd2=document.getElementById("repm");if(!rd2)return;var rk=rd2.dataset.k,rf=rd2.dataset.ref;if(rk==="pick"){rk="player";rf=document.getElementById("rp_who").value}r=await rpc("file_report",{p_kind:rk,p_ref:String(rf),p_reason:document.getElementById("rp_why").value,p_note:document.getElementById("rp_note").value||null,p_room:rd2.dataset.room||null});if(r.ok){rd2.remove();toast("Report sent. Thank you.")}return}
  case "admin":{if(!S.admin)return;S.screen="admin";AD.tab="reports";AD.d=null;AD.err="";history.replaceState(null,"","#admin");render(true);adLoad();return}
  case "adap":{var ax=b.dataset.x;adAsk(ax==="grant"?"Approve this appeal":"Deny this appeal",ax==="grant"?"The player sees this message.":"The player sees this reason.",ADT[ax==="grant"?"grant":"deny"],async function(an){if(ax!=="grant"&&!an.trim())return;var r2=await rpc("admin_appeal_act",{p_id:+id,p_action:ax,p_note:an||null});if(r2.ok){toast("Done");adLoad()}});return}
  case "admr":{if(b.dataset.x!=="close"){adAsk("Reply to the player","They see this in the game.",ADT.msg,async function(mn){if(!mn.trim())return;var r2=await rpc("admin_msg_reply",{p_id:+id,p_note:mn});if(r2.ok){toast("Done");adLoad()}});return}r=await rpc("admin_msg_reply",{p_id:+id,p_note:null});if(r.ok){toast("Done");adLoad()}return}
  case "adud":{if(AD.open===id){AD.open=null;AD.det=null;render(true)}else{AD.open=id;AD.det=null;render(true);adDetail(id)}return}
  case "adnote":{var ni=document.getElementById("ad_note");if(!ni||!ni.value.trim()||!AD.open)return;r=await rpc("admin_note_add",{p_user:AD.open,p_note:ni.value});if(r.ok){toast("Note added");adDetail(AD.open)}return}
  case "adacct":{AD.tab="users";AD.q=id;AD.open=id;AD.det=null;AD.d=null;AD.err="";render(true);adLoad();adDetail(id);return}
  case "adx":{S.screen=S.room?"room":"start";history.replaceState(null,"",base());render(true);return}
  case "adtab":{var ndt=(ADMT.filter(function(x){return x[0]===id})[0]||[0,0,9])[2];if(alv()<ndt)return;AD.tab=id;AD.d=null;AD.q="";AD.err="";render(true);adLoad();return}
  case "adf":{if(id==="eropen"||id==="erres"){AD.es=id==="eropen"?"open":"resolved"}else if(/^(live|pulled)$/.test(id))AD.is=id;else if(id==="aopen"||id==="aclosed")AD.as=id==="aopen"?"open":"closed";else if(id==="mopen"||id==="mclosed")AD.ms=id==="mopen"?"open":"closed";else AD.rs=id;AD.d=null;render(true);adLoad();return}
  case "adla":{AD.la=id==="x"?null:id;AD.d=null;render(true);adLoad();return}
  case "aderr":{r=await rpc("admin_error_resolve",{p_id:parseInt(id,10),p_resolved:b.dataset.x!=="0"});if(r.ok){AD.d=null;render(true);adLoad()}return}
  case "adq":{var qi=document.getElementById("ad_q");AD.q=qi?qi.value:"";AD.d=null;render(true);adLoad();return}
  case "adr":{var rx=b.dataset.x,rn=null;if(rx!=="dismiss"){rn=prompt("Note for the log (optional):","");if(rn===null)return}if(rx==="ban"&&!confirm("Ban this account? They are removed from every room and their uploads are pulled."))return;r=await rpc("admin_act",{p_report:+id,p_action:rx,p_hours:b.dataset.h?+b.dataset.h:null,p_note:rn||null});if(r.ok){toast("Done");adLoad()}return}
  case "adst":{if(alv()<3)return;var sid=id,sl=+b.dataset.x;if(sid==="new"){var si=document.getElementById("ad_sid");sid=si?si.value.trim():"";if(!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(sid))return toast("Paste the user ID (find it in the Users tab).")}if(sl===0&&!confirm("Remove this admin?"))return;r=await rpc("admin_staff_set",{p_user:sid,p_level:sl});if(r.ok){toast("Done");if(AD.tab==="staff")adLoad()}return}
  case "askx":{var ak=document.getElementById("adask");if(ak)ak.remove();AD.ask=null;return}
  case "askok":{var am=document.getElementById("ask_m"),cb=AD.ask;if(!am||!cb)return;var av=am.value;var ak2=document.getElementById("adask");if(ak2)ak2.remove();AD.ask=null;await cb(av);return}
  case "warnok":{r=await rpc("ack_warning",{p_id:+id});var wm=document.getElementById("warnm");if(wm)wm.remove();loadWarn();return}
  case "adw":{adAsk("Warn this player","They see this the next time they open the game. Nothing else changes on their account.",[],async function(wt){if(!wt.trim())return;var r2=await rpc("admin_warn",{p_user:id,p_message:wt});if(r2.ok)toast("Warning sent")});return}
  case "adrn":{if(!confirm("Reset this player's name to “Player”?"))return;r=await rpc("admin_reset_name",{p_user:id});if(r.ok){toast("Name reset");adLoad()}return}
  case "adbx":{var bxv=prompt("Bonus XP for this player (counts toward their global level, 0 clears it):","");if(bxv===null)return;r=await rpc("admin_bonus_xp",{p_user:id,p_xp:Math.max(0,parseInt(bxv,10)||0)});if(r.ok)toast("Done");return}
  case "addel":{if(!confirm("Delete this account for good? This cannot be undone."))return;var dn=prompt("Type DELETE to confirm:","");if(dn!=="DELETE")return;r=await rpc("admin_delete_account",{p_user:id});if(r.ok){toast("Account deleted");AD.open=null;adLoad()}return}
  case "ades":{r=await rpc("admin_escalate",{p_report:+id,p_on:b.dataset.x==="on"});if(r.ok){toast(b.dataset.x==="on"?"Sent to level 2":"Flag cleared");adLoad()}return}
  case "adlk":{if(!confirm("Lock this room now? Nobody new can join and submissions close."))return;r=await rpc("admin_end_room",{p_code:id});if(r.ok){toast("Room locked");adLoad()}return}
  case "adsite":{if(alv()<3)return;var sx=b.dataset.x;if(sx==="banner"){var bi=document.getElementById("ad_bn");r=await rpc("admin_config_set",{p_key:"banner",p_value:(bi&&bi.value.trim())?bi.value.trim().slice(0,200):""})}else if(sx==="unbanner"){r=await rpc("admin_config_set",{p_key:"banner",p_value:""})}else{var pz=!(AD.d&&AD.d.paused);r=await rpc("admin_config_set",{p_key:"paused",p_value:pz})}if(r.ok){toast("Saved");await loadCfg();adLoad()}return}
  case "adcsv":{if(alv()<3||!AD.d||!AD.d.length)return;var rows=[["time","action","target","detail"]].concat(AD.d.map(function(l){return [l.at,l.action,l.target||"",l.detail||""]}));var csv=rows.map(function(rw){return rw.map(function(c){c=String(c==null?"":c);if(/^[=+\-@]/.test(c))c="'"+c;return '"'+c.replace(/"/g,'""')+'"'}).join(",")}).join("\n");var bl=new Blob([csv],{type:"text/csv"}),a2=document.createElement("a");a2.href=URL.createObjectURL(bl);a2.download="hot-seat-log.csv";document.body.appendChild(a2);a2.click();setTimeout(function(){URL.revokeObjectURL(a2.href);a2.remove()},500);return}
  case "adu":{var ux=b.dataset.x,un=null;if(/^(suspend|ban)$/.test(ux)){un=prompt("Reason (shown to them and in the log):","");if(un===null)return}if(ux==="ban"&&!confirm("Ban this account?"))return;r=await rpc("admin_user_action",{p_user:id,p_action:ux,p_hours:b.dataset.h?+b.dataset.h:null,p_reason:un||null});if(r.ok){toast("Done");adLoad()}return}
  case "adi":{var ix=b.dataset.x,inn=null;if(ix==="pull"){inn=prompt("Reason (optional):","");if(inn===null)return}r=await rpc("admin_item_action",{p_item:id,p_action:ix,p_reason:inn||null,p_ban_uploads:!!b.dataset.b});if(r.ok){toast("Done");adLoad()}return}
  case "adj":{r=await rpc("admin_join_room",{p_code:id});if(r.ok){S.screen="room";history.replaceState(null,"",base());await enter(r.data.room_id);render(true)}return}
  case "adtt":{AD.tt=id;if(id!=="music")adStopAudio();render(true);return}
  case "adplay":{adPlay(+id,b.dataset.x==="end");return}
  case "adstop":{adStopAudio();render(true);return}
  case "admeas":{adMeasure(+id);return}
  case "admall":{adMeasureAll();return}
  case "adsnd":{adSnd(id);return}
  case "adbg":{AD.bg=id;render(true);return}
  case "adpin":case "adsz":{var pk=a==="adpin";AD[pk?"pin":"sm"]=!AD[pk?"pin":"sm"];var w=b.closest(".adsw");if(w){if(pk){if(AD.pin){var r0=w.getBoundingClientRect();if(AD.px==null){AD.px=Math.max(0,Math.min(innerWidth-310,r0.left));AD.py=Math.max(0,Math.min(innerHeight-120,r0.top))}w.style.left=Math.round(AD.px)+"px";w.style.top=Math.round(AD.py)+"px"}else{w.style.left="";w.style.top=""}}w.classList.toggle(pk?"pin":"sm",!!AD[pk?"pin":"sm"]);b.classList.toggle("on",!!AD[pk?"pin":"sm"]);b.setAttribute("aria-pressed",String(!!AD[pk?"pin":"sm"]));b.textContent=pk?(AD.pin?"Unpin":"Pin"):(AD.sm?"Normal size":"Small")}return}
  case "adtrig":adTrig(b);return;
  case "adc":{var ck=b.dataset.k;if(ck==="cof"||ck==="cmf"){AD.ch[ck]=null}else adSetCh(ck,id);render(true);return}
  case "adrand":{adRandom();render(true);return}
  case "adpatch":{var pt=adPatchText(+id);try{await navigator.clipboard.writeText(pt);toast("Copied")}catch(e){prompt("Copy this:",pt)}return}
  case "adcopy":{var cj=JSON.stringify({b:AD.ch.b,s:AD.ch.s,h:AD.ch.h,f:AD.ch.f,e:AD.ch.e,m:AD.ch.m,p:AD.ch.p,pc:AD.ch.pc,pd:AD.ch.pd});try{await navigator.clipboard.writeText(cj);toast("Copied")}catch(e){prompt("Copy this:",cj)}return}
  case "adtry":{if(!AD.img)return;var k2=id==="mount"?"cmf":"cof";AD.ch[k2]=AD.img.url;AD.ch[k2==="cof"?"cmf":"cof"]=null;AD.tt="chars";render(true);return}
  case "adlv":{lvBanner(5);return}
  case "adprev":{RC.timers.forEach(clearTimeout);RC.timers=[];var oe=document.getElementById("recap");if(oe)oe.remove();RC.on=false;RC.closed=false;RC.scale=1;RC.preview=true;startRecap(recapDemo());return}
  case "rcback":{rcBack();return}
  case "lvadd":{lvRead();var ll=S.lvn[S.lvn.length-1];S.lvn.push({from:ll?ll.from+1:1,name:""});render(true);return}
  case "lvdel":{lvRead();S.lvn.splice(+id,1);render(true);return}
  case "lvsave":{lvRead();if(!S.lvn.length||S.lvn[0].from!==1){toast("The first name must start at level 1.");return}if(S.lvn.some(function(x){return !x.name})){toast("Give every level range a name.");return}r=await rpc("set_level_names",{p_names:S.lvn});if(r.ok){toast("Level names saved");await loadComm();loadStanding()}return}
  case "lvreset":{S.lvn=[];r=await rpc("set_level_names",{p_names:[]});if(r.ok){toast("Using the default names");await loadComm();loadStanding()}return}
  case "ckick":{if(!confirm("Kick "+(b.dataset.n||"this player")+" from your rooms?"))return;r=await rpc("community_kick",{p_user:id});if(r.ok){toast("Kicked");loadComm()}return}
  case "cban":{var cr=prompt("Ban "+(b.dataset.n||"this player")+" from your community? Reason (optional):","");if(cr===null)return;r=await rpc("community_ban",{p_user:id,p_reason:cr||null});if(r.ok){toast("Banned");loadComm()}return}
  case "cunban":{r=await rpc("community_unban",{p_user:id});if(r.ok){toast("Unbanned");loadComm()}return}
  case "rcshare":return rcShare();
  case "endroom":return recapAsk();
  case "closeroom":return closeAsk();
  case "acct":S.showLogin=!S.showLogin;return render(true);
  case "set":S.setOpen=true;S.showLogin=false;if(id&&stabs().some(function(x){return x[0]===id}))S.stab=id;if(S.stab==="community")loadComm();return render(true);
  case "sdone":S.setOpen=false;return render(true);
  case "gstart":S.guide={id:id,i:0};guideGo(S.guide);guideRender();return;
  case "gnext":if(!S.guide)return;if(S.guide.i>=GUIDES[S.guide.id].steps.length-1){S.guide=null;guideRender();return}S.guide.i++;guideGo(S.guide);guideRender();return;
  case "gprev":if(!S.guide||!S.guide.i)return;S.guide.i--;guideGo(S.guide);guideRender();return;
  case "gclose":S.guide=null;return guideRender();
  case "stab":S.stab=id;if(id==="patch"&&PATCHES.length)ls("hs_pv",PATCHES[0].v);if(id==="community")loadComm();return render(true);
  case "pf":PREF.f=+id;savePref();return render(true);
  case "pk":PREF.k=+id;savePref();return render(true);
  case "chartop":S.fromSet=false;S.setOpen=false;S.charOpen=true;S.showLogin=false;avFix();return render(true);
  case "setchar":S.fromSet=true;S.setOpen=false;S.charOpen=true;S.showLogin=false;avFix();return render(true);
  case "char":S.charOpen=true;S.showLogin=false;avFix();return render(true);
  case "cdone":S.charOpen=false;avFix();if(S.fromSet){S.fromSet=false;S.setOpen=true}return render(true);
  case "cb":S.av.b=id==="f"?"f":"m";return avChanged();
  case "cs":S.av.s=clampI(id,HSA.SKINS.length-1);return avChanged();
  case "chc":S.av.h=clampI(id,7);return avChanged();
  case "ctab":S.ctab=id;return render(true);
  case "cnt":{if(S.av.nt)delete S.av.nt;else{var tn=ntName();if(!tn)return toast("Enter your name first");S.av.nt=tn}return avChanged()}
  case "cwa":S.av.wa=id==="r"?undefined:id;if(!S.av.wa)delete S.av.wa;return avChanged();
  case "cslot":{var sl=b.dataset.slot;if(isLocked(sl,id))return pvToggle(sl,id);if(S.pv&&S.pv.e)delete S.pv.e[sl];markSeen(sl,id);if(id)S.av.e[sl]=id;else if(REQSL.indexOf(sl)>-1)return;else delete S.av.e[sl];return avChanged()}
  case "cpet":{if(isLocked("pet",id))return pvToggle("pet",id);if(S.pv)S.pv.p=null;markSeen("pet",id);if(id){var pd=HSA.PETS.filter(function(x){return x.id===id})[0];if(S.av.p!==id){S.av.pc=pd?pd.c:0;delete S.av.pd}S.av.p=id}else{delete S.av.p;delete S.av.pc;delete S.av.pd}return avChanged()}
  case "cpc":{var pl1=HSA.PALS[S.av.p];S.av.pc=clampI(id,(pl1?pl1.a.length:HSA.PETC.length)-1);return avChanged()}
  case "cpd":{var pl2=HSA.PALS[S.av.p];if(pl2)S.av.pd=clampI(id,pl2.b.length-1);return avChanged()}
  case "cmount":if(isLocked("mount",id))return pvToggle("mount",id);if(S.pv)S.pv.m=null;markSeen("mount",id);S.av.m=id||null;if(id)S.av.cm=null;return avChanged();
  case "cup":{if(S.guest)return toast("Log in to upload your own outfits and mounts.");S.upKind=id==="mount"?"mount":"outfit";var cfi=$("#cfile");if(cfi){cfi.value="";cfi.click()}return}
  case "cequip":{var cit=S.cust.filter(function(x){return x.id===id})[0];if(!cit)return;if(cit.kind==="outfit")S.av.co=S.av.co===cit.path?null:cit.path;else{S.av.cm=S.av.cm===cit.path?null:cit.path;if(S.av.cm)S.av.m=null}return avChanged()}
  case "cren":{var cr=S.cust.filter(function(x){return x.id===id})[0];if(!cr)return;var cnn=prompt("Name this "+cr.kind,cr.name);if(cnn===null)return;r=await rpc("rename_custom_item",{p_item:id,p_name:cnn});if(r.ok){await loadCust();render(true)}return}
  case "cdelc":{var cd=S.cust.filter(function(x){return x.id===id})[0];if(!cd)return;if(!confirm("Delete \""+cd.name+"\"? This can't be undone."))return;r=await rpc("delete_custom_item",{p_item:id});if(!r.ok)return;if(r.data){try{await sb.storage.from("creations").remove([r.data])}catch(e){}}if(S.av.co===cd.path)S.av.co=null;if(S.av.cm===cd.path)S.av.cm=null;await loadCust();return avChanged()}
  case "csave":{var cn=function(k){return Math.max(0,Math.round(+($(k).value)||0))};r=await rpc("set_community",{p_name:($("#cm_name").value||"").trim(),p_sent:cn("#cm_sent"),p_shown:cn("#cm_shown"),p_applause:cn("#cm_app"),p_per:cn("#cm_per")});if(r.ok){toast("Community saved");await loadComm();loadStanding()}return}
  case "cgift":{var gi=$("#gf_item"),gu=$("#gf_user");if(!gi||!gu)return;r=await rpc("gift_item",{p_item:gi.value,p_user:gu.value});if(r.ok)toast("Gifted to "+gu.options[gu.selectedIndex].text.split(" · ")[0]);return}
  case "cequipu":{var cu=S.unl.filter(function(x){return x.path===id})[0];if(!cu)return;if(cu.kind==="outfit")S.av.co=S.av.co===cu.path?null:cu.path;else{S.av.cm=S.av.cm===cu.path?null:cu.path;if(S.av.cm)S.av.m=null}return avChanged()}
  case "ctpl":custTemplate(id==="mount"?"mount":"outfit");return;
  case "oslot":{var osn=clampI(id,2);S.oslot=osn;var osl=S.outfits[osn];if(osl&&osl.a){S.av=cleanAv(osl.a)||S.av;return avChanged()}return render(true)}
  case "osave":{var os2=S.oslot,old=S.outfits[os2];S.outfits[os2]={n:(old&&old.n)||"",a:JSON.parse(JSON.stringify(S.av))};saveOutfits();toast("Saved to "+slotName(os2));return render(true)}
  case "oclr":{var os3=S.outfits[S.oslot];S.outfits[S.oslot]=os3&&os3.n?{n:os3.n,a:null}:null;saveOutfits();return render(true)}
  case "rptc":{var rc=S.cards.filter(function(x){return x.id===+id})[0],ra=rc&&cleanAv(rc.avatar);if(!ra||!ra.co)return;r=await rpc("report_custom_item",{p_path:ra.co,p_note:"reported from a room"});if(r.ok)toast("Reported. Thank you.");return}
  case "cface":S.av.f=clampI(id,HSA.FACES.m.length-1);return avChanged();
  case "icebreak":return iceBreak();
  case "pvclear":S.pv=null;return render(true);
  case "cmot":S.cmot=id;if(id!=="roam")cCenter();return render(true);
  case "cturn":S.cfacing*=-1;if(CREF.flip)CREF.flip.setAttribute("transform",S.cfacing<0?"translate(244 0) scale(-1 1)":"");return;
  case "twitch":return loginTwitch();
  case "email":return loginEmail();
  case "logout":return logout();
  case "rl":await rpc("set_require_login",{p_room:rm,p_on:!S.room.require_login});break;
  case "ban":{var bm=S.members.filter(function(x){return x.user_id===id})[0],bc=S.cards.filter(function(x){return x.sender_user===id})[0],bn=(bm&&bm.name)||(bc&&bc.sender_name)||"this person";if(!confirm("Ban "+bn+"? They can't rejoin this room while logged in to the same account."))return;await rpc("ban_member",{p_room:rm,p_user:id});break}
  case "sa":await rpc("set_show_avatars",{p_room:rm,p_on:S.room.show_avatars===false});break;
  case "cc":await rpc("set_allow_creators",{p_room:rm,p_on:!S.room.allow_creator_content});break;
  case "unban":await rpc("unban_member",{p_room:rm,p_user:id});break;
  case "twgo":{if(TW.want){twStop()}else{var tc=twChan(($("#twch")||{}).value);if(!tc)return toast("Enter your Twitch channel name");twStart(tc)}return render(true)}
  case "twcmd":case "twdef":{var d=b.dataset.a==="twdef"?{ask:TWDEF.ask,anon:TWDEF.anon,help:TWDEF.help,wyr:TWDEF.wyr}:(TW.d||TW.cmd),n={};
    for(var k in TWDEF){n[k]=twWord(d[k]);if(!n[k])return toast("Use 2 to 25 letters, numbers or underscores for each command")}
    if(n.ask===n.anon||n.ask===n.help||n.anon===n.help||n.wyr===n.ask||n.wyr===n.anon||n.wyr===n.help||/^(a|b|1|2)$/.test(n.wyr))return toast("Each command needs to be different");
    TW.cmd=n;TW.d=null;ls("hs_twcmd",b.dataset.a==="twdef"?null:JSON.stringify(n));toast("Commands saved");return render(true)}
  case "codeeye":S.codeShow=!S.codeShow;return render(true);
  case "rmtgl":ls("hs_rm",ls("hs_rm")==="1"?"0":"1");if(window.MOT)MOT.apply();return render(true);
  case "watchtgl":S.watch=S.watch===false;ls("hs_watch",S.watch?"1":"0");if(S.watch){S.msig=null;miniPoll()}return render(true);
  case "twlink":{try{ls("hs_pending_code",S.room?"":(S.start.code||""));var lr=await sb.auth.linkIdentity({provider:"twitch",options:{redirectTo:base()}});if(lr&&lr.error)toast(lr.error.message||"Could not connect Twitch")}catch(e){toast("Could not connect Twitch")}return}
  case "copycode":{var cc2=S.room&&S.room.code||"";try{await navigator.clipboard.writeText(cc2)}catch(x){try{var ta=document.createElement("textarea");ta.value=cc2;document.body.appendChild(ta);ta.select();document.execCommand("copy");ta.remove()}catch(y){}}return toast("Room code copied")}
  case "copy":{var i=b.previousElementSibling||b.parentNode.previousElementSibling;i.select();try{await navigator.clipboard.writeText(i.value)}catch(x){try{document.execCommand("copy")}catch(y){}}try{i.setSelectionRange(0,0);i.blur()}catch(z){}return toast("Copied")}
  case "pop":{if(!S.token)return toast("Stream link is not ready yet");var w=null;try{w=window.open(streamUrl(),"hs_stream","width=620,height=420")}catch(e){}if(!w)toast("Pop-up blocked. Allow pop-ups for this page.");return}
  case "subs":await rpc("set_submissions",{p_room:rm,p_open:!S.room.submissions_open});break;
  case "pm":{var m=S.members.filter(function(x){return x.user_id===id})[0];if(!m)return;await rpc("set_member",{p_room:rm,p_user:id,p_mod:m.role!=="mod",p_plays:false});break}
  case "pp":{var m2=S.members.filter(function(x){return x.user_id===id})[0];if(!m2)return;await rpc("set_member",{p_room:rm,p_user:id,p_mod:true,p_plays:!m2.plays});break}
  case "pr":await rpc("remove_member",{p_room:rm,p_user:id});break;
  case "submit":{var t=($("#q").value||"").trim();if(!t)return toast("Write a question first");
   if(S.room.mode==="trivia"){var an=(($("#ans")||{}).value||"").trim();if(!an)return toast("Write the answer for the back of the card");
    r=await rpc("submit_trivia",{p_code:S.room.code,p_question:t,p_answer:an,p_name:myName(),p_anon:$("#an").checked,p_avatar:(S.avSet||ls("hs_av"))?S.av:null});
    if(!r.ok)return;S.draft.text="";S.draft.ans="";S.coolUntil=Date.now()+cdSecs()*1000;if(S.cdT){clearInterval(S.cdT);S.cdT=0}toast("Card sent!");sndSend();break}
   var args={p_code:S.room.code,p_body:t,p_name:myName(),p_anon:$("#an").checked,p_avatar:(S.avSet||ls("hs_av"))?S.av:null},af=null,ab=null;
   if(!S.noArt&&S.room.allow_art!==false){af=await artOut("f");ab=await artOut("b");if(af==="TOO_BIG"||ab==="TOO_BIG")return toast("That drawing is too detailed to send. Try Undo or Clear on the side with the most scribbles.")}
   if(af||ab){var a2=Object.assign({},args);if(af)a2.p_art_f=af;if(ab)a2.p_art_b=ab;var rr=await sb.rpc("submit_card",a2);
    if(rr.error&&/schema cache|Could not find the function|PGRST202/i.test((rr.error.message||"")+(rr.error.code||""))){S.noArt=true;toast("Sent without the drawing. The host needs to run the art update first.");r=await rpc("submit_card",args)}
    else if(rr.error){toast(rr.error.message||"Something went wrong");if(/^LOGIN_REQUIRED:/.test(rr.error.message||"")){S.showLogin=true;render(true)}return}
    else r={ok:true,data:rr.data}}
   else r=await rpc("submit_card",args);
   if(!r.ok)return;S.draft.text="";S.art={f:"",b:""};S.artH={f:[""],b:[""]};S.artR={f:[],b:[]};S.aside="f";S.coolUntil=Date.now()+cdSecs()*1000;if(S.cdT){clearInterval(S.cdT);S.cdT=0}toast("Card sent!");sndSend();break}
  case "draw":r=await rpc("draw_card",{p_room:rm});if(r.ok&&!r.data)toast("No cards waiting yet");S.peek=false;break;
  case "peek":S.peek=!S.peek;return render(true);
  case "reject":await rpc("reject_card",{p_card:+id});S.peek=false;break;
  case "reveal":r=await rpc("reveal_card",{p_card:+id});if(r.ok)toast("Card is on stream");S.peek=false;break;
  case "clap":{audioCtx();var cc=S.cards.filter(function(c){return c.id===+id})[0];r=await rpc("applaud_card",{p_card:+id});if(!r.ok)return;clapNow();var q=r.data||{};toast(q.xp?"Applause! +"+q.xp+" XP"+(cc&&!cc.anon&&cc.sender_name?" for "+cc.sender_name:""):q.first?"Applause!":"Applause! (bonus XP already given)");return}
  case "msh":MU.sh=!MU.sh;MU.played=MU.sh?[MU.i]:[];saveMu();return render(true);
  case "mrp":MU.rp=MU.rp==="off"?"all":MU.rp==="all"?"one":"off";saveMu();return render(true);
  case "mbg":MU.bgm=!MU.bgm;saveMu();muApply();return render(true);
  case "mauto":MU.auto=!MU.auto;saveMu();return render(true);
  case "mpop":{var pw=null;try{pw=window.open(base()+"#mplayer","hs_mplayer","width=640,height=470")}catch(e){}if(!pw)toast("Pop-up blocked. Allow pop-ups for this site.");return}
  case "shownext":{r=await rpc("draw_card",{p_room:rm});if(!r.ok)return;if(!r.data||!r.data.id){toast("No cards waiting yet");break}r=await rpc("reveal_card",{p_card:+r.data.id});if(r.ok)toast("Card is on stream");S.peek=false;break}
  case "mpos":S.plBottom=!S.plBottom;ls("hs_plpos",S.plBottom?"b":"t");return render(true);
  case "rvnext":{if(!S.noNext){var sr=await sb.rpc("skip_next",{p_room:rm});if(sr.error){S.noNext=true}else{await loadAll(true);return}}var rp=S.cards.filter(function(c){return c.status==="pending"&&c.id!==S.rv});if(rp.length)S.rv=rp[Math.floor(Math.random()*rp.length)].id;return render(true)}
  case "mpp":muToggle();return;
  case "mnx":muStep(1);return;
  case "mpv":muStep(-1);return;
  case "mpl":MU.open=!MU.open;return render(true);
  case "mtog":muSong(id);return;
  case "mpick":{var pi=PL.map(function(x){return x.id}).indexOf(id);if(pi>-1&&muOn(pi))muLoad(pi);return}
  case "vreset":VOL={m:100,s:70,u:60};saveVol();muApply();return render(true);
  case "snd":clapNow();S.needSound=false;return render(true);
  case "clear":await rpc("clear_stream",{p_room:rm});break;
  case "rx":{if(Date.now()-(S.rxCd||0)<1000)return;S.rxCd=Date.now();if(isHost()||!rxStage(id))rxFloat(id);var rrx=await sb.rpc("send_reaction",{p_room:rm,p_emote:id});if(rrx.error)toast(rrx.error.message||"Couldn't send that");return}
  case "rxtgl":await rpc("host_set_reactions",{p_room:rm,p_on:S.room.reactions===false});break;
  case "emadd":{var ef=$("#emfile");if(ef)ef.click();return}
  case "emdel":{if(!confirm("Delete this emote?"))return;r=await rpc("delete_emote",{p_id:id});if(r.ok){var pp=b.dataset.p||r.data;if(pp)try{await sb.storage.from("creations").remove([pp])}catch(e){}S.emT=0;S.emotes=(S.emotes||[]).filter(function(x){return x.id!==id});render(true)}return}
  case "savedl":saveDownload();return;
  case "saveup":{var sf=$("#savefile");if(sf)sf.click();return}
  case "mode":if(S.cards.some(function(c){return c.status==="revealed"}))await rpc("clear_stream",{p_room:rm});if(S.room.poll&&id!==(S.room.poll.kind==="ttl"?"ttl":"wyr"))await rpc("host_end_poll",{p_room:rm});if(id!=="wyr"){if(S.room.timer)await rpc("host_set_timer",{p_room:rm,p_secs:0})}await rpc("host_set_mode",{p_room:rm,p_mode:id});break;
  case "rstart":await rpc("host_start_round",{p_room:rm,p_secs:+id});break;
  case "rend":await rpc("host_end_round",{p_room:rm});break;
  case "flip":await rpc("host_flip_card",{p_room:rm});break;
  case "pollnow":{var pn=WYR[Math.floor(Math.random()*WYR.length)];await rpc("host_start_poll",pollArgs(rm,pn[0],pn[1]));break}
  case "timerc":{var tn=Math.round(+S.tc);if(!(tn>=5&&tn<=600))return toast("Enter 5 to 600 seconds");await rpc("host_set_timer",{p_room:rm,p_secs:tn});break}
  case "timer":await rpc("host_set_timer",{p_room:rm,p_secs:+id});break;
  case "pollstart":{var wa=(S.wa||"").trim(),wb=(S.wb||"").trim();if(!wa||!wb)return toast("Type both options.");r=await rpc("host_start_poll",pollArgs(rm,wa,wb));if(r.ok){S.wa="";S.wb=""}break}
  case "ttlstart":{var ts=(S.ts||["","",""]).map(function(x){return (x||"").trim()});if(!ts[0]||!ts[1]||!ts[2])return toast("Write all three statements.");var to={p_room:rm,p_s1:ts[0],p_s2:ts[1],p_s3:ts[2]};if((S.pt|0)>0)to.p_secs=S.pt|0;TW.pv=null;r=await rpc("host_start_ttl",to);if(r.ok)S.ts=["","",""];break}
  case "ttlreveal":{var tp=S.room.poll;if(!tp||tp.kind!=="ttl")return;await twPush(true);r=await rpc("host_reveal_ttl",{p_room:rm,p_poll:tp.id,p_lie:+id});break}
  case "pollt":S.pt=+id||0;return render(true);
  case "pollrand":{var pr=WYR[Math.floor(Math.random()*WYR.length)];S.wa=pr[0];S.wb=pr[1];return render(true)}
  case "wyrgo":{var wx=(S.wq||[]).filter(function(x){return x.id===id})[0];if(!wx)return;r=await rpc("host_start_poll",pollArgs(rm,wx.a,wx.b));if(r.ok){await rpc("host_wyr_mark",{p_room:rm,p_id:id,p_status:"used"});wyrLoad(true)}break}
  case "wyrnext":{var lr=await sb.rpc("host_wyr_list",{p_room:rm});var pl2=(lr.data||[]).filter(function(x){return x.st==="pending"});if(!pl2.length)return toast("No chat suggestions waiting");var pk=pl2[Math.floor(Math.random()*pl2.length)];r=await rpc("host_start_poll",pollArgs(rm,pk.a,pk.b));if(r.ok){await rpc("host_wyr_mark",{p_room:rm,p_id:pk.id,p_status:"used"});wyrLoad(true)}break}
  case "wyrno":await rpc("host_wyr_mark",{p_room:rm,p_id:id,p_status:"dismissed"});S.wq=(S.wq||[]).filter(function(x){return x.id!==id});S.wqSig="";return render(true);
  case "wyrclr":await rpc("host_wyr_clear",{p_room:rm});S.wq=[];S.wqSig="";return render(true);
  case "wyrsend":{var d2=S.wsub||{},sa=(d2.a||"").trim(),sb2=(d2.b||"").trim();if(!sa||!sb2)return toast("Type both options.");r=await rpc("submit_wyr",{p_room:rm,p_a:sa,p_b:sb2,p_name:myName()});if(r.ok){var dd=r.data||{};if(dd.reason==="slow")return toast("Wait a few seconds between suggestions");if(dd.reason==="paused")return toast("The host has paused new suggestions");if(dd.reason==="full"||dd.reason==="busy")return toast("The host's list is full right now");if(!dd.ok)return toast("That one could not be sent");S.wsub={a:"",b:""};toast(dd.caught?"Sent":"Sent to the host")}return render(true)}
  case "pollclose":await rpc("host_close_poll",{p_room:rm});break;
  case "pollend":TW.pv=null;await rpc("host_end_poll",{p_room:rm});break;
  case "wvote":{var pid=S.room.poll&&S.room.poll.id;r=await rpc(S.room.poll&&S.room.poll.kind==="ttl"?"ttl_vote":"poll_vote",{p_room:rm,p_choice:+id});if(r.ok){S.wv={id:pid,c:+id};render(true)}return}
  case "who":S.rev[id]=true;return render(true);
  case "rm":await rpc("remove_card",{p_card:+id});break;
  case "discard":await rpc("discard_card",{p_card:+id});break;
  case "cleard":{var nd=S.cards.filter(function(c){return c.status==="done"||c.status==="rejected"||c.status==="removed"}).length;if(!nd)return;if(!confirm("Clear "+nd+" cards from the discard pile? This can't be undone."))return;var cr=await rpc("clear_discards",{p_room:rm});if(cr.ok)toast("Discard pile cleared");break}
  case "restore":await rpc("restore_card",{p_card:+id});break;
  case "addw":{var inp=$("#fw-"+id),w=(inp.value||"").trim();if(!w)return;r=await rpc("add_word",{p_room:rm,p_kind:id,p_word:w});if(r.ok)inp.value="";break}
  case "delw":await rpc("remove_word",{p_room:rm,p_kind:id,p_word:b.dataset.w});break;
  case "cdset":{var cv=parseInt(($("#cd_in")||{}).value,10);if(isNaN(cv)||cv<0||cv>600){toast("Pick a number from 0 to 600.");return}r=await rpc("set_card_cooldown",{p_room:rm,p_secs:cv});if(r.ok){S.room.card_cooldown=cv;toast(cv?"Saved. Players wait "+cv+" seconds between cards.":"Saved. The limit is off.");render(true)}return}
  case "blkopen":return blkOpen();
  case "blkx":{var bm=document.getElementById("blkm");if(bm)bm.remove();return}
  case "blkgo":{var bw=document.getElementById("bk_who");if(!bw)return;var bo=bw.options[bw.selectedIndex];r=await rpc("block_player",{p_user:bw.value,p_name:bo?bo.dataset.n:null});if(r.ok){var bm2=document.getElementById("blkm");if(bm2)bm2.remove();await loadBlocks();toast("Blocked.")}return}
  case "unblk":{r=await rpc("unblock_player",{p_user:id});if(r.ok){await loadBlocks();toast("Unblocked.")}return}
  case "delacct":{if(!confirm("Delete your account? It will be removed for good after 30 days. You can restore it any time before then."))return;r=await rpc("delete_my_account");if(r.ok){if(S.room)leaveRoom("");S.del=r.data;S.setOpen=false;S.charOpen=false;render(true)}return}
  case "restoreacct":{r=await rpc("restore_my_account");if(r.ok){S.del=null;toast("Welcome back! Your account is restored.");render(true)}return}
  case "recx":{var rcm=document.getElementById("recm");if(rcm)rcm.remove();return}
  case "recsend":{var rmg=document.getElementById("rec_msg");if(rmg)rmg.textContent="Sending…";try{var rr2=await fetch(CFG.url+"/functions/v1/owner-recovery",{method:"POST",headers:{apikey:CFG.key,Authorization:"Bearer "+CFG.key,"Content-Type":"application/json"},body:"{}"});var rj=await rr2.json().catch(function(){return {}});if(rmg)rmg.textContent=rr2.ok?"If this was accepted, an email with the subject \"Hot Seat Recovery\" is on its way. It can take a minute.":(rj.error||"That did not work. Try again later.")}catch(e){if(rmg)rmg.textContent="Could not reach the server."}return}
  case "tgl":await rpc("set_filter_on",{p_room:rm,p_kind:id,p_on:!(id==="ban"?S.room.ban_on:S.room.censor_on)});break;
  case "preset":case "reset":{var k=a==="reset"?(S.theme.base||"stage"):id,pr=PRE[k];if(!pr)return;S.theme.bg=pr.bg;S.theme.sf=pr.sf;S.theme.ac=pr.ac;S.theme.tl=pr.tl;S.theme.ink=pr.ink||"#f3ece0";if(a==="preset"&&pr.pat)S.theme.pat=pr.pat;S.theme.preset=k;S.theme.base=k;applyTheme();localTheme();shareTheme();return render(true)}
  case "aside":S.aside=id==="b"?"b":"f";return render(true);
  case "atool":ART.tool=id;return render(true);
  case "acol":ART.col=id;if(ART.tool==="eraser")ART.tool="pen";sndColor(id);return render(true);
  case "afill":ART.fill=!ART.fill;sndToggle(ART.fill);return render(true);
  case "aundo":{sndUndo();var H=S.artH[S.aside];if(H.length>1){S.artR[S.aside].push(H.pop());S.art[S.aside]=H[H.length-1]}return render(true)}
  case "aredo":{var H2=S.artH[S.aside],R2=S.artR[S.aside];if(R2.length){sndRedo();var nx=R2.pop();H2.push(nx);S.art[S.aside]=nx}return render(true)}
  case "aclr":sndClear();S.art[S.aside]="";S.artH[S.aside].push("");S.artR[S.aside]=[];return render(true);
  case "dsz":S.dsz=+id||5;S.dpg=0;return render(true);
  case "dpg":S.dpg=Math.max(0,(S.dpg||0)+(+id||0));return render(true);
  case "ra":await rpc("set_allow_art",{p_room:rm,p_on:S.room.allow_art===false});break;
  case "hostav":S.theme.hostav=S.theme.hostav===false;localTheme();shareTheme();return render(true);
  case "pat":S.theme.pat=id;applyTheme();localTheme();shareTheme();return render(true);
  case "bgclear":S.theme.img="";applyTheme();return render(true);
  }
  await loadAll(true);render(true);
}
document.addEventListener("click",async function(e){var b=e.target.closest("button");if(!b)return;
  if(b.dataset.v){S.view=b.dataset.v;return render(true)}
  var a=b.dataset.a;if(!a||b.disabled)return;
  b.disabled=true;try{await act(a,b.dataset.id,b)}catch(err){toast("Something went wrong. Try again.")}finally{b.disabled=false}});
document.addEventListener("visibilitychange",function(){muApply()});
document.addEventListener("toggle",function(e){var d=e.target;if(d&&d.dataset&&d.dataset.keep)S[d.dataset.keep]=d.open},true);
document.addEventListener("change",async function(e){var t=e.target,row=t&&t.closest&&t.closest("[data-rw]");
  if(row&&(t.hasAttribute("data-rwm")||t.hasAttribute("data-rwl"))){var sel=row.querySelector("[data-rwm]"),lv=row.querySelector("[data-rwl]"),md=sel.value,lvl=Math.min(100,Math.max(2,Math.round(+(lv&&lv.value)||2)));
    var rr=await rpc("set_reward",{p_item:row.dataset.rw,p_mode:md,p_level:md==="level"?lvl:null});if(rr.ok)await loadComm();render(true);return}
  if(t&&t.id==="ttl"){var tv=t.value;sb.rpc("set_title",{p_title:tv}).then(function(r){if(r.error){toast(r.error.message||"Couldn't change your title");render(true)}else{S.title=tv;toast(tv?"Title set: "+tv:"Title removed")}});return}
  if(t&&t.id==="savefile"&&t.files&&t.files[0]){saveRestore(t.files[0]);t.value=""}
  if(t&&t.id==="emfile"&&t.files&&t.files[0]){emUpload(t.files[0]);t.value=""}
  if(t&&t.id==="cfile"&&t.files&&t.files[0])custUpload(t.files[0])});
document.addEventListener("input",function(e){var t=e.target,k=t.dataset&&t.dataset.t;
  if(t.id==="cq"){S.cq=t.value;var cg=document.getElementById("cgrid");if(cg)cg.innerHTML=charGrid(S.ctab);return}
  if(t.type==="range"&&(t.dataset.vol||t.dataset.mseek))t.style.setProperty("--p",((t.value-t.min)/((t.max-t.min)||1)).toFixed(4));
  if(t.dataset&&t.dataset.mseek){var ma=MU.a,md=muDur();if(ma&&md)ma.currentTime=+t.value/1000*md;return}
  if(t.dataset&&t.dataset.vol){VOL[t.dataset.vol]=+t.value;saveVol();muApply();var vv=$("#vv-"+t.dataset.vol);if(vv)vv.textContent=t.value+"%";return}
  if(k){S.theme[k]=k==="dim"?+t.value:t.value;if(k!=="dim")S.theme.preset="custom";applyTheme();localTheme();shareTheme();return}
  if(t.id==="q"){S.draft.text=t.value;var c=$("#cc");if(c)c.textContent=t.value.length+" / 300 characters";var apv=$("#artpv");if(apv){apv.textContent=t.value;fit()}}
  if(t.dataset&&t.dataset.art){var ak=t.dataset.art;ART[ak]=ak==="sz"?+t.value:t.value;if(ak==="sz")t.style.setProperty("--p",((+t.value-1)/23).toFixed(4));else{document.querySelectorAll(".artbox .sw").forEach(function(x){x.classList.remove("on");x.setAttribute("aria-pressed","false")})}return}
  if(t.id==="nm")S.draft.name=t.value;
  if(t.id==="oname"){var sx=S.outfits[S.oslot]||(S.outfits[S.oslot]={n:"",a:null});sx.n=t.value.slice(0,20);if(!sx.n&&!sx.a)S.outfits[S.oslot]=null;saveOutfits();var chb=document.querySelector('[data-a=oslot][data-id="'+S.oslot+'"]');if(chb)chb.innerHTML=slotLbl(S.oslot);return}
  if(t.id==="tc")S.tc=t.value;if(t.id==="ans")S.draft.ans=t.value;
  if(t.id==="ptc"){var cv=Math.round(+t.value);S.pt=cv>=5?Math.min(cv,600):0;return}if(/^ts[123]$/.test(t.id)){S.ts=S.ts||["","",""];S.ts[+t.id.charAt(2)-1]=t.value}if(t.id==="wa")S.wa=t.value;if(t.id==="wb")S.wb=t.value;
  if(t.id==="sa"||t.id==="sb2"){S.wsub=S.wsub||{a:"",b:""};S.wsub[t.id==="sa"?"a":"b"]=t.value}
  if(t.id==="jc")S.start.code=t.value.toUpperCase();
  if(t.id==="jn")S.start.name=t.value;
  if(t.dataset&&t.dataset.twc){TW.d=TW.d||{ask:TW.cmd.ask,anon:TW.cmd.anon,help:TW.cmd.help,wyr:TW.cmd.wyr};TW.d[t.dataset.twc]=t.value}});
document.addEventListener("change",function(e){var t=e.target;
  if(t.id==="ccat"){S.ccat=t.value;var cg=document.getElementById("cgrid");if(cg)cg.innerHTML=charGrid(S.ctab);return}
  if(t.id==="cown"){S.cown=t.checked;var cg2=document.getElementById("cgrid");if(cg2)cg2.innerHTML=charGrid(S.ctab);return}
  if(t.id==="an")S.draft.anon=t.checked;
  if(t.id==="bgf"&&t.files[0]){var f=t.files[0];if(f.size>1500000)return toast("Image too large (max 1.5 MB)");var r=new FileReader();r.onload=function(){S.theme.img=r.result;applyTheme();render(true)};r.readAsDataURL(f)}});
document.addEventListener("focusout",function(){if(S.dirty)setTimeout(function(){if(S.dirty)render()},120)});
document.addEventListener("visibilitychange",function(){if(!document.hidden&&S.room)loadAll(true)});

