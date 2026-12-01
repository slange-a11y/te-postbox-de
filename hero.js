/* Lebendiger beim Scrollen: Parallax fuers Herobild und die Inhaltsbilder,
   sanftes Einblenden von Abschnitten und Karten.
   Nur Desktop (ab 1001px) und nicht bei "Bewegung reduzieren"; Handy und Tablet bleiben ruhig. */
(function(){
  var mqDesk=window.matchMedia('(min-width:1001px)');
  var mqCalm=window.matchMedia('(prefers-reduced-motion:reduce)');
  function active(){return mqDesk.matches&&!mqCalm.matches}
  var root=document.documentElement;
  var layer=document.querySelector('.has-art .ha-layer');
  var pics=[].slice.call(document.querySelectorAll('.pic'));
  var ticking=false;

  function update(){
    ticking=false;
    var on=active();
    root.classList.toggle('px',on);
    if(layer)layer.style.transform=on?'translate3d(0,'+(Math.min(window.scrollY,900)*0.22).toFixed(1)+'px,0)':'';
    if(!on)return;
    var vh=window.innerHeight;
    pics.forEach(function(p){
      var r=p.getBoundingClientRect();
      if(r.bottom<-100||r.top>vh+100)return;
      /* -1 (Bild unten im Fenster) bis +1 (oben): Bild wandert ca. 3 % gegen die Scrollrichtung */
      var k=((r.top+r.height/2)-vh/2)/(vh/2+r.height/2);
      k=Math.max(-1,Math.min(1,k));
      p.style.setProperty('--py',(k*r.height*0.03).toFixed(1)+'px');
    });
  }
  function onScroll(){if(!ticking){ticking=true;requestAnimationFrame(update)}}
  window.addEventListener('scroll',onScroll,{passive:true});
  window.addEventListener('resize',onScroll,{passive:true});
  [mqDesk,mqCalm].forEach(function(m){m.addEventListener&&m.addEventListener('change',onScroll)});
  update();

  /* Sanftes Einblenden: nur Elemente, die beim Laden noch unterhalb des Fensters liegen (kein Flackern) */
  if(!active()||!('IntersectionObserver' in window))return;
  var items=[];
  [].forEach.call(document.querySelectorAll('section:not(.hero) .sec-in, section:not(.hero) .story-text, section:not(.hero) .story-visual'),function(box){
    [].forEach.call(box.children,function(el){
      if(/grid/.test(el.className))[].push.apply(items,[].slice.call(el.children).map(function(c,i){c.style.setProperty('--rd',(i%4)*0.08+'s');return c}));
      else items.push(el);
    });
  });
  [].forEach.call(document.querySelectorAll('.pic-story'),function(el){items.push(el)});
  var vh=window.innerHeight;
  items=items.filter(function(el){return el.getBoundingClientRect().top>vh});
  items.forEach(function(el){el.classList.add('rv')});
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){if(!e.isIntersecting)return;var el=e.target;io.unobserve(el);el.classList.add('in');
      /* danach Klassen entfernen, damit Hover-Effekte der Karten wieder greifen */
      setTimeout(function(){el.classList.remove('rv','in');el.style.removeProperty('--rd')},1400)});
  },{rootMargin:'0px 0px -6% 0px'});
  items.forEach(function(el){io.observe(el)});
})();
