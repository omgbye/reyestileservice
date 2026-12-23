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
  // Accessible marquee: animation starts only when its pause control is available.
  var ticker=document.querySelector('.county-ticker');
  var tickerToggle=document.querySelector('.county-ticker-toggle');
  if(ticker&&tickerToggle){
    tickerToggle.addEventListener('click',function(){
      var paused=ticker.dataset.paused!=='true';
      ticker.dataset.paused=String(paused);
      tickerToggle.setAttribute('aria-pressed',String(paused));
      tickerToggle.setAttribute('aria-label',paused?'Play county logo ticker':'Pause county logo ticker');
      tickerToggle.querySelector('.ticker-toggle-text').textContent=paused?'Play':'Pause';
      tickerToggle.querySelector('.ticker-play-icon').textContent=paused?'▶':'Ⅱ';
    });
    ticker.dataset.ready='true';
  }
  // Compatibility with legacy story hash links.
  if(document.body.classList.contains('home-body')&&['#/our-story','#our-story'].includes(location.hash)){location.replace('our-story.html');return;}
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
