/* Herobild: dezenter Parallax beim Scrollen (nur Desktop, nicht bei "Bewegung reduzieren") */
(function(){
  var layer=document.querySelector('.hero.has-art .ha-layer');
  if(!layer)return;
  var mqDesk=window.matchMedia('(min-width:1001px)');
  var mqCalm=window.matchMedia('(prefers-reduced-motion:reduce)');
  var svg=layer.querySelector('svg');
  function sync(){
    if(svg&&svg.pauseAnimations){
      if(mqDesk.matches&&!mqCalm.matches){svg.unpauseAnimations()}else{svg.pauseAnimations()}
    }
  }
  var ticking=false;
  function onScroll(){
    if(ticking)return;ticking=true;
    requestAnimationFrame(function(){
      ticking=false;
      if(!mqDesk.matches||mqCalm.matches){layer.style.transform='';return}
      var y=Math.min(window.scrollY,900);
      layer.style.transform='translate3d(0,'+(y*0.22).toFixed(1)+'px,0)';
    });
  }
  window.addEventListener('scroll',onScroll,{passive:true});
  [mqDesk,mqCalm].forEach(function(m){m.addEventListener&&m.addEventListener('change',function(){sync();onScroll()})});
  sync();onScroll();
})();
