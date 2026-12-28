/* Zipper intro. Manual mode for SPA: call ZipperIntro.play() after login. */
(function () {
  'use strict';
  var KEY = 'zipperIntroSeen:v1', SPEED = 1.4, tag = document.currentScript;
  var K = [[0,0],[.5,0],[.8,.12],[1.07,.5],[1.47,1.1],[1.73,1.55],[2.15,2.3]];
  function travel(t) {
    var n=K.length,i=0;if(t>=K[n-1][0])return K[n-1][1];
    while(t>K[i+1][0])i++;
    function slope(j){if(j===0||j===n-1)return 0;var a=(K[j][1]-K[j-1][1])/(K[j][0]-K[j-1][0]),b=(K[j+1][1]-K[j][1])/(K[j+1][0]-K[j][0]);return a*b>0?2*a*b/(a+b):0;}
    var h=K[i+1][0]-K[i][0],u=(t-K[i][0])/h,u2=u*u,u3=u2*u;
    return (2*u3-3*u2+1)*K[i][1]+(u3-2*u2+u)*h*slope(i)+(-2*u3+3*u2)*K[i+1][1]+(u3-u2)*h*slope(i+1);
  }
  var CSS='#zi-root{position:fixed;inset:0;z-index:2147483647;overflow:hidden;cursor:pointer;touch-action:none}#zi-root svg{display:block;width:100%;height:100%;max-width:none;max-height:none}#zi-root.zi-fade{background:#1d1d1f;cursor:default;transition:opacity .35s;pointer-events:none}';
  var SVG='<svg aria-hidden="true" focusable="false"><defs><pattern id="zi-twill" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#232325"/><path d="M-1 1L1-1M0 6L6 0M5 7L7 5" stroke="#333236" stroke-width="1.4"/><path d="M0 3L3 0M3 6L6 3" stroke="#19191b"/></pattern><linearGradient id="zi-light"><stop stop-color="#000" stop-opacity=".45"/><stop offset=".3" stop-color="#d9c5a0" stop-opacity=".07"/><stop offset=".5" stop-color="#000" stop-opacity=".2"/><stop offset=".7" stop-color="#d9c5a0" stop-opacity=".07"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></linearGradient><linearGradient id="zi-lining" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#6f5e40"/><stop offset=".45" stop-color="#c8b28a"/><stop offset="1" stop-color="#4b402e"/></linearGradient><linearGradient id="zi-metal" x1="0" y1="0" x2="1" y2=".25"><stop stop-color="#6d5c3b"/><stop offset=".35" stop-color="#f6ead0"/><stop offset=".55" stop-color="#b59a65"/><stop offset=".8" stop-color="#e3d0a6"/><stop offset="1" stop-color="#554628"/></linearGradient><g id="zi-tooth"><path d="M-4-3.6H3L4-4.4Q8-4.4 8 0T4 4.4L3 3.6H-4Z" fill="url(#zi-metal)" stroke="#2a2418" stroke-width=".7"/><path d="M-2-1.8H5" stroke="#fff6dd" stroke-opacity=".75"/></g><clipPath id="zi-cl"><path/></clipPath><clipPath id="zi-cr"><path/></clipPath></defs><g class="zi-shadow" fill="none" stroke="#000" stroke-linejoin="round"><path stroke-width="44" opacity=".14"/><path stroke-width="22" opacity=".22"/></g>'+['l','r'].map(function(s){return '<g clip-path="url(#zi-c'+s+')"><rect width="100%" height="100%" fill="url(#zi-twill)"/><rect width="100%" height="100%" fill="url(#zi-light)"/></g><g class="zi-'+s+'" fill="none" stroke-linejoin="round"><path fill="url(#zi-lining)"/><path stroke="#000" stroke-opacity=".5" stroke-width="5"/><path stroke="#111113" stroke-width="9"/><path stroke="#c6ac7c" stroke-width="1.3" stroke-dasharray="7 4"/></g>';}).join('')+'<g class="zi-teeth"></g><g class="zi-slider"><path d="M-17-24Q0-31 17-24L11 20Q0 27-11 20Z" fill="url(#zi-metal)" stroke="#2a2418"/><path d="M-11-19Q0-23 11-19L7 15Q0 19-7 15Z" fill="none" stroke="#fff4d6" stroke-opacity=".6"/><g class="zi-pull"><rect x="-5" y="-16" width="10" height="22" rx="4" fill="url(#zi-metal)" stroke="#2a2418"/><path fill-rule="evenodd" d="M-6 2H6L12 56Q12 66 0 66T-12 56ZM-5 46Q-5 58 0 58T5 46L3 22H-3Z" fill="url(#zi-metal)" stroke="#2a2418"/></g></g></svg>';
  function play(force){
    if(document.getElementById('zi-root'))return;
    try{if(!force&&localStorage.getItem(KEY))return;localStorage.setItem(KEY,'1');}catch(e){}
    var root=document.createElement('div'),style=document.createElement('style');style.textContent=CSS;root.id='zi-root';var raf=0,guard=0;
    function done(){cancelAnimationFrame(raf);clearTimeout(guard);root.remove();style.remove();removeEventListener('keydown',done,true);}
    document.documentElement.append(style,root);
    if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches){root.className='zi-fade';setTimeout(function(){root.style.opacity=0;},150);setTimeout(done,550);return;}
    try{
      root.innerHTML=SVG;root.addEventListener('click',done);addEventListener('keydown',done,true);
      var q=function(s){return root.querySelectorAll(s);},clipL=q('#zi-cl path')[0],clipR=q('#zi-cr path')[0],shadow=q('.zi-shadow path'),L=q('.zi-l path'),R=q('.zi-r path'),layer=q('.zi-teeth')[0],slider=q('.zi-slider')[0],pull=q('.zi-pull')[0],teeth=[],start=null;
      var tooth=function(i){if(!teeth[i]){teeth[i]=document.createElementNS('http://www.w3.org/2000/svg','use');teeth[i].setAttribute('href','#zi-tooth');layer.appendChild(teeth[i]);}return teeth[i];};
      var line=function(p){return 'M'+p.map(function(v){return v[0].toFixed(1)+' '+v[1].toFixed(1);}).join('L');};
      var frame=function(now){
        if(start===null)start=now;var t=(now-start)/1000/SPEED,W=root.clientWidth,H=root.clientHeight,cx=W/2,k=Math.max(.6,Math.min(1,W/900)),a=travel(t)*H,rx=W*.56,ry=H*1.12,i,th,c=[];
        for(i=0;i<=48;i++){th=i/48*Math.PI/2;c.push([rx*(1-Math.cos(th)),ry*Math.sin(th)]);}c.push([rx+W,ry]);
        var len=[0];for(i=1;i<c.length;i++)len[i]=len[i-1]+Math.hypot(c[i][0]-c[i-1][0],c[i][1]-c[i-1][1]);
        [-1,1].forEach(function(side){
          var edge=[[cx,H+60],[cx,a]],fold=[],inner=[],stitch=[[cx+side*17*k,H+60]];
          c.forEach(function(p,j){var n=c[Math.min(j+1,c.length-1)],m=c[Math.max(j-1,0)],tx=n[0]-m[0],ty=n[1]-m[1],d=Math.hypot(tx,ty)||1,nx=ty/d,ny=tx/d,g=Math.min(1,len[j]/(H*.55)),f=W*.06*g*g*(3-2*g),x=cx+side*p[0],y=a-p[1];edge.push([x,y]);inner.push([x,y]);fold.push([x+side*nx*f,y+ny*f]);stitch.push([x+side*nx*(f+17*k),y+ny*(f+17*k)]);});
          var el=side<0?L:R,last=edge[edge.length-1],panel=line(edge)+'L'+last[0]+' '+(H+60)+'Z';(side<0?clipL:clipR).setAttribute('d',panel);shadow[side<0?0:1].setAttribute('d',line(edge));el[0].setAttribute('d',line(inner.concat(fold.slice().reverse()))+'Z');el[1].setAttribute('d',line(fold));el[2].setAttribute('d',line(edge));el[3].setAttribute('d',line(stitch));
        });
        var pitch=10.5*k,count=0;
        [-1,1].forEach(function(side){for(var y=H+20+(side>0?pitch/2:0),j=1;y>-H*2;y-=pitch){var x=cx,py=y,ang=0,s=a-y;if(s>0){while(j<c.length-1&&len[j]<s)j++;var u=Math.min(1,(s-len[j-1])/(len[j]-len[j-1])),dx=c[j][0]-c[j-1][0],dy=c[j][1]-c[j-1][1];x=cx+side*(c[j-1][0]+dx*u);py=a-(c[j-1][1]+dy*u);ang=-Math.atan2(dx,dy)*180/Math.PI;}if(py<-15||x<-15||x>W+15){if(s>0)break;continue;}var el=tooth(count++);el.style.display='';el.setAttribute('transform','translate('+x.toFixed(1)+' '+py.toFixed(1)+') rotate('+(side<0?ang:-ang).toFixed(1)+') scale('+(-side*k)+' '+k+')');}});
        for(i=count;i<teeth.length;i++)teeth[i].style.display='none';slider.setAttribute('transform','translate('+cx+' '+(a+34*k)+') scale('+(1.15*k)+')');pull.setAttribute('transform','rotate('+(Math.sin(t*9)*5*Math.min(1,a/H*3)).toFixed(2)+')');
        if(travel(t)>=K[K.length-1][1])done();else raf=requestAnimationFrame(frame);
      };
      frame(performance.now());start=null;guard=setTimeout(done,12000);
    }catch(e){done();}
  }
  window.ZipperIntro={play:play,reset:function(){try{localStorage.removeItem(KEY);}catch(e){}}};
  if(!tag||!tag.hasAttribute('data-manual'))play();
})();