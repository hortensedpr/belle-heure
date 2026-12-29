/* L'objet du moment : un par jour, puis un autre à la demande. La lecture à voix haute se lance et s'arrête ici. */
(function(){
 var O=[
  {t:'La Fiat 500',q:'Quelle a été votre première voiture ?',p:'Sortie en 1957, elle mesurait moins de trois mètres.',i:'fiat',a:'Fiat 500 jaune, vue de côté'},
  {t:'Le téléphone à cadran',q:'Quel numéro connaissez-vous encore par cœur ?',p:'On attendait que le cadran revienne avant de composer le chiffre suivant.',i:'telephone',a:'Téléphone noir à cadran, décroché',c:1},
  {t:'Le croissant du dimanche',q:'Où l’achetait-on, chez vous ?',p:'Au beurre ou ordinaire : chaque famille avait son avis.',i:'croissant',a:'Croissant doré sur un plateau en bois'},
  {t:'Le café entre amis',q:'Avec qui aimiez-vous prendre le café ?',p:'Noir, au lait, avec un sucre ou deux : on connaissait les goûts de chacun.',i:'cafes',a:'Table ronde vue du dessus, avec huit tasses de café'}],
  $=function(i){return document.getElementById(i)},k=Math.floor(Date.now()/864e5)%O.length,parle=false;
 function stop(){parle=false;try{speechSynthesis.cancel()}catch(e){}$('objSay').textContent='Écouter'}
 function pose(anime){var o=O[k],im=$('objImg');$('objScene').classList.toggle('clair',!!o.c);$('objT').textContent=o.t;$('objQ').textContent=o.q;$('objP').textContent=o.p;
  im.classList.remove('arrive');im.src='/img/'+o.i+'.webp';im.alt=o.a;if(anime){void im.offsetWidth;im.classList.add('arrive')}}
 $('objNext').addEventListener('click',function(){stop();k=(k+1)%O.length;pose(true);if($('objScene').getBoundingClientRect().top<0)window.scrollTo({top:0,behavior:document.documentElement.dataset.anim==='off'||matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})});
 $('objSay').addEventListener('click',function(){if(parle)return stop();var o=O[k];try{speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(o.t+'. '+o.p+' '+o.q);u.lang='fr-FR';u.rate=.85;u.onend=stop;speechSynthesis.speak(u);parle=true;$('objSay').textContent='Arrêter'}catch(e){}});
 window.addEventListener('hashchange',stop);pose(false);
})();
