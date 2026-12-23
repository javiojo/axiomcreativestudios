/* Axiom live voice demos (ElevenLabs Agents). One widget at a time. */
(function(){
  var root=document.getElementById('aia-voice');
  if(!root)return;
  var SRC='https://unpkg.com/@elevenlabs/convai-widget-embed';
  var lang=root.getAttribute('data-lang')||'en';
  var status=root.querySelector('.aia-vstatus');
  var stopBtn=root.querySelector('.aia-vstop');
  var btns=root.querySelectorAll('.aia-vbtn');
  var loaded=false,current=null;
  function siteWidget(){return window.AxiomAgentWidget||null;}
  function hideSiteWidget(){
    document.documentElement.classList.add('axiom-voice-demo-active');
    var api=siteWidget();
    if(api&&api.hide)api.hide();
    var site=document.querySelectorAll('elevenlabs-convai[data-axiom-site]');
    [].forEach.call(site,function(el){if(el.parentNode)el.parentNode.removeChild(el);});
  }
  function restoreSiteWidget(){
    document.documentElement.classList.remove('axiom-voice-demo-active');
    var api=siteWidget();
    if(api&&api.show)api.show();
  }
  function load(){
    if(loaded)return;loaded=true;
    if(document.querySelector('script[src="'+SRC+'"]'))return;
    var s=document.createElement('script');s.src=SRC;s.async=true;s.type='text/javascript';
    s.onerror=function(){say(root.getAttribute('data-t-error'));};
    document.body.appendChild(s);
  }
  function say(t){if(status)status.textContent=t||'';}
  var BRAND_SRC='/assets/widget-brand.js';
  function loadBrand(then){
    if(window.AxiomWidgetBrand){if(then)then();return;}
    var existing=document.querySelector('script[src="'+BRAND_SRC+'"]');
    if(existing){
      if(window.AxiomWidgetBrand){if(then)then();return;}
      existing.addEventListener('load',function(){if(then)then();});
      return;
    }
    var s=document.createElement('script');
    s.src=BRAND_SRC;s.async=false;
    s.onload=function(){if(then)then();};
    (document.head||document.documentElement).appendChild(s);
  }
  function watchPoweredByBanner(el){
    loadBrand(function(){
      if(window.AxiomWidgetBrand)window.AxiomWidgetBrand.watch(el);
    });
  }
  function clear(){
    var old=document.querySelectorAll('elevenlabs-convai[data-axiom-demo]');
    [].forEach.call(old,function(el){el.parentNode.removeChild(el);});
    [].forEach.call(btns,function(b){b.setAttribute('aria-pressed','false');b.closest('li').classList.remove('is-active');});
    current=null;
    restoreSiteWidget();
  }
  function start(b){
    var id=b.getAttribute('data-agent');
    if(current===id)return;
    hideSiteWidget();
    clearDemoOnly();
    load();
    var w=document.createElement('elevenlabs-convai');
    w.setAttribute('agent-id',id);
    w.setAttribute('data-axiom-demo','1');
    w.setAttribute('disable-banner','true');
    if(lang==='es'){
      w.setAttribute('override-language','es');
      var fm=b.getAttribute('data-first');if(fm)w.setAttribute('override-first-message',fm);
    }
    document.body.appendChild(w);
    watchPoweredByBanner(w);
    current=id;
    b.setAttribute('aria-pressed','true');b.closest('li').classList.add('is-active');
    if(stopBtn)stopBtn.hidden=false;
    say((root.getAttribute('data-t-ready')||'').replace('{name}',b.getAttribute('data-name')));
  }
  function clearDemoOnly(){
    var old=document.querySelectorAll('elevenlabs-convai[data-axiom-demo]');
    [].forEach.call(old,function(el){el.parentNode.removeChild(el);});
    [].forEach.call(btns,function(b){b.setAttribute('aria-pressed','false');b.closest('li').classList.remove('is-active');});
    current=null;
  }
  [].forEach.call(btns,function(b){b.addEventListener('click',function(){start(b);});});
  if(stopBtn)stopBtn.addEventListener('click',function(){clear();stopBtn.hidden=true;say(root.getAttribute('data-t-closed'));});
})();
