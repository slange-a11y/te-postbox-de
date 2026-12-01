/* Herobild: leichter Parallax beim Scrollen (nur Desktop, nicht bei "Bewegung reduzieren") */
(function(){
  var layer=document.querySelector('.has-art .ha-layer');
  if(!layer)return;
  var mqDesk=window.matchMedia('(min-width:1001px)');
  var mqCalm=window.matchMedia('(prefers-reduced-motion:reduce)');
  var ticking=false;
  function update(){
    ticking=false;
    if(!mqDesk.matches||mqCalm.matches){layer.style.transform='';return}
    var y=Math.min(window.scrollY,900);
    layer.style.transform='translate3d(0,'+(y*0.22).toFixed(1)+'px,0)';
  }
  function onScroll(){if(!ticking){ticking=true;requestAnimationFrame(update)}}
  window.addEventListener('scroll',onScroll,{passive:true});
  [mqDesk,mqCalm].forEach(function(m){m.addEventListener&&m.addEventListener('change',onScroll)});
  update();
})();
