// "Min hörna": her character, portrait and room. Things open as chapters are read; finishing a book gives a keepsake from it.
const CORNER=(()=>{
const HC={brown:["#6b4636","#4a2f25"],black:["#3a3038","#211a20"],blond:["#e0b771","#b98a45"],red:["#b4582f","#833a1c"],rose:["#d394a4","#a96678"],blue:["#5b7fb0","#3a567f"]};
const SK={a:["#f6d3bb","#e2ab8c"],b:["#ecbd9b","#cf936e"],c:["#c98f68","#a56d49"],d:["#8f5d42","#6d4330"]};
const EY={brown:"#6b4226",green:"#4d7a56",blue:"#4a7ba6",grey:"#6f7c86"};
const p=(d,f,x="")=>`<path d="${d}" fill="${f}" ${x}/>`,l=(d,c,w,x="")=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
const c=(x,y,r,f,e="")=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`,el=(x,y,a,b,f,e="")=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${e}/>`,R=(x,y,w,h,r,f,e="")=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${e}/>`;
const TORSO="M80 107Q100 99 120 107Q126 111 125 124L125 184Q100 191 75 184L75 124Q74 111 80 107Z",AL="M81 116Q68 136 67 162Q67 180 71 194",AR="M119 116Q132 136 133 162Q133 180 129 194";
const sleeves=(a,b)=>l(AL,b,15)+l(AR,b,15);
const TOP={
hoodie:["#c9694a","#a5512f"],tee:["#f3efe6","#3f5f7f"],knit:["#7d9a83","#5f7c66"],denim:["#5b7fa6","#42628a"],varsity:["#7a2f3f","#efe6d6"],rain:["#e3b23c","#bf8f22"],flannel:["#a8433f","#2f3a4a"],coat:["#8c6f56","#6d543f"]};
function topG(k){const [a,b]=TOP[k]||TOP.hoodie;
if(k==="tee")return sleevesShort(a)+p(TORSO,a)+[122,134,146,158,170].map(y=>l(`M76 ${y}Q100 ${y+6} 124 ${y}`,b,3.4)).join("");
if(k==="hoodie")return sleeves(a,b)+p(TORSO,a)+p("M82 150Q100 156 118 150L122 176Q100 182 78 176Z",b)+p("M78 108Q100 128 122 108Q118 98 110 97Q100 106 90 97Q82 98 78 108Z",b)+l("M94 116v16M106 116v16","#f6f0e4",2);
if(k==="knit")return sleeves(a,b)+p(TORSO,a)+[118,132,146,160,174].map(y=>l(`M78 ${y}l5.500 4 5.500-4 5.500 4 5.500-4 5.500 4 5.500-4 5.500 4 5.500-4`,b,1.8)).join("")+p("M88 98Q100 106 112 98L113 106Q100 114 87 106Z",b);
if(k==="denim")return sleeves(a,b)+p(TORSO,"#f3efe6")+p("M80 107Q90 102 94 104L92 186Q82 186 75 184L75 124Q74 111 80 107Z",a)+p("M120 107Q110 102 106 104L108 186Q118 186 125 184L125 124Q126 111 120 107Z",a)+l("M79 134h11M110 134h11","#dfe8f0",1.4)+p("M88 101l-6 8 9 8 4-13zM112 101l6 8-9 8-4-13z",b);
if(k==="varsity")return l(AL,b,15)+l(AR,b,15)+p(TORSO,a)+l("M100 106V186","#efe6d6",2)+[118,134,150,166].map(y=>c(104,y,1.8,"#efe6d6")).join("")+l("M76 181Q100 188 124 181","#efe6d6",4)+l("M88 101Q100 110 112 101","#efe6d6",4)+`<text x="86" y="138" font-family="Georgia,serif" font-size="15" font-weight="700" fill="#efe6d6" text-anchor="middle">B</text>`;
if(k==="rain")return sleeves(a,a)+p("M80 107Q100 99 120 107Q127 112 127 126L132 214Q100 224 68 214L73 126Q73 112 80 107Z",a)+l("M100 108V218",b,2)+[124,146,168,190].map(y=>c(105,y,2.4,"#fff3cf")).join("")+l("M78 176h13M109 176h13",b,3)+p("M80 107Q100 122 120 107Q116 97 109 97Q100 106 91 97Q84 97 80 107Z",b);
if(k==="flannel")return sleeves(a,a)+p(TORSO,a)+[118,136,154,172].map(y=>l(`M76 ${y}Q100 ${y+6} 124 ${y}`,b,4,'opacity=".75"')).join("")+l("M86 106V185M114 106V185",b,4,'opacity=".6"')+l("M100 108V187","#f0dcc0",1.6)+p("M90 99l-7 8 11 8 6-9zM110 99l7 8-11 8-6-9z",a,`stroke="${b}" stroke-width="1.200"`);
return sleeves(a,a)+p("M80 107Q100 99 120 107Q127 112 127 126L134 244Q100 254 66 244L73 126Q73 112 80 107Z",a)+l("M100 122V250",b,1.8)+p("M88 100L78 110 90 142 100 122 110 142 122 110 112 100 100 118Z",b)+[154,174].map(y=>c(106,y,2.6,"#3f2f22")).join("")+l("M70 176Q100 184 130 176",b,6)}
function sleevesShort(a){return l("M81 116Q74 127 71 140",a,17)+l("M119 116Q126 127 129 140",a,17)}
const legs=(f,w="")=>p("M76 178L79 302H97L100 206L103 302H121L124 178Q100 188 76 178Z",f)+w;
const BOT={jeans:()=>legs("#4c6a91",l("M100 186V206M80 292h16M104 292h16","#35506f",1.6)),black:()=>legs("#33323b",l("M100 186V206","#1f1e25",1.6)),
plaid:()=>l("M89 226V300M111 226V300","#3a3440",13)+p("M77 178Q100 187 123 178L137 238Q100 250 63 238Z","#8b3b45")+l("M88 184L80 242M100 186V246M112 184L120 242","#e8d8b8",1.6)+l("M72 204Q100 214 128 204M67 224Q100 236 133 224","#2f3a4a",3,'opacity=".7"'),
cargo:()=>p("M75 178L73 300H97L100 208L103 300H127L125 178Q100 188 75 178Z","#8a8a62")+R(73,226,15,20,2,"#74744f")+R(112,226,15,20,2,"#74744f")+l("M100 186V208","#66663f",1.6),
maxi:()=>p("M77 178Q100 187 123 178L140 296Q100 308 60 296Z","#5c6a8f")+l("M88 186L78 298M100 188V302M112 186L122 298","#475377",2)};
const SHOE={white:()=>S("#f7f5ef","#c9c4b6","#9aa0a8"),keds:()=>S("#b8433f","#f7f5ef","#f7f5ef",1),boots:()=>p("M77 280H98V312H72Q71 303 77 301ZM102 280H123V301Q129 303 128 312H102Z","#5a3d2b")+R(72,310,26,5,2,"#2f2018")+R(102,310,26,5,2,"#2f2018")+l("M80 290h12M108 290h12","#d9b98a",1.6),
wellies:()=>p("M76 266H99V312H71Q70 302 76 299ZM101 266H124V299Q130 302 129 312H101Z","#3f7a6b")+l("M77 270h21M102 270h21","#f3efe6",3)};
function S(a,sole,lace,hi){return p(`M78 ${hi?288:298}H97V312H71Q70 303 78 301ZM103 ${hi?288:298}H122V301Q130 303 129 312H103Z`,a)+R(70,310,28,5,2,sole)+R(102,310,28,5,2,sole)+l("M82 303l8 3M118 303l-8 3",lace,1.8)}
const HAIRB={long:(a,b)=>p("M71 66Q66 26 100 25Q134 26 129 66Q132 112 138 152Q118 164 100 160Q82 164 62 152Q68 112 71 66Z",b),
bob:(a,b)=>p("M70 66Q66 26 100 25Q134 26 130 66Q134 88 132 102Q116 110 100 106Q84 110 68 102Q66 88 70 66Z",b),
pony:(a,b)=>p("M118 34Q152 30 150 78Q150 116 138 134Q142 96 130 70Z",a)+p("M72 64Q68 26 100 25Q132 26 128 64Q126 86 100 90Q74 86 72 64Z",b)+c(125,43,5,"#c9694a"),
bun:(a,b)=>c(100,20,16,a)+l("M90 16Q100 8 110 17M92 26Q102 20 110 25",b,1.8)+p("M72 64Q68 26 100 25Q132 26 128 64Q126 88 100 90Q74 88 72 64Z",b),
braids:(a,b)=>p("M71 66Q66 26 100 25Q134 26 129 66Q128 90 100 92Q72 90 71 66Z",b),
curly:(a,b)=>[[72,50,16],[66,72,16],[64,94,16],[70,114,15],[128,50,16],[134,72,16],[136,94,16],[130,114,15],[86,34,17],[114,34,17],[100,30,17]].map(q=>c(...q,b)).join("")};
const FR=(a)=>p("M74 66Q70 30 102 29Q132 30 126 66Q124 50 114 43Q98 56 82 53Q76 58 74 66Z",a)+l("M86 40Q98 33 112 38","#fff",2.5,'opacity=".22"');
const HAIRF={long:a=>FR(a)+p("M74 62Q70 92 74 126Q80 122 80 104Q78 82 80 58ZM126 62Q130 92 126 126Q120 122 120 104Q122 82 119 54Z",a),
bob:a=>p("M73 68Q68 29 100 28Q132 29 127 68Q126 58 122 54Q100 60 78 54Q74 58 73 68Z",a)+l("M88 36v18M100 34v21M112 36v18","#000",1.2,'opacity=".12"'),
pony:FR,bun:FR,braids:(a,b)=>FR(a)+[[74,-1],[126,1]].map(([x,s])=>[96,110,124,138].map((y,i)=>el(x+s*i*.6,y,7-i*.5,8.500,i%2?b:a)).join("")+R(x+s*2-4,146,8,5,2,"#c9694a")+p(`M${x+s*2-5} 151h10l-2 12h-6z`,a)).join(""),
curly:a=>[[80,42,12],[96,36,13],[112,38,12],[123,50,9],[76,56,8]].map(q=>c(...q,a)).join("")};
function girl(e){const [s,sh]=SK[e.skin]||SK.a,[h,hd]=HC[e.hcol]||HC.brown,A=new Set(e.acc||[]),long=["rain","coat"].includes(e.top);
let o="";if(A.has("pack"))o+=R(66,108,68,74,18,"#3f6a6e")+R(74,144,52,30,8,"#2f5155");
o+=(HAIRB[e.hair]||HAIRB.long)(h,hd);
if(e.bot==="plaid"||e.bot==="maxi")o+=l("M89 226V300M111 226V300",e.bot==="plaid"?"#3a3440":s,13);
o+=(SHOE[e.shoe]||SHOE.white)();o+=(BOT[e.bot]||BOT.jeans)();if(e.shoe==="boots"||e.shoe==="wellies")o+=e.bot==="maxi"?"":SHOE[e.shoe]();
if(e.top==="tee")o+=l(AL,s,12)+l(AR,s,12);
o+=c(71,199,7.500,s)+c(129,199,7.500,s)+R(91,82,18,24,7,sh)+topG(e.top);
if(A.has("pack"))o+=l("M86 106Q80 130 82 166M114 106Q120 130 118 166","#2f5155",6);
if(A.has("scarf"))o+=p("M82 100Q100 114 118 100L120 111Q100 125 80 111Z","#c94f4f")+p("M106 112L117 110 121 156 109 158Z","#c94f4f")+l("M110 124l9-1M111 134l9-1M112 144l9-1","#f3dfb8",2.5);
o+=el(74,68,4.500,7,sh)+el(126,68,4.500,7,sh)+p("M75 60Q75 34 100 34Q125 34 125 60Q125 80 113 90Q100 98 87 90Q75 80 75 60Z",s);
const i=EY[e.eyes]||EY.brown;
for(const x of[88,112])o+=el(x,67,6,7,"#fff")+c(x,68,4.900,i)+c(x,68,2.500,"#1d1512")+c(x+1.700,66,1.500,"#fff")+l(`M${x-7} 64.500Q${x} 57.500 ${x+7} 64.500`,"#2a1b16",2.200);
o+=l("M80 54Q87 50 94 53M106 53Q113 50 120 54",hd,2.400)+l("M100 72l2 5h-3",sh,1.700)+l("M93 84Q100 89.500 107 84","#a8554a",2.200)+el(81,78,5,2.800,"#e58d7c",'opacity=".32"')+el(119,78,5,2.800,"#e58d7c",'opacity=".32"');
o+=(HAIRF[e.hair]||HAIRF.long)(h,hd);
if(A.has("glasses"))o+=c(88,68,10,"#fff",'fill-opacity=".14" stroke="#3a2a22" stroke-width="2"')+c(112,68,10,"#fff",'fill-opacity=".14" stroke="#3a2a22" stroke-width="2"')+l("M98 67Q100 65 102 67","#3a2a22",2);
if(A.has("beanie"))o+=p("M72 50Q70 18 100 17Q130 18 128 50Q100 40 72 50Z","#3f6a6e")+p("M70 52Q100 40 130 52L129 42Q100 30 71 42Z","#2f5155")+c(100,15,7,"#efe6d6");
if(A.has("beret"))o+=p("M68 44Q66 20 104 18Q140 20 134 38Q120 34 100 37Q82 38 68 44Z","#8b3b45")+l("M104 18l3-7","#8b3b45",3.500);
if(A.has("phones"))o+=l("M73 66Q68 24 100 23Q132 24 127 66","#39404c",5)+R(67,57,11,22,5,"#d8a13a")+R(122,57,11,22,5,"#d8a13a");
return o}
const BG={sun:["#f0b35b","#c9694a"],sky:["#9fc3d8","#4c7a8c"],plum:["#a99bcf","#6a5a96"],mint:["#a8cdb6","#4f8069"],star:["#2e3a5c","#e3a92b"]};
const avatar=(e,sz=72)=>{const [a,b]=BG[e.bg]||BG.sun,id="av"+Math.random().toString(36).slice(2,7);return `<svg width="${sz}" height="${sz}" viewBox="46 0 108 108" aria-hidden="true"><defs><clipPath id="${id}"><circle cx="100" cy="54" r="50"/></clipPath></defs><circle cx="100" cy="54" r="53" fill="${b}"/><circle cx="100" cy="54" r="50" fill="${a}"/><g clip-path="url(#${id})">${e.bg==="star"?[[62,24],[140,20],[148,60],[56,66],[128,10]].map(q=>c(...q,1.800,"#fff3cf")).join(""):""}<g transform="translate(14 8) scale(.86)">${girl(e)}</g></g></svg>`};
// --- room, 600 x 470 -----------------------------------------------------------
const WALL={cream:["#eadcc3","#d9c6a5"],sage:["#b9cbb8","#a2b7a2"],navy:["#45557a","#394768"],rose:["#d9b3ad","#c79c96"]};
const VIEW={day:()=>R(0,0,130,150,0,"#a9d3e8")+c(100,30,13,"#ffe08a")+el(36,38,20,7,"#fff")+el(48,33,13,8,"#fff")+p("M0 112Q34 90 70 106T130 98V150H0Z","#86b37f"),
rain:()=>R(0,0,130,150,0,"#8595a4")+el(40,26,34,12,"#a9b5c0")+el(94,20,30,11,"#a9b5c0")+[...Array(22)].map((_,i)=>l(`M${(i*37)%128} ${40+(i*23)%100}l-3 11`,"#dbe7f0",1.500)).join(""),
snow:()=>R(0,0,130,150,0,"#c3d3e2")+p("M0 108Q40 92 80 106T130 102V150H0Z","#fff")+p("M92 112l14-34 14 34z","#5d8a76")+p("M96 94l10-26 10 26z","#5d8a76")+[...Array(26)].map((_,i)=>c((i*41)%128,(i*29)%104,1.900,"#fff")).join(""),
night:()=>R(0,0,130,150,0,"#1f2a4d")+c(98,32,13,"#f7ecc0")+c(104,28,12,"#1f2a4d")+[...Array(18)].map((_,i)=>c((i*47)%126+2,(i*31)%96+4,1.300,"#fff")).join("")+p("M0 120h18v-20h16v20h14v-32h20v32h16v-14h20v14h26v30H0Z","#131b35")+[[24,106],[56,96],[62,108],[90,112]].map(q=>R(...q,4,5,0,"#f7c85c")).join(""),
aurora:()=>R(0,0,130,150,0,"#12203f")+l("M-4 62Q30 20 60 52T134 26","#4fd6a4",15,'opacity=".6"')+l("M-4 82Q34 44 66 72T134 48","#8f7be0",11,'opacity=".5"')+[...Array(16)].map((_,i)=>c((i*47)%126+2,(i*31)%96+4,1.300,"#fff")).join("")+p("M0 122Q44 98 84 116T130 110V150H0Z","#e4edf6")};
const ROOM={
rug:()=>el(300,424,214,34,"#c4795a")+el(300,424,182,27,"#e6b48c")+el(300,424,146,20,"#c4795a"),
garland:()=>{const y=x=>30+20*Math.abs(Math.sin(x*Math.PI/150));return l("M0 30"+[...Array(60)].map((_,i)=>`L${(i+1)*10} ${y((i+1)*10).toFixed(1)}`).join(""),"#4a3a30",2)+[...Array(20)].map((_,i)=>{const x=15+i*30;return c(x,y(x)+6,10,"#ffd76b",'opacity=".25"')+c(x,y(x)+6,5.500,"#ffd76b")}).join("")},
lamp:()=>R(530,250,6,150,2,"#5a4636")+el(533,402,26,7,"#5a4636")+p("M506 250L518 206H548L560 250Z","#f2c66a")+p("M506 250L470 400H596L560 250Z","#fff0b8",'opacity=".2"'),
plant:()=>p("M22 372H70L64 414H28Z","#b9653f")+[[46,300,-4],[24,318,-14],[68,316,14],[34,300,-8],[58,298,8]].map(([x,y,k])=>p(`M46 374Q${x-12} ${y+30} ${x} ${y}Q${x+14} ${y+30} 46 374Z`,k%4?"#5c8f64":"#7bab7c")).join(""),
poster:()=>R(236,82,76,100,3,"#fff8ea")+R(242,88,64,88,1,"#2f5d6b")+c(274,120,17,"#e9c46a")+p("M242 176V150Q258 134 274 150T306 146V176Z","#1d3c47")+l("M262 106q6 5 12 0M276 100q5 4 10 0","#fff",1.800),
beanbag:()=>p("M392 414Q376 334 446 326Q516 330 512 414Q452 430 392 414Z","#7a6ba8")+l("M446 328Q428 368 436 418M450 328Q480 364 476 418","#63558f",2.500),
cat:()=>p("M330 414Q326 374 352 372Q380 374 378 414Z","#d99a55")+c(344,366,16,"#d99a55")+p("M331 358l1-15 12 9zM347 351l11-9 1 15z","#d99a55")+l("M376 406Q400 404 394 380","#d99a55",7)+c(339,365,2,"#2f1f14")+c(350,365,2,"#2f1f14")+l("M342 371q3 3 5 0","#8a4b2a",1.600)+l("M352 384h16M354 394h16","#b9763a",3),
globe:()=>R(74,352,44,5,2,"#6b4a32")+R(93,340,6,13,0,"#6b4a32")+c(96,318,23,"#6ba3c4")+p("M82 306q10-10 18-2q2 10-8 12q-10 2-10-10zM100 322q12-4 14 4q-6 12-14 6z","#7fb07a")+l("M96 292A26 26 0 0 1 118 332","#a87a4a",3),
guitar:()=>`<g transform="rotate(9 560 330)">`+R(556,196,8,110,2,"#5a3a26")+R(552,184,16,16,3,"#3a261a")+el(560,318,21,19,"#c98a4b")+el(560,350,28,26,"#c98a4b")+c(560,330,8,"#4a2f1e")+R(550,354,20,4,1,"#4a2f1e")+l("M558 200V356M562 200V356","#efe6d6",.800)+"</g>",
telescope:()=>l("M186 404L206 330M228 404L208 330M208 406V330","#6b4a32",5)+`<g transform="rotate(-28 208 322)">`+R(168,312,72,18,5,"#39506e")+R(236,308,16,26,4,"#c9a24a")+R(156,316,14,10,3,"#c9a24a")+"</g>",
aquarium:()=>R(394,286,108,60,5,"#9fd3e0",'opacity=".9" stroke="#e8f4f7" stroke-width="3"')+R(396,334,104,11,2,"#d8bf8c")+l("M414 334Q408 320 416 310M486 334Q494 316 484 304","#4f8f6a",4)+p("M438 312q12-10 24 0q-12 10-24 0zM438 312l-9-6v12z","#ef8a4a")+p("M470 326q8-7 16 0q-8 7-16 0zM470 326l-6-4v8z","#f2c14e")+c(456,310,1.500,"#222"),
stars:()=>[[340,70],[372,96],[330,120],[214,66],[404,64],[222,206],[320,214]].map(([x,y])=>p(`M${x} ${y-9}l2.600 6 6.400.600-4.800 4.300 1.400 6.300-5.600-3.300-5.600 3.300 1.400-6.300-4.800-4.300 6.400-.600z`,"#f4d679")).join("")};
const KEEP={ // one keepsake per finished book, on the upper shelf
"nils-hel":["Белый гусь Мортен",x=>el(x,-13,15,10,"#fff")+l(`M${x+10} -18Q${x+17} -32 ${x+13} -39`,"#fff",7)+c(x+14,-40,5.500,"#fff")+p(`M${x+18} -41l9 2-9 3z`,"#ee8a2a")+c(x+15,-41,1.200,"#222")+l(`M${x-4} -3v3M${x+4} -3v3`,"#ee8a2a",2)],
"kurica-hel":["Чернушка",x=>el(x,-13,14,11,"#26222a")+p(`M${x-10} -16l-12-12 2 16z`,"#26222a")+c(x+11,-25,7,"#26222a")+p(`M${x+7} -31q2-7 5-3q3-5 5 1q3-1 1 4z`,"#c9423a")+p(`M${x+17} -26l7 2-7 3z`,"#e3a92b")+c(x+13,-26,1.300,"#fff")+l(`M${x-3} -2v2M${x+4} -2v2`,"#e3a92b",2)],
kashtanka:["Каштанка",x=>el(x,-13,15,9,"#a8512a")+c(x+13,-23,8,"#a8512a")+p(`M${x+7} -28l-1-10 8 6zM${x+15} -31l5-7 2 10z`,"#8a3b12")+el(x+20,-20,5,3.500,"#d98f5c")+c(x+15,-24,1.300,"#222")+l(`M${x-14} -15q-9-4-6-13`,"#a8512a",5)+l(`M${x-9} -6v6M${x+8} -6v6`,"#a8512a",4.500)],
pudel:["Арто, белый пудель",x=>c(x-8,-15,9,"#fff")+c(x+2,-16,10,"#fff")+c(x+13,-28,8,"#fff")+c(x+13,-36,6,"#fff")+el(x+20,-26,5,3.500,"#efe8dc")+c(x+24,-27,1.600,"#222")+c(x+15,-29,1.300,"#222")+l(`M${x-7} -8v8M${x+7} -8v8`,"#fff",4)+c(x-18,-26,4.500,"#fff")+l(`M${x+6} -21h12`,"#c9423a",3)],
slon:["Слон Томми",x=>el(x,-19,18,14,"#8d9aa8")+c(x+16,-25,10,"#8d9aa8")+el(x+10,-25,7,9,"#76838f")+l(`M${x+25} -23q6 8 1 17`,"#8d9aa8",5)+R(x-13,-10,8,10,2,"#8d9aa8")+R(x+5,-10,8,10,2,"#8d9aa8")+c(x+20,-28,1.400,"#222")+p(`M${x-12} -30h20l2 9h-24z`,"#c9423a")],
chuk:["Телеграмма и паровоз",x=>R(x-20,-22,27,14,3,"#1f5d7a")+R(x+5,-32,15,24,2,"#c9423a")+R(x+8,-28,9,8,1,"#fdf0c8")+R(x-15,-33,6,12,1,"#26222a")+[-13,0,13].map(d=>c(x+d,-5,5,"#26222a")+c(x+d,-5,2,"#e3a92b")).join("")],
tabakerka:["Музыкальная табакерка",x=>R(x-18,-18,36,18,3,"#a8771c")+p(`M${x-18} -18L${x-14} -38H${x+22}L${x+18} -18Z`,"#c99a3a")+R(x-13,-13,26,9,2,"#f7e3a8")+l(`M${x-4} -44v-9l7-2v8`,"#5a4636",1.800)+c(x-6,-44,2.400,"#5a4636")+c(x+1,-46,2.400,"#5a4636")],
cvetochek:["Аленький цветочек",x=>l(`M${x} -4V-26`,"#4f8f5a",2.500)+el(x+5,-14,5,2.500,"#4f8f5a")+[0,72,144,216,288].map(a=>c(x+5.500*Math.cos(a/57.3),-30+5.500*Math.sin(a/57.3),4.600,"#d3213c")).join("")+c(x,-30,3,"#ffd76b")+p(`M${x-14} 0V-32Q${x-14} -48 ${x} -48Q${x+14} -48 ${x+14} -32V0Z`,"#dff0f5",'opacity=".35" stroke="#fff" stroke-width="1.500"')+R(x-16,-4,32,4,1,"#6b4a32")],
"lyag-hel":["Лягушка на прутике",x=>l(`M${x-20} -36h40`,"#7a5230",3)+el(x,-18,10,13,"#5f9a3f")+c(x-5,-32,4.500,"#5f9a3f")+c(x+5,-32,4.500,"#5f9a3f")+c(x-5,-33,1.800,"#222")+c(x+5,-33,1.800,"#222")+el(x,-15,6,8,"#cfe3a0")+l(`M${x-7} -9q-8 3-5 9M${x+7} -9q8 3 5 9`,"#5f9a3f",4)]};
function room(e,books,read,girlOn=true){const [w,wd]=WALL[e.wall]||WALL.cream,on=new Set(e.room||[]),has=k=>on.has(k)?ROOM[k]():"";
let o=R(0,0,600,470,0,w)+[...Array(12)].map((_,i)=>R(i*50+24,0,2,372,0,wd,'opacity=".45"')).join("")+R(0,366,600,104,0,"#a67850")+[0,1,2].map(i=>R(0,388+i*28,600,2,0,"#8d6240")).join("")+R(0,358,600,10,0,"#f7efdf");
o+=`<svg x="66" y="92" width="130" height="150" viewBox="0 0 130 150">${(VIEW[e.view]||VIEW.day)()}</svg>`+`<rect x="62" y="88" width="138" height="158" fill="none" stroke="#fff8ea" stroke-width="8"/>`+l("M131 90V244M64 166H198","#fff8ea",4)+R(54,244,154,9,2,"#fff8ea");
o+=has("stars")+has("poster");
// bookcase: finished books stand here in their own colours
o+=R(338,166,236,8,2,"#6b4a32")+R(338,240,236,8,2,"#6b4a32");let x=346;for(const b of books.filter(read)){o+=R(x,190-(x%3)*5,15,50+(x%3)*5,2,b.spine)+R(x+3,202,9,3,0,"#fff",'opacity=".5"');x+=18}
if(x===346)o+=R(346,196,11,44,1,"#cbb791",'opacity=".5"')+R(360,202,11,38,1,"#cbb791",'opacity=".5"');
let k=356;const kept=books.filter(b=>read(b)&&KEEP[b.id]);const step=Math.min(52,212/Math.max(1,kept.length));kept.forEach(b=>{o+=`<g transform="translate(${k} 166) scale(${Math.min(1,step/46)})">${KEEP[b.id][1](0)}</g>`;k+=step});
o+=has("garland")+has("globe").replace(/^/,on.has("globe")?R(60,357,72,9,2,"#7a5638"):"")+has("plant")+(on.has("aquarium")?R(388,346,120,8,2,"#6b4a32")+R(396,354,8,50,0,"#6b4a32")+R(492,354,8,50,0,"#6b4a32"):"")+has("aquarium")+has("lamp")+has("rug")+has("telescope")+(on.has("aquarium")?"":has("beanbag"))+has("guitar")+has("cat");
if(girlOn)o+=el(284,424,46,8,"#3a2412",'opacity=".22"')+`<g transform="translate(184 106)">${girl(e)}</g>`;
return `<svg viewBox="0 0 600 470" role="img" aria-label="Мой уголок" style="width:100%;height:auto;display:block;border-radius:16px">${o}</svg>`}
// [category, id, name, chapters needed]; "acc" and "room" can hold several at once
const IT=[["hair","long","Длинные",0],["hair","bob","Каре",0],["hair","pony","Хвост",2],["hair","bun","Пучок",5],["hair","braids","Косы",8],["hair","curly","Кудри",12],
["hcol","brown","Каштановый",0],["hcol","black","Чёрный",0],["hcol","blond","Русый",0],["hcol","red","Рыжий",3],["hcol","rose","Пепельно-розовый",10],["hcol","blue","Синий",18],
["eyes","brown","Карие",0],["eyes","green","Зелёные",0],["eyes","blue","Голубые",0],["eyes","grey","Серые",0],
["skin","a","1",0],["skin","b","2",0],["skin","c","3",0],["skin","d","4",0],
["top","hoodie","Худи",0],["top","tee","Полосатая футболка",0],["top","knit","Вязаный свитер",3],["top","denim","Джинсовка",6],["top","varsity","Бомбер",11],["top","rain","Дождевик",16],["top","flannel","Клетчатая рубашка",22],["top","coat","Пальто",30],
["bot","jeans","Джинсы",0],["bot","black","Чёрные брюки",0],["bot","plaid","Клетчатая юбка",4],["bot","cargo","Карго",9],["bot","maxi","Длинная юбка",15],
["shoe","white","Белые кроссовки",0],["shoe","keds","Красные кеды",2],["shoe","boots","Ботинки",7],["shoe","wellies","Резиновые сапоги",13],
["acc","glasses","Очки",1],["acc","phones","Наушники",5],["acc","beanie","Шапка",8],["acc","scarf","Шарф",10],["acc","pack","Рюкзак",14],["acc","beret","Берет",20],
["bg","sun","Солнце",0],["bg","sky","Небо",0],["bg","mint","Мята",3],["bg","plum","Слива",9],["bg","star","Звёзды",17],
["room","rug","Ковёр",1],["room","garland","Гирлянда",2],["room","lamp","Лампа",3],["room","plant","Растение",4],["room","poster","Постер",6],["room","beanbag","Кресло-мешок",7],["room","cat","Кот",10],["room","globe","Глобус",12],["room","guitar","Гитара",15],["room","stars","Звёзды на стене",17],["room","telescope","Телескоп",19],["room","aquarium","Аквариум",25],
["view","day","День",0],["view","rain","Дождь",6],["view","snow","Снег",9],["view","night","Ночной город",13],["view","aurora","Северное сияние",28],
["wall","cream","Кремовые",0],["wall","sage","Шалфей",0],["wall","navy","Тёмно-синие",5],["wall","rose","Пыльная роза",8]];
const CAT=[["hair","Волосы"],["hcol","Цвет волос"],["eyes","Глаза"],["skin","Кожа"],["top","Верх"],["bot","Низ"],["shoe","Обувь"],["acc","Аксессуары"],["bg","Аватарка"],["room","Комната"],["view","Окно"],["wall","Стены"]];
const CROP={hair:"40 4 120 120",hcol:"48 6 104 104",eyes:"70 48 60 36",skin:"66 24 68 74",top:"46 88 108 108",bot:"44 170 112 142",shoe:"60 262 80 56",acc:"40 2 120 124"};
const DEF={hair:"long",hcol:"brown",eyes:"brown",skin:"a",top:"hoodie",bot:"jeans",shoe:"white",acc:[],bg:"sun",room:[],view:"day",wall:"cream"};
const RC={rug:"76 384 448 80",garland:"0 14 300 66",lamp:"466 196 134 220",plant:"4 290 86 130",poster:"226 74 96 116",beanbag:"372 316 160 114",cat:"318 336 86 86",globe:"60 286 74 78",guitar:"508 176 104 216",stars:"200 46 220 176",telescope:"144 270 120 142",aquarium:"386 278 124 76"};
function thumb(e,[k,id]){if(k==="bg")return avatar({...e,bg:id},64);if(k==="view")return `<svg viewBox="0 0 130 150">${VIEW[id]()}</svg>`;if(k==="wall")return `<span class="sw" style="background:${WALL[id][0]}"></span>`;if(k==="room")return `<svg viewBox="${RC[id]}">${ROOM[id]()}</svg>`;
const f={...e,[k]:k==="acc"?[id]:id};if(k==="hair"||k==="hcol")f.acc=[];if(k==="bot"||k==="shoe"){f.top="tee";f.acc=[]}if(k==="shoe")f.bot="jeans";if(k==="top")f.acc=[];return `<svg viewBox="${CROP[k]}">${girl(f)}</svg>`}
return {IT,CAT,DEF,KEEP,girl,avatar,room,thumb}})();
