/* La fenêtre : des volets s'ouvrent sur un lieu, et une question lance la conversation. Le lieu du jour change chaque matin.
   Les volets sont neuf images fixes jouées l'une après l'autre ; la photo est derrière. */
(function(){
 var V=[
  {t:'Étretat',q:'Alliez-vous à la mer ?',p:'La falaise forme une arche, avec une aiguille de pierre juste à côté.',i:'etretat',m:'62% 50%',l:'50% 50%'},
  {t:'La clairière',q:'Vous promeniez-vous en forêt ?',p:'Deux cerfs broutent dans l’herbe haute, au bord des sapins.',i:'clairiere',m:'74% 50%',l:'60% 50%'},
  {t:'Le port de Honfleur',q:'Aimiez-vous regarder les bateaux ?',p:'Les hautes maisons se serrent autour du vieux bassin.',i:'honfleur',m:'74% 50%',l:'60% 50%'},
  {t:'La 2 CV',q:'Quelle a été votre première voiture ?',p:'Présentée au Salon de Paris en 1948, elle était pensée pour les routes de campagne.',i:'deuxcv',m:'42% 60%',l:'50% 62%'},
  {t:'Burano, en Italie',q:'Où partiez-vous en vacances ?',p:'Dans cette île de Venise, chaque maison a sa couleur.',i:'burano',m:'22% 50%',l:'40% 50%'},
  {t:'Le sentier de la falaise',q:'Quelle promenade refaisiez-vous toujours ?',p:'Quelqu’un marche seul sur la crête, face à la mer.',i:'falaise',m:'58% 50%',l:'45% 50%'},
  {t:'Le soir sur la Seine',q:'Quel pont de Paris préférez-vous ?',p:'Voici le Pont au Change, qui mène à l’île de la Cité.',i:'paris',m:'42% 50%',l:'40% 50%'},
  {t:'La vallée',q:'Alliez-vous à la montagne ?',p:'Une rivière serpente entre les sapins, sous les dernières neiges.',i:'montagne',m:'52% 50%',l:'50% 50%'}],
  A=['000','008','018','030','043','056','067','076','082'],FIN=8,$=function(i){return document.getElementById(i)},
  n=V.length,k=Math.floor(Date.now()/864e5)%n,f=FIN,occupe=false,parle=false,raf=0,attente=0,large=matchMedia('(min-width:700px)'),cadre=$('cadre'),murs=[],photos=[],prets=null;
 var nb=function(s){return s.replace(/ ([?!:;])/g,'\u00a0$1').replace(/-/g,'\u2011')};
 function calme(){return document.documentElement.getAttribute('data-anim')==='off'||matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.dataset.c==='fort'}
 function photo(j){if(photos[j])return photos[j];var i=new Image();i.src='/img/'+V[j].i+'.webp';i.alt='';photos[j]=i;$('vue').appendChild(i);return i}
 function cale(){photos.forEach(function(i,j){if(i)i.style.objectPosition=large.matches?V[j].l:V[j].m})}
 // les images des volets ne sont chargées que pour la taille d'écran utilisée, la fenêtre ouverte d'abord
 function volets(){murs.forEach(function(i){i.remove()});var g=large.matches?'bur':'tel';
  murs=A.map(function(a){var i=new Image();i.className='mur';i.alt='';i.draggable=false;i.dataset.s='/img/volets/'+g+'-'+a+'.webp';cadre.appendChild(i);return i});
  murs[FIN].src=murs[FIN].dataset.s;prets=null;image(f)}
 function charge(){return prets=prets||Promise.all(murs.map(function(i){if(!i.src)i.src=i.dataset.s;return i.decode?i.decode().catch(function(){}):1}))}
 function image(x){f=x;murs.forEach(function(i,j){i.style.opacity=j===x?1:0})}
 function texte(){var v=V[k];$('fenNom').textContent=v.t;$('fenQ').textContent=nb(v.q);$('fenP').textContent=nb(v.p)}
 function montre(){photos.forEach(function(i,j){if(i)i.style.opacity=j===k?1:0});photo(k).style.opacity=1;cale();texte();setTimeout(function(){photo((k+1)%n).style.opacity=0;cale()},1200)}
 function joue(but,T,fin){var d=f,t0=0;cancelAnimationFrame(raf);(function pas(t){if(!t0&&t)t0=t;var x=t?Math.min(1,(t-t0)/T):0,e=x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2,y=Math.round(d+(but-d)*e);if(y!==f)image(y);if(x<1)raf=requestAnimationFrame(pas);else fin()})(0)}
 function ouvre(){joue(FIN,1500,function(){occupe=false});setTimeout(function(){$('mot').classList.remove('cache')},650)}
 function va(j){if(occupe)return;stop();j=(j+n)%n;if(j===k)return;
  if(calme()){k=j;montre();haut();return}
  occupe=true;$('mot').classList.add('cache');haut();
  charge().then(function(){joue(0,850,function(){k=j;var i=photo(k);montre();var suite=function(){attente=setTimeout(ouvre,280)};i.decode?i.decode().then(suite,suite):suite()})})}
 function haut(){if($('piece').getBoundingClientRect().top<0)window.scrollTo({top:0,behavior:calme()?'auto':'smooth'})}
 function stop(){if(parle)try{speechSynthesis.cancel()}catch(e){}parle=false;$('fenSay').textContent='Écouter'}
 $('fenNext').addEventListener('click',function(){va(k+1)});$('fenPrev').addEventListener('click',function(){va(k-1)});
 $('fenSay').addEventListener('click',function(){if(parle)return stop();var v=V[k];try{speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(v.t+'. '+v.p+' '+v.q);u.lang='fr-FR';u.rate=.85;u.onend=stop;speechSynthesis.speak(u);parle=true;$('fenSay').textContent='Arrêter'}catch(e){}});
 // la vue glisse un peu derrière le cadre, comme quand on bouge la tête
 var mx=0,my=0,x=0,y=0,rg=0;
 $('piece').addEventListener('pointermove',function(e){if(e.pointerType==='touch'||calme())return;mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1;if(!rg)rg=requestAnimationFrame(pas)});
 function pas(){x+=(mx-x)*.07;y+=(my-y)*.07;$('vue').style.setProperty('--x',(-x*20).toFixed(1)+'px');$('vue').style.setProperty('--y',(-y*11).toFixed(1)+'px');rg=Math.abs(mx-x)+Math.abs(my-y)>.004?requestAnimationFrame(pas):0}
 large.addEventListener('change',function(){cancelAnimationFrame(raf);clearTimeout(attente);occupe=false;f=FIN;volets();cale();$('mot').classList.remove('cache')});
 window.addEventListener('hashchange',stop);
 volets();montre();
 // la première fois, on voit les volets s'ouvrir ; ensuite la fenêtre est déjà ouverte
 var vu=0;try{vu=sessionStorage.getItem('fenetre')}catch(e){}
 if(!vu&&!calme()&&(!location.hash||location.hash==='#accueil')){occupe=true;
  charge().then(function(){image(0);var go=function(){if(document.querySelector('.gd[open]'))return attente=setTimeout(go,400);try{sessionStorage.setItem('fenetre','1')}catch(e){}ouvre()};attente=setTimeout(go,600)})}
 else window.addEventListener('load',function(){setTimeout(charge,1500)});
})();
