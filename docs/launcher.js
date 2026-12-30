// Launcher do Losttry CT para celular e tablet (funciona no navegador e instalado como app)
// · Perfis: cada um com os próprios mundos (o nome é o seu nome no multijogador)
// · Configurações antes de jogar (gráficos, distância, sensibilidade, idioma)
// · Novidades da versão
// · Atualiza sozinho: quando sai uma versão nova, o app baixa e pergunta se pode reiniciar
'use strict';
const $=id=>document.getElementById(id);
const store={get(k,d){try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(_){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(_){}}};
// ---- textos (português, inglês, espanhol) ----
const TX={
  en:{perfil:'Profile',inicio:'Home',perfis:'Profiles',config:'Settings',novaVersao:'A new version was downloaded.',reiniciar:'Restart and use it',instalarTxt:'Install Losttry CT on your phone: it opens like an app, without the browser bar, and works offline.',instalar:'Install',
    jogar:'Play',novidades:"What's new",perfisSub:'Each profile has its own worlds, character and options. The profile name is your name in multiplayer.',criar:'Create',novoNome:'New profile name',
    configSub:'Applied every time the game opens from the launcher. "As set in the game" keeps the option you chose inside the game.',graficos:'Graphics (shaders)',comoJogo:'As set in the game',desligados:'Off (lightest)',baixo:'Low',medio:'Medium',alto:'High',
    distancia:'Render distance',sens:'Touch sensitivity',idiomaJogo:'Game language',idiomaLauncher:'Launcher language',telaCheia:'Fullscreen and landscape when playing',usar:'Use',apagar:'Delete',emUso:'in use',
    versao:'version',pronto:'Ready to play',semInternet:'No internet — playing the saved version',iosInst:'To install on iPhone: tap Share and then "Add to Home Screen".',jaInst:'Installed as an app',apagarQ:'Delete the profile "{}" and all its worlds?',instalado:'Installed!'},
  es:{perfil:'Perfil',inicio:'Inicio',perfis:'Perfiles',config:'Ajustes',novaVersao:'Se descargó una versión nueva.',reiniciar:'Reiniciar y usarla',instalarTxt:'Instala Losttry CT en el celular: se abre como una app, sin la barra del navegador, y funciona sin internet.',instalar:'Instalar',
    jogar:'Jugar',novidades:'Novedades',perfisSub:'Cada perfil tiene sus propios mundos, personaje y opciones. El nombre del perfil es tu nombre en el multijugador.',criar:'Crear',novoNome:'Nombre del perfil nuevo',
    configSub:'Se aplican cada vez que el juego abre desde el launcher. "Como está en el juego" deja la opción que elegiste dentro del juego.',graficos:'Gráficos (shaders)',comoJogo:'Como está en el juego',desligados:'Apagados (más ligero)',baixo:'Bajo',medio:'Medio',alto:'Alto',
    distancia:'Distancia de visión',sens:'Sensibilidad del toque',idiomaJogo:'Idioma del juego',idiomaLauncher:'Idioma del launcher',telaCheia:'Pantalla completa y horizontal al jugar',usar:'Usar',apagar:'Borrar',emUso:'en uso',
    versao:'versión',pronto:'Listo para jugar',semInternet:'Sin internet — jugando la versión guardada',iosInst:'Para instalar en iPhone: toca Compartir y luego "Agregar a inicio".',jaInst:'Instalado como app',apagarQ:'¿Borrar el perfil "{}" y todos sus mundos?',instalado:'¡Instalado!'},
  pt:{usar:'Usar',apagar:'Apagar',emUso:'em uso',versao:'versão',pronto:'Pronto para jogar',semInternet:'Sem internet — jogando a versão guardada',iosInst:'Para instalar no iPhone: toque em Compartilhar e depois em "Adicionar à Tela de Início".',jaInst:'Instalado como app',apagarQ:'Apagar o perfil "{}" e todos os mundos dele?',instalado:'Instalado!'}};
const PT={};document.querySelectorAll('[data-t]').forEach(e=>PT[e.dataset.t]=e.textContent);document.querySelectorAll('[data-tp]').forEach(e=>PT[e.dataset.tp]=e.placeholder);
let UI=store.get('lt_m_ui',(navigator.language||'pt').slice(0,2));if(!TX[UI])UI='pt';
const t=k=>(TX[UI]&&TX[UI][k])||PT[k]||TX.pt[k]||k;
function applyLang(){document.documentElement.lang=UI==='pt'?'pt-BR':UI;document.querySelectorAll('[data-t]').forEach(e=>e.textContent=t(e.dataset.t));document.querySelectorAll('[data-tp]').forEach(e=>e.placeholder=t(e.dataset.tp));$('sUi').value=UI;drawProfiles();drawNews();stat()}
// ---- abas ----
function go(id){for(const s of document.querySelectorAll('.page'))s.hidden=s.id!==id;for(const b of document.querySelectorAll('.tab'))b.classList.toggle('on',b.dataset.go===id)}
document.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>go(b.dataset.go)));
// ---- perfis (o primeiro usa os mundos que já existiam no navegador) ----
let P=store.get('lt_m_profiles',null);if(!Array.isArray(P)||!P.length)P=[{id:'',name:(localStorage.getItem('lt_mpname')||'Jogador').slice(0,16)}];
let cur=store.get('lt_m_cur','');if(!P.some(p=>p.id===cur))cur=P[0].id;
const saveP=()=>{store.set('lt_m_profiles',P);store.set('lt_m_cur',cur)};
const me=()=>P.find(p=>p.id===cur)||P[0];
function drawProfiles(){const L=$('profList');L.textContent='';
  for(const p of P){const d=document.createElement('div');d.className='it'+(p.id===cur?' sel':'');const n=document.createElement('span');n.className='nm';n.textContent=p.name+(p.id===cur?' · '+t('emUso'):'');d.appendChild(n);
    if(p.id!==cur){const u=document.createElement('button');u.className='mc on';u.textContent=t('usar');u.onclick=()=>{cur=p.id;saveP();drawProfiles()};d.appendChild(u)}
    if(P.length>1&&p.id){const x=document.createElement('button');x.className='mc red';x.textContent=t('apagar');x.onclick=()=>{if(!confirm(t('apagarQ').replace('{}',p.name)))return;try{localStorage.removeItem('mundoDeBlocos.mundos.'+p.id)}catch(_){}P=P.filter(q=>q!==p);if(cur===p.id)cur=P[0].id;saveP();drawProfiles()};d.appendChild(x)}
    L.appendChild(d)}
  const m=me();$('meName').textContent=m.name;$('meAva').textContent=(m.name[0]||'?').toUpperCase()}
