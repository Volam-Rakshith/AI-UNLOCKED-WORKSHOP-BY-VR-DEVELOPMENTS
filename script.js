(function(){
  var c=window.SITE_CONFIG||{};
  document.querySelectorAll('[data-price]').forEach(function(e){e.textContent=c.price||''});
  document.querySelectorAll('s').forEach(function(e){if(c.originalPrice)e.textContent=c.originalPrice});
  document.getElementById('yr').textContent=new Date().getFullYear();

  // Registration: real link only; otherwise a clear non-clickable state
  var live=!!c.registrationUrl;
  document.querySelectorAll('[data-register]').forEach(function(a){
    if(live){a.href=c.registrationUrl;a.target='_blank';a.rel='noopener'}
    else if(a.id==='reg-btn'){
      a.removeAttribute('href');a.setAttribute('role','button');a.setAttribute('aria-disabled','true');
      a.textContent='Registration opening soon';a.tabIndex=-1;
    }
  });
  if(!live)document.getElementById('soon').hidden=false;
  var d=[c.eventDate,c.eventTime].filter(Boolean).join(' · ');
  if(d){var w=document.getElementById('when');w.textContent=d;w.hidden=false}
  if(c.contactUrl){var k=document.getElementById('contact');k.href=c.contactUrl;k.hidden=false}

  // Hero moment: "AI LOCKED" unlocks into "AI UNLOCKED"
  var un=document.getElementById('un'),reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
  if(reduce){un.classList.add('open')}else{setTimeout(function(){un.classList.add('open')},900)}

  // Light particle field
  var cv=document.getElementById('bg'),x=cv.getContext('2d'),P=[],W,H;
  function size(){W=cv.width=innerWidth;H=cv.height=innerHeight}
  size();addEventListener('resize',size);
  var n=Math.min(70,Math.floor(innerWidth/18)),cols=['124,92,255','255,79,163','61,224,255'];
  for(var i=0;i<n;i++)P.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.8+.4,vx:(Math.random()-.5)*.25,vy:(Math.random()-.5)*.25,c:cols[i%3]});
  function frame(){
    x.clearRect(0,0,W,H);
    P.forEach(function(p){
      p.x=(p.x+p.vx+W)%W;p.y=(p.y+p.vy+H)%H;
      x.beginPath();x.arc(p.x,p.y,p.r,0,6.283);x.fillStyle='rgba('+p.c+',.7)';x.fill();
    });
    if(!reduce)requestAnimationFrame(frame);
  }
  frame();
})();
