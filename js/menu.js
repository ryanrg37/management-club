// Menu du jeu : 5 rubriques, des sections, puis des pages. Barre de recherche globale.
// Pour ajouter une page : l'inscrire dans MENU. Une page oubliée est rangée dans Accueil › Outils.
const MENU=[
 ['portail','Accueil',[
  ['Portail',[['accueil','Portail']]],
  ['Agenda',[['agenda','À venir'],['calendrier','Calendrier']]],
  ['Président',[['president','Profil'],['carriere','Carrière'],['palmares','Palmarès et records']]],
  ['Vidéothèque',[['videos','Vidéothèque']]],
  ['Modes et défis',[['defis','Modes de jeu'],['partage','Défi entre amis et sauvegarde']]],
  ['Outils',[['outils','Outils']]]]],
 ['effectif','Équipe',[
  ['Joueurs',[['effectif','Effectif'],['fiches','Fiches'],['stats','Statistiques']]],
  ['Tactique et matchs',[['compo','Tactique'],['prepa','Préparation'],['matchs','Jour de match']]],
  ['Entraînement',[['entrainement','Séances'],['centre','Centre d’entraînement']]],
  ['Vestiaire et santé',[['vestiaire','Vestiaire'],['medical','Pôle médical']]],
  ['Staff',[['staff','Staff'],['coach','Entraîneur'],['organi','Organigramme']]],
  ['Jeunes et sections',[['formation','Centre de formation'],['academie','Académie'],['reserve','Réserve'],['feminines','Section féminine'],['sections','École et clubs affiliés']]]]],
 ['recrut','Mercato',[
  ['Vue d’ensemble',[['recrutement','Vue d’ensemble']]],
  ['Acheter et vendre',[['mercato','Marché'],['mercato5','Contrats, agents et clauses']]],
  ['Carte de détection',[['carte','Carte de détection']]],
  ['Clubs partenaires',[['reseau','Réseau multi-clubs']]]]],
 ['compet','Compétitions',[
  ['Championnats',[['monde','Vue rapide'],['championnats','Classements complets']]],
  ['Coupes',[['arbre','Arbre des coupes'],['europe','Coupes d’Europe']]],
  ['Sélections',[['inter','Équipes nationales']]],
  ['Monde du foot',[['foot','Résultats et transferts'],['monde5','Règles, prix et actualité']]]]],
 ['club','Club',[
  ['Le club',[['club','Vue d’ensemble'],['histoire','Histoire'],['archives','Archives'],['studio','Blason et couleurs']]],
  ['Argent',[['finances','Finances'],['eco','Budget prévisionnel'],['economie','Droits TV et bilan'],['sponsors','Sponsors'],['boutique','Boutique']]],
  ['Stade',[['stade','Stade'],['projets','Projets'],['billet','Billetterie'],['buvette','Buvette']]],
  ['Supporters',[['supporters','Supporters'],['tribunes','Tribunes']]],
  ['Médias',[['medias','Médias du club'],['presse','Presse et image']]],
  ['Direction',[['conseil','Conseil'],['gouv','Gouvernance'],['intendance','Intendance']]]]]];
