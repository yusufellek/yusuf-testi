/* Ortak katman: sayfalar arası piksel geçişi + bölüm atmosferi */
(function(){
var az=matchMedia('(prefers-reduced-motion:reduce)').matches,bolum=document.documentElement.dataset.b||'';
var rnd=function(s){return function(){s=(s*16807)%2147483647;return s/2147483647;};};
/* --- geçiş: ekran bloklarla kapanır, yeni sayfada açılır --- */
var g,gx,CW=14,CH,sira;
function kur(){if(g)return;g=document.createElement('canvas');g.id='gecis';CH=Math.ceil(CW*innerHeight/innerWidth);if(innerWidth>innerHeight){CH=14;CW=Math.ceil(CH*innerWidth/innerHeight);}g.width=CW;g.height=CH;gx=g.getContext('2d');document.documentElement.appendChild(g);
 var r=rnd(77);sira=[];for(var i=0;i<CW*CH;i++){var x=i%CW,y=i/CW|0;sira.push(Math.hypot(x-CW/2,(y-CH/2))/Math.hypot(CW/2,CH/2)*.7+r()*.3);}}
function boya(p){gx.clearRect(0,0,CW,CH);for(var i=0;i<sira.length;i++)if(sira[i]>1-p){gx.fillStyle=sira[i]>1-p+.1?'#0d0b1a':'#ffcf5c';gx.fillRect(i%CW,i/CW|0,1,1);}}
function oyna(kapa,son){kur();var t0=performance.now(),d=az?1:420;(function f(n){var p=Math.min(1,Math.max(0,(n-t0)/d));boya(kapa?p*1.12:(1-p)*1.12);if(p<1)requestAnimationFrame(f);else{if(!kapa){g.remove();g=null;}son&&son();}})(t0);}
function ac(){if(sessionStorage.getItem('gecis')){sessionStorage.removeItem('gecis');oyna(false);}}
try{ac();}catch(e){}
addEventListener('pageshow',function(e){if(e.persisted&&g){g.remove();g=null;}});
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a||a.target||a.download||e.defaultPrevented||e.metaKey||e.ctrlKey||a.origin!==location.origin&&location.protocol!=='file:')return;
 var h=a.getAttribute('href');if(!/^[\w-]+\.html/.test(h))return;e.preventDefault();try{sessionStorage.setItem('gecis','1');}catch(x){}oyna(true,function(){location.href=h;});});
/* --- atmosfer --- */
var tur={hafta1:'marti',hafta2:'',hafta3:'toz',hafta5:'',hafta6:'kor',hafta7:'yaprak',hafta8:'seker',portre:'yaprak',beraat:'toz'}[bolum];
if(!tur||az)return;
addEventListener('DOMContentLoaded',function(){
 var c=document.createElement('canvas'),x=c.getContext('2d'),W,H,P=[],r=rnd(9);c.id='efekt';document.body.appendChild(c);
 function boy(){W=c.width=Math.ceil(innerWidth/3);H=c.height=Math.ceil(innerHeight/3);}boy();addEventListener('resize',boy);
 var n={marti:4,toz:26,kor:30,yaprak:20,seker:38}[tur];for(var i=0;i<n;i++)P.push({x:r(),y:r(),v:.4+r()*.8,f:r()*6.3,k:i%5});
 var kart=document.getElementById('card'),giris=document.getElementById('intro'),son=0;
 (function f(t){requestAnimationFrame(f);if(t-son<50||document.hidden)return;son=t;t/=1000;
  var gor=1;if(kart)gor=kart.classList.contains('gone')||!kart.offsetParent&&kart.offsetHeight===0?0:1;if(giris&&giris.classList.contains('gone'))gor=0;c.style.opacity=gor;if(!gor)return;
  x.clearRect(0,0,W,H);
  P.forEach(function(p){var X,Y;
   if(tur==='marti'){X=((p.x+t*.018*p.v)%1.2-.1)*W;Y=H*(.05+p.y*.14)+Math.sin(t+p.f)*3;var k=Math.sin(t*5*p.v+p.f)>0?1:-1;x.fillStyle='#fff8e8';x.fillRect(X|0,Y|0,2,1);x.fillRect((X|0)-2,(Y|0)-k,2,1);x.fillRect((X|0)+2,(Y|0)-k,2,1);}
   else if(tur==='toz'){X=(p.x*W+Math.sin(t*.4+p.f)*7);Y=((p.y-t*.012*p.v)%1+1)%1*H;x.fillStyle='rgba(255,226,160,'+(.25+.3*Math.sin(t*1.4+p.f))+')';x.fillRect(X|0,Y|0,1,1);}
   else if(tur==='kor'){X=p.x*W+Math.sin(t*.7+p.f)*8;Y=((p.y-t*.03*p.v)%1+1)%1*H;var a=.35+.55*Math.max(0,Math.sin(t*2+p.f));x.fillStyle='rgba(255,196,84,'+a+')';x.fillRect(X|0,Y|0,1,1);x.fillStyle='rgba(255,150,60,'+a*.25+')';x.fillRect((X|0)-1,(Y|0)-1,3,3);}
   else if(tur==='yaprak'){X=(p.x*W+t*3*p.v+Math.sin(t+p.f)*9)%(W+6);Y=((p.y+t*.045*p.v)%1)*(H+6)-3;x.fillStyle=['#ffe9ee','#ffc2cf','#fff','#f59ab0','#ffd9b8'][p.k];var w=Math.sin(t*3+p.f)>0?2:1;x.fillRect(X|0,Y|0,w,3-w);x.fillRect((X|0)+w-1,(Y|0)+1,1,1);}
   else{X=p.x*W+Math.sin(t+p.f)*3;Y=((p.y+t*.07*p.v)%1)*(H+6)-3;x.fillStyle=['#ffcf5c','#ff8fb0','#8fe3ff','#fff3d9','#b6f09c'][p.k];if(Math.sin(t*2+p.f)>0)x.fillRect(X|0,Y|0,3,1);else x.fillRect(X|0,Y|0,1,3);}
  });
 })(0);
});
})();