$('addProf').onclick=()=>{const n=$('newName').value.trim().slice(0,16);if(!n)return;const id=Math.random().toString(36).slice(2,10).replace(/[^a-z0-9]/g,'')||'p'+Date.now().toString(36);P.push({id,name:n});cur=id;saveP();$('newName').value='';drawProfiles()};
$('newName').addEventListener('keydown',e=>{if(e.key==='Enter')$('addProf').click()});
// ---- configurações ----
const S=store.get('lt_m_set',{shd:'',dist:'',sens:'',lang:'',full:true});
for(const[k,id]of[['shd','sShd'],['dist','sDist'],['sens','sSens'],['lang','sLang']]){$(id).value=S[k]??'';$(id).onchange=()=>{S[k]=$(id).value;store.set('lt_m_set',S)}}
$('sFull').checked=S.full!==false;$('sFull').onchange=()=>{S.full=$('sFull').checked;store.set('lt_m_set',S)};
$('sUi').onchange=()=>{UI=$('sUi').value;store.set('lt_m_ui',UI);applyLang()};
// ---- novidades e versão ----
let CL=[],VER='';
function drawNews(){const N=$('news');N.textContent='';for(const v of CL.slice(0,8)){const d=document.createElement('div');d.className='nv';const h=document.createElement('b');h.textContent=t('versao')+' '+v.version;d.appendChild(h);
  const u=document.createElement('ul');for(const n of v.notes||[]){const li=document.createElement('li');li.textContent=n;u.appendChild(li)}d.appendChild(u);N.appendChild(d)}}
function stat(){$('pstat').textContent=(navigator.onLine?t('pronto'):t('semInternet'))+(VER?' · '+t('versao')+' '+VER:'');$('ver').textContent=VER?'Losttry CT '+VER:''}
fetch('changelog.json',{cache:'no-cache'}).then(r=>r.json()).then(j=>{CL=Array.isArray(j)?j:[];VER=CL[0]?.version||'';drawNews();stat()}).catch(()=>{});
addEventListener('online',stat);addEventListener('offline',stat);
// ---- jogar: leva as opções e o perfil para o jogo ----
$('play').onclick=()=>{const m=me(),o={};if(S.shd!=='')o.shd=+S.shd;if(S.dist!=='')o.dist=+S.dist;if(S.sens!=='')o.sens=+S.sens;if(S.lang)o.lang=S.lang;
  store.set('lt_launch',{name:m.name,version:VER,opts:o,t:Date.now()});try{localStorage.setItem('lt_mpname',m.name)}catch(_){}
  if(S.full!==false){try{const de=document.documentElement;if(de.requestFullscreen)de.requestFullscreen({navigationUI:'hide'}).then(()=>screen.orientation?.lock?.('landscape')).catch(()=>{})}catch(_){}}
  location.href='jogo/index.html?l=1'+(m.id?'&perfil='+m.id:'')};
// ---- instalar como app e atualizar sozinho ----
let instEv=null;const standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();instEv=e;if(!standalone)$('inst').hidden=false});
addEventListener('appinstalled',()=>{$('inst').hidden=true;instEv=null});
$('instBtn').onclick=async()=>{if(instEv){instEv.prompt();const r=await instEv.userChoice.catch(()=>null);if(r?.outcome==='accepted')$('inst').hidden=true;instEv=null}else alert(t('iosInst'))};
if(!standalone&&/iphone|ipad|ipod/i.test(navigator.userAgent)){$('inst').hidden=false}
if('serviceWorker'in navigator&&location.protocol!=='file:'){navigator.serviceWorker.register('sw.js').then(reg=>{
  const ask=w=>{if(!w)return;$('upd').hidden=false;$('updBtn').onclick=()=>w.postMessage('pular')};
  if(reg.waiting&&navigator.serviceWorker.controller)ask(reg.waiting);
  reg.addEventListener('updatefound',()=>{const w=reg.installing;w&&w.addEventListener('statechange',()=>{if(w.state==='installed'&&navigator.serviceWorker.controller)ask(w)})});
  setInterval(()=>reg.update().catch(()=>{}),30*60*1000)}).catch(()=>{});
  let reloaded=false;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(reloaded)return;reloaded=true;location.reload()})}
saveP();applyLang();
