(function(){
  'use strict';
  var nav=document.querySelector('.main-nav');
  var toggle=document.querySelector('.menu-toggle');
  if(nav&&toggle){
    function menu(open){nav.dataset.menuOpen=String(open);toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');}
    toggle.addEventListener('click',function(){menu(toggle.getAttribute('aria-expanded')!=='true');});
    nav.querySelectorAll('.nav-links a').forEach(function(link){link.addEventListener('click',function(){menu(false);});});
    document.addEventListener('keydown',function(event){if(event.key==='Escape'&&toggle.getAttribute('aria-expanded')==='true'){menu(false);toggle.focus();}});
    document.addEventListener('click',function(event){if(!nav.contains(event.target)&&toggle.getAttribute('aria-expanded')==='true'){menu(false);}});
    window.matchMedia('(min-width: 981px)').addEventListener('change',function(){menu(false);});
  }
  // Compatibility with legacy story hash links.
  if(document.body.classList.contains('home-body')&&['#/our-story','#our-story'].includes(location.hash)){location.replace('our-story');return;}
  var form=document.getElementById('quote-form');
  if(!form)return;
  form.addEventListener('submit',function(e){
    e.preventDefault();
    var name=document.getElementById('q-name').value.trim()||'Homeowner';
    var city=document.getElementById('q-city').value;
    var type=document.getElementById('q-type').value;
    var details=document.getElementById('q-details').value.trim();
    var text='Hi Reyes Tile Service Company, I would like a free on-site measure and written estimate.\nName: '+name+(city?'\nLocation: '+city:'')+'\nProject: '+type+(details?'\nDetails: '+details:'');
    var note=document.getElementById('copy-note');
    function done(){note.textContent='Copied. You can paste the request into a message to Reyes Tile.';}
    function fallback(){note.textContent='Copy the request below or call (239) 560-8243:\n'+text;}
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(done,fallback);}else{fallback();}
  });
})();

(function(){
  const gallery=document.querySelector('.showcase');
  if(!gallery)return;
  const strip=gallery.querySelector('.photo-strip');
  const controls=gallery.querySelector('.photo-controls');
  const [prev,toggle,next]=controls.children;
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  let paused=motion.matches, visible=false, timer, moving=false, start;
  function schedule(){
    clearTimeout(timer);
    toggle.textContent=paused?'Play':'Pause';
    if(!paused && visible && !document.hidden)timer=setTimeout(()=>slide(1),4000);
  }
  function slide(direction){
    if(moving)return;
    const back=direction<0;
    if(back)strip.prepend(strip.lastElementChild);
    const distance=strip.children[1].getBoundingClientRect().left-strip.children[0].getBoundingClientRect().left;
    const shift='translateX(-'+distance+'px)';
    moving=true;
    const anim=strip.animate({transform:back?[shift,'translateX(0)']:['translateX(0)',shift]},
      {duration:motion.matches?0:650,easing:'cubic-bezier(.22,.61,.36,1)'});
    anim.onfinish=()=>{
      if(!back)strip.append(strip.firstElementChild);
      moving=false;
    };
    schedule();
  }
  prev.onclick=()=>slide(-1);
  next.onclick=()=>slide(1);
  toggle.onclick=()=>{paused=!paused;schedule()};
  strip.addEventListener('touchstart',e=>{start=e.touches[0];clearTimeout(timer)},{passive:true});
  strip.addEventListener('touchend',e=>{
    const end=e.changedTouches[0], dx=start.clientX-end.clientX;
    if(Math.abs(dx)>Math.max(35,Math.abs(start.clientY-end.clientY)))slide(Math.sign(dx));
    schedule();
  });
  strip.addEventListener('touchcancel',schedule);
  document.addEventListener('visibilitychange',schedule);
  motion.onchange=()=>{paused=motion.matches;schedule()};
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible)for(const image of strip.children)image.loading="eager";schedule()}).observe(gallery);
  controls.hidden=false;
  gallery.classList.add('ready');
  schedule();
})();