// Mots que l'on tape naturellement et qui ne figurent pas dans le nom de la page.
const MENUK={accueil:'accueil tableau de bord resume',agenda:'date planning echeance',calendrier:'match date programme resultats',president:'reputation competences traits projet de jeu',carriere:'succes scenario trophees',palmares:'titres trophees record coupe gagnee',videos:'cinematique video film trophee but resume match carriere telecharger enregistrer partager',defis:'difficulte scenario mode selectionneur',partage:'sauvegarde export import ami classement en ligne',outils:'reglages parametres options taille texte son accessibilite raccourcis messages notifications',effectif:'joueurs equipe contrat prolonger vendre salaire',fiches:'joueur attributs valeur comparaison',stats:'buteurs passeurs notes',compo:'tactique composition onze formation schema remplacants tireurs',prepa:'causerie adversaire avant match',matchs:'direct live arbitre amical rivalite gala',entrainement:'seance physique fatigue condition',centre:'terrains salle analyse video hebergement',vestiaire:'moral ambiance clans humeur',medical:'blessure blesse infirmerie medecin charge fatigue',staff:'adjoint recruteur preparateur embaucher',coach:'entraineur licencier virer',organi:'organigramme employes',formation:'jeunes u19 detection',academie:'jeunes u15 educateurs',reserve:'equipe b jeunes',feminines:'femmes feminine equipe',sections:'ecole de foot stage club amateur satellite',recrutement:'transferts offres rumeurs recrue',mercato:'transferts acheter vendre joueur offre pret libre recherche',mercato5:'clause agent contrat negociation cible grille salaires',carte:'recruteur scout pays detection',reseau:'multi club filiale',monde:'classement ligue championnat',championnats:'classement ligue resultats journee buteurs',arbre:'coupe de france tableau tirage',europe:'ligue des champions europa conference uefa',inter:'selection nationale coupe du monde euro international',foot:'transferts monde bulletins',monde5:'fifa ballon d or regles stars actualite',club:'fiche historique',histoire:'musee legendes records',archives:'statistiques matchs passes',studio:'ecusson logo couleurs maillot nom surnom',finances:'argent tresorerie revenus depenses banque pret emprunt dette budget',eco:'budget plan fiscalite impots',economie:'droits tv television proprietaire bilan comptable urgence',sponsors:'sponsor maillot naming partenaire argent contrat',boutique:'maillots vente magasin merchandising equipementier',stade:'tribune capacite agrandir loges eclairage pelouse',projets:'travaux wifi securite sieges',billet:'billets prix abonnements affluence entree',buvette:'biere frites restauration prix',supporters:'fans reseaux sociaux ultras tifo',tribunes:'ultras kop groupes charte',medias:'chaine video application',presse:'journal journaliste image conference',conseil:'objectif actionnaires investisseur dncg',gouv:'gouvernance votes administrateurs mairie',intendance:'bureaux employes logiciel'};
const MENUI={portail:'<path d="M3 11 12 4l9 7v9h-6v-6H9v6H3Z"/>',effectif:'<path d="M8 4 3 7l2 4 2-1v10h10V10l2 1 2-4-5-3c-1 2-7 2-8 0Z"/>',recrut:'<path d="M4 8h13l-4-4M20 16H7l4 4"/>',compet:'<path d="M7 4h10v6a5 5 0 0 1-10 0ZM7 6H3c0 4 2 5 4 5M17 6h4c0 4-2 5-4 5M12 15v5M8 20h8"/>',club:'<path d="M12 3 20 6v6c0 5-4 7.500-8 9-4-1.500-8-4-8-9V6Z"/>'};
const menuIc=k=>`<svg class="mi" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${MENUI[k]||''}</svg>`;
const MENU_LOUPE='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="10.500" cy="10.500" r="6.500"/><path d="m15.500 15.500 5 5"/></svg>';
// NAV garde son format d'origine : raccourcis clavier, balayage et favoris s'en servent.
{const known=new Set(MENU.flatMap(G=>G[2].flatMap(s=>s[1].map(p=>p[0])))),names=Object.fromEntries(TABS);
 NAV.flatMap(G=>G[2]).forEach(([k,n])=>{if(!known.has(k)){known.add(k);MENU[0][2].find(s=>s[0]==='Outils')[1].push([k,n])}});
 NAV.length=0;MENU.forEach(([g,n,secs])=>{NAV.push([g,n,secs.flatMap(([sn,ps])=>ps.map(([k,pn])=>[k,pn]))])});
 for(const k in NAVK)delete NAVK[k];NAV.forEach(([g,,s])=>s.forEach(([k])=>{NAVK[k]=g;if(!names[k])TABS.push([k,k])}))}
