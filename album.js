/* L'album photo : une page par souvenir. On tourne les pages ; la page du jour change chaque matin. La lecture à voix haute se lance et s'arrête ici. */
(function(){
 var O=[
  {t:'La 2 CV',q:'Quelle a été votre première voiture ?',p:'Présentée au Salon de Paris en 1948, elle était pensée pour les routes de campagne.',i:'deuxcv',a:'Une 2 CV rouge garée dans l’herbe',f:'50% 60%'},
  {t:'Les croissants du dimanche',q:'Dans quelle boulangerie les achetiez-vous ?',p:'Au beurre ou ordinaires : chaque famille avait son avis.',i:'croissants',a:'Une pile de croissants dorés',f:'50% 50%'},
  {t:'Étretat',q:'Alliez-vous à la mer ?',p:'La falaise forme une arche, avec une aiguille de pierre juste à côté.',i:'etretat',a:'L’arche et l’aiguille de craie d’Étretat',f:'55% 50%'},
  {t:'Le téléphone à cadran',q:'Quel numéro connaissez-vous encore par cœur ?',p:'On attendait que le cadran revienne avant de composer le chiffre suivant.',i:'telephone',a:'Téléphone noir à cadran, décroché',f:'70% 50%'},
  {t:'Le port de Honfleur',q:'Aimiez-vous regarder les bateaux ?',p:'Les hautes maisons se serrent autour du vieux bassin.',i:'honfleur',a:'Les hautes maisons de Honfleur au bord de l’eau',f:'70% 50%'},
  {t:'Le café entre amis',q:'Avec qui aimiez-vous prendre le café ?',p:'Noir, au lait, avec un sucre ou deux : on connaissait les goûts de chacun.',i:'cafes',a:'Table ronde vue du dessus, avec huit tasses de café',f:'50% 50%'},
  {t:'Le soir sur la Seine',q:'Quel pont de Paris préférez-vous ?',p:'Voici le Pont au Change, qui mène à l’île de la Cité.',i:'paris',a:'La Conciergerie et la Seine au crépuscule',f:'40% 60%'},
  {t:'Burano, en Italie',q:'Où partiez-vous en vacances ?',p:'Dans cette île de Venise, chaque maison a sa couleur.',i:'burano',a:'Canal bordé de maisons colorées au coucher du soleil',f:'30% 55%'}],
  $=function(i){return document.getElementById(i)},n=O.length,k=0,parle=false,jour=Math.floor(Date.now()/864e5)%n;
 O=O.slice(jour).concat(O.slice(0,jour)); // l'album s'ouvre chaque jour sur une autre page
 var nb=function(s){return s.replace(/ ([?!:;])/g,'\u00a0$1')};
 $('livre').innerHTML=O.map(function(o,j){return '<article class="page" style="--k:'+j+';--z:'+(n-j)+'"><div class="cote"><div class="photo" style="--r:'+[-1.4,1.1,-.8,1.5,-1][j%5]+'deg"><img src="/img/'+o.i+'.webp" alt="'+o.a+'" style="object-position:'+o.f+'"'+(j>1?' loading="lazy"':'')+'></div></div><div class="texte"><p class="nom">'+o.t+'</p><h1>'+nb(o.q)+'</h1><p>'+nb(o.p)+'</p></div></article>'}).join('');
 var P=[].slice.call($('livre').children);
 function stop(){parle=false;try{speechSynthesis.cancel()}catch(e){}$('albSay').textContent='Écouter la page'}
 function pose(){P.forEach(function(p,j){p.classList.toggle('lue',j<k);p.classList.toggle('la',j===k);p.setAttribute('aria-hidden',j===k?'false':'true')});
  $('albNext').textContent=k<n-1?'Tourner la page':'Revenir au début';$('albPrev').disabled=!k;$('albOu').textContent='Page '+(k+1)+' sur '+n}
 function va(j){stop();k=(j+n)%n;pose();if($('livre').getBoundingClientRect().top<0)window.scrollTo({top:0})}
 $('albNext').addEventListener('click',function(){va(k+1)});$('albPrev').addEventListener('click',function(){if(k)va(k-1)});
 $('albSay').addEventListener('click',function(){if(parle)return stop();var o=O[k];try{speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(o.t+'. '+o.p+' '+o.q);u.lang='fr-FR';u.rate=.85;u.onend=stop;speechSynthesis.speak(u);parle=true;$('albSay').textContent='Arrêter'}catch(e){}});
 // on peut aussi tourner la page du doigt
 var x0=null,y0;$('livre').addEventListener('pointerdown',function(e){x0=e.clientX;y0=e.clientY});
 window.addEventListener('pointerup',function(e){if(x0===null)return;var d=e.clientX-x0,v=Math.abs(e.clientY-y0);x0=null;if(Math.abs(d)<60||v>Math.abs(d))return;if(d<0&&k<n-1)va(k+1);if(d>0&&k)va(k-1)});
 $('livre').addEventListener('dragstart',function(e){e.preventDefault()});
 window.addEventListener('hashchange',stop);pose();
})();
