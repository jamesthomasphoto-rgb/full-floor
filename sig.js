/* Full Floor: the tower. Drawn once into layers; each frame only blits them, so it holds 60 fps on a phone. */
(function(){
var S=document.getElementById('sig');if(!S)return;
var cv=S.querySelector('canvas'),x=cv.getContext('2d'),sl=S.querySelector('input'),say=S.querySelector('.say'),num=S.querySelector('.num'),
 fl=S.querySelector('.feed.l'),fr=S.querySelector('.feed.r'),thumbs=S.querySelectorAll('.feed figure');
var still=matchMedia('(prefers-reduced-motion: reduce)').matches;
var said=['Content is filmed at your building.','Ads put that footage in front of renters.','Ads show what renters stop on.','Content makes more of it. Floor by floor.','A full floor is a row of lit windows.'];
function rand(n){var v=Math.sin(n*127.1+311.7)*43758.5453;return v-Math.floor(v)}
/* ---- geometry, in tower units: x from the centre line, y up from the ground ---- */
var floors=[],shafts=[];
function shaft(w,y,n,fh,bays,side){var s={w:w,y:y,n:n,fh:fh,bays:bays,side:side};shafts.push(s);
 for(var i=0;i<n;i++)floors.push({y:y+i*fh,h:fh,s:s,win:[]});return y+n*fh}
var Y=0;
floors.push({y:0,h:92,lobby:1,win:[]});floors.push({y:92,h:36,amen:1,win:[]});
Y=shaft(282,128,16,32,[2,4,2],36);var t1=Y;
Y=shaft(222,t1+18,10,31,[1,4,1],30);var t2=Y;
Y=shaft(162,t2+14,4,35,[1,2,1],24);var t3=Y;
floors.push({y:t3+10,h:62,crown:1,win:[]});
var TOP=t3+10+62,HT=TOP+118,WD=470,N=floors.length;
floors.forEach(function(f,fi){
 function add(a,y,w,h,o){var r={x:a,y:y,w:w,h:h,k:fi*31+f.win.length,o:o||{}};f.win.push(r)}
 if(f.lobby){for(var i=0;i<9;i++){var w=372/9;add(-186+i*w+2,f.y+6,w-4,66,{lobby:1,door:i==4})}}
 else if(f.amen){for(var i=0;i<12;i++){var w=336/12;add(-168+i*w+2,f.y+6,w-4,24,{amen:1})}}
 else if(f.crown){[-56,-18,20].forEach(function(a){add(a,f.y+4,36,50,{arch:1})})}
 else{var s=f.s,L=-s.w/2,side=s.bays[0],mid=s.bays[1],bw=s.w*.25,cw=s.w-bw*2,i;
  for(i=0;i<side;i++)add(L+5+i*(bw-7)/side,f.y+3,(bw-7)/side-3,s.fh-8,{bal:1});
  for(i=0;i<mid;i++)add(L+bw+3+i*(cw-6)/mid,f.y+3,(cw-6)/mid-2.4,s.fh-6,{mid:1});
  for(i=0;i<side;i++)add(L+s.w-bw+2+i*(bw-7)/side,f.y+3,(bw-7)/side-3,s.fh-8,{bal:1});
  var e=s.w/2;add(e+5,f.y+4,s.side*.36,s.fh-9,{ret:1});add(e+8+s.side*.44,f.y+4,s.side*.3,s.fh-9,{ret:1})}
});
/* ---- layers ---- */
var W,H,D,K,SX=1,CX,GY,bg,dark,lit,glow,comp,lp=-1,phone;
function mk(w,h){var c=document.createElement('canvas');c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return c}
function X(u){return CX+u*K*SX}function Yy(u){return GY-u*K}
function rect(g,a,b,w,h){g.fillRect(X(a),Yy(b+h),w*K*SX,h*K)}
function line(g,a,b,c,d,col,w){g.strokeStyle=col;g.lineWidth=w||1;g.beginPath();g.moveTo(X(a),Yy(b));g.lineTo(X(c),Yy(d));g.stroke()}
function grad(g,y0,y1,stops){var l=g.createLinearGradient(0,y0,0,y1);stops.forEach(function(s){l.addColorStop(s[0],s[1])});return l}
function winPath(g,r){var a=X(r.x),b=Yy(r.y+r.h),w=r.w*K*SX,h=r.h*K;g.beginPath();
 if(r.o.arch){g.moveTo(a,b+h);g.lineTo(a,b+w/2);g.arc(a+w/2,b+w/2,w/2,Math.PI,0);g.lineTo(a+w,b+h);g.closePath()}else g.rect(a,b,w,h)}
function drawBg(){var g=bg.getContext('2d');g.setTransform(D,0,0,D,0,0);var hz=GY;
 g.fillStyle=grad(g,0,hz,[[0,'#0e1311'],[.18,'#101a18'],[.48,'#1b2d2a'],[.7,'#33433b'],[.84,'#6d5c48'],[.93,'#a97f57'],[1,'#5d4a39']]);g.fillRect(0,0,W,hz);
 for(var i=0;i<90;i++){g.globalAlpha=.12+.4*rand(i+3);g.fillStyle='#f1ece0';var s=rand(i+7)<.08?1.6:1;g.fillRect(rand(i)*W,rand(i+99)*H*.42,s,s)}g.globalAlpha=1;
 [[.13,'rgba(54,58,48,.55)',60,1],[.07,'rgba(24,32,28,.92)',34,2]].forEach(function(l){var px=-10,n=l[3]*200;
  while(px<W){var w=(14+rand(n++)*36)*(phone?.7:1),h=(.25+Math.pow(rand(n++),2))*l[0]*H*.8;g.fillStyle=l[1];g.fillRect(px,hz-h,w,h);
   if(rand(n++)>.5){g.fillRect(px+w*.18,hz-h-6,w*.64,6);g.fillRect(px+w*.34,hz-h-11,w*.32,5);if(rand(n++)>.6)g.fillRect(px+w*.5,hz-h-26,1,15)}
   for(var q=0;q<w*h/240;q++){g.fillStyle='rgba(243,203,142,'+(.12+.3*rand(n++))+')';g.fillRect(px+2+rand(n++)*(w-5),hz-h+3+rand(n++)*(h-6),1.3,1.8)}
   px+=w+rand(n++)*l[2]}});
 g.fillStyle=grad(g,hz,H,[[0,'#27271f'],[.25,'#121715'],[1,'#0e1311']]);g.fillRect(0,hz,W,H-hz);
 for(var i=0;i<70;i++){g.fillStyle='rgba(241,236,224,'+(.03+.07*rand(i+40))+')';var yy=hz+3+Math.pow(rand(i+50),1.6)*(H-hz);g.fillRect(rand(i+60)*W,yy,8+rand(i+70)*50,1)}
 g.fillStyle='rgba(179,147,95,.55)';g.fillRect(0,hz-.5,W,1)}
function glass(g,r){winPath(g,r);var a=r.o.ret;
 g.fillStyle=grad(g,Yy(r.y+r.h),Yy(r.y),[[0,a?'#131c1a':'#2a3c3a'],[1,a?'#0e1413':'#15211f']]);g.fill();
 var v=rand(r.k);if(v>.7&&!a){g.fillStyle='rgba(169,140,104,'+(.06+.12*(v-.7))+')';g.fill()}
 /* the evening sky, caught diagonally in the glass */
 var c=(r.x+r.w/2)*.9+(r.y)*.34,band=Math.max(0,1-Math.abs(((c%420)+420)%420-170)/90);
 if(band>0){g.fillStyle='rgba(196,178,146,'+band*(a?.05:.15)+')';g.fill()}}
function body(g){
 var face=function(a,b,w,h,c1,c2){g.fillStyle=grad(g,Yy(b+h),Yy(b),[[0,c1],[1,c2]]);rect(g,a,b,w,h)};
 /* podium */
 face(-206,0,412,92,'#1e2723','#141b18');face(-176,92,352,36,'#1c2521','#18201d');face(206,0,22,86,'#101614','#0d1210');
 /* shafts and their returns */
 shafts.forEach(function(s){var e=s.w/2,h=s.n*s.fh;face(-e,s.y,s.w,h,'#1f2b27','#17201c');face(e,s.y-4,s.side,h,'#121a17','#0d1210')});
 face(-68,t3,136,14,'#1f2b27','#1a231f');face(-62,t3+10,124,62,'#222e29','#1a231f');face(62,t3+10,18,58,'#121a17','#101614');
 floors.forEach(function(f){f.win.forEach(function(r){glass(g,r)})})}
function trim(g,only){var br='rgba(196,164,112,',iv='rgba(241,236,224,';
 floors.forEach(function(f){if(only&&f!==only)return;
  if(f.s){var s=f.s,e=s.w/2,bw=s.w*.25,y=f.y;
   line(g,-e,y,e,y,br+'.62)',Math.max(1,1.1*K));line(g,e,y,e+s.side,y-3,br+'.3)');
   f.win.forEach(function(r){if(r.o.mid){line(g,r.x-1.2,y,r.x-1.2,y+s.fh,br+'.32)');line(g,r.x+r.w/2,r.y,r.x+r.w/2,r.y+r.h,'rgba(14,19,17,.5)');line(g,r.x,r.y+r.h*.8,r.x+r.w,r.y+r.h*.8,'rgba(14,19,17,.4)')}
     else if(r.o.bal){line(g,r.x+r.w/2,r.y,r.x+r.w/2,r.y+r.h,'rgba(14,19,17,.65)',Math.max(1,1.4*K))}});
   [-1,1].forEach(function(d){var a=d<0?-e-13:e-bw+2,b=d<0?-e+bw-2:e+13;
    g.fillStyle='#d9ceb4';g.globalAlpha=.6;rect(g,a,y-1.2,b-a,2.6);g.globalAlpha=1;
    line(g,a,y+10,b,y+10,iv+'.5)');for(var q=a;q<=b+.1;q+=(b-a)/14)line(g,q,y+1,q,y+10,iv+'.17)');
    g.fillStyle='rgba(8,11,10,.4)';rect(g,a+5,y-6,b-a-7,4.6)})}
  if(f.lobby){f.win.forEach(function(r){line(g,r.x-2,0,r.x-2,80,br+'.7)',Math.max(1,1.6*K));line(g,r.x,r.y+48,r.x+r.w,r.y+48,'rgba(14,19,17,.55)');
     if(r.o.door)line(g,r.x+r.w/2,r.y,r.x+r.w/2,r.y+48,'rgba(14,19,17,.8)')});
   line(g,186,0,186,80,br+'.7)',1.6*K);g.fillStyle='#b3935f';rect(g,-58,58,116,3.4);g.fillStyle='rgba(8,11,10,.5)';rect(g,-54,52,108,6);
   line(g,-42,61,-42,74,br+'.6)');line(g,42,61,42,74,br+'.6)')}
  if(f.amen)f.win.forEach(function(r){line(g,r.x+r.w/2,r.y,r.x+r.w/2,r.y+r.h,'rgba(14,19,17,.5)')});
  if(f.crown)f.win.forEach(function(r){line(g,r.x+r.w/2,r.y,r.x+r.w/2,r.y+r.h,'rgba(14,19,17,.6)');line(g,r.x,r.y+r.h-18,r.x+r.w,r.y+r.h-18,'rgba(14,19,17,.6)')})})}
function plant(g,a,y,s,k){for(var i=0;i<9;i++){g.fillStyle=i%2?'#1c2c22':'#101c16';g.beginPath();g.arc(X(a+(rand(k+i)-.5)*s*1.8),Yy(y+rand(k+i+9)*s),(1.6+rand(k+i+5)*s*.45)*K,0,7);g.fill()}}
function frameLines(g){var br='rgba(196,164,112,',iv='rgba(241,236,224,';
 trim(g);
 shafts.forEach(function(s){var e=s.w/2,h=s.y+s.n*s.fh,bw=s.w*.25;
  [-e,-e+bw,e-bw,e].forEach(function(a){line(g,a,s.y,a,h,br+'.85)',Math.max(1,1.5*K))});
  line(g,e+s.side,s.y-3,e+s.side,h-3,br+'.4)');line(g,e,h,e+s.side,h-3,br+'.6)');
  line(g,-e-3,h,e+3,h,'rgba(241,236,224,.85)',Math.max(1,2.4*K))});
 /* canopy roof lines, terraces, planting */
 [[-206,92,206],[-176,128,176]].forEach(function(l){line(g,l[0]-6,l[1],l[2]+6,l[1],iv+'.8)',Math.max(1,2.6*K))});
 line(g,206,86,228,84,br+'.6)');line(g,-206,0,-206,92,br+'.7)');line(g,206,0,206,92,br+'.7)');line(g,-176,92,-176,128,br+'.6)');line(g,176,92,176,128,br+'.6)');
 [[-164,128],[-156,128],[158,128],[168,128]].forEach(function(p,i){plant(g,p[0],p[1],11,i*20+1)});
 [[-128,t1],[118,t1],[134,t1],[-98,t2],[90,t2],[100,t2]].forEach(function(p,i){plant(g,p[0],p[1],9,i*30+7)});
 [[t1,141,111],[t2,111,81]].forEach(function(t){[-1,1].forEach(function(d){var a=d*t[1],b=d*t[2];line(g,a,t[0]+9,b,t[0]+9,iv+'.45)');for(var q=0;q<=6;q++){var u=a+(b-a)*q/6;line(g,u,t[0],u,t[0]+9,iv+'.2)')}})});
 /* crown: fins, cornice, spire */
 for(var i=0;i<=10;i++){var a=-62+i*12.4;line(g,a,t3+72,a,t3+86-Math.abs(i-5)*-1.6,br+'.8)')}
 line(g,-66,t3+72,66,t3+72,iv+'.85)',Math.max(1,2.6*K));line(g,-52,t3+94,52,t3+94,br+'.7)');line(g,-68,t3+10,68,t3+10,br+'.7)');
 line(g,0,TOP,0,HT,br+'1)',Math.max(1,1.3*K));line(g,-10,TOP+14,0,TOP+52,br+'.6)');line(g,10,TOP+14,0,TOP+52,br+'.6)');
 g.fillStyle='#f3cb8e';g.beginPath();g.arc(X(0),Yy(HT),Math.max(1.2,2*K),0,7);g.fill()}
var TONE=[['#f9d9a4','#c28847'],['#f8c983','#a96c33'],['#f8e4c0','#c29862'],['#ecb572','#86532a'],['#f3dfc2','#ae8b63'],['#ffd59a','#b97a3d'],['#b98a55','#533619'],['#d79c5c','#6e4422'],['#93a39a','#3d4a44'],['#c58b52','#5a381c']];
function room(g,r){var k=r.k,a=X(r.x),b=Yy(r.y+r.h),w=r.w*K*SX,h=r.h*K,t=TONE[Math.floor(rand(k+1)*(r.o.lobby||r.o.amen||r.o.arch?3:10))],q=rand(k+2),o=r.o;
 g.save();winPath(g,r);g.clip();g.fillStyle=grad(g,b,b+h,[[0,t[0]],[1,t[1]]]);g.fillRect(a,b,w,h);
 function F(c,px,py,pw,ph){g.fillStyle=c;g.fillRect(a+px*w,b+py*h,pw*w,ph*h)}
 function dot(px,py,rr,c){g.fillStyle=c;g.beginPath();g.arc(a+px*w,b+py*h,rr,0,7);g.fill()}
 function halo(px,py,rr){var l=g.createRadialGradient(a+px*w,b+py*h,0,a+px*w,b+py*h,rr);l.addColorStop(0,'rgba(255,244,214,.82)');l.addColorStop(1,'rgba(255,230,180,0)');g.fillStyle=l;g.fillRect(a,b,w,h)}
 if(!o.lobby&&!o.amen&&!o.arch&&rand(k+12)<.09){for(var i=0;i<1;i+=.13){F('rgba(60,32,12,.28)',i,0,.055,1)}F('rgba(40,22,8,.2)',0,0,1,1);g.restore();return}
 F('rgba(70,40,18,.35)',0,.82,1,.2);F('rgba(255,250,235,.5)',0,0,1,.07);
 var v=o.lobby?7:o.amen?3:Math.floor(q*7);
 if(v==0){halo(.3,.4,h*.55);F('#5a3a1e',.29,.45,.03,.4);F('#fff3da',.2,.34,.22,.13);F('rgba(70,42,22,.75)',.5,.66,.42,.18)}
 if(v==1){F('#5a3a1e',.54,0,.025,.28);halo(.55,.33,h*.4);dot(.55,.31,Math.max(1,w*.07),'#fff6e2');F('rgba(74,44,22,.75)',.3,.68,.5,.06);F('rgba(74,44,22,.75)',.38,.74,.04,.14);F('rgba(74,44,22,.75)',.68,.74,.04,.14)}
 if(v==2){F('rgba(96,60,32,.55)',.34,.18,.3,.28);F('rgba(255,238,204,.65)',.39,.23,.2,.18);F('rgba(66,38,20,.85)',.14,.62,.64,.22);F('rgba(66,38,20,.85)',.14,.52,.12,.16)}
 if(v==3){halo(.75,.35,h*.4);for(var i=0;i<7;i++)dot(.22+(rand(k+i+20)-.5)*.24,.5+(rand(k+i+30)-.5)*.28,w*.075,'rgba(44,52,30,.85)');F('#5c3c22',.17,.66,.1,.2)}
 if(v==4){for(var i=0;i<3;i++){F('rgba(82,50,26,.65)',.46,.24+i*.18,.46,.035);for(var j=0;j<4;j++)F('rgba(96,58,30,.6)',.5+j*.1,.16+i*.18+rand(k+j+i)*.03,.05,.08)}}
 if(v==7){F('rgba(110,70,36,.45)',0,.2,1,.03);halo(.5,.14,h*.35);dot(.5,.12,Math.max(1,w*.06),'#fff6e2');if(rand(k+8)>.5)F('rgba(76,46,24,.8)',.16,.72,.68,.14);else for(var i=0;i<5;i++)dot(.5+(rand(k+i)-.5)*.5,.58+(rand(k+i+4)-.5)*.2,w*.09,'rgba(52,56,32,.8)')}
 if(!o.lobby&&!o.amen&&!o.ret){var c=rand(k+3),cw=.14+rand(k+4)*.2;
  var curtain=function(px,pw){F('rgba(150,104,66,.78)',px,0,pw,1);for(var i=0;i<pw;i+=.07)F('rgba(255,236,200,.28)',px+i,0,.028,1)};
  if(c>.34)curtain(0,cw);if(c>.6)curtain(1-cw*.8,cw*.8);if(c<.07){F('rgba(255,244,222,.5)',0,0,1,1);for(var i=0;i<1;i+=.14)F('rgba(150,104,66,.2)',i,0,.05,1)}}
 /* people */
 var person=function(px,s,sit){var hh=h*s,cx=a+px*w,base=b+h*(sit?.9:.98);g.fillStyle='#3a220f';
  g.beginPath();g.arc(cx,base-hh*.86,hh*.12,0,7);g.fill();g.beginPath();g.moveTo(cx-hh*.2,base);g.quadraticCurveTo(cx-hh*.23,base-hh*.72,cx,base-hh*.72);g.quadraticCurveTo(cx+hh*.23,base-hh*.72,cx+hh*.17,base);g.fill()};
 var p=rand(k+5);
 if(!o.ret&&(o.lobby?(p<.4):(p<.085))){person(.5+rand(k+6)*.22,o.lobby?.5:.74,0);if(rand(k+7)>.62)person(.24+rand(k+9)*.1,o.lobby?.46:.62,0)}
 if(o.ret){F('rgba(30,18,8,.34)',0,0,1,1)}
 if(o.bal){F('rgba(60,36,18,.35)',0,0,.05,1)}
 g.restore()}
function build(){D=Math.min(devicePixelRatio||1,2);var r=cv.getBoundingClientRect();W=r.width;H=r.height;cv.width=W*D;cv.height=H*D;phone=W<=820;
 var top=phone?128:30,bot=phone?236:104;GY=H-bot;K=Math.min((GY-top)/(HT+6),W*(phone?.8:.42)/WD);SX=phone?1.12:1.24;CX=W/2-K*SX*10;
 bg=mk(W*D,H*D);dark=mk(W*D,H*D);lit=mk(W*D,H*D);comp=mk(W*D,H*D);
 drawBg();
 var g=dark.getContext('2d');g.setTransform(D,0,0,D,0,0);body(g);frameLines(g);
 g=lit.getContext('2d');g.setTransform(D,0,0,D,0,0);floors.forEach(function(f){f.win.forEach(function(w){room(g,w)})});
 /* mullions and rails go back over the rooms, only where a room is */
 g.globalCompositeOperation='source-atop';trim(g);
 shafts.forEach(function(s){var e=s.w/2,bw=s.w*.25;[-e,-e+bw,e-bw,e].forEach(function(a){line(g,a,s.y,a,s.y+s.n*s.fh,'rgba(70,48,24,.9)',Math.max(1,1.5*K))})});
 g.globalCompositeOperation='source-over';
 var s1=mk(W*D/6,H*D/6),s2=mk(W*D/18,H*D/18);glow=mk(W*D/6,H*D/6);
 s1.getContext('2d').drawImage(lit,0,0,s1.width,s1.height);s2.getContext('2d').drawImage(s1,0,0,s2.width,s2.height);
 var q=glow.getContext('2d');q.imageSmoothingQuality='high';q.drawImage(s2,0,0,glow.width,glow.height);q.globalAlpha=.5;q.drawImage(s1,0,0,glow.width,glow.height);
 lp=-1}
/* compose the tower for a level of light (only when it changes) */
function compose(lv){var g=comp.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,comp.width,comp.height);g.drawImage(dark,0,0);
 var cur=Math.floor(lv),fr=lv-cur,strips=[];
 floors.forEach(function(f,i){if(i>cur)return;var a=Math.max(0,Math.floor(Yy(f.y+f.h)*D)-1),b=Math.min(comp.height,Math.ceil(Yy(f.y)*D)),h=b-a;if(h<1)return;
  if(i<cur){g.drawImage(lit,0,a,lit.width,h,0,a,lit.width,h);strips.push([a,h,1])}
  else if(fr>0){var n=f.win.length;f.win.forEach(function(r,j){var order=rand(r.k+11)*.6+ (Math.abs(r.x+r.w/2)/260)*.4,on=Math.max(0,Math.min(1,(fr*1.25-order)*5));
     if(!on)return;var sx=Math.floor(X(r.x)*D),sy=Math.floor(Yy(r.y+r.h)*D),sw=Math.ceil(r.w*K*SX*D),sh=Math.ceil(r.h*K*D);g.globalAlpha=on;g.drawImage(lit,sx,sy,sw,sh,sx,sy,sw,sh)});g.globalAlpha=1;strips.push([a,h,fr])}});
 g.globalCompositeOperation='lighter';
 strips.forEach(function(s){g.globalAlpha=.36*s[2];g.drawImage(glow,0,s[0]/6,glow.width,s[1]/6,0,s[0],comp.width,s[1])});
 g.globalAlpha=1;g.globalCompositeOperation='source-over'}
function bez(a,b,c,d,t){var u=1-t;return[u*u*u*a[0]+3*u*u*t*b[0]+3*u*t*t*c[0]+t*t*t*d[0],u*u*u*a[1]+3*u*u*t*b[1]+3*u*t*t*c[1]+t*t*t*d[1]]}
function feed(side,lv,now){var el=side<0?fl:fr,o=cv.getBoundingClientRect(),r=el.querySelector('.port').getBoundingClientRect(),f=floors[Math.min(N-1,Math.floor(lv))],
 half=f.lobby?206:f.amen?176:f.crown?64:f.s.w/2+(side>0?f.s.side:12),e=[X(side*half+side*6),Yy(f.y+f.h/2)],a,b,c;
 a=[r.left-o.left,r.top-o.top];
 if(phone){a[0]+=r.width/2;b=[a[0],a[1]-(a[1]-e[1])*.55];c=[a[0],e[1]]}else{b=[a[0]+(e[0]-a[0])*.55,a[1]];c=[a[0]+(e[0]-a[0])*.4,e[1]]}
 x.strokeStyle='rgba(206,176,124,.8)';x.lineWidth=1;
 for(var i=-1;i<2;i++){x.globalAlpha=i?.22:.75;x.beginPath();x.moveTo(a[0],a[1]);x.bezierCurveTo(b[0]+(phone?i*10:0),b[1]+(phone?0:i*16),c[0],c[1],e[0],e[1]);x.stroke()}
 x.globalAlpha=1;x.fillStyle='#b3935f';x.beginPath();x.arc(a[0],a[1],2.5,0,7);x.arc(e[0],e[1],2.5,0,7);x.fill();
 if(!still)for(var j=0;j<3;j++){var u=(now/3400+j/3+(side>0?.17:0))%1;for(var m=0;m<12;m++){var v=u-m*.008;if(v<0)break;var p=bez(a,b,c,e,v);x.globalAlpha=(1-m/12)*(1-m/12);x.fillStyle='#ffe2ad';x.beginPath();x.arc(p[0],p[1],m?1.2:2.1,0,7);x.fill()}}
 x.globalAlpha=1}
var p=0,goal=still?1:0,seen=false,raf=0,t0=0,lastY=-1e9,idx=-1;
function draw(now){if(!dark)return;
 var lv=1+p*(N-1);if(p>.995)lv=N;if(Math.abs(lv-lp)>.004||lp<0){compose(lv);lp=lv}
 x.setTransform(1,0,0,1,0,0);x.drawImage(bg,0,0);
 var hz=Math.round(GY*D),rh=Math.min(comp.height-hz,Math.round((phone?46:96)*D)),sl_=Math.max(2,Math.round(3*D));
 for(var i=0;i<rh;i+=sl_){x.globalAlpha=.34*(1-i/rh);var dx=Math.sin(i*.31+(still?0:now/700))*(1+i/rh*5)*D;x.drawImage(comp,0,hz-i*2.4-sl_,comp.width,sl_,dx,hz+i,comp.width,sl_)}
 x.globalAlpha=1;x.setTransform(D,0,0,D,0,0);
 var halo=x.createRadialGradient(CX,Yy(HT*.4),0,CX,Yy(HT*.4),HT*K*.62);halo.addColorStop(0,'rgba(243,190,120,'+(.03+.15*p)+')');halo.addColorStop(1,'rgba(243,190,120,0)');x.fillStyle=halo;x.fillRect(0,0,W,H);
 x.drawImage(comp,0,0,W,H);
 if(lv<N){feed(-1,lv,now);feed(1,lv,now)}
 var i2=p>=.985?4:Math.min(3,Math.floor(p*4));if(i2!==idx){idx=i2;say.textContent=said[i2];thumbs.forEach(function(t){t.classList.toggle('on',+t.dataset.i===i2%3)});S.classList.toggle('done',i2===4)}
 var n=lv>=N?'Full':('0'+(Math.floor(lv)+1)).slice(-2);if(num.textContent!==n)num.textContent=n;
 if(document.activeElement!==sl)sl.value=Math.round(p*100)}
function tick(now){raf=0;var d=Math.min(50,now-t0||16);t0=now;p=still?goal:p+(goal-p)*Math.min(1,d/160);if(Math.abs(goal-p)<.0008)p=goal;draw(now);if(!still&&seen&&!document.hidden)kick()}
function kick(){if(!raf&&seen)raf=requestAnimationFrame(tick)}
function scroll(){var r=S.getBoundingClientRect(),run=r.height-innerHeight;if(still||run<=0)return;
 if(Math.abs(scrollY-lastY)>2){lastY=scrollY;goal=Math.max(0,Math.min(1,-r.top/(run*.86)));kick()}}
sl.addEventListener('input',function(){goal=sl.value/100;if(still)p=goal;kick()});
new IntersectionObserver(function(en){seen=en[0].isIntersecting;kick()}).observe(S);
document.addEventListener('visibilitychange',kick);
addEventListener('scroll',scroll,{passive:true});
var rw=0,rh0=0,to;addEventListener('resize',function(){clearTimeout(to);to=setTimeout(function(){if(cv.clientWidth!==rw||Math.abs(cv.clientHeight-rh0)>90){start()}},150)});
function start(){rw=cv.clientWidth;rh0=cv.clientHeight;build();draw(performance.now());kick()}
if(still)p=goal;start();scroll();
})();
