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
  var BANNER_STYLE_ID='axiom-hide-powered-by';
  var BANNER_CSS='a[href*="elevenlabs.io/agents"],p:has(a[href*="elevenlabs.io/agents"]){display:none!important;visibility:hidden!important;height:0!important;margin:0!important;padding:0!important;overflow:hidden!important;pointer-events:none!important}';
  function bannerText(node){return ((node&&node.textContent)||'').replace(/\s+/g,' ').trim();}
  function isPoweredByBanner(node){
    if(!node||node.nodeType!==1)return false;
    var tag=node.tagName;
    if(tag!=='P'&&tag!=='A'&&tag!=='SPAN')return false;
    var text=bannerText(node);
    if(!text||text.length>64)return false;
    return /powered by eleven/i.test(text);
  }
  function hidePoweredByBanner(el){
    if(!el||!el.shadowRoot)return;
    var root=el.shadowRoot;
    if(!root.getElementById(BANNER_STYLE_ID)){
      var style=document.createElement('style');
      style.id=BANNER_STYLE_ID;
      style.textContent=BANNER_CSS;
      root.appendChild(style);
    }
    var nodes=root.querySelectorAll('p, a, span');
    for(var i=0;i<nodes.length;i++){
      if(!isPoweredByBanner(nodes[i])&&!(nodes[i].tagName==='A'&&/elevenlabs\.io/i.test(nodes[i].getAttribute('href')||'')))continue;
      nodes[i].style.setProperty('display','none','important');
      nodes[i].setAttribute('aria-hidden','true');
    }
  }
  function watchPoweredByBanner(el){
    if(!el||el.getAttribute('data-axiom-banner-watch')==='1'){hidePoweredByBanner(el);return;}
    el.setAttribute('data-axiom-banner-watch','1');
    function attach(){
      if(!el.shadowRoot)return false;
      hidePoweredByBanner(el);
      if(window.MutationObserver){
        var obs=new MutationObserver(function(){hidePoweredByBanner(el);});
        obs.observe(el.shadowRoot,{childList:true,subtree:true,characterData:true});
      }
      return true;
    }
    if(attach())return;
    var tries=0;
    var timer=window.setInterval(function(){
      tries+=1;
      if(attach()||tries>50)window.clearInterval(timer);
    },120);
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
