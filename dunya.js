/* İki yaka: Helsinki gecesinden İstanbul şafağına, canlı piksel panorama */
(function(){var ayY=0,ayW='';
var c=document.getElementById('dunya'),ek=c.getContext('2d',{alpha:false}),ust=document.createElement('canvas'),x=ust.getContext('2d',{alpha:false,willReadFrequently:true}),ux=x,az=matchMedia('(prefers-reduced-motion:reduce)').matches;
var S=3,W,H,hy,p=0,hedef=0,egX=0,gok,siyah,sonGok=-1,son=0;
var BAY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
var R=function(s){return function(){s=(s*16807)%2147483647;return s/2147483647;};};
var KEY=[[0,[7,10,34],[19,32,78],[52,84,128]],[.38,[20,15,54],[66,40,104],[140,78,128]],[.72,[54,42,104],[186,92,116],[248,170,110]],[1,[92,122,184],[242,176,142],[255,224,164]]];
function mix(a,b,t){return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];}
function renk(q,k){for(var i=1;i<KEY.length;i++)if(q<=KEY[i][0]){var a=KEY[i-1],b=KEY[i];return mix(a[k],b[k],(q-a[0])/(b[0]-a[0]));}return KEY[3][k];}
function rgb(a,o){return'rgba('+(a[0]|0)+','+(a[1]|0)+','+(a[2]|0)+','+(o===undefined?1:o)+')';}
function tuval(w,h){var k=document.createElement('canvas');k.width=w;k.height=h;return k;}
var Y=[],K=[],serp=[];
function boy(){W=c.width=ust.width=Math.ceil(innerWidth/S);H=c.height=ust.height=Math.ceil(innerHeight/S);kut=null;su=null;hy=Math.round(H*.63);gok=tuval(W,hy);gim=null;siyah=null;sonGok=-1;
 var r=R(41);Y=[];for(var i=0;i<W*H/330;i++)Y.push([r()*W|0,r()*hy*.8|0,r()*6.3,r()]);
 K=[];for(i=0;i<Math.min(150,W*.7);i++)K.push([r(),r(),.5+r(),r()*6.3]);cizSehir();}
/* gökyüzü: 13 kademe + Bayer noktalama */
var gim,g32,gx;
function cizGok(q){if(!gim){gx=gok.getContext('2d',{willReadFrequently:true});gim=gx.createImageData(W,hy);g32=new Uint32Array(gim.data.buffer);}
 var A=renk(q,1),B=renk(q,2),C=renk(q,3),N=13,pal=[];
 for(var i=0;i<=N;i++){var t=i/N,P=t<.55?mix(A,B,t/.55):mix(B,C,(t-.55)/.45);pal.push((255<<24|Math.round(P[2])<<16|Math.round(P[1])<<8|Math.round(P[0]))>>>0);}
 for(var y=0,o=0;y<hy;y++){var f=y/hy*N,b=f|0,k=(f-b)*16,p0=pal[Math.min(N,b)],p1=pal[Math.min(N,b+1)],z=(y&3)*4,d=[k>BAY[z]?p1:p0,k>BAY[z+1]?p1:p0,k>BAY[z+2]?p1:p0,k>BAY[z+3]?p1:p0];for(var X=0;X<W;X++)g32[o++]=d[X&3];}
 gx.putImageData(gim,0,0);sonGok=q;}
/* şehirler: maske + pencere + kar */
var sehir;
function cizSehir(){var G=Math.round(W*2.05)+140,h=Math.min(118,hy-14),m=tuval(G,h),w=tuval(G,h),s=tuval(G,h),u=tuval(G,h),a=m.getContext('2d'),b=w.getContext('2d'),k=s.getContext('2d'),z=u.getContext('2d'),r=R(23);
 a.fillStyle=z.fillStyle='#fff';k.fillStyle='#dce9ff';
 function kutu(X,w0,h0,kar,g){(g||a).fillRect(X|0,h-h0|0,w0,h0);if(kar){k.fillRect(X|0,h-h0-1|0,w0,2);}}
 function isik(X,Yy,o){b.fillStyle=o||(r()>.3?'#ffcf6b':'#ff9d55');b.fillRect(X|0,Yy|0,1,2);}
 function evler(X0,X1,mn,mx,kar,oran){for(var X=X0;X<X1;){var w0=7+r()*9|0,h0=mn+r()*(mx-mn)|0;kutu(X,w0,h0,kar);for(var i=2;i<w0-1;i+=3)for(var j=4;j<h0-3;j+=5)if(r()<oran)isik(X+i,h-h0+j);X+=w0+(r()>.7?1:0);}}
 /* uzak tepeler */
 for(var i=0;i<G;i++){var t=10+7*Math.sin(i*.021+1)+4*Math.sin(i*.053);z.fillRect(i,h-t,1,t);if(i>W*.72){var t2=(16+9*Math.sin(i*.017)+3*Math.sin(i*.07))*Math.min(1,(i-W*.72)/34);z.fillRect(i,h-t2,1,t2);}}
 /* HELSİNKİ */
 evler(-4,W*.4,9,22,true,.3);
 var nx=W*.05|0;kutu(nx,15,50,true);for(i=2;i<13;i+=4)for(var j=5;j<44;j+=5)if(r()<.16)isik(nx+i,h-50+j,'#8fa9d8');
 sehir={px:nx+10,py:9};
 var kx=W*.27|0;kutu(kx-13,27,14,true);kutu(kx-8,17,22,true);for(i=0;i<5;i++)a.fillRect(kx-7+i*3,h-27,1,5);kutu(kx-6,13,27,false);
 for(i=0;i<9;i++){var q=Math.round(Math.sqrt(1-Math.pow((8-i)/9,2))*7);a.fillRect(kx-q,h-36+i,q*2+1,1);if(i<4)k.fillRect(kx-q,h-36+i,q*2+1,1);}
 a.fillRect(kx,h-43,1,8);a.fillRect(kx-1,h-41,3,1);[-11,11].forEach(function(e){a.fillRect(kx+e-2,h-19,5,5);a.fillRect(kx+e-1,h-21,3,2);a.fillRect(kx+e,h-24,1,3);});
 /* KIZ KULESİ */
 var q0=W*.63|0;a.fillRect(q0-9,h-3,19,3);a.fillRect(q0-6,h-8,13,5);a.fillRect(q0-2,h-21,6,14);a.fillRect(q0-3,h-22,8,2);for(i=0;i<5;i++)a.fillRect(q0-2+(i/2|0),h-23-i,6-2*(i/2|0),1);a.fillRect(q0+1,h-32,1,5);isik(q0,h-17,'#ffe39b');isik(q0+3,h-6);isik(q0-4,h-6);
 /* İSTANBUL */
 var I=W*.86|0;evler(I,G,8,17,false,.42);evler(I+W*.4,G,13,24,false,.36);
 function cami(cx,b0,mn){a.fillRect(cx-b0*1.5,h-b0,b0*3,b0);for(var i=0;i<=b0;i++){var q=Math.sqrt(b0*b0-(b0-i)*(b0-i));a.fillRect(cx-q|0,h-b0*2+i-3,q*2+1|0,1);}a.fillRect(cx,h-b0*2-8,1,6);
  [-1,1].forEach(function(e){[.72,1.45].forEach(function(f){var u=b0*.42;for(var i=0;i<=u;i++){var q=Math.sqrt(u*u-(u-i)*(u-i));a.fillRect(cx+e*b0*f-q|0,h-b0-u+i|0,q*2+1|0,1);}});});
  mn.forEach(function(e){var M=cx+e*b0|0,mh=b0*2.9|0;a.fillRect(M,h-mh,2,mh);a.fillRect(M-1,h-mh*.66|0,4,1);a.fillRect(M-1,h-mh*.86|0,4,1);a.fillRect(M,h-mh-4,1,5);isik(M,h-mh*.86-2);});for(i=-b0;i<b0;i+=4)isik(cx+i,h-b0*.5);}
 cami(I+W*.27|0,15,[-1.75,-2.1,1.75,2.1]);cami(I+W*.86|0,10,[-1.8,1.8]);
 var gx=I+W*.58|0;a.fillRect(gx-5,h-37,11,37);a.fillRect(gx-6,h-39,13,3);for(i=0;i<12;i++)a.fillRect(gx-5+(i*.45|0),h-40-i,11-2*(i*.45|0),1);a.fillRect(gx,h-56,1,5);[-3,0,3].forEach(function(e){isik(gx+e,h-34);});isik(gx,h-24);isik(gx-2,h-14);
 sehir.m=m;sehir.w=w;sehir.k=s;sehir.u=u;sehir.h=h;sehir.t=-1;}
function boyaSehir(q){var a=[13,16,46],b=[36,22,66],d=[78,44,84];var on=q<.6?mix(a,b,q/.6):mix(b,d,(q-.6)/.4),ar=mix(renk(q,3),on,.55);
 [['m','mb',on],['u','ub',ar]].forEach(function(z){var k=sehir[z[1]]||tuval(sehir.m.width,sehir.h),g=k.getContext('2d');g.globalCompositeOperation='copy';g.drawImage(sehir[z[0]],0,0);g.globalCompositeOperation='source-in';g.fillStyle=rgb(z[2]);g.fillRect(0,0,k.width,k.height);sehir[z[1]]=k;});sehir.t=q;}
var kut,kt=-1;
function kutup(t,o){if(!kut){kut=tuval(W,hy);kt=-1;}if(Math.abs(t-kt)>.12){kt=t;var x=kut.getContext('2d');x.clearRect(0,0,W,hy);for(var X=0;X<W;X+=1){var e=X/W*6.3,b0=hy*.3+Math.sin(e*.9+t*.16)*hy*.1+Math.sin(e*2.3-t*.23)*hy*.045,g=(.45+.55*Math.sin(e*3.1+t*.5+Math.sin(e*7+t))),u=hy*(.16+.09*Math.sin(e*1.7+t*.3));if(g<.03)continue;
  for(var i=0;i<7;i++){var f=i/7,cl=f<.45?[92,255,190]:mix([92,220,255],[176,110,255],(f-.45)/.55);x.fillStyle=rgb(cl,g*(1-f)*(i?.26:.42));x.fillRect(X,b0-u*f-u/7|0,1,Math.ceil(u/7)+1);}}}}
var kay=[],halka=[],su,suP=-1;
var agir=0;
function kare(z){requestAnimationFrame(kare);if(document.hidden)return;var x=ux,hz=Math.abs(hedef-p)>.0008,ara=hz?(agir>9?46:agir>5?30:14):(agir>9?90:62);if(z-son<ara)return;var dt=Math.min(100,z-son),t0=performance.now();son=z;var t=az?3:z/1000;
 p+=(hedef-p)*(1-Math.exp(-dt/150));if(Math.abs(hedef-p)<.0008)p=hedef;
 if(Math.abs(p-sonGok)>.008||sonGok<0||(!hz&&p!==sonGok))cizGok(p);if(Math.abs(p-sehir.t)>.03||sehir.t<0)boyaSehir(p);
 x.drawImage(gok,0,0);
 var gece=Math.max(0,1-p*1.5);
 if(gece>0){Y.forEach(function(s){var a=gece*(.35+.65*Math.abs(Math.sin(t*(.5+s[3])+s[2])));x.fillStyle=rgb([255,250,230],a);x.fillRect(s[0],s[1],1,1);if(s[3]>.93&&a>.7){x.fillStyle=rgb([255,250,230],a*.4);x.fillRect(s[0]-1,s[1],3,1);x.fillRect(s[0],s[1]-1,1,3);}});
  x.globalCompositeOperation='lighter';var ko=Math.max(0,1-p*2.6);if(ko>0){kutup(t,ko);x.globalAlpha=ko;x.drawImage(kut,0,0);x.globalAlpha=1;}x.globalCompositeOperation='source-over';}
 /* ay iner, güneş doğar */
 if(!ayY||ayW!==innerWidth+'x'+innerHeight){var ck=document.querySelector('.clocks');ayW=innerWidth+'x'+innerHeight;ayY=ck?(ck.getBoundingClientRect().top+scrollY+26)/3:hy*.445;}var ax=W*.5,ay=ayY+hy*p*1.3;if(ay<hy+8){disk(ax,ay,7,[255,246,214]);x.drawImage(gok,ax-3|0,Math.max(0,ay-10|0),12,16,ax-3|0,Math.max(0,ay-10|0),0,0);x.fillStyle=rgb(renk(p,1),1);for(var i=-6;i<=6;i++){var q=Math.sqrt(36-i*i);x.fillRect(ax+4-q|0,ay-2+i|0,q*2|0,1);}}
 var g=Math.max(0,(p-.55)/.45);if(g>0){var gy=hy+15-g*hy*.36,gX=W*.36;[[34,.1],[25,.14],[18,.2]].forEach(function(u){x.fillStyle=rgb([255,214,140],u[1]*g);for(var i=-u[0];i<=u[0];i++){var q=Math.sqrt(u[0]*u[0]-i*i);x.fillRect(gX-q|0,gy+i|0,q*2|0,1);}});disk(gX,gy,12,[255,240,190]);}
 /* kayan yıldız */
 kay=kay.filter(function(k){k.n+=dt/50;for(var i=0;i<9;i++){x.fillStyle=rgb([255,248,220],(1-i/9)*(1-k.n/16));x.fillRect(k.x+(k.n-i*.6)*4*k.d|0,k.y+(k.n-i*.6)*2|0,2,1);}return k.n<16;});
 /* panorama */
 var pan=p*W*1.02+egX*3,T=hy-sehir.h;
 x.drawImage(sehir.ub,-pan*.62|0,T);
 x.drawImage(sehir.mb,-pan|0,T);x.globalAlpha=Math.max(.12,1-p*1.02);x.drawImage(sehir.w,-pan|0,T);x.globalAlpha=.85-p*.3;x.drawImage(sehir.k,-pan|0,T);x.globalAlpha=1;
 /* onun penceresi */
 var nX=sehir.px-pan|0,nY=hy-50+7;x.fillStyle=rgb([255,190,90],.22+.06*Math.sin(t*2));x.fillRect(nX-4,nY-3,9,9);x.fillStyle='#ffe08a';x.fillRect(nX-1,nY,3,3);
 /* iki yaka arasında gidip gelen ışıklar */
 var x0=nX,x1=W*1.13-pan;for(i=0;i<4;i++){var f=(t*.055+i/4)%1,yon=i%2,ff=yon?1-f:f,lX=x0+(x1-x0)*ff,lY=hy-46-Math.sin(f*3.1416)*26,a=Math.sin(f*3.1416);x.fillStyle=rgb(yon?[255,170,190]:[255,214,120],a*.25);x.fillRect(lX-2|0,lY-2|0,5,5);x.fillStyle=rgb(yon?[255,205,215]:[255,240,190],a);x.fillRect(lX|0,lY|0,1,1);x.fillRect((lX|0)-(yon?-2:2),lY+1|0,1,1);}
 /* deniz: üstün yansıması satır satır kayar */
 ek.drawImage(ust,0,0,W,hy,0,0,W,hy);
 for(i=0;i<H-hy;i++){var sy=hy-1-(i*.92|0);if(sy<0)sy=0;var d=Math.round(Math.sin(i*.55+t*2.1)*(1+i*.05)+Math.sin(i*.21-t*1.3)*1.4),n=1;
  ek.drawImage(ust,0,sy,W,1,d,hy+i,W,n);if(d<0)ek.drawImage(ust,W+d,sy,-d,1,W+d,hy+i,-d,1);else if(d>0)ek.drawImage(ust,0,sy,d,1,0,hy+i,d,1);}
 x=ek;
 if(!su||Math.abs(p-suP)>.01){suP=p;su=x.createLinearGradient(0,hy,0,H);su.addColorStop(0,rgb(mix([14,24,66],[120,70,110],p),.3));su.addColorStop(1,rgb(mix([6,9,30],[58,44,96],p),.9));}x.fillStyle=su;x.fillRect(0,hy,W,H-hy);
 x.fillStyle=rgb(renk(p,3),.55);x.fillRect(0,hy,W,1);
 var r=R(5);for(i=0;i<46;i++){var Yy=hy+3+r()*r()*(H-hy),Xx=(r()*W+Math.sin(t*.5+i)*5),l=2+(Yy-hy)*.07;x.fillStyle=rgb(mix([150,190,255],[255,214,170],p),.12+.25*Math.max(0,Math.sin(t*1.5+i*2)));x.fillRect(Xx|0,Yy|0,l|0,1);}
 halka=halka.filter(function(h){h.n+=1.4*dt/50;x.fillStyle=rgb([255,255,255],.6*(1-h.n/26));x.fillRect(h.x-h.n|0,h.y|0,3,1);x.fillRect(h.x+h.n-3|0,h.y|0,3,1);x.fillRect(h.x-h.n*.6|0,h.y-h.n*.2|0,h.n*1.2|0,1);x.fillRect(h.x-h.n*.6|0,h.y+h.n*.2|0,h.n*1.2|0,1);return h.n<26;});
 /* kar -> martı */
 var kar=Math.max(0,1-p*2.1);if(kar>0){x.fillStyle=rgb([255,255,255],.9*kar);K.forEach(function(k){var X=((k[0]*W+Math.sin(t*.7+k[3])*6-t*3*k[2])%W+W)%W,Yy=(k[1]*H+t*13*k[2])%H,b=k[2]>1.25?2:1;x.fillRect(X|0,Yy|0,b,b);});}
 var mr=Math.max(0,(p-.55)/.3);if(mr>0)for(i=0;i<5;i++){var X=((i*.23+t*.02*(1+i*.2))%1.2-.1)*W,Yy=hy*(.2+i*.09)+Math.sin(t+i*2)*3,k=Math.sin(t*5+i*3)>0?1:-1;x.fillStyle=rgb([255,250,240],Math.min(1,mr));x.fillRect(X|0,Yy|0,2,1);x.fillRect(X-2|0,Yy-k|0,2,1);x.fillRect(X+2|0,Yy-k|0,2,1);}
 agir+=(performance.now()-t0-agir)*.1;
}
function disk(X,Yy,r,cl){x.fillStyle=rgb(cl);for(var i=-r;i<=r;i++){var q=Math.sqrt(r*r-i*i);x.fillRect(X-q|0,Yy+i|0,q*2+1|0,1);}}
var w0=0;addEventListener('resize',function(){if(innerWidth!==w0||Math.abs(innerHeight-H*S)>140){w0=innerWidth;boy();}});w0=innerWidth;boy();requestAnimationFrame(kare);
function oran(){var m=document.documentElement.scrollHeight-innerHeight;hedef=m>0?Math.max(0,Math.min(1,scrollY/(m*.9))):0;if(az)p=hedef;}
addEventListener('scroll',oran,{passive:true});addEventListener('load',oran);oran();
addEventListener('pointermove',function(e){egX=(e.clientX/innerWidth-.5);},{passive:true});
document.addEventListener('pointerdown',function(e){if(e.target.closest('a,button,.ch,.g,.box,.lb'))return;var X=e.clientX/S,Yy=e.clientY/S;if(Yy<hy)kay.push({x:X,y:Yy,n:0,d:X>W/2?-1:1});else halka.push({x:X,y:Yy,n:1});});
window.DUNYA={p:function(){return p;}};
})();