const menuSec=k=>{for(const [g,gn,secs] of MENU)for(const s of secs)if(s[1].some(p=>p[0]===k))return {g,gn,s};return {g:'portail',gn:'Accueil',s:MENU[0][2][0]}};
// On revient sur la dernière page vue de chaque section, pour ne pas refaire le chemin.
const menuLast={};
{const _s=shell;shell=function(){_s.apply(this,arguments);const M=menuSec(tab);menuLast[M.g+M.s[0]]=tab;
  const first=(g,s)=>{const l=menuLast[g+s[0]];return s[1].some(p=>p[0]===l)?l:s[1][0][0]};
  $('mainnav').innerHTML=MENU.map(([g,n,secs])=>{const b=badgeN(g);return `<div class="ng ${g===M.g?'on':''}"><a href="#${secs[0][1][0][0]}" class="ngm" ${g===M.g?'aria-current="true"':''}>${menuIc(g)}<span>${n}</span>${b?`<span class="bdg">${b}</span>`:''}</a><div class="dd">${secs.map(s=>`<div class="dds"><a href="#${s[1][0][0]}" class="ddt ${g===M.g&&s===M.s?'on':''}">${s[0]}</a>${s[1].length>1?`<span class="ddp">${s[1].map(([k,pn])=>`<a href="#${k}" class="${k===tab?'on':''}">${pn}</a>`).join('')}</span>`:''}</div>`).join('')}</div></div>`}).join('');
  $('tabs').innerHTML=MENU.find(x=>x[0]===M.g)[2].map(s=>`<a href="#${first(M.g,s)}" class="${s===M.s?'on':''}">${s[0]}</a>`).join('');
  let P=$('mpages');if(!P){P=document.createElement('nav');P.id='mpages';P.setAttribute('aria-label','Pages de la section');document.querySelector('header.top').after(P)}
  P.innerHTML=M.s[1].length>1?M.s[1].map(([k,n])=>`<a href="#${k}" class="${k===tab?'on':''}" ${k===tab?'aria-current="page"':''}>${n}</a>`).join(''):'';P.style.display=M.s[1].length>1?'':'none';
  if(!$('msearch')){const b=document.createElement('button');b.id='msearch';b.type='button';b.title='Rechercher (/ ou Ctrl+K)';b.setAttribute('aria-label','Rechercher');b.innerHTML=MENU_LOUPE+'<span>Rechercher</span>';b.onclick=e=>{e.stopPropagation();srOpen()};document.querySelector('.tbr').prepend(b)}
  const on=$('tabs').querySelector('.on');if(on&&menuLast.v!==tab){const T=$('tabs');T.scrollLeft=on.offsetLeft-T.offsetLeft-40}menuLast.v=tab}}

// ---------- recherche ----------
const srN=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’']/g,' ').replace(/œ/g,'oe');
const srLs=()=>{try{return JSON.parse(lsG('pdc-rec','[]'))||[]}catch(e){return []}};
{const _r=route;route=function(){const r=_r.apply(this,arguments);try{lsS('pdc-rec',JSON.stringify([tab,...srLs().filter(k=>k!==tab)].slice(0,6)))}catch(e){}return r};window.removeEventListener('hashchange',_r);window.addEventListener('hashchange',()=>route())}
const srPage=k=>{for(const [g,gn,secs] of MENU)for(const [sn,ps] of secs)for(const [pk,pn] of ps)if(pk===k)return {ic:menuIc(g),t:pn,s:sn===pn?gn:gn+' › '+sn,go:()=>{location.hash=k;if(tab!==k)route()},k}};
const SRACT=[['Continuer la partie','avancer jour suivant',()=>$('gobtn').click()],['Prochain événement','avancer match suivant passer',()=>$('skipbtn').click()],['Paramètres','reglages options son graphismes',()=>act('fiset')],['Aide sur cette page','aide comprendre',()=>act('fihelp')],['Tutoriel','aide debuter apprendre',()=>act('uitut')],['Raccourcis clavier','touches clavier',()=>act('uiv','keys')],['Messages','notifications courrier',()=>act('uiv','msg')]];
// Surnoms courants des clubs, complétés par le vrai nom affiché dans le jeu.
const SRALI={psg:'paris saint-germain',om:'marseille',ol:'lyon',asse:'saint-etienne',losc:'lille',barca:'barcelon',real:'real madrid',atletico:'atletico madrid','man u':'manchester united',city:'manchester city',spurs:'tottenham',juve:'juventus',bvb:'dortmund',bayern:'bayern',benfica:'benfica',usap:'perpignan'};
function srFind(q){q=srN(q).trim();const W=q.split(/\s+/).filter(Boolean),G=[];
  // rang : début du nom, puis mot du nom, puis mots-clés
  const score=(name,kw)=>{const n=srN(name),k=srN(kw||''),all=n+' '+k;if(!W.every(w=>w.length<3?(' '+all).includes(' '+w):all.includes(w)))return 0;return n.startsWith(q)?4:(' '+n).includes(' '+q)?3:n.includes(W[0])?2:1};
  const best=(L,max)=>L.filter(x=>x[0]).sort((a,b)=>b[0]-a[0]).slice(0,max).map(x=>x[1]);
  if(!W.length){const rec=srLs().filter(k=>k!==tab).map(srPage).filter(Boolean).slice(0,5);if(rec.length)G.push(['Pages récentes',rec]);G.push(['Actions',SRACT.slice(0,5).map(([t,,go])=>({ic:'⚡',t,s:'',go}))]);return G}
  const pages=best(MENU.flatMap(([g,gn,secs])=>secs.flatMap(([sn,ps])=>ps.map(([k,pn])=>[Math.max(score(pn,MENUK[k]),score(sn,'')?2:0,score(gn+' '+sn+' '+pn,MENUK[k])?1:0),srPage(k)]))),7);if(pages.length)G.push(['Pages',pages]);
  if(q.length>=2){const pl=best([...S.squad.map(p=>[p,'votre effectif']),...((S.acad&&S.acad.y)||[]).map(p=>[p,'centre de formation'])].map(([p,w])=>[score(p.n),{ic:'👤',t:p.n,s:`${p.pos} · ${p.ovr} · ${w}`,go:()=>act('pf21',p.id)}]),6);if(pl.length)G.push(['Vos joueurs',pl]);
   const mk=best(S.market.map(p=>[score(p.n),{ic:'🔎',t:p.n,s:`${p.pos} · ${p.club!=null?cname(p.club):'libre'} · sur le marché`,go:()=>{location.hash='mercato'}}]),5);if(mk.length)G.push(['Marché des transferts',mk]);
   const cb=best(S.clubs.map((c,id)=>[Math.max(score(cname(id)),SRALI[q]&&srN(cname(id)).includes(SRALI[q])?5:0),{ic:crestMini(id,20),t:cname(id),s:CO[c.c].n+' · division '+(c.d+1),go:()=>id===S.me?location.hash='club':act('s3d',id)}]),6);if(cb.length)G.push(['Clubs',cb])}
  const ac=best(SRACT.map(([t,kw,go])=>[score(t,kw),{ic:'⚡',t,s:'action',go}]),3);if(ac.length)G.push(['Actions',ac]);
  if(q.length>=3){const gl=best(GLOSS.map(([t,d])=>[score(t),{ic:'📖',t,s:d.slice(0,80)+(d.length>80?'…':''),go:()=>act('uiv','gloss')}]),3);if(gl.length)G.push(['Lexique',gl])}
  return G}
