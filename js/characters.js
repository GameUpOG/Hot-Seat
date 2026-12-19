/* Hot Seat: the character system (HSA): items, hair, faces, mounts, pets. Plain script, shares globals with the other files; keep the load order from index.html. */
/* ---------- characters ---------- */
var HSA=(function(){
var OL="#2a1d17",GOLD="#f2c230";
function SA(x2){x2=x2||"";return (x2.indexOf("stroke=")<0?' stroke="'+OL+'"':"")+(x2.indexOf("stroke-width")<0?' stroke-width="3.5"':"")+" "+x2}
function R(x,y,w,h,r,f,x2){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'" stroke-linejoin="round"'+SA(x2)+'/>'}
function E(cx,cy,rx,ry,f,x2){return '<ellipse cx="'+cx+'" cy="'+cy+'" rx="'+rx+'" ry="'+ry+'" fill="'+f+'"'+SA(x2)+'/>'}
function P(d,f,x2){return '<path d="'+d+'" fill="'+f+'" stroke-linejoin="round" stroke-linecap="round"'+SA(x2)+'/>'}
function Ln(d,s,w){return '<path d="'+d+'" fill="none" stroke="'+s+'" stroke-width="'+(w||3)+'" stroke-linecap="round"/>'}
function Dot(cx,cy,r,f){return '<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="'+f+'" stroke="'+OL+'" stroke-width="2"/>'}
function blob(pts,r,c){var a="",b="";pts.forEach(function(q){a+='<circle cx="'+q[0]+'" cy="'+q[1]+'" r="'+(r+2)+'" fill="'+OL+'"/>';b+='<circle cx="'+q[0]+'" cy="'+q[1]+'" r="'+r+'" fill="'+c+'"/>'});return a+b}

/* ---------- body shapes (3/4 view, facing right). Female shapes include the bust and hips ---------- */
function chestD(f){return f?"M106 106H138Q146 106 146 114Q157 124 155 136Q153 146 145 148L145 156H106Q98 156 98 146V116Q98 106 106 106Z":"M106 106H138Q146 106 146 116V146Q146 156 138 156H106Q98 156 98 146V116Q98 106 106 106Z"}
function bustLines(f){return f?Ln("M108 140Q126 152 148 146","rgba(0,0,0,.25)",2.5)+Ln("M114 126Q122 136 136 138","rgba(0,0,0,.18)",2):""}
function waistD(f){return f?"M103 150H141V172Q141 178 135 178H109Q103 178 103 172Z":"M100 150H144V172Q144 178 138 178H106Q100 178 100 172Z"}
function hemD(f){return f?"M103 148H141V162H103Z":"M100 148H144V162H100Z"}
var SX={armN:100,armF:134};

/* ---------- clothing (each item draws one body part; chests use the body's own shape so a chest always shows) ---------- */
function tee(c,stripes){return function(p,k){switch(p){
  case "chest":return P(chestD(k.fem),c)+(stripes?Ln("M100 120H142M100 134H142M100 148H142","#fff",4):"")+bustLines(k.fem);
  case "waist":return P(hemD(k.fem),c);
  case "armN":case "armF":return R(SX[p],112,18,22,8,c);
  default:return ""}}}
function hoodie(c,dk){return function(p,k){switch(p){
  case "chest":return P(chestD(k.fem),c)+P("M100 108Q124 130 146 110L146 116Q124 138 100 114Z",dk)+R(108,138,30,13,5,dk)+bustLines(k.fem);
  case "waist":return P(hemD(k.fem),c);
  case "armN":case "armF":return R(SX[p],112,18,38,8,c)+R(SX[p]-1,146,20,7,3,dk);
  default:return ""}}}
function jacket(c,dk){return function(p,k){switch(p){
  case "chest":return P(chestD(k.fem),c)+Ln("M122 108V156","#b8b8c8",2.5)+P("M104 107L122 126L110 140Z",dk)+bustLines(k.fem);
  case "waist":return P(hemD(k.fem),c);
  case "armN":case "armF":return R(SX[p]-1,112,20,38,8,c);
  default:return ""}}}
function lab(p,k){switch(p){
  case "chest":return P(chestD(k.fem),"#f4f6fa")+Ln("M122 108V156","#c9d0de",2.5)+bustLines(k.fem);
  case "waist":return P(k.fem?"M103 148H141L146 198H98Z":"M100 148H144L148 198H96Z","#f4f6fa")+Ln("M122 156V196","#c9d0de",2.5)+R(106,166,16,14,3,"#e1e6ef");
  case "armN":case "armF":return R(SX[p]-1,112,20,38,8,"#f4f6fa");
  default:return ""}}
function cape(p){switch(p){
  case "back":return P("M104 108L78 216Q124 234 170 216L144 108Z","#7b2cbf")+Ln("M124 112V228","#5b1d94",3);
  case "chest":return E(106,112,5,5,GOLD,'stroke-width="2.5"')+E(142,112,5,5,GOLD,'stroke-width="2.5"')+Ln("M110 113Q124 121 138 113",GOLD,2.5);
  default:return ""}}
function pearls(){var s="";for(var i=0;i<=6;i++){var t=i/6,u=1-t,x=u*u*104+2*u*t*124+t*t*144,y=u*u*110+2*u*t*140+t*t*112;s+=Dot(x.toFixed(1),y.toFixed(1),4.2,"#f8f4ee")}return s}
function pants(c,short,stripe){return function(p,k){var h=short?28:52;switch(p){
  case "waist":return P(waistD(k.fem),c)+Ln(k.fem?"M104 158H142":"M102 158H142","rgba(0,0,0,.3)",3);
  case "legN":return R(101,170,22,h,9,c)+(stripe&&!short?Ln("M105 186V216","#fff",3):"");
  case "legF":return R(119,170,22,h,9,c)+(stripe&&!short?Ln("M123 186V216","#fff",3):"");
  default:return ""}}}
function wboot(cx,top,main,sole,acc,trim){return R(cx-23,231,52,8,4,sole)+P("M"+(cx-19)+" "+top+"H"+(cx+10)+"V212Q"+(cx+12)+" 217 "+(cx+22)+" 220Q"+(cx+32)+" 224 "+(cx+29)+" 232H"+(cx-19)+"Z",main)+(acc?Ln("M"+(cx-16)+" 225Q"+cx+" 219 "+(cx+14)+" 228",acc,3.4):"")+Ln("M"+(cx-16)+" "+(top+7)+"H"+(cx+7),trim,3)}
function wedge(cx,main,sole,acc,trim){return R(cx-23,231,52,8,4,sole)+P("M"+(cx-19)+" 207H"+(cx+8)+"Q"+(cx+12)+" 216 "+(cx+22)+" 220Q"+(cx+32)+" 224 "+(cx+29)+" 232H"+(cx-19)+"Z",main)+Ln("M"+(cx-16)+" 224Q"+cx+" 218 "+(cx+14)+" 228",acc,3.4)+Ln("M"+(cx-14)+" 213H"+(cx+4),trim,2.4)}
function shoes(kind){return function(p){if(p!=="footN"&&p!=="footF")return "";var cx=p==="footN"?118:136;
  if(kind==="sneak")return wedge(cx,"#fff","#c8ccd6","#d1202f","#9aa3b5");
  if(kind==="boot")return wboot(cx,196,"#7a4a24","#3a2210","#4a2c14","#4a2c14");
  return wedge(cx,GOLD,"#c9a02a","#fff3b0","#c9a02a")}}

/* ---------- hair (works for either body) ---------- */
var CAPD="M81 68Q76 26 124 26Q172 26 167 64Q158 44 138 40Q112 52 90 52Q84 58 81 68Z";
function hair(id,name,o){return {id:id,name:name,d:function(p,k){var f=o[p];return f?f(k.hair):""}}}
function hat(fn){return function(p){return p==="head"?'<g transform="translate(4 -2)">'+fn()+'</g>':""}}
var ITEMS={
 hair:[
  hair("short","Short",{head:function(c){return P(CAPD,c)}}),
  hair("spiky","Spiky",{head:function(c){return '<g transform="translate(124 62) scale(.98 1.36) translate(-124 -62)">'+P("M81 66L82 36L98 46L104 20L118 38L130 16L142 38L156 24L158 46L168 40L167 64Q158 44 138 42Q112 52 90 52Q84 58 81 66Z",c)+'</g>'}}),
  hair("curly","Curly",{head:function(c){return blob([[92,48],[106,34],[124,28],[142,32],[156,44],[88,64],[162,60]],13,c)}}),
  hair("mohawk","Mohawk",{head:function(c){return P("M106 38L110 4L122 24L134 0L140 36Q124 44 106 38Z",c)}}),
  hair("buzz","Buzz cut",{head:function(c){return P(CAPD,c,'opacity=".55"')}}),
  hair("long","Long",{back:function(c){return P("M78 58Q76 22 124 22Q172 22 170 58L178 158Q152 172 124 164Q96 172 70 158Z",c)},head:function(c){return P(CAPD,c)}}),
  hair("bob","Bob",{headBack:function(c){return P("M76 62Q74 24 124 24Q174 24 172 62L172 106Q160 116 150 106H98Q88 116 76 106Z",c)},head:function(c){return P(CAPD,c)}}),
  hair("pony","Ponytail",{headBack:function(c){return P("M88 50Q56 46 50 84Q48 112 66 128Q62 100 90 84Z",c)},head:function(c){return P(CAPD,c)+Dot(88,54,6,"#e5484d")}}),
  hair("pigtails","Pigtails",{headBack:function(c){return P("M88 56Q58 56 56 90Q56 114 70 122Q70 96 92 80Z",c)+P("M160 56Q190 56 192 90Q192 114 178 122Q178 96 156 80Z",c)},head:function(c){return P(CAPD,c)+Dot(86,58,5,"#e5484d")+Dot(162,58,5,"#e5484d")}}),
  hair("bun","Bun",{head:function(c){return E(112,18,16,14,c)+P(CAPD,c)}})],
 hat:[
  {id:"crown",name:"Crown",d:hat(function(){return P("M86 40L90 10L106 26L120 4L134 26L150 10L154 40Z",GOLD)+Dot(120,26,3.5,"#e5484d")+Dot(98,30,3,"#3b82f6")+Dot(142,30,3,"#22c55e")})},
  {id:"duck",name:"Duck hat",d:hat(function(){return E(118,28,27,15,"#ffd23f")+E(140,10,12,11,"#ffd23f")+P("M149 11L162 15L149 19Z","#ff8a1f")+Dot(142,8,2.2,OL)})},
  {id:"wizard",name:"Wizard hat",d:hat(function(){return E(120,38,52,10,"#4b3fa8")+P("M90 38L128 -26Q134 12 150 38Z","#5b4fd0")+Dot(122,14,3,GOLD)+Dot(112,28,2.5,GOLD)})},
  {id:"beanie",name:"Beanie",d:hat(function(){return P("M80 46Q80 12 120 12Q160 12 160 46Z","#d1202f")+R(78,38,84,13,5,"#9d1423")+Dot(120,8,7,"#fff")})},
  {id:"cap",name:"Cap",d:hat(function(){return P("M82 46Q82 18 120 18Q158 18 158 46Z","#22a35a")+P("M118 43L174 43Q178 53 166 53L118 53Z","#177a42")})}],
 face:[
  {id:"glasses",name:"Glasses",d:function(p){return p==="head"?E(130,66,11,11,"rgba(160,210,255,.25)",'stroke-width="3"')+E(151,66,9,10,"rgba(160,210,255,.25)",'stroke-width="3"')+Ln("M141 66H142",OL,3)+Ln("M119 64L90 68",OL,3):""}},
  {id:"shades",name:"Shades",d:function(p){return p==="head"?P("M117 58H143V70Q143 78 130 78Q117 78 117 70Z","#15151c")+P("M146 58H164V70Q164 78 155 78Q146 78 146 70Z","#15151c")+Ln("M143 61H146",OL,3)+Ln("M118 62L90 66",OL,3):""}},
  {id:"stache",name:"Mustache",d:function(p){return p==="head"?P("M131 81Q138 74 144 79Q150 74 157 81Q151 89 144 83Q137 89 131 81Z","#3b2415"):""}},
  {id:"handlebar",name:"Handlebar mustache",d:function(p){var C="#3b2415";return p==="head"?P("M144 79Q136 75 128 82Q122 88 117 82Q114 78 119 76Q121 80 125 79Q135 72 144 77Q153 72 163 79Q167 80 169 76Q174 78 171 82Q166 88 160 82Q152 75 144 79Z",C)+P("M130 82Q144 90 158 82Q144 84 130 82Z",C):""}},
  {id:"pencil",name:"Pencil mustache",d:function(p){var C="#3b2415";return p==="head"?Ln("M129 83Q144 79 159 83",C,2.6):""}},
  {id:"walrus",name:"Walrus mustache",d:function(p){var C="#3b2415";return p==="head"?P("M126 80Q135 73 144 78Q153 73 162 80Q166 90 160 94Q154 88 144 86Q134 88 128 94Q122 90 126 80Z",C):""}},
  {id:"chevron",name:"Chevron mustache",d:function(p){var C="#3b2415";return p==="head"?P("M127 80Q144 72 161 80Q161 88 156 88Q150 82 144 82Q138 82 132 88Q127 88 127 80Z",C):""}},
  {id:"horseshoe",name:"Horseshoe mustache",d:function(p){var C="#3b2415";return p==="head"?P("M129 78Q144 73 159 78L159 93L154 93L154 84Q144 83 134 84L134 93L129 93Z",C):""}},
  {id:"curled",name:"Curled waxed mustache",d:function(p){var C="#3b2415";return p==="head"?P("M144 80Q136 75 129 81Q124 85 121 80Q120 74 126 74Q124 77 127 78Q135 72 144 77Q153 72 161 78Q164 77 162 74Q168 74 167 80Q164 85 159 81Q152 75 144 80Z",C):""}},
  {id:"fumanchu",name:"Fu Manchu",d:function(p){var C="#3b2415";return p==="head"?P("M129 78Q144 74 159 78Q158 83 154 84Q148 82 144 82Q140 82 134 84Q130 83 129 78Z",C)+P("M130 82L134 84L131 98L127 98Z",C)+P("M158 82L154 84L157 98L161 98Z",C):""}},
  {id:"toothbrush",name:"Toothbrush mustache",d:function(p){var C="#3b2415";return p==="head"?P("M138 77Q144 75 150 77L150 85Q144 87 138 85Z",C):""}}],
 shirt:[
  {id:"redtee",name:"Red tee",d:tee("#d1202f")},
  {id:"stripe",name:"Striped tee",d:tee("#2f6fd6",true)},
  {id:"hoodie",name:"Green hoodie",d:hoodie("#22a35a","#177a42")}],
 coat:[
  {id:"cape",name:"Cape",d:cape},
  {id:"jacket",name:"Jacket",d:jacket("#3a3a46","#2a2a34")},
  {id:"lab",name:"Lab coat",d:lab}],
 necklace:[
  {id:"chain",name:"Gold chain",d:function(p){return p==="chest"?Ln("M104 110Q124 140 144 112",GOLD,3.5)+Dot(124,131,5,"#e5484d"):""}},
  {id:"pearls",name:"Pearls",d:function(p){return p==="chest"?pearls():""}},
  {id:"medal",name:"Medal",d:function(p){return p==="chest"?Ln("M108 108L124 136M140 108L124 136","#d1202f",4)+Dot(124,142,9,GOLD)+Dot(124,142,4,"#fff3b0"):""}}],
 watch:[
  {id:"gold",name:"Gold watch",d:function(p){return p==="armN"?R(99,144,20,10,3,GOLD)+E(109,149,4.5,4.5,"#fff",'stroke-width="2"'):""}},
  {id:"band",name:"Smart band",d:function(p){return p==="armN"?R(99,144,20,10,3,"#22d3ee")+R(105,146,8,6,2,"#0e3a44",'stroke-width="1.5"'):""}}],
 pants:[
  {id:"jeans",name:"Jeans",d:pants("#2f5fa8")},
  {id:"shorts",name:"Shorts",d:pants("#c28a2b",true)},
  {id:"joggers",name:"Joggers",d:pants("#d1202f",false,true)}],
 shoes:[
  {id:"sneak",name:"Sneakers",d:shoes("sneak")},
  {id:"boot",name:"Boots",d:shoes("boot")},
  {id:"gold",name:"Gold shoes",d:shoes("gold")}]
};

/* ---------- sci-fi set ---------- */
var CY="#5ef0ff",NV="#1d2a4a",SIL="#aeb8cc",SIL2="#8e99ad",DK="#2b3446",ORG="#ff8a3d";
function Gl(cx,cy,r,f){return '<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="'+f+'"/>'}
function pls(d,dl){return '<path class="cpulse" d="'+d+'" pathLength="40" fill="none" stroke="#f4feff" stroke-width="2.8" stroke-linecap="round" stroke-dasharray="5 35" style="animation-delay:-'+dl+'s"/>'}
function circuit(p,k){switch(p){
  case "chest":return P(chestD(k.fem),NV)+Ln("M106 116H122V132H138",CY,2.2)+Ln("M106 146H116V138",CY,2.2)+Ln("M104 108V124H112",CY,1.8)+Ln("M128 108V118H136V126",CY,1.8)+Ln("M142 114V122H146",CY,1.6)+Ln("M100 134H108V128",CY,1.6)+Ln("M122 154V146H132V140H142",CY,2)+Ln("M108 154V150H114",CY,1.6)+Ln("M138 132V146",CY,1.6)+Ln("M120 116V122H116V128",CY,1.4)+Gl(138,132,2.8,CY)+Gl(116,138,2.8,CY)+Gl(112,124,2,CY)+Gl(136,126,2,CY)+Gl(142,140,2.2,CY)+Gl(108,128,1.8,CY)+Gl(114,150,1.8,CY)+Gl(138,146,1.8,CY)+pls("M106 116H122V132H138",0)+pls("M122 154V146H132V140H142",0.9)+pls("M106 146H116V138",1.6)+pls("M104 108V124H112",0.5)+pls("M128 108V118H136V126",1.3)+bustLines(k.fem);
  case "waist":return P(hemD(k.fem),NV)+Ln("M104 152H116V157H128",CY,1.8)+Ln("M140 150V156H134",CY,1.6)+Gl(128,157,1.8,CY);
  case "armN":case "armF":return R(SX[p],112,18,24,8,NV)+Ln("M"+(SX[p]+9)+" 116V132",CY,2.2)+Ln("M"+(SX[p]+3)+" 120V128H"+(SX[p]+9),CY,1.6)+Ln("M"+(SX[p]+15)+" 118V126H"+(SX[p]+9),CY,1.6)+Gl(SX[p]+9,132,1.8,CY)+pls("M"+(SX[p]+9)+" 116V132",0.4);
  default:return ""}}
function astro(p,k){switch(p){
  case "chest":return P(chestD(k.fem),"#f1f4fa")+P("M100 108Q124 128 146 110L146 116Q124 136 100 114Z",ORG)+R(106,134,16,10,3,"#2f6fd6",'stroke-width="2.5"')+Dot(138,140,4,"#ff4d6d")+bustLines(k.fem);
  case "waist":return P(hemD(k.fem),"#f1f4fa")+Ln("M100 155H144",ORG,4);
  case "armN":case "armF":return R(SX[p]-1,112,20,38,8,"#f1f4fa")+R(SX[p]-1,142,20,8,3,ORG);
  default:return ""}}
function nebula(p){switch(p){
  case "back":return P("M104 108L74 218Q124 238 174 218L144 108Z","#2a2060")+P("M104 108L74 218Q96 228 118 230L124 108Z","#3b2d86",'stroke="none"')+'<path class="twk" style="animation-delay:-0.0s" d="M107 124.4L108.3 127.7L111.6 129L108.3 130.3L107 133.6L105.7 130.3L102.4 129L105.7 127.7Z" fill="#ffffff"/><circle class="twk" style="animation-delay:-0.3s" cx="111" cy="118" r="1.8" fill="#ffffff"/><circle class="twk" style="animation-delay:-0.6s" cx="116" cy="139" r="2.3" fill="#ffffff"/><circle class="twk" style="animation-delay:-0.9s" cx="117" cy="205" r="1.3" fill="#ffffff"/><path class="twk" style="animation-delay:-1.5s" d="M132 115.6L133.0 118.0L135.4 119L133.0 120.0L132 122.4L131.0 120.0L128.6 119L131.0 118.0Z" fill="#ffffff"/><circle class="twk" style="animation-delay:-1.4s" cx="132" cy="184" r="2.3" fill="#8fe8ff"/><circle class="twk" style="animation-delay:-1.7s" cx="124" cy="172" r="1.3" fill="#8fe8ff"/><circle class="twk" style="animation-delay:-2.0s" cx="121" cy="215" r="1.8" fill="#8fe8ff"/><path class="twk" style="animation-delay:-3.0s" d="M105 196.4L106.3 199.7L109.6 201L106.3 202.3L105 205.6L103.7 202.3L100.4 201L103.7 199.7Z" fill="#ffffff"/><circle class="twk" style="animation-delay:-2.6s" cx="124" cy="150" r="1.3" fill="#ff9ad5"/><circle class="twk" style="animation-delay:-2.9s" cx="123" cy="116" r="1.8" fill="#ffffff"/><circle class="twk" style="animation-delay:-3.2s" cx="149" cy="176" r="2.3" fill="#8fe8ff"/><path class="twk" style="animation-delay:-4.4s" d="M109 147.6L110.0 150.0L112.4 151L110.0 152.0L109 154.4L108.0 152.0L105.6 151L108.0 150.0Z" fill="#ff9ad5"/><circle class="twk" style="animation-delay:-3.8s" cx="132" cy="163" r="1.8" fill="#ffffff"/><circle class="twk" style="animation-delay:-4.1s" cx="140" cy="119" r="2.3" fill="#8fe8ff"/><circle class="twk" style="animation-delay:-4.3s" cx="113" cy="187" r="1.3" fill="#ffffff"/><path class="twk" style="animation-delay:-5.9s" d="M147 152.4L148.3 155.7L151.6 157L148.3 158.3L147 161.6L145.7 158.3L142.4 157L145.7 155.7Z" fill="#ff9ad5"/><circle class="twk" style="animation-delay:-4.9s" cx="129" cy="211" r="2.3" fill="#ff9ad5"/><circle class="twk" style="animation-delay:-5.2s" cx="142" cy="170" r="1.3" fill="#ffffff"/><circle class="twk" style="animation-delay:-5.5s" cx="139" cy="195" r="1.8" fill="#ff9ad5"/><path class="twk" style="animation-delay:-7.4s" d="M162 195.6L163.0 198.0L165.4 199L163.0 200.0L162 202.4L161.0 200.0L158.6 199L161.0 198.0Z" fill="#ffffff"/><circle class="twk" style="animation-delay:-6.1s" cx="135" cy="129" r="1.3" fill="#8fe8ff"/><circle class="twk" style="animation-delay:-6.4s" cx="122" cy="125" r="1.8" fill="#ff9ad5"/><circle class="twk" style="animation-delay:-6.7s" cx="143" cy="141" r="2.3" fill="#8fe8ff"/><path class="twk" style="animation-delay:-8.9s" d="M97 168.4L98.3 171.7L101.6 173L98.3 174.3L97 177.6L95.7 174.3L92.4 173L95.7 171.7Z" fill="#ffffff"/><circle class="twk" style="animation-delay:-7.2s" cx="108" cy="137" r="1.8" fill="#ffffff"/><circle class="twk" style="animation-delay:-7.5s" cx="153" cy="204" r="2.3" fill="#ffffff"/><circle class="twk" style="animation-delay:-7.8s" cx="152" cy="165" r="1.3" fill="#ffffff"/><path class="twk" style="animation-delay:-10.4s" d="M96 178.6L97.0 181.0L99.4 182L97.0 183.0L96 185.4L95.0 183.0L92.6 182L95.0 181.0Z" fill="#ffffff"/><circle class="twk" style="animation-delay:-8.4s" cx="93" cy="200" r="2.3" fill="#8fe8ff"/>';
  case "chest":return E(106,112,5,5,CY,'stroke-width="2.5"')+E(142,112,5,5,CY,'stroke-width="2.5"')+Ln("M110 113Q124 121 138 113",CY,2.5);
  default:return ""}}
function mech(p,k){switch(p){
  case "chest":return P(chestD(k.fem),SIL)+Ln("M106 118H140",SIL2,2.5)+Ln("M106 146H140",SIL2,2.5)+Dot(124,132,8,DK)+Gl(124,132,4.6,CY)+bustLines(k.fem);
  case "waist":return P(hemD(k.fem),SIL2);
  case "armN":case "armF":return R(SX[p]-3,106,24,48,8,SIL)+Ln("M"+(SX[p]+2)+" 118H"+(SX[p]+16),SIL2,2.5)+Ln("M"+(SX[p]+2)+" 140H"+(SX[p]+16),SIL2,2.5)+R(SX[p]-3,148,24,6,3,SIL2);
  default:return ""}}
function spants(c,kind){return function(p,k){var x=p==="legN"?101:119;switch(p){
  case "waist":return P(waistD(k.fem),c)+Ln(k.fem?"M104 158H142":"M102 158H142","rgba(0,0,0,.3)",3)+(kind==="neon"?Ln("M104 165H140",CY,2.5):"");
  case "legN":case "legF":return R(x,170,22,52,9,c)+(kind==="neon"?Ln("M"+(x+4)+" 184V218",CY,3):R(x,196,22,14,5,ORG,'stroke-width="2.5"')+R(x+4,176,12,10,3,SIL2,'stroke-width="2"'));
  default:return ""}}}
function sshoes(kind){return function(p){if(p!=="footN"&&p!=="footF")return "";var cx=p==="footN"?118:136;
  if(kind==="moon")return wboot(cx,194,"#e9edf5",SIL2,ORG,ORG)+Ln("M"+(cx-16)+" 208H"+(cx+7),SIL2,2.4);
  return wboot(cx,196,DK,CY,CY,CY)+R(cx-19,196,29,36,0,DK,'stroke="none"')+Ln("M"+(cx-16)+" 203H"+(cx+7),CY,3)+Ln("M"+(cx-14)+" 214L"+(cx+6)+" 210",CY,2.4)+Dot(cx+3,214,2.4,CY)}}
ITEMS.hair.push(
  hair("neonstreak","Neon streak",{head:function(c){return P(CAPD,c)+Ln("M112 32Q146 30 164 56",CY,5)+Ln("M118 33Q146 33 160 52","#d9fcff",1.8)}}),
  hair("comet","Comet tail",{headBack:function(c){return P("M88 52Q44 40 14 84Q40 74 64 96Q82 84 90 86Z",c)+Dot(28,82,5.5,CY)},head:function(c){return P(CAPD,c)+Dot(88,56,5.5,CY)}}));
ITEMS.hat.push(
  {id:"helmet",name:"Space helmet",d:function(p){return p==="head"?P("M74 66Q70 12 124 10Q178 12 174 66V88Q174 112 124 114Q74 112 74 88Z","rgba(170,225,255,.16)",'stroke="#e9eef7" stroke-width="5"')+Ln("M88 40Q96 24 116 20","rgba(255,255,255,.8)",4)+"":p==="headBack"?R(84,102,80,14,6,"#cfd6e4")+Ln("M96 109H152",ORG,3):""}},
  {id:"antenna",name:"Antenna cap",d:hat(function(){return Ln("M120 20L120 0",SIL2,3.5)+Dot(120,-2,5,"#ff4d6d")+P("M82 46Q82 18 120 18Q158 18 158 46Z",SIL)+P("M82 46Q100 40 120 42Q140 40 158 46L158 50Q120 44 82 50Z",CY,'stroke="none"')+R(80,44,84,9,4,SIL2)})});
ITEMS.face.push(
  {id:"visor",name:"Scanner visor",d:function(p){return p==="head"?Ln("M118 62L90 66",DK,4)+P("M112 55H167V72Q167 80 150 80H120Q112 80 112 72Z","#141d2b")+R(117,62,46,7,3.5,CY,'stroke="none"')+Ln("M121 63.5H146","#e8fdff",2):""}},
  {id:"cybereye",name:"Cyber eye",d:function(p){return p==="head"?Ln("M118 58L90 56",SIL2,3)+E(130,66,14,14,DK)+E(130,66,9,9,"#ff4d6d",'stroke-width="2"')+Gl(130,66,3.5,"#fff0f3")+Ln("M130 49V53",SIL2,3):""}});
ITEMS.shirt.push({id:"circuit",name:"Circuit tee",d:circuit},{id:"astro",name:"Astro top",d:astro});
ITEMS.coat.push({id:"nebula",name:"Nebula cape",d:nebula},{id:"mech",name:"Mech plate",d:mech});
ITEMS.necklace.push(
  {id:"core",name:"Energy core",d:function(p){return p==="chest"?Ln("M104 110Q124 136 144 112",SIL2,3)+P("M124 126L133 131V141L124 146L115 141V131Z",DK)+P("M124 130L130 133.5V139L124 142.5L118 139V133.5Z",CY,'stroke-width="1.5"'):""}},
  {id:"halo",name:"Halo collar",d:function(p){return p==="chest"?Ln("M102 108Q124 124 146 108","#cfd6e4",6)+Ln("M102 108Q124 124 146 108",DK,2)+Gl(112,114,2.8,CY)+Gl(124,119,2.8,"#ff4d9a")+Gl(136,114,2.8,CY):""}});
ITEMS.watch.push(
  {id:"holo",name:"Holo watch",d:function(p){return p==="armN"?R(99,144,20,10,3,DK)+R(103,146,12,6,2,CY,'stroke-width="1.5"')+P("M104 143L114 143L109 124Z","rgba(94,240,255,.32)",'stroke="'+CY+'" stroke-width="1.5"'):""}},
  {id:"gauntlet",name:"Gauntlet",d:function(p){return p==="armN"?R(97,132,24,24,6,SIL)+R(101,138,16,10,3,DK,'stroke-width="2"')+Dot(109,143,3,"#ff4d6d")+Ln("M99 136H119",SIL2,2.5):""}});
ITEMS.pants.push({id:"neonlegs",name:"Neon leggings",d:spants(NV,"neon")},{id:"cargo",name:"Flight pants",d:spants("#6b7385","cargo")});
ITEMS.shoes.push({id:"moon",name:"Moon boots",d:sshoes("moon")},{id:"jet",name:"Jet boots",d:sshoes("jet")});

/* ---------- old west set ---------- */
var LEA="#8a5a33",LEA2="#5b3a1e",TAN="#c9a46a",RDB="#c0392b",CRM="#f4efe6";
function plaid(c,l){return function(p,k){switch(p){
  case "chest":return P(chestD(k.fem),c)+Ln("M108 110V154M120 110V154M132 110V154",l,3)+Ln("M100 122H146M100 136H146M100 148H146",l,3)+bustLines(k.fem);
  case "waist":return P(hemD(k.fem),c);
  case "armN":case "armF":return R(SX[p],112,18,38,8,c)+Ln("M"+(SX[p]+4)+" 118V146M"+(SX[p]+12)+" 118V146",l,3)+Ln("M"+SX[p]+" 126H"+(SX[p]+18)+"M"+SX[p]+" 138H"+(SX[p]+18),l,3);
  default:return ""}}}
function vest(p,k){switch(p){
  case "chest":return P(chestD(k.fem),CRM)+P("M100 110L118 112L113 154H100Z",LEA)+P("M146 110L130 112L135 154H146Z",LEA)+Dot(124,122,2,GOLD)+Dot(124,134,2,GOLD)+Dot(124,146,2,GOLD)+P("M126 118L134 115L142 118V127Q142 133 134 137Q126 133 126 127Z","#cfd6e4",'stroke-width="2"')+P("M129 120L134 118L139 120V127Q139 130 134 133Q129 130 129 127Z","#2b4a8a",'stroke="none"')+'<text x="134" y="129" font-family="Arial,Helvetica,sans-serif" font-size="8" font-weight="700" fill="#fff" text-anchor="middle">D</text>'+bustLines(k.fem);
  case "waist":return P(hemD(k.fem),CRM)+P("M100 150H114L112 164H100Z",LEA,'stroke-width="2"')+P("M146 150H132L134 164H146Z",LEA,'stroke-width="2"');
  case "armN":case "armF":return R(SX[p],112,18,38,8,CRM);
  default:return ""}}
function poncho(p,k){var c="#c9852b";switch(p){
  case "chest":return P("M90 108Q124 98 158 108L166 156Q124 170 82 156Z",c)+Ln("M88 130Q124 142 160 130",RDB,5)+Ln("M86 142Q124 154 162 142","#2f6fd6",4)+P("M108 107Q124 124 140 107Z","#3a2410",'stroke-width="2"');
  case "waist":return P("M84 152Q124 168 164 152L172 196Q124 210 76 196Z",c)+Ln("M80 178Q124 192 168 178",RDB,5)+Ln("M78 188Q124 202 170 188","#2f6fd6",4)+Ln("M80 198L78 206M92 200L91 208M104 202L103 210M116 203L116 211M128 203L128 211M140 202L141 210M152 200L153 208M164 198L166 206","#7b4a14",3);
  case "armN":case "armF":return R(SX[p]-3,110,24,30,10,c)+Ln("M"+(SX[p]-2)+" 126H"+(SX[p]+20),RDB,4);
  default:return ""}}
function duster(p,k){var c="#b89763",d="#8a6e3f";switch(p){
  case "back":return P("M98 148L88 224Q124 236 160 224L150 148Z",d);
  case "chest":return P(chestD(k.fem),c)+Ln("M124 110V156",d,2.5)+P("M104 107L124 130L108 148Z",d)+P("M144 107L124 130L140 148Z",d)+Dot(124,142,2.4,GOLD)+bustLines(k.fem);
  case "waist":return P("M98 148H150L156 222Q124 232 92 222Z",c)+Ln("M124 150V226",d,2.5)+Dot(124,162,2.4,GOLD)+Dot(124,180,2.4,GOLD);
  case "armN":case "armF":return R(SX[p]-1,112,20,40,8,c)+R(SX[p]-2,146,22,8,3,d);
  default:return ""}}
function wpants(kind){return function(p,k){var x=p==="legN"?101:119;switch(p){
  case "waist":return P(waistD(k.fem),kind==="chaps"?"#2f5fa8":CRM)+(kind==="cow"?E(112,164,7,5,"#1a1a1f",'stroke="none"')+E(136,160,6,4,"#1a1a1f",'stroke="none"'):"")+Ln(k.fem?"M104 158H142":"M102 158H142",LEA2,4)+R(117,154,12,9,2,GOLD,'stroke-width="2"');
  case "legN":case "legF":if(kind==="chaps")return R(x,170,22,52,9,"#2f5fa8")+R(p==="legN"?x-2:x+12,172,12,48,5,LEA)+Dot(p==="legN"?x+3:x+17,186,2.4,GOLD)+Dot(p==="legN"?x+3:x+17,202,2.4,GOLD);
    return R(x,170,22,52,9,CRM)+E(x+6,186,6,7,"#1a1a1f",'stroke="none"')+E(x+15,206,6,8,"#1a1a1f",'stroke="none"');
  default:return ""}}}
function wshoes(kind){return function(p){if(p!=="footN"&&p!=="footF")return "";var cx=p==="footN"?118:136,c=kind==="spur"?"#2a2a34":"#a8602a",st=kind==="spur"?"#8e99ad":"#f2d7a0";
  return R(cx-19,190,31,36,5,c)+P("M"+(cx-19)+" 227Q"+(cx+11)+" 242 "+(cx+27)+" 229Q"+(cx+14)+" 214 "+(cx-19)+" 216Z",c)+R(cx-19,229,13,8,2,LEA2)+Ln("M"+(cx-16)+" 200Q"+cx+" 208 "+(cx+8)+" 200",st,2.5)+(kind==="spur"?Dot(cx-21,231,4.5,GOLD)+Ln("M"+(cx-31)+" 231H"+(cx-23),GOLD,3):Ln("M"+(cx-16)+" 193H"+(cx+8),LEA2,3))}}
ITEMS.hair.push(
  hair("shaggy","Shaggy locks",{headBack:function(c){return P("M74 60Q70 24 124 22Q178 24 174 60L176 112L166 104L158 118L146 104L134 118L122 104L110 118L98 104L86 118L72 108Z",c)},head:function(c){return P(CAPD,c)+P("M82 70L84 98L91 84Z",c)}}),
  hair("sidebraid","Side braid",{headBack:function(c){return P("M88 54Q58 58 56 94Q56 118 68 128Q66 104 90 84Z",c)+E(66,122,7,6,c)+E(64,134,7,6,c)+E(66,146,6,5,c)+Dot(66,154,4,RDB)},head:function(c){return P(CAPD,c)}}));
ITEMS.hat.push(
  {id:"cowboy",name:"Cowboy hat",d:hat(function(){return E(122,44,64,9,"#8a5a33")+P("M58 40Q56 30 66 34Z","#8a5a33",'stroke-width="2"')+P("M186 40Q188 30 178 34Z","#8a5a33",'stroke-width="2"')+P("M90 44Q90 14 122 16Q154 14 154 44Z","#a8723f")+Ln("M104 22Q122 30 140 22","#7b4f27",3)+R(90,35,64,8,2,"#3b2415")+Dot(122,39,3,GOLD)})},
  {id:"bowler",name:"Bowler hat",d:hat(function(){return E(122,46,46,7,"#2a2a34")+P("M92 46Q92 12 122 12Q152 12 152 46Z","#34343f")+R(92,37,60,8,2,RDB)+Dot(108,41,2.4,GOLD)})});
ITEMS.face.push(
  {id:"bandana",name:"Bandana mask",d:function(p){return p==="headBack"?Ln("M92 82L80 92M92 86L82 102",RDB,4):p==="head"?P("M92 80Q124 74 166 78V90Q158 114 128 110Q100 106 92 90Z",RDB)+Dot(112,92,1.6,"#fff")+Dot(130,98,1.6,"#fff")+Dot(148,92,1.6,"#fff")+Dot(140,84,1.6,"#fff")+Dot(120,84,1.6,"#fff"):""}},
  {id:"eyepatch",name:"Eye patch",d:function(p){return p==="head"?Ln("M119 60L86 52",OL,3)+Ln("M141 60L166 54",OL,3)+E(130,66,11,10,"#1a1a1f"):""}});
ITEMS.shirt.push({id:"plaid",name:"Plaid shirt",d:plaid(RDB,"#2b0f0f")},{id:"vest",name:"Deputy vest",d:vest});
ITEMS.coat.push({id:"poncho",name:"Poncho",d:poncho},{id:"duster",name:"Duster coat",d:duster});
ITEMS.necklace.push(
  {id:"neckerchief",name:"Neckerchief",d:function(p){return p==="chest"?P("M102 107L146 107L124 142Z",RDB)+Ln("M102 107Q124 116 146 107","#8f1722",3)+Dot(118,118,1.6,"#fff")+Dot(130,118,1.6,"#fff")+Dot(124,128,1.6,"#fff"):""}},
  {id:"badge",name:"Sheriff badge",d:function(p){return p==="chest"?P("M134 118L138 128L149 129L141 136L143 147L134 141L125 147L127 136L119 129L130 128Z",GOLD)+Dot(134,133,3,"#fff3b0"):""}});
ITEMS.watch.push(
  {id:"pocketwatch",name:"Pocket watch",d:function(p){return p==="chest"?Ln("M108 110Q132 124 138 144",GOLD,2.5)+Dot(138,150,7,GOLD)+Dot(138,150,4,"#fff")+Ln("M138 150V147M138 150H141",OL,1.6):""}},
  {id:"cuff",name:"Leather cuff",d:function(p){return p==="armN"?R(98,142,22,13,3,LEA)+Dot(104,148.5,2.2,"#cfd6e4")+Dot(114,148.5,2.2,"#cfd6e4"):""}});
ITEMS.pants.push({id:"chaps",name:"Chaps",d:wpants("chaps")},{id:"cowhide",name:"Cowhide pants",d:wpants("cow")});
ITEMS.shoes.push({id:"cowboyboot",name:"Cowboy boots",d:wshoes("cow")},{id:"spurboot",name:"Spur boots",d:wshoes("spur")});
var SETOF={};
[["Sci-fi",{hair:["neonstreak","comet"],hat:["helmet","antenna"],face:["visor","cybereye"],shirt:["circuit","astro"],coat:["nebula","mech"],necklace:["core","halo"],watch:["holo","gauntlet"],pants:["neonlegs","cargo"],shoes:["moon","jet"],mount:["hover","saucer"]}],
 ["Old west",{hair:["shaggy","sidebraid"],hat:["cowboy","bowler"],face:["bandana","eyepatch"],shirt:["plaid","vest"],coat:["poncho","duster"],necklace:["neckerchief","badge"],watch:["pocketwatch","cuff"],pants:["chaps","cowhide"],shoes:["cowboyboot","spurboot"],mount:["donkey","bull"]}]].forEach(function(st){for(var sl in st[1])st[1][sl].forEach(function(id){SETOF[sl+":"+id]=st[0]})});

/* ---------- fantasy set ---------- */
var ARM="#b9c2d4",ARM2="#8e99ad",PUR="#6a3fc4",FGR="#2f8f47",GEM="#4cc9f0";
function tunic(p,k){switch(p){
  case "chest":return P(chestD(k.fem),FGR)+Ln("M114 108L124 118L134 108","#e8dfc4",3)+Ln("M118 114L130 126M130 114L118 126","#e8dfc4",2)+bustLines(k.fem);
  case "waist":return P(hemD(k.fem),FGR)+R(100,150,46,7,2,LEA2);
  case "armN":case "armF":return R(SX[p],112,18,30,8,FGR)+R(SX[p]-1,138,20,12,4,"#e8dfc4");
  default:return ""}}
function mage(p,k){switch(p){
  case "chest":return P(chestD(k.fem),PUR)+P("M104 108L124 140L144 108L144 114L124 146L104 114Z",GOLD,'stroke-width="2"')+Dot(124,130,2.6,GEM)+bustLines(k.fem);
  case "waist":return P(hemD(k.fem),PUR)+Ln("M100 160H146",GOLD,3);
  case "armN":case "armF":return P("M"+(SX[p]+9)+" 112Q"+(SX[p]-8)+" 120 "+(SX[p]-8)+" 152L"+(SX[p]+26)+" 152Q"+(SX[p]+26)+" 120 "+(SX[p]+9)+" 112Z",PUR)+Ln("M"+(SX[p]-8)+" 150H"+(SX[p]+26),GOLD,3);
  default:return ""}}
function armor(p,k){switch(p){
  case "chest":return P(chestD(k.fem),ARM)+Ln("M124 110V156",ARM2,3)+Ln("M104 126Q124 136 144 126",ARM2,3)+Dot(124,140,3.4,GEM)+E(100,112,13,9,ARM)+E(148,112,13,9,ARM)+bustLines(k.fem);
  case "waist":return P(hemD(k.fem),ARM2)+Ln("M100 158H146",ARM,3);
  case "armN":case "armF":return R(SX[p]-1,112,20,18,8,ARM)+R(SX[p]-1,132,20,18,6,ARM2);
  default:return ""}}
function cloak(p,k){switch(p){
  case "back":return P("M100 106L74 226Q124 240 174 226L148 106Z","#256d3a")+Ln("M124 112V232","#1c5230",3);
  case "chest":return P("M96 106Q124 100 152 106L146 122Q124 112 102 122Z","#2f8f47")+Dot(124,114,4.4,GOLD);
  default:return ""}}
function wleg(kind){return function(p,k){var x=p==="legN"?101:119;switch(p){
  case "waist":return P(waistD(k.fem),kind==="mage"?"#3c2a78":ARM)+Ln(k.fem?"M104 158H142":"M102 158H142",LEA2,3);
  case "legN":case "legF":return kind==="mage"?R(x,170,22,52,9,"#3c2a78")+Ln("M"+(x+6)+" 184V214",GOLD,2.5)+Dot(x+11,196,2.4,GEM):R(x,170,22,52,9,ARM)+Ln("M"+x+" 190H"+(x+22)+"M"+x+" 206H"+(x+22),ARM2,3)+R(x+5,172,12,12,4,ARM2,'stroke-width="2"');
  default:return ""}}}
function fshoes(kind){return function(p){if(p!=="footN"&&p!=="footF")return "";var cx=p==="footN"?118:136;
  if(kind==="elf")return R(cx-19,194,31,32,8,"#3f9a52")+P("M"+(cx-19)+" 227Q"+(cx+11)+" 240 "+(cx+26)+" 223Q"+(cx+13)+" 216 "+(cx-19)+" 218Z","#3f9a52")+P("M"+(cx-19)+" 194Q"+cx+" 184 "+(cx+11)+" 194L"+(cx+11)+" 205L"+(cx-19)+" 205Z","#e8dfc4",'stroke-width="2"')+Ln("M"+(cx-22)+" 235H"+(cx+19),LEA2,3.5);
  return R(cx-19,196,31,30,7,ARM)+E(cx+1,227,21,12,ARM)+Ln("M"+(cx-16)+" 205H"+(cx+8),ARM2,3.2)+Dot(cx+9,224,2.6,ARM2)+Ln("M"+(cx-22)+" 235H"+(cx+19),ARM2,3.8)}}
ITEMS.hair.push(
  hair("waves","Flowing waves",{headBack:function(c){return P("M76 58Q72 22 124 20Q176 22 172 58L182 138Q170 152 160 136Q150 162 136 140Q124 164 110 140Q98 160 88 138Q78 154 66 138Z",c)},head:function(c){return P(CAPD,c)+P("M82 66Q76 92 80 112Q90 96 90 74Z",c)}}),
  hair("crownbraid","Crown braid",{head:function(c){var h="";for(var i=0;i<=7;i++){var t=i/7,x=84+t*80,y=58-Math.sin(t*Math.PI)*26;h+=E(x.toFixed(1),y.toFixed(1),9,7,c)}return P(CAPD,c)+h}}));
ITEMS.hat.push(
  {id:"knighthelm",name:"Knight helm",d:function(p){return p==="head"?P("M76 68Q74 20 124 18Q174 20 172 68V96Q172 108 154 108H100Q76 108 76 92Z",ARM)+Ln("M124 20V52",ARM2,4)+P("M100 56H168V76Q168 84 150 84H116Q100 84 100 74Z","#2a3140")+Ln("M104 64H166M104 72H166","#555f73",2.5)+P("M124 18Q122 -2 142 -8Q134 6 138 20Z","#d1202f"):""}},
  {id:"hood",name:"Forest hood",d:function(p){return p==="headBack"?P("M70 76Q62 12 124 10Q188 12 178 80L182 136Q124 150 66 136Z","#256d3a"):p==="head"?P("M78 60Q80 26 124 24Q168 26 170 60Q148 44 124 46Q100 44 78 60Z","#2f8f47")+P("M156 38Q170 24 184 30Q176 42 160 44Z","#7bd88f",'stroke-width="2"'):""}},
  {id:"elfears",name:"Elf ears band",d:function(p,k){var sk=k.skin,inn=mix(sk,"#ff6b8a",.35);
    if(p==="headBack")return '<g transform="translate(0 -9)">'+P("M86 78L54 56L85 98Z",sk)+P("M83 80L63 67L84 93Z",inn,'stroke="none"')+P("M164 74L196 52L167 96Z",sk)+P("M166 76L185 63L166 91Z",inn,'stroke="none"')+"</g>";
    if(p==="head")return Ln("M83 56Q124 36 167 56",GOLD,4)+Dot(124,42,4.2,GEM)+Ln("M100 46Q96 40 100 36M148 46Q152 40 148 36",GOLD,2.5);
    return ""}});
ITEMS.face.push(
  {id:"wizbeard",name:"Wizard beard",d:function(p){return p==="head"?P("M80 84Q124 74 172 82Q176 128 128 158Q84 130 80 84Z","#eceff4")+Ln("M98 108Q126 132 156 106","#cfd4de",2.5)+P("M130 82Q138 76 145 80Q151 76 158 83Q152 90 145 85Q138 90 130 82Z","#dfe3ea"):""}},
  {id:"runepaint",name:"Rune paint",d:function(p){return p==="head"?Ln("M118 78L134 84M121 86L137 90",GEM,3.5)+Ln("M150 76L160 70M152 84L164 80","#9d7bff",3.5)+Ln("M125 52V58","#9d7bff",3):""}});
ITEMS.shirt.push({id:"tunic",name:"Forest tunic",d:tunic},{id:"mage",name:"Mage robe",d:mage});
ITEMS.coat.push({id:"armor",name:"Knight armor",d:armor},{id:"cloak",name:"Hooded cloak",d:cloak});
ITEMS.necklace.push(
  {id:"amulet",name:"Amulet",d:function(p){return p==="chest"?Ln("M104 110Q124 138 144 112",GOLD,3)+P("M124 124L134 134L124 148L114 134Z",GEM,'stroke-width="2.5"')+Ln("M119 133L124 128",'#e8fbff',2):""}},
  {id:"leaf",name:"Leaf pendant",d:function(p){return p==="chest"?Ln("M104 110Q124 130 144 112","#8a5a33",3)+P("M124 122Q140 128 128 148Q112 142 124 122Z","#4fd06a",'stroke-width="2.5"')+Ln("M124 126L127 144","#256d3a",2):""}});
ITEMS.watch.push(
  {id:"bracer",name:"Bracer",d:function(p){return p==="armN"?R(97,130,24,24,6,ARM)+Ln("M99 138H119M99 146H119",ARM2,2.5)+Dot(109,142,2.6,GEM):""}},
  {id:"runebangle",name:"Rune bangle",d:function(p){return p==="armN"?R(98,143,22,10,4,"#3a2a78")+Ln("M102 148H106M110 146V150M114 148H117","#9df0ff",2):""}});
ITEMS.pants.push({id:"greaves",name:"Plate greaves",d:wleg("plate")},{id:"magetrou",name:"Mage trousers",d:wleg("mage")});
ITEMS.shoes.push({id:"elfboot",name:"Elven boots",d:fshoes("elf")},{id:"sabaton",name:"Plate boots",d:fshoes("plate")});
[["Fantasy",{hair:["waves","crownbraid"],hat:["knighthelm","hood","elfears"],face:["wizbeard","runepaint"],shirt:["tunic","mage"],coat:["armor","cloak"],necklace:["amulet","leaf"],watch:["bracer","runebangle"],pants:["greaves","magetrou"],shoes:["elfboot","sabaton"],mount:["unicorn","carpet"]}]].forEach(function(st){for(var sl in st[1])st[1][sl].forEach(function(id){SETOF[sl+":"+id]=st[0]})});

/* ---------- wasteland set ---------- */
var BLU="#2c5fb8",YEL="#f2c230",RUST="#9a6a3a",IRON="#7d8595",TARP="#9a8f78";
function jump(p,k){switch(p){
  case "chest":return P(chestD(k.fem),BLU)+Ln("M124 108V156",YEL,3)+P("M106 107L124 124L142 107L142 112L124 130L106 112Z",YEL,'stroke-width="2"')+R(110,134,12,10,2,YEL,'stroke-width="2"')+bustLines(k.fem);
  case "waist":return P(hemD(k.fem),BLU)+Ln("M100 158H146",YEL,3);
  case "armN":case "armF":return R(SX[p],112,18,38,8,BLU)+R(SX[p]-1,144,20,8,3,YEL);
  default:return ""}}
function rag(p,k){switch(p){
  case "chest":return P(chestD(k.fem),TARP)+R(104,124,13,11,2,"#6b7a5a",'stroke-width="2"')+Ln("M106 129H115M110 125V134","#2a1d17",1.5)+Ln("M128 114L134 124L128 132","#6b5a3a",2.5)+bustLines(k.fem);
  case "waist":return P(hemD(k.fem),TARP)+P("M100 150L106 158L112 150L120 160L128 150L136 158L146 150V156H100Z",TARP,'stroke="none"');
  case "armN":case "armF":return R(SX[p],112,18,20,8,TARP)+Ln("M"+(SX[p]+2)+" 130L"+(SX[p]+9)+" 126L"+(SX[p]+16)+" 130","#6b5a3a",2);
  default:return ""}}
function lthr(p,k){var c="#6b4423";switch(p){
  case "chest":return P(chestD(k.fem),c)+Ln("M108 108L140 150M140 108L108 150","#3d2412",3)+Dot(124,130,2.4,"#cfd6e4")+E(100,112,14,9,"#4a2d16")+Dot(96,112,2,"#cfd6e4")+Dot(104,112,2,"#cfd6e4")+bustLines(k.fem);
  case "waist":return P(hemD(k.fem),c)+Ln("M100 158H146","#3d2412",3);
  case "armN":case "armF":return R(SX[p]-1,112,20,26,8,c)+R(SX[p]-2,134,22,5,2,"#3d2412");
  default:return ""}}
function scrap(p,k){switch(p){
  case "chest":return P(chestD(k.fem),IRON)+P("M104 112L124 108L144 112L140 138L108 138Z",RUST)+Ln("M108 118H140M110 128H138","#5a3a1a",2)+Dot(110,116,1.8,"#cfd6e4")+Dot(138,116,1.8,"#cfd6e4")+Dot(124,134,1.8,"#cfd6e4")+E(98,112,14,10,"#8e99ad")+P("M92 106L96 92L102 104Z","#8e99ad",'stroke-width="2"')+E(150,112,12,9,"#8e99ad")+bustLines(k.fem);
  case "waist":return P(hemD(k.fem),"#5b6070")+Ln("M100 158H146","#8e99ad",3);
  case "armN":case "armF":return R(SX[p]-1,112,20,18,8,IRON)+R(SX[p]-1,134,20,14,5,RUST);
  default:return ""}}
function apants(kind){return function(p,k){var x=p==="legN"?101:119;switch(p){
  case "waist":return P(waistD(k.fem),kind==="bunk"?BLU:"#6b5a45")+Ln(k.fem?"M104 158H142":"M102 158H142","#2a1d17",3)+(kind==="patch"?R(104,160,9,10,2,"#4b5160",'stroke-width="2"'):"");
  case "legN":case "legF":return kind==="bunk"?R(x,170,22,52,9,BLU)+Ln("M"+(x+4)+" 176V216",YEL,3):R(x,170,22,52,9,"#6b5a45")+R(x+3,186,10,10,2,"#6b7a5a",'stroke-width="2"')+R(x+8,204,10,10,2,"#9a4a3a",'stroke-width="2"')+Ln("M"+(x+3)+" 191H"+(x+13),"#2a1d17",1.4);
  default:return ""}}}
function ashoes(kind){return function(p){if(p!=="footN"&&p!=="footF")return "";var cx=p==="footN"?118:136;
  if(kind==="combat")return R(cx-19,192,31,34,6,"#26262e")+E(cx+1,227,21,12,"#26262e")+Ln("M"+(cx-15)+" 199H"+(cx+8)+"M"+(cx-15)+" 206H"+(cx+8)+"M"+(cx-15)+" 213H"+(cx+8)+"M"+(cx-15)+" 220H"+(cx+8),"#8e99ad",2)+Ln("M"+(cx-22)+" 235H"+(cx+19),"#555",3.8);
  return R(cx-19,196,31,30,7,"#8a6e4a")+E(cx+1,227,21,12,"#8a6e4a")+Ln("M"+(cx-19)+" 202L"+(cx+11)+" 208M"+(cx-19)+" 210L"+(cx+11)+" 216M"+(cx-19)+" 218L"+(cx+11)+" 224","#b9bec8",4)+Ln("M"+(cx-22)+" 235H"+(cx+19),"#4a3a28",3.8)}}
ITEMS.hair.push(
  hair("dreads","Dreadlocks",{headBack:function(c){return Ln("M80 60Q64 100 74 146",c,8)+Ln("M90 54Q80 106 88 152",c,8)+Ln("M160 54Q170 106 162 150",c,8)+Ln("M168 62Q184 100 176 142",c,8)+Dot(74,146,3.4,"#d1202f")+Dot(162,150,3.4,"#5ef0ff")},head:function(c){return P(CAPD,c)+Ln("M100 36Q124 28 150 38",c,7)}}),
  hair("tufts","Wild tufts",{head:function(c){return P(CAPD,c)+P("M90 38L84 16L102 32Z",c)+P("M112 30L110 6L126 26Z",c)+P("M136 30L148 6L152 32Z",c)+P("M156 42L178 28L166 54Z",c)+P("M82 64L64 62L82 50Z",c)}}));
ITEMS.hat.push(
  {id:"scraphelm",name:"Scrap helmet",d:hat(function(){return P("M80 50Q80 14 124 12Q168 14 168 50Z",IRON)+R(78,44,92,9,3,"#4b5160")+Dot(98,36,2.2,"#cfd6e4")+Dot(124,26,2.2,"#cfd6e4")+Dot(150,36,2.2,"#cfd6e4")+P("M116 14L124 -10L132 14Z","#8e99ad",'stroke-width="2.5"')+E(104,26,9,5,RUST,'stroke="none" transform="rotate(-20 104 26)"')})},
  {id:"hardhat",name:"Hard hat",d:hat(function(){return P("M80 46Q80 14 122 14Q164 14 164 46Z",YEL)+R(78,40,92,9,3,"#d9a615")+Ln("M122 14V40","#d9a615",5)+E(122,28,9,6,"#fff7c0",'stroke-width="2.5"')+Ln("M96 30Q100 24 108 22","rgba(255,255,255,.5)",3)})});
ITEMS.face.push(
  {id:"gasmask",name:"Gas mask",d:function(p){return p==="head"?Ln("M92 70L82 66M166 72L170 70","#26262e",4)+P("M92 74Q124 68 164 74Q170 106 142 118Q116 122 96 106Z","#4b5a46")+E(130,66,11,11,"#1a2a1e",'stroke-width="3"')+E(130,66,7,7,"rgba(160,255,190,.4)",'stroke="none"')+E(152,66,9,10,"#1a2a1e",'stroke-width="3"')+E(152,66,6,6,"rgba(160,255,190,.4)",'stroke="none"')+E(142,100,11,9,"#2a2f2a")+Ln("M136 96H148M136 101H148M136 106H148","#6b7385",1.8):""}},
  {id:"goggles",name:"Welding goggles",d:function(p){return p==="head"?Ln("M119 62L88 56",OL,4)+Ln("M141 62L168 56",OL,4)+E(130,66,12,12,"#8a6b3a",'stroke-width="3"')+E(130,66,8,8,"rgba(120,200,255,.5)",'stroke="none"')+E(152,66,10,11,"#8a6b3a",'stroke-width="3"')+E(152,66,6.5,7.5,"rgba(120,200,255,.5)",'stroke="none"')+Ln("M140 64H143",OL,3):""}});
ITEMS.shirt.push({id:"jumpsuit",name:"Bunker jumpsuit",d:jump},{id:"rag",name:"Rag shirt",d:rag});
ITEMS.coat.push({id:"leather",name:"Leather armor",d:lthr},{id:"scrap",name:"Scrap armor",d:scrap});
ITEMS.necklace.push(
  {id:"bottlecap",name:"Bottle cap necklace",d:function(p){return p==="chest"?Ln("M104 110Q124 134 144 112","#8a6b3a",3)+P("M116 126L120 124L124 126L128 124L132 126L132 134L128 136L124 134L120 136L116 134Z","#c0392b",'stroke-width="2"')+Dot(124,130,3,"#f2d27a"):""}},
  {id:"dogtags",name:"Dog tags",d:function(p){return p==="chest"?Ln("M106 109Q124 136 142 110","#cfd6e4",2.5)+R(116,126,10,14,3,"#aeb8cc",'stroke-width="2"')+R(124,130,10,14,3,"#cfd6e4",'stroke-width="2"'):""}});
ITEMS.watch.push(
  {id:"wristcomp",name:"Wrist computer",d:function(p){return p==="armN"?'<g transform="rotate(90 109 142)">'+R(95,130,28,24,4,"#6b7a5a")+R(99,134,20,13,2,"#143a1e",'stroke-width="2"')+Ln("M101 139H115M101 143H110","#7bff9a",2)+Dot(104,151,2,"#d1202f")+Dot(112,151,2,YEL)+'</g>':""}},
  {id:"bandage",name:"Bandage wrap",d:function(p){return p==="armN"?R(98,132,22,20,5,"#e8dfc4",'stroke-width="2.5"')+Ln("M99 138L119 134M99 144L119 140M99 150L119 146","#b8ad90",2):""}});
ITEMS.pants.push({id:"patched",name:"Patched pants",d:apants("patch")},{id:"bunkpants",name:"Bunker pants",d:apants("bunk")});
ITEMS.shoes.push({id:"combat",name:"Combat boots",d:ashoes("combat")});
[["Wasteland",{hair:["dreads","tufts"],hat:["scraphelm","hardhat"],face:["gasmask","goggles"],shirt:["jumpsuit","rag"],coat:["leather","scrap"],necklace:["bottlecap","dogtags"],watch:["wristcomp","bandage"],pants:["patched","bunkpants"],shoes:["combat"],mount:["buggy","brahmin"]}]].forEach(function(st){for(var sl in st[1])st[1][sl].forEach(function(id){SETOF[sl+":"+id]=st[0]})});

/* ---------- stars & stripes set, cross, vault terminal ---------- */
var RED="#c8202f",NAV="#1f3a93",WHT="#ffffff",YL="#f2c230";
function STAR(cx,cy,r,f,x){var d="";for(var i=0;i<10;i++){var a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.45:r;d+=(i?"L":"M")+(cx+Math.cos(a)*q).toFixed(1)+" "+(cy+Math.sin(a)*q).toFixed(1)}return P(d+"Z",f,x||'stroke-width="1.8"')}
function stripeClip(fem){return '<clipPath id="usC'+(fem?"f":"m")+'"><path d="'+chestD(fem)+'"/></clipPath>'}
function flagChest(k){var id="usC"+(k.fem?"f":"m"),r="";for(var i=0;i<7;i++)r+='<rect x="90" y="'+(104+i*8)+'" width="70" height="8" fill="'+(i%2?WHT:RED)+'" stroke="none"/>';return stripeClip(k.fem)+'<g clip-path="url(#'+id+')">'+r+'<rect x="90" y="104" width="30" height="30" fill="'+NAV+'" stroke="none"/></g>'+STAR(104,114,3.4,WHT,'stroke="none"')+STAR(114,114,3.4,WHT,'stroke="none"')+STAR(109,124,3.4,WHT,'stroke="none"')}
function flagTee(p,k){switch(p){
  case "chest":return flagChest(k)+bustLines(k.fem);
  case "waist":return P(hemD(k.fem),RED);
  case "armN":case "armF":return R(SX[p],112,18,22,8,WHT)+R(SX[p],128,18,6,0,RED,'stroke="none"');
  default:return ""}}
function fwTee(p,k){switch(p){
  case "chest":{var r="";for(var i=0;i<8;i++){var a=i*Math.PI/4;r+=Ln("M124 130L"+(124+Math.cos(a)*18).toFixed(1)+" "+(130+Math.sin(a)*18).toFixed(1),i%3==0?RED:i%3==1?WHT:YL,2.5)}return P(chestD(k.fem),NAV)+r+Dot(124,130,3,YL,'stroke="none"')+Dot(104,114,1.6,WHT,'stroke="none"')+Dot(144,146,1.6,WHT,'stroke="none"')+bustLines(k.fem)}
  case "waist":return P(hemD(k.fem),NAV);
  case "armN":case "armF":return R(SX[p],112,18,18,8,NAV)+R(SX[p],128,18,4,0,RED,'stroke="none"');
  default:return ""}}
function bomber(p,k){switch(p){
  case "chest":return P(chestD(k.fem),RED)+Ln("M124 108V156",WHT,3)+Ln("M100 150H144",NAV,6)+E(110,108,9,5,NAV)+E(138,108,9,5,NAV)+STAR(108,128,5,WHT,'stroke="none"')+bustLines(k.fem);
  case "waist":return P(hemD(k.fem),RED)+Ln("M100 158H144",NAV,5);
  case "armN":case "armF":return R(SX[p]-1,112,20,40,8,RED)+R(SX[p]-1,126,20,5,0,WHT,'stroke="none"')+R(SX[p]-1,134,20,5,0,NAV,'stroke="none"')+R(SX[p]-2,146,22,6,2,NAV);
  default:return ""}}
function samcoat(p,k){switch(p){
  case "chest":return P(chestD(k.fem),NAV)+P("M106 107L124 134L142 107L142 114L124 142L106 114Z",RED)+Dot(124,142,2.2,YL)+Dot(124,150,2.2,YL)+bustLines(k.fem);
  case "waist":return P(hemD(k.fem),NAV)+P("M100 150L96 172L112 164L124 174L136 164L152 172L144 150Z",NAV);
  case "armN":case "armF":return R(SX[p]-1,112,20,38,8,NAV)+R(SX[p]-2,142,22,8,3,WHT);
  default:return ""}}
function stripePants(p,k){var x=p==="legN"?101:119;switch(p){
  case "waist":return P(waistD(k.fem),WHT)+Ln("M100 158H144",NAV,4);
  case "legN":case "legF":return R(x,170,22,52,9,WHT)+R(x+3,172,5,44,0,RED,'stroke="none"')+R(x+13,172,5,44,0,RED,'stroke="none"');
  default:return ""}}
function starJeans(p,k){var x=p==="legN"?101:119;switch(p){
  case "waist":return P(waistD(k.fem),NAV)+Ln("M100 158H144",WHT,3.5);
  case "legN":case "legF":return R(x,170,22,52,9,NAV)+STAR(x+11,188,5.5,WHT,'stroke="none"')+STAR(x+11,206,4.5,WHT,'stroke="none"');
  default:return ""}}
function usShoes(kind){return function(p){if(p!=="footN"&&p!=="footF")return "";var cx=p==="footN"?118:136;
  if(kind==="red")return wedge(cx,RED,WHT,WHT,WHT);
  return wboot(cx,190,WHT,RED,RED,RED)+STAR(cx-4,206,7.5,NAV,'stroke="none"')}}
ITEMS.hair.push(
  hair("uspatriot","Patriot",{head:function(c){return '<defs><clipPath id="patCl"><path d="'+CAPD+'"/></clipPath></defs><g clip-path="url(#patCl)"><rect x="70" y="14" width="40" height="62" fill="'+RED+'"/><rect x="108" y="14" width="30" height="62" fill="'+WHT+'"/><rect x="136" y="14" width="40" height="62" fill="'+NAV+'"/></g>'+P(CAPD,"none")+STAR(152,40,4.2,WHT)+STAR(144,32,3,WHT)}}),
  hair("usfire","Firework spikes",{head:function(c){return P(CAPD,c)+P("M90 38L82 16L102 32Z",RED)+P("M112 30L110 4L126 26Z",WHT)+P("M136 30L148 6L152 32Z",NAV)+P("M156 42L178 28L166 54Z",RED)+STAR(82,14,4,YL,'stroke="none"')+STAR(110,2,4,YL,'stroke="none"')+STAR(148,4,4,YL,'stroke="none"')}}));
ITEMS.hat.push(
  {id:"ustop",name:"Liberty top hat",d:hat(function(){var r="";for(var i=0;i<4;i++)r+=R(102+i*12,-4,6,40,0,RED,'stroke="none"');return R(98,-8,52,46,4,WHT)+r+R(98,24,52,12,2,NAV)+STAR(108,30,3,WHT,'stroke="none"')+STAR(124,30,3,WHT,'stroke="none"')+STAR(140,30,3,WHT,'stroke="none"')+E(124,40,46,7,NAV)})},
  {id:"uscap",name:"Eagle cap",d:hat(function(){return P("M80 46Q80 14 124 14Q168 14 168 46Z",NAV)+P("M148 44Q190 38 198 50Q172 54 148 50Z",RED)+STAR(116,32,8,WHT,'stroke="none"')+Ln("M124 14V30","rgba(255,255,255,.4)",2)})});
ITEMS.face.push(
  {id:"usface",name:"Flag face paint",d:function(p,k){if(p!=="faceskin")return "";var hd=k.fem?HEADF:HEADM,id="fp"+(k.fem?"f":"m");return '<clipPath id="'+id+'"><path d="'+hd+'"/></clipPath><g clip-path="url(#'+id+')">'+R(70,20,120,44,0,NAV,'stroke="none"')+R(70,62,120,22,0,WHT,'stroke="none"')+R(70,83,120,36,0,RED,'stroke="none"')+STAR(110,46,5,WHT,'stroke="none"')+STAR(124,38,5,WHT,'stroke="none"')+STAR(138,46,5,WHT,'stroke="none"')+STAR(152,38,5,WHT,'stroke="none"')+STAR(166,46,5,WHT,'stroke="none"')+'</g>'+P(hd,"none")}},
  {id:"usshades",name:"Star shades",d:function(p){return p==="head"?Ln("M119 62L88 58",OL,3.5)+Ln("M141 62L168 58",OL,3.5)+STAR(130,66,13,RED,'stroke-width="2.5"')+STAR(152,66,11,NAV,'stroke-width="2.5"')+Ln("M140 64H142",OL,3):""}});
ITEMS.shirt.push({id:"usflag",name:"Flag tee",d:flagTee},{id:"usfire",name:"Firework tee",d:fwTee});
ITEMS.coat.push({id:"usbomber",name:"Bomber jacket",d:bomber},{id:"ussam",name:"Uncle Sam coat",d:samcoat});
ITEMS.necklace.push(
  {id:"usmedal",name:"Star medal",d:function(p){return p==="chest"?Ln("M106 109Q124 120 142 110",RED,3)+P("M112 112L124 122L136 112L136 122L124 132L112 122Z",NAV,'stroke-width="2"')+STAR(124,136,9,YL):""}},
  {id:"usbeads",name:"Bead chain",d:function(p){if(p!=="chest")return "";var r="",cl=[RED,WHT,NAV];for(var i=0;i<=10;i++){var t=i/10,x=(1-t)*(1-t)*106+2*t*(1-t)*124+t*t*142,y=(1-t)*(1-t)*109+2*t*(1-t)*134+t*t*110;r+=Dot(x.toFixed(1),y.toFixed(1),3.4,cl[i%3],'stroke-width="1.6"')}return r}},
  {id:"cross",name:"Cross necklace",d:function(p){return p==="chest"?Ln("M106 109Q124 136 142 110","#cfd6e4",2.5)+R(121,120,6,24,1.5,GOLD,'stroke-width="2"')+R(113,127,22,6,1.5,GOLD,'stroke-width="2"'):""}});
ITEMS.watch.push(
  {id:"usband",name:"Stripe wristband",d:function(p){return p==="armN"?R(98,132,22,18,4,RED)+R(98,138,22,4,0,WHT,'stroke="none"')+R(98,144,22,4,0,NAV,'stroke="none"'):""}},
  {id:"uscuff",name:"Star cuff",d:function(p){return p==="armN"?R(97,131,24,19,4,NAV)+STAR(109,140.5,6,WHT,'stroke="none"'):""}},
  {id:"vaultterm",name:"Vault terminal",d:function(p){return p==="armN"?'<g transform="translate(0 -3) rotate(90 109 141)">'+R(90,124,38,34,6,"#4b5a46",'stroke-width="3"')+R(95,128,22,18,3,"#0a2412",'stroke-width="2.5"')+Ln("M98 134H112M98 139H108M98 143H113","#7bff9a",1.8)+Dot(102,153,3,"#cfd6e4")+Dot(111,153,3,"#cfd6e4")+Dot(120,153,3,YL)+Dot(123,129.6,4,"#cfd6e4",'stroke-width="2"')+Ln("M123 129.6L125.4 127.4",OL,1.8)+'</g>':""}});
ITEMS.pants.push({id:"usstripe",name:"Stripe pants",d:stripePants},{id:"usjeans",name:"Star jeans",d:starJeans});
ITEMS.shoes.push({id:"usred",name:"Red sneakers",d:usShoes("red")},{id:"ustops",name:"Star high-tops",d:usShoes("tops")});
[["Stars & Stripes",{hair:["uspatriot","usfire"],hat:["ustop","uscap"],face:["usface","usshades"],shirt:["usflag","usfire"],coat:["usbomber","ussam"],necklace:["usmedal","usbeads"],watch:["usband","uscuff"],pants:["usstripe","usjeans"],shoes:["usred","ustops"],mount:["firework","pickup"]}],["Wasteland",{watch:["vaultterm"]}]].forEach(function(st){for(var sl in st[1])st[1][sl].forEach(function(id){SETOF[sl+":"+id]=st[0]})});
/* ---------- night gear ---------- */
var PJB="#6f8fe0",PJN="#2b3a7a",PJP="#8f5fd0";
function pjTop(kind){var c=kind==="star"?"#5b3fa8":PJB,dk=kind==="star"?"#3b2a7a":"#3f5fb8",mk=kind==="star"?"#ffe27a":"#fff6c8";return function(p,k){switch(p){
  case "chest":return P(chestD(k.fem),c)+Ln("M122 108V156",dk,2.5)+(kind==="star"?STAR(112,122,6,mk,'stroke="none"')+STAR(134,132,5,mk,'stroke="none"')+STAR(112,144,4,mk,'stroke="none"'):Dot(112,126,2.4,"#fff")+Dot(132,126,2.4,"#fff")+Dot(112,142,2.4,"#fff")+Dot(132,142,2.4,"#fff"))+R(100,108,46,5,2,dk,'stroke="none"')+bustLines(k.fem);
  case "waist":return P(hemD(k.fem),c)+Ln("M122 148V162",dk,2.5);
  case "armN":case "armF":return R(SX[p],112,18,38,8,c)+R(SX[p],144,18,7,3,dk,'stroke="none"');
  default:return ""}}}
function pjPants(kind){var c=kind==="moon"?PJN:"#7fa6e8",ln=kind==="moon"?"#ffe27a":"#e8f0ff";return function(p,k){var x=p==="legN"?101:119;switch(p){
  case "waist":return P(waistD(k.fem),c)+Ln(k.fem?"M104 158H142":"M102 158H142","rgba(0,0,0,.3)",3)+Ln("M118 152V166M126 152V164","#fff",2);
  case "legN":case "legF":return R(x,170,22,52,9,c)+(kind==="moon"?E(x+8,186,4.5,4.5,ln,'stroke="none"')+E(x+10,186,3.6,4.6,c,'stroke="none"')+Gl(x+15,200,1.8,ln)+Gl(x+6,208,1.6,ln)+Gl(x+14,176,1.4,ln):Ln("M"+(x+7)+" 172V220M"+(x+15)+" 172V220",ln,1.6)+Ln("M"+x+" 186H"+(x+22)+"M"+x+" 204H"+(x+22),ln,1.6))+R(x,214,22,8,3,kind==="moon"?"#1d2a58":"#5a82cf",'stroke-width="2.5"');
  default:return ""}}}
function bathrobe(p,k){var c="#8f5fd0",dk="#6b3fb0";switch(p){
  case "chest":return P(chestD(k.fem),c)+P("M100 108L122 156L144 108L138 108L122 140L106 108Z",dk,'stroke-width="2.5"')+bustLines(k.fem);
  case "waist":return P(k.fem?"M103 148H141L146 198H98Z":"M100 148H144L148 198H96Z",c)+Ln("M122 156V196",dk,2.5)+R(98,152,50,9,3,"#e8d9f5",'stroke-width="2.5"')+R(116,160,8,18,3,"#e8d9f5",'stroke-width="2"');
  case "armN":case "armF":return R(SX[p]-1,112,20,40,8,c)+R(SX[p]-2,142,22,10,4,dk,'stroke-width="2.5"');
  default:return ""}}
ITEMS.hat.push({id:"nightcap",name:"Nightcap",d:hat(function(){return P("M82 44Q82 14 120 12Q154 10 178 52Q150 36 150 44Z","#6b7fd6")+R(78,38,84,12,5,"#f4f6fa")+Dot(178,54,7,"#fff")+STAR(118,28,6,"#ffe27a",'stroke="none"')+Gl(134,22,1.6,"#fff6c8")})});
ITEMS.face.push({id:"sleepmask",name:"Sleep Mask",d:function(p){return p==="head"?Ln("M118 64L86 66",PJN,5)+P("M114 54H166Q172 54 170 62V72Q170 80 160 80H122Q112 80 112 72V60Q112 54 118 54Z",PJN)+Ln("M120 67Q130 73 140 67",'#f2d7a0',2.6)+Ln("M146 67Q153 73 161 67",'#f2d7a0',2.6)+Ln("M118 58H162","rgba(255,255,255,.25)",2):""}});
ITEMS.shirt.push({id:"pjtop",name:"Pajama Top",d:pjTop("moon")},{id:"pjstar",name:"Star Pajama Top",d:pjTop("star")});
ITEMS.coat.push({id:"bathrobe",name:"Bathrobe",d:bathrobe});
ITEMS.pants.push({id:"pjplaid",name:"Pajama Pants",d:pjPants("plaid")},{id:"pjmoon",name:"Moon Pajama Pants",d:pjPants("moon")});
ITEMS.shoes.push({id:"slippers",name:"Fuzzy Slippers",d:function(p){if(p!=="footN"&&p!=="footF")return "";var cx=p==="footN"?118:136;return R(cx-23,231,52,7,3.5,"#e58fb4")+P("M"+(cx-19)+" 214H"+(cx+6)+"Q"+(cx+10)+" 218 "+(cx+22)+" 221Q"+(cx+32)+" 225 "+(cx+29)+" 232H"+(cx-19)+"Z","#f3a6c8")+R(cx-20,208,27,9,4.5,"#fbd0e3")+Dot(cx+14,224,3,"#fbd0e3")+Dot(cx+21,227,2.6,"#fbd0e3")+Dot(cx-8,226,2.6,"#fbd0e3")+Dot(cx+3,229,2.2,"#fbd0e3")}});
[["Sleepwear",{hat:["nightcap"],face:["sleepmask"],shirt:["pjtop","pjstar"],coat:["bathrobe"],pants:["pjplaid","pjmoon"],shoes:["slippers"]}]].forEach(function(st){for(var sl in st[1])st[1][sl].forEach(function(id){SETOF[sl+":"+id]=st[0]})});

ITEMS.hair.push(
 hair("slickback","Slick back",{head:function(c){return P("M80 68Q74 28 124 24Q176 26 168 64Q160 40 134 38Q108 36 92 52Q84 56 80 68Z",c)+Ln("M100 40Q124 30 152 38","rgba(255,255,255,.35)",2.6)}}),
 hair("asymbob","Asymmetric bob",{headBack:function(c){return P("M76 62Q72 24 124 24Q174 24 172 62L172 100Q160 110 150 100H98Q90 120 74 134Q66 100 76 62Z",c)},head:function(c){return P("M80 68Q76 26 124 24Q172 26 168 64Q158 38 134 42Q114 46 98 60Q88 62 80 68Z",c)}}),
 hair("curlybob","Curly bob",{headBack:function(c){return blob([[78,60],[74,84],[82,106],[170,62],[172,86],[164,108],[92,28],[158,28]],14,c)},head:function(c){return P(CAPD,c)+blob([[100,34],[120,26],[142,28],[158,38]],8,c)}}),
 hair("ringlets","Ringlets",{back:function(c){var o="";[[84,100],[78,122],[86,144],[80,166],[90,188],[172,96],[178,118],[170,140],[176,162]].forEach(function(q){o+=E(q[0],q[1],11,11,c)});return o+P("M78 58Q70 22 124 22Q176 22 170 58L176 100L76 100Z",c)},head:function(c){return P(CAPD,c)}}),
 hair("viking","Viking braids",{headBack:function(c){var o="";[[82,76],[78,92],[82,108],[78,124],[82,140]].forEach(function(q){o+=E(q[0],q[1],8,9,c)});return o},head:function(c){return P(CAPD,c,'opacity=".45"')+P("M96 44Q98 22 126 22Q154 22 158 42Q140 32 118 36Z",c)+Ln("M92 56Q86 66 82 72",DK,2.2)}}),
 hair("samurai","Samurai knot",{headBack:function(c){return P("M100 32Q96 2 124 -4Q122 14 140 28Z",c)+E(118,2,9,8,c)},head:function(c){return P(CAPD,c)+Dot(116,12,3,"#e5484d")}}),
 hair("rockstar","Rockstar",{back:function(c){return P("M78 58Q66 24 124 22Q178 22 170 58L184 140L164 130L170 170L146 140L124 156L106 140L84 168L86 132L68 142Z",c)},head:function(c){return P("M80 66L78 36L92 26L100 12L112 28L126 14L136 30L150 20L156 34L168 40L168 62Q158 44 138 42L124 54L108 46L96 56L88 52Z",c)}}),
 hair("tousled","Tousled waves",{head:function(c){return P("M80 68Q74 26 124 22Q176 24 168 64Q162 46 154 48Q150 38 142 44Q134 36 126 44Q118 38 110 46Q100 40 96 52Q88 54 80 68Z",c)}}),
 hair("sidelong","Long side swept",{back:function(c){return P("M78 58Q70 22 124 22Q176 22 170 58L180 160Q156 176 130 166L96 120Q80 100 78 58Z",c)},head:function(c){return P("M80 68Q74 26 124 24Q176 26 168 64Q158 38 132 42Q110 48 96 62Q86 64 80 68Z",c)}}),
 hair("spikyfade","Spiky fade",{head:function(c){return P(CAPD,c,'opacity=".4"')+P("M96 44L98 28L108 36L112 18L124 32L136 14L142 32L156 22L154 42Q130 34 96 44Z",c)}})
);
/* ---------- perk items: Twitch tee (logging in or connecting Twitch) and the Steam cap (playing on Steam) ---------- */
function nameTag(n){n=String(n).replace(/[<>&"\u0000-\u001f]/g,"").slice(0,12);if(!n)return "";var L=n.length,fs=L<=4?7.6:L<=6?6.4:5.6,tl=L>6?' textLength="27" lengthAdjust="spacingAndGlyphs"':'';
  return '<g transform="translate(135 124) rotate(-4) scale(.72) translate(-134 -126)"><rect x="118" y="113" width="32" height="26" rx="3" fill="#fff" stroke="#3a2a2a" stroke-width="1.4"/><path d="M118 116Q118 113 121 113H147Q150 113 150 116V121H118Z" fill="#d62828"/><text x="134" y="119.2" font-family="Arial,Helvetica,sans-serif" font-size="5.4" font-weight="700" fill="#fff" text-anchor="middle">HELLO</text><text x="134" y="125.6" font-family="Arial,Helvetica,sans-serif" font-size="3.1" fill="#555" text-anchor="middle">my name is</text><text x="134" y="133.6" font-family="Comic Sans MS,Chalkboard SE,Arial,sans-serif" font-size="'+fs+'" font-weight="700" fill="#1b1b2b" text-anchor="middle"'+tl+'>'+n+'</text></g>'}
window.HS_EMB=window.HS_EMB||{};
function embImg(k,cx,cy,sz){return '<image href="'+k+'-logo.png" x="'+(cx-sz/2)+'" y="'+(cy-sz/2)+'" width="'+sz+'" height="'+sz+'" preserveAspectRatio="xMidYMid meet"/>'}
function TWB(cx,cy,sc){if(window.HS_EMB.twitch)return embImg("twitch",cx,cy,24*sc);return '<g transform="translate('+cx+' '+cy+') scale('+sc+')"><path d="M-9 -10H10V3L4 10H0L-3 13V10H-9Z" fill="#9146ff" stroke="#fff" stroke-width="1.8" stroke-linejoin="round"/><path d="M-2.5 -4.5V2M3 -4.5V2" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/></g>'}
function twtee(){var t=tee("#7b3fe4");return function(p,k){return t(p,k)+(p==="chest"?TWB(121,133,1.1):"")}}
ITEMS.shirt.push({id:"twitch",name:"Twitch tee",d:twtee()});
function gear(cx,cy,sc){if(window.HS_EMB.steam)return embImg("steam",cx,cy,22*sc);return '<g transform="translate('+cx+' '+cy+') scale('+sc+')"><circle r="8" fill="#66c0f4"/><circle r="3.4" fill="#1b2838"/><path d="M0 -11V-8M0 8V11M-11 0H-8M8 0H11M-7.8 -7.8L-5.7 -5.7M5.7 5.7L7.8 7.8M-7.8 7.8L-5.7 5.7M5.7 -5.7L7.8 -7.8" stroke="#66c0f4" stroke-width="2.6" stroke-linecap="round"/></g>'}
var STM="#0755b4",STD="#061b49",STC="#04c4f1",STP="#0879c8";
function steamhd(){return function(p,k){switch(p){
  /* The hood is drawn behind the avatar's head; the head and hair stay visible in front. */
  case "headBack":
    return P("M82 77Q72 45 88 23Q101 5 124 5Q148 5 162 24Q177 46 166 78L157 91Q162 61 149 40Q139 24 124 24Q108 24 98 41Q87 59 94 91Z",STD,'stroke-width="3.5"')
      +P("M94 73Q90 48 104 32Q113 22 124 22Q140 22 150 40Q158 56 151 76L143 82Q149 55 136 39Q131 32 124 32Q111 32 104 47Q99 59 103 79Z",STM,'stroke-width="2.5"')
      +Ln("M96 72Q108 53 124 51Q142 54 153 72",STC,2.2);
  case "back":
    return P("M103 107Q124 101 145 107L151 159Q124 167 97 159Z",STD,'stroke-width="3"');
  case "chest":
    return P(chestD(k.fem),STM,'stroke-width="3.5"')
      +P("M99 108Q124 128 147 108L143 119Q124 137 103 119Z",STD,'stroke-width="2.5"')
      +Ln("M113 116Q124 124 135 116",STC,2)
      /* Kangaroo pocket, integrated into the garment */
      +P("M104 139Q124 144 144 139L140 153Q124 159 108 153Z",STP,'stroke-width="2.5"')
      +Ln("M110 144Q124 149 138 144",STC,1.8)
      /* White Steam emblem, with the connecting arm and both circular details */
      +P("M107 124L119 129L130 116L135 120L122 136L107 130Z","#ffffff",'stroke="none"')
      +E(136,115,8.5,8.5,"#ffffff",'stroke="none"')+E(136,115,5.4,5.4,STD,'stroke="none"')+E(136,115,3.2,3.2,"#ffffff",'stroke="none"')
      +E(119,137,6.5,6.5,"#ffffff",'stroke="none"')+E(119,137,3.8,3.8,STD,'stroke="none"')
      +bustLines(k.fem);
  case "waist":
    return P(hemD(k.fem),STM,'stroke-width="3"')
      +Ln("M101 158Q124 165 143 158",STC,2.4);
  case "armN":case "armF":
    return R(SX[p]-1,111,20,39,8,STM,'stroke-width="3"')
      +Ln("M"+(SX[p]+1)+" 119V139",STC,2)
      +R(SX[p]-2,145,22,9,3,STD,'stroke-width="2.5"')
      +Ln("M"+(SX[p]-1)+" 148H"+(SX[p]+17),STC,2);
  default:return ""}}}
ITEMS.shirt.push({id:"steamhoodie",name:"Steam Hoodie",d:steamhd()});
/* ---------- 40 more hair styles ---------- */
function bk(c){return P("M78 66Q70 24 124 22Q176 24 170 66Z",c)}
var DK="rgba(0,0,0,.28)";
ITEMS.hair.push(
 hair("pompadour","Pompadour",{head:function(c){return P(CAPD,c)+P("M96 42Q90 6 132 4Q172 6 166 44Q150 22 128 24Q108 26 96 42Z",c)}}),
 hair("quiff","Quiff",{head:function(c){return P(CAPD,c)+P("M100 40Q104 12 140 14Q166 18 164 40Q148 26 128 28Q112 30 100 40Z",c)}}),
 hair("undercut","Undercut",{head:function(c){return P(CAPD,c,'opacity=".4"')+P("M92 46Q90 18 128 18Q166 20 164 48Q148 34 126 34Q104 34 92 46Z",c)}}),
 hair("fade","Fade",{head:function(c){return P(CAPD,c,'opacity=".45"')+P("M100 44Q102 26 128 26Q154 26 160 42Q140 34 118 38Z",c)}}),
 hair("bowl","Bowl cut",{head:function(c){return P("M78 64Q72 24 124 22Q176 24 170 62Q164 50 150 51Q124 54 100 51Q86 52 78 64Z",c)}}),
 hair("bangs","Long bangs",{head:function(c){return P("M78 66Q72 24 124 22Q176 24 170 62Q166 52 150 53Q136 52 124 54Q104 54 94 52Q84 54 78 66Z",c)+Ln("M118 38Q122 46 120 52",DK,2)+Ln("M138 38Q140 46 138 52",DK,2)}}),
 hair("sweep","Side sweep",{head:function(c){return P("M80 68Q74 26 124 24Q174 26 168 64Q158 38 134 42Q116 46 98 58Q88 60 80 68Z",c)}}),
 hair("messy","Messy",{head:function(c){return P("M80 66L80 40L92 30L96 14L110 28L124 10L134 28L150 14L152 30L168 34L168 62Q158 44 138 42Q112 52 90 52Q84 58 80 66Z",c)}}),
 hair("curltop","Curly top",{headBack:function(c){return blob([[100,36],[116,26],[134,26],[150,34],[160,46]],11,c)},head:function(c){return P(CAPD,c,'opacity=".8"')+blob([[108,30],[124,24],[142,28],[156,38]],9,c)}}),
 hair("afro","Afro",{headBack:function(c){return blob([[82,52],[88,34],[104,22],[126,18],[148,22],[164,34],[170,52],[78,74],[172,72]],17,c)},head:function(c){return P(CAPD,c)}}),
 hair("bigafro","Big afro",{headBack:function(c){return blob([[76,50],[84,28],[104,12],[128,8],[152,12],[170,28],[178,50],[74,76],[180,74],[92,16],[164,14]],20,c)},head:function(c){return P(CAPD,c)}}),
 hair("puffs","Afro puffs",{headBack:function(c){return blob([[86,26],[96,18],[160,24],[152,16]],14,c)},head:function(c){return P(CAPD,c)}}),
 hair("spacebuns","Space buns",{headBack:function(c){return E(102,18,15,14,c)+E(150,16,14,13,c)},head:function(c){return P(CAPD,c)}}),
 hair("topknot","Top knot",{head:function(c){return E(116,14,14,13,c)+P(CAPD,c)+Dot(116,24,3,"#e5484d")}}),
 hair("lowbun","Low bun",{headBack:function(c){return E(84,98,15,14,c)+P("M80 70Q76 90 84 98L96 94Z",c)},head:function(c){return P(CAPD,c)}}),
 hair("braids","Pigtail braids",{headBack:function(c){var o="";[[72,86],[64,106],[70,126],[62,146]].forEach(function(q){o+=E(q[0],q[1],10,11,c)});return o+P("M90 56Q74 56 72 80L84 84Z",c)},head:function(c){return P(CAPD,c)+Dot(74,78,4,"#e5484d")}}),
 hair("sidebraid2","Long braid",{back:function(c){var o="";for(var i=0;i<7;i++)o+=E(92-i*2+(i%2?3:-3),112+i*14,9,9,c);return o},head:function(c){return P(CAPD,c)}}),
 hair("verylong","Very long",{back:function(c){return P("M78 58Q70 22 124 22Q176 22 170 58L184 206Q150 220 124 208Q96 220 66 206Z",c)},head:function(c){return P(CAPD,c)}}),
 hair("wavy","Wavy long",{back:function(c){return P("M78 58Q70 22 124 22Q176 22 170 58Q186 90 172 120Q186 150 166 176Q150 190 140 176L100 176Q86 190 72 172Q60 146 76 118Q62 88 78 58Z",c)},head:function(c){return P(CAPD,c)}}),
 hair("shoulder","Shoulder length",{back:function(c){return P("M78 58Q70 22 124 22Q176 22 170 58L176 130Q150 142 124 136Q98 142 72 130Z",c)},head:function(c){return P(CAPD,c)}}),
 hair("mullet","Mullet",{back:function(c){return P("M80 66Q66 110 84 160Q104 148 110 116Z",c)},head:function(c){return P(CAPD,c)}}),
 hair("highpony","High ponytail",{headBack:function(c){return P("M90 38Q50 18 38 70Q44 104 62 116Q58 72 98 60Z",c)},head:function(c){return P(CAPD,c)+Dot(92,40,5,"#e5484d")}}),
 hair("lowpony","Low ponytail",{headBack:function(c){return P("M84 84Q58 100 62 150Q82 146 94 104Z",c)+Dot(86,86,4.5,"#e5484d")},head:function(c){return P(CAPD,c)}}),
 hair("twintails","Twin tails",{headBack:function(c){return P("M90 44Q52 30 46 86Q50 124 66 138Q60 94 94 70Z",c)+P("M158 40Q196 28 202 82Q198 118 184 130Q188 92 156 68Z",c)},head:function(c){return P(CAPD,c)+Dot(92,46,5,"#e5484d")+Dot(160,44,5,"#e5484d")}}),
 hair("cornrows","Cornrows",{head:function(c){return P(CAPD,c)+Ln("M92 50Q100 34 120 30",DK,2.4)+Ln("M104 52Q112 38 132 34",DK,2.4)+Ln("M118 52Q126 40 144 38",DK,2.4)+Ln("M134 50Q142 42 154 42",DK,2.2)}}),
 hair("knots","Bantu knots",{head:function(c){return P(CAPD,c)+E(96,28,8,8,c)+E(112,20,8,8,c)+E(130,18,8,8,c)+E(148,22,8,8,c)+E(160,34,7,7,c)}}),
 hair("fauxhawk","Faux hawk",{head:function(c){return P(CAPD,c,'opacity=".5"')+P("M98 42Q106 12 130 10Q152 12 152 42Q132 30 98 42Z",c)}}),
 hair("shag","Shag",{head:function(c){return P("M78 70L74 44Q76 24 124 22Q174 24 170 62Q162 46 140 44Q116 52 94 52L88 70L82 60Z",c)+P("M76 66L68 92L84 82Z",c)+P("M92 52L94 76L102 56Z",c)}}),
 hair("wolf","Wolf cut",{back:function(c){return P("M76 62L66 104L78 98L74 134L90 110L98 140L104 104Z",c)},head:function(c){return P("M80 68L78 38Q80 24 124 22Q172 24 168 62Q158 44 138 42L124 56L110 46L96 58L88 52Z",c)}}),
 hair("halfup","Half up",{headBack:function(c){return E(110,14,13,12,c)},back:function(c){return P("M78 58Q70 24 124 24Q176 24 170 58L176 146Q150 158 124 150Q98 158 72 146Z",c)},head:function(c){return P(CAPD,c)}}),
 hair("curtains","Curtains",{head:function(c){return P("M80 68Q76 26 124 24Q172 26 168 64Q166 48 150 44Q136 42 126 34Q116 46 100 50Q88 54 80 68Z",c)}}),
 hair("clown","Side tufts",{headBack:function(c){return blob([[78,50],[82,70],[70,60]],10,c)},head:function(c){return P("M80 62Q80 52 90 50Q100 54 100 62Z",c,'opacity=".6"')}}),
 hair("balding","Receding",{head:function(c){return P("M80 66Q76 30 108 26Q98 42 104 52Q88 52 80 66Z",c)}}),
 hair("stubble","Buzzed bald",{head:function(c){return P(CAPD,c,'opacity=".18"')}}),
 hair("pixie","Pixie cut",{head:function(c){return P("M78 70Q72 26 124 24Q176 26 170 62Q166 44 146 40Q130 56 112 50Q98 50 90 62L84 76Z",c)}}),
 hair("beehive","Beehive",{headBack:function(c){return E(124,12,32,34,c)},head:function(c){return P(CAPD,c)}}),
 hair("rolls","Pin curls",{head:function(c){return P(CAPD,c)+E(100,52,11,10,c)+E(94,72,9,9,c)+Dot(100,52,3,DK)}}),
 hair("sidepart","Side part",{head:function(c){return P(CAPD,c)+Ln("M108 30Q110 40 104 48",DK,2.4)}}),
 hair("flattop","Flat top",{head:function(c){return P("M84 62Q82 30 90 22L158 20Q168 28 166 60Q158 42 138 40Q112 50 90 52Q86 56 84 62Z",c)}}),
 hair("wildcurls","Wild curls",{headBack:function(c){return blob([[80,46],[86,70],[170,48],[172,72],[78,92],[168,94]],12,c)},head:function(c){return P(CAPD,c)+blob([[98,30],[118,22],[140,24],[156,34]],10,c)}})
);
/* ---------- stand-in looks for anonymous cards (not in the customizer; the game picks one at random) ---------- */
var BAGC="#c9a06b";
function costume(fn,body){return function(p,k){var s=fn(p,k);return s||(body?body(p,k):"")}}
var SPECIAL={anon:[
 {id:"bag",d:costume(function(p){return p==="head"?P("M80 38L90 24L104 33L118 22L134 33L150 22L162 34L170 42V106Q124 120 80 106Z",BAGC)+Ln("M104 44V104","rgba(60,30,0,.2)",3)+Ln("M150 40V104","rgba(60,30,0,.15)",3)+E(129,69,6.5,8,"#1a1210",'stroke="none"')+E(152,69,5.5,7,"#1a1210",'stroke="none"')+Ln("M118 96Q124 100 132 98","rgba(60,30,0,.25)",3):""},hoodie("#6b7280","#4b5260"))},
 {id:"hood",d:costume(function(p){return p==="headBack"?P("M70 76Q64 14 124 12Q186 14 178 78L180 130Q124 142 68 130Z","#2a2a34"):p==="head"?P("M80 56Q80 26 124 26Q168 26 168 56Q150 40 124 40Q100 40 80 56Z","#2a2a34")+P("M94 80Q124 74 168 74V94Q168 110 134 110H114Q94 110 94 94Z","#e9ecf1")+Ln("M110 90H160","rgba(0,0,0,.15)",2.5)+P("M117 58H143V70Q143 78 130 78Q117 78 117 70Z","#0b0b10")+P("M146 58H164V70Q164 78 155 78Q146 78 146 70Z","#0b0b10")+Ln("M143 61H146",OL,3)+Ln("M118 62L88 66",OL,3):""},hoodie("#2a2a34","#1c1c24"))},
 {id:"floppy",d:costume(function(p){return p==="head"?P("M92 88Q124 82 168 84V102Q152 118 124 116Q98 114 92 102Z","#b5441f")+Ln("M96 96Q124 92 164 94","rgba(255,255,255,.35)",3)+E(129,67,15,13,"#1b1b22")+E(153,67,12.5,12,"#1b1b22")+Ln("M143 66H141",OL,3)+Ln("M115 64L88 68",OL,3)+Ln("M121 60L128 58","rgba(255,255,255,.5)",3)+E(124,36,66,12,"#c9a46a")+P("M88 36Q90 6 124 6Q158 6 160 36Z","#d8b57c")+Ln("M89 30Q124 38 160 30","#7a4a24",5):""},jacket("#b99b6b","#8f7549"))},
 {id:"goggles",d:costume(function(p){return p==="head"?P("M92 86Q124 80 168 82V104Q152 114 124 112Q100 110 92 100Z","#3b4a5a")+Ln("M100 94H160","rgba(255,255,255,.18)",2.5)+Ln("M113 66L86 70","#222a33",6)+R(112,53,56,28,11,"#222a33")+R(117,58,22,18,8,"#79c7ff",'stroke-width="2"')+R(144,58,20,18,8,"#79c7ff",'stroke-width="2"')+Ln("M121 62L128 61","rgba(255,255,255,.7)",2.5)+P("M80 46Q80 12 120 12Q160 12 160 46Z","#ff8a1f")+R(78,38,84,13,5,"#cc6a10")+Dot(120,8,7,"#fff"):""},jacket("#e5484d","#b3262c"))},
 {id:"helmet",d:costume(function(p){return p==="head"?P("M76 68Q74 22 124 18Q174 22 172 68V92Q172 114 150 114H98Q76 114 76 92Z","#d4152e")+Ln("M124 20V50","#fff",5)+P("M102 52H170V84Q170 94 150 94H116Q102 94 102 80Z","#14141c")+Ln("M110 60L130 58","rgba(255,255,255,.45)",3.5)+Ln("M110 66L120 65","rgba(255,255,255,.25)",3):""},jacket("#14141c","#0b0b10"))}
]};
var ANONLOOK=[
 {b:"m",s:3,h:1,e:{anon:"bag",pants:"jeans",shoes:"sneak"}},
 {b:"m",s:5,h:1,e:{anon:"hood",pants:"joggers",shoes:"boot"}},
 {b:"f",s:1,h:2,e:{anon:"floppy",pants:"jeans",shoes:"boot"}},
 {b:"m",s:2,h:3,e:{anon:"goggles",pants:"shorts",shoes:"sneak"}},
 {b:"f",s:6,h:1,e:{anon:"helmet",pants:"joggers",shoes:"sneak"}}];

/* ---------- knight, samurai and pirate pieces ---------- */
var STEEL="#9aa3b5";
function mailRows(x,y,w,h,step){var o="";for(var yy=y;yy<y+h;yy+=step)o+='<path d="M'+x+' '+yy+'H'+(x+w)+'" stroke="rgba(0,0,0,.28)" stroke-width="1.6" stroke-dasharray="2.6 2.6" fill="none"/>';return o}
function chainmail(p,k){switch(p){
  case "chest":return P(chestD(k.fem),STEEL)+mailRows(104,114,40,40,5)+Ln("M108 109Q124 118 140 109","#cfd6e4",3)+bustLines(k.fem);
  case "waist":return P(hemD(k.fem),STEEL)+mailRows(100,150,48,12,5);
  case "armN":case "armF":return R(SX[p]-1,112,20,40,8,STEEL)+mailRows(SX[p]+1,116,16,34,5);
  default:return ""}}
function crusader(p,k){switch(p){
  case "chest":return P(chestD(k.fem),WHT)+R(121,106,6,50,0,RED,'stroke="none"')+R(109,122,30,6,0,RED,'stroke="none"')+Ln("M106 109Q124 120 142 109","#e4e7ee",2.5)+bustLines(k.fem);
  case "waist":return P("M101 148H147L151 204Q124 196 97 204Z",WHT)+R(121,150,6,50,0,RED,'stroke="none"')+Ln("M101 150H147",LEA2,4)+R(118,147,12,8,2,GOLD,'stroke-width="2"');
  default:return ""}}
function mailLegs(p,k){var x=p==="legN"?101:119;switch(p){
  case "waist":return P(waistD(k.fem),"#8e99ad")+Ln(k.fem?"M104 158H142":"M102 158H142",LEA2,4)+R(117,154,12,9,2,GOLD,'stroke-width="2"');
  case "legN":case "legF":return R(x,170,22,52,9,"#8e99ad")+mailRows(x+2,176,18,44,5)+R(x-1,196,24,8,3,SIL2,'stroke-width="2"');
  default:return ""}}
ITEMS.hat.push(
  {id:"knightplume",name:"Plumed helm",d:hat(function(){return P("M80 50Q80 14 124 14Q168 14 168 50Z",STEEL)+R(78,42,92,9,4,SIL2)+Ln("M124 20V44","rgba(255,255,255,.55)",3)+P("M124 16Q108 -12 138 -8Q154 -4 144 14Q136 22 124 16Z",RED)}),},
  {id:"kabuto",name:"Samurai kabuto",d:function(p){var h=hat(function(){return P("M80 48Q80 12 124 12Q168 12 168 48Z","#2a2f3d")+R(78,42,92,8,3,"#8b1e2b")+Ln("M124 12V42",GOLD,2.5)+P("M124 10Q100 -14 84 2Q108 2 124 22Q140 2 164 2Q148 -14 124 10Z",GOLD)});return p==="headBack"?P("M80 46Q56 74 66 102L106 88Z","#8b1e2b")+P("M168 46Q192 74 182 102L142 88Z","#8b1e2b"):h(p)}},
  {id:"tricorn",name:"Pirate tricorn",d:hat(function(){return P("M66 40Q96 18 124 26Q152 18 182 40Q150 52 124 48Q98 52 66 40Z","#1c1c24")+P("M88 38Q92 4 124 4Q156 4 160 38Q124 44 88 38Z","#2b2b38")+Ln("M70 41Q124 56 178 41",GOLD,2.5)+Dot(124,24,5.5,WHT)+Ln("M114 32L134 38M134 32L114 38",WHT,2)})});
ITEMS.shirt.push({id:"chainmail",name:"Chainmail shirt",d:chainmail});
ITEMS.coat.push({id:"crusader",name:"Crusader tabard",d:crusader});
ITEMS.necklace.push({id:"crestpend",name:"Crest pendant",d:function(p){return p==="chest"?Ln("M106 109Q124 128 142 110",GOLD,2.5)+P("M116 123H132V135Q124 144 116 135Z",RED,'stroke-width="2"')+Ln("M124 125V138M118.5 129H129.5",WHT,2):""}});
ITEMS.watch.push({id:"vambrace",name:"Steel vambrace",d:function(p){return p==="armN"?R(97,128,24,26,6,SIL)+R(97,128,24,7,3,SIL2)+Dot(103,142,2,DK)+Dot(115,142,2,DK)+R(96,148,26,7,3,SIL2)+E(109,159,11,10,SIL)+Ln("M103 155Q109 152 115 155",SIL2,2)+Ln("M109 153V162",SIL2,1.8)+Ln("M103 160H115",SIL2,1.6):""}});
ITEMS.pants.push({id:"chausses",name:"Mail chausses",d:mailLegs});
ITEMS.shoes.push({id:"steelboot",name:"Steel-toe boots",d:function(p){if(p!=="footN"&&p!=="footF")return "";var cx=p==="footN"?118:136;return wboot(cx,196,"#6b7385","#2b3446",SIL,SIL)+P("M"+(cx+14)+" 222Q"+(cx+30)+" 224 "+(cx+29)+" 232H"+(cx+12)+"Z",SIL,'stroke-width="2"')}});
[["Knight",{mount:["siege"],hat:["knightplume"],shirt:["chainmail"],coat:["crusader"],necklace:["crestpend"],watch:["vambrace"],pants:["chausses"],shoes:["steelboot"]}],["Samurai",{hat:["kabuto"]}],["Pirate",{hat:["tricorn"]}]].forEach(function(st){for(var sl in st[1])st[1][sl].forEach(function(id){SETOF[sl+":"+id]=st[0]})});
/* ---------- samurai pieces ---------- */
var IND="#2b3a6b",INK="#1f2438";
function kosode(p,k){switch(p){
  case "chest":return P(chestD(k.fem),IND)+Ln("M106 109L126 146","#e8ebf5",3.5)+Ln("M142 109L126 146","#e8ebf5",3.5)+Ln("M122 130L136 124",INK,2)+bustLines(k.fem);
  case "waist":return P(hemD(k.fem),IND);
  case "armN":case "armF":return R(SX[p]-1,112,20,40,8,IND)+R(SX[p]-2,146,22,8,3,"#e8ebf5");
  default:return ""}}
function haori(p,k){switch(p){
  case "back":return P("M98 148L90 218Q124 228 158 218L150 148Z",INK);
  case "chest":return P(chestD(k.fem),INK)+Ln("M124 110V156","#3a4260",2.5)+Dot(138,124,5,WHT)+Dot(138,124,2.2,INK)+bustLines(k.fem);
  case "waist":return P("M98 148H150L156 214Q124 222 92 214Z",INK)+Ln("M124 150V216","#3a4260",2.5);
  case "armN":case "armF":return P("M"+(SX[p]-5)+" 110H"+(SX[p]+22)+"L"+(SX[p]+26)+" 158H"+(SX[p]-8)+"Z",INK)+Ln("M"+(SX[p]-6)+" 154H"+(SX[p]+24),"#3a4260",2.5);
  default:return ""}}
function hakama(p,k){var x=p==="legN"?101:119;switch(p){
  case "waist":return P(waistD(k.fem),IND)+R(99,152,50,8,2,"#8b1e2b",'stroke-width="2"');
  case "legN":case "legF":return R(x-3,170,28,54,7,IND)+Ln("M"+(x+4)+" 176V220",INK,2)+Ln("M"+(x+12)+" 176V220",INK,2);
  default:return ""}}
ITEMS.shirt.push({id:"kosode",name:"Kosode",d:kosode});
ITEMS.coat.push({id:"haori",name:"Haori",d:haori});
ITEMS.necklace.push({id:"magatama",name:"Magatama",d:function(p){return p==="chest"?Ln("M106 109Q124 124 142 110","#8b1e2b",2.5)+P("M120 122Q132 120 130 132Q128 142 120 138Q124 134 122 130Q118 126 120 122Z","#3fbf8a",'stroke-width="2"'):""}});
ITEMS.watch.push({id:"kote",name:"Kote bracer",d:function(p){return p==="armN"?R(96,122,26,34,5,"#2a2f3d")+R(96,130,26,5,0,"#8b1e2b",'stroke="none"')+R(96,142,26,5,0,"#8b1e2b",'stroke="none"')+R(98,148,22,8,3,SIL2,'stroke-width="2"'):""}});
ITEMS.pants.push({id:"hakama",name:"Hakama",d:hakama});
ITEMS.shoes.push({id:"geta",name:"Geta sandals",d:function(p){if(p!=="footN"&&p!=="footF")return "";var cx=p==="footN"?118:136;return E(cx+2,224,18,8,WHT)+R(cx-21,230,48,7,2,"#9a6a3a")+R(cx-14,237,9,5,1,"#9a6a3a")+R(cx+10,237,9,5,1,"#9a6a3a")+Ln("M"+(cx-6)+" 218L"+(cx+6)+" 230",RED,3)+Ln("M"+(cx+16)+" 218L"+(cx+6)+" 230",RED,3)}});
/* ---------- pirate pieces ---------- */
function pstripes(c,x,y,w,h,step){var o="";for(var yy=y;yy<y+h;yy+=step)o+='<rect x="'+x+'" y="'+yy+'" width="'+w+'" height="'+(step/2)+'" fill="'+c+'"/>';return o}
function striper(p,k){switch(p){
  case "chest":return '<defs><clipPath id="pirCl"><path d="'+chestD(k.fem)+'"/></clipPath></defs>'+P(chestD(k.fem),WHT)+'<g clip-path="url(#pirCl)">'+pstripes("#1f2a5a",96,108,60,50,10)+'</g>'+P(chestD(k.fem),"none")+bustLines(k.fem);
  case "waist":return P(hemD(k.fem),WHT)+'<g>'+pstripes("#1f2a5a",96,150,56,12,10)+'</g>';
  case "armN":case "armF":return R(SX[p]-1,112,20,40,8,WHT)+pstripes("#1f2a5a",SX[p],118,18,30,10);
  default:return ""}}
function captain(p,k){var C="#8b1e2b";switch(p){
  case "back":return P("M98 148L86 226Q124 238 162 226L150 148Z",C);
  case "chest":return P(chestD(k.fem),C)+P("M104 107L124 136L106 150Z","#e8c26a",'stroke-width="2"')+P("M144 107L124 136L142 150Z","#e8c26a",'stroke-width="2"')+Dot(124,142,2.4,GOLD)+Dot(124,152,2.4,GOLD)+bustLines(k.fem);
  case "waist":return P("M98 148H150L158 222Q124 232 90 222Z",C)+Ln("M124 150V226","#5a1019",2.5)+Dot(124,164,2.4,GOLD)+Dot(124,180,2.4,GOLD)+Ln("M98 150H150",GOLD,3);
  case "armN":case "armF":return R(SX[p]-2,112,22,42,8,C)+R(SX[p]-3,142,24,12,3,"#e8c26a",'stroke-width="2"');
  default:return ""}}
function breeches(p,k){var x=p==="legN"?101:119,c="#4a3a2e";switch(p){
  case "waist":return P(waistD(k.fem),c)+R(98,152,52,9,2,RED,'stroke-width="2"')+P("M138 160L146 186L136 182Z",RED);
  case "legN":case "legF":return R(x,170,22,52,9,c)+R(x+3,190,10,9,2,"#8a6e3f",'stroke="none"')+Ln("M"+(x)+" 214L"+(x+4)+" 220L"+(x+9)+" 214L"+(x+14)+" 220L"+(x+19)+" 214",DK,2);
  default:return ""}}
ITEMS.shirt.push({id:"striper",name:"Striped shirt",d:striper});
ITEMS.coat.push({id:"captain",name:"Captain's coat",d:captain});
ITEMS.necklace.push({id:"doubloon",name:"Doubloon necklace",d:function(p){return p==="chest"?Ln("M106 109Q124 128 142 110",GOLD,2.5)+Dot(124,128,7,GOLD,'stroke-width="2"')+Dot(124,128,3.4,"#d9a41a",'stroke-width="1.5"'):""}});
ITEMS.watch.push({id:"compass",name:"Compass wristband",d:function(p){return p==="armN"?R(98,142,22,12,3,LEA)+Dot(109,137,8,"#e8c26a",'stroke-width="2"')+Dot(109,137,5,WHT,'stroke-width="1.5"')+Ln("M109 133L111 137L109 141L107 137Z",RED,1.6):""}});
ITEMS.pants.push({id:"breeches",name:"Sash breeches",d:breeches});
ITEMS.shoes.push({id:"buccaneer",name:"Buccaneer boots",d:function(p){if(p!=="footN"&&p!=="footF")return "";var cx=p==="footN"?118:136;return wboot(cx,190,"#5b3a1e","#2a170a","#2a170a","#2a170a")+R(cx-22,186,34,13,3,LEA,'stroke-width="2.5"')+R(cx-6,189,10,7,1,GOLD,'stroke-width="2"')}});
[["Samurai",{mount:["lantern"],shirt:["kosode"],coat:["haori"],necklace:["magatama"],watch:["kote"],pants:["hakama"],shoes:["geta"]}],["Pirate",{mount:["cannon"],shirt:["striper"],coat:["captain"],necklace:["doubloon"],watch:["compass"],pants:["breeches"],shoes:["buccaneer"]}]].forEach(function(st){for(var sl in st[1])st[1][sl].forEach(function(id){SETOF[sl+":"+id]=st[0]})});
/* ---------- cyberpunk pieces ---------- */
var CPK="#ff3df0",CCY="#5ef0ff",CYL="#ffe14d",CBK="#14131f",CPU="#2f2459",CPU2="#4d3b94";
function cybHood(){return hat(function(){return P("M76 52Q70 2 124 2Q178 2 172 52Q150 40 124 40Q98 40 76 52Z",CBK)+Ln("M84 44Q86 14 124 10",CPU2,3)+Ln("M92 38Q100 22 124 18Q150 22 158 40",CCY,2.5)+Dot(124,14,3,CPK)+R(152,40,16,12,3,CPU,'stroke-width="2.5"')+R(155,43,10,4,1,CCY,'stroke="none"')+Dot(166,58,3,CPK)+Ln("M150 52Q144 56 140 60",CCY,2)})}
var cybHat=cybHood();
function cyhat(p){return p==="headBack"?P("M80 46Q60 76 72 108L108 90Z",CBK)+P("M168 46Q188 76 176 108L140 90Z",CBK)+Ln("M76 90Q84 98 92 96",CCY,2.2):cybHat(p)}
function cybShirt(p,k){var f=k.fem;switch(p){
  case "chest":return '<defs><clipPath id="cyCl"><path d="'+chestD(f)+'"/></clipPath></defs>'+P(chestD(f),CBK)+'<g clip-path="url(#cyCl)">'+P("M96 108L124 108L112 156L96 156Z",CPU)+P("M152 108L124 108L136 156L152 156Z",CPU)+Ln("M106 110L120 150",CCY,2.6)+Ln("M142 110L128 150",CCY,2.6)+Ln("M100 132H116M132 132H148",CPK,2.4)+Dot(124,126,5,CBK)+'<path d="M124 121L129 126L124 131L119 126Z" fill="'+CCY+'"/>'+'</g>'+P(chestD(f),"none")+R(110,104,28,8,3,CPU2,'stroke-width="2.5"')+Ln("M114 108H134",CCY,2)+bustLines(f);
  case "waist":return P(hemD(f),CBK)+Ln("M102 152H146",CPK,2.4)+Ln("M108 158H122M130 158H142",CCY,2);
  case "armN":case "armF":var x=SX[p];return R(x-1,112,20,40,8,CBK)+R(x-2,124,22,6,2,CPU2,'stroke-width="2"')+Ln("M"+(x+3)+" 126H"+(x+15),CCY,2.2)+R(x-2,142,22,10,3,CPU,'stroke-width="2.5"')+Ln("M"+(x+2)+" 147H"+(x+16),CPK,2.4);
  default:return ""}}
function cybCoat(p,k){var f=k.fem,C="#33266a";switch(p){
  case "back":return P("M98 148L84 230Q124 244 164 230L150 148Z",C)+Ln("M124 150V236",CPU2,2.5)+'<path d="M124 178L136 186V200L124 208L112 200V186Z" fill="none" stroke="'+CPK+'" stroke-width="3"/><path d="M124 186L130 190V198L124 202L118 198V190Z" fill="'+CCY+'" opacity=".85"/>';
  case "chest":return P(chestD(f),C)+P("M104 104L110 150L124 112Z",CPU2,'stroke-width="2.5"')+P("M144 104L138 150L124 112Z",CPU2,'stroke-width="2.5"')+Ln("M110 150L124 114L138 150",CCY,2.6)+Dot(124,134,2.6,CPK)+Dot(124,146,2.6,CPK)+P("M100 104L106 96L116 106L108 114Z",CBK,'stroke-width="2.5"')+P("M148 104L142 96L132 106L140 114Z",CBK,'stroke-width="2.5"')+Ln("M104 100L110 108M144 100L138 108",CCY,2)+bustLines(f);
  case "waist":return P("M98 148H150L160 226Q124 240 88 226Z",C)+Ln("M124 150V232",CBK,2.5)+Ln("M98 150H150",CPK,3)+Ln("M92 218Q124 230 156 218",CCY,2.6)+R(104,186,14,12,2,CPU,'stroke-width="2.2"')+R(130,186,14,12,2,CPU,'stroke-width="2.2"')+Ln("M107 192H115M133 192H141",CYL,2);
  case "armN":case "armF":var x=SX[p];return R(x-3,110,24,46,9,C)+R(x-4,128,26,6,2,CPU2,'stroke-width="2"')+Ln("M"+(x-2)+" 148H"+(x+20),CCY,2.6)+R(x-4,150,26,6,3,CBK,'stroke-width="2.5"')+Dot(x+9,131,2.2,CPK);
  default:return ""}}
function cybPants(p,k){var x=p==="legN"?101:119,f=k.fem;switch(p){
  case "waist":return P(waistD(f),CBK)+R(98,150,52,8,2,CPU2,'stroke-width="2.5"')+R(118,150,12,8,1,CCY,'stroke-width="2"')+Ln("M108 158V176M140 158V176",CPK,2);
  case "legN":case "legF":return R(x-1,170,25,54,8,CBK)+Ln("M"+(x+3)+" 174V218",CCY,2.2)+R(x-2,190,27,13,4,CPU,'stroke-width="2.5"')+Ln("M"+(x+2)+" 196H"+(x+20),CPK,2.2)+R(x-1,212,25,8,2,CPU2,'stroke-width="2.5"')+Dot(x+19,180,2.2,CYL);
  default:return ""}}
ITEMS.hat.push({id:"cyberhood",name:"Netrunner hood",d:cyhat});
ITEMS.shirt.push({id:"cybersuit",name:"Neon plate tee",d:cybShirt});
ITEMS.coat.push({id:"neontrench",name:"Neon trench coat",d:cybCoat});
ITEMS.necklace.push({id:"datachip",name:"Data chip choker",d:function(p){return p==="chest"?Ln("M107 108Q124 120 141 109",CBK,4)+Ln("M107 108Q124 120 141 109",CCY,1.6)+P("M118 120H130L134 126V136L130 140H118L114 136V126Z",CBK,'stroke-width="2.4"')+R(118,126,12,9,1.5,CCY,'stroke="none"')+Ln("M120 129H128M120 132H125",CBK,1.4)+Dot(124,143,2.4,CPK)+Ln("M124 140V143",CBK,1.5):""}});
ITEMS.watch.push({id:"holoband",name:"Holo gauntlet",d:function(p){return p==="armN"?R(96,122,26,34,6,CBK)+R(98,124,22,10,3,CPU2,'stroke-width="2"')+R(100,127,18,5,1,CCY,'stroke="none"')+Ln("M102 129.5H110M112 129.5H115",CBK,1.2)+Ln("M99 140H119",CPK,2.2)+Ln("M99 146H119",CCY,2.2)+Dot(104,152,2.2,CYL)+Dot(114,152,2.2,CPK)+'<path d="M99 118L109 106L119 118Z" fill="'+CCY+'" opacity=".28"/>':""}});
ITEMS.pants.push({id:"techcargo",name:"Techwear cargos",d:cybPants});
ITEMS.shoes.push({id:"neonkicks",name:"Neon sole boots",d:function(p){if(p!=="footN"&&p!=="footF")return "";var cx=p==="footN"?118:136;return R(cx-24,230,54,10,4,CPK,'stroke-width="3"')+Ln("M"+(cx-20)+" 235H"+(cx+26),"#ffd0fa",2)+P("M"+(cx-19)+" 196H"+(cx+10)+"V212Q"+(cx+12)+" 217 "+(cx+22)+" 220Q"+(cx+32)+" 224 "+(cx+29)+" 231H"+(cx-19)+"Z",CBK)+Ln("M"+(cx-15)+" 204H"+(cx+6),CCY,2.4)+Ln("M"+(cx-15)+" 212H"+(cx+6),CCY,2.4)+Ln("M"+(cx-12)+" 224Q"+cx+" 218 "+(cx+22)+" 226",CPU2,3.4)+R(cx-20,194,32,8,3,CPU,'stroke-width="2.5"')+Dot(cx+14,224,2.4,CYL)}});
[["Cyberpunk Pack",{mount:["hoverbike"],hat:["cyberhood"],shirt:["cybersuit"],coat:["neontrench"],necklace:["datachip"],watch:["holoband"],pants:["techcargo"],shoes:["neonkicks"]}]].forEach(function(st){for(var sl in st[1])st[1][sl].forEach(function(id){SETOF[sl+":"+id]=st[0]})});
[["hat","cyberhood"],["shirt","cybersuit"],["coat","neontrench"],["necklace","datachip"],["watch","holoband"],["pants","techcargo"],["shoes","neonkicks"]].forEach(function(q){ITEMS[q[0]].forEach(function(x){if(x.id===q[1])x.pack="cpp"})});
/* ---------- zombie pieces ---------- */
var ZG="#86a85e",ZG2="#566f3c",ZBN="#e8e0c8",ZBL="#8c1f1f",ZCL="#5b5a6e",ZCL2="#3c3b4b",ZBR="#e58aa0";
function zjag(x,y,w,n,d){var o="M"+x+" "+y;for(var i=1;i<=n;i++)o+="L"+(x+w*i/n)+" "+(y+(i%2?d:0));return o}
var zHat=hat(function(){return P("M82 54Q78 24 124 20Q170 24 166 54Q146 46 124 46Q102 46 82 54Z","#c9b88a")+Ln("M88 40Q104 34 112 42L120 34L128 44L138 34L150 42L160 38","#8a7a52",2.2)+
  P("M92 30Q94 8 112 10Q118 -2 134 8Q154 4 156 26Q148 34 124 32Q100 34 92 30Z",ZBR)+Ln("M102 18Q110 24 116 16M120 10Q126 20 134 12M140 14Q144 22 150 18M106 28Q118 22 130 28",ZBL,2.2)+Ln("M100 14Q106 10 112 14",'rgba(255,255,255,.55)',2)+
  R(82,46,86,9,2,"#e9e4d4",'stroke-width="2.6"')+Ln("M96 48L100 54M112 48L116 54M146 48L150 54",ZCL2,1.6)+Dot(150,51,2,ZBL)});

var ZS="#8fb36a",ZS2="#5f8040",SHW="#ebe8dc",SHW2="#c9c5b4",TIE="#b3202a",SUT="#707887",SUT2="#4c5262",BLD="#a01818";
function zrag(x,y,w,n,d){var o="";for(var i=0;i<=n;i++)o+=(i?"L":"M")+(x+w*i/n)+" "+(y+(i%2?d:0));return o}
function zshirt(p,k){var f=k.fem;switch(p){
  case "chest":return '<defs><clipPath id="zsCl"><path d="'+chestD(f)+'"/></clipPath></defs>'+P(chestD(f),SHW)+'<g clip-path="url(#zsCl)">'+Ln("M100 118L112 146",k.skin,5)+Ln("M108 114L120 148",k.skin,5)+Ln("M116 112L127 140",k.skin,4)+Ln("M100 118L112 146M108 114L120 148M116 112L127 140",BLD,1.4)+E(138,128,7,4,BLD,'stroke="none" opacity=".75"')+Dot(104,140,2.4,BLD,'stroke="none"')+Dot(142,142,1.8,BLD,'stroke="none"')+'</g>'+P(chestD(f),"none")+P("M108 105L124 122L118 104Z",SHW2,'stroke-width="2.4"')+P("M140 105L124 122L130 104Z",SHW2,'stroke-width="2.4"')+P("M127 118L132 150L124 158L118 150L121 118Z",TIE,'stroke-width="2.4"')+P("M120 114H128L130 120H118Z","#8a1822",'stroke-width="2.2"')+Ln("M122 128L127 134M121 140L127 146","#7a1420",1.6)+bustLines(f);
  case "waist":return P(hemD(f),SHW)+P(zrag(100,160,48,8,8)+"V148H100Z",SHW,'stroke-width="2.6"')+Dot(112,154,2,BLD,'stroke="none"');
  case "armN":case "armF":var x=SX[p],e=p==="armN"?136:126;return R(x-1,112,20,e-112,8,SHW)+P(zrag(x-1,e-2,20,5,7)+"V"+(e-6)+"H"+(x-1)+"Z",SHW,'stroke-width="2.4"')+Dot(x+6,120,2.2,BLD,'stroke="none"');
  default:return ""}}
function zcoat(p,k){var f=k.fem;switch(p){
  case "back":return P("M98 148L88 214L96 208L104 218L114 208L124 218L134 208L144 218L152 208L160 214L150 148Z",SUT)+Ln("M124 150V214",SUT2,2.4)+Ln("M108 170L104 196",SUT2,1.8)+Dot(140,190,2.4,BLD,'stroke="none"');
  case "chest":return P("M98 106H118L112 158H98Q96 110 98 106Z",SUT,'stroke-width="3"')+P("M130 106H146Q148 110 146 158H136Z",SUT,'stroke-width="3"')+P("M108 104L118 106L116 122L104 114Z",SUT2,'stroke-width="2.4"')+P("M140 104L130 106L132 122L144 114Z",SUT2,'stroke-width="2.4"')+R(102,128,9,5,1,"#fff",'stroke-width="1.8"')+Ln("M139 140V152",SUT2,2)+Dot(137,136,2.2,"#3a3f4c")+Dot(139,150,1.6,BLD,'stroke="none"')+Ln("M102 142L110 150",SUT2,1.6);
  case "waist":return P("M98 148H114L112 188L106 196L100 188L98 200L92 214L98 206Z",SUT)+P("M134 148H150L158 214L150 206L152 198L144 206L140 196L136 204L132 190Z",SUT)+Ln("M104 160L106 174",SUT2,1.6);
  case "armN":var x=SX.armN;return R(x-3,110,24,28,9,SUT)+P(zrag(x-3,136,24,6,8)+"V124H"+(x-3)+"Z",SUT,'stroke-width="2.6"')+Ln("M"+(x+2)+" 120L"+(x+8)+" 128",SUT2,1.8)+Dot(x+14,124,2.2,BLD,'stroke="none"');
  case "armF":var x2=SX.armF;return P("M"+(x2-3)+" 118Q"+(x2-3)+" 110 "+(x2+6)+" 110H"+(x2+16)+"Q"+(x2+21)+" 110 "+(x2+21)+" 118"+zrag(x2-3,122,24,5,6).replace("M","L")+"Z",SUT,'stroke-width="3"');
  default:return ""}}
function zpants(p,k){var x=p==="legN"?101:119,f=k.fem,len=p==="legN"?198:212;switch(p){
  case "waist":return P(waistD(f),SUT2)+R(98,150,52,8,2,"#3a2a1a",'stroke-width="2.4"')+R(118,150,12,8,1,"#c9a84a",'stroke-width="2"')+Ln("M104 160V176M144 160V176",SUT,1.4)+Dot(106,168,2,BLD,'stroke="none"');
  case "legN":case "legF":return P("M"+(x-1)+" 170H"+(x+24)+"V"+(len-10)+"L"+(x+20)+" "+len+"L"+(x+15)+" "+(len-8)+"L"+(x+10)+" "+(len+3)+"L"+(x+5)+" "+(len-7)+"L"+(x-1)+" "+(len+2)+"Z",SUT2,'stroke-width="3"')+Ln("M"+(x+4)+" 174V"+(len-12)+"M"+(x+12)+" 174V"+(len-12)+"M"+(x+20)+" 174V"+(len-12),SUT,1.4)+(p==="legF"?E(x+10,186,7,5,k.skin,'stroke="#2a1d17" stroke-width="2"')+Ln("M"+(x+4)+" 186H"+(x+16),"#2a1d17",1.4):Dot(x+18,180,2.2,BLD,'stroke="none"'));
  default:return ""}}
ITEMS.hat.push({id:"brainpan",name:"Exposed brain cap",d:zHat});
ITEMS.shirt.push({id:"zshirt",name:"Torn dress shirt",d:zshirt});
ITEMS.coat.push({id:"zjacket",name:"Tattered suit jacket",d:zcoat});
ITEMS.necklace.push({id:"zbadge",name:"Employee badge",d:function(p){return p==="chest"?Ln("M108 106L120 140M140 106L128 140",TIE,3)+R(113,138,22,20,2,"#fff",'stroke-width="2.4"')+Dot(124,146,4.4,ZS,'stroke-width="1.6"')+Ln("M121 147H127",ZS2,1.2)+Ln("M117 153H131",SHW2,1.8)+R(118,134,12,5,1,"#8e99ad",'stroke-width="1.8"')+Ln("M114 142L120 150M131 145L134 154",BLD,2):""}});
ITEMS.watch.push({id:"zcuff",name:"Broken handcuff",d:function(p){return p==="armN"?R(96,142,26,12,5,"#aeb8cc",'stroke-width="2.8"')+Ln("M99 146H119",'#e6ebf5',1.6)+Dot(122,148,3.4,"#7e8aa3",'stroke-width="1.8"')+Ln("M100 154Q94 160 98 166",'#8e99ad',3)+E(98,167,3.4,4.2,"none",'stroke="#8e99ad" stroke-width="2.4"')+E(103,171,3.4,4.2,"none",'stroke="#8e99ad" stroke-width="2.4"')+Dot(108,148,1.6,BLD,'stroke="none"'):""}});
ITEMS.pants.push({id:"zpants",name:"Shredded suit pants",d:zpants});
ITEMS.shoes.push({id:"zshoe",name:"Lost shoe",d:function(p,k){if(p!=="footN"&&p!=="footF")return "";var cx=p==="footN"?118:136;
  if(p==="footN")return Ln("M"+(cx+10)+" 222V230M"+(cx+14)+" 221V231M"+(cx+18)+" 222V230M"+(cx+22)+" 224V230","rgba(60,80,40,.75)",1.6)+Dot(cx-4,230,1.6,"#6b5a3a",'stroke="none"')+Dot(cx+2,232,1.2,"#6b5a3a",'stroke="none"')+Ln("M"+(cx-8)+" 222L"+(cx-2)+" 228",BLD,2);
  return R(cx-21,231,50,7,3,"#14141a")+P("M"+(cx-17)+" 214H"+(cx+8)+"Q"+(cx+10)+" 220 "+(cx+22)+" 222Q"+(cx+32)+" 226 "+(cx+29)+" 232H"+(cx-17)+"Z","#22222c",'stroke-width="3"')+Ln("M"+(cx-12)+" 222Q"+cx+" 217 "+(cx+14)+" 224","rgba(255,255,255,.22)",2)+E(cx+25,229,5,3.4,k.skin,'stroke="#2a1d17" stroke-width="2"')+Ln("M"+(cx+22)+" 228V231M"+(cx+26)+" 227V231",ZS2,1.2)+Ln("M"+(cx-14)+" 218L"+(cx-4)+" 224M"+(cx-8)+" 216L"+(cx+2)+" 224","#8e99ad",1.4)}});
ITEMS.face.push({id:"zombieface",name:"Zombie face",skin:ZS,d:function(p,k){
  if(p==="faceskin"){var hd=k.fem?HEADF:HEADM,id="zfc"+(k.fem?"f":"m");return '<clipPath id="'+id+'"><path d="'+hd+'"/></clipPath><g clip-path="url(#'+id+')">'+E(112,94,12,9,ZS2,'stroke="none" opacity=".55"')+E(160,98,10,8,ZS2,'stroke="none" opacity=".5"')+E(136,40,14,8,ZS2,'stroke="none" opacity=".35"')+E(130,69,11,10,"rgba(70,40,90,.5)",'stroke="none"')+E(151,69,10,9,"rgba(70,40,90,.5)",'stroke="none"')+'</g>'}
  if(p==="head")return Ln("M124 62L130 66M127 58L132 64",BLD,1.1)+Ln("M158 62L152 66",BLD,1.1)+Ln("M142 78Q152 86 160 80",'#1a1a1a',2.2)+Ln("M146 76V84M151 79V87M156 78V85","#1a1a1a",2)+P("M130 85Q142 99 156 86Q143 91 130 85Z","#3a1418",'stroke="#2a1d17" stroke-width="2.4"')+P("M135 88L137 92L139 89ZM142 90L144 95L146 90ZM149 89L151 93L153 88Z","#f4f0e6",'stroke="none"');
  return ""}});
[["Zombie Infection Pack",{mount:["cart"],hat:["brainpan"],shirt:["zshirt"],coat:["zjacket"],necklace:["zbadge"],watch:["zcuff"],pants:["zpants"],shoes:["zshoe"],face:["zombieface"]}]].forEach(function(st){for(var sl in st[1])st[1][sl].forEach(function(id){SETOF[sl+":"+id]=st[0]})});
[["hat","brainpan"],["shirt","zshirt"],["coat","zjacket"],["necklace","zbadge"],["watch","zcuff"],["pants","zpants"],["shoes","zshoe"],["face","zombieface"]].forEach(function(q){ITEMS[q[0]].forEach(function(x){if(x.id===q[1])x.pack="zip"})});
/* ---------- steampunk pieces ---------- */
var STBR="#d1a04e",STBR2="#8f6a2a",STCU="#b4622f",STLE="#5a3a22",STLE2="#3a2414",STCR="#efe3c8",STTL="#3fa89b",STGL="#8fe0e6",STVN="#6b2a2a";
function stmgear(cx,cy,r,n,f,x2){var d="";for(var i=0;i<n*2;i++){var a=i*Math.PI/n,rr=i%2?r*.78:r;d+=(i?"L":"M")+(cx+Math.cos(a)*rr).toFixed(1)+" "+(cy+Math.sin(a)*rr).toFixed(1)}return P(d+"Z",f,x2||'stroke-width="2"')}
var stmHat=hat(function(){return P("M90 44L94 -4Q124 -12 154 -4L158 44Z",STLE2)+Ln("M98 0Q124 -6 150 0",STLE,2.2)+R(90,34,68,10,2,STVN,'stroke-width="2.4"')+R(118,33,12,12,2,STBR,'stroke-width="2.2"')+R(121,36,6,6,1,STLE2,'stroke="none"')+E(124,46,56,8,STLE2)+Ln("M80 46Q124 54 168 46",STLE,2)+Dot(104,22,10,STBR,'stroke-width="2.6"')+Dot(104,22,6.6,STGL,'stroke-width="1.8"')+Dot(144,22,10,STBR,'stroke-width="2.6"')+Dot(144,22,6.6,STGL,'stroke-width="1.8"')+Ln("M114 22H134",STLE,4)+Ln("M101 19Q104 17 107 19",'#fff',1.4)+Ln("M141 19Q144 17 147 19",'#fff',1.4)+stmgear(124,10,6,6,STBR,'stroke-width="1.8"')+Dot(124,10,1.8,STLE2,'stroke="none"')});
function stmvest(p,k){var f=k.fem;switch(p){
  case "chest":return P(chestD(f),STCR)+P("M100 108L116 108L122 156H100Z",STLE,'stroke-width="2.6"')+P("M148 108L132 108L126 156H148Z",STLE,'stroke-width="2.6"')+Ln("M116 108L124 156M132 108L124 156",STLE2,2)+[118,130,142].map(function(y){return Dot(120,y,2.2,STBR)+Dot(128,y,2.2,STBR)}).join("")+Ln("M104 116L112 154",STLE2,1.4)+Ln("M144 116L136 154",STLE2,1.4)+stmgear(108,124,5,6,STBR,'stroke-width="1.6"')+bustLines(f);
  case "waist":return P(hemD(f),STLE)+Ln("M100 160H148",STLE2,2)+Dot(124,154,2.4,STBR);
  case "armN":case "armF":var x=SX[p];return R(x-1,112,20,40,8,STCR)+R(x-2,138,22,10,3,STBR,'stroke-width="2.4"')+Ln("M"+(x+2)+" 143H"+(x+16),STBR2,1.6)+Ln("M"+(x+4)+" 120V134M"+(x+10)+" 120V134","#d9ccac",1.4);
  default:return ""}}
function stmcoat(p,k){var f=k.fem,C="#2f5f66";switch(p){
  case "back":return P("M98 148L84 232L108 222L124 236L140 222L164 232L150 148Z",C)+Ln("M124 150V234",STLE2,2.4)+Ln("M92 224L108 214M156 224L140 214",STBR,2.2)+stmgear(124,176,9,8,STBR,'stroke-width="2"')+Dot(124,176,3,STLE2,'stroke="none"');
  case "chest":return P("M98 106H116L108 154H98Q96 110 98 106Z",C,'stroke-width="3"')+P("M132 106H146Q148 110 146 154H140Z",C,'stroke-width="3"')+P("M104 104L116 108L110 128L98 114Z",STBR2,'stroke-width="2.4"')+P("M144 104L132 108L138 128L150 114Z",STBR2,'stroke-width="2.4"')+Ln("M98 130L108 140M148 130L138 140",STBR,2)+Dot(104,140,2.2,STBR)+Dot(142,140,2.2,STBR)+Ln("M108 118Q124 134 140 118",STBR,1.8)+Dot(124,134,2.6,STBR)+bustLines(f);
  case "waist":return P("M98 148H112L110 196L106 230L84 232L96 196Z",C)+P("M136 148H150L160 196L164 232L142 230Z",C)+Ln("M98 150H112M136 150H150",STBR,2.6)+Ln("M90 222L106 226M158 222L142 226",STBR,2)+R(100,168,8,8,1,STBR2,'stroke-width="1.8"');
  case "armN":case "armF":var x=SX[p];return R(x-3,110,24,44,9,C)+R(x-4,142,26,12,3,STBR,'stroke-width="2.6"')+Ln("M"+(x-2)+" 148H"+(x+22),STBR2,1.6)+Dot(x+4,126,2,STBR)+Dot(x+16,126,2,STBR)+stmgear(x+9,118,4.6,6,STBR,'stroke-width="1.4"');
  default:return ""}}
function stmpants(p,k){var x=p==="legN"?101:119,f=k.fem;switch(p){
  case "waist":return P(waistD(f),STLE)+R(98,150,52,9,2,STLE2,'stroke-width="2.4"')+R(118,150,12,9,1,STBR,'stroke-width="2"')+R(100,160,16,14,3,STLE2,'stroke-width="2"')+Dot(108,167,2,STBR)+R(134,160,14,12,3,STLE2,'stroke-width="2"')+Ln("M140 160V172",STBR,1.6);
  case "legN":case "legF":return R(x-1,170,25,54,8,"#6a5a48")+Ln("M"+(x+4)+" 174V220M"+(x+12)+" 174V220M"+(x+20)+" 174V220","#574838",1.6)+R(x-2,190,27,13,4,STLE,'stroke-width="2.6"')+Dot(x+3,196,1.6,STBR,'stroke="none"')+Dot(x+21,196,1.6,STBR,'stroke="none"')+R(x-2,176,27,5,2,STLE2,'stroke-width="2"');
  default:return ""}}
ITEMS.hat.push({id:"steamtop",name:"Goggle top hat",d:stmHat});
ITEMS.shirt.push({id:"steamvest",name:"Cogwork vest",d:stmvest});
ITEMS.coat.push({id:"steamcoat",name:"Brass frock coat",d:stmcoat});
ITEMS.necklace.push({id:"steamlocket",name:"Gear locket",d:function(p){return p==="chest"?Ln("M106 108Q124 126 142 109",STBR2,2.4)+stmgear(124,136,10,10,STBR,'stroke-width="2.2"')+Dot(124,136,6,STCR,'stroke-width="1.8"')+Ln("M124 136V131M124 136L128 138",STLE2,1.6)+Dot(124,136,1.1,STBR2,'stroke="none"'):""}});
ITEMS.watch.push({id:"steamgaunt",name:"Pressure gauntlet",d:function(p){return p==="armN"?R(95,120,28,38,7,STBR,'stroke-width="3"')+R(95,126,28,6,2,STBR2,'stroke-width="2"')+R(95,146,28,6,2,STBR2,'stroke-width="2"')+Dot(109,138,8,STCR,'stroke-width="2.4"')+Ln("M109 138L113 133",STLE2,1.8)+Dot(109,138,1.6,STCU,'stroke="none"')+Dot(100,124,1.6,STBR2,'stroke="none"')+Dot(118,124,1.6,STBR2,'stroke="none"')+stmgear(118,152,4.4,6,STCU,'stroke-width="1.6"')+Ln("M97 152V160",STLE2,3):""}});
ITEMS.pants.push({id:"steamtrou",name:"Riveted trousers",d:stmpants});
ITEMS.shoes.push({id:"steamboots",name:"Brass-toe boots",d:function(p){if(p!=="footN"&&p!=="footF")return "";var cx=p==="footN"?118:136;return wboot(cx,190,STLE,STLE2,STLE2,STLE2)+P("M"+(cx+8)+" 220Q"+(cx+30)+" 222 "+(cx+29)+" 231H"+(cx+6)+"Z",STBR,'stroke-width="2.6"')+Ln("M"+(cx-19)+" 200H"+(cx+9)+"M"+(cx-19)+" 210H"+(cx+9),STBR2,2.4)+R(cx-12,196,12,5,1,STBR,'stroke-width="1.8"')+R(cx-12,206,12,5,1,STBR,'stroke-width="1.8"')+stmgear(cx-3,222,4,6,STBR,'stroke-width="1.5"')}});
[["Steampunk Pack",{mount:["airscrew"],hat:["steamtop"],shirt:["steamvest"],coat:["steamcoat"],necklace:["steamlocket"],watch:["steamgaunt"],pants:["steamtrou"],shoes:["steamboots"]}]].forEach(function(st){for(var sl in st[1])st[1][sl].forEach(function(id){SETOF[sl+":"+id]=st[0]})});

[["hat","steamtop"],["shirt","steamvest"],["coat","steamcoat"],["necklace","steamlocket"],["watch","steamgaunt"],["pants","steamtrou"],["shoes","steamboots"]].forEach(function(q){ITEMS[q[0]].forEach(function(x){if(x.id===q[1])x.pack="spp"})});
var ORDER=["pants","shirt","coat","necklace","watch","shoes","hair","face","hat","anon"];
/* t: "stand" = something to stand on (under the feet), "sit" = something to sit on (between the legs) */
var MOUNTS=[{id:"board",name:"Surfboard",t:"stand"},{id:"pad",name:"Lily pad",t:"stand"},{id:"hover",name:"Hoverboard",t:"stand"},{id:"saucer",name:"Saucer",t:"stand"},{id:"carpet",name:"Flying carpet",t:"stand"},{id:"horse",name:"Horse",t:"sit"},{id:"unicorn",name:"Unicorn",t:"sit"},{id:"donkey",name:"Donkey",t:"sit"},{id:"bull",name:"Bull",t:"sit"},{id:"dragon",name:"Dragon",t:"sit"},{id:"dirtbike",name:"Dirt bike",t:"sit"},{id:"car",name:"Convertible",t:"ride"},{id:"rocket",name:"Rocket ride",t:"ride"},{id:"buggy",name:"Junk buggy",t:"ride"},{id:"brahmin",name:"Mutant brahmin",t:"sit"},{id:"firework",name:"Firework",t:"stand"},{id:"pickup",name:"Patriot truck",t:"ride"}];
MOUNTS.push({id:"siege",name:"Siege ram cart",t:"ride"},{id:"lantern",name:"Paper lantern",t:"stand"},{id:"cannon",name:"Cannon",t:"sit"});
MOUNTS.push({id:"hoverbike",name:"Hoverbike",t:"sit"});
MOUNTS[MOUNTS.length-1].pack="cpp";
MOUNTS.push({id:"cart",name:"Shopping cart",t:"ride"});
MOUNTS[MOUNTS.length-1].pack="zip";
MOUNTS.push({id:"airscrew",name:"Aerial screw",t:"stand"});
MOUNTS[MOUNTS.length-1].pack="spp";

function tcase(n){var lo={the:1,and:1,of:1,a:1,an:1,in:1,on:1,to:1,for:1,or:1,at:1,by:1};return String(n).replace(/[A-Za-z][A-Za-z']*/g,function(w,i){return i>0&&lo[w.toLowerCase()]?w.toLowerCase():w.charAt(0).toUpperCase()+w.slice(1)})}
for(var _sl in ITEMS)ITEMS[_sl].forEach(function(x){x.name=tcase(x.name)});
MOUNTS.forEach(function(m){m.name=tcase(m.name)});
var QUAD={},RIDE={};MOUNTS.forEach(function(m){if(m.t==="sit")QUAD[m.id]=1;if(m.t==="ride")RIDE[m.id]=1});
var SKINS=["#ffe0c7","#f7cba4","#e8b48a","#cf9568","#b07548","#8d5a36","#6b4025","#45281a","#fff3e8","#f5d6c0","#ecc08e","#d9a066","#c2a27a","#c38a5c","#7a4b34","#5b3524","#3a2217","#2a170f"];
var HAIRC=["#4a2c17","#16120f","#e2b857","#b5441f","#2f6fd6","#f2f2f2","#e07ab0","#7b2cbf"];
var RM=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- mounts ---------- */
var HB="#8a5a33",HD="#6e4527",MANE="#3b2415";
function mountBack(id){
  if(id==="airscrew"){var T=Math.PI*6,CX=106,scr="";
    var sprl=function(ph){var pts=[];for(var t=0;t<=T;t+=.2){var u=t/T,r=26+u*36;pts.push((CX+Math.cos(t+ph)*r).toFixed(1)+" "+(-30-u*70+Math.sin(t+ph)*r*.3).toFixed(1))}return "M"+pts.join("L")};
    for(var k=0;k<4;k++){var sp=sprl(k*Math.PI/2);scr+='<g data-p="mscr'+(k+1)+'">'+Ln(sp,"#3a2414",13)+Ln(sp,"#efe3c8",8)+'</g>'}
    return '<g data-p="mrock" style="transform-origin:110px 268px">'+Ln("M106 -108V232","#5a3a22",7)+Ln("M106 -108V232","#8f6a2a",3)
      +'<g data-p="mscrw" style="transform-origin:106px -60px">'+scr+Dot(106,-110,6,"#d1a04e",'stroke-width="2.6"')+Dot(106,-110,2.4,"#3a2414",'stroke="none"')+'</g>'
      +Ln("M44 -26L-12 232M168 -26L230 232","#8f6a2a",1.8)
      +Ln("M62 254L46 266M150 254L166 266","#5a3a22",6)+R(30,265,34,7,3,"#3a2414",'stroke-width="2.4"')+R(148,265,34,7,3,"#3a2414",'stroke-width="2.4"')
      +R(62,250,88,18,7,"#b4622f",'stroke-width="3.4"')+Ln("M84 254V264M106 254V264M128 254V264","#8a4620",2.4)+Dot(70,259,2,"#e8c26a",'stroke="none"')+Dot(142,259,2,"#e8c26a",'stroke="none"')+Dot(106,259,6,"#efe3c8",'stroke-width="2"')+Ln("M106 259L109 255","#3a2414",1.4)
      +R(-14,232,250,22,6,"#8f6a2a",'stroke-width="3.4"')+Ln("M-4 240H220","#5a3a22",2)
      +R(-12,196,6,38,2,"#5a3a22",'stroke-width="2.6"')+R(226,196,6,38,2,"#5a3a22",'stroke-width="2.6"')+Ln("M-9 202H229","#8f6a2a",4)
      +'<g data-p="mwheel" style="transform-origin:246px 242px">'+stmgear(246,242,9,8,"#d1a04e",'stroke-width="2"')+Dot(246,242,2.4,"#3a2414",'stroke="none"')+'</g>'+Ln("M232 242H242","#8f6a2a",4)
      +'</g>'}
  if(id==="cart")return '<g data-p="mrock" style="transform-origin:122px 250px">'+Ln("M8 164L-20 146","#aeb8cc",5)+Ln("M-20 146L-30 140","#d1202f",9)+Ln("M8 176L-14 160","#8e99ad",3)+P("M14 172H48L44 196H18Z","rgba(190,200,215,.08)",'stroke="#8e99ad" stroke-width="2.4"')+Ln("M20 182H42","#8e99ad",2)+'</g>';
  if(id==="hoverbike")return '<g data-p="mrock" style="transform-origin:122px 250px">'
    +'<g data-p="mglow">'+E(122,266,108,10,"rgba(255,61,240,.38)",'stroke="none"')+E(122,264,72,6,"rgba(94,240,255,.5)",'stroke="none"')+'</g>'
    +P("M222 226L196 262L176 258L182 232Z","rgba(94,240,255,.18)",'stroke="none"')
    +P("M-8 198Q-22 222 -6 244L44 246L46 204Z","#2b3046")+R(-16,210,16,24,5,"#14131f",'stroke-width="2.5"')+Ln("M-8 216V228","#5ef0ff",2.5)+'<g data-p="mflare" style="transform-origin:-20px 222px">'+E(-22,222,10,9,"rgba(255,61,240,.85)",'stroke="none"')+E(-22,222,4.5,4,"#ffd0fa",'stroke="none"')+'</g>'
    +P("M12 190L30 176L58 182L52 206Z","#3d4466",'stroke-width="3"')+Ln("M20 184L50 190","#ff3df0",2.5)
    +P("M26 204Q96 180 176 198L214 212Q226 222 212 238L150 252Q90 258 32 246Q20 226 26 204Z","#3a4162")
    +P("M40 234Q100 246 168 238L212 230Q220 234 212 238L150 252Q90 258 32 246Z","#1d2033",'stroke="none"')
    +P("M62 196Q98 186 136 194L132 206Q98 200 66 208Z","#14131f",'stroke-width="3"')+Ln("M70 200Q98 192 128 199","#4d3b94",2)
    +Ln("M38 210Q104 194 178 206","#5ef0ff",3.5)+Ln("M48 232Q104 244 184 234","#ff3df0",3.5)
    +R(78,216,56,11,4,"#14131f",'stroke-width="2.5"')+R(84,219,24,4.5,1,"#5ef0ff",'stroke="none"')+Dot(118,221.5,2,"#ffe14d")+Dot(126,221.5,2,"#ff3df0")
    +P("M182 202L216 212L204 222Z","#5ef0ff",'stroke="none" opacity=".5"')
    +'</g>';
  if(id==="siege")return '<g data-p="mrock" style="transform-origin:122px 250px">'+Ln("M8 166V104","#5b3a1e",4)+'<g data-p="mflag" style="transform-origin:8px 117px">'+P("M8 106L46 116L8 128Z",RED)+'</g>'+'</g>';
  if(id==="lantern")return '<g transform="translate(122 0) scale(.64 1) translate(-122 0)">'+E(122,338,80,7,"rgba(255,170,60,.22)",'stroke="none"')+'<g data-p="mglow">'+E(122,284,92,34,"rgba(255,190,80,.45)",'stroke="none"')+'</g>'+'<g data-p="mwave" style="transform-origin:122px 250px">'+P("M34 246Q10 286 34 326Q122 348 210 326Q234 286 210 246Z","#e04a3a")+Ln("M62 252Q42 288 62 334M90 255Q80 290 90 340M122 256V344M154 255Q164 290 154 340M182 252Q202 288 182 334","#a82a20",2.6)+'<g data-p="mflare" style="transform-origin:122px 288px">'+E(122,288,46,30,"rgba(255,222,130,.6)",'stroke="none"')+'</g>'+Ln("M34 326Q122 348 210 326",GOLD,5.5)+Ln("M20 286Q122 304 224 286","rgba(168,42,32,.6)",3)+E(122,246,88,12,"#c93a2c")+Ln("M34 246Q122 262 210 246",GOLD,5)+'<g data-p="mtassel" style="transform-origin:122px 338px">'+Ln("M122 345V352","#f2c14e",3)+Dot(122,356,5,"#e04a3a")+Ln("M80 335V346M164 335V346","#f2c14e",2.5)+Dot(80,349,3.4,"#e04a3a",'stroke-width="2"')+Dot(164,349,3.4,"#e04a3a",'stroke-width="2"')+'</g></g>'+'<g data-p="mspark" style="transform-origin:50px 224px">'+Dot(50,224,1.8,"#ffe9a8")+'</g><g data-p="mspark" style="transform-origin:200px 220px;animation-delay:-1s">'+Dot(200,220,1.8,"#ffe9a8")+'</g>'+'</g>'
  if(id==="cannon"){var cw=function(cx){return '<g data-p="mwheel" style="transform-origin:'+cx+'px 256px">'+Dot(cx,256,32,"#6b4a2a")+Dot(cx,256,23,"#8a5a33",'stroke-width="2"')+Ln("M"+(cx-23)+" 256H"+(cx+23)+"M"+cx+" 233V279M"+(cx-16)+" 240L"+(cx+16)+" 272M"+(cx+16)+" 240L"+(cx-16)+" 272","#3a2a1a",3)+Dot(cx,256,7,"#3a2a1a")+'</g>'};
    return '<g data-p="mrock" style="transform-origin:122px 250px">'+cw(46)+cw(170)+R(30,244,160,14,5,"#6b4a2a")+'<g data-p="mrecoil" style="transform-origin:100px 224px">'+P("M6 196H192L218 186V260L192 252H6Q-12 252 -12 224Q-12 196 6 196Z","#2b2b36")+P("M6 226H192L218 228V260L192 252H6Q-12 252 -12 224Z","rgba(0,0,0,.28)",'stroke="none"')+Ln("M4 205H188","rgba(255,255,255,.3)",4.5)+Ln("M40 196V252M120 196V252","#8e99ad",5)+R(204,182,16,84,6,"#3a3a48")+Dot(-6,224,12,"#2b2b36")+Ln("M64 197Q58 186 66 178","#c9a46a",2.5)+'<g data-p="mspark" style="transform-origin:66px 176px">'+STAR(66,176,5,"#ffd23f",'stroke="none"')+STAR(74,168,3,"#ff8a3d",'stroke="none"')+'</g></g>'+'<g data-p="msmoke" style="transform-origin:226px 224px">'+Dot(234,222,10,"rgba(235,235,245,.9)",'stroke-width="2"')+Dot(250,210,8,"rgba(235,235,245,.8)",'stroke-width="2"')+Dot(244,232,7,"rgba(235,235,245,.8)",'stroke-width="2"')+'</g></g>'}
  if(id==="firework")return '<g transform="translate(0 -32)">'+'<g data-p="mspark" style="transform-origin:22px 284px">'+STAR(12,278,5,"#ffd23f",'stroke="none"')+STAR(2,290,3.5,"#ff8a3d",'stroke="none"')+STAR(18,296,3,"#fff",'stroke="none"')+'</g>'+Ln("M30 286Q14 288 6 282","#7a5a2a",3)+P("M44 266L30 250L66 270Z","#2f6fd6")+P("M44 292L30 308L66 288Z","#2f6fd6")+R(28,268,176,22,10,WHT)+R(60,268,14,22,0,RED,'stroke="none"')+R(88,268,14,22,0,RED,'stroke="none"')+R(116,268,14,22,0,RED,'stroke="none"')+R(144,268,14,22,0,NAV,'stroke="none"')+P("M200 268Q232 270 242 279Q232 288 200 290Z",RED)+STAR(172,279,6,NAV,'stroke="none"')+'<g data-p="mspark" style="transform-origin:246px 262px;animation-delay:-.8s">'+STAR(250,262,4,"#ffd23f",'stroke="none"')+STAR(258,276,2.5,WHT,'stroke="none"')+'</g></g>';
  if(id==="board")return '<g transform="translate(0 -32)">'+P("M110 282L124 304L140 282Z","#0fa3a3")+P("M26 272Q122 250 218 272Q122 292 26 272Z","#1ec9c9")+Ln("M44 272Q122 262 200 272","#fff",4)+Ln("M60 268Q122 258 184 268","rgba(255,255,255,.4)",2)+Ln("M118 262Q122 272 118 282","#ff8a3d",4)+'<g data-p="mwater">'+Ln("M20 292Q50 282 80 292T140 292T200 292T260 292","rgba(120,200,255,.7)",4)+Ln("M40 300Q70 292 100 300T160 300T220 300","rgba(120,200,255,.4)",3)+'</g></g>';
  if(id==="pad")return '<g transform="translate(0 -30)">'+E(122,270,76,15,"#3fae5a")+E(122,268,54,9,"#2f8f47",'stroke="none"')+Ln("M122 268L190 262M122 268L64 262M122 268L152 282M122 268L94 282","#2a7a3e",2.5)+E(150,262,26,5,"rgba(255,255,255,.2)",'stroke="none"')+'<g data-p="mflower" style="transform-origin:66px 262px">'+P("M60 262Q52 250 62 246Q64 254 70 258Z","#ff8fb0",'stroke-width="2"')+P("M72 262Q82 250 74 244Q68 252 66 258Z","#ff8fb0",'stroke-width="2"')+E(66,260,7,5,"#ff8fb0",'stroke-width="2.5"')+Dot(66,259,2.4,"#ffd23f")+'</g></g>';
  if(id==="carpet")return '<g transform="translate(0 -34)">'+E(122,296,70,7,"rgba(199,125,255,.22)",'stroke="none"')+'<g data-p="mwave" style="transform-origin:122px 278px">'+P("M24 268Q122 250 220 268L206 288Q122 272 38 288Z","#7b2cbf")+Ln("M44 272Q122 258 200 272","#f2c14e",3.5)+Ln("M52 280Q122 266 192 280","#ff8fd0",2.5)+Dot(122,271,4,"#ffd23f")+Ln("M24 268L16 282M30 273L24 287M214 273L220 287M220 268L228 282","#f2c14e",3)+Dot(15,284,2.6,"#f2c14e")+Dot(23,289,2.6,"#f2c14e")+Dot(221,289,2.6,"#f2c14e")+Dot(229,284,2.6,"#f2c14e")+'</g>'+'<g data-p="mspark" style="transform-origin:76px 252px">'+Dot(76,252,1.8,"#fff")+'</g><g data-p="mspark" style="transform-origin:176px 250px;animation-delay:-1s">'+Dot(176,250,1.8,"#fff")+'</g>'+'</g>';
  if(id==="hover")return '<g transform="translate(0 -32)">'+E(122,296,64,7,"rgba(94,240,255,.22)",'stroke="none"')+'<g data-p="mglow">'+E(72,284,22,6,"rgba(94,240,255,.5)",'stroke="none"')+E(176,284,22,6,"rgba(94,240,255,.5)",'stroke="none"')+'</g>'+P("M24 272Q122 254 220 272Q122 288 24 272Z","#2b3446")+Ln("M42 271Q122 259 204 271","#5ef0ff",4)+Ln("M60 276Q122 284 184 276","#8e99ad",3)+'</g>';
  if(id==="saucer")return '<g transform="translate(0 -30)">'+P("M64 284L180 284L204 318L40 318Z","rgba(94,240,255,.2)",'stroke="none"')+E(122,270,84,17,"#aeb8cc")+E(122,266,60,10,"#cfd6e4",'stroke="none"')+[[66,274,"#ff4d9a",0],[94,282,"#5ef0ff",.3],[122,285,"#ffd23f",.6],[150,282,"#5ef0ff",.9],[178,274,"#ff4d9a",1.2]].map(function(q){return '<g data-p="mlight" style="animation-delay:-'+q[3]+'s">'+Dot(q[0],q[1],4,q[2])+'</g>'}).join("")+'</g>';
  if(id==="car"||id==="buggy"||id==="pickup"){
    return '<g data-p="mrock" style="transform-origin:122px 250px">'+'<path d="M80 176L80 134Q80 128 88 128H96Q102 128 102 134V176Z" fill="'+(id==="buggy"?"#3a2a20":"#1d1d28")+'" stroke="'+OL+'" stroke-width="3"/>'
      +(id==="buggy"?"":Ln("M150 168L160 150","#8e99ad",4)+E(158,148,6,3.4,"#2a2a34",'transform="rotate(-50 158 148)"'))+'</g>';
  }
  if(id==="rocket"){
    return E(112,258,128,9,"rgba(0,0,0,.18)",'stroke="none"')+R(-6,250,236,12,4,"#4b5160")+R(14,262,10,8,2,"#2a2a34")+R(196,262,10,8,2,"#2a2a34")
      +R(-12,206,46,46,6,"#f2c230")+R(-6,214,34,14,3,"#fff3b0",'stroke-width="2"')+'<text x="11" y="225" font-size="11" font-weight="700" text-anchor="middle" fill="#7a5a00" font-family="system-ui,sans-serif">25¢</text>'+R(0,234,22,6,2,"#2a2a34",'stroke-width="2"')+Dot(11,246,3.4,"#d1202f")
      +E(124,196,44,20,"#1a1a24",'stroke-width="3"');
  }
  if(id==="dirtbike"){
    var whl=function(cx,r,k){var sp="";for(var i=0;i<6;i++){var an=i*30*Math.PI/180;sp+='<line x1="'+(cx-Math.cos(an)*(r-7)).toFixed(1)+'" y1="'+(238-Math.sin(an)*(r-7)).toFixed(1)+'" x2="'+(cx+Math.cos(an)*(r-7)).toFixed(1)+'" y2="'+(238+Math.sin(an)*(r-7)).toFixed(1)+'" stroke="#8e99ad" stroke-width="2"/>'}
      return '<g data-p="mwheel" style="transform-origin:'+cx+'px 238px">'+Dot(cx,238,r,"#2a2a30")+Dot(cx,238,r-8,"#cfd6e4")+sp+Dot(cx,238,4,"#6b7385")+'</g>'};
    return '<g data-p="mrock" style="transform-origin:122px 250px">'+whl(34,28)+whl(194,28)
      +P("M34 238L100 222L104 232L40 246Z","#4b5160",'stroke-width="2.5"')
      +P("M2 218Q32 198 72 204L70 214Q36 210 8 230Z","#ff6b1a",'stroke-width="2.5"')
      +P("M76 252L22 256L20 246L82 238Z","#cfd6e4",'stroke-width="2.5"')
      +R(82,212,62,34,9,"#4b5160",'stroke-width="3"')+Dot(108,230,9,"#8e99ad")+Dot(108,230,3,"#4b5160",'stroke="none"')
      +P("M50 198Q98 186 152 192L148 206Q98 206 54 210Z","#2a2a34",'stroke-width="2.5"')
      +P("M128 188Q160 176 182 192L174 208Q150 208 126 206Z","#ff6b1a",'stroke-width="2.5"')
      +P("M194 238L176 158L190 154L208 232Z","#aeb8cc",'stroke-width="2.5"')+Dot(184,158,7,"#2a2a34")
      +P("M170 206Q196 184 226 206L220 214Q196 202 176 216Z","#ff6b1a",'stroke-width="2.5"')
      +P("M188 168L216 172L212 192L190 188Z","#fff",'stroke-width="2.5"')+Dot(201,180,5,"#ff6b1a",'stroke-width="2"')
      +Ln("M184 154L180 144","#2a2a34",6)+'</g>';
  }
  if(id==="donkey"||id==="bull"||id==="brahmin"){
    var dn=id==="donkey",br=id==="brahmin",B=dn?"#9aa0ab":br?"#b9855f":"#6b3f26",D=dn?"#767c88":br?"#8a5d3d":"#4c2a18",L=dn?"#dde1e8":br?"#e2b99a":"#8c5a3a",MN=dn?"#5d6370":"#2a1810",
      lg=function(k,x,c){return '<g data-p="'+k+'">'+R(x,232,14,60,6,c)+R(x,272,14,14,0,dn?"#dde1e8":CRM,'stroke="none"')+Ln("M"+x+" 272H"+(x+14),OL,2.5)+R(x-1,286,16,12,3,"#2a1d17")+'</g>'},
      bh=function(){return E(240,172,28,19,D,'transform="rotate(30 240 172)"')+E(250,168,13,15,br?"#d9a98a":CRM,'transform="rotate(30 250 168)" stroke="none"')+E(258,184,13,10,"#e6b8a8",'transform="rotate(30 258 184)" stroke-width="2.5"')+P("M222 152Q206 134 214 124Q220 134 232 142Z","#f1e7cf")+P("M250 152Q262 130 276 128Q268 142 262 158Z","#f1e7cf")+Dot(236,164,3.2,OL)+Dot(237.2,162.8,1,"#fff")+Dot(262,186,1.8,OL)+(br?"":Ln("M262 192Q268 198 262 202",GOLD,2.5))};
    return '<g transform="translate(0 -12)">'+'<g data-p="mtail" style="transform-origin:48px 208px">'+(dn?P("M48 206Q24 218 24 252Q28 262 34 254Q36 234 52 224Z",D)+E(28,262,6,10,MN):P("M48 208Q20 214 16 244Q14 262 24 256Q26 240 48 232Z",D)+E(20,262,6,10,MN))+'</g>'+lg("h1",58,D)+lg("h4",178,D)
      +E(122,222,78,30,B)+E(118,238,54,11,L,'stroke="none"')+(dn?"":E(168,204,36,26,B)+E(92,216,14,10,br?"#d9a98a":CRM,'stroke="none"')+E(138,230,12,8,br?"#d9a98a":CRM,'stroke="none"'))
      +'<g data-p="mhead" style="transform-origin:196px 212px">'+(dn?P("M178 210Q190 166 214 142L242 154Q228 180 210 232Z",B):P("M176 210Q186 170 222 158L250 176Q228 206 212 232Z",B))
      +(dn?E(238,152,26,13,B,'transform="rotate(36 238 152)"')+E(252,162,10,8,L,'transform="rotate(36 252 162)" stroke-width="2.5"')+P("M214 138L204 96L222 100L228 128Z",B)+P("M222 134L222 100L238 108L234 134Z",D)+P("M210 128L206 104L218 106L222 124Z","#e8b4ae",'stroke="none"')+Dot(232,144,3.2,OL)+Dot(233.2,142.8,1,"#fff")+Dot(258,164,1.8,OL)+P("M214 134Q222 126 232 136Q222 142 214 134Z",MN,'stroke="none"')
       :(br?'<g transform="translate(34 50) scale(.84)" style="filter:brightness(.92)">'+bh()+'</g>':"")+bh())
      +'</g>'+lg("h2",76,B)+lg("h3",160,B)+R(90,186,64,20,8,dn?"#c0392b":br?"#6b7a5a":"#2f6fd6")+R(94,190,56,14,5,dn?"#f2c14e":br?"#8a6b3a":"#c0392b")+Ln("M98 196H146",dn?"#c0392b":br?"#4b5160":"#f2c14e",2.5)+'</g>';
  }
  if(id==="dragon"){
    var G="#2fb67a",GD="#1f8a5c",GL="#f2d27a",OR="#ff8a3d",WG="#e0723a",
      dl=function(k,x,c){return '<g data-p="'+k+'">'+R(x,232,14,56,6,c)+P("M"+(x-4)+" 292Q"+(x+7)+" 280 "+(x+18)+" 292V298H"+(x-4)+"Z","#2a1d17")+Ln("M"+(x+1)+" 288V298M"+(x+7)+" 286V298M"+(x+13)+" 288V298","#f1e7cf",2)+'</g>'},
      dw=function(dx,c,ph){return '<g data-p="mwing" style="transform-origin:'+(112+dx)+'px 196px;animation-delay:-'+ph+'s">'+P("M"+(104+dx)+" 196L"+(56+dx)+" 100L"+(84+dx)+" 118L"+(78+dx)+" 66L"+(108+dx)+" 102L"+(112+dx)+" 54L"+(132+dx)+" 106L"+(152+dx)+" 84L"+(144+dx)+" 196Z",c,'stroke-width="3"')+Ln("M"+(110+dx)+" 196L"+(56+dx)+" 100M"+(114+dx)+" 196L"+(78+dx)+" 66M"+(120+dx)+" 196L"+(112+dx)+" 54","#7a2f14",3)+'</g>'};
    var sp="",by=function(x){var d=(x-122)/78;return 222-30*Math.sqrt(Math.max(0,1-d*d))};for(var i=0;i<6;i++){var sx=48+i*22;sp+=P("M"+sx+" "+(by(sx)+3).toFixed(1)+"L"+(sx+8)+" "+(by(sx+8)-17).toFixed(1)+"L"+(sx+16)+" "+(by(sx+16)+3).toFixed(1)+"Z",OR,'stroke-width="2.5"')}
    return '<g transform="translate(122 190) scale(1.3) translate(-122 -190) translate(0 -12)">'+dw(34,"#8f4222",.45)
      +'<g data-p="mtail" style="transform-origin:50px 212px">'+P("M50 204Q6 212 6 252Q8 272 26 268Q16 246 54 236Z",G)+P("M6 250Q-10 262 2 282Q16 272 26 268Z",OR)+P("M20 226L14 214L30 220Z",OR,'stroke-width="2"')+'</g>'
      +dl("h1",58,GD)+dl("h4",178,GD)
      +E(122,222,78,30,G)+E(118,238,56,11,GL,'stroke="none"')+E(168,214,26,22,"rgba(0,0,0,.08)",'stroke="none"')+sp+dw(-46,WG,0)
      +'<g data-p="mhead" style="transform-origin:196px 212px">'+P("M176 212Q184 164 214 138L246 150Q230 182 210 232Z",G)+P("M196 188L186 168L204 172Z",OR,'stroke-width="2"')+P("M204 168L196 148L212 154Z",OR,'stroke-width="2"')
        +P("M226 132Q248 120 274 138Q284 148 274 158Q252 164 232 160Z",G)+P("M232 160Q256 168 274 158Q264 174 240 172Z",GD)
        +P("M258 160L261 167L264 160ZM246 162L249 169L252 162Z","#fff",'stroke-width="1.5"')
        +P("M224 134L204 106L216 104L234 128Z","#f1e7cf")+P("M234 130L222 100L234 104L244 126Z","#f1e7cf")
        +Dot(240,140,4.4,"#ffd23f")+Dot(241,140,1.9,OL)+Dot(276,142,1.8,OL)+Ln("M232 130Q242 126 250 132",OL,3)
        +'<g data-p="mspark" style="transform-origin:282px 136px">'+'<circle cx="284" cy="130" r="3" fill="rgba(120,120,130,.5)"/><circle cx="292" cy="122" r="2.2" fill="rgba(120,120,130,.4)"/>'+'</g></g>'
      +dl("h2",76,G)+dl("h3",160,G)
      +R(90,186,64,20,8,"#c0392b")+R(94,190,56,14,5,"#8a5a33")+Ln("M98 196H146","#f2c14e",2.5)+'</g>';
  }
  if(id==="horse"||id==="unicorn"){
    var uni=id==="unicorn",hb=uni?"#f6f2fb":HB,hd=uni?"#d5cbe6":HD,mane=uni?"#c77dff":MANE,HL=uni?"#e4dcf0":"#a8703f",CR="#f4efe6",leg=function(k,x,c){return '<g data-p="'+k+'">'+R(x,232,14,60,6,c)+R(x,270,14,16,0,CR,'stroke="none"')+Ln("M"+x+" 270H"+(x+14),OL,2.5)+R(x-1,286,16,12,3,mane)+'</g>'};
    return '<g transform="translate(0 -12)">'+'<g data-p="mtail" style="transform-origin:48px 206px">'+P("M48 204Q10 212 8 262Q14 276 22 262Q30 246 50 238Z",mane)+Ln("M20 224Q26 244 22 262","#5a3a22",3)+(uni?Ln("M30 236Q22 252 24 266","#7ad7ff",3):"")+'</g>'+leg("h1",58,hd)+leg("h4",178,hd)
      +E(122,222,78,30,hb)+E(118,236,56,12,HL,'stroke="none"')+E(86,214,22,14,"rgba(255,255,255,.12)",'stroke="none"')
      +'<g data-p="mhead" style="transform-origin:196px 210px">'+P("M178 208Q190 162 214 138L242 150Q228 178 210 230Z",hb)
      +E(238,148,27,14,hb,'transform="rotate(38 238 148)"')+E(254,158,10,8,HL,'transform="rotate(38 254 158)" stroke-width="2.5"')
      +'<g data-p="mear" style="transform-origin:218px 130px">'+P("M216 134L208 108L230 124Z",hd)+P("M217 128L212 114L224 124Z","#d9a5a0",'stroke="none"')+'</g>'
      +Dot(233,140,3.4,OL)+Dot(234.2,138.8,1.1,"#fff")+Dot(260,160,1.8,OL)+Ln("M244 134Q252 142 256 150",CR,4)
      +Ln("M222 138Q238 160 262 164","#7b2c1e",2.5)+(uni?P("M228 130L248 88L242 134Z","#ffe08a")+Ln("M233 120L243 112M236 111L245 103","#d9a62e",2.5)+Ln("M200 168Q208 156 214 142","#7ad7ff",3)+'<g data-p="mspark" style="transform-origin:250px 88px">'+Dot(252,84,2.4,"#fff")+Dot(262,96,1.8,"#fff")+Dot(242,80,1.6,"#fff")+'</g>':"")
      +P("M196 174Q206 150 214 136Q224 150 214 164Q206 176 202 190Z",mane)+Ln("M204 168Q212 152 214 140","#5a3a22",2.5)+'</g>'
      +leg("h2",76,hb)+leg("h3",160,hb)
      +R(90,186,64,20,8,uni?"#ff8fd0":"#2f6fd6")+R(94,190,56,14,5,uni?"#7b2cbf":"#c0392b")+Ln("M98 196H146","#f2c14e",2.5)+'</g>';
  }
  return "";
}
function mountFront(id){
  if(id==="cart"){var cw=function(cx){return '<g data-p="mwheel" style="transform-origin:'+cx+'px 258px">'+R(cx-3,246,6,8,2,"#6b7385",'stroke-width="2"')+Dot(cx,260,14,"#2a2a30")+Dot(cx,260,7,"#b8c0d0",'stroke-width="2"')+Dot(cx,260,2.4,"#6b7385",'stroke="none"')+'</g>'};
    var tx=function(y){return 6+(y-166)/(232-166)*30},bx=function(y){return 200-(y-166)/(232-166)*24},v="",h="";
    for(var i=0;i<=8;i++){var u=i/8,xt=6+u*194,xb=36+u*140;v+="M"+xt.toFixed(1)+" 168L"+xb.toFixed(1)+" 232"}
    [182,198,214].forEach(function(y){h+="M"+tx(y).toFixed(1)+" "+y+"H"+bx(y).toFixed(1)});
    return '<g data-p="mrock" style="transform-origin:122px 250px">'
     +Ln("M42 232L48 252M170 232L164 252","#aeb8cc",5)+Ln("M58 246H160","#8e99ad",3)
     +P("M6 166H200L176 232H36Z","none",'stroke="#8e99ad" stroke-width="3.2"')+Ln(v,"#b8c0d0",2)+Ln(h,"#b8c0d0",2.4)
     +P("M30 238H182L176 244H36Z","#aeb8cc",'stroke-width="2.6"')+Ln("M44 241H170","#6b7385",1.6)
     +R(4,161,198,9,4.5,"#dfe5f0",'stroke-width="3"')+Ln("M10 164H196","rgba(255,255,255,.7)",2)
     +Ln("M60 190L74 204M150 220L164 226","#b0612b",2.4)+cw(50)+cw(160)+'</g>'}
  if(id==="hoverbike")return '<g data-p="mrock" style="transform-origin:122px 250px">'
    +Ln("M176 156L196 206","#14131f",9)+Ln("M176 156L196 206","#4d3b94",5)+Ln("M180 168L193 200","#5ef0ff",1.8)+R(190,200,14,10,3,"#3a4162",'stroke-width="2.5"')
    +Ln("M168 152L190 142L204 138","#2a2a34",6)+Ln("M202 138L214 134","#5ef0ff",5)+Dot(166,153,5,"#14131f")+Ln("M180 148L206 144","#ff3df0",2.5)
    +R(182,126,22,12,4,"#14131f",'stroke-width="2.5"')+R(186,129,14,5,1,"#5ef0ff",'stroke="none"')+'</g>';
  if(id==="siege"){var sw=function(cx){return '<g data-p="mwheel" style="transform-origin:'+cx+'px 250px">'+Dot(cx,250,24,"#6b4a2a")+Dot(cx,250,17,"#8a5a33",'stroke-width="2"')+Ln("M"+(cx-17)+" 250H"+(cx+17)+"M"+cx+" 233V267M"+(cx-12)+" 238L"+(cx+12)+" 262M"+(cx+12)+" 238L"+(cx-12)+" 262","#3a2a1a",3)+Dot(cx,250,5,"#8e99ad")+'</g>'};
    return '<g data-p="mrock" style="transform-origin:122px 250px">'+P("M-10 240V172Q-10 164 0 164H232Q242 164 242 172V240Q242 248 232 248H0Q-10 248 -10 240Z","#8a5a33")+Ln("M-6 188H238M-6 214H238","#5b3a1e",3)+Ln("M40 168V244M118 168V244M196 168V244","#6b4524",2.5)+P("M92 176H126V202Q109 216 92 202Z",WHT,'stroke-width="2.5"')+R(106,178,6,34,0,RED,'stroke="none"')+R(96,188,26,6,0,RED,'stroke="none"')+'<g data-p="mram">'+R(150,174,104,24,11,"#7a5230")+R(172,174,7,24,0,"#8e99ad",'stroke="none"')+R(214,174,7,24,0,"#8e99ad",'stroke="none"')+P("M250 168Q286 186 250 204Z",SIL,'stroke-width="3"')+Ln("M258 176Q274 186 258 196",SIL2,2)+Ln("M160 174L152 164M236 174L244 164","#8e99ad",3)+'</g>'+sw(36)+sw(196)+'</g>';}
  if(id==="dirtbike")return '<g data-p="mrock" style="transform-origin:122px 250px">'+Ln("M166 150L186 140L200 136","#2a2a34",6)+Ln("M198 136L210 132","#cfd6e4",5)+Ln("M176 144L206 140","#8e99ad",2.5)+Dot(165,151,5,"#2a2a34")+'</g>';
  if(id==="car"||id==="buggy"||id==="pickup"){var bug=id==="buggy",pk=id==="pickup",c=bug?"#a3622b":pk?"#1f3a93":"#d1202f",c2=bug?"#7b4a1f":pk?"#16286b":"#a31828",
    ww=function(cx,r){return '<g data-p="mwheel" style="transform-origin:'+cx+'px 250px">'+Dot(cx,250,r,"#2a2a30")+Dot(cx,250,r-9,"#cfd6e4")+Ln("M"+(cx-9)+" 250H"+(cx+9)+"M"+cx+" 241V259","#8e99ad",2.5)+Dot(cx,250,4,"#6b7385")+'</g>'};
    return '<g data-p="mrock" style="transform-origin:122px 250px">'+P("M-14 240V172Q-14 160 -2 160H66L82 156H146L160 160H226Q246 164 246 180V240Q246 248 236 248H-4Q-14 248 -14 240Z",c)
      +P("M14 248Q14 222 40 222Q66 222 66 248Z","#1d1d28",'stroke-width="2.5"')+P("M170 248Q170 222 196 222Q222 222 222 248Z","#1d1d28",'stroke-width="2.5"')
      +Ln("M-8 182H238",c2,3)+(bug?"":Ln("M96 188V214M152 188V214",c2,2.5)+R(108,190,16,5,2,"#cfd6e4",'stroke-width="2"'))+R(-18,230,10,12,3,"#cfd6e4",'stroke-width="2"')+R(244,228,10,12,3,"#cfd6e4",'stroke-width="2"')
      +E(240,190,5,8,"#fff3b0",'stroke-width="2.5"')+R(-14,186,6,14,2,"#ff4d4d",'stroke-width="2"')
      +(bug?Dot(-24,206,17,"#2a2a30")+Dot(-24,206,8,"#8e99ad")+Ln("M40 196L56 202M150 204L166 210M196 192L210 200","#6b3a14",3)+Dot(70,214,2.6,"#cfd6e4")+Dot(176,194,2.6,"#cfd6e4")+Ln("M20 236H-8M20 242H-10","#8e99ad",5)+Dot(100,196,2,"#cfd6e4")+Dot(140,196,2,"#cfd6e4"):"")
      +(pk?Ln("M-8 200H238","#fff",7)+Ln("M-8 208H238","#c8202f",4)+STAR(60,176,9,"#fff",'stroke="none"')+STAR(190,176,9,"#fff",'stroke="none"'):"")+ww(40,22)+ww(196,22)+'</g>';
  }
  if(id==="rocket"){
    return '<g data-p="mrock" style="transform-origin:122px 250px">'+P("M44 200Q44 160 78 154H176Q214 164 240 208Q214 238 178 246H74Q44 244 44 218Z","#d1202f")
      +P("M198 166Q226 184 240 208Q224 228 196 238Z","#cfd6e4",'stroke-width="2.5"')+Ln("M46 212Q140 218 238 210","#fff",7)
      +P("M48 178L30 128L82 172Z","#2f6fd6")+P("M48 240L32 262L84 246Z","#2f6fd6")+Dot(108,222,8,"#79c7ff")+Dot(140,222,8,"#79c7ff")+Dot(172,214,6,"#79c7ff")+Dot(68,214,2,"#cfd6e4")+Dot(80,226,2,"#cfd6e4")
      +Ln("M78 160H176","#ffd23f",3)+'</g>';
  }
  return "";
}
var VBM={airscrew:"-40 -124 320 400",cart:"-40 -34 320 306",hoverbike:"-40 -34 320 306",siege:"-40 -34 340 306",lantern:"-40 -34 320 390",cannon:"-40 -34 320 330",car:"-40 -34 320 306",buggy:"-40 -34 320 306",rocket:"-40 -34 320 306",dirtbike:"-40 -34 320 306",brahmin:"-40 -34 320 330",firework:"-40 -34 320 306",pickup:"-40 -34 320 306",custom:"-40 -34 320 330",none:"-40 -34 320 284",board:"-40 -34 320 306",pad:"-40 -34 320 306",horse:"-40 -34 320 330",hover:"-40 -34 320 306",saucer:"-40 -34 320 306",donkey:"-40 -34 320 330",bull:"-40 -34 320 330",unicorn:"-40 -34 320 330",dragon:"-64 -44 414 376",carpet:"-40 -34 320 306"};


/* ---------- faces: each returns [eyes+brows, mouth] ---------- */
function eyeDots(a,b,hl){return E(130,66,a[0],a[1],OL,'stroke="none"')+E(151,66,b[0],b[1],OL,'stroke="none"')+'<circle cx="'+(130+a[0]*.35)+'" cy="'+(66-a[1]*.4)+'" r="'+hl+'" fill="#fff"/><circle cx="'+(151+b[0]*.35)+'" cy="'+(66-b[1]*.4)+'" r="'+(hl*.78)+'" fill="#fff"/>'}
function lidded(w){return E(130,67,5,4.4,OL,'stroke="none"')+E(151,67,4,3.8,OL,'stroke="none"')+Ln("M123 63H137",OL,w)+Ln("M146 63.5H156",OL,w-.4)}
var FACES={
 m:[
  {name:"Friendly",d:function(){return [eyeDots([5.4,7.4],[4.2,6.4],2.1)+Ln("M122 56Q130 50 139 54",OL,4)+Ln("M146 54Q152 50 159 54",OL,3.6),Ln("M133 84Q142 94 152 84",OL,3.4)]}},
  {name:"Cheerful",d:function(){return [eyeDots([4.8,5.4],[3.8,4.8],2)+Ln("M122 54Q130 48 139 52",OL,3.4)+Ln("M146 52Q152 48 159 52",OL,3),P("M133 81Q143 80 153 81Q151 94 143 94Q135 94 133 81Z","#7a1f2b",'stroke-width="3"')+P("M135.5 82.2Q143 81.6 150.5 82.2Q149.5 86.5 143 86.5Q136.5 86.5 135.5 82.2Z","#fff",'stroke="none"')]}},
  {name:"Cool",d:function(){return [lidded(3.6)+Ln("M121 56L139 55",OL,4.4)+Ln("M146 55L159 56",OL,3.8),Ln("M135 86Q144 89 153 82",OL,3.2)]}},
  {name:"Rugged",d:function(){var st="";[[116,96],[124,101],[134,103],[144,102],[152,98],[158,92],[120,90],[140,96],[150,92]].forEach(function(q){st+='<circle cx="'+q[0]+'" cy="'+q[1]+'" r="1.3" fill="#2a1d17" opacity=".45"/>'});return [eyeDots([4.6,5.8],[3.7,5.2],1.9)+Ln("M121 55L139 52.5",OL,5.4)+Ln("M146 52.5L160 55",OL,4.8)+st,Ln("M135 85Q144 90 153 85",OL,3.2)]}}],
 f:[
  {name:"Sweet",d:function(){return [eyeDots([4.6,6],[3.6,5.2],2)+Ln("M124 61Q130 57 136 59",OL,2.8)+Ln("M124 61L120.5 59",OL,2.4)+Ln("M147 59Q151 57 155 59",OL,2.4)+Ln("M155 59L158 57",OL,2)+Ln("M123 53Q130 48 138 51",OL,2.2)+Ln("M146 51Q152 48 158 51",OL,2),P("M137 84Q141 81 144.5 83Q148 81 152 84Q144.5 91 137 84Z","#e0507a",'stroke-width="2.2"')]}},
  {name:"Bright",d:function(){var fr="";[[122,78],[127,81],[133,78],[150,79],[155,77]].forEach(function(q){fr+='<circle cx="'+q[0]+'" cy="'+q[1]+'" r="1.1" fill="#b4684a" opacity=".6"/>'});return [eyeDots([5.4,5.6],[4.2,4.6],2.1)+Ln("M123 54Q130 49 138 52",OL,2.2)+Ln("M146 52Q152 49 158 52",OL,2)+fr,Ln("M135 85Q144 93 153 85",OL,2.8)]}},
  {name:"Cool",d:function(){return [lidded(3)+Ln("M122 56L139 54",OL,2.2)+Ln("M146 54L159 56",OL,2),P("M137 85Q143 83 151 82Q148 90 142 89Q138 88 137 85Z","#e0507a",'stroke-width="2.2"')]}},
  {name:"Winged",d:function(){return [eyeDots([4.6,5.2],[3.6,4.6],1.9)+Ln("M123 62Q130 57 138 60",OL,3.4)+Ln("M123 62L116 57.5",OL,3)+Ln("M146 60Q151 57 156 59",OL,3)+Ln("M156 59L161 55",OL,2.6)+Ln("M122 51Q130 45 139 49",OL,2.2)+Ln("M146 49Q152 45 159 49",OL,2),P("M137 85Q141 80 144.5 83Q148 80 152 85Q144.5 90 137 85Z","#d1202f",'stroke-width="2.2"')]}}]
};

/* more expressions: Mad, Sad, Tired, Asleep (both bodies) */
function zz(){return '<text class="zfl" x="162" y="50" font-size="16" font-weight="800" fill="#8fb4ff" stroke="#1d2a4a" stroke-width=".8" font-family="system-ui,sans-serif">z</text><text class="zfl z2" x="174" y="40" font-size="12" font-weight="800" fill="#8fb4ff" stroke="#1d2a4a" stroke-width=".7" font-family="system-ui,sans-serif">z</text><text class="zfl z3" x="168" y="44" font-size="9" font-weight="800" fill="#8fb4ff" stroke="#1d2a4a" stroke-width=".6" font-family="system-ui,sans-serif">z</text>'}
function moreFaces(f){var w=f?.8:1,lp=f?"#e0507a":null;
  function mouthO(){return P("M136 84Q143 80 150 84Q148 91 143 91Q138 91 136 84Z",lp||"#7a1f2b",'stroke-width="2.4"')}
  return [
  {name:"Mad",d:function(){return [eyeDots([4.2,4.4],[3.5,3.8],1.3)+Ln("M120 50L140 59",OL,5.2*w+.4)+Ln("M146 59L162 50",OL,4.8*w+.4)+Ln("M123 63H137",OL,2.2)+Ln("M146 63H157",OL,2),f?P("M135 90Q143 80 153 90Q143 86 135 90Z",lp,'stroke-width="2.4"'):Ln("M133 91Q143 80 154 91",OL,3.8)]}},
  {name:"Sad",d:function(){return [eyeDots([4.6,6.2],[3.8,5.4],2)+Ln("M121 60L139 51",OL,3.8*w+.3)+Ln("M146 51L161 60",OL,3.4*w+.3)+P("M127 75Q124 81 127 83Q130 81 127 75Z","#7fc8ff",'stroke-width="1.6"'),Ln("M135 91Q143 82 152 91",OL,3.2)]}},
  {name:"Tired",d:function(){var bag='<path d="M123 74Q130 78 138 74M145 74Q151 78 158 74" fill="none" stroke="#7a5a8a" stroke-width="2" stroke-linecap="round" opacity=".55"/>';return [lidded(3.6)+Ln("M122 59Q130 60 139 58",OL,3.2*w+.4)+Ln("M146 58Q152 60 159 59",OL,3*w+.4)+bag,f?P("M137 86Q143 84 150 86Q146 91 143 91Q139 91 137 86Z",lp,'stroke-width="2.2"'):Ln("M135 88Q140 85 144 88Q148 91 153 87",OL,3.2)]}},
  {name:"Asleep",d:function(){return [Ln("M121 66Q130 74 139 66",OL,3.6)+Ln("M145 66Q152 74 160 66",OL,3.4)+(f?Ln("M121 66L117 69M124 70L121 74M158 70L161 73",OL,1.8):"")+Ln("M122 55Q130 51 139 54",OL,2.6*w+.4)+Ln("M146 54Q152 51 159 55",OL,2.4*w+.4)+zz(),mouthO()]}}]}
function heartEye(cx,cy,sc){return '<path transform="translate('+cx+' '+cy+') scale('+sc+')" d="M0 -3C-6 -9 -12 -2 0 8C12 -2 6 -9 0 -3Z" fill="#e0245e" stroke="#8a1236" stroke-width="1.2" stroke-linejoin="round"/>'}
function moreFaces2(f){var w=f?.8:1,lp=f?"#e0507a":"#7a1f2b";
  function smile(){return Ln("M133 84Q143 94 153 84",OL,3.2)}
  return [
  {name:"Surprised",d:function(){return [eyeDots([6.2,8.4],[5.2,7.4],2.4)+Ln("M122 49Q130 42 139 47",OL,3.4*w+.4)+Ln("M146 47Q152 42 159 49",OL,3.2*w+.4),P("M137 81Q143 78 149 81Q150 93 143 93Q136 93 137 81Z",lp,'stroke-width="2.4"')]}},
  {name:"Wink",d:function(){return [E(130,66,4.8,6.2,OL,'stroke="none"')+'<circle cx="131.6" cy="63.5" r="2" fill="#fff"/>'+Ln("M145 67Q151 60 158 67",OL,3.6)+Ln("M122 55Q130 50 139 54",OL,3.6*w+.4)+Ln("M146 53Q152 49 159 53",OL,3.2*w+.4),smile()]}},
  {name:"Smirk",d:function(){return [lidded(3.2)+Ln("M121 57L139 55",OL,3.8*w+.4)+Ln("M146 49Q152 45 160 50",OL,3.4*w+.4),Ln("M135 88Q145 90 154 80",OL,3.4)]}},
  {name:"Laughing",d:function(){return [Ln("M121 67Q130 57 139 67",OL,3.8)+Ln("M145 67Q152 57 160 67",OL,3.6)+Ln("M122 52Q130 46 139 50",OL,3.2*w+.4)+Ln("M146 50Q152 46 159 52",OL,3*w+.4),P("M130 79Q143 77 156 79Q154 97 143 97Q132 97 130 79Z",f?"#8a1f3b":"#7a1f2b",'stroke-width="3"')+P("M133 80Q143 79 153 80Q151 85 143 85Q135 85 133 80Z","#fff",'stroke="none"')+E(143,93,6,3.4,"#e0507a",'stroke="none"')]}},
  {name:"Silly",d:function(){return [eyeDots([4.8,6],[3.8,5.2],2)+Ln("M122 54Q130 48 139 52",OL,3.4*w+.4)+Ln("M146 51Q152 47 159 51",OL,3*w+.4),Ln("M133 83Q143 91 153 83",OL,3.2)+P("M139 86V95Q143 101 149 95V86Z","#e0507a",'stroke-width="2.4"')+Ln("M144 88V94","#a02a52",1.6)]}},
  {name:"Worried",d:function(){return [eyeDots([4.4,5.8],[3.6,5],1.8)+Ln("M121 57L139 51",OL,3*w+.4)+Ln("M146 51L160 57",OL,2.8*w+.4)+P("M164 54Q161 60 164 62Q167 60 164 54Z","#7fc8ff",'stroke-width="1.4"'),Ln("M134 90Q138 85 142 89Q147 93 153 88",OL,3.2)]}},
  {name:"Love",d:function(){return [heartEye(130,66,1.05)+heartEye(151,66,.9)+Ln("M123 53Q130 48 138 51",OL,3*w+.4)+Ln("M146 51Q152 48 158 52",OL,2.8*w+.4),smile()]}},
  {name:"Dizzy",d:function(){return [Ln("M125 61L135 71M135 61L125 71",OL,3.4)+Ln("M146 61L156 71M156 61L146 71",OL,3.2)+Ln("M122 54Q130 50 139 53",OL,3*w+.4)+Ln("M146 53Q152 50 159 54",OL,2.8*w+.4),Ln("M134 88Q138 84 142 88Q147 92 153 87",OL,3.2)]}}]}
FACES.m=FACES.m.concat(moreFaces(false),moreFaces2(false));FACES.f=FACES.f.concat(moreFaces(true),moreFaces2(true));
/* ---------- build the character ---------- */
var FTN="translate(112 222) rotate(14) scale(.86 1) translate(-112 -222)",FTF="translate(130 222) rotate(10) scale(.9 1) translate(-130 -222)";
var HEADF="M82 62Q82 30 124 30Q166 30 166 62Q167 88 146 103Q136 109 124 109Q112 109 102 103Q81 88 82 62Z",HEADM="M84 62Q84 30 124 30Q166 30 166 62V74Q166 106 134 106H114Q84 106 84 74Z";
function charSVG(eq,o){
  var k={hair:o.hair,skin:o.skin,fem:!!o.fem},sk=o.skin;
  var zfi=eq.face?(ITEMS.face||[]).filter(function(x){return x.id===eq.face})[0]:null;if(zfi&&zfi.skin){sk=zfi.skin;k.skin=sk}
  function g(p){var s="";for(var i=0;i<ORDER.length;i++){var sl=ORDER[i],id=eq[sl];if(!id)continue;var it=(ITEMS[sl]||SPECIAL[sl]||[]).filter(function(x){return x.id===id})[0];if(!it)continue;
    if(sl==="watch"){var wa=o.wa||"r";if(p==="armN"){if(wa!=="l")s+=it.d("armN",k)}else if(p==="armF"){if(wa!=="r")s+='<g transform="translate('+(SX.armF-SX.armN)+' 0)">'+it.d("armN",k)+'</g>'}continue}
    s+=it.d(p,k)}return s}
  var FAR=' style="filter:brightness(.8)"';
  var armF='<g data-p="armF"'+FAR+'>'+R(134,112,18,40,8,sk)+E(143,156,9,9,sk)+g("armF")+'</g>';
  var legF='<g data-p="legF"'+FAR+'>'+R(119,172,22,50,9,sk)+g("legF")+'<g data-p="footF" transform="'+FTF+'">'+E(136,226,17,10,sk)+g("footF")+'</g></g>';
  var legN='<g data-p="legN">'+R(101,172,22,50,9,sk)+g("legN")+'<g data-p="footN" transform="'+FTN+'">'+E(118,226,17,10,sk)+g("footN")+'</g></g>';
  var waist=P(waistD(k.fem),sk)+g("waist");
  var chest=P(chestD(k.fem),sk)+bustLines(k.fem)+g("chest")+(o.tw?TWB(121,133,1.1):"")+(o.nt?nameTag(o.nt):"");
  var armN='<g data-p="armN">'+R(100,112,18,40,8,sk)+E(109,156,9,9,sk)+g("armN")+'</g>';
  var f=k.fem,pink='stroke="none" opacity=".35"';
  var fc=FACES[f?"f":"m"][o.face||0].d(),eyes=fc[0];
  var nose=f?Ln("M145 73Q149 77 146 79",OL,2.4):Ln("M144 71Q150 77 145 80",OL,3);
  var mouth=fc[1];
  var shape=P(f?HEADF:HEADM,sk)+g("faceskin");
  var head='<g data-p="head">'+E(166,77,4,6,sk)+E(85,78,6.5,8,sk)+shape+E(127,80,8,5,"#ff7a8a",pink)+E(153,80,6,4.5,"#ff7a8a",pink)+eyes+nose+mouth+g("head")+'</g>';
  var tr=o.facing<0?' transform="translate(244 0) scale(-1 1)"':"";
  var cuo=o.co?'<image href="'+o.co+'" x="-40" y="-34" width="320" height="284" preserveAspectRatio="none"/>':"",cmo=o.cm?'<image href="'+o.cm+'" x="-40" y="-34" width="320" height="330" preserveAspectRatio="none"/>':"";
  var late=!o.co,rideH=!!QUAD[o.mount]&&!o.cm,sitIn=!!RIDE[o.mount]&&!o.cm;if(sitIn){legN="";legF="";waist=""}
  if(rideH)legN=legN.replace('<g data-p="legN">','<g data-p="legN" transform="rotate(-26 112 174)">').replace('<g data-p="footN" transform="'+FTN+'">','<g data-p="footN" transform="rotate(26 112 222) '+FTN+'">');
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+(o.vb||(o.cm?VBM.custom:VBM[o.mount||"none"]))+'"><g data-p="flip"'+tr+'><g data-p="all">'+(rideH?legF:"")+'<g data-p="mountB">'+(o.cm?cmo:mountBack(o.mount))+'</g><g data-p="body"><g data-p="back">'+g("back")+'</g><g data-p="headB">'+g("headBack")+'</g>'+armF+(rideH?"":legF)+legN+waist+chest+(late?"":armN)+cuo+head+(late?armN:"")+'</g><g data-p="mountF">'+(o.cm?"":mountFront(o.mount))+'</g></g></g></svg>';
}


/* ---------- pets: side view facing right, each part is its own group so it can animate ---------- */
var PETC=["#c58a4f","#f4f1ea","#3d3d48","#f0b64a","#e8884a","#9aa7b8","#5fbf5a","#9d6bdc","#d1453b","#f0a3c4","#ffe033"];
var PETS=[{id:"dog",name:"Dog",c:0},{id:"cat",name:"Cat",c:4},{id:"bunny",name:"Bunny",c:1},{id:"duck",name:"Duck",c:3},{id:"frog",name:"Frog",c:6},{id:"fox",name:"Fox",c:4},{id:"owl",name:"Owl",c:0},{id:"penguin",name:"Penguin",c:2},{id:"turtle",name:"Turtle",c:6},{id:"hamster",name:"Hamster",c:3},{id:"dragon",name:"Baby dragon",c:7},{id:"alien",name:"Alien",c:6},{id:"robot",name:"Robot",c:5},{id:"husky",name:"Husky",c:5},{id:"corgi",name:"Corgi",c:0},{id:"dalmatian",name:"Dalmatian",c:1},{id:"siamese",name:"Siamese cat",c:3},{id:"tuxedo",name:"Tuxedo cat",c:2},{id:"lop",name:"Lop bunny",c:1},{id:"jack",name:"Jack-o'-lantern",c:10},{id:"gift",name:"Christmas gift",c:8}];
PETS.push({id:"falcon",name:"Falcon",c:0},{id:"koi",name:"Koi",c:4},{id:"monkey",name:"Monkey",c:0},{id:"dronepet",name:"Hover drone",c:0,pack:"cpp"},{id:"jelly",name:"Jelly drone",c:0,pack:"cpp"},{id:"ramen",name:"Ramen bot",c:0},{id:"wisp",name:"Grave wisp",c:0,pack:"zip"});
PETS.forEach(function(x){x.name=tcase(x.name)});
document.addEventListener("animationiteration",function(e){if(e.animationName==="pGLid"&&e.target&&e.target.closest){var sv=e.target.closest("svg");if(sv)sv.setAttribute("data-toy",Math.floor(Math.random()*7))}},true);
function gp(p,ox,oy,inner,sty){return '<g data-p="'+p+'" style="transform-origin:'+ox+'px '+oy+'px;'+(sty||"")+'">'+inner+'</g>'}
PETS.push({id:"loco",name:"Mini locomotive",c:0,pack:"spp"});
function hexA(h,a){var n=parseInt(String(h).slice(1),16);return "rgba("+(n>>16)+","+((n>>8)&255)+","+(n&255)+","+a+")"}
var NEO=["#5ef0ff","#ff3df0","#ffe14d","#ff7a3a","#6fff9a","#2fe0d0","#ff3b3b","#ffb03b","#b36bff","#ffffff","#4f7bff","#b6e63a","#ff4f9a","#a8efe0","#7ad0ff","#8a4fe0","#ffd23f","#ff7a7a","#ffb88a","#d9b8ff"];
var NEOP=NEO.map(function(c,i){return [c,NEO[(i+1)%NEO.length]]});
var BASES=["#2b3046","#46283a","#284638","#46402a","#e6e8f0","#3a2a5a","#5a2a2a","#2a4a6a","#c9a24a","#1a1a22","#4a4a55","#6b7385","#9aa7b8","#c9ced8","#8f2a2a","#c4402f","#e07a2a","#3a6a3a","#2fa84f","#2f4f8c","#4f7bff","#5a3a7a","#8a4fe0","#d1558a","#ffd23f","#8c5a2a"];
var PALS={
wisp:{l1:"Ghost color",l2:"Light color",a:[["#e4ffe8","#9fe8b4"],["#f4f1ea","#cfc8b8"],["#d6ecff","#9fc4ee"],["#ffdff0","#f0a8cc"],["#e9ddff","#b9a0ee"],["#fff3c4","#e8cf7a"],["#ffdcc4","#eeaa8a"],["#d9dbe4","#9aa0b4"],["#b8c8ff","#8098ee"],["#a8efe0","#5ccbb8"],["#ffbcbc","#ee8a8a"],["#4a5568","#2e3846"]].concat(["#c8f0a8","#ffe8a0","#ffc8e8","#a8d8ff","#d0b8ff","#ff9aa8","#9affd8","#ffffff","#7a8aa8","#2a2a38","#8a3a5a","#3a5a8a"].map(function(c){return [c,mix(c,"#000000",.22)]})),b:["#6fff9a"].concat(NEO.filter(function(c){return c!=="#6fff9a"}))},
dronepet:{l1:"Body color",l2:"Light color",a:[["#2b3046","#4a5278"],["#46283a","#78405e"],["#284638","#40785a"],["#46402a","#78703f"],["#e6e8f0","#aab2c8"],["#3a2a5a","#5f4a94"],["#5a2a2a","#94403f"],["#2a4a6a","#3f78a8"],["#c9a24a","#8f6a2a"],["#1a1a22","#3a3a48"]].concat(BASES.slice(10).map(function(c){return [c,mix(c,"#ffffff",.25)]})),b:NEOP},
jelly:{l1:"Dome color",l2:"Glow color",a:BASES.slice(),b:NEOP},
ramen:{l1:"Bowl color",l2:"Noodle color",a:[["#f4efe6","#d1202f"],["#f4efe6","#2f6fd6"],["#f4efe6","#2fa84f"],["#2b3046","#ffd23f"],["#ffd6ec","#ff4f9a"],["#d9f0ff","#4f7bff"],["#fff0b8","#e08a1f"],["#3a2a2a","#d1202f"],["#e9ddff","#8a4fe0"],["#1a1a22","#5ef0ff"],["#fff0e0","#e0402f"],["#f4efe6","#8a4fe0"],["#f4efe6","#ff9a3a"],["#f4efe6","#1a1a22"],["#c9ced8","#4f7bff"],["#ffe9a8","#c9402f"],["#b8f0d0","#2fa84f"],["#2f4f8c","#ffffff"],["#8f2a2a","#ffd23f"],["#ffbcd8","#8a4fe0"]],b:["#ffd23f","#ff9f3a","#fff0b8","#9be08a","#ff6b8a","#c9a46a","#f4efe6","#b36bff","#5ef0ff","#ff4040","#6fff9a","#4f7bff","#e8a84a","#ffffff","#ff3df0","#b6e63a","#7a4a2a","#2a2a2a"]},
loco:{l1:"Boiler color",l2:"Cab color",a:["#2f5f66","#8f2a2a","#2f4f8c","#3a6a3a","#5a3a7a","#3a3a44","#8c5a2a","#d9d9e4","#c9a02a","#2a2a2a"].concat(["#c4402f","#e07a2a","#2fa84f","#4f7bff","#8a4fe0","#d1558a","#6b7385","#9aa7b8","#46283a","#284638"]),b:["#b3362a","#2f5f66","#3a6a3a","#2f4f8c","#c9a02a","#5a3a7a","#e8e8f0","#3a3a44","#e07a2a","#d1558a","#8f2a2a","#2fa84f","#4f7bff","#8a4fe0","#ffd23f","#6b7385","#1a1a22","#46283a","#c9ced8","#8c5a2a"]}};
function petSVG(kind,ci,cls,cd){
  var PL=PALS[kind],P1=PL?(PL.a[ci]||PL.a[0]):null,P2=PL?(PL.b[cd]||PL.b[0]):null;
  var c=PETC[ci]||PETC[0],l=mix(c,"#ffffff",.45),d=mix(c,"#000000",.22),FAR="filter:brightness(.85)",OR="#f08a1f",OL2="#f5a12a",s="";
  var BRB={husky:"dog",corgi:"dog",dalmatian:"dog",siamese:"cat",tuxedo:"cat",lop:"bunny"},vk=kind;kind=BRB[vk]||kind;
  if(vk==="husky"){c="#8d96a6";d="#596170";l="#f6f8fb"}else if(vk==="corgi"){c="#e39a4a";d="#b9702a";l="#fff4e6"}else if(vk==="dalmatian"){c="#fafafa";d="#d3d3dc";l="#ffffff"}else if(vk==="siamese"){c="#efe3cf";d="#4a3a30";l="#fbf5ea"}else if(vk==="tuxedo"){c="#2b2b34";d="#15151b";l="#ffffff"}else if(vk==="lop"){c="#cfae8a";d="#9a7a56";l="#f1e4d0"}
  var hus=vk==="husky",cor=vk==="corgi",dal=vk==="dalmatian",sia=vk==="siamese",tux=vk==="tuxedo",lop=vk==="lop",SP="#26262e",Wc=function(x){return cor?'<g transform="translate(0 9)">'+x+'</g>':x};
  function eye(cx,cy,rx,ry){return gp("eye",cx,cy,'<ellipse cx="'+cx+'" cy="'+cy+'" rx="'+rx+'" ry="'+ry+'" fill="#1a1210"/><circle cx="'+(cx+1)+'" cy="'+(cy-1.2)+'" r="1" fill="#fff"/>')}
  if(kind==="dog"){
    s=gp("tail",28,46,P(hus?"M30 50Q2 50 4 22Q8 6 24 12Q16 26 34 38Z":cor?"M30 52Q14 52 16 42Q24 42 32 46Z":"M30 50Q6 46 8 24Q18 34 32 38Z",c))
     +gp("bf",34,60,R(28,cor?72:58,12,cor?12:26,5,d),FAR)+gp("lf",76,60,R(70,cor?72:58,12,cor?12:26,5,d),FAR)
     +gp("bod",58,52,Wc(E(58,52,34,20,c)+E(60,61,22,8,l,'stroke="none"')+(dal?Dot(44,46,3.6,SP,'stroke="none"')+Dot(60,42,3,SP,'stroke="none"')+Dot(74,52,3.6,SP,'stroke="none"')+Dot(52,58,2.8,SP,'stroke="none"')+Dot(68,60,2.4,SP,'stroke="none"'):"")))
     +gp("bn",46,62,R(40,cor?72:60,12,cor?12:24,5,c)+E(46,84,8,3.5,l,'stroke="none"'))+gp("ln",90,62,R(84,cor?72:60,12,cor?12:24,5,c)+E(90,84,8,3.5,l,'stroke="none"'))
     +gp("neck",76,50,Wc(R(70,48,14,6,2,"#d1202f",'stroke-width="2"')+Dot(77,56,2.6,GOLD)))+gp("head",86,46,Wc(E(94,36,18,16,c)+(hus?P("M98 20Q110 30 121 41Q108 53 93 47Q97 36 98 20Z","#fff",'stroke="none"'):cor?P("M97 22Q107 32 119 42Q107 51 94 46Z","#fff",'stroke="none"'):dal?Dot(90,28,2.6,SP,'stroke="none"')+Dot(96,42,2,SP,'stroke="none"'):"")+E(108,42,10,7.5,l)+P("M107 47Q110 54 114 47Z","#e0788a",'stroke-width="1.8"')+Dot(117,40,3.4,"#1a1210")+gp("ear",84,28,hus?P("M86 28L80 4L98 20Z",c)+P("M100 22L113 6L111 29Z",c):cor?P("M86 26L76 0L100 18Z",c)+P("M99 20L114 2L112 28Z",c):P("M84 26Q68 22 70 46Q83 48 90 33Z",dal?SP:d))+(hus?gp("eye",101,32,E(101,32,3.2,3.7,"#5ec8ff")+Dot(101,32,1.4,"#14141c")):eye(101,32,2.8,3.4))+Ln("M104 47Q110 50 115 46","#1a1210",2)))
  }else if(kind==="cat"){
    s=gp("tail",26,54,P("M28 58Q4 60 4 32Q6 20 14 26Q12 42 30 48Z",sia?d:c)+Ln("M8 36Q14 38 16 34",d,2.5))
     +gp("bf",34,60,R(29,58,10,26,5,d),FAR)+gp("lf",77,60,R(72,58,10,26,5,d),FAR)
     +gp("bod",58,54,E(58,54,32,17,c)+E(60,61,20,7,l,'stroke="none"')+Ln("M46 40Q48 46 46 52",d,3)+Ln("M58 38Q60 44 58 50",d,3))
     +gp("bn",46,62,R(41,60,10,24,5,sia?d:c)+E(46,84,7.5,3.5,sia?d:l,'stroke="none"'))+gp("ln",88,62,R(83,60,10,24,5,sia?d:c)+E(88,84,7.5,3.5,sia?d:l,'stroke="none"'))
     +gp("col",80,46,R(74,46,12,5,2,"#3b82f6",'stroke-width="2"')+Dot(80,54,2.6,GOLD))+gp("head",88,46,P("M78 30L76 10L90 22Z",sia?d:c)+P("M95 22L104 8L106 28Z",sia?d:c)+P("M79 26L78 15L86 22Z","#f4a6b8",'stroke="none"')+E(92,38,16,14,c)+(sia?E(101,41,12,10,d,'stroke="none" opacity=".5"'):tux?P("M92 26Q96 36 100 44Q92 46 88 40Z","#fff",'stroke="none"'):"")+E(104,43,7.5,5.5,sia?d:l)+P("M105 39L110 39L107.5 42.5Z","#e0788a",'stroke-width="2"')+gp("eye",98,35,E(98,35,3.1,3.8,sia?"#5ec8ff":tux?"#ffd23f":"#7bd88f")+E(98,35,1.2,3.4,"#14141c",'stroke="none"'))+Ln("M100 44L123 38","#3b3b48",1.7)+Ln("M100 46L125 46","#3b3b48",1.7)+Ln("M100 48L122 55","#3b3b48",1.7)+Ln("M104 46Q107 49 110 46","#1a1210",1.8))
  }else if(kind==="bunny"){
    s=Dot(24,56,7.5,"#fff")
     +gp("bf",58,70,E(60,81,13,4.5,d),FAR)+gp("lf",74,66,R(70,64,9,20,4,d),FAR)
     +gp("bod",56,58,E(56,56,30,22,c)+E(58,65,20,9,l,'stroke="none"'))
     +gp("bn",44,66,E(44,66,15,14,c)+E(46,81,15,4.5,l))+gp("ln",88,66,R(84,64,10,20,5,c)+E(89,84,7,3.2,l,'stroke="none"'))
     +gp("head",86,52,(lop?gp("ear2",98,34,P("M98 34Q116 32 116 54Q114 66 106 60Q104 46 96 40Z",d)):gp("ear2",98,34,P("M96 34Q98 2 108 4Q112 12 104 36Z",d))+gp("ear",88,36,P("M84 36Q78 4 88 4Q95 8 93 36Z",c)+P("M86 31Q83 11 88 11Q91 15 90 31Z","#f4a6b8",'stroke="none"')))+E(92,46,15,13,c)+E(103,49,8,6,l)+Dot(108,46,2.6,"#e0788a")+eye(96,42,2.6,3.2)+E(92,50,3.5,2.4,"#ff9db0",'stroke="none" opacity=".6"')+Ln("M104 52Q107 54 110 52","#1a1210",1.8)+(lop?gp("ear",88,36,P("M86 34Q68 32 68 56Q72 70 84 62Q86 48 92 40Z",c)):""))
  }else if(kind==="duck"){
    s=gp("tail",30,52,P("M28 56L8 44L26 46Z",c))
     +gp("wing",52,50,P("M46 50Q70 36 90 50Q76 68 52 62Z",d),FAR+";animation-delay:-.12s")
     +gp("ln",70,70,R(68,64,5,16,2,OR)+P("M64 83Q76 78 80 83Z",OL2),FAR)
     +gp("bod",56,58,P("M22 54Q20 78 54 78Q84 78 86 56Q86 40 54 40Q26 40 22 54Z",c)+gp("wing",44,54,P("M36 54Q56 44 72 56Q62 72 42 66Z",d)))
     +gp("bn",46,70,R(44,64,5,16,2,OR)+P("M40 83Q52 78 56 83Z",OL2))
     +gp("head",84,42,P("M78 50Q76 36 86 34L98 36Q96 50 90 52Z",c)+E(88,30,14,13,c)+E(92,35,3.6,2.4,"#ff9db0",'stroke="none" opacity=".55"')+P("M98 30Q116 28 116 36Q106 42 98 40Z",OL2)+eye(92,26,2.4,2.8))
  }else if(kind==="fox"){
    s=gp("tail",30,52,P("M32 58Q2 62 4 32Q6 16 18 22Q14 40 36 46Z",c)+P("M4 32Q6 16 18 22Q12 28 12 36Q6 38 4 32Z","#fff",'stroke-width="2"'))
     +gp("bf",34,62,R(29,58,10,26,5,d),FAR)+gp("lf",77,62,R(72,58,10,26,5,d),FAR)
     +gp("bod",58,54,E(58,54,32,17,c)+E(62,62,20,7,"#fff3e6",'stroke="none"'))
     +gp("bn",46,62,R(41,60,10,24,5,d)+E(46,84,7.5,3.5,"#3a2a22",'stroke="none"'))+gp("ln",88,62,R(83,60,10,24,5,d)+E(88,84,7.5,3.5,"#3a2a22",'stroke="none"'))
     +gp("head",88,46,gp("ear",84,28,P("M78 32L76 8L92 22Z",c)+P("M80 28L79 15L87 22Z","#2a1d17",'stroke="none"'))+P("M95 22L106 6L107 28Z",c)+E(92,38,16,14,c)+P("M96 40Q112 42 118 48Q108 54 96 50Z","#fff")+Dot(118,47,3,"#1a1210")+gp("eye",98,34,E(98,34,2.6,3.4,"#1a1210"))+Ln("M102 52Q108 55 113 51","#1a1210",1.8))
  }else if(kind==="owl"){
    s=gp("tail",44,76,P("M42 72L36 88L50 84Z",d))
     +gp("bod",56,52,E(56,52,26,30,c)+E(62,58,16,20,l,'stroke="none"')+Ln("M52 52Q58 56 64 52M52 62Q58 66 64 62M52 72Q58 76 64 72",d,2))
     +gp("wing",44,40,P("M40 34Q24 50 38 76Q54 64 52 38Z",d))
     +gp("ln",60,80,R(56,78,5,8,2,"#f08a1f")+P("M52 87Q58 82 64 87Z","#f5a12a"))+gp("bn",72,80,R(68,78,5,8,2,"#f08a1f")+P("M64 87Q70 82 76 87Z","#f5a12a"))
     +gp("head",70,26,P("M54 14L52 -2L64 8Z",c)+P("M80 8L90 -2L88 16Z",c)+E(70,24,22,18,c)+Dot(64,22,8.4,"#fff")+Dot(80,22,7.4,"#fff")+gp("eye",70,22,Dot(65,22,3.8,"#1a1210")+Dot(81,22,3.4,"#1a1210"))+P("M70 28L78 32L70 38L66 32Z","#f5a12a",'stroke-width="2"'))
  }else if(kind==="penguin"){
    s=gp("tail",38,76,P("M40 74L30 84L46 82Z",d))
     +gp("bod",56,50,E(56,50,24,32,c)+E(62,56,15,25,"#fff",'stroke="none"'))
     +gp("wing",46,38,P("M44 30Q26 50 40 74Q54 62 54 34Z",d))
     +gp("ln",58,80,E(62,85,11,4,"#f08a1f"))+gp("bn",46,80,E(48,85,11,4,"#f08a1f"))
     +gp("head",64,22,E(64,22,17,15,c)+E(68,26,10,9,"#fff",'stroke="none"')+gp("eye",66,20,Dot(68,20,2.8,"#1a1210")+Dot(58,21,2.4,"#1a1210"))+P("M72 24L88 28L72 33Z","#f5a12a",'stroke-width="2"'))
  }else if(kind==="turtle"){
    s=gp("tail",24,72,P("M26 70L10 74L26 76Z",c))
     +gp("bf",34,70,R(29,66,12,18,5,d),FAR)+gp("lf",78,70,R(73,66,12,18,5,d),FAR)
     +gp("bn",42,70,R(37,66,12,18,5,c)+E(43,84,8,3,l,'stroke="none"'))+gp("ln",86,70,R(81,66,12,18,5,c)+E(87,84,8,3,l,'stroke="none"'))
     +gp("bod",58,52,P("M22 70Q22 24 58 24Q94 24 94 70Z",d)+Ln("M40 32Q38 52 42 70M58 26V70M76 32Q78 52 74 70",l,2.5)+Ln("M28 54H88",l,2.5)+E(58,70,36,5,l,'stroke="none"'))
     +gp("head",92,56,gp("neck",92,62,E(98,62,10,8,c))+E(108,56,11,10,c)+gp("eye",112,53,Dot(112,53,2.6,"#1a1210"))+Ln("M110 62Q114 64 118 60","#1a1210",2))
  }else if(kind==="hamster"){
    s=gp("bf",40,76,E(42,82,9,4,l),FAR)+gp("lf",74,76,E(76,82,8,3.6,l),FAR)
     +gp("bod",54,58,E(54,58,30,24,c)+E(60,68,20,12,"#fff7e8",'stroke="none"'))
     +gp("bn",44,76,E(46,82,10,4.4,l))+gp("ln",80,76,E(82,82,9,4,l))
     +gp("head",84,54,E(80,38,6,6.6,c)+E(96,38,5.4,6,c)+E(88,54,18,15,c)+E(98,60,9,6,"#fff7e8",'stroke="none"')+E(80,60,6,5,"#ff9db0",'stroke="none" opacity=".6"')+gp("eye",92,50,Dot(94,50,3,"#1a1210"))+Dot(102,56,2.2,"#e0788a")+Ln("M96 62Q99 65 103 62","#1a1210",1.6)+Ln("M100 58L112 55M100 60L112 62","#f1f1f6",1.4))
  }else if(kind==="dragon"){
    s=gp("wing",80,40,P("M74 44L88 12L80 28L104 4L102 42Z",d,'stroke-width="2.5"')+P("M74 44L88 12L80 28L96 18L88 44Z","rgba(255,255,255,.18)",'stroke="none"')+Ln("M80 28L82 42M104 4L96 40",c,2),"filter:brightness(.8);animation-delay:-.5s")+gp("tail",28,52,P("M32 58Q4 60 6 34Q8 28 12 30Q14 44 34 48Z",c)+P("M6 34L0 26L12 28Z",d)+P("M18 50Q20 44 24 50Z",d,'stroke="none"'))
     +gp("bf",36,62,R(30,58,11,26,5,d),FAR)+gp("lf",76,62,R(70,58,11,26,5,d),FAR)
     +gp("bod",58,54,E(58,54,32,18,c)+E(62,62,22,8,l,'stroke="none"')+P("M40 38L44 30L50 38ZM54 36L58 28L64 36ZM68 38L72 30L78 38Z",d,'stroke-width="2"'))
     +gp("wing",56,42,P("M44 46L26 16L48 30L54 6L66 34L80 24L74 52Z",d,'stroke-width="2.5"')+P("M44 46L26 16L48 30L52 40Z","rgba(255,255,255,.18)",'stroke="none"')+Ln("M48 30L50 44M54 6L58 40",c,2))
     +gp("bn",48,62,R(43,60,11,24,5,c)+E(49,84,8,3.5,l,'stroke="none"'))+gp("ln",90,62,R(85,60,11,24,5,c)+E(91,84,8,3.5,l,'stroke="none"'))
     +gp("head",88,46,P("M80 30L78 12L90 24Z","#f2e7c8")+P("M94 24L104 10L104 30Z","#f2e7c8")+E(92,38,16,14,c)+E(106,43,10,7.5,l)+Dot(110,40,1.8,d)+gp("eye",98,34,E(98,34,3,3.6,"#ffd23f")+E(98,34,1.2,3.2,"#1a1210",'stroke="none"'))+Ln("M102 48Q108 51 113 47","#1a1210",1.8)+gp("fire",112,44,P("M112 42Q130 32 146 44Q130 52 112 48Z","#ff8a1f")+P("M114 43Q128 39 138 44Q128 48 114 46Z","#ffd23f",'stroke="none"')))
  }else if(kind==="alien"){
    s=gp("beam",60,86,P("M40 88L82 88L70 52L52 52Z","rgba(190,255,200,.5)",'stroke="none"'))
     +gp("bf",56,52,R(52,50,5,20,2.5,d),FAR)+gp("lf",72,52,R(68,50,5,20,2.5,d),FAR)
     +gp("bn",56,72,R(52,70,6,14,3,d)+E(54,86,7,3,d))+gp("ln",68,72,R(64,70,6,14,3,c)+E(67,86,7,3,c))
     +gp("bod",60,62,E(60,62,13,17,c)+E(63,66,8,11,l,'stroke="none"'))
     +gp("head",62,38,gp("ant",56,16,Ln("M56 16Q52 4 46 2",OL,2.5)+Dot(45,2,3.4,"#ffd23f"))+gp("ant",72,16,Ln("M70 16Q74 4 82 4",OL,2.5)+Dot(83,4,3.4,"#ffd23f"))+P("M40 34Q38 12 62 12Q88 12 86 34Q84 54 62 56Q42 54 40 34Z",c)+P("M46 30Q52 24 60 34Q54 42 46 30Z","#0b0b10",'stroke="none"')+P("M64 30Q72 24 82 32Q76 42 64 30Z","#0b0b10",'stroke="none"')+Dot(55,31,1.4,"#fff")+Dot(72,29,1.4,"#fff")+Ln("M60 47Q66 50 72 47","#1a1210",1.8))
     +gp("bf",56,52,R(52,50,5,20,2.5,c))
  }else if(kind==="jack"){
    var GL=PETC[ci]||PETC[10],B="#ff7a12",BD="#c4570a",BL="#ff9433",GR="#4a4e57",
      tri=function(f){return P("M38 53L50 53L44 40Z",f)+P("M70 53L82 53L76 40Z",f)};
    s='<g transform="translate(60 84) scale(1.12) translate(-60 -84)">'+gp("bod",60,58,E(60,57,38,28,BD)+E(38,58,16,26,B)+E(82,58,16,26,B)+E(60,57,17,28,BL)+Ln("M60 30Q58 57 60 85",BD,1.6)
       +P("M55 31L57 17Q62 12 67 19L65 31Z","#4f8a3a")+Ln("M65 21Q76 14 78 24","#4f8a3a",2.8)
       +'<g transform="translate(0 -7)">'
       +gp("glt",60,56,gp("glw",60,56,P("M38 53L50 53L44 40Z","currentColor")+P("M70 53L82 53L76 40Z","currentColor")+P("M57 60L63 60L60 54Z","currentColor")+gp("jm",60,70,P("M35 62Q60 70 85 62Q83 75 77 77L71 71L65 81L60 73L55 81L49 71L43 77Q37 75 35 62Z","currentColor"))),"color:"+GL)
       +gp("dk",60,56,gp("eyl",44,50,P("M38 53L50 53L44 40Z",GR))+gp("eyr",76,50,P("M70 53L82 53L76 40Z",GR))+P("M57 60L63 60L60 54Z",GR)+gp("jp",60,72,P("M44 68L50 63L55 68L61 62L67 68L72 63L78 68Q76 79 60 80Q46 79 44 68Z",GR)),"opacity:0")
       +'</g>')+'</g>'
  }else if(kind==="gift"){
    var RB="#ffd23f",LC=mix(c,"#ffffff",.14),DKB="#3a1c08",
      pk=["dog","cat","bunny","duck","penguin","fox","hamster","frog"][Math.floor(Math.random()*8)],
      pin=petSVG(pk,0,"").replace(/^<svg[^>]*>/,"").replace(/<\/svg>$/,""),
      toys=[
       '<g data-t="0">'+Dot(0,0,13,"#e8751a")+Ln("M-13 0H13M0 -13V13",DKB,1.6)+Ln("M-9.5 -9Q-3 0 -9.5 9M9.5 -9Q3 0 9.5 9",DKB,1.6)+'</g>',
       '<g data-t="1">'+E(0,9,10,10,"#a9743d")+E(-11,7,3.4,6,"#a9743d")+E(11,7,3.4,6,"#a9743d")+Dot(-8,-14,4.2,"#a9743d")+Dot(8,-14,4.2,"#a9743d")+Dot(0,-6,10,"#b5814a")+E(0,-3,5,4,"#e8c9a0")+Dot(0,-4.4,1.7,"#2a1d17",'stroke="none"')+Dot(-3.6,-8.4,1.5,"#2a1d17",'stroke="none"')+Dot(3.6,-8.4,1.5,"#2a1d17",'stroke="none"')+P("M0 4L-5 1L-5 7Z","#d1202f",'stroke-width="1.5"')+P("M0 4L5 1L5 7Z","#d1202f",'stroke-width="1.5"')+'</g>',
       '<g data-t="2">'+R(-14,-1,28,9,3,"#2f6fd6")+P("M-8 -1L-5 -8H5L9 -1Z","#79c7ff",'stroke-width="2"')+Dot(-8,9,3.8,"#2a2a30")+Dot(8,9,3.8,"#2a2a30")+Dot(-8,9,1.4,"#cfd6e4",'stroke="none"')+Dot(8,9,1.4,"#cfd6e4",'stroke="none"')+R(11,1,3,3,1,"#ffe08a",'stroke-width="1.2"')+'</g>',
       '<g data-t="3"><g transform="scale(.46) translate(-62 -42)">'+pin+'</g></g>',
       '<g data-t="4">'+P("M0 -15Q8 -5 6 10H-6Q-8 -5 0 -15Z","#cfd6e4",'stroke-width="2"')+Dot(0,-3,3,"#79c7ff",'stroke-width="1.6"')+P("M-6 10L-11 16L-6 4Z","#d1202f",'stroke-width="1.6"')+P("M6 10L11 16L6 4Z","#d1202f",'stroke-width="1.6"')+P("M-3 10L0 19L3 10Z","#ffb02e",'stroke-width="1.4"')+'</g>',
       '<g data-t="5">'+R(-9,-5,18,14,3,"#aeb8cc",'stroke-width="2"')+R(-7,-14,14,9,3,"#cfd6e4",'stroke-width="2"')+Dot(-3,-10,1.7,"#5ef0ff",'stroke="none"')+Dot(3,-10,1.7,"#5ef0ff",'stroke="none"')+Ln("M0 -14V-19","#cfd6e4",1.6)+Dot(0,-19.5,1.7,"#ff4d6d",'stroke="none"')+R(-14,-3,4,10,2,"#8e99ad",'stroke-width="1.6"')+R(10,-3,4,10,2,"#8e99ad",'stroke-width="1.6"')+R(-6,9,5,6,1,"#8e99ad",'stroke-width="1.6"')+R(1,9,5,6,1,"#8e99ad",'stroke-width="1.6"')+'</g>',
       '<g data-t="6">'+Ln("M0 8Q-4 16 2 24","#cfd6e4",1.3)+E(0,-5,10,13,"#ff4d6d")+P("M0 8L-3 12H3Z","#ff4d6d",'stroke-width="1.4"')+E(-3.5,-9,2.4,4,"rgba(255,255,255,.55)",'stroke="none"')+'</g>'];
    s=gp("toyw",60,62,'<g transform="translate(60 62)">'+toys.join("")+'</g>')
     +gp("bod",60,84,R(30,50,60,34,3,c)+R(54,50,12,34,0,RB,'stroke="none"')+Dot(48,65,4.2,"#fff",'stroke-width="2"')+Dot(49,66,2,"#1a1210",'stroke="none"')+Dot(72,65,4.2,"#fff",'stroke-width="2"')+Dot(73,66,2,"#1a1210",'stroke="none"')+Ln("M53 75Q60 81 67 75","#1a1210",2)+Ln("M45 73Q48 75 50 74M70 74Q72 75 75 73",mix(c,"#ff7a8a",.6),2))
     +gp("lid",60,52,R(26,38,68,14,3,LC)+R(54,38,12,14,0,RB,'stroke="none"')
       +gp("tails",60,40,P("M56 40L47 68L55 63L58 70Z",RB,'stroke-width="2"')+P("M64 40L73 68L65 63L62 70Z",RB,'stroke-width="2"'),"transform:scaleY(0)")
       +gp("bowL",60,38,P("M60 38Q38 8 29 27Q35 41 60 38Z",RB))+gp("bowR",60,38,P("M60 38Q82 8 91 27Q85 41 60 38Z",RB))+Dot(60,37,5.6,RB))
  }else if(kind==="robot"){
    s=gp("ant",70,12,Ln("M70 14V2",OL,3)+Dot(70,0,3.6,"#ff4d6d"))
     +gp("bf",86,50,R(82,48,7,22,3,d,'stroke-width="2.5"')+E(86,72,5,4,"#8e99ad"),FAR)
     +gp("bn",42,80,E(42,80,11,11,"#2a2a34")+E(42,80,5,5,"#8e99ad",'stroke="none"')+Ln("M42 70V90M32 80H52","#8e99ad",1.6))+gp("ln",82,80,E(82,80,11,11,"#2a2a34")+E(82,80,5,5,"#8e99ad",'stroke="none"')+Ln("M82 70V90M72 80H92","#8e99ad",1.6))
     +gp("bod",62,56,R(32,38,64,34,8,c)+R(38,44,26,18,4,"#0e1a24",'stroke-width="2.5"')+gp("lite",44,50,Dot(46,50,2.6,"#7bff9a")+Dot(54,50,2.6,"#ffd23f")+Dot(60,50,2.6,"#ff4d6d"))+R(70,44,20,6,2,d,'stroke-width="2"')+R(70,54,20,6,2,d,'stroke-width="2"'))
     +gp("lf",44,52,R(26,50,7,22,3,c,'stroke-width="2.5"')+E(30,73,5,4,"#8e99ad"))
     +gp("head",72,30,R(52,8,42,30,9,c)+R(58,16,30,14,5,"#0b1c2a",'stroke-width="2.5"')+gp("eye",66,23,Dot(66,23,3.2,"#5ef0ff")+Dot(80,23,3.2,"#5ef0ff"))+R(52,18,5,10,2,d,'stroke-width="2"')+R(91,18,5,10,2,d,'stroke-width="2"')+Ln("M62 34H84","#0b1c2a",2))
  }else if(kind==="falcon"){
    s=gp("tail",50,62,P("M52 60L36 94L54 92L62 68Z",d)+Ln("M45 80L54 80",l,2)+Ln("M41 87L52 87",l,2))
     +gp("bn",56,78,R(55,76,4,9,2,"#f5c542")+P("M50 87Q56 82 64 87Z","#f5c542"))
     +gp("bod",64,56,P("M72 30Q88 42 80 58Q72 76 60 82Q46 76 48 56Q50 38 72 30Z",c)+P("M76 38Q86 50 78 63Q72 74 64 79Q58 68 60 52Q62 42 76 38Z",l,'stroke="none"')+Ln("M66 52Q72 54 77 50M64 60Q71 62 78 58M64 68Q70 70 75 66",d,1.9))
     +gp("ln",70,78,R(68,76,4,9,2,"#f5c542")+P("M63 87Q69 82 77 87Z","#f5c542"))
     +gp("wing",56,40,P("M58 36Q38 50 34 88Q52 80 64 64Q68 48 64 38Z",d)+Ln("M52 54Q49 68 43 80M58 58Q56 70 50 80",c,1.8))
     +gp("head",76,26,E(76,26,14,12,c)+E(81,32,8,5.5,l,'stroke="none"')+Ln("M80 28Q81 36 76 43","#2a1d17",3.6)+P("M86 22Q101 21 99 36Q96 30 87 30Z","#cfd3d8",'stroke-width="2.4"')+R(84,21,5,5,2,"#f5c542",'stroke-width="1.8"')+gp("eye",80,23,Dot(80,23,3.8,"#ffd23f")+Dot(80.7,23,2.1,"#1a1210"))+Ln("M73 18Q80 15 87 19",d,2.6))
  }else if(kind==="koi"){
    var KW="#fbf6ee",KR="#e8552a",tk="";[[10,50,"rgba(255,255,255,.75)",3.4],[130,160,"rgba(255,210,120,.95)",3.4],[232,262,"rgba(255,255,255,.55)",3.4],[295,310,"rgba(255,210,120,.95)",3.4]].forEach(function(r){var a1=r[0]*Math.PI/180,a2=r[1]*Math.PI/180;tk+=Ln("M"+(60+Math.cos(a1)*35).toFixed(1)+" "+(46+Math.sin(a1)*35).toFixed(1)+"A35 35 0 0 1 "+(60+Math.cos(a2)*35).toFixed(1)+" "+(46+Math.sin(a2)*35).toFixed(1),r[2],r[3])});
    var fish='<g transform="translate(60 55) scale(.7) translate(-58 -46)">'
     +gp("tail",40,46,P("M42 46Q24 28 8 32Q16 44 10 60Q26 62 42 48Z",KR,'stroke-width="3.5"')+Ln("M36 46Q22 40 12 36M36 47Q22 50 13 58","rgba(255,255,255,.55)",1.8))
     +gp("bod",60,46,'<defs><clipPath id="koiCl"><path d="M100 46Q98 35 82 30Q60 25 44 40Q38 45 36 46Q38 47 44 52Q60 67 82 62Q98 57 100 46Z"/></clipPath></defs>'+P("M100 46Q98 35 82 30Q60 25 44 40Q38 45 36 46Q38 47 44 52Q60 67 82 62Q98 57 100 46Z",KW,'stroke-width="3.5"')+'<g clip-path="url(#koiCl)">'+E(78,34,15,8,KR,'stroke="none"')+E(54,50,13,9,KR,'stroke="none"')+E(92,40,8,6,KR,'stroke="none"')+Dot(66,56,3,"#2b2b34",'stroke="none"')+'</g>'+Ln("M70 38Q74 44 70 52M60 36Q64 44 60 54","rgba(0,0,0,.14)",1.8)+Ln("M84 36Q88 46 84 58","rgba(0,0,0,.22)",2.2)+P("M84 31Q68 16 46 26Q58 28 62 33Z","rgba(232,85,42,.9)",'stroke-width="3"'))
     +gp("wing",74,58,P("M80 57Q74 72 56 72Q64 64 66 58Z","rgba(232,85,42,.9)",'stroke-width="3"'))
     +gp("head",92,44,Dot(92,41,3.6,"#fff")+Dot(92.8,41,2.1,"#1a1210")+Ln("M101 47Q104 48 103 50","#1a1210",1.8)+Ln("M101 50Q108 52 108 58M100 51Q104 58 102 63","#e8c26a",1.8))
     +'</g>';
    s='<defs><clipPath id="koiBowl"><circle cx="60" cy="46" r="38.5"/></clipPath></defs><g clip-path="url(#koiBowl)">'+gp("water",60,46,P("M0 46Q30 52 60 46Q90 40 120 46V100H0Z","rgba(90,180,255,.4)",'stroke="none"')+Ln("M20 46Q40 51 60 46Q80 41 100 46","rgba(255,255,255,.55)",2))+'</g>'
     +gp("fish",60,56,fish)
     +gp("bub",66,52,Dot(70,56,2.4,"rgba(255,255,255,.75)",'stroke-width="1.5"')+Dot(76,50,1.6,"rgba(255,255,255,.7)",'stroke-width="1.2"'))+gp("ball",60,46,tk)
     +E(60,46,39,39,"rgba(160,220,255,.12)",'stroke="#9fdcff" stroke-width="3"')+Ln("M34 28Q42 16 58 12","rgba(255,255,255,.8)",3.2)
}else if(kind==="dronepet"){
    var DB=P1[0],DB2=P1[1],DC=P2[0],DM=P2[1];
    s=gp("hov",60,46,
        gp("ant",50,30,Ln("M50 32Q44 18 52 10",DB2,3)+Dot(52,9,3.6,DM,'stroke-width="1.8"'))
        +gp("rotor",62,23,R(60,26,4,6,1,DB2,'stroke-width="2"')+E(62,23,26,3.4,"rgba(174,184,204,.75)",'stroke-width="2"')+E(62,23,10,1.6,DC,'stroke="none" opacity=".9"'))
        +Ln("M46 58Q36 64 34 74",DB2,4.5)+Dot(33,76,4.2,DB,'stroke-width="2.4"')+Ln("M30 76H36",DC,2)
        +Ln("M76 58Q84 64 86 74",DB2,4.5)+Dot(87,76,4.2,DB,'stroke-width="2.4"')+Ln("M84 76H90",DC,2)
        +E(60,48,24,21,DB)+P("M38 52Q60 62 82 52",DB2,'stroke="none" opacity=".6"')+Ln("M38 46Q60 34 82 46",DB2,2.6)+Ln("M42 56Q60 66 78 56",DM,2.4)
        +E(68,46,13,12,"#0b0b14",'stroke-width="2.6"')+gp("eye",70,46,Dot(70,46,8,DC,'stroke-width="1.8"')+Dot(70,46,4,"#0b0b14",'stroke="none"')+Dot(72,44,1.6,"#fff",'stroke="none"'))
        +R(42,48,12,6,2,"#14131f",'stroke-width="2"')+R(44,50,8,2,1,DC,'stroke="none"')
        +Ln("M50 66V72M60 68V74M70 66V72",DB2,2.4)+Dot(50,73,2.2,DM,'stroke="none"')+Dot(60,75,2.2,DC,'stroke="none"')+Dot(70,73,2.2,DM,'stroke="none"'))
}else if(kind==="jelly"){
    var JC=P2[0],JM=P2[1],JB=P1;
    s=gp("hov",60,40,
        [34,46,58,70,82].map(function(x,i){return gp("t"+(i+1),x,50,Ln("M"+x+" 50Q"+(x-6)+" 62 "+x+" 70Q"+(x+6)+" 78 "+x+" "+(80+i%2*4),i%2?JM:JC,3)+Dot(x,81+i%2*4,2.6,i%2?JC:JM,'stroke-width="1.6"'))}).join("")
        +gp("dome",60,52,P("M26 52Q26 12 60 12Q94 12 94 52Q60 60 26 52Z",JB)+P("M34 50Q36 22 60 20Q84 22 86 50Q60 56 34 50Z",hexA(JC,.22),'stroke="none"')+Ln("M34 36Q60 26 86 36",JC,2.2)+Ln("M30 46Q60 56 90 46",JM,2.6)+gp("eye",70,38,Dot(70,38,7,"#0b0b14",'stroke-width="2.2"')+Dot(70,38,4.4,JC,'stroke="none"')+Dot(71.5,36.5,1.4,"#fff",'stroke="none"'))+Dot(46,30,2,JM,'stroke="none"')+Dot(52,24,1.6,JC,'stroke="none"')+Ln("M60 12V5",JB,2.4)+Dot(60,4,3,JM,'stroke-width="1.8"')))
}else if(kind==="ramen"){
    var NC=P1[0],NR=P1[1],NY=P2,stl=function(x,n){return gp("st"+n,x,22,Ln("M"+x+" 22Q"+(x-5)+" 16 "+x+" 10Q"+(x+5)+" 4 "+x+" -2","rgba(255,255,255,.85)",3))};
    s='<g transform="translate(6 8.4) scale(.9)">'
     +gp("bn",46,70,R(41,68,9,16,4,"#4a5278")+E(45,84,7,3,"#14131f",'stroke="none"'))+gp("ln",74,70,R(69,68,9,16,4,"#4a5278")+E(73,84,7,3,"#14131f",'stroke="none"'))
     +gp("bod",60,52,P("M30 32H90L82 72H38Z",NC)+P("M30 32H90L88 42H32Z",NR,'stroke-width="2.6"')+P("M34 52H86L84 60H36Z",NR,'stroke="none" opacity=".85"')+Ln("M42 58H78","#fff",1.6))
     +gp("noodle",60,34,Ln("M36 34Q40 14 52 24Q58 10 66 24Q78 12 84 34",NY,3.4)+Ln("M42 34Q50 22 58 32Q68 20 78 34",NY,3))
     +P("M28 30Q60 38 92 30L92 34Q60 42 28 34Z","#e8e8f0",'stroke-width="2.6"')
     +gp("face",60,48,gp("eye",50,46,Dot(50,46,5,"#fff")+Dot(51.5,46,2.6,"#0b0b14",'stroke="none"')+Dot(70,46,5,"#fff")+Dot(71.5,46,2.6,"#0b0b14",'stroke="none"'))+Ln("M54 56Q60 62 68 56","#1a1210",2.4))
     +gp("stick",100,20,Ln("M86 30L112 6","#c9a46a",3)+Ln("M92 30L116 12","#c9a46a",3)+Dot(113,8,2.4,"#ff3df0",'stroke-width="1.6"'))
     +stl(46,1)+stl(60,2)+stl(74,3)+'</g>'
}else if(kind==="wisp"){
    var WG=P1[0],WS=P1[1],WE=P2;
    s=gp("hov",60,46,
        P("M34 54Q32 22 60 20Q88 22 86 54Q84 68 72 66L64 72L58 66L50 72L44 66Q34 68 34 54Z",WG,'stroke-width="3.4"')+Ln("M44 64L48 58M58 64L60 58M72 64L70 58",WS,1.6)
        +P("M38 32Q44 24 54 24",'none','stroke="'+WS+'" stroke-width="2.4" stroke-linecap="round"')
        +gp("eye",64,42,E(52,42,5.4,7,"#1a2a30",'stroke-width="2.4"')+E(72,42,5.4,7,"#1a2a30",'stroke-width="2.4"')+Dot(54,39,1.8,"#fff",'stroke="none"')+Dot(74,39,1.8,"#fff",'stroke="none"')+Dot(51,45,1.2,WE,'stroke="none"')+Dot(71,45,1.2,WE,'stroke="none"'))
        +E(44,50,5,3,"rgba(255,140,160,.5)",'stroke="none"')+E(80,50,5,3,"rgba(255,140,160,.5)",'stroke="none"')+Ln("M57 52Q62 56 67 52","#1a2a30",2.2)
        +Ln("M32 50Q22 52 22 58",WG,6)+gp("lamp",20,56,Ln("M20 56V64","#7a8a90",2)+R(14,62,12,13,3,"#2a3a40",'stroke-width="2.4"')+R(16,64,8,9,2,WE,'stroke="none"')+gp("flame",20,70,E(20,69,3,4,"#fff",'stroke="none" opacity=".85"'))+Ln("M16 62Q20 57 24 62","#7a8a90",2)+gp("lglow",20,69,E(20,69,16,13,hexA(WE,.26),'stroke="none"')+E(20,69,9,8,hexA(mix(WE,"#ffffff",.5),.3),'stroke="none"'))+gp("mote1",20,60,Dot(15,58,1.6,WE,'stroke="none"'))+gp("mote2",20,60,Dot(26,60,1.3,"#fff",'stroke="none"'))+gp("mote3",20,60,Dot(20,56,1.1,WE,'stroke="none"'))))
}else if(kind==="loco"){
    var LB=P1,LR=P2,LO="#d1a04e",LD="#8f6a2a",wh=function(cx,cy,r){return Dot(cx,cy,r,"#3a2414",'stroke-width="2.4"')+Dot(cx,cy,r*.55,LO,'stroke="none"')+Ln("M"+cx+" "+(cy-r+1)+"V"+(cy+r-1)+"M"+(cx-r+1)+" "+cy+"H"+(cx+r-1),LD,1.4)};
    s=gp("st1",24,34,Dot(24,34,5,"rgba(240,240,248,.9)",'stroke-width="2"'))+gp("st2",18,24,Dot(18,24,4,"rgba(240,240,248,.75)",'stroke-width="2"'))+gp("st3",12,16,Dot(12,16,3,"rgba(240,240,248,.55)",'stroke-width="1.6"'))
     +gp("bod",60,58,R(30,40,34,30,6,LB)+R(26,36,42,8,3,LO)+Ln("M36 48H58M36 56H58",LD,1.4)+R(64,36,34,36,6,LR)+R(60,30,42,9,3,LO)+R(36,28,12,14,2,"#3a2414",'stroke-width="2.6"')+Ln("M32 28H52",LO,3)+Ln("M72 46H92M72 56H92",LD,1.4)+R(8,64,28,6,2,LD,'stroke-width="2.4"')+P("M4 70L10 64L10 76Z",LD,'stroke-width="2"'))
     +gp("bf",36,76,wh(36,76,8),FAR)+gp("lf",84,76,wh(84,76,8),FAR)
     +gp("bn",52,76,wh(52,76,8))+gp("ln",100,74,wh(100,74,9.6))
     +gp("head",84,52,gp("eye",82,45,Dot(76,46,6,"#fff",'stroke-width="2.2"')+Dot(77,46,3,"#111",'stroke="none"')+Dot(90,46,5,"#fff",'stroke-width="2.2"')+Dot(91,46,2.6,"#111",'stroke="none"'))+Ln("M74 56Q84 62 94 56","#1a1a1a",2.2)+Dot(102,50,3.2,"#ffe9a8",'stroke-width="1.8"')+gp("lglow",106,50,E(106,50,10,8,"rgba(255,230,150,.3)",'stroke="none"')))
  }else if(kind==="monkey"){
    s=gp("tail",34,66,P("M38 70Q6 74 8 46Q10 30 24 32Q18 44 24 56Q30 64 42 62Z",c))
     +gp("bf",50,80,E(50,85,10,4.5,d),FAR)+gp("lf",48,52,R(42,50,8,24,4,d),FAR)
     +gp("bod",58,58,E(58,58,22,24,c)+E(62,64,13,17,l,'stroke="none"'))
     +gp("ln",66,80,E(68,85,11,4.8,c))+gp("bn",72,52,R(68,50,9,24,4,c)+Dot(72.5,76,5,l))
     +gp("head",74,28,E(56,28,7,7,c)+E(56,28,3.6,3.6,"#f4a6b8",'stroke="none"')+E(92,28,7,7,c)+E(92,28,3.6,3.6,"#f4a6b8",'stroke="none"')+E(74,28,19,16,c)+E(78,33,13,10.5,l)+gp("eye",74,26,Dot(68,26,3,"#1a1210")+Dot(82,26,3,"#1a1210"))+Dot(76,32,1.4,d,'stroke="none"')+Dot(81,32,1.4,d,'stroke="none"')+Ln("M70 38Q76 43 83 38","#1a1210",2))
  }else{
    s=gp("bf",40,68,P("M32 62Q24 80 44 82L56 80Q58 70 50 64Z",d),FAR)+gp("lf",82,66,R(80,64,9,20,4,d),FAR)
     +gp("bod",58,58,E(58,58,30,20,c)+E(62,68,22,8,l,'stroke="none"')+Dot(46,50,3.2,d,'stroke="none"')+Dot(60,46,3.6,d,'stroke="none"')+Dot(72,52,2.8,d,'stroke="none"'))
     +gp("bn",42,68,P("M30 64Q20 82 44 84L60 82Q62 70 52 66Z",c)+E(46,84,14,3.5,l,'stroke="none"'))+gp("ln",86,66,R(84,64,10,20,5,c)+E(90,84,8,3.5,l,'stroke="none"'))
     +gp("head",84,50,E(82,38,8.5,8,c)+E(98,39,7.5,7,c)+E(90,52,18,14,c)+gp("eye",90,38,Dot(82,37,6.4,"#fff")+Dot(83,37,3,"#1a1210")+Dot(98,38,5.6,"#fff")+Dot(99,38,2.6,"#1a1210"))+Ln("M82 58Q96 66 110 56","#1a1210",2.4)+gp("thr",98,62,E(98,64,7,4,l,'stroke="none"')))
  }
  return '<svg xmlns="http://www.w3.org/2000/svg" class="'+(cls||"")+' pk-'+kind+'"'+(kind==="gift"?' data-toy="'+Math.floor(Math.random()*7)+'"':"")+' viewBox="2 -4 120 92"><ellipse cx="60" cy="86" rx="34" ry="3.2" fill="rgba(0,0,0,.16)"/><g data-p="all" style="transform-origin:60px 84px">'+s+'</g></svg>'}

return {petSVG:petSVG,PALS:PALS,PETS:PETS,PETC:PETC,charSVG:charSVG,ANONLOOK:ANONLOOK,ITEMS:ITEMS,MOUNTS:MOUNTS,QUAD:QUAD,RIDE:RIDE,SETOF:SETOF,FTN:FTN,FTF:FTF,SKINS:SKINS,HAIRC:HAIRC,FACES:FACES,RM:RM};
})();
