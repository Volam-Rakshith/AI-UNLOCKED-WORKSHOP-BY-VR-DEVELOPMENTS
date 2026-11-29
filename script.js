(function(){
  var c=window.SITE_CONFIG||{},reduce=matchMedia('(prefers-reduced-motion:reduce)').matches,fine=matchMedia('(pointer:fine)').matches;
  var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};

  // Config
  $$('[data-price]').forEach(function(e){e.textContent=c.price||''});
  $$('s').forEach(function(e){if(c.originalPrice)e.textContent=c.originalPrice});
  $('#yr').textContent=new Date().getFullYear();
  var live=!!c.registrationUrl;
  $$('[data-register]').forEach(function(a){
    if(live){a.href=c.registrationUrl;a.target='_blank';a.rel='noopener'}
    else if(a.id==='reg-btn'){a.removeAttribute('href');a.setAttribute('role','button');a.setAttribute('aria-disabled','true');a.textContent='Registration opening soon';a.tabIndex=-1}
  });
  if(!live)$('#soon').hidden=false;
  var d=[c.eventDate,c.eventTime].filter(Boolean).join(' · ');
  if(d){$('#when').textContent=d;$('#when').hidden=false}
  if(c.contactUrl){$('#contact').href=c.contactUrl;$('#contact').hidden=false}

  // Reveal on scroll
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.15});
  $$('.rv').forEach(function(e,i){if(e.closest('.hero'))e.style.transitionDelay=(.15+i*.12)+'s';io.observe(e)});

  // Scroll progress
  var pb=$('#progress');
  addEventListener('scroll',function(){var h=document.documentElement;pb.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%'},{passive:true});

  // Title scramble
  var G='ABCDEFGHJKLMNPQRSTUVWXYZ#%&*';
  $$('[data-scr]').forEach(function(el,k){
    var t=el.dataset.scr;if(reduce){el.textContent=t;return}
    var f=0,tot=26+k*10;
    setTimeout(function run(){
      f++;var out='';
      for(var i=0;i<t.length;i++)out+=(f/tot*t.length>i)?t[i]:G[Math.floor(Math.random()*G.length)];
      el.textContent=out;if(f<tot)setTimeout(run,38);else el.textContent=t;
    },400+k*500);
  });

  // Typed line (the three parts, nothing secret)
  var words=['Understand it.','Explore it.','Build with it.','From zero.'],wi=0,ci=0,del=false,ty=$('#typed');
  if(reduce)ty.textContent=words.join(' ');
  else(function type(){
    var w=words[wi];ci+=del?-1:1;ty.textContent=w.slice(0,ci);
    var s=del?35:80;
    if(!del&&ci===w.length){del=true;s=1100}else if(del&&ci===0){del=false;wi=(wi+1)%words.length;s=300}
    setTimeout(type,s);
  })();

  // Cursor glow + spotlight cards + magnetic buttons + card tilt
  var gl=$('#glow');
  if(fine&&!reduce){
    addEventListener('mousemove',function(e){gl.style.left=e.clientX+'px';gl.style.top=e.clientY+'px'});
    $$('.magnet').forEach(function(b){
      b.addEventListener('mousemove',function(e){var r=b.getBoundingClientRect();b.style.transform='translate('+((e.clientX-r.left-r.width/2)*.25)+'px,'+((e.clientY-r.top-r.height/2)*.35)+'px)'});
      b.addEventListener('mouseleave',function(){b.style.transform=''});
    });
    var card=$('.tilt');
    card.addEventListener('mousemove',function(e){var r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;card.style.transform='rotateY('+x*10+'deg) rotateX('+(-y*10)+'deg)'});
    card.addEventListener('mouseleave',function(){card.style.transform=''});
  }
  $$('.spot').forEach(function(s){s.addEventListener('mousemove',function(e){var r=s.getBoundingClientRect();s.style.setProperty('--mx',(e.clientX-r.left)+'px');s.style.setProperty('--my',(e.clientY-r.top)+'px')})});

  // Hero floaters parallax
  var fls=$$('.fl');
  if(fine&&!reduce)$('.hero').addEventListener('mousemove',function(e){var nx=e.clientX/innerWidth-.5,ny=e.clientY/innerHeight-.5;fls.forEach(function(f,i){var k=(i%3+1)*14;f.style.transform='translate('+nx*k+'px,'+ny*k+'px)'})});

  // Cert tilt
  var cc=$('.tilt2');
  if(fine&&!reduce){cc.addEventListener('mousemove',function(e){var r=cc.getBoundingClientRect(),px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;cc.style.transform='perspective(900px) rotateY('+px*12+'deg) rotateX('+(-py*12)+'deg)'});cc.addEventListener('mouseleave',function(){cc.style.transform=''})}

  // Hold to unlock
  var hb=$('#hold'),fill=$('.fill',hb),lbl=$('#holdlbl'),tm=null,st=0,raf;
  function burst(){
    if(reduce)return;var r=hb.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,cl=['#7c5cff','#ff4fa3','#3de0ff','#ffb547'];
    for(var i=0;i<46;i++){var p=document.createElement('i');p.className='conf';p.style.left=cx+'px';p.style.top=cy+'px';p.style.background=cl[i%4];document.body.appendChild(p);
      var a=Math.random()*6.283,v=120+Math.random()*260;
      p.animate([{transform:'translate(0,0) rotate(0)',opacity:1},{transform:'translate('+Math.cos(a)*v+'px,'+(Math.sin(a)*v+140)+'px) rotate('+Math.random()*720+'deg)',opacity:0}],{duration:1200+Math.random()*600,easing:'cubic-bezier(.1,.7,.3,1)'}).onfinish=(function(n){return function(){n.remove()}})(p)}
  }
  function done(){hb.classList.add('done');fill.style.width='100%';lbl.textContent='Unlocked ✦';$('#holdnote').textContent='Unlocked. Get your phone. Get ready to learn something new.';burst()}
  function begin(){if(hb.classList.contains('done'))return;st=performance.now();(function s(t){var p=Math.min(1,(t-st)/1100);fill.style.width=p*100+'%';if(p>=1)done();else raf=requestAnimationFrame(s)})(st)}
  function stop(){if(hb.classList.contains('done'))return;cancelAnimationFrame(raf);fill.style.transition='width .3s';fill.style.width='0';setTimeout(function(){fill.style.transition=''},320)}
  hb.addEventListener('pointerdown',begin);['pointerup','pointerleave','pointercancel'].forEach(function(ev){hb.addEventListener(ev,stop)});
  hb.addEventListener('keydown',function(e){if((e.key==='Enter'||e.key===' ')&&!e.repeat){e.preventDefault();begin()}});
  hb.addEventListener('keyup',stop);

  // Format tabs
  var info=['A live workshop from start to finish, with clear, beginner-friendly explanations at every step.','A live presenter hosts and guides the session in a screen-first, voice-guided format. No webcam needed.','Genuine live demonstrations using actual AI websites, so you see the real thing, not mockups.','A real project created live from a blank screen, with step-by-step explanations.','Audience interaction and Q&A, so your curiosity has somewhere to go.'];
  var tabs=$$('.tabs button'),panel=$('#panel');
  function show(i){tabs.forEach(function(t,k){t.setAttribute('aria-selected',k==i)});panel.textContent=info[i];panel.style.animation='none';panel.offsetWidth;panel.style.animation=''}
  tabs.forEach(function(t,i){t.addEventListener('click',function(){show(i)})});show(0);

  // Price count-down on view (299 -> price)
  var cnt=$('#cnt'),target=parseInt((c.price||'').replace(/\D/g,''),10),start=parseInt((c.originalPrice||'').replace(/\D/g,''),10),sym=(c.price||'').replace(/[\d\s]/g,'');
  if(!reduce&&target&&start)new IntersectionObserver(function(es,o){if(es[0].isIntersecting){o.disconnect();var t0=performance.now();(function s(t){var p=Math.min(1,(t-t0)/1600),e=1-Math.pow(1-p,3);cnt.textContent=sym+Math.round(start+(target-start)*e);if(p<1)requestAnimationFrame(s)})(t0)}},{threshold:.5}).observe(cnt);

  // Hero neural network reacting to the mouse
  var cv=$('#net'),x=cv.getContext('2d'),W,H,P=[],m={x:-999,y:-999},cols=['124,92,255','255,79,163','61,224,255'];
  function size(){W=cv.width=cv.offsetWidth;H=cv.height=cv.offsetHeight;P=[];var n=Math.min(90,Math.floor(W*H/14000));for(var i=0;i<n;i++)P.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.5,vy:(Math.random()-.5)*.5,c:cols[i%3]})}
  size();addEventListener('resize',size);
  $('.hero').addEventListener('mousemove',function(e){var r=cv.getBoundingClientRect();m.x=e.clientX-r.left;m.y=e.clientY-r.top});
  $('.hero').addEventListener('mouseleave',function(){m.x=m.y=-999});
  function draw(){
    x.clearRect(0,0,W,H);
    for(var i=0;i<P.length;i++){
      var p=P[i];p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;
      var dx=p.x-m.x,dy=p.y-m.y,dm=Math.sqrt(dx*dx+dy*dy);
      if(dm<140){p.x+=dx/dm*1.6;p.y+=dy/dm*1.6}
      x.beginPath();x.arc(p.x,p.y,2,0,6.283);x.fillStyle='rgba('+p.c+',.9)';x.fill();
      for(var j=i+1;j<P.length;j++){var q=P[j],ax=p.x-q.x,ay=p.y-q.y,d2=ax*ax+ay*ay;
        if(d2<14000){x.strokeStyle='rgba('+p.c+','+(.35*(1-d2/14000))+')';x.lineWidth=1;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(q.x,q.y);x.stroke()}}
      if(dm<170){x.strokeStyle='rgba(255,255,255,'+(.5*(1-dm/170))+')';x.beginPath();x.moveTo(p.x,p.y);x.lineTo(m.x,m.y);x.stroke()}
    }
    requestAnimationFrame(draw);
  }
  if(!reduce)draw();else{draw=null}
})();
