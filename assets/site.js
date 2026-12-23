(function(){
  'use strict';
  var nav=document.querySelector('.main-nav');
  var toggle=document.querySelector('.menu-toggle');
  if(nav&&toggle){
    function menu(open){document.querySelector(".call-bar")?.classList.toggle("menu-active",open);nav.dataset.menuOpen=String(open);toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');}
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
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  let visible=false, paused=false, animation;
  const toggle=document.createElement('button');
  toggle.type='button';
  toggle.className='slide-toggle';
  toggle.textContent='Pause slideshow';
  toggle.onclick=()=>{
    paused=!paused;
    toggle.textContent=paused?'Play slideshow':'Pause slideshow';
    update();
  };
  gallery.append(toggle);
  function advance(){
    const distance=strip.children[1].getBoundingClientRect().left-strip.children[0].getBoundingClientRect().left;
    animation=strip.animate([{transform:'translateX(0)'},{transform:'translateX(-'+distance+'px)'}],
      {duration:1100,delay:3000,easing:'ease-in-out'});
    animation.onfinish=()=>{
      strip.append(strip.firstElementChild);
      animation=null;
      update();
    };
  }
  function update(){
    if(paused || motion.matches || document.hidden || !visible){
      if(animation)animation.pause();
    }else if(animation)animation.play();
    else advance();
  }
  document.addEventListener('visibilitychange',update);
  motion.addEventListener('change',update);
  new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting;
    if(visible)for(const image of strip.children)image.loading='eager';
    update();
  }).observe(gallery);
})();

const heroCall=document.querySelector('.hero-btns .call,.story-cta-btns .call');
const floatingCall=document.querySelector('.call-bar');
if(heroCall && floatingCall){
  new IntersectionObserver(([entry])=>{
    floatingCall.classList.toggle('in-hero',entry.isIntersecting);
  },{rootMargin:'-70px 0px 0px 0px',threshold:[0,1]}).observe(heroCall);
}

(function(){
  const layout=document.querySelector('.faq-layout');
  if(!layout)return;
  const pane=layout.querySelector('#faq-answer');
  const wide=matchMedia('(min-width:851px)');
  const entries=[...layout.querySelectorAll('details')];
  const feedback=pane.querySelector('.helpful');
  const result=pane.querySelector('.faq-result');
  let selected=0, topic;
  const buttons=entries.map((item,i)=>{
    if(item.previousElementSibling.matches('h3'))topic=item.previousElementSibling.textContent;
    const button=document.createElement('button');
    button.type='button';
    button.textContent=item.querySelector('summary').textContent;
    button.dataset.topic=topic;
    button.setAttribute('aria-controls',pane.id);
    item.before(button);
    const signature=pane.querySelector('.signature').cloneNode(true);
    signature.lastChild.textContent=topic;
    item.append(signature);
    button.onclick=()=>{
      select(i);
      const rect=pane.getBoundingClientRect();
      if(rect.top<94)window.scrollBy(0,rect.top-104);
      else if(rect.bottom>innerHeight && rect.top>110)
        window.scrollBy(0,Math.min(rect.top-104,rect.bottom-innerHeight+16));
    };
    item.addEventListener('toggle',()=>{
      if(wide.matches||!item.open)return;
      selected=i;
      entries.forEach(other=>{if(other!==item)other.open=false});
      if(item.getBoundingClientRect().top<85 && item.getBoundingClientRect().bottom>0)
        item.scrollIntoView({block:'start'});
    });
    return button;
  });
  function select(i){
    selected=i;
    buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));
    const label=document.createElement('div');
    label.className='topic';
    label.textContent=buttons[i].dataset.topic;
    const heading=document.createElement('h3');
    heading.textContent=buttons[i].textContent;
    pane.firstElementChild.replaceChildren(heading,label,...Array.from(entries[i].querySelectorAll('p'),p=>p.cloneNode(true)));
    feedback.hidden=false;
    result.replaceChildren();
  }
  feedback.onclick=e=>{
    if(!e.target.matches('button'))return;
    feedback.hidden=true;
    if(e.target.textContent==='Yes')result.textContent='Glad that helped.';
    else result.append('Call us at ',layout.querySelector('.faq-help a').cloneNode(true));
  };
  function resize(){
    layout.classList.toggle('split',wide.matches);
    pane.hidden=!wide.matches;
    entries.forEach((item,i)=>{
      item.hidden=wide.matches;
      buttons[i].hidden=!wide.matches;
    });
    if(wide.matches)select(selected);
    else entries[selected].open=true;
  }
  wide.addEventListener('change',resize);
  resize();
  if(floatingCall)new IntersectionObserver(([entry])=>{
    floatingCall.classList.toggle('reading-faq',entry.isIntersecting);
  }).observe(layout.closest('section'));
})();
