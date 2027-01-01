(function(){
var s=document.getElementById('sig');if(!s)return;
var c=s.querySelector('canvas'),x=c.getContext('2d'),sl=s.querySelector('input'),say=s.querySelector('.say');
var still=matchMedia('(prefers-reduced-motion: reduce)').matches;
var N=14,COL=8,W,H,T,p=0,goal=still?1:0,seen=false,t0=0,raf=0,lastY=-1;
var said=['Content is filmed at your building.','Ads put that footage in front of renters.','Ads show what renters stop on. Content makes more of it.','Floor by floor, each one feeds the other.','A full floor is a row of lit windows.'];
var rnd=[];for(var i=0;i<N*COL;i++){var v=Math.sin(i*91.7)*4375.5;rnd.push(v-Math.floor(v))}
function size(){var r=c.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);W=r.width;H=r.height;c.width=W*d;c.height=H*d;x.setTransform(d,0,0,d,0,0);
  var phone=W<=800,top=phone?H*.34:H*.21,bot=H-(phone?150:170),h=bot-top,w=Math.min(h*.56,W*(phone?.62:.3));
  T={x:(W-w)/2,y:top,w:w,h:h,phone:phone,fh:h/N};draw(0)}
function scroll(){var r=s.getBoundingClientRect(),run=r.height-innerHeight;
  if(still||run<=0)return;var q=Math.max(0,Math.min(1,-r.top/(run*.9)));
  if(Math.abs(scrollY-lastY)>2){lastY=scrollY;goal=q;kick()}}
function kick(){if(!raf&&seen)raf=requestAnimationFrame(tick)}
function tick(now){raf=0;var d=Math.min(50,now-t0||16);t0=now;
  p=still?goal:p+(goal-p)*Math.min(1,d/140);if(Math.abs(goal-p)<.001)p=goal;
  draw(now);if(!still&&seen)raf=requestAnimationFrame(tick)}
function bez(a,b,c2,d,t){var u=1-t;return[u*u*u*a[0]+3*u*u*t*b[0]+3*u*t*t*c2[0]+t*t*t*d[0],u*u*u*a[1]+3*u*u*t*b[1]+3*u*t*t*c2[1]+t*t*t*d[1]]}
function stream(side,ty,col,now){var e=side<0?[T.x-6,ty]:[T.x+T.w+6,ty],el=s.querySelector(side<0?'.force.l':'.force.r'),o0=c.getBoundingClientRect(),r=el.getBoundingClientRect(),a,b,d;
  if(T.phone){a=[side<0?r.left-o0.left+8:r.right-o0.left-8,r.bottom-o0.top+12];b=[a[0],a[1]+(e[1]-a[1])*.6];d=[a[0],e[1]]}
  else{a=[side<0?r.left-o0.left+el.querySelector('b').offsetWidth+24:r.right-o0.left-el.querySelector('b').offsetWidth-24,r.top-o0.top+el.querySelector('b').offsetHeight*.55];b=[a[0]+(e[0]-a[0])*.55,a[1]];d=[a[0]+(e[0]-a[0])*.45,e[1]]}
  for(var k=0;k<3;k++){var o=(k-1)*(T.phone?5:10),A=T.phone?[a[0]+o,a[1]]:[a[0],a[1]+o],B=T.phone?[b[0]+o,b[1]]:[b[0],b[1]+o];
    x.beginPath();x.moveTo(A[0],A[1]);x.bezierCurveTo(B[0],B[1],d[0],d[1],e[0],e[1]);x.strokeStyle=col;x.globalAlpha=k==1?.55:.2;x.lineWidth=1;x.stroke();
    if(!still)for(var j=0;j<3;j++){var u=((now/2600)+j/3+k*.13)%1;for(var m=0;m<8;m++){var v=u-m*.012;if(v<0)break;var q=bez(A,B,d,e,v);x.globalAlpha=(1-m/8)*.9;x.fillStyle=col;x.fillRect(q[0]-1.5,q[1]-1.5,3,3)}}}
  x.globalAlpha=1}
function draw(now){if(!T)return;x.clearRect(0,0,W,H);
  var lv=p*N,cur=Math.min(N-1,Math.floor(lv)),f=Math.min(1,lv-cur),X=T.x,Y=T.y,w=T.w,fh=T.fh,base=Y+T.h;
  var gx=W/2,gy=base-lv*fh,g=x.createRadialGradient(gx,gy,0,gx,gy,w*1.5);g.addColorStop(0,'rgba(242,197,114,'+(.04+.13*p)+')');g.addColorStop(1,'rgba(242,197,114,0)');x.fillStyle=g;x.fillRect(0,0,W,H);
  /* mast, body, ground */
  x.fillStyle='#10172e';x.fillRect(X,Y,w,T.h);x.strokeStyle='rgba(232,228,218,.28)';x.lineWidth=1;x.strokeRect(X+.5,Y+.5,w-1,T.h-1);
  x.strokeRect(X+w*.18,Y-fh*.55,w*.64,fh*.55);x.beginPath();x.moveTo(W/2,Y-fh*.55);x.lineTo(W/2,Y-fh*1.5);x.moveTo(0,base+.5);x.lineTo(W,base+.5);x.stroke();
  var pad=w*.05,cw=(w-pad*2)/COL;
  for(var r=0;r<N;r++){var yy=base-(r+1)*fh;
    for(var k=0;k<COL;k++){var on=0;
      if(r<cur||lv>=N)on=1;else if(r==cur){var from=k<COL/2?k:COL-1-k;on=Math.max(0,Math.min(1,f*5.2-from))}
      var wx=X+pad+k*cw+cw*.12,wy=yy+fh*.2,ww=cw*.76,wh=fh*.62;
      x.fillStyle='#1c2542';x.fillRect(wx,wy,ww,wh);
      if(on){var full=r<cur||lv>=N;x.globalAlpha=on*(full?.62+.38*rnd[r*COL+k]:1);x.fillStyle=(!full&&k>=COL/2)?'#B9C8F0':'#F2C572';x.fillRect(wx,wy,ww,wh);x.globalAlpha=1}}
    x.fillStyle='rgba(232,228,218,.09)';x.fillRect(X,yy,w,1)}
  var ty=base-(Math.min(lv,N-.5))*fh;ty=Math.max(Y+fh/2,Math.min(base-fh/2,base-(cur+.5)*fh));
  if(lv<N){stream(-1,ty,'#F2C572',now);stream(1,ty,'#B9C8F0',now)}
  x.fillStyle='rgba(135,144,166,1)';x.font='550 11px OG, sans-serif';x.textAlign='center';if('letterSpacing'in x)x.letterSpacing='3px';
  x.fillText(lv>=N?'FULL':'FLOOR '+(cur+1)+' OF '+N,W/2,base+24);
  var i=p>=.985?4:Math.min(3,Math.floor(p*4));if(say.textContent!==said[i])say.textContent=said[i];
  if(document.activeElement!==sl)sl.value=Math.round(p*100)}
sl.addEventListener('input',function(){goal=sl.value/100;if(still)p=goal;kick()});
c.addEventListener('click',function(e){var y=e.clientY-c.getBoundingClientRect().top;goal=Math.max(0,Math.min(1,(T.y+T.h-y)/T.h+.5/N));kick()});
c.addEventListener('pointermove',function(e){if(e.pointerType!=='mouse'||!e.buttons)return;var y=e.clientY-c.getBoundingClientRect().top;goal=Math.max(0,Math.min(1,(T.y+T.h-y)/T.h));kick()});
new IntersectionObserver(function(en){seen=en[0].isIntersecting;kick()}).observe(s);
addEventListener('scroll',scroll,{passive:true});addEventListener('resize',size);
if(still)p=goal;size();scroll();document.fonts.ready.then(function(){draw(0)});
})();
