/* "Våra tjänster" i sidhuvudet fälls ner som ett draperi med alla tjänstesidor (Emma 2026-12-12).
   Utan JS ligger länken kvar och går till #tjanster på startsidan. */
(function(){
  var TJ=[
    ['bergsprangning.html','Bergsprängning','Husgrunder, VA, vägar, tomter'],
    ['sprangning-trangautrymmen.html','Sprängning i trånga utrymmen','Inpå husknuten och i källaren'],
    ['sprangning-samhallsbyggnad.html','Sprängning för samhällsbyggnad','Väg, järnväg, VA, tunnlar'],
    ['borrning.html','Borrning','Nio borrvagnar och handhållen borr'],
    ['hydraulspraeckning.html','Hydraulspräckning','Utan sprängämne, små vibrationer'],
    ['schakt-markarbeten.html','Schakt- och markarbeten','Grävmaskin, hjullastare, snöröjning']
  ];
  var here=location.pathname.split('/').pop()||'index.html';
  document.querySelectorAll('.top a.btn[href$="#tjanster"]').forEach(function(a,i){
    var id='tjMeny'+i, w=document.createElement('div'); w.className='meny';
    var b=document.createElement('button'); b.type='button'; b.className=a.className+' meny-knapp';
    b.setAttribute('aria-expanded','false'); b.setAttribute('aria-controls',id);
    b.innerHTML='<span class="meny-lang">Våra tjänster</span><span class="meny-kort">Tjänster</span><span class="meny-pil" aria-hidden="true"></span>';
    var p=document.createElement('div'); p.className='meny-panel'; p.id=id; p.hidden=true;
    var h='<ul>';
    TJ.forEach(function(t){h+='<li><a href="'+t[0]+'"'+(t[0]===here?' aria-current="page"':'')+'><b>'+t[1]+'</b><span>'+t[2]+'</span></a></li>'});
    h+='</ul><a class="meny-alla" href="'+a.getAttribute('href')+'">Se alla tjänster med bilder →</a>';
    p.innerHTML=h; w.appendChild(b); w.appendChild(p); a.replaceWith(w);
    function oppna(o){
      b.setAttribute('aria-expanded',o?'true':'false');
      if(o){p.hidden=false;requestAnimationFrame(function(){w.classList.add('open')})}
      else{w.classList.remove('open');setTimeout(function(){if(!w.classList.contains('open'))p.hidden=true},380)}
    }
    b.addEventListener('click',function(e){e.stopPropagation();oppna(!w.classList.contains('open'))});
    document.addEventListener('click',function(e){if(!w.contains(e.target))oppna(false)});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&w.classList.contains('open')){oppna(false);b.focus()}});
    p.querySelector('.meny-alla').addEventListener('click',function(){oppna(false)});
  });
})();
