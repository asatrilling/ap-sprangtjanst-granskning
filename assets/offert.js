/* Offertlådan på tjänstesidorna.
   Länkar till index.html?offert=<Tjänst> öppnar formuläret direkt på sidan i stället för att byta sida.
   Utan JavaScript fungerar länkarna som vanligt och leder till formuläret på startsidan.
   Formuläret skickas inte än – koppla det till info@ap-sprangtjanst.se vid driftsättning
   (samma koppling som formuläret på startsidan). */
(function(){
  var SERVICES=["Bergsprängning","Sprängning i trånga utrymmen","Sprängning för samhällsbyggnad","Borrning","Hydraulspräckning","Schakt- och markarbeten","Underlag för upphandling"];
  var html=
  '<div class="drawer" id="drawer" hidden>'+
  ' <div class="scrim" data-close></div>'+
  ' <div class="panel" role="dialog" aria-modal="true" aria-labelledby="drawerTitle">'+
  '  <button class="close" type="button" data-close>Stäng ✕</button>'+
  '  <p class="kicker">Begär offert</p>'+
  '  <h2 id="drawerTitle">Berätta om ert berg</h2>'+
  '  <form class="interest" id="formDrawer" novalidate>'+
  '   <div class="field"><label>Tjänst</label><div class="chips" data-chips></div></div>'+
  '   <div class="row2">'+
  '    <div class="field"><label for="d-namn">Namn</label><input id="d-namn" name="namn" autocomplete="name" required></div>'+
  '    <div class="field"><label for="d-tel">Telefon</label><input id="d-tel" name="tel" type="tel" autocomplete="tel" required></div>'+
  '   </div>'+
  '   <div class="row2">'+
  '    <div class="field"><label for="d-epost">E-post</label><input id="d-epost" name="epost" type="email" autocomplete="email"></div>'+
  '    <div class="field"><label for="d-ort">Ort / plats</label><input id="d-ort" name="ort" placeholder="t.ex. Bålsta"></div>'+
  '   </div>'+
  '   <div class="field"><label for="d-besk">Kort om jobbet</label><textarea id="d-besk" name="besk" placeholder="Vad ska göras, ungefär hur mycket berg, hur nära hus?"></textarea></div>'+
  '   <p class="note">Vi ringer upp inom 1–3 arbetsdagar. Har du bilder på berget eller tomten? Mejla dem gärna till <a href="mailto:info@ap-sprangtjanst.se">info@ap-sprangtjanst.se</a>, så går det snabbare att ge pris.</p>'+
  '   <p class="err" hidden></p>'+
  '   <button class="btn solid" type="submit">Skicka förfrågan</button>'+
  '   <p class="note">Vi behandlar dina uppgifter enligt vår <a href="integritetspolicy.html">integritetspolicy</a>.</p>'+
  '   <div class="receipt" hidden><h4>Tack! Vi hör av oss.</h4><p class="sum"></p>'+
  '    <p class="note">Förhandsvisning: formuläret skickas inte än. När sidan går live kopplas det till info@ap-sprangtjanst.se.</p></div>'+
  '  </form>'+
  ' </div>'+
  '</div>';
  document.body.insertAdjacentHTML('beforeend',html);
  var drawer=document.getElementById('drawer'),form=document.getElementById('formDrawer'),lastFocus=null;
  var chips=form.querySelector('[data-chips]');
  SERVICES.forEach(function(s,i){var l=document.createElement('label');l.innerHTML='<input type="checkbox" id="d-s'+i+'" name="tjanst" value="'+s+'"><span>'+s+'</span>';chips.appendChild(l)});
  form.addEventListener('submit',function(e){
    e.preventDefault();
    var fd=new FormData(form),t=fd.getAll('tjanst'),err=form.querySelector('.err');
    if(!fd.get('namn')||!fd.get('tel')){err.textContent='Fyll i namn och telefon så kan vi ringa upp.';err.hidden=false;return}
    if(!t.length){err.textContent='Välj minst en tjänst.';err.hidden=false;return}
    err.hidden=true;
    var r=form.querySelector('.receipt');
    r.querySelector('.sum').textContent=fd.get('namn')+', '+t.join(', ').toLowerCase()+(fd.get('ort')?' i '+fd.get('ort'):'')+'. Vi ringer '+fd.get('tel')+' inom 1–3 arbetsdagar.';
    r.hidden=false;form.querySelector('[type=submit]').hidden=true;
  });
  function open(service){
    lastFocus=document.activeElement;
    form.querySelectorAll('input[name=tjanst]').forEach(function(c){c.checked=(c.value===service)});
    form.querySelector('.receipt').hidden=true;form.querySelector('[type=submit]').hidden=false;
    drawer.hidden=false;document.body.style.overflow='hidden';
    setTimeout(function(){form.querySelector('input[name=namn]').focus()},50);
  }
  function close(){drawer.hidden=true;document.body.style.overflow='';if(lastFocus)lastFocus.focus()}
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href*="index.html?offert="]');
    if(!a||e.metaKey||e.ctrlKey||e.shiftKey)return;
    e.preventDefault();
    var s=new URL(a.href,location.href).searchParams.get('offert')||'';
    open(SERVICES.indexOf(s)>-1?s:'');
  });
  drawer.querySelectorAll('[data-close]').forEach(function(b){b.addEventListener('click',close)});
  addEventListener('keydown',function(e){if(e.key==='Escape'&&!drawer.hidden)close()});
})();
