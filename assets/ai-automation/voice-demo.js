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
  function load(){
    if(loaded)return;loaded=true;
    var s=document.createElement('script');s.src=SRC;s.async=true;s.type='text/javascript';
    s.onerror=function(){say(root.getAttribute('data-t-error'));};
    document.body.appendChild(s);
  }
  function say(t){if(status)status.textContent=t||'';}
  function clear(){
    var old=document.querySelectorAll('elevenlabs-convai[data-axiom-demo]');
    [].forEach.call(old,function(el){el.parentNode.removeChild(el);});
    [].forEach.call(btns,function(b){b.setAttribute('aria-pressed','false');b.closest('li').classList.remove('is-active');});
    current=null;
  }
  function start(b){
    var id=b.getAttribute('data-agent');
    if(current===id)return;
    clear();load();
    var w=document.createElement('elevenlabs-convai');
    w.setAttribute('agent-id',id);
    w.setAttribute('data-axiom-demo','1');
    if(lang==='es'){
      w.setAttribute('override-language','es');
      var fm=b.getAttribute('data-first');if(fm)w.setAttribute('override-first-message',fm);
    }
    document.body.appendChild(w);
    current=id;
    b.setAttribute('aria-pressed','true');b.closest('li').classList.add('is-active');
    if(stopBtn)stopBtn.hidden=false;
    say((root.getAttribute('data-t-ready')||'').replace('{name}',b.getAttribute('data-name')));
  }
  [].forEach.call(btns,function(b){b.addEventListener('click',function(){start(b);});});
  if(stopBtn)stopBtn.addEventListener('click',function(){clear();stopBtn.hidden=true;say(root.getAttribute('data-t-closed'));});
})();