let srL=[],srI=0,srBack=null;
function srDraw(q){const G=srFind(q);srL=G.flatMap(g=>g[1]);srI=0;let n=0;$('srres').innerHTML=G.map(([t,L])=>`<div class="srg">${t}</div>${L.map(r=>`<button type="button" class="srr" role="option" id="sr${n}" data-sr="${n++}"><i>${r.ic}</i><b>${esc(r.t)}</b><span>${esc(r.s)}</span></button>`).join('')}`).join('')||`<div class="srv">Aucun résultat pour « ${esc(q)} ». Essayez un autre mot, par exemple « salaire », « blessé » ou le nom d’un club.</div>`;srSel(0)}
function srSel(i){if(!srL.length)return;srI=(i+srL.length)%srL.length;document.querySelectorAll('#sr .srr').forEach((b,j)=>{b.classList.toggle('on',j===srI);b.setAttribute('aria-selected',j===srI)});const e=$('sr'+srI);e&&e.scrollIntoView({block:'nearest'});$('srq').setAttribute('aria-activedescendant','sr'+srI)}
function srClose(){const d=$('sr');if(d)d.remove();if(srBack&&srBack.isConnected)srBack.focus();srBack=null}
function srGo(i){const r=srL[i];srBack=null;srClose();if(r)r.go()}
function srOpen(){if(!S||$('sr'))return;srBack=document.activeElement;const d=document.createElement('div');d.id='sr';d.innerHTML=`<div class="srb" role="dialog" aria-modal="true" aria-label="Recherche"><label class="srh">${MENU_LOUPE}<input id="srq" type="search" autocomplete="off" spellcheck="false" placeholder="Page, joueur, club, mot…" role="combobox" aria-expanded="true" aria-controls="srres"><button type="button" class="sm" data-srx="1">Fermer</button></label><div id="srres" role="listbox"></div></div>`;document.body.appendChild(d);
  const q=$('srq');q.addEventListener('input',e=>{e.stopPropagation();srDraw(q.value)});
  d.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='ArrowDown'){e.preventDefault();srSel(srI+1)}else if(e.key==='ArrowUp'){e.preventDefault();srSel(srI-1)}else if(e.key==='Enter'){if(e.target.dataset.srx)return;e.preventDefault();srGo(srI)}else if(e.key==='Escape'){e.preventDefault();srClose()}});
  d.addEventListener('click',e=>{e.stopPropagation();const b=e.target.closest('[data-sr]');if(b)srGo(+b.dataset.sr);else if(e.target===d||e.target.closest('[data-srx]'))srClose()});
  srDraw('');q.focus()}
{const _a=act;act=function(a){if(a==='uisrch'){srOpen();return}return _a.apply(this,arguments)}}
fiSearch=srOpen;
// Un seul bouton de recherche : on retire les deux anciens.
{const _r=render;render=function(){_r.apply(this,arguments);document.querySelectorAll('#fitools [data-fi10=search],.uiq [data-a=uisrch]').forEach(b=>b.remove())}}

