/* Le poste : une chaîne par jour, puis les autres à la demande (gros bouton du poste ou touche « Changer de chaîne »).
   La lecture à voix haute se lance et s'arrête ici. */
(function(){
 var O=[
  {t:'La Fiat 500',q:'Quelle a été votre première voiture ?',p:'Sortie en 1957, elle mesurait moins de trois mètres.',i:'fiat',a:'Fiat 500 jaune garée devant un mur',f:'50% 66%'},
  {t:'Le téléphone à cadran',q:'Quel numéro connaissez-vous encore par cœur ?',p:'On attendait que le cadran revienne avant de composer le chiffre suivant.',i:'telephone',a:'Téléphone noir à cadran, décroché',f:'50% 40%'},
  {t:'Burano, en Italie',q:'Où partiez-vous en vacances ?',p:'Dans cette île de Venise, chaque maison a sa couleur.',i:'burano',a:'Canal bordé de maisons colorées au coucher du soleil',f:'50% 55%'},
  {t:'Le croissant du dimanche',q:'Dans quelle boulangerie l’achetiez-vous ?',p:'Au beurre ou ordinaire : chaque famille avait son avis.',i:'croissant',a:'Croissant doré posé sur un plateau en bois',f:'60% 60%'},
  {t:'Le soir sur la Seine',q:'Quel pont de Paris préférez-vous ?',p:'Voici le Pont au Change, qui mène à l’île de la Cité.',i:'paris',a:'La Conciergerie et la Seine au crépuscule',f:'40% 60%'},
  {t:'Le café entre amis',q:'Avec qui aimiez-vous prendre le café ?',p:'Noir, au lait, avec un sucre ou deux : on connaissait les goûts de chacun.',i:'cafes',a:'Table ronde vue du dessus, avec huit tasses de café',f:'50% 50%'}],
  $=function(i){return document.getElementById(i)},k=Math.floor(Date.now()/864e5)%O.length,tours=k,parle=false,zap;
 var calme=function(){return document.documentElement.dataset.anim==='off'||matchMedia('(prefers-reduced-motion:reduce)').matches};
 function stop(){parle=false;try{speechSynthesis.cancel()}catch(e){}$('objSay').textContent='Écouter'}
 function pose(){var o=O[k],im=$('objImg');$('objT').textContent=o.t;$('objQ').textContent=o.q.replace(' ?','\u00a0?');$('objP').textContent=o.p;$('objN').textContent=k+1;im.src='/img/'+o.i+'.webp';im.alt=o.a;im.style.objectPosition=o.f}
 function change(d){stop();k=(k+d+O.length)%O.length;tours+=d;$('objDial').style.transform='rotate('+(-40+tours*55)+'deg)';
  clearTimeout(zap);if(calme())pose();else{$('ecran').classList.add('zappe');zap=setTimeout(function(){pose();zap=setTimeout(function(){$('ecran').classList.remove('zappe')},220)},170)}
  if($('ecran').getBoundingClientRect().top<0)window.scrollTo({top:0,behavior:calme()?'auto':'smooth'})}
 $('objNext').addEventListener('click',function(){change(1)});$('objDial').addEventListener('click',function(){change(1)});$('objPrev').addEventListener('click',function(){change(-1)});
 $('objSay').addEventListener('click',function(){if(parle)return stop();var o=O[k];try{speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(o.t+'. '+o.p+' '+o.q);u.lang='fr-FR';u.rate=.85;u.onend=stop;speechSynthesis.speak(u);parle=true;$('objSay').textContent='Arrêter'}catch(e){}});
 window.addEventListener('hashchange',stop);$('objDial').style.transform='rotate('+(-40+tours*55)+'deg)';pose();
 O.forEach(function(o){new Image().src='/img/'+o.i+'.webp'});
})();
