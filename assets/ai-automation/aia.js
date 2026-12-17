/* Axiom AI Automation page: ROI calculator, AI Solutions Finder, AI Readiness Assessment, printable report and lead form. Plain JS, no dependencies. */
(function(){
  var ES=(document.documentElement.lang||'').toLowerCase().indexOf('es')===0;
  var T=ES?{
    verify:'Verificación: ¿Cuánto es',thanks:'¡Gracias! Le responderemos pronto.',verifyErr:'Esa respuesta no parece correcta. Inténtelo de nuevo.',sending:'Enviando...',
    fail:'Algo salió mal. Abriendo su aplicación de Email para que pueda enviar la solicitud...',
    hrs:' h',months:' meses',month:' mes',lt1:'Menos de 1 mes',immediate:'Inmediato (sin costo inicial)',noPayback:'No se alcanza con estos números',na:'Ingrese su inversión en AI',
    calcIn:'Datos',calcOut:'Resultados',
    inTeam:'Miembros del equipo apoyados por AI',inHrs:'Tiempo ahorrado al día por miembro del equipo (h)',inRate:'Costo promedio por hora',inDays:'Días laborables al mes',inLeads:'Clientes potenciales adicionales al mes',inConv:'Tasa de conversión',inProfit:'Ganancia promedio por venta',inMc:'Inversión mensual en AI',inSetup:'Inversión inicial de implementación',
    oMh:'Horas productivas recuperadas al mes',oAh:'Horas productivas recuperadas al año',oLv:'Valor de productividad mensual',oLp:'Ganancia mensual adicional',oTm:'Valor potencial mensual para el negocio',oNm:'Valor neto mensual potencial',oFi:'Inversión en AI el primer año',oFn:'Valor neto potencial el primer año',oRoi:'ROI estimado',oPb:'Período estimado de recuperación',
    reportTitle:'Reporte de oportunidades de AI para su negocio',reportSub:'Estimado ilustrativo generado en axiomcreativestudios.com',
    reportNote:'Estimados ilustrativos, no garantías. El valor de productividad es el valor del tiempo que su equipo recupera para trabajo de más valor; no es necesariamente un ahorro directo en efectivo. Los resultados reales dependen de su negocio, la implementación y la adopción.',
    finderTitle:'Soluciones recomendadas (AI Solutions Finder)',readyTitle:'Evaluación de preparación para AI',
    finderEmpty:'Seleccione los retos de su negocio para ver las soluciones recomendadas.',because:'Porque seleccionó: ',
    readyLeft:'Conteste las 8 preguntas para ver su puntuación preliminar.',score:'Puntuación preliminar',nextSteps:'Próximos pasos recomendados',
    levels:[['Primeros pasos','Comience identificando sus tareas más repetitivas y escoja una automatización sencilla. Una evaluación gratuita puede trazar sus primeros pasos.'],['Construyendo la base','Tiene una buena base. Conectar sus herramientas y documentar sus procesos clave hará que la automatización sea más rápida y confiable.'],['Listo para automatizar','Sus bases están listas. Empiece con uno o dos workflows de alto impacto, como contestar llamadas o dar seguimiento a clientes potenciales, y mida los resultados.']],
    tips:['Organice su lista de clientes en un CRM para que la AI pueda dar seguimiento de forma consistente.','Escriba los pasos de sus procesos más comunes; eso es lo primero que automatizamos.','Un calendario digital permite que la AI agende citas y envíe recordatorios.','Revisaremos cuáles de sus aplicaciones se pueden conectar y le sugeriremos alternativas donde haga falta.','Hasta las tareas pequeñas del día suman; le ayudamos a identificarlas.','Medir algunos números clave ayuda a demostrar el valor de la automatización.','Un adiestramiento corto y práctico ayuda a que su equipo use la AI con confianza.','Definir de 1 a 3 objetivos (por ejemplo, menos llamadas perdidas) mantiene su proyecto enfocado.'],
    answers:['Sí','Parcialmente','No']
  }:{
    verify:'Verification: What is',thanks:'Thanks! We’ll get back to you soon.',verifyErr:'That answer doesn’t look right. Please try again.',sending:'Sending...',
    fail:'Something went wrong. Opening your email app so you can send the request instead...',
    hrs:' hrs',months:' months',month:' month',lt1:'Less than 1 month',immediate:'Immediate (no setup investment)',noPayback:'Not reached with these numbers',na:'Enter your AI investment',
    calcIn:'Inputs',calcOut:'Results',
    inTeam:'Team Members Supported by AI',inHrs:'Daily Time Saved per Team Member (hrs)',inRate:'Average hourly cost per team member',inDays:'Working days per month',inLeads:'Additional leads captured per month',inConv:'Lead conversion rate',inProfit:'Average profit per sale',inMc:'Monthly AI Investment',inSetup:'Initial implementation investment',
    oMh:'Productive hours reclaimed per month',oAh:'Productive hours reclaimed per year',oLv:'Monthly Productivity Value',oLp:'Additional monthly profit',oTm:'Potential monthly business value',oNm:'Potential net monthly value',oFi:'First-year AI Investment',oFn:'Potential first-year net value',oRoi:'Estimated ROI',oPb:'Estimated payback period',
    reportTitle:'AI Business Opportunity Report',reportSub:'Illustrative estimate generated at axiomcreativestudios.com',
    reportNote:'Illustrative estimates, not guarantees. Productivity Value is the value of team time reclaimed for higher-value work; it is not necessarily a direct cash saving. Actual results depend on your business, implementation and adoption.',
    finderTitle:'Recommended solutions (AI Solutions Finder)',readyTitle:'AI Readiness Assessment',
    finderEmpty:'Select your business challenges to discover recommended solutions.',because:'Because you selected: ',
    readyLeft:'Answer all 8 questions to see your preliminary score.',score:'Preliminary score',nextSteps:'Recommended next steps',
    levels:[['Getting started','Begin by identifying your most repetitive tasks and choosing one simple automation. A free assessment can map out your first steps.'],['Building the foundation','You have a good base. Connecting your tools and documenting key processes will make automation faster and more reliable.'],['Ready to automate','Your foundations are in place. Start with one or two high-impact workflows, such as answering calls or following up with leads, and measure the results.']],
    tips:['Keep your customer list in a CRM so AI can follow up consistently.','Write down the steps of your most common processes; that is what we automate first.','A digital calendar lets AI book appointments and send reminders.','We will check which of your apps can connect and suggest alternatives where needed.','Even small daily tasks add up; we can help you find them.','Tracking a few key numbers helps you measure the value of automation.','Short, hands-on training helps your team use AI with confidence.','Defining 1 to 3 goals (for example, fewer missed calls) keeps your project focused.'],
    answers:['Yes','Partially','No']
  };
  var loc=ES?'es-US':'en-US';
  var money=new Intl.NumberFormat(loc,{style:'currency',currency:'USD',maximumFractionDigits:0});
  var intf=new Intl.NumberFormat(loc,{maximumFractionDigits:0});
  var dec1=new Intl.NumberFormat(loc,{maximumFractionDigits:1});
  function $(id){return document.getElementById(id);}
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}

  /* ---------- ROI calculator ---------- */
  var calcData=null,calcSummary='';
  function v(id,max){var el=$('c-'+id);if(!el)return 0;var n=parseFloat(el.value);if(!isFinite(n)||n<0)n=0;if(max&&n>max)n=max;return n;}
  function put(id,t){var el=$('r-'+id);if(el)el.textContent=t;}
  function bar(id,val,max){var el=$('b-'+id);if(!el)return;var w=max>0?Math.max(Math.abs(val)/max*100,val?1.5:0):0;el.style.width=w.toFixed(1)+'%';el.classList.toggle('is-neg',val<0);var t=$('bv-'+id);if(t)t.textContent=money.format(val);}
  function calc(){
    if(!$('calc'))return;
    var team=v('emp'),h=v('hrs',24),rate=v('rate'),days=v('days',31),leads=v('leads'),conv=v('conv',100),profit=v('profit'),mc=v('mc'),setup=v('setup');
    var mh=team*h*days,ah=mh*12,lv=mh*rate,lp=leads*(conv/100)*profit,tm=lv+lp,ta=tm*12;
    var nm=tm-mc,fi=mc*12+setup,fn=ta-fi;
    var roi=fi>0?(fn/fi*100):null;
    var pb;
    if(nm<=0) pb=T.noPayback;
    else if(setup<=0) pb=T.immediate;
    else {var m=setup/nm;pb=m<1?T.lt1:(dec1.format(m)+(m===1?T.month:T.months));}
    put('mh',intf.format(mh)+T.hrs);put('ah',intf.format(ah)+T.hrs);
    put('lv',money.format(lv));put('lp',money.format(lp));
    put('tm',money.format(tm));put('nm',money.format(nm));
    put('fi',money.format(fi));put('fn',money.format(fn));
    put('roi',roi===null?T.na:(dec1.format(roi)+'%'));put('pb',pb);
    var negN=$('r-nm'),negF=$('r-fn');
    if(negN)negN.parentNode.classList.toggle('is-neg',nm<0);
    if(negF)negF.parentNode.classList.toggle('is-neg',fn<0);
    var mx=Math.max(Math.abs(ta),Math.abs(fi),Math.abs(fn));
    bar('ta',ta,mx);bar('fi',fi,mx);bar('fn',fn,mx);
    calcData={inputs:[[T.inTeam,intf.format(team)],[T.inHrs,dec1.format(h)],[T.inRate,money.format(rate)],[T.inDays,intf.format(days)],[T.inLeads,intf.format(leads)],[T.inConv,dec1.format(conv)+'%'],[T.inProfit,money.format(profit)],[T.inMc,money.format(mc)],[T.inSetup,money.format(setup)]],
      outputs:[[T.oMh,intf.format(mh)+T.hrs],[T.oAh,intf.format(ah)+T.hrs],[T.oLv,money.format(lv)],[T.oLp,money.format(lp)],[T.oTm,money.format(tm)],[T.oNm,money.format(nm)],[T.oFi,money.format(fi)],[T.oFn,money.format(fn)],[T.oRoi,roi===null?T.na:dec1.format(roi)+'%'],[T.oPb,pb]]};
    calcSummary=T.calcIn+': '+calcData.inputs.map(function(r){return r[0]+' '+r[1];}).join('; ')+' | '+T.calcOut+': '+calcData.outputs.map(function(r){return r[0]+' '+r[1];}).join('; ');
  }
  if($('calc')){$('calc').addEventListener('input',calc);calc();}

  /* ---------- AI Solutions Finder ---------- */
  var finderSummary='';
  var fForm=$('finder-form');
  function finder(){
    if(!fForm)return;
    var picked=[].slice.call(fForm.querySelectorAll('input[type=checkbox]:checked'));
    var out=$('finder-out'),score={},why={},order=[];
    picked.forEach(function(cb){
      var label=cb.parentNode.textContent.replace(/\s+/g,' ').trim();
      (cb.getAttribute('data-svc')||'').split(' ').forEach(function(k){
        if(!k)return;
        if(!score[k]){score[k]=0;why[k]=[];order.push(k);}
        score[k]++;why[k].push(label);
      });
    });
    order.sort(function(a,b){return score[b]-score[a];});
    var top=order.slice(0,5);
    if(!top.length){out.innerHTML='<p class="aia-finder-empty">'+esc(T.finderEmpty)+'</p>';finderSummary='';return;}
    var html='<ol class="aia-recs">';
    var lines=[];
    top.forEach(function(k){
      var tpl=$('svc-'+k);
      var name=tpl?tpl.getAttribute('data-name'):k,desc=tpl?tpl.getAttribute('data-desc'):'';
      html+='<li><h4>'+esc(name)+'</h4><p>'+esc(desc)+'</p><p class="aia-recs-why">'+esc(T.because+why[k].join(' · '))+'</p></li>';
      lines.push(name);
    });
    out.innerHTML=html+'</ol>';
    finderSummary=picked.map(function(cb){return cb.parentNode.textContent.replace(/\s+/g,' ').trim();}).join('; ')+' => '+lines.join(', ');
  }
  if(fForm){fForm.addEventListener('change',finder);finder();}

  /* ---------- AI Readiness Assessment ---------- */
  var readySummary='',readyResult=null;
  var rForm=$('ready');
  function ready(){
    if(!rForm)return;
    var qs=[].slice.call(rForm.querySelectorAll('fieldset'));
    var n=0,pts=0,weak=[],ans=[];
    qs.forEach(function(fs,i){
      var c=fs.querySelector('input:checked');
      if(c){n++;var p=parseInt(c.value,10);pts+=p;if(p<2)weak.push([p,i]);ans.push(fs.querySelector('legend').textContent.trim()+' '+T.answers[2-p]);}
    });
    $('ready-n').textContent=n;
    $('ready-bar').style.width=(n/qs.length*100)+'%';
    var out=$('ready-out');
    if(n<qs.length){out.innerHTML='<p class="aia-finder-empty">'+esc(T.readyLeft)+'</p>';readySummary='';readyResult=null;return;}
    var pct=Math.round(pts/(qs.length*2)*100);
    var lv=T.levels[pct>=75?2:pct>=45?1:0];
    weak.sort(function(a,b){return a[0]-b[0];});
    var tips=weak.slice(0,3).map(function(w){return T.tips[w[1]];});
    out.innerHTML='<div class="aia-score"><span class="aia-score-n">'+pct+'<small>/100</small></span><div><p class="tag">'+esc(T.score)+'</p><h4>'+esc(lv[0])+'</h4></div></div><p>'+esc(lv[1])+'</p>'+(tips.length?'<h4>'+esc(T.nextSteps)+'</h4><ul class="feature-list">'+tips.map(function(t){return '<li>'+esc(t)+'</li>';}).join('')+'</ul>':'');
    readyResult={pct:pct,level:lv[0],text:lv[1],tips:tips};
    readySummary=T.score+': '+pct+'/100 ('+lv[0]+') | '+ans.join('; ');
  }
  if(rForm){rForm.addEventListener('change',ready);ready();}

  /* ---------- Printable AI Business Opportunity Report ---------- */
  function rows(list){return list.map(function(r){return '<tr><th>'+esc(r[0])+'</th><td>'+esc(r[1])+'</td></tr>';}).join('');}
  function printReport(){
    calc();
    var rep=$('aia-report');
    if(!rep){rep=document.createElement('div');rep.id='aia-report';document.body.appendChild(rep);}
    var d=new Date().toLocaleDateString(loc,{year:'numeric',month:'long',day:'numeric'});
    var h='<img src="/assets/logo.webp" width="240" height="68" alt="Axiom Creative Studios"><h1>'+esc(T.reportTitle)+'</h1><p>'+esc(T.reportSub)+' · '+esc(d)+'</p>';
    h+='<h2>'+esc(T.calcIn)+'</h2><table>'+rows(calcData.inputs)+'</table><h2>'+esc(T.calcOut)+'</h2><table>'+rows(calcData.outputs)+'</table>';
    var recs=document.querySelectorAll('#finder-out .aia-recs h4');
    if(recs.length){h+='<h2>'+esc(T.finderTitle)+'</h2><ul>'+[].map.call(recs,function(e){return '<li>'+esc(e.textContent)+'</li>';}).join('')+'</ul>';}
    if(readyResult){h+='<h2>'+esc(T.readyTitle)+'</h2><p><strong>'+readyResult.pct+'/100 · '+esc(readyResult.level)+'</strong></p><p>'+esc(readyResult.text)+'</p>'+(readyResult.tips.length?'<ul>'+readyResult.tips.map(function(t){return '<li>'+esc(t)+'</li>';}).join('')+'</ul>':'');}
    h+='<p class="aia-report-note">'+esc(T.reportNote)+'</p><p>Axiom Creative Studios · hello@axiomcreativestudios.com · 321-446-2526 · axiomcreativestudios.com</p>';
    rep.innerHTML=h;
    document.body.classList.add('aia-printing');
    var off=function(){document.body.classList.remove('aia-printing');window.removeEventListener('afterprint',off);};
    window.addEventListener('afterprint',off);
    window.print();
    setTimeout(off,1500);
  }
  [].forEach.call(document.querySelectorAll('[data-print-report]'),function(b){b.addEventListener('click',printReport);});

  /* ---------- Buttons that jump to the form preselect the request ---------- */
  var req=$('req');
  [].forEach.call(document.querySelectorAll('[data-req]'),function(a){
    a.addEventListener('click',function(){if(req)req.selectedIndex=parseInt(a.getAttribute('data-req'),10)||0;});
  });

  /* ---------- Lead form: FormSubmit, same spam checks as the home page form ---------- */
  var f=$('form'),s=$('status');
  if(!f)return;
  var inc=$('inc-calc');
  function syncResults(){
    var on=!inc||inc.checked;
    $('calc-results').value=on?calcSummary:'';
    if($('finder-results'))$('finder-results').value=on?finderSummary:'';
    if($('ready-results'))$('ready-results').value=on?readySummary:'';
  }
  var vA=3,vB=4,formReadyAt=Date.now()+3000;
  function newVerify(){
    vA=1+Math.floor(Math.random()*9);vB=1+Math.floor(Math.random()*9);
    var el=$('verify-label');if(el)el.textContent=T.verify+' '+vA+' + '+vB+'?';
    var input=$('verify');if(input)input.value='';
  }
  function looksLikeSpam(text){
    text=String(text||'');
    var links=text.match(/https?:\/\/|www\./gi);
    if(links&&links.length>2)return true;
    if(/[\u0400-\u04FF]/.test(text))return true;
    if(/[\u3040-\u30FF\u3400-\u9FFF\uAC00-\uD7AF]/.test(text))return true;
    return false;
  }
  function done(){f.reset();newVerify();syncResults();}
  newVerify();
  f.addEventListener('focusin',function(){formReadyAt=Math.max(formReadyAt,Date.now()+3000);},{once:true});
  f.addEventListener('submit',function(e){
    e.preventDefault();
    var b=f.querySelector('button[type="submit"]');
    syncResults();
    var d=new FormData(f);
    var honey=String(d.get('_honey')||'').trim();
    var blob=['name','message','phone','company','software','tasks','goals'].map(function(k){return d.get(k)||'';}).join('\n');
    if(honey||Date.now()<formReadyAt||looksLikeSpam(blob)){done();s.textContent=T.thanks;return;}
    var guess=parseInt(String(d.get('verify')||'').replace(/\s+/g,''),10);
    if(guess!==vA+vB){s.textContent=T.verifyErr;var vi=$('verify');if(vi)vi.focus();return;}
    b.disabled=true;s.textContent=T.sending;
    d.delete('verify');
    ['calculator_results','finder_results','readiness_results','software','tasks','goals'].forEach(function(k){if(!d.get(k))d.delete(k);});
    if(d.get('email'))d.set('_replyto',d.get('email'));
    fetch(f.action,{method:'POST',body:d,headers:{Accept:'application/json'}})
      .then(function(r){
        return r.json().then(function(data){
          var activating=data&&typeof data.message==='string'&&/activat/i.test(data.message);
          if((!r.ok||data.success===false||data.success==='false')&&!activating)throw data;
          return data;
        },function(){if(!r.ok)throw 0;});
      })
      .then(function(){done();s.textContent=T.thanks;})
      .catch(function(){
        var body='';
        d.forEach(function(val,key){if(key.charAt(0)!=='_'&&key!=='page')body+=key+': '+val+'\n';});
        s.textContent=T.fail;
        location.href='mailto:hello@axiomcreativestudios.com?subject='+encodeURIComponent('AI Automation request from '+(d.get('name')||''))+'&body='+encodeURIComponent(body);
      })
      .then(function(){b.disabled=false;});
  });
})();
