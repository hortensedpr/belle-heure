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
 var livre=$('livre'),anim=0,feuille=null,q=0,sens=1,A=0,B=0,NB=0;
 function calme(){return document.documentElement.getAttribute('data-anim')==='off'||matchMedia('(prefers-reduced-motion: reduce)').matches}
 function pose(){P.forEach(function(p,j){p.classList.toggle('g',j===k);p.classList.toggle('d',j===k);p.setAttribute('aria-hidden',j===k?'false':'true')});
  $('albNext').textContent=k<n-1?'Tourner la page':'Revenir au début';$('albPrev').disabled=!k;$('albOu').textContent='Page '+(k+1)+' sur '+n}
 // La page est découpée en bandes verticales : chacune pivote un peu plus que la précédente, et le papier se courbe.
 function ouvre(vers){
  ferme();A=Math.min(k,vers);B=Math.max(k,vers);var large=innerWidth>=900,r=livre.getBoundingClientRect(),w=large?r.width/2:r.width,h=r.height;NB=large?14:10;var sw=w/NB;
  feuille=document.createElement('div');feuille.className='feuillet'+(large?' large':'');feuille.setAttribute('aria-hidden','true');feuille.style.left=large?'50%':'0';feuille.sw=sw;feuille.b=[];
  var av=large?P[A].querySelector('.texte'):P[A],ar=large?P[B].querySelector('.cote'):null;
  for(var m=0;m<NB;m++){var d=document.createElement('div');d.className='bande';d.style.width=(sw+.8)+'px';
   var f=document.createElement('div');f.className='face';var c=av.cloneNode(true);c.classList.add('copie');c.removeAttribute('aria-hidden');c.style.width=w+'px';c.style.height=h+'px';c.style.left=-m*sw+'px';f.appendChild(c);
   var e=document.createElement('div');e.className='face dos';if(ar){var c2=ar.cloneNode(true);c2.classList.add('copie');c2.style.width=w+'px';c2.style.height=h+'px';c2.style.left=-(NB-1-m)*sw+'px';e.appendChild(c2)}
   var o=document.createElement('i');d.appendChild(f);d.appendChild(e);d.appendChild(o);feuille.appendChild(d);feuille.b.push(d)}
  livre.appendChild(feuille);P.forEach(function(p,j){p.classList.toggle('g',large?j===A:j===B);p.classList.toggle('d',j===B)})}
 function ferme(){cancelAnimationFrame(anim);anim=0;if(feuille){feuille.remove();feuille=null}}
 function plie(v){q=v;var c=Math.sin(Math.PI*q),x=0,z=0,s=feuille.sw;feuille.b.forEach(function(b,m){var a=-180*q+c*(74*m/NB-26),r=a*Math.PI/180;
   b.style.transform='translate3d('+x.toFixed(2)+'px,0,'+z.toFixed(2)+'px) rotateY('+a.toFixed(2)+'deg)';b.lastChild.style.opacity=(c*.3*Math.min(1,Math.abs(Math.sin(r)))).toFixed(3);b.lastChild.style.transform='translateZ('+(Math.cos(r)>0?.6:-.6)+'px)';x+=Math.cos(r)*s;z-=Math.sin(r)*s})}
 function file(but,fin){var d=q,t0=0,T=Math.max(260,1050*Math.abs(but-d));cancelAnimationFrame(anim);(function pas(t){if(!t0&&t)t0=t;var e=t?Math.min(1,(t-t0)/T):0,l=e<.5?2*e*e:1-Math.pow(-2*e+2,2)/2;plie(d+(but-d)*l);if(e<1)anim=requestAnimationFrame(pas);else fin()})(0)}
 function va(j){stop();j=(j+n)%n;if(j===k)return;var av=j>k,garde=feuille&&(av?B===j&&A===k:A===j&&B===k);
  if(calme()){ferme();k=j;pose();remonte();return}
  if(!garde){ouvre(j);plie(av?0:1)}k=j;var L=P[k];$('albNext').disabled=false;file(av?1:0,function(){pose();ferme()});P.forEach(function(p){p.setAttribute('aria-hidden',p===L?'false':'true')});
  $('albNext').textContent=k<n-1?'Tourner la page':'Revenir au début';$('albPrev').disabled=!k;$('albOu').textContent='Page '+(k+1)+' sur '+n;remonte()}
 function remonte(){if(livre.getBoundingClientRect().top<0)window.scrollTo({top:0})}
 $('albNext').addEventListener('click',function(){va(k+1)});$('albPrev').addEventListener('click',function(){if(k)va(k-1)});
 $('albSay').addEventListener('click',function(){if(parle)return stop();var o=O[k];try{speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(o.t+'. '+o.p+' '+o.q);u.lang='fr-FR';u.rate=.85;u.onend=stop;speechSynthesis.speak(u);parle=true;$('albSay').textContent='Arrêter'}catch(e){}});
 // on peut aussi tourner la page du doigt : elle suit le mouvement, et retombe si on lâche trop tôt
 var x0=null,y0=0,tire=false,v0=0;
 livre.addEventListener('pointerdown',function(e){if(e.button||anim)return;x0=e.clientX;y0=e.clientY;tire=false});
 window.addEventListener('pointermove',function(e){if(x0===null)return;var d=e.clientX-x0;
  if(!tire){if(Math.abs(d)<12||Math.abs(e.clientY-y0)>Math.abs(d))return;v0=d<0?k+1:k-1;if(v0<0||v0>=n||calme()){return}stop();ouvre(v0);tire=true;try{getSelection().removeAllRanges()}catch(x){}livre.classList.add('main')}
  var w=livre.clientWidth*(innerWidth>=900?.9:.95),p=Math.min(1,Math.max(0,(v0>k?-d:d)/w));plie(v0>k?p:1-p)});
 function lache(e){if(x0===null)return;livre.classList.remove('main');var d=e.clientX-x0;x0=null;
  if(tire){tire=false;var p=v0>k?q:1-q;if(e.type!=='pointercancel'&&p>.2)va(v0);else file(v0>k?0:1,function(){pose();ferme()});return}
  if(calme()&&Math.abs(d)>60&&Math.abs(e.clientY-y0)<Math.abs(d)){if(d<0&&k<n-1)va(k+1);if(d>0&&k)va(k-1)}}
 window.addEventListener('pointerup',lache);window.addEventListener('pointercancel',lache);window.addEventListener('resize',function(){if(feuille&&!tire){ferme();pose()}});
 $('livre').addEventListener('dragstart',function(e){e.preventDefault()});
 window.addEventListener('hashchange',stop);pose();
})();