{const st=document.createElement('style');st.textContent=`
.ngm .mi{display:none}#mainnav .dd{min-width:300px;padding:8px}.dds{padding:4px 0}.dds+.dds{border-top:1px solid #222b39}.dd a.ddt{color:#fff;font-size:16px;padding:6px 12px 3px}.ddp{display:flex;flex-wrap:wrap;gap:0 2px;padding:0 6px 3px}.ddp a{font-size:13.500px;font-weight:500;color:#a9b4c4;padding:3px 6px}.ng:nth-child(n+4) .dd{left:auto;right:0}
#mpages{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;margin:12px max(2vw,12px) 0;padding:2px}#mpages a{flex:none;padding:7px 14px;border-radius:99px;border:1px solid var(--line);color:var(--ink);text-decoration:none;font-weight:600;font-size:14.500px}#mpages a:hover{border-color:var(--mut)}#mpages a.on{background:var(--ink);color:var(--bg);border-color:var(--ink)}
#msearch{display:flex;align-items:center;gap:8px;background:#121822;border:1px solid #2b3546;color:#a9b4c4;border-radius:8px;padding:9px 12px;font-weight:500;min-height:44px}#msearch span{padding-right:26px}#msearch:hover{border-color:#fff;color:#fff}
@media(max-width:1280px){#msearch span{display:none}}
#sr{position:fixed;inset:0;z-index:9000;background:rgba(3,7,12,.66);display:flex;justify-content:center;align-items:flex-start;padding:9vh 12px 12px}.srb{width:min(640px,100%);max-height:78vh;display:flex;flex-direction:column;background:var(--bg);color:var(--ink);border:1px solid var(--line);border-radius:14px;overflow:hidden;box-shadow:0 24px 70px rgba(0,0,0,.6)}
.srh{display:flex;align-items:center;gap:10px;padding:10px 12px 10px 16px;border-bottom:1px solid var(--line);margin:0}#srq{flex:1;min-width:0;border:0;background:transparent;color:inherit;font:500 18px Barlow,sans-serif;padding:8px 0;outline:0!important}#srq::-webkit-search-cancel-button{display:none}#srres{overflow:auto;padding:6px 8px 10px}.srg{font-size:13px;font-weight:600;color:var(--mut);padding:10px 10px 4px}
.srr{display:flex;align-items:center;gap:10px;width:100%;border:0;background:transparent;color:inherit;text-align:left;padding:9px 10px;border-radius:8px;min-height:42px}.srr i{flex:none;width:24px;display:flex;justify-content:center;font-style:normal;color:var(--mut)}.srr b{font-weight:600;flex:none;max-width:60%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.srr span{color:var(--mut);font-size:13.500px;flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:right}.srr.on,.srr:hover{background:color-mix(in srgb,var(--ink) 11%,transparent)}.srv{padding:18px 10px;color:var(--mut)}
@media(max-width:860px){
 #mainnav{position:fixed;left:0;right:0;bottom:0;z-index:30;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:0;background:#0f141d;border-top:1px solid #2b3546;padding:0 2px env(safe-area-inset-bottom);overflow:visible}
 #mainnav .ngm{flex-direction:column;gap:2px;justify-content:center;padding:7px 0 6px;min-height:54px;border-radius:0;font:600 11.500px Barlow,sans-serif;text-transform:none;letter-spacing:0;position:relative}#mainnav .ngm .mi{display:block}#mainnav .ng.on .ngm{box-shadow:inset 0 3px 0 #c8f04a}#fitools>:not([data-a=fiset]){display:none!important}#mainnav .bdg{position:absolute;top:4px;left:calc(50% + 6px)}#mainnav .dd{display:none!important}
 body{padding-bottom:calc(58px + env(safe-area-inset-bottom))}#toast{bottom:calc(72px + env(safe-area-inset-bottom))}body.fi-oh [data-a=go]{bottom:calc(68px + env(safe-area-inset-bottom))!important}
 .tb{flex-wrap:nowrap!important;gap:8px}.tbr{flex:1;margin:0!important;min-width:0;justify-content:flex-end}.datebox{flex:1;min-width:0!important;padding:5px 8px}.datebox b,.datebox span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%!important}#msearch{padding:9px 11px}.grp{display:none}#mpages{margin-top:10px}#sr{padding:0}.srb{max-height:100dvh;height:100dvh;border-radius:0;border:0}}`;document.head.appendChild(st)}
