// Cœur du jeu : moteur, pages principales, mercato, finances.
const R=(a,b)=>a+Math.random()*(b-a), RI=(a,b)=>Math.floor(R(a,b+1)), pick=a=>a[Math.floor(Math.random()*a.length)];
const cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const shuf=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const gauss=()=>{let u=0,v=0;while(!u)u=Math.random();while(!v)v=Math.random();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const NF0=new Intl.NumberFormat('fr-FR',{maximumFractionDigits:0,useGrouping:'always'}),nf={format:n=>NF0.format(n).replace(/\u202f/g,'\u00a0')};
const num=n=>nf.format(Math.round(n));
const eur=n=>{const a=Math.abs(n),s=n<0?'−':'';if(a>=1e6)return s+(a/1e6).toLocaleString('fr-FR',{maximumFractionDigits:2})+' M€';if(a>=1e4)return s+nf.format(a/1e3)+' k€';return s+nf.format(a)+' €'};
const eur2=n=>n.toLocaleString('fr-FR',{minimumFractionDigits:2,maximumFractionDigits:2})+' €';
const sg=n=>`<span class="${n>=0?'pos-v':'neg-v'}">${n>=0?'+':''}${eur(n)}</span>`;
const ds=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const pd=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const fdate=(s,o)=>pd(s).toLocaleDateString('fr-FR',o||{weekday:'long',day:'numeric',month:'long'});
const ord=n=>n+(n===1?'er':'e');

const FN=['Lucas','Hugo','Théo','Nathan','Enzo','Louis','Mathis','Noah','Tom','Yanis','Rayan','Adam','Ethan','Maxime','Antoine','Kylian','Sacha','Malik','Bastien','Quentin','Ibrahima','Samuel','Jordan','Florian','Mehdi','Aurélien','Kévin','Moussa','Clément','Romain','Axel','Diego','Paolo','Joris','Loïc','Wilfried','Marco','Jonas','Erik','Luka','Mateo','Tiago','Emre','Niels','Jakub','Nikos'];
const LN=['Martin','Bernard','Moreau','Lefèvre','Garnier','Faure','Rousseau','Blanc','Guérin','Muller','Henry','Roussel','Perrin','Morin','Mathieu','Gauthier','Dumont','Lopez','Fontaine','Chevalier','Robin','Diallo','Traoré','Ndiaye','Camara','Bonnet','Lambert','Fabre','Mercier','Boyer','Barbier','Arnaud','Giraud','Leroux','Colin','Vidal','Caron','Picard','Renaud','Silva','Rossi','Schmidt','Jansen','Novak','Yilmaz','Petrović','Hansen','Costa','Walker','Papadakis'];
const SPN=['Brasserie Lacombe','Garage des Tilleuls','Boulangerie Ferrand','Mutuelle Atlantique','Transports Vidal','Optique Clairvue','Immobilier du Port','Cave Saint-Roch','Électro Duval','Assurances Marlin','Pizzeria Da Lino','Menuiserie Roux','Hôtel du Lac','Fromagerie Bérard','TechNord','Crédit Côtier','Énergies du Val','Supermarché Grand Pré','Laboratoires Orys','Cabinet Lemoine'];
const MEDIA=['L’Écho sportif','Radio Stade','Foot Hebdo','Le Quotidien du Sport','Canal Stade','Le Petit Supporter','Europe Foot Magazine'];

// 24 associations, du plus fort au plus faible coefficient de départ. Noms de ligues et de coupes fictifs.

const NG={
 en:{A:['Ash','Black','Brad','Bright','Carl','Dun','Elm','Fair','Grim','Har','Kings','Lan','Mill','North','Ox','Ports','Red','Stan','Thorn','West','Whit','Wolver','Ayles','Bur','Ches','Don','Gil','Hal','Lough','Mars'],B:['ford','ton','bury','field','wick','ham','pool','mouth','dale','ley','stead','bridge','by','castle','worth','combe'],f:t=>t+' '+pick(['United','City','Town','Rovers','Athletic','Wanderers','Albion','FC','County'])},
 sc:{A:['Aber','Dun','Inver','Kil','Glen','Strath','Ard','Bal','Loch','Auch','Kirk','Craig'],B:['dee','ness','more','ock','brae','haven','muir','ton','field','lochy','rie','gow'],f:t=>t+' '+pick(['Thistle','Athletic','FC','Academicals','United','Rovers','Albion'])},
 fr:{A:['Mont','Val','Roche','Beau','Font','Clair','Bel','Grand','Châtel','Mire','Aube','Bois','Port','Haute','Pierre','Ver'],B:['fleur','mont','ville','court','lieu','bourg','marais','val','ac','oux','ay','champ','fort','rive','lac','sac'],f:t=>pick(['FC','AS','US','SC','Olympique','Stade','RC','AC','SO','Racing'])+' '+t},
 es:{A:['Villa','Torre','Puerto','Monte','Val','Mira','Peña','Sierra','Castro','Alba','Rio','Campo','Lora','Pala'],B:['franca','nueva','real','verde','mar','sol','blanca','alta','llana','seca','dorada','rubia'],f:t=>pick(['Real','Atlético','CD','UD','SD','CF','Deportivo','Racing','Club'])+' '+t},
 it:{A:['Monte','Castel','Borgo','Villa','Porto','Rocca','Pieve','Lago','Colle','Valle','Sasso','Fonte'],B:['franco','verde','bello','rosa','fiore','mare','sole','vecchio','marina','nero','lungo','alto'],f:t=>pick(['AC','US','SS','AS','Calcio','FC','Sporting','Virtus','Pro'])+' '+t},
 de:{A:['Wald','Berg','Stein','Rosen','Lin','Eich','Schön','Hohen','Neu','Alt','Kirch','Mühl','Tann','Falken','Grün','Lauen'],B:['burg','berg','heim','hausen','feld','au','dorf','stadt','bach','tal','furt','brück','stein','hof'],f:t=>pick(['FC','SV','VfB','TSV','SC','1. FC','Borussia','Fortuna','Eintracht','VfL','SpVgg'])+' '+t},
 nl:{A:['Zand','Hoog','Water','Lange','Oost','West','Noord','Zuid','Berg','Veen','Molen','Dijk','Holt','Rijn'],B:['dam','dijk','veen','hoven','meer','wijk','haven','burg','horst','dorp','sluis','kerk','lo','sum'],f:t=>pick(['FC','SC','VV','SV','Quick','Rapid','Achilles'])+' '+t},
 pt:{sp:1,A:['Vila','Porto','Santa','São','Monte','Rio','Ponte','Torre','Castelo','Ribeira','Serra','Praia'],B:['Nova','do Mar','Verde','Alta','de Lima','Branca','Real','do Sol','da Serra','Velha','Formosa','Grande'],f:t=>pick(['SC','CD','FC','GD','Sporting','União','Desportivo','Académico','Vitória'])+' '+t},
 tr:{A:['Kara','Ak','Yeni','Eski','Deniz','Göl','Dağ','Sarı','Kızıl','Bey','Gül','Taş'],B:['köy','kent','dere','tepe','şehir','ova','bahçe','yurt','kale','pınar','su','yaka'],f:t=>t+pick(['spor',' FK',' Belediyespor',' Gençlik','gücü'])},
 cs:{sp:1,A:['Nový','Horní','Dolní','Velký','Starý','Bílý','Černý','Malý'],B:['Hradec','Brod','Most','Dvůr','Kostelec','Týn','Újezd','Hrad','Mlýn','Luh'],f:t=>pick(['FK','SK','FC','Sokol','Slavoj','TJ'])+' '+t},
 el:{sp:1,A:['Ano','Kato','Nea','Palia','Agia','Megali','Mikri','Kali'],B:['Kalamos','Thalassa','Pyrgos','Limni','Elia','Kastro','Oros','Vrysi','Akti','Petra'],f:t=>pick(['AO','PAE','AE','APS','GS'])+' '+t},
 da:{A:['Strand','Skov','Sø','Bakke','Hav','Lund','Holm','Vester','Nør','Øster','Fjord','Eng'],B:['by','bjerg','sted','rup','løse','borg','havn','vig','høj','lund','køb','ager'],f:t=>t+' '+pick(['BK','IF','FC','Boldklub'])},
 hr:{sp:1,A:['Novi','Stari','Gornji','Donji','Veliki','Mali','Sveti','Zlatni'],B:['Grad','Brod','Vrh','Most','Dol','Polje','Luka','Otok','Gaj','Kamen'],f:t=>pick(['NK','HNK','GNK'])+' '+t},
 no:{A:['Fjell','Elve','Stor','Lille','Nord','Vik','Sand','Berg','Ås','Lys'],B:['vik','dal','nes','haug','fjord','øy','strand','heim','vang','sund'],f:t=>t+' '+pick(['IL','FK','BK','SK'])},
 pl:{A:['Nowa','Stara','Biała','Zielona','Wielka','Mała','Górna','Dolna','Złota','Czarna'],B:[' Wola',' Góra',' Łąka',' Woda',' Polana',' Brzeg',' Dolina',' Puszcza'],f:t=>pick(['KS','GKS','MKS','Polonia','Lechia','Stal','Górnik','Wisła'])+' '+t},
 sr:{sp:1,A:['Novi','Stari','Gornji','Donji','Veliki','Crveni','Beli','Zlatni'],B:['Grad','Most','Breg','Dol','Polje','Bor','Gaj','Vrh','Izvor'],f:t=>pick(['FK','OFK','Radnički','Sloga','Mladost'])+' '+t},
 sv:{A:['Sjö','Berg','Ljung','Björk','Strand','Ny','Gran','Ek','Lin','Hav'],B:['by','berg','holm','vik','sund','ström','dal','köping','näs','hamn'],f:t=>t+'s '+pick(['IF','BK','FF','IK','AIK'])},
 hu:{A:['Kis','Nagy','Fehér','Fekete','Szent','Új','Ó','Vár','Tó','Hegy'],B:['falva','vár','hegy','halom','szeg','kút','telek','háza','patak'],f:t=>t+' '+pick(['FC','SE','TE','Vasas','ETO'])},
 ro:{sp:1,A:['Valea','Piatra','Dealul','Râul','Satul','Lunca','Poiana','Codrul'],B:['Albă','Verde','Mare','Nouă','de Sus','de Jos','Lungă','Roșie'],f:t=>pick(['FC','CS','ACS','Sportul','Unirea','Progresul'])+' '+t},
 sk:{sp:1,A:['Nová','Stará','Horná','Dolná','Veľká','Malá','Biela','Zlatá'],B:['Ves','Lehota','Dolina','Hora','Bystrica','Lúka','Voda','Stráň'],f:t=>pick(['FK','MFK','ŠK','TJ','Slavoj','Tatran'])+' '+t}};
NG.be={mix:['fr','nl']};NG.ch={mix:['de','fr']};
function clubName(l,used){for(let k=0;k<200;k++){let g=NG[l];if(g.mix)g=NG[pick(g.mix)];const t=g.sp?pick(g.A)+' '+pick(g.B):pick(g.A)+pick(g.B);const n=g.f(t);if(!used.has(n)){used.add(n);return n}}return 'Club '+used.size}

const TRIBS=[{n:'Virage Nord',d:'populaire, derrière le but',share:.3,ref:12,v:1},{n:'Virage Sud',d:'populaire, derrière le but',share:.28,ref:12,v:1},{n:'Tribune Est',d:'latérale',share:.22,ref:20},{n:'Tribune Ouest',d:"d'honneur, accueille les loges",share:.2,ref:30}];
const CAP=[0,2500,5000,8000,12000,17000], UPG=[0,0,600e3,1.4e6,2.8e6,5e6];
const LUX=[0,350,800,1200,1400,2000], LUPG=[0,0,250e3,600e3,900e3,1.5e6];
const MED=[0,10,20,30,60,120], MUPG=[0,0,80e3,150e3,300e3,500e3];
const CATR=[null,{seats:200,lux:350,media:10,vip:0},{seats:1500,lux:800,media:20,vip:50},{seats:4500,lux:1200,media:30,vip:75},{seats:8000,lux:1400,media:60,vip:100}];
const BUPG=[0,0,150e3,350e3,700e3,1.2e6], AUPG=[0,0,500e3,1.2e6,2.5e6,5e6], ACOST=[0,4000,9000,16000,26000,40000];
const PRODS=[{k:'biere',n:'Bière pression',c:1.1,ref:5,p:.42,lv:1},{k:'soda',n:'Soda',c:.6,ref:3.5,p:.3,lv:1},{k:'eau',n:"Bouteille d'eau",c:.3,ref:2,p:.22,lv:1},{k:'cafe',n:'Café',c:.25,ref:2,p:.18,lv:1},{k:'hotdog',n:'Hot-dog',c:1.2,ref:5,p:.26,lv:2},{k:'frites',n:'Barquette de frites',c:.8,ref:4,p:.28,lv:2},{k:'merguez',n:'Sandwich merguez',c:1.7,ref:6.5,p:.22,lv:3},{k:'crepe',n:'Crêpe au sucre',c:.5,ref:3.5,p:.14,lv:3},{k:'vin',n:'Vin chaud',c:.9,ref:4,p:.12,lv:4},{k:'burger',n:'Burger maison',c:3.2,ref:11,p:.15,lv:4},{k:'craft',n:'Bière artisanale locale',c:2.2,ref:7.5,p:.16,lv:5},{k:'plateau',n:'Planche apéro à partager',c:4.5,ref:16,p:.06,lv:5}];
const SLOTS=[{k:'maillot',n:'Maillot (poitrine)',max:1,f:1},{k:'dos',n:'Dos du maillot',max:1,f:.3},{k:'manche',n:'Manche du maillot',max:1,f:.25},{k:'short',n:'Short',max:1,f:.12},{k:'entrain',n:'Tenue d’entraînement',max:1,f:.2},{k:'naming',n:'Nom du stade (naming)',max:1,f:.4},{k:'officiel',n:'Partenaires officiels',max:6,f:.08},{k:'panneau',n:'Panneaux LED bord terrain',max:4,f:.04}];
// sponsors : montants annuels calés sur les contrats réels (maillot : ~70 M€ pour un géant anglais, 2 à 5 M€ pour un club moyen de Ligue 1, 0,3 à 1 M€ en Ligue 2, 0,1 à 0,3 M€ en National)
const SPN2=['Groupe Arvel','Banque Méridia','Assurances Horizon','Transports Delmas','Télécom Nova','Énergie Azur','Mutuelle Cardinal','Hypermarchés Ventoux','Autos Lambert','Crédit des Régions','Laboratoires Orys','Voyages Cap Sud'];
const SPN3=['Aerion Airways','Nexacom','Volteo Motors','Sterling Bank','Orbis Telecom','Kairo Tech','Helios Energy','Qadim Holdings','Zenkai Electronics','Lumen Pay','Solara Tourism','Vantis Cloud'];
const SPCO={ENG:1.4,GER:1.25,ESP:1.15,ITA:1,FRA:1,TUR:.9,NED:.85,POR:.85,BEL:.75};
// au-dessus de 80 de niveau, la hausse ralentit : sans ce plafond, un très grand club touchait 400 M€ de sponsors par an
function sponRef(){const C=ME(),s=C.s||lgMean(C.c,C.d),v=Math.max([1e6,6e5,2.5e5][C.d]||2.5e5,1.6e6*Math.exp(.19*(Math.min(s,80)-65)+.04*Math.max(0,s-80))*([1,.8,.6][C.d]||.6));return v*(SPCO[CO[C.c].k]||.55)*(.7+.6*S.pop/100)*(S.alloc&&allocOf(S.alloc,S.me)?1.15:1)}
const sRnd=x=>{const q=Math.pow(10,Math.max(3,Math.floor(Math.log10(Math.max(x,1)))-1));return Math.max(1e3,Math.round(x/q)*q)};
const sponYrs=a=>a<1e5?1:a<1e6?RI(1,2):a<1e7?RI(2,3):RI(3,5);
const sponName=(k,a)=>a<3e5?pick(SPN):a<5e6?pick(SPN2):pick(SPN3);
const sponCl=s=>{const d=ME().d,sd=s.d==null?d:s.d;return d>sd?.7:d<sd?1.2:1};
const sponWk=s=>Math.round(s.amt*sponCl(s)/52);
const sponTot=()=>S.spon.active.reduce((a,s)=>a+Math.round(s.amt*sponCl(s)),0);
const yrsL=n=>n+(n>1?' saisons':' saison');
const ROLES=[{k:'coach',n:'Entraîneur principal',w:'Force en match, efficacité des séances tactiques'},{k:'adj',n:'Entraîneur adjoint',w:'Progression des joueurs à l’entraînement'},{k:'prep',n:'Préparateur physique',w:'Fatigue et risque de blessure'},{k:'gk',n:'Entraîneur des gardiens',w:'Progression des gardiens'},{k:'scout',n:'Recruteur',w:'Niveau des joueurs proposés, précision du potentiel'},{k:'dirf',n:'Directeur du centre de formation',w:'Potentiel des jeunes formés'}];
const POSN={G:'Gardien',D:'Défenseur',M:'Milieu',A:'Attaquant'}, PORD={G:0,D:1,M:2,A:3};
const SESS={
  repos:{n:'Repos',c:'REP',col:'#8a9a92',fr:16,prog:0,inj:0,e:'Récupération complète, rien ne progresse'},
  recup:{n:'Récupération',c:'RÉC',col:'#2a9db0',fr:11,prog:.3,inj:.2,e:'Soins, piscine, étirements'},
  physique:{n:'Physique',c:'PHY',col:'#e07b22',fr:-9,cond:2.2,prog:.6,inj:1.6,e:'Condition physique, très fatigant'},
  tactique:{n:'Tactique',c:'TAC',col:'#3a6fd8',fr:-4,tac:3,prog:.6,inj:.5,e:'Cohésion et automatismes'},
  technique:{n:'Technique',c:'TEC',col:'#8b5cc9',fr:-5,prog:1.7,inj:.6,e:'Progression individuelle des joueurs'},
  attaque:{n:'Attaque',c:'ATT',col:'#d4142f',fr:-6,att:3.2,prog:1,inj:.8,e:'Finition et mouvements offensifs'},
  defense:{n:'Défense',c:'DÉF',col:'#1f7a4a',fr:-6,def:3.2,prog:1,inj:.8,e:'Placement et solidité défensive'},
  cpa:{n:'Coups de pied arrêtés',c:'CPA',col:'#b8920c',fr:-3,cpa:4,prog:.4,inj:.3,e:'Corners, coups francs, penalties'}};
const INT={legere:{n:'Légère',e:.7,f:.6,i:.5},normale:{n:'Normale',e:1,f:1,i:1},intense:{n:'Intense',e:1.35,f:1.5,i:1.8}};
const PRESETS={
  equilibre:{n:'Équilibré',t:['repos','physique','tactique','technique','cpa','tactique','recup']},
  physique:{n:'Physique (pré-saison)',t:['physique','physique','tactique','physique','technique','physique','recup']},
  offensif:{n:'Offensif',t:['repos','technique','attaque','attaque','cpa','attaque','recup']},
  defensif:{n:'Défensif',t:['repos','physique','defense','defense','cpa','defense','recup']},
  tactique:{n:'Automatismes',t:['repos','tactique','tactique','technique','cpa','tactique','recup']},
  europe:{n:'Semaine européenne',t:['recup','repos','tactique','recup','cpa','tactique','recup']},
  jeunesse:{n:'Développement',t:['repos','technique','technique','tactique','technique','technique','recup']}};
const PHASES={pre:'Pré-saison',aller:'Phase aller',retour:'Phase retour'};
const WD=['Lun','Mar','Mer','Jeu','Ven','Sam','Dim'];
const EUN={ucl:'Ligue des champions',uel:'Ligue Europa',uecl:'Ligue Conférence',sc:'Supercoupe d’Europe'}, EUS={ucl:'C1',uel:'C2',uecl:'C3',sc:'Supercoupe'};
// Supercoupe d'Europe : vainqueur de C1 contre vainqueur de C2, mi-août, match unique sur terrain neutre, tirs au but directs en cas d'égalité. Primes UEFA 2024-2027 : 4 M€ par participant, +1 M€ au vainqueur
const SCP={p:4e6,win:1e6};
// supercoupes nationales : champion contre vainqueur de la coupe (le dauphin en cas de doublé), match unique sur terrain neutre fin juillet, tirs au but directs
const TDCN=c=>{const n=CO[c].n;return CO[c].k==='FRA'?'Trophée des Champions':'Supercoupe '+(/^Pays/.test(n)?'des ':/^[AEIOUÉÈÂÎÔ]/i.test(n)?'d’':'de ')+n};
const EUCOL={ucl:'#1b2f7a',uel:'#e2661b',uecl:'#14915f',sc:'#8a6d12'};
// phases de ligue : semaine (numéro de journée de championnat) de chaque journée européenne
const EUMD={ucl:[6,8,10,12,15,17,23,24],uel:[6,8,10,12,15,17,23,24],uecl:[8,10,12,15,17,23]};
const KOW={po:[26,27],r16:[28,30],qf:[32,33],sf:[35,36]};
const KON={po:'Barrages de la phase finale',r16:'Huitièmes de finale',qf:'Quarts de finale',sf:'Demi-finales',f:'Finale'};
const CUPW=[4,7,11,16,22,29,31,37];
// barème du coefficient UEFA 2024-2027
const UP={part:{ucl:6,uel:0,uecl:0},rk9:{ucl:.25,uel:.25,uecl:.125},rk1:.25,ko:{ucl:1.5,uel:1,uecl:.5},min:{ucl:0,uel:3,uecl:2.5}};
// primes UEFA approximatives (en euros)
// modèle de distribution UEFA 2024-2027 : prime de départ, résultats en phase de ligue, prime de classement (parts de 1 à 36), barrages, tours à élimination directe, et pilier « valeur » (coefficient sur 10 ans + marché TV du pays)
const PRIZE={ucl:{p:18.62e6,w:2.1e6,d:.7e6,rk:275e3,po:1e6,r16:11e6,qf:12.5e6,sf:15e6,f:18.5e6,win:6.5e6,co:652e3,mkt:434e6},uel:{p:4.31e6,w:.45e6,d:.15e6,rk:75e3,po:.3e6,r16:1.75e6,qf:3e6,sf:4e6,f:7e6,win:6e6,co:106e3,mkt:70e6},uecl:{p:3.17e6,w:.4e6,d:.133e6,rk:28e3,po:.2e6,r16:.8e6,qf:1.3e6,sf:2.5e6,f:4e6,win:2e6,co:21e3,mkt:14e6}};
// tours préliminaires (format UEFA 2024-2027) : semaines du calendrier (0 = première semaine de juillet), vainqueur et perdant
const QR={
 'ucl.cp.q1':{c:'ucl',p:'cp',st:'q1',w:[1,2],win:'ucl.cp.q2',lose:'uecl.q2'},
 'uecl.q1':{c:'uecl',st:'q1',w:[1,2],win:'uecl.q2',lose:null},
 'ucl.cp.q2':{c:'ucl',p:'cp',st:'q2',w:[3,4],win:'ucl.cp.q3',lose:'uel.q3'},
 'ucl.lg.q2':{c:'ucl',p:'lg',st:'q2',w:[3,4],win:'ucl.lg.q3',lose:'uel.q3'},
 'uecl.q2':{c:'uecl',st:'q2',w:[3,4],win:'uecl.q3',lose:null},
 'ucl.cp.q3':{c:'ucl',p:'cp',st:'q3',w:[5,6],win:'ucl.cp.po',lose:'uel.po'},
 'ucl.lg.q3':{c:'ucl',p:'lg',st:'q3',w:[5,6],win:'ucl.lg.po',lose:'uel'},
 'uel.q3':{c:'uel',st:'q3',w:[5,6],win:'uel.po',lose:'uecl.po'},
 'uecl.q3':{c:'uecl',st:'q3',w:[5,6],win:'uecl.po',lose:null},
 'ucl.cp.po':{c:'ucl',p:'cp',st:'po',w:[7,9],win:'ucl',lose:'uel'},
 'ucl.lg.po':{c:'ucl',p:'lg',st:'po',w:[7,9],win:'ucl',lose:'uel'},
 'uel.po':{c:'uel',st:'po',w:[7,9],win:'uel',lose:'uecl'},
 'uecl.po':{c:'uecl',st:'po',w:[7,9],win:'uecl',lose:null}};
const QN={q1:'1er tour de qualification',q2:'2e tour de qualification',q3:'3e tour de qualification',po:'Barrages'}, QS={q1:'T1',q2:'T2',q3:'T3',po:'barr.'}, PATHN={cp:'voie des champions',lg:'voie de la Ligue'};
const QPRIZE={ucl:.6e6,uel:.35e6,uecl:.25e6};
// liste d'accès : places de chaque association selon son rang au coefficient (0 = 1re), dans l'ordre de priorité.
// « cup> » : place du vainqueur de la coupe nationale (s'il est déjà qualifié, elle revient au club suivant du championnat).
function ACC(r){const L=[],add=(t,n=1)=>{for(let i=0;i<n;i++)L.push(t)};
  if(r<=4){add('ucl',4);add('cup>uel');add('uel');add('uecl')}
  else if(r===5){add('ucl',2);add('ucl.lg.po');add('cup>uel');add('uel');add('uel.po');add('uecl')}
  else if(r<=9){add('ucl');add(r<=7?'ucl.lg.po':'ucl.lg.q3');add('cup>uel');add('uel.po');add('uecl');add('uecl.po')}
  else if(r<=15){add(r<=12?'ucl':r===13?'ucl.cp.po':'ucl.cp.q3');add(r<=11?'ucl.lg.q3':'ucl.lg.q2');add('cup>uel.q3');add('uel.po');add('uecl.po')}
  else if(r<=17){add('ucl.cp.q3');add('cup>uel.q3');add('uecl.q3');add('uecl.po');add('uecl.q3')}
  else if(r<=19){add('ucl.cp.q2');add('cup>uel.q3');add('uecl.q3',2);add('uecl.q2')}
  else if(r<=21){add('ucl.cp.q1');add('cup>uel.q3');add('uecl.q2',3)}
  else{add('ucl.cp.q1');add('cup>uel.po');add('uecl.q2',2);add('uecl.q1',2)}
  return L}
// formats de montée / descente entre deux divisions. dn : relégués directs, up : promus directs, r : tours de barrage.
// L3 = 3e de la division inférieure, B3 = 3e en partant du bas de la division supérieure. s : créneaux (0-5) des dernières semaines.

const PROM={ENG:['eng','eng'],ITA:['ita','eng'],ESP:['esp','esp'],GER:['ger','ger'],FRA:['fra','ger'],NED:['ned'],POR:['ger'],BEL:['b2'],TUR:['eng'],CZE:['cze'],GRE:['d2'],SCO:['sco'],SUI:['b2'],AUT:['d1'],DEN:['d2'],CRO:['b2'],NOR:['nor'],POL:['pol'],SRB:['d2'],CYP:['d2'],SWE:['ger'],HUN:['d2'],ROU:['ger'],SVK:['b2']};
const pcfg=(c,d)=>PT[PROM[CO[c].k][d]];
const POSLOT=['Mar','Sam','Mer','Dim','Mar','Dim'];
// fenêtres de transferts : été (1er juillet - 31 août) et hiver (janvier)
const WINDOW=dt=>{const m=+dt.slice(5,7);return m===7||m===8||m===1};

let S;
const ME=()=>S.clubs[S.me];
const lk=(c,d)=>c+'-'+d;
const ciOf=c=>c; // index pays
const lgMean=(c,d)=>74-Math.min(c,10)*1.4-Math.max(0,c-10)*.7-[0,8,14][d];
const cstr=c=>(CO.length-1-c)/(CO.length-1); // 1 pour le pays le mieux classé au départ, 0 pour le dernier
const mkP=(pos,ovr,age,pot)=>{const p={id:S.uid++,n:pick(FN)+' '+pick(LN),pos,age,ovr:Math.round(ovr),pot:Math.round(Math.max(ovr,pot)),prog:0,inj:0,ct:RI(1,4)};p.w=wageFor(p);return p};
// valeur marchande : niveau, potentiel restant (pèse d'autant plus que le joueur est jeune), âge et durée de contrat
const potW=a=>a<=18?.7:a>=26?0:[.7,.65,.6,.5,.4,.3,.2,.1][a-18];
const effL=p=>p.ovr+Math.max(0,p.pot-p.ovr)*potW(p.age);
const ageF=a=>a<=21?1.3:a<=24?1.2:a<=27?1.05:a<=29?.9:a===30?.7:a===31?.55:a===32?.42:a===33?.3:.2;
const ctF=ct=>ct==null||ct>=3?1:ct===2?.9:ct===1?.7:.5;
const rnd=v=>v<1e5?Math.round(v/5000)*5000:v<1e6?Math.round(v/1e4)*1e4:Math.round(v/5e4)*5e4;
// calée sur le marché réel : ~200 k€ (National), ~600 k€ (L2), ~4 M€ (titulaire moyen de L1), ~25 M€ (cadre d'un grand club), 100 M€+ (star mondiale)
const pval0=p=>{const x=effL(p)-45;return 21000*Math.exp(.2213*x-.00073*x*x)*ageF(p.age)};
const pval=p=>Math.max(5000,rnd(pval0(p)*ctF(p.ct)*(typeof repF==='function'?repF(p):1)));
// salaire hebdomadaire brut calé sur le réel : ~1 400 € (National), ~5 500 € (L2), ~22 000 € (titulaire moyen de L1), ~90 000 € (cadre d'un grand club), ~350 000 € (star) ; suit le niveau actuel, pas le potentiel
const wageFor=p=>Math.round(Math.max(600,22000*Math.pow(1.149,p.ovr-70))*(p.age>=31?.85:1)*(typeof repF==='function'?repF(p):1)/50)*50;
const psal=p=>p.youth?250:Math.round((p.w||wageFor(p))*(p.loan?p.loan.share:1));
const ssal=r=>Math.round((1500+Math.max(0,r-35)**2.5*2.2)/50)*50;
const mkStaff=r=>{r=Math.round(r);return {n:pick(FN)+' '+pick(LN),r,sal:ssal(r)}};
const stars=p=>{const s=cl(Math.round((p.pot-45)/10),1,5);return '★'.repeat(s)+'☆'.repeat(5-s)};
const news=t=>{const it=S.cal&&S.cal[S.day];S.news.unshift({w:it?fdate(it.date,{day:'numeric',month:'short'}):'',t});S.news=S.news.slice(0,60)};
const cname=id=>S.clubs[id]?S.clubs[id].n:'?';
const coef=c=>S.co[c].reduce((a,b)=>a+b,0);
const ccoef=id=>S.clubs[id].co.reduce((a,b)=>a+b,0);
const coRank=()=>CO.map((x,i)=>i).sort((a,b)=>coef(b)-coef(a));

// ---------- championnats ----------
const BASE={};
function baseRounds(n){if(BASE[n])return BASE[n];const ids=[...Array(n).keys()],rs=[];for(let r=0;r<n-1;r++){const m=[];for(let i=0;i<n/2;i++){let a=ids[i],b=ids[n-1-i];if((r+i)%2)[a,b]=[b,a];m.push([a,b])}rs.push(m);ids.splice(1,0,ids.pop())}return BASE[n]=rs}
const nRounds=n=>Math.max(2,Math.floor(38/(n-1)))*(n-1);
function roundAt(R,s){const i=Math.ceil(s*R/38);return i<R&&Math.floor(i*38/R)===s?i:-1}
function slotOf(R,i){return Math.floor(i*38/R)}
function fixtures(key,r){const ids=S.lg[key],n=ids.length,b=baseRounds(n)[r%(n-1)],cyc=Math.floor(r/(n-1));return b.map(([h,a])=>cyc%2?[ids[a],ids[h]]:[ids[h],ids[a]])}
function table(key){return [...S.lg[key]].sort((x,y)=>{const a=S.clubs[x].t,b=S.clubs[y].t;return b.pts-a.pts||(b.bp-b.bc)-(a.bp-a.bc)||b.bp-a.bp||S.clubs[y].s-S.clubs[x].s})}
function recL(h,a,gh,ga){const key=lk(S.clubs[h].c,S.clubs[h].d),dt=S.cal[S.day].date;S.lres=S.lres||{};if(!S.lres[key]||S.lres[key].date!==dt)S.lres[key]={date:dt,m:[]};S.lres[key].m.push([h,a,gh,ga]);const th=S.clubs[h].t,ta=S.clubs[a].t;th.pj++;ta.pj++;th.bp+=gh;th.bc+=ga;ta.bp+=ga;ta.bc+=gh;
  const f=(t,x)=>{t.f=(t.f+x).slice(-5)};
  if(gh>ga){th.g++;th.pts+=3;ta.p++;f(th,'V');f(ta,'D')}else if(gh<ga){ta.g++;ta.pts+=3;th.p++;f(ta,'V');f(th,'D')}else{th.nu++;ta.nu++;th.pts++;ta.pts++;f(th,'N');f(ta,'N')}}
const pois=l=>{const L=Math.exp(-l);let k=0,p=1;do{k++;p*=Math.random()}while(p>L);return k-1};
function simG(h,a,neutral){const d=S.clubs[h].s+(neutral?0:2)-S.clubs[a].s;return [pois(1.3*Math.exp(d/14)),pois(1.1*Math.exp(-d/14))]}

// ---------- monde ----------
function buildWorld(country,div,name){
  const used=new Set();S.clubs=[];S.lg={};S.co=CO.map(c=>[0,1,2,3,4].map(()=>+(c.a*R(.8,1.2)).toFixed(3)));
  CO.forEach((c,ci)=>c.d.forEach(([dn,z],d)=>{const m=lgMean(ci,d),ids=[];for(let i=0;i<z;i++){const s=Math.round(cl(m+8-16*i/(z-1)+gauss()*2,40,92));const id=S.clubs.length;S.clubs.push({n:clubName(c.l,used),c:ci,d,s,co:[0,0,0,0,0],t:null});ids.push(id)}S.lg[lk(ci,d)]=ids}));
  S.clubs.forEach(cb=>{if(cb.d===0){const q=Math.max(0,cb.s-58-cb.c*.6);cb.co=[0,1,2,3,4].map(()=>+(q*R(.3,.9)).toFixed(2))}});
  const lg=S.lg[lk(country,div)],mid=lg[Math.floor(lg.length*.55)];S.me=mid;S.clubs[mid].n=name;S.clubs[mid].s=Math.round(lgMean(country,div)-1);
  // classements de la saison précédente simulés par la force
  const st={};Object.keys(S.lg).forEach(k=>st[k]=[...S.lg[k]].sort((a,b)=>S.clubs[b].s+R(-4,4)-S.clubs[a].s-R(-4,4)));
  const cw=CO.map((c,ci)=>pick(st[lk(ci,0)].slice(0,6)));
  const annual=CO.map((c,ci)=>S.co[ci][4]);const top2=CO.map((c,i)=>i).sort((a,b)=>annual[b]-annual[a]).slice(0,2);
  S.alloc=allocate(st,cw,top2);
}
// places d'un pays : liste [club, destination] selon la liste d'accès, avec cascade (un club déjà qualifié libère sa place au suivant)
function accCountry(c,r,tab,cw,eps){const L=ACC(r);if(eps){const i=L.lastIndexOf('ucl');if(i>=0)L.splice(i+1,0,'ucl');else L[0]='ucl'}
  const taken=new Set(),out=[];let p=0;const next=()=>{while(p<tab.length&&taken.has(tab[p]))p++;return p<tab.length?tab[p++]:null};
  for(const s of L){let t=s,id;if(s.startsWith('cup>')){t=s.slice(4);id=cw!=null&&!taken.has(cw)?cw:next();if(id===cw)t+='|cup'}else id=next();if(id==null)continue;taken.add(id);out.push([id,t])}return out}
function allocate(st,cw,eps){const ent={},rk=coRank(),via={};
  rk.forEach((c,r)=>accCountry(c,r,st[lk(c,0)],cw[c],eps.includes(c)).forEach(([id,t])=>{const [k,cup]=t.split('|');(ent[k]=ent[k]||[]).push(id);via[id]=cup?'cup':'lg'}));
  return {ent,cw,via,eps}}
const allocOf=(A,id)=>{for(const k in A.ent)if(A.ent[k].includes(id))return k;return null};
function tgtLabel(t){if(!t)return 'non qualifié';if(EUN[t])return EUN[t]+' (phase de ligue)';const q=QR[t];return `${EUN[q.c]} · ${QN[q.st].toLowerCase()}${q.p?' ('+PATHN[q.p]+')':''}`}
const tgtShort=t=>!t?'':EUN[t]?EUS[t]:EUS[QR[t].c]+' '+QS[QR[t].st];
function buildCal(){
  const d=new Date(S.year,6,1);while(d.getDay()!==1)d.setDate(d.getDate()+1);
  const W=[{k:'P'},{k:'P',fr:0},{k:'P',fr:1},{k:'P',fr:2}];
  for(let L=1;L<=38;L++){W.push({k:'L',L});if([4,8,12,29].includes(L))W.push({k:'B'});if(L===19)W.push({k:'W'})}
  W.push({k:'PO',a:0},{k:'PO',a:1},{k:'F'});
  S.cal=[];let lastL=0;
  W.forEach((w,wi)=>{if(w.L)lastL=w.L;const ph=w.k==='P'?'pre':lastL<=19?'aller':'retour';
    for(let i=0;i<7;i++){const it={date:ds(d),wd:i,wk:wi,ph,ev:[]};if(w.k==='B')it.br='Trêve internationale';if(w.k==='W')it.br='Trêve hivernale';if(w.k==='PO')it.br='Barrages de fin de saison';
      if(w.k==='P'&&w.fr!=null&&i===5)it.ev.push({t:'FR',k:w.fr});
      if(w.k==='P'&&w.fr===2&&i===6)it.ev.push({t:'NSC'});
      for(const q in QR){const R=QR[q],day=R.c==='ucl'?1:3,lg=R.w.indexOf(wi);if(lg>=0&&i===day)it.ev.push({t:'Q',q,leg:lg+1})}
      if(w.k==='L'){const L=w.L;
        if(i===5)it.ev.push({t:'L',s:L-1});
        if(L===2&&i===2)it.ev.push({t:'SC'});
        if(i===1){if(EUMD.ucl.includes(L))it.ev.push({t:'EU',c:'ucl',md:EUMD.ucl.indexOf(L)});for(const st in KOW)if(KOW[st].includes(L))it.ev.push({t:'KO',c:'ucl',st,leg:KOW[st].indexOf(L)+1})}
        if(i===2&&CUPW.includes(L))it.ev.push({t:'CUP',w:CUPW.indexOf(L)});
        if(i===3){for(const c of ['uel','uecl'])if(EUMD[c].includes(L))it.ev.push({t:'EU',c,md:EUMD[c].indexOf(L)});for(const st in KOW)if(KOW[st].includes(L))for(const c of ['uel','uecl'])it.ev.push({t:'KO',c,st,leg:KOW[st].indexOf(L)+1})}}
      // créneaux de barrages de montée : PO1 mar/sam (0,1), PO2 mer/dim (2,3), semaine des finales mar/dim (4,5)
      if(w.k==='PO'){const s=w.a===0?{1:0,5:1}[i]:{2:2,6:3}[i];if(s!=null)it.ev.push({t:'PO',s})}
      if(w.k==='F'){if(i===1)it.ev.push({t:'PO',s:4});if(i===6)it.ev.push({t:'PO',s:5});if(i===2)it.ev.push({t:'KO',c:'uecl',st:'f',leg:1});if(i===3)it.ev.push({t:'KO',c:'uel',st:'f',leg:1});if(i===5)it.ev.push({t:'KO',c:'ucl',st:'f',leg:1})}
      S.cal.push(it);d.setDate(d.getDate()+1)}});
  S.day=0;S.ov={};S.ds={};
}
// ---------- barrages de montée / relégation ----------
function poRef(c,d,ref){const top=table(lk(c,d)),low=table(lk(c,d+1)),n=+ref.slice(1);return ref[0]==='L'?low[n-1]:top[top.length-n]}
function initPO(){S.po={};CO.forEach((x,c)=>{for(let d=0;d<x.d.length-1;d++){const cfg=pcfg(c,d),top=table(lk(c,d)),low=table(lk(c,d+1));
  const seed={};top.forEach((id,i)=>seed[id]=i+1-1000);low.forEach((id,i)=>seed[id]=i+1);
  const B={c,d,ri:0,seed,rounds:[],parts:[],res:null};S.po[lk(c,d)]=B;
  if(!cfg.r.length){B.res={up:[],down:[]};continue}
  poRound(B,[]);if(c===ME().c&&B.parts.includes(S.me))news(`Vous disputerez les barrages de ${CO[c].d[d][0]} : ${cfg.x}`)}})}
function poRound(B,winners){const cfg=pcfg(B.c,B.d),rd=cfg.r[B.ri],add=(rd.add||[]).map(r=>poRef(B.c,B.d,r));B.parts.push(...add);
  const e=[...add,...winners].sort((a,b)=>B.seed[a]-B.seed[b]),ties=[];
  for(let i=0;i<e.length/2;i++)ties.push({b:e[i],a:e[e.length-1-i],m:[],w:null});B.rounds.push({ties})}
function poAgg(t){let a=0,b=0;t.m.forEach(x=>{a+=x.h===t.a?x.gh:x.ga;b+=x.h===t.b?x.gh:x.ga});return [a,b]}
function poResolve(B){const cfg=pcfg(B.c,B.d),R=B.rounds[B.ri],W=[];
  R.ties.forEach(t=>{const [a,b]=poAgg(t);if(a!==b)t.w=a>b?t.a:t.b;else if(cfg.adv){t.w=t.b;t.adv=1}else{t.pen=1;t.w=Math.random()<.5?t.a:t.b}W.push(t.w)});
  B.ri++;if(B.ri<cfg.r.length){poRound(B,W);return}
  const up=W.filter(id=>S.clubs[id].d===B.d+1),down=B.parts.filter(id=>S.clubs[id].d===B.d&&!W.includes(id));B.res={up,down};
  if(B.c===ME().c||B.parts.includes(S.me))news(`Barrages ${CO[B.c].d[B.d][0]} : ${up.length?up.map(cname).join(', ')+' monte(nt)':'personne ne monte'}${down.length?', '+down.map(cname).join(', ')+' descend(ent)':''}.`)}
function poFix(B,s){const cfg=pcfg(B.c,B.d);if(B.res||B.ri>=cfg.r.length)return null;const rd=cfg.r[B.ri],li=rd.s.indexOf(s);if(li<0)return null;return {rd,li}}
// ---------- coupes nationales ----------
const cupRounds=c=>Math.ceil(Math.log2(CO[c].d.reduce((a,x)=>a+x[1],0)));
const cupRoundW=(c,j)=>CUPW[CUPW.length-cupRounds(c)+j];
function cupRName(c,j){const left=2**(cupRounds(c)-j);return {2:'Finale',4:'Demi-finales',8:'Quarts de finale',16:'Huitièmes de finale',32:'Seizièmes de finale',64:'32es de finale'}[left]||'1er tour'}
function initCups(){S.cup=CO.map((x,c)=>{const ids=[];x.d.forEach((_,d)=>ids.push(...S.lg[lk(c,d)]));return {alive:ids,r:0,pairs:[],byes:[],win:null,hist:[]}});CO.forEach((x,c)=>drawCup(c))}
function drawCup(c){const cu=S.cup[c],R=cupRounds(c),P=2**(R-cu.r),al=[...cu.alive].sort((a,b)=>S.clubs[a].d-S.clubs[b].d||S.clubs[b].s-S.clubs[a].s);
  const nb=Math.max(0,P-al.length);cu.byes=al.slice(0,nb);const rest=shuf(al.slice(nb));cu.pairs=[];
  for(let i=0;i+1<rest.length;i+=2){let h=rest[i],a=rest[i+1];if(S.clubs[h].d<S.clubs[a].d)[h,a]=[a,h];cu.pairs.push({h,a,sc:null,w:null})}}
function cupResult(p,gh,ga){p.sc=[gh,ga];if(gh!==ga)p.w=gh>ga?p.h:p.a;else{p.pen=1;p.w=Math.random()<.5?p.h:p.a}}
function cupAdvance(c){const cu=S.cup[c];cu.hist.push({r:cu.r,pairs:cu.pairs});cu.alive=[...cu.byes,...cu.pairs.map(p=>p.w)];cu.r++;
  if(cu.alive.length===1){cu.win=cu.alive[0];cu.pairs=[];cu.byes=[];if(cu.win===S.me){news(`Vous remportez la ${CO[c].cup} !`);S.pop=cl(S.pop+5,5,100)}else if(c===ME().c)news(`${cname(cu.win)} remporte la ${CO[c].cup}.`)}
  else drawCup(c)}
// ---------- coupes d'Europe ----------
const upAdd=(id,v)=>{S.uefa[id]=(S.uefa[id]||0)+v};
function initEurope(){
  const A=S.alloc;S.uefa={};S.ent={};
  S.eu={q:{},ucl:{ids:[]},uel:{ids:[]},uecl:{ids:[]},lpBuilt:0};
  for(const k of ['ucl','uel','uecl'])Object.assign(S.eu[k],{tab:{},lp:[],ko:null,elim:[],win:null,rank:null});
  for(const q in QR)S.eu.q[q]={ent:[],ties:[],byes:[],drawn:0,done:0};
  for(const t in A.ent){A.ent[t].forEach(id=>S.ent[id]=1);if(EUN[t])S.eu[t].ids.push(...A.ent[t]);else S.eu.q[t].ent.push(...A.ent[t])}
  qTry();
}
// tours préliminaires : tirage dès que les tours qui l'alimentent sont joués, têtes de série selon le coefficient du club
const qFeeders=k=>Object.keys(QR).filter(x=>QR[x].win===k||QR[x].lose===k);
function qTry(){for(const k in QR){const Q=S.eu.q[k];if(Q.drawn||qFeeders(k).some(f=>!S.eu.q[f].done))continue;qDraw(k)}
  if(!S.eu.lpBuilt&&Object.values(S.eu.q).every(Q=>Q.done))buildLP()}
function qDraw(k){const Q=S.eu.q[k];Q.drawn=1;let e=[...Q.ent].sort((a,b)=>ccoef(b)-ccoef(a));
  if(e.length%2){const b=e.shift();Q.byes.push(b);qSend(QR[k].win,b);if(b===S.me)news(`${EUN[QR[k].c]} : exempté du ${QN[QR[k].st].toLowerCase()}.`)}
  if(!e.length){Q.done=1;return}
  const h=e.length/2,seeded=shuf(e.slice(0,h)),un=shuf(e.slice(h));
  Q.ties=seeded.map((s,i)=>Math.random()<.5?{a:s,b:un[i],l1:null,l2:null,w:null}:{a:un[i],b:s,l1:null,l2:null,w:null});
  const t=Q.ties.find(x=>x.a===S.me||x.b===S.me);if(t)news(`Tirage ${EUN[QR[k].c]} (${QN[QR[k].st].toLowerCase()}) : vous affronterez ${cname(t.a===S.me?t.b:t.a)} (${CO[S.clubs[t.a===S.me?t.b:t.a].c].n}).`)}
function qSend(dest,id){if(!dest)return;S.ent[id]=1;if(EUN[dest])S.eu[dest].ids.push(id);else S.eu.q[dest].ent.push(id)}
function qResolve(k){const Q=S.eu.q[k],R=QR[k];Q.ties.forEach(t=>{t.w=tieWinner(t,false);const l=t.w===t.a?t.b:t.a;qSend(R.win,t.w);qSend(R.lose,l);
    if(t.w===S.me)news(`${EUN[R.c]} : qualifié ! Prochaine étape : ${tgtLabel(R.win)}.`);
    if(l===S.me)news(`${EUN[R.c]} : éliminé au ${QN[R.st].toLowerCase()}.`+(R.lose?` Reversé en ${tgtLabel(R.lose)}.`:' Fin de l’aventure européenne.'))});
  Q.done=1;qTry()}
function buildLP(){S.eu.lpBuilt=1;
  for(const k of ['ucl','uel','uecl']){const E=S.eu[k];
    let g=0;while(E.ids.length<36&&g++<500){const c=pick(S.clubs.map((x,i)=>i).filter(i=>S.clubs[i].d===0&&!S.ent[i]));if(c==null)break;E.ids.push(c);S.ent[c]=1}
    E.ids=[...new Set(E.ids)].slice(0,36);E.ids.forEach(id=>{E.tab[id]={pj:0,g:0,nu:0,p:0,bp:0,bc:0,pts:0,up:0};if(UP.part[k])upAdd(id,UP.part[k])});
    if(E.ids.includes(S.me)&&S.ffp&&S.ffp.lpPen){E.tab[S.me].pts-=S.ffp.lpPen;news(`Sanction UEFA : ${S.ffp.lpPen} points retirés en phase de ligue (fair-play financier).`)}
    const n=E.ids.length,order=shuf([...E.ids]),base=baseRounds(n),off=RI(0,n-2),nm=EUMD[k].length;
    E.lp=[];for(let m=0;m<nm;m++)E.lp.push(base[(off+m*3)%(n-1)].map(([h,a])=>({h:order[h],a:order[a],sc:null})));
    if(E.ids.includes(S.me)){addW('rec','Primes UEFA',PRIZE[k].p);const v=euValue(k);addW('rec','Primes UEFA',v.co+v.mkt);news(`${EUN[k]} : vous êtes en phase de ligue ! Prime de départ ${eur(PRIZE[k].p)}, pilier valeur ${eur(v.co+v.mkt)} (${ord(v.r)} coefficient sur 36 : ${eur(v.co)} ; marché TV ${CO[ME().c].n} : ${eur(v.mkt)}).`)}
  }
}
function euMatch(k,h,a,gh,ga,ko){const E=S.eu[k];
  if(!ko){const th=E.tab[h],ta=E.tab[a];[[th,gh,ga],[ta,ga,gh]].forEach(([t,f,c])=>{t.pj++;t.bp+=f;t.bc+=c;if(f>c){t.g++;t.pts+=3;t.up+=2}else if(f===c){t.nu++;t.pts++;t.up+=1}else t.p++})}
  if(ko!=='po'&&ko!=='bar'){if(gh>ga)upAdd(h,2);else if(gh<ga)upAdd(a,2);else{upAdd(h,1);upAdd(a,1)}}
  if(ko==='bar'){if(gh>ga)upAdd(h,1);else if(gh<ga)upAdd(a,1);else{upAdd(h,.5);upAdd(a,.5)}}
  for(const [id,f,c] of [[h,gh,ga],[a,ga,gh]])if(id===S.me&&ko!=='bar'&&ko!=='po'){if(f>c)addW('rec','Primes UEFA',PRIZE[k].w);else if(f===c)addW('rec','Primes UEFA',PRIZE[k].d)}
}
// pilier valeur : 50 % selon le rang au coefficient parmi les 36 (le 1er reçoit 36 parts), 50 % selon le poids du marché TV de chaque pays
function euValue(k){const E=S.eu[k],P=PRIZE[k],ids=[...E.ids].sort((a,b)=>ccoef(b)-ccoef(a)),r=ids.indexOf(S.me)+1;
  const mw=id=>S.tv[lk(S.clubs[id].c,0)].amt,tot=E.ids.reduce((a,id)=>a+mw(id),0);
  return {r,co:Math.round((37-r)*P.co),mkt:Math.round(P.mkt*mw(S.me)/tot)}}
// recette partagée du match (billetterie et droits TV) : ~3 % de la part TV moyenne d'un club de l'élite par participant, autant en plus pour le vainqueur
const nscPrize=c=>{const T=S.tv[lk(c,0)];return r5(T.amt/S.lg[lk(c,0)].length*.03)};
function nscResult(c,gh,ga){const X=S.nsc[c];X.sc=[gh,ga];if(gh===ga){const a=RI(3,5),b=a-RI(1,2),ha=Math.random()<.5;X.pen=ha?a+'-'+b:b+'-'+a;X.w=ha?X.a:X.b}else X.w=gh>ga?X.a:X.b;
  S.honours.push({y:S.year,k:'T'+c,id:X.w});const N=TDCN(c),art=/^Troph/.test(N)?'le ':'la ';
  if(X.a===S.me||X.b===S.me){const won=X.w===S.me,pr=nscPrize(c)*(won?2:1);addW('rec','Supercoupe nationale',pr);if(won)S.pop=cl(S.pop+2,5,100);news(`${N} : ${won?'vous remportez '+art+N+' !':'défaite face à '+cname(X.w)+'.'} Recette ${eur(pr)}.`)}
  else if(c===ME().c)news(`${N} : ${cname(X.a)} ${gh} – ${ga} ${cname(X.b)}${X.pen?' ('+cname(X.w)+' aux tirs au but)':''}.`)}
function nscMake(y,champ,cupw,second){return {y,a:champ,b:cupw!=null&&cupw!==champ?cupw:second,dbl:cupw===champ,sc:null,w:null}}
function scResult(gh,ga){const X=S.scup;X.sc=[gh,ga];if(gh===ga){const a=RI(3,5),b=a-RI(1,2);const ha=Math.random()<.5;X.pen=ha?a+'-'+b:b+'-'+a;X.w=ha?X.a:X.b}else X.w=gh>ga?X.a:X.b;
  S.honours.push({y:S.year,k:'sc',id:X.w});
  if(X.a===S.me||X.b===S.me){const won=X.w===S.me,pr=SCP.p+(won?SCP.win:0);addW('rec','Primes UEFA',pr);if(won)S.pop=cl(S.pop+4,5,100);news(`${EUN.sc} : ${won?'vous remportez le trophée !':'défaite face à '+cname(X.w)+'.'} Prime UEFA ${eur(pr)}.`)}
  else news(`${EUN.sc} : ${cname(X.a)} ${gh} – ${ga} ${cname(X.b)}${X.pen?' ('+cname(X.w)+' aux tirs au but)':''}.`)}
function lpRank(k){const E=S.eu[k];return [...E.ids].sort((x,y)=>{const a=E.tab[x],b=E.tab[y];return b.pts-a.pts||(b.bp-b.bc)-(a.bp-a.bc)||b.bp-a.bp||ccoef(y)-ccoef(x)})}
function endLP(k){const E=S.eu[k],rk=lpRank(k);E.rank=rk;
  rk.forEach((id,i)=>{const p=i+1;let b=0;if(p<=24)b=(25-Math.max(p,9))*UP.rk9[k];if(p<=8)b+=(9-p)*UP.rk1;upAdd(id,b);const t=E.tab[id];if(t.up<UP.min[k])upAdd(id,UP.min[k]-t.up)});
  E.top8=rk.slice(0,8);E.elim.push(...rk.slice(24));
  E.ko={st:'po',ties:[...Array(8)].map((_,i)=>({a:rk[23-i],b:rk[8+i],l1:null,l2:null,w:null}))};
  const mi=rk.indexOf(S.me);if(mi>=0){const P=PRIZE[k],b=(36-mi)*P.rk+(mi>=8&&mi<24?P.po:0);addW('rec','Primes UEFA',b);news(`${EUN[k]} : phase de ligue terminée à la ${ord(mi+1)} place${mi<8?', qualifié directement pour les huitièmes':mi<24?', direction les barrages':', éliminé'}. Prime de classement${mi>=8&&mi<24?' et de barrages':''} : ${eur(b)}.`)}
}
function koBonus(k,ids,st){ids.forEach(id=>{upAdd(id,UP.ko[k]);if(id===S.me){addW('rec','Primes UEFA',PRIZE[k][st]);news(`${EUN[k]} : qualifié pour les ${KON[st].toLowerCase()} ! Prime ${eur(PRIZE[k][st])}.`)}})}
function tieWinner(t,single){const ga=t.l1[0]+(single?0:t.l2[1]),gb=t.l1[1]+(single?0:t.l2[0]);if(ga!==gb)return ga>gb?t.a:t.b;t.pen=1;return Math.random()<.5?t.a:t.b}
function koAdvance(k){const E=S.eu[k],ko=E.ko,single=ko.st==='f';ko.ties.forEach(t=>{t.w=tieWinner(t,single);E.elim.push(t.w===t.a?t.b:t.a)});
  const W=ko.ties.map(t=>t.w);E.past=(E.past||[]).concat([{st:ko.st,ties:ko.ties}]);
  if(ko.st==='po'){const top=shuf([...E.top8]),w=shuf(W);koBonus(k,[...top,...w],'r16');E.ko={st:'r16',ties:top.map((b,i)=>({a:w[i],b,l1:null,l2:null,w:null}))}}
  else if(ko.st==='r16'||ko.st==='qf'){const nx=ko.st==='r16'?'qf':'sf',w=shuf(W);koBonus(k,w,nx);E.ko={st:nx,ties:[...Array(w.length/2)].map((_,i)=>({a:w[2*i],b:w[2*i+1],l1:null,l2:null,w:null}))}}
  else if(ko.st==='sf'){koBonus(k,W,'f');E.ko={st:'f',ties:[{a:W[0],b:W[1],l1:null,l2:null,w:null}]}}
  else{E.win=W[0];E.ko=null;S.honours.push({y:S.year,k,id:W[0]});news(`${cname(W[0])} remporte la ${EUN[k]} !`);if(W[0]===S.me){addW('rec','Primes UEFA',PRIZE[k].win);S.pop=cl(S.pop+12,5,100)}}
}
// ---------- nos matchs ----------
function fixOf(i){const it=S.cal[i];if(!it)return null;for(const e of it.ev){const f=fixFor(e);if(f)return f}return null}
function fixFor(e){const me=S.me,C=ME();
  if(e.t==='FR'){const o=S.fr[e.k];return {comp:'FR',h:me,a:o,home:1,opp:o}}
  if(e.t==='NSC'){const X=S.nsc&&S.nsc[C.c];if(!X||X.y!==S.year||X.sc||(X.a!==me&&X.b!==me))return null;return {comp:'NSC',h:X.a,a:X.b,home:false,neutral:true,opp:X.a===me?X.b:X.a}}
  if(e.t==='SC'){const X=S.scup;if(!X||X.y!==S.year||X.sc||(X.a!==me&&X.b!==me))return null;return {comp:'SC',k:'sc',h:X.a,a:X.b,home:false,neutral:true,opp:X.a===me?X.b:X.a}}
  if(e.t==='L'){const key=lk(C.c,C.d),R=nRounds(S.lg[key].length),r=roundAt(R,e.s);if(r<0)return null;const p=fixtures(key,r).find(x=>x.includes(me));if(!p)return null;return {comp:'L',h:p[0],a:p[1],home:p[0]===me,opp:p[0]===me?p[1]:p[0],r}}
  if(e.t==='CUP'){const cu=S.cup[C.c];if(cupRoundW(C.c,cu.r)!==CUPW[e.w])return null;const p=cu.pairs.find(x=>x.h===me||x.a===me);if(!p||p.sc)return null;return {comp:'CUP',h:p.h,a:p.a,home:p.h===me,opp:p.h===me?p.a:p.h,p,j:cu.r}}
  if(e.t==='EU'){const E=S.eu[e.c];const m=E.lp[e.md];if(!m)return null;const p=m.find(x=>x.h===me||x.a===me);if(!p||p.sc)return null;return {comp:'EU',k:e.c,md:e.md,h:p.h,a:p.a,home:p.h===me,opp:p.h===me?p.a:p.h,p}}
  if(e.t==='KO'){const E=S.eu[e.c];if(!E.ko||E.ko.st!==e.st)return null;const t=E.ko.ties.find(x=>x.a===me||x.b===me);if(!t||(e.leg===1?t.l1:t.l2))return null;const h=e.leg===1?t.a:t.b,a=e.leg===1?t.b:t.a;return {comp:'KO',k:e.c,st:e.st,leg:e.leg,t,h,a,home:h===me&&e.st!=='f',neutral:e.st==='f',opp:h===me?a:h}}
  if(e.t==='Q'){const Q=S.eu.q[e.q];if(!Q||!Q.drawn||Q.done)return null;const t=Q.ties.find(x=>x.a===me||x.b===me);if(!t||(e.leg===1?t.l1:t.l2))return null;const h=e.leg===1?t.a:t.b,a=e.leg===1?t.b:t.a;return {comp:'Q',q:e.q,k:QR[e.q].c,st:QR[e.q].st,leg:e.leg,t,h,a,home:h===me,opp:h===me?a:h}}
  if(e.t==='PO'){for(const key in S.po||{}){const B=S.po[key],x=poFix(B,e.s);if(!x)continue;const t=B.rounds[B.ri].ties.find(y=>y.a===me||y.b===me);if(!t||t.m[x.li])continue;const single=x.rd.legs===1,h=single||x.li===1?t.b:t.a,a=h===t.a?t.b:t.a;return {comp:'PO',B:key,li:x.li,t,h,a,home:h===me&&!x.rd.n,neutral:!!x.rd.n,opp:h===me?a:h,last:x.li===x.rd.legs-1,rn:B.ri,nr:pcfg(B.c,B.d).r.length}}return null}
  return null}
const isEU=f=>f&&['EU','KO','Q','SC'].includes(f.comp);
const poRName=(i,n,nt)=>n-i===1?'finale':n-i===2&&nt>1?'demi-finales':'tour '+(i+1);
function compLabel(f){const C=ME();
  if(f.comp==='FR')return 'Match amical';
  if(f.comp==='SC')return `${EUN.sc} · match unique sur terrain neutre`;
  if(f.comp==='NSC')return `${TDCN(C.c)} · match unique sur terrain neutre`;
  if(f.comp==='L')return `${CO[C.c].d[C.d][0]} · J${f.r+1}`;
  if(f.comp==='CUP')return `${CO[C.c].cup} · ${cupRName(C.c,f.j)}`;
  if(f.comp==='EU')return `${EUN[f.k]} · phase de ligue J${f.md+1}`;
  if(f.comp==='Q'){const q=QR[f.q];return `${EUN[q.c]} · ${QN[q.st]}${q.p?' ('+PATHN[q.p]+')':''} ${f.leg===1?'aller':'retour'}`}
  if(f.comp==='PO'){const B=S.po[f.B],rd=pcfg(B.c,B.d).r[f.rn];return `Barrages ${CO[B.c].d[B.d][0]} · ${poRName(f.rn,f.nr,B.rounds[f.rn].ties.length)}${rd.legs===2?(f.li?' retour':' aller'):''}`}
  return `${EUN[f.k]} · ${KON[f.st]}${f.st==='f'?'':f.leg===1?' aller':' retour'}`}
const compShort=f=>f.comp==='NSC'?(CO[ME().c].k==='FRA'?'Trophée':'Supercoupe nat.'):f.comp==='SC'?'Supercoupe':f.comp==='FR'?'Amical':f.comp==='L'?'J'+(f.r+1):f.comp==='CUP'?'Coupe':f.comp==='PO'?'Barrage':f.comp==='Q'?EUS[f.k]+' '+QS[f.st]:EUS[f.k]+(f.comp==='EU'?' J'+(f.md+1):' '+({po:'barr.',r16:'1/8',qf:'1/4',sf:'1/2',f:'finale'})[f.st]);
// pendant les jours d'événement où nous sommes encore en lice mais sans tirage
function pendingOf(i){const it=S.cal[i],me=S.me,C=ME();for(const e of it.ev){
  if(e.t==='CUP'){const cu=S.cup[C.c],cur=CUPW.length-cupRounds(C.c)+cu.r;if(cu.win==null&&cu.alive.includes(me)&&e.w>=cur)return 'Coupe'}
  if(e.t==='EU'||e.t==='KO'){const E=S.eu[e.c];if(E.ids.includes(me)&&!E.elim.includes(me)&&E.win==null&&(e.t==='KO'||!S.eu.lpBuilt))return EUS[e.c]+' ?'}
  if(e.t==='Q'){const Q=S.eu.q[e.q];if(Q&&!Q.drawn&&Q.ent.includes(me))return tgtShort(e.q)+' ?'}}return null}

// ---------- équipe ----------
const fit=()=>S.squad.filter(p=>!p.inj&&!p.res);
function xi(){const pool=fit(),sel=[],need={G:1,D:4,M:4,A:2};let oop=0;for(const k in need)sel.push(...pool.filter(p=>p.pos===k).sort((a,b)=>b.ovr-a.ovr).slice(0,need[k]));const rest=pool.filter(p=>!sel.includes(p)).sort((a,b)=>b.ovr-a.ovr);while(sel.length<11&&rest.length){sel.push(rest.shift());oop++}return {sel,oop}}
function power(){const {sel,oop}=xi(),st=S.staff,T=S.team;
  const base=sel.reduce((a,p)=>a+p.ovr,0)/11-oop*1.2+(st.coach.r-50)*.08+(st.adj.r-50)*.02;
  // préparation de l'équipe, comparée à celle (moyenne) des adversaires : environ +4 au maximum, nettement négatif si elle est négligée
  const mod=(T.cond-60)*.03+(T.fr-75)*.04+(T.tac-50)*.03+(T.mor-50)*.03+T.motiv-2;
  return {base,ov:base+mod,att:base+mod+(T.att-40)*.05+(T.cpa-30)*.03,def:base+mod+(T.def-40)*.05}}
const seated=()=>S.stad.lv.reduce((a,l,i)=>a+(S.stad.stand[i]?0:CAP[l]),0);
const totCap=()=>S.stad.lv.reduce((a,l,i)=>a+Math.round(CAP[l]*(S.stad.stand[i]?1.4:1)),0);
const vipSeats=()=>S.stad.loges*10;
function uefaCat(){const v={seats:seated(),lux:LUX[S.stad.lux],media:MED[S.stad.media],vip:vipSeats()};let c=0;for(let k=1;k<=4;k++){const r=CATR[k];if(v.seats>=r.seats&&v.lux>=r.lux&&v.media>=r.media&&v.vip>=r.vip)c=k}return {c,v}}
const myRank=()=>{const C=ME();return table(lk(C.c,C.d)).indexOf(S.me)+1};
const fanBase=()=>{const C=ME();return (7000+S.pop*230)*[1.25,.42,.18][C.d]*(.35+.9*cstr(C.c))};
const formB=()=>{const f=ME().t.f;return ((f.match(/V/g)||[]).length-(f.match(/D/g)||[]).length)*.03};
const oppF=o=>{const C=ME();return .8+.4*cl((S.clubs[o].s-(lgMean(C.c,C.d)-8))/16,0,1)};
function eco(o,real){
  const V=S.ven,derby=V.rival===o,it=S.cal[S.day],wx=real?(S.lastWx=wxDraw()):null,wk=real&&it&&it.wd!==5&&it.wd!==6?.88:1;
  const f=fanBase()*oppF(o)*(1+formB())*(derby?1.35:1)*access()*(V.cond<40?.85+V.cond/266:1)*(V.red?1.08:1)*wk*(real?R(.9,1.1):1),dp=dynF(o)*(V.red?.94:1);
  const trib=TRIBS.map((t,i)=>{const sd=S.stad.stand[i];let cap=Math.round(CAP[S.stad.lv[i]]*(sd?1.4:1)*(1+.1*V.corners)*standF(i)),visCap=0;if(i===1){visCap=Math.round(cap*.05);cap-=visCap}
    const pr=S.stad.pr[i]*dp,ref=t.ref*(sd?.8:1),wf=wx?(V.roof[i]?(wx.cold?.97:1):(wx.rain?.8:1)*(wx.cold?.9:1)):1;
    const dem=f*t.share*Math.pow(ref/pr,1.5)*wf,A=Math.min(cap,V.abo.done?V.abo.n[i]:0),single=Math.max(0,dem-A*.85),left=Math.max(0,cap-A),sold=Math.min(left,single);
    return {att:Math.round(Math.min(cap,A*.92+sold)),cap,dem,rev:Math.round(sold*pr),idx:pr/ref,abo:A,visCap,black:left>0&&single>left*2}});
  const vis=visEco(o,trib[1].visCap),att=trib.reduce((a,t)=>a+t.att,0)+vis.att,tickets=trib.reduce((a,t)=>a+t.rev,0),capNow=trib.reduce((a,t)=>a+t.cap+t.visCap,0),hc=V.closed.every(x=>x>0);
  const lref=700+S.pop*25,locc=S.stad.loges?cl(1.35-.8*S.stad.logePr/lref,.05,1):0,lused=Math.round(S.stad.loges*locc);
  const avail=PRODS.filter(p=>p.lv<=S.buv.lv),on=avail.filter(p=>S.buv.on[p.k]);
  const items=on.map(p=>{const pr=S.buv.pr[p.k];return {k:p.k,u:att*p.p*Math.min(1.8,Math.pow(p.ref/pr,1.7)),pr,c:p.c,idx:pr/p.ref}});
  const tot=items.reduce((a,x)=>a+x.u,0),bcap=4000+6000*S.buv.lv,queue=tot>bcap?1-bcap/tot:0;
  items.forEach(x=>{if(queue)x.u*=bcap/tot;x.u=Math.round(x.u);x.rev=x.u*x.pr;x.cost=x.u*x.c});
  const brev=items.reduce((a,x)=>a+x.rev,0),bcost=items.reduce((a,x)=>a+x.cost,0);
  const tIdx=trib.reduce((a,t)=>a+t.idx*t.att,0)/Math.max(1,att),bIdx=items.length?items.reduce((a,x)=>a+x.idx,0)/items.length:1;
  return {trib,att,cap:capNow,tickets,lused:hc?0:lused,locc,lrev:hc?0:lused*S.stad.logePr,items,brev,bcost,queue,bcap,tot,variety:avail.length?on.length/avail.length:0,tIdx,bIdx,vis,biz:hc?{cap:0,att:0,rev:0}:bizEco(),side:hc?[]:sideEco(att,capNow),black:trib.some(t=>t.black),wx,derby};
}
function rentals(){const C=ME(),big=table(lk(C.c,0)).find(id=>id!==S.me);return [{n:`Stade national (${CO[C.c].n})`,cap:62000,rent:450000},{n:`Stade de ${cname(big)}`,cap:41000,rent:260000},{n:'Stade régional homologué',cap:16000,rent:110000}]}
function euEco(o,real,req=4){const {c}=uefaCat(),bad=c<req||S.ven.pitch.t==='syn';let v=S.euVenue;if(bad&&(v==='home'||v==null))v='r2';if(v==null)v='home';
  const ren=v==='home'?null:rentals()[+v.slice(1)],cap=ren?ren.cap:seated();
  const dem=fanBase()*1.7*(.7+.6*cl((S.clubs[o].s-60)/25,0,1))*Math.pow(30/S.euPr,1.4)*(ren?.85:1)*(real?R(.9,1.1):1);
  const att=Math.round(Math.min(cap,dem));return {att,cap,ren,venue:v,tickets:att*S.euPr,rent:ren?ren.rent:0,lrev:ren?0:Math.round(S.stad.loges*.9)*S.stad.logePr*1.5,forced:bad&&(S.euVenue||'home')==='home'}}
const reqCat=f=>f.comp==='Q'&&!(f.k==='ucl'&&f.st==='po')?3:4;
const addW=(g,k,v)=>{S.wk[g][k]=(S.wk[g][k]||0)+v};

// ---------- entraînement et journée ----------
const sessOf=i=>{const it=S.cal[i];if((S.ds[i]&&S.ds[i].m)||fixOf(i))return 'match';return S.ov[it.date]||S.plan[it.ph].t[it.wd]};
function grow(p,k){if(p.ovr>=p.pot)return;const age=p.age<=21?1:p.age<=24?.65:.3;p.prog+=(p.pot-p.ovr)*k*age*(p.pos==='G'?1+(S.staff.gk.r-50)/100:1)+R(-.01,.02);while(p.prog>=1&&p.ovr<p.pot){p.ovr++;p.prog--}}
function injure(p,maxd,why){p.inj=tcInjDur(RI(3,maxd));news(`${p.n} se blesse ${why} : indisponible ${p.inj} jours.`)}
function train(it){const k=sessOf(S.day),s=SESS[k],I=INT[S.plan[it.ph].int],T=S.team,st=S.staff;
  T.fr+=s.fr>0?s.fr:s.fr*I.f*(1-(st.prep.r-50)/200);
  T.cond+=(s.cond||0)*I.e*tcCond();T.tac+=(s.tac||0)*I.e*(1+(st.coach.r-50)/100)*tcTac();T.att+=(s.att||0)*I.e;T.def+=(s.def||0)*I.e;T.cpa+=(s.cpa||0)*I.e;
  const tq=1+(st.coach.r+st.adj.r*1.5-125)/150;S.squad.forEach(p=>{if(!p.inj)grow(p,.005*s.prog*I.e*tq*tcProg())});
  const risk=.0012*s.inj*I.i*(1+Math.max(0,70-T.fr)/30)*(1-(st.prep.r-50)/150)*tcInj();
  fit().forEach(p=>{if(Math.random()<risk)injure(p,s.inj>1?35:20,`à l’entraînement (séance ${s.n.toLowerCase()})`)})}
function daily(){if(S.ven&&!S.ven.abo.done&&S.cal[S.day].ev.some(e=>e.t==='L'))aboCampaign();const T=S.team;T.fr+=5+tcRec();T.tac-=.12;T.cond-=.08;T.att+=(35-T.att)*.04;T.def+=(35-T.def)*.04;T.cpa+=(30-T.cpa)*.03;T.mor+=(55-T.mor)*.01;
  for(const k of ['fr','cond','tac','mor','att','def','cpa'])T[k]=cl(T[k],0,100);
  S.squad.forEach(p=>{if(p.inj){p.inj--;if(!p.inj)news(`${p.n} est rétabli et reprend l’entraînement collectif.`)}});
  S.acad.y.forEach(p=>grow(p,ytGrow()*ypF(p)));ytDaily();if(S.cal[S.day].ev.some(e=>e.t==='L'))resDay();loanDaily();if(Math.random()<.12)genOffers(1);trDaily();ME().s=Math.round(power().base)}
function simDay(i){
  const me=S.me;for(const e of S.cal[i].ev){
    if(e.t==='L'){Object.keys(S.lg).forEach(key=>{const R=nRounds(S.lg[key].length),r=roundAt(R,e.s);if(r<0)return;fixtures(key,r).forEach(([h,a])=>{if(h===me||a===me)return;const [x,y]=simG(h,a);recL(h,a,x,y)})});if(e.s===37)initPO()}
    if(e.t==='CUP')S.cup.forEach((cu,c)=>{if(cu.win!=null||cupRoundW(c,cu.r)!==CUPW[e.w])return;cu.pairs.forEach(p=>{if(!p.sc){const [x,y]=simG(p.h,p.a);cupResult(p,x,y)}});if(cu.pairs.some(p=>p.h===me||p.a===me)||cu.byes.includes(me)){const p=cu.pairs.find(p=>p.h===me||p.a===me);if(p){if(p.w===me){addW('rec','Coupe nationale',40000*(cu.r+1));news(`${CO[c].cup} : qualifié pour le tour suivant.`)}else news(`${CO[c].cup} : éliminé par ${cname(p.w)}.`)}}cupAdvance(c)});
    if(e.t==='NSC'&&S.nsc)for(const c in S.nsc){const X=S.nsc[c];if(X.y!==S.year||X.sc||X.a===me||X.b===me)continue;const [x,y]=simG(X.a,X.b,true);nscResult(+c,x,y)}
    if(e.t==='SC'&&S.scup&&S.scup.y===S.year&&!S.scup.sc&&S.scup.a!==me&&S.scup.b!==me){const [x,y]=simG(S.scup.a,S.scup.b,true);scResult(x,y)}
    if(e.t==='EU'){const E=S.eu[e.c];(E.lp[e.md]||[]).forEach(p=>{if(!p.sc){const [x,y]=simG(p.h,p.a);p.sc=[x,y];euMatch(e.c,p.h,p.a,x,y)}});if(e.md===EUMD[e.c].length-1)endLP(e.c)}
    if(e.t==='KO'){const E=S.eu[e.c];if(!E.ko||E.ko.st!==e.st)continue;E.ko.ties.forEach(t=>{const h=e.leg===1?t.a:t.b,a=e.leg===1?t.b:t.a;if(e.leg===1&&!t.l1){const [x,y]=simG(h,a,e.st==='f');t.l1=[x,y];euMatch(e.c,h,a,x,y,e.st)}if(e.leg===2&&!t.l2){const [x,y]=simG(h,a);t.l2=[x,y];euMatch(e.c,h,a,x,y,e.st)}});if(e.leg===2||e.st==='f')koAdvance(e.c)}
    if(e.t==='Q'){const Q=S.eu.q[e.q];if(!Q.drawn||Q.done)continue;Q.ties.forEach(t=>{const h=e.leg===1?t.a:t.b,a=e.leg===1?t.b:t.a;if(e.leg===1&&!t.l1){const [x,y]=simG(h,a);t.l1=[x,y];euMatch(QR[e.q].c,h,a,x,y,'bar')}if(e.leg===2&&!t.l2){const [x,y]=simG(h,a);t.l2=[x,y];euMatch(QR[e.q].c,h,a,x,y,'bar')}});if(e.leg===2)qResolve(e.q)}
    if(e.t==='PO')for(const key in S.po||{}){const B=S.po[key],x=poFix(B,e.s);if(!x)continue;B.rounds[B.ri].ties.forEach(t=>{if(t.m[x.li])return;const single=x.rd.legs===1,h=single||x.li===1?t.b:t.a,a=h===t.a?t.b:t.a,[gh,ga]=simG(h,a,!!x.rd.n);t.m[x.li]={h,gh,ga}});if(x.li===x.rd.legs-1)poResolve(B)}
  }}
function weekClose(){
  addW('rec','Sponsors',S.spon.active.reduce((a,s)=>a+sponWk(s),0));addW('rec','Droits TV',tvWeek());if(S.para)addW('rec','Parachute TV',S.para);
  addW('dep','Salaires joueurs',S.squad.reduce((a,p)=>a+psal(p),0)+S.acad.y.reduce((a,p)=>a+(p.stag?1200:250),0)+S.out.reduce((a,o)=>a+Math.round(psal(o.p)*(1-o.share)),0));trWeek();addW('dep','Salaires staff',Object.values(S.staff).reduce((a,s)=>a+s.sal,0));
  addW('dep','Entretien stade',upkeep());venWeek();addW('dep','Centre d’entraînement',tcUpkeep());S.team.mor=cl(S.team.mor+.4*(tcL('vie')-2),0,100);
  {const C=ME(),wp=S.wk.dep['Salaires joueurs']||0,ws=S.wk.dep['Salaires staff']||0;addW('dep','Charges sociales',Math.round((wp+ws)*.25));
   const rv=Object.entries(S.wk.rec).filter(([k])=>!NOTREV.includes(k)).reduce((a,[,v])=>a+v,0);addW('dep','Frais de fonctionnement',Math.round([60e3,17e3,4.7e3][C.d]*(.4+.9*cstr(C.c))+rv*.08))}ytWeek();resWeek();
  for(const g of ['rec','dep']){const F=S.fy[g==='rec'?'rev':'dep'];for(const k in S.wk[g])F[k]=(F[k]||0)+S.wk[g][k]}
  const rec=S.wk.rec,dep=S.wk.dep,net=Object.values(rec).reduce((a,b)=>a+b,0)-Object.values(dep).reduce((a,b)=>a+b,0);
  S.money+=net-(S.wk.imm||0);S.ledger.unshift({w:`Sem. du ${fdate(S.cal[S.day-6].date,{day:'numeric',month:'short'})}`,rec,dep,net,home:!!S.wk.home});S.ledger=S.ledger.slice(0,40);S.wk={rec:{},dep:{}};
  S.spon.offers.forEach(o=>o.exp--);S.spon.offers=S.spon.offers.filter(o=>o.exp>0);
  S.hist.push(S.money);S.hist=S.hist.slice(-80)}
function advance(){
  if(S.modal||S.over)return 'stop';
  const it=S.cal[S.day],ds=S.ds[S.day]||(S.ds[S.day]={}),f=ds.m?null:fixOf(S.day),nf=fixOf(S.day+1);
  if(nf&&nf.comp!=='FR'&&!f&&!ds.m&&!ds.pre){openPress('pre',nf);return 'stop'}
  if(f){playOurs(f);return 'stop'}
  if(ds.m&&ds.m.comp!=='FR'&&!ds.post){openPress('post',ds.m);return 'stop'}
  if(!ds.m)train(it);
  simDay(S.day);daily();
  if(it.wd===6)weekClose();
  if(S.day>=S.cal.length-1){endSeason();return 'stop'}
  S.day++;const n=S.cal[S.day];
  if(pd(n.date).getDate()===1)news(`Point mensuel du conseil : trésorerie ${eur(S.money)}, popularité ${Math.round(S.pop)}/100, ${ord(myRank())} au classement.`);
  if(n.ph!==it.ph)news(`Début de la ${PHASES[n.ph].toLowerCase()} : le plan d’entraînement « ${PRESETS[S.plan[n.ph].p]?.n||'personnalisé'} » s’applique.`);
  return 'next';
}
function playOurs(f){
  const me=S.me,opp=S.clubs[f.opp],P=power(),T=S.team,st=S.staff,ds=S.ds[S.day];
  let e=null,ee=null;
  if((f.comp==='L'||f.comp==='CUP'||f.comp==='PO')&&f.home){e=eco(f.opp,true);S.lastOcc=e.trib.map(t=>t.cap?t.att/t.cap:0)}
  if(isEU(f)&&f.home){ee=euEco(f.opp,true,reqCat(f));if(ee.forced)news('La commission UEFA refuse votre stade : le match est délocalisé au '+ee.ren.n+'.')}
  const hbUs=f.neutral?0:f.home?1.5+(e?1.2*(e.cap?e.att/e.cap:0)+amb()*1-(S.ven.pitch.q<50?1:0):ee?1:0):0,hbThem=f.neutral||f.home?0:2;
  const LV=S.lvRes;S.lvRes=null;const gf=LV?LV.gf:pois(1.25*Math.exp((P.att+hbUs-opp.s)/14)),ga=LV?LV.ga:pois(1.1*Math.exp((opp.s+hbThem-P.def)/14));
  const gh=f.h===me?gf:ga,gA=f.h===me?ga:gf;
  // enregistrement dans la compétition
  if(f.comp==='L')recL(f.h,f.a,gh,gA);
  if(f.comp==='CUP')cupResult(f.p,gh,gA);
  if(f.comp==='EU'){f.p.sc=[gh,gA];euMatch(f.k,f.h,f.a,gh,gA)}
  if(f.comp==='KO'){if(f.leg===1)f.t.l1=[gh,gA];else f.t.l2=[gh,gA];euMatch(f.k,f.h,f.a,gh,gA,f.st)}
  if(f.comp==='Q'){if(f.leg===1){f.t.l1=[gh,gA];addW('rec','Primes UEFA',QPRIZE[f.k])}else f.t.l2=[gh,gA];euMatch(f.k,f.h,f.a,gh,gA,'bar')}
  if(f.comp==='PO')f.t.m[f.li]={h:f.h,gh,ga:gA};
  if(f.comp==='SC')scResult(gh,gA);
  if(f.comp==='NSC')nscResult(ME().c,gh,gA);
  const res=gf>ga?'V':gf<ga?'D':'N';
  const {sel}=xi(),w={A:5,M:2.2,D:.7,G:0},tot=sel.reduce((a,p)=>a+w[p.pos],0)||1;
  const scorerP=()=>{let r=Math.random()*tot;for(const p of sel){r-=w[p.pos];if(r<=0)return p}return sel[0]},sc0=LV?LV.sc.map(id=>S.squad.find(p=>p.id===id)||scorerP()):[...Array(gf)].map(scorerP),scorer=(()=>{let i=0;return ()=>{const p=sc0[i++];return p?p.n:'?'}})();
  if(f.comp!=='FR')sc0.forEach(p=>{if(p)p.gS=(p.gS||0)+1});
  if(f.comp!=='FR'){const pb=sc0.reduce((a,p)=>a+(p&&p.gb||0),0)+sel.slice(0,11).reduce((a,p)=>a+(p.ab||0),0);if(pb)addW('dep','Primes de match',pb);mxMatch(sel)}
  const goals=LV?LV.goals.map(g=>({...g})):[...Array(gf)].map(()=>({us:1,m:RI(2,90),n:scorer()})).concat([...Array(ga)].map(()=>({us:0,m:RI(2,90),n:oppScorer(f.opp)}))).sort((a,b)=>a.m-b.m);
  let rev=null;
  if(e){addW('rec','Billetterie',e.tickets);addW('rec','Buvette',e.brev);addW('rec','Loges',e.lrev);addW('dep','Achats buvette',e.bcost);S.wk.home=1;rev=e.tickets+e.brev-e.bcost+e.lrev;
    S.pop+=(e.att/e.cap>.9?.4:0)-Math.max(0,e.tIdx-1.25)*4-e.queue*2+(e.variety-.5)-Math.max(0,e.bIdx-1.3)*2;
    if(e.queue>.25)news(`Files d’attente interminables à la buvette (${Math.round(e.queue*100)} % de clients repartis sans rien).`)}
  if(e&&f.home)venHome(f,e,res);if(!f.home&&f.comp!=='FR')addW('dep','Déplacements',isEU(f)?150e3:Math.round([60e3,20e3,6e3][ME().d]*(.5+.7*cstr(ME().c))));if(ee&&!ee.ren)incident(f.opp,true);
  if(ee){addW('rec','Billetterie Europe',ee.tickets);addW('rec','Loges',ee.lrev);if(ee.rent)addW('dep','Location de stade',ee.rent);S.wk.home=1;rev=ee.tickets+ee.lrev-ee.rent;if(ee.ren)S.pop-=.3}
  if(res==='V'&&f.comp!=='FR')addW('rec','Primes sponsors',S.spon.active.reduce((a,s)=>a+s.bonus,0));
  const wgt=f.comp==='FR'?.3:isEU(f)||f.comp==='PO'?1.4:1;
  S.pop=cl(S.pop+(res==='V'?1.2*(1-S.pop/125):res==='N'?.1:-1.2)*wgt,5,100);
  T.mor=cl(T.mor+(res==='V'?6:res==='N'?1:-6)*wgt,0,100);
  if(T.promise&&res!=='V'){T.mor=cl(T.mor-3,0,100);S.pop=cl(S.pop-2,5,100);news('Les médias rappellent votre promesse de victoire non tenue.')}
  T.promise=0;T.motiv=0;T.fr=cl(T.fr-22*(1-(st.prep.r-50)/200),0,100);T.tac=cl(T.tac+(f.comp==='FR'?2.5:1),0,100);T.cond=cl(T.cond+.5,0,100);
  const pf=f.home&&!ee?PITCH[S.ven.pitch.t].inj*(S.ven.pitch.q<40?1.3:1):1,inj=[];sel.forEach(p=>{if(Math.random()<.012*pf*(1+Math.max(0,60-T.fr)/30)){injure(p,40,'en match');inj.push(p.n)}});
  const H=cname(f.h),A=cname(f.a),att=e?e.att:ee?ee.att:null;
  news(`${compShort(f)} : ${H} ${gh} – ${gA} ${A}`+(att?` · ${num(att)} spectateurs`:'')+(e&&e.wx?` · ${wxTxt(e.wx)}`:'')+(e&&e.derby?' · derby':'')+(ee&&ee.ren?` (${ee.ren.n})`:''));
  const poss=Math.round(cl(50+(P.ov-opp.s)*1.2+R(-6,6),30,70));
  let agg='';if(f.comp==='PO'&&f.last){const [x,y]=poAgg(f.t),B=S.po[f.B],cfg=pcfg(B.c,B.d);agg=`${f.t.m.length>1?'Score cumulé':'Score'} : ${cname(f.t.a)} ${x} – ${y} ${cname(f.t.b)}.`+(x===y?(cfg.adv?` Égalité : ${cname(f.t.b)}, mieux classé, se qualifie.`:' Égalité : tirs au but.'):'')}
  if((f.comp==='KO'||f.comp==='Q')&&f.leg===2){const t=f.t,a=t.l1[0]+t.l2[1],b=t.l1[1]+t.l2[0];agg=`Score cumulé : ${cname(t.a)} ${a} – ${b} ${cname(t.b)}`}
  if(f.comp==='NSC'){const X=S.nsc[ME().c];agg=X.pen?`${gh}-${gA} à la fin du temps réglementaire, ${cname(X.w)} s’impose aux tirs au but (${X.pen}).`:`${cname(X.w)} remporte le ${TDCN(ME().c)}.`.replace('le Supercoupe','la Supercoupe')}
  if(f.comp==='SC')agg=S.scup.pen?`${gh}-${gA} à la fin du temps réglementaire, ${cname(S.scup.w)} s’impose aux tirs au but (${S.scup.pen}).`:`${cname(S.scup.w)} remporte la ${EUN.sc}.`;
  if(f.comp==='CUP'&&f.p.pen)agg=`Qualification aux tirs au but pour ${cname(f.p.w)}.`;
  ds.m={neutral:f.neutral,comp:f.comp,k:f.k,st:f.st,leg:f.leg,r:f.r,md:f.md,j:f.j,h:f.h,a:f.a,opp:f.opp,home:f.home,gf,ga,res,label:compLabel(f),short:compShort(f)};
  S.lastGoals=goals;
  S.modal={type:'report',label:compLabel(f),H,A,gh,gaw:gA,res,goals:goals.map(g=>({...g,us:f.h===me?g.us:1-g.us})),att,venue:ee&&ee.ren?ee.ren.n:null,rev,poss:f.h===me?poss:100-poss,motm:LV&&LV.motm?LV.motm:sel.length?pick(sel.slice(0,11)).n:'',inj,agg,friendly:f.comp==='FR'};
}

// ---------- droits TV : contrats de 3 saisons attribués par appel d'offres ----------
const TVCH=['Canal Horizon','Arena Sport','Stadia TV','Prisma Sports','Zénith Sport','Onda Max','Kickstream','Lumen Plus','Tribune+','Nordvision','Altis Sport','Vega Play','Eurostade TV','Pulse Media'];
const TVDIV=[1,.12,.025],TVOFF=[0,8,14],TVW=50;
const tvKey=(c,d)=>lk(c,d);
// niveau du championnat ramené à l'échelle d'une première division
// le niveau propre du championnat ne compte qu'à 35 % de son écart avec la norme du pays : les montées et descentes ne doivent pas faire exploser les prix
const lgStr=(c,d)=>{const ids=S.lg[lk(c,d)],m=lgMean(c,d);return m+TVOFF[d]+.35*(ids.reduce((a,id)=>a+S.clubs[id].s,0)/ids.length-m)};
// valeur de marché : niveau des clubs, et rang UEFA du pays par rapport à son rang historique (sa place dans CO)
const tvFair=(c,d)=>{const z=S.lg[lk(c,d)].length,r=coRank().indexOf(c);return 18e6*z*Math.exp(.215*(lgStr(c,d)-68.4))*Math.exp(.06*(c-r))*TVDIV[d]};
const r5=x=>x>=1e7?Math.round(x/1e6)*1e6:x>=1e6?Math.round(x/1e5)*1e5:Math.round(x/1e4)*1e4;
function tvInit(){S.tv={};CO.forEach((x,c)=>x.d.forEach((y,d)=>{const amt=r5(tvFair(c,d)*R(.9,1.1)),left=RI(1,3),ch=pick(TVCH);
  S.tv[tvKey(c,d)]={c,d,ch,amt,left,from:S.year-(3-left),hist:[{y:S.year-(3-left),ch,amt}],bids:null}}))}
// inertie du marché : le nouveau prix part pour 40 % de l'ancien contrat (revalorisé de 4 %), pour 60 % de la valeur actuelle
function tvTender(c,d){const T=S.tv[tvKey(c,d)],fv=Math.pow(tvFair(c,d),.6)*Math.pow(T.amt*1.04,.4),z=S.lg[lk(c,d)].length,per=fv/z;
  const n=d===0?(per>1e7?RI(3,5):per>3e6?RI(2,4):RI(1,3)):RI(1,3);
  const chs=[T.ch,...shuf(TVCH.filter(x=>x!==T.ch))].slice(0,n);
  const bids=chs.map(ch=>({ch,amt:r5(fv*(n===1?R(.72,.92):R(.86,1.1)))})).sort((a,b)=>b.amt-a.amt);
  const old=T.amt,w=bids[0];T.ch=w.ch;T.amt=w.amt;T.left=3;T.from=S.year;T.bids=bids;T.prev=old;T.hist.push({y:S.year,ch:w.ch,amt:w.amt});T.hist=T.hist.slice(-8);
  if(c===ME().c){const pc=Math.round((w.amt/old-1)*100);
    news(`Droits TV de ${lgName(c,d)} : ${w.ch} remporte l’appel d’offres pour les saisons ${S.year}-${String(S.year+1).slice(2)} à ${S.year+2}-${String(S.year+3).slice(2)}, ${eur(w.amt)} par saison (${pc>=0?'+':''}${pc} %). ${n===1?'Une seule chaîne s’est présentée, la ligue a dû accepter une offre au rabais.':`${n} chaînes en lice : ${bids.slice(1).map(b=>b.ch+' '+eur(b.amt)).join(', ')}.`}`)}}
// appelé au début de chaque nouvelle saison, une fois les montées et descentes faites
function tvSeason(){Object.values(S.tv).forEach(T=>{T.left--;if(T.left<=0)tvTender(T.c,T.d)})}
const myTV=()=>{const C=ME();return S.tv[tvKey(C.c,C.d)]};
// répartition propre à chaque pays, inspirée des règles réelles
// eq : parts égales · rk : classement de la saison (versé en fin de saison) · rk5 : résultats des 5 dernières saisons, pondérés · imp : notoriété / audiences · fac : droits de diffusion par match télévisé · yth : jeunes joueurs
const TVM={
 ENG:{eq:.5,rk:.25,fac:.25,x:'Modèle anglais : 50 % à parts égales, 25 % au mérite selon le classement final (le 1er touche 20 parts, le dernier 1), 25 % en droits de retransmission selon le nombre de matchs diffusés.'},
 FRA:{eq:.5,rk:.25,rk5:.05,imp:.2,x:'Modèle français : 50 % de part fixe, 25 % selon le classement de la saison, 5 % selon le classement des cinq dernières saisons, 20 % selon la notoriété.'},
 ESP:{eq:.5,rk5:.25,imp:.25,x:'Modèle espagnol : 50 % à parts égales, 25 % selon les résultats sportifs des cinq dernières saisons (la plus récente pèse le plus), 25 % selon l’implantation sociale (affluence et audiences).'},
 ITA:{eq:.5,rk:.15,rk5:.15,imp:.2,x:'Modèle italien : 50 % à parts égales, 15 % selon le classement de la saison, 15 % selon les résultats des cinq dernières saisons et l’histoire, 20 % selon l’enracinement (supporters et audiences).'},
 GER:{eq:.5,rk5:.43,yth:.03,imp:.04,x:'Modèle allemand : 50 % à parts égales, 43 % selon un classement sur cinq saisons pondéré, 3 % selon le temps de jeu des jeunes joueurs, 4 % selon l’intérêt du public.'},
 def:{eq:.5,rk:.3,imp:.2,x:'Modèle standard : 50 % à parts égales, 30 % selon le classement de la saison, 20 % selon la notoriété.'}};
const TVN={eq:'Part égale',rk:'Classement de la saison',rk5:'Résultats sur 5 saisons',imp:'Notoriété et audiences',fac:'Matchs télévisés',yth:'Jeunes joueurs'};
const tvModel=c=>TVM[CO[c].k]||TVM.def;
// historique du club pour la part « 5 saisons » : position nationale ramenée à la division actuelle
const natOff=(c,d)=>CO[c].d.slice(0,d).reduce((a,x)=>a+x[1],0);
function tvSeed(){const C=ME(),key=lk(C.c,C.d),st=[...S.lg[key]].sort((a,b)=>S.clubs[b].s-S.clubs[a].s),pos=st.indexOf(S.me)+1,z=st.length;S.tvh=[0,1,2,3].map(()=>({c:C.c,d:C.d,pos,z}))}
function rk5Score(){const C=ME(),z=S.lg[lk(C.c,C.d)].length,off=natOff(C.c,C.d),W=[5,4,3,2,1];let s=0,ws=0;
  (S.tvh||[]).slice(0,5).forEach((h,i)=>{const nat=h.c===C.c?natOff(h.c,h.d)+h.pos:off+z;s+=W[i]*cl(z-(nat-off)+1,0,z);ws+=W[i]});
  return ws?s/ws:(z+1)/2}
const popW=()=>.4+1.2*S.pop/100;
const ythW=()=>cl(S.squad.filter(p=>p.age<=23&&!p.loan).length/6,.3,2);
function tvSplit(){const C=ME(),T=myTV(),z=S.lg[lk(C.c,C.d)].length,M=tvModel(C.c),A=T.amt,out=[];
  if(M.eq)out.push({k:'eq',amt:A*M.eq/z,w:1});
  if(M.rk5)out.push({k:'rk5',amt:A*M.rk5*rk5Score()/(z*(z+1)/2),w:1});
  if(M.imp)out.push({k:'imp',amt:A*M.imp/z*popW(),w:1});
  if(M.fac)out.push({k:'fac',amt:A*M.fac/z*popW(),w:1});
  if(M.yth)out.push({k:'yth',amt:A*M.yth/z*ythW(),w:1});
  return {parts:out,z,M}}
const tvWeek=()=>Math.round(tvSplit().parts.reduce((a,p)=>a+p.amt,0)/TVW);
const tvMerit=(pos,z)=>{const M=tvModel(ME().c);return M.rk?Math.round(myTV().amt*M.rk*(z-pos+1)/(z*(z+1)/2)):0};

function genOffers(n){const ref=sponRef();for(let i=0;i<n;i++){const sl=pick(SLOTS);const capF=sl.k==='naming'?cl(totCap()/30000,.3,2.5):1;const amt=sRnd(ref*sl.f*R(.8,1.25)*capF);S.spon.offers.push({id:S.uid++,name:sponName(sl.k,amt),slot:sl.k,amt,bonus:sRnd(amt*R(.002,.008)),yrs:sponYrs(amt),exp:RI(3,7)})}}
function mkCands(){S.cands={};ROLES.forEach(r=>{S.cands[r.k]=[0,1,2].map(()=>mkStaff(R(38,88)))})}
const mkPlan=k=>({t:[...PRESETS[k].t],int:'normale',p:k});
function resetTables(){S.clubs.forEach(c=>c.t={pj:0,g:0,nu:0,p:0,bp:0,bc:0,pts:0,f:''});Object.keys(S.lg).forEach(k=>shuf(S.lg[k]))}
function startSeason(){
  resetTables();buildCal();initCups();initEurope();
  const C=ME(),pool=S.lg[lk(C.c,Math.min(C.d+1,CO[C.c].d.length-1))].filter(i=>i!==S.me);S.fr=shuf([...pool]).slice(0,3);
  const q=allocOf(S.alloc,S.me);
  if(q){const {c}=uefaCat();news(`Europe : ${tgtLabel(q)}.`+(EUN[q]?'':' Les tours préliminaires commencent en juillet.'));if(c<4)news(`Votre stade est classé catégorie ${c} : les tours préliminaires exigent la catégorie 3, les barrages de la ${EUN.ucl} et les phases de ligue la catégorie 4. Mettez-le aux normes ou choisissez un stade de location (onglet Europe).`)}
  if(S.ffp.lpPen&&q)news(`Rappel UEFA : ${S.ffp.lpPen} points vous seront retirés en phase de ligue.`);
  S.modal={type:'plan'};
}
function newGame(country,div,name){
  S={v:4,uid:1,out:[],tl:{},offers:[],lmkt:[],fy:newFY(),ffp:{hist:[],lpPen:0},ban:false,season:1,year:2026,money:0,pop:40,news:[],ledger:[],hist:[],honours:[],lastOcc:null,modal:null,euVenue:null,euPr:30,
    team:{fr:85,cond:55,tac:45,mor:60,att:40,def:40,cpa:30,motiv:0,promise:0},
    plan:{pre:mkPlan('physique'),aller:mkPlan('equilibre'),retour:mkPlan('equilibre')},wk:{rec:{},dep:{}},
    stad:{lv:[2,1,2,1],pr:[12,12,20,30],stand:[0,0,0,0],lux:2,media:2,loges:0,logePr:1500},
    buv:{lv:1,on:{biere:1,soda:1,eau:1,cafe:1},pr:Object.fromEntries(PRODS.map(p=>[p.k,p.ref]))},
    spon:{active:[],offers:[],yr:1},acad:{lv:1,y:[]},squad:[],market:[]};
  buildWorld(country,div,name);tvInit();tvSeed();venInit();tcInit();ytInit();resInit();
  S.nsc={};CO.forEach((x,c)=>{const t=[...S.lg[lk(c,0)]].filter(i=>i!==S.me).sort((a,b)=>S.clubs[b].s-S.clubs[a].s);S.nsc[c]=nscMake(S.year,t[0],t[RI(1,5)],t[1])});
  {const big=S.clubs.map((x,i)=>i).filter(i=>i!==S.me&&S.clubs[i].d===0&&S.clubs[i].c<6).sort((a,b)=>S.clubs[b].s-S.clubs[a].s),a=big[RI(0,3)],b=pick(big.slice(4,30).filter(i=>S.clubs[i].c!==S.clubs[a].c));S.scup={y:S.year,a,b,sc:null,w:null}}
  const m=lgMean(country,div);S.money=Math.round(2.4e6*[3,1,.6][div]*(1+1.2*cstr(country))/1e4)*1e4;
  S.staff={};ROLES.forEach(r=>S.staff[r.k]=mkStaff(R(44,58)));
  [['G',2],['D',7],['M',7],['A',4]].forEach(([pos,n])=>{for(let i=0;i<n;i++){const age=RI(19,33),ovr=R(m-11,m+4),p=mkP(pos,ovr,age,age<24?ovr+RI(2,12):ovr+RI(0,2));p.w=Math.round(p.w*.85/50)*50;S.squad.push(p)}});
  {const ref=sponRef(),mk=(k,f,y)=>{const amt=sRnd(ref*f);S.spon.active.push({id:S.uid++,name:sponName(k,amt),slot:k,amt,bonus:k==='maillot'?sRnd(amt*.004):0,left:y,d:div})};mk('maillot',.9,2);mk('dos',.28,1);mk('officiel',.08,2);mk('officiel',.07,1);mk('panneau',.04,1)}
  genOffers(5);mkMarket(12);mkLoans(6);mkCands();
  startSeason();
  news(`Bienvenue au ${name}, pensionnaire de ${CO[country].d[div][0]} (${CO[country].n}). Le conseil d'administration vous confie les clés du club.`);intake(ytN());
  S.modal={type:'plan'};
}
function endSeason(){
  const C=ME(),st={};Object.keys(S.lg).forEach(k=>st[k]=table(k));
  const myKey=lk(C.c,C.d),pos=st[myKey].indexOf(S.me)+1,z=st[myKey].length;
  // coefficients
  const annual=CO.map((x,c)=>{const ent=Object.keys(S.ent).map(Number).filter(id=>S.clubs[id].c===c);if(!ent.length)return 0;return Math.floor(ent.reduce((a,id)=>a+(S.uefa[id]||0),0)/ent.length*1000)/1000});
  CO.forEach((x,c)=>{S.co[c].push(annual[c]);S.co[c]=S.co[c].slice(-5)});
  S.clubs.forEach((cb,id)=>{cb.co.push(+(S.uefa[id]||0).toFixed(2));cb.co=cb.co.slice(-5)});
  S.lastAnnual=annual;
  const eps=CO.map((x,i)=>i).sort((a,b)=>annual[b]-annual[a]).slice(0,2);
  const cw=S.cup.map(cu=>cu.win);
  S.nsc={};CO.forEach((x,c)=>{const t=st[lk(c,0)];S.nsc[c]=nscMake(S.year+1,t[0],cw[c],t[1])});
  S.scup=S.eu.ucl.win!=null&&S.eu.uel.win!=null?{y:S.year+1,a:S.eu.ucl.win,b:S.eu.uel.win,sc:null,w:null}:null;
  S.alloc=allocate(st,cw,eps);
  // champions
  const champs=CO.map((x,c)=>({c,id:st[lk(c,0)][0]}));champs.forEach(o=>S.honours.push({y:S.year,k:'L'+o.c,id:o.id}));cw.forEach((id,c)=>{if(id!=null)S.honours.push({y:S.year,k:'C'+c,id})});
  // promotions et relégations
  const moves=[];CO.forEach((x,c)=>{for(let d=0;d<x.d.length-1;d++){const cfg=pcfg(c,d),up=st[lk(c,d)],lo=st[lk(c,d+1)];up.slice(up.length-cfg.dn).forEach(id=>moves.push([id,d+1]));lo.slice(0,cfg.up).forEach(id=>moves.push([id,d]));const B=S.po&&S.po[lk(c,d)];if(B&&B.res){B.res.down.forEach(id=>moves.push([id,d+1]));B.res.up.forEach(id=>moves.push([id,d]))}}});
  const prize=tvMerit(pos,z);S.tvh=[{c:C.c,d:C.d,pos,z},...(S.tvh||[])].slice(0,5);S.money+=prize;S.fy.rev['Prime de classement']=(S.fy.rev['Prime de classement']||0)+prize;S.pop=cl(S.pop+(z/2+.5-pos)*.6+(pos===1?6:0),5,100);
  const fp=ffpSeasonEnd(st,moves),myMove=moves.find(m=>m[0]===S.me);
  const q=allocOf(S.alloc,S.me),myPO=Object.values(S.po||{}).find(B=>B.parts.includes(S.me));
  S.sum={ffp:fp.out,ratio:fp.f.ratio,res:fp.f.res,po:myPO&&myPO.res?(myPO.res.up.includes(S.me)||(S.clubs[S.me].d===myPO.d&&!myPO.res.down.includes(S.me))?'won':'lost'):null,pos,z,prize,pts:C.t.pts,league:CO[C.c].d[C.d][0],move:myMove?(myMove[1]<C.d?'up':'down'):null,cup:cw[C.c]===S.me,eu:q,euRes:['ucl','uel','uecl'].map(k=>({k,in:S.eu[k].ids.includes(S.me),win:S.eu[k].win===S.me,rk:S.eu[k].rank?S.eu[k].rank.indexOf(S.me)+1:0})).filter(x=>x.in)};
  S.pending={moves};
  news(`Fin de saison : ${ord(pos)} de ${S.sum.league}, ${prize?'part des droits TV liée au classement '+eur(prize):'classement enregistré pour la répartition des droits TV'}.`+(myMove?myMove[1]<C.d?' Promotion !':' Relégation.':''));
  ytSeason();resSeason();S.over=true;S.modal={type:'season'};
}
function newSeason(){
  S.season++;S.year++;S.over=false;
  // déplacements de division
  const od=ME().d,ok=lk(ME().c,od),oldShare=S.tv[ok].amt/S.lg[ok].length;
  const byKey={};S.pending.moves.forEach(([id,d])=>{S.clubs[id].d=d});
  Object.keys(S.lg).forEach(k=>S.lg[k]=[]);S.clubs.forEach((cb,id)=>S.lg[lk(cb.c,cb.d)].push(id));
  S.clubs.forEach((cb,id)=>{if(id===S.me)return;const m=lgMean(cb.c,cb.d);if(cb.s0==null)cb.s0=cb.s;cb.s0+=(m-cb.s0)*.03;cb.s=Math.round(cl(cb.s+(cl(cb.s0,m-9,Math.max(m+18,cb.s0>m+18?Math.min(cb.s0,91):0))-cb.s)*.3+R(-2.5,2.5),38,94))});
  if(ME().d!==od){const up=ME().d<od;S.squad.forEach(p=>{if(!p.loan&&!p.youth)p.w=Math.round(p.w*(up?1.25:.8)/50)*50});news(up?'Clauses de montée : les salaires des joueurs sous contrat augmentent de 25 %.':'Clauses de descente : les salaires des joueurs sous contrat baissent de 20 %.')}
  tvSeason();S.para=ME().d>od?Math.round(oldShare*.3/TVW):0;if(S.para)news(`Relégation : la ligue vous verse un parachute de ${eur(S.para*TVW)} sur la saison, soit 30 % de votre ancienne part fixe de droits TV.`);
  trSeasonEnd();venSeason();S.fy=newFY();
  const gone=[];S.squad.forEach(p=>{p.age++;p.inj=0;if(p.age>=31){p.ovr-=p.age>=33?RI(1,4):RI(0,3);p.pot=p.ovr}else if(p.age>=27)p.pot=Math.max(p.ovr,p.pot-RI(0,2))});
  S.squad=S.squad.filter(p=>{if(p.age>=36||(p.age>=34&&Math.random()<.4)){gone.push(p.n);return false}return true});
  fillSquad();
  S.acad.y.forEach(p=>p.age++);const rel=S.acad.y.filter(p=>p.age>=20);S.acad.y=S.acad.y.filter(p=>p.age<20);
  Object.assign(S.team,{fr:95,cond:cl(S.team.cond-15,30,100),tac:cl(S.team.tac-10,20,100),motiv:0,promise:0});
  S.euVenue=null;startSeason();
  if(gone.length)news(`Fin de carrière : ${gone.join(', ')}.`);if(rel.length)news(`Trop âgés pour le centre, ${rel.map(p=>p.n).join(', ')} quittent le club.`);
  mkCands();S.spon.active.forEach(s=>s.left--);S.spon.active.filter(s=>s.left<=0).forEach(s=>news(`Fin du contrat de sponsoring avec ${s.name} (${SLOTS.find(x=>x.k===s.slot).n}). L’emplacement est libre.`));S.spon.active=S.spon.active.filter(s=>s.left>0);S.spon.offers=[];genOffers(8);S.market=S.market.filter(p=>p.fol&&!p.pre&&!p.agreed&&(p.club==null||S.clubs[p.club]));mkMarket(12);delete S.po;ytNewSeason();resNewSeason();intake(ytN());news(`Reprise de l’entraînement pour la saison ${S.year}-${String(S.year+1).slice(2)} en ${CO[ME().c].d[ME().d][0]}.`);
  S.modal={type:'plan'};
}

// ---------- conférences de presse ----------
const A=(t,eff,r)=>({t,eff,r});
function openPress(kind,f){
  const o=cname(f.opp),os=S.clubs[f.opp].s,P=power(),fm=ME().t.f.slice(-3),star=[...xi().sel].sort((a,b)=>b.ovr-a.ovr)[0];let qs=[];
  if(kind==='pre'){
    if(isEU(f))qs.push({t:`Soirée européenne face à ${o} (${CO[S.clubs[f.opp].c].n}). Dans quel état d’esprit êtes-vous ?`,a:[A('« C’est pour vivre ces soirées qu’on fait ce métier. »',{mor:2,pop:1},'Les supporters préparent un tifo.'),A('« Nous voulons faire grimper le coefficient de notre pays. »',{motiv:1,pop:.5},'La fédération apprécie le discours.'),A('« Le championnat reste la priorité. »',{mor:-1},'Les joueurs auraient aimé plus d’enthousiasme.')]});
    else if(f.comp==='CUP')qs.push({t:`${CO[ME().c].cup} : méfiance face à ${o} ?`,a:[A('« La coupe, c’est un match piège. On l’aborde sérieusement. »',{mor:1,motiv:.5},'Discours apprécié.'),A('« Nous ferons tourner l’effectif. »',{mor:.5,motiv:-.5},'Les remplaçants sont ravis.'),A('« On veut aller au bout et soulever le trophée. »',{pop:1.5,promise:1},'Les supporters rêvent d’une finale. Promesse notée.')]});
    else qs.push({t:`Comment abordez-vous ${f.home?'la réception de':'le déplacement à'} ${o} ?`,a:[A('« Nous sommes plus forts, nous allons gagner. »',{mor:2,motiv:1.5,promise:1},'Le vestiaire se sent pousser des ailes. Mais vous venez de faire une promesse.'),A('« Un match après l’autre, avec beaucoup de respect pour eux. »',{mor:1},'Réponse sobre, le groupe reste concentré.'),A('« Toute la pression est sur leurs épaules. »',{motiv:1,pop:.5},'Les supporters adorent ce petit jeu psychologique.')]});
    const pool=[];
    if(os>P.ov+2)pool.push({t:`Sur le papier, ${o} vous est supérieur. Avez-vous une chance ?`,a:[A('« Évidemment. On y va pour gagner. »',{motiv:1.5,promise:1},'Les joueurs relèvent la tête. La presse note la promesse.'),A('« Nous n’avons rien à perdre. »',{mor:2},'Le groupe se libère de la pression.'),A('« Un nul serait déjà un bon résultat. »',{mor:-1,pop:-1},'Les supporters attendaient plus d’ambition.')]});
    if(P.ov>os+2)pool.push({t:`On vous annonce favoris face à ${o}. Méfiance ?`,a:[A('« Aucun match n’est gagné d’avance. »',{mor:1,motiv:.5},'Le vestiaire reste vigilant.'),A('« Nous sommes favoris et nous l’assumons. »',{mor:2,promise:1},'Confiance affichée, promesse enregistrée.'),A('« Je ne fais pas de pronostic. »',{},'Le journaliste n’insiste pas.')]});
    if((fm.match(/D/g)||[]).length>=2)pool.push({t:'Deux défaites lors des trois derniers matchs. Le club est-il en crise ?',a:[A('« Je garde toute ma confiance en mes joueurs. »',{mor:3},'Les joueurs apprécient votre soutien public.'),A('« Certains doivent se remettre en question. »',{mor:-2,motiv:2},'Le message est passé.'),A('« Il n’y a pas de crise. »',{pop:-1,mor:1},'Les supporters trouvent la réponse un peu déconnectée.')]});
    if((fm.match(/V/g)||[]).length>=2)pool.push({t:'Votre équipe est en forme. Jusqu’où pouvez-vous aller ?',a:[A(ME().d?'« La montée est l’objectif. »':'« Le titre n’est pas un rêve. »',{pop:2,mor:1,motiv:.5},'Les supporters s’enflamment.'),A('« Restons humbles. »',{mor:1},'Discours apprécié dans le vestiaire.'),A('« Je ne regarde pas le classement. »',{},'Réponse classique.')]});
    if(star)pool.push({t:`${star.n} semble indispensable. Peut-il faire la différence ?`,a:[A('« C’est un joueur essentiel pour nous. »',{mor:1},'Il est touché par vos mots.'),A('« Le collectif passe avant tout. »',{mor:2},'Le vestiaire apprécie ce discours d’équipe.'),A('« Il doit encore beaucoup progresser. »',{motiv:1,mor:-1},'Piqué au vif, il veut vous donner tort.')]});
    const nInj=S.squad.filter(p=>p.inj).length;
    if(nInj>=2)pool.push({t:`${nInj} joueurs à l’infirmerie. Vos entraînements sont-ils trop durs ?`,a:[A('« Les blessures font partie du football. »',{},'La question est éludée.'),A('« Nous allons adapter la charge de travail. »',{pop:.5},'Les supporters sont rassurés.'),A('« Mon staff médical fait un excellent travail. »',{mor:1},'Le staff apprécie votre soutien.')]});
    if(isEU(f)&&uefaCat().c<4&&f.home)pool.push({t:'Votre stade n’est pas homologué par l’UEFA. Les supporters vont devoir se déplacer…',a:[A('« Nous allons investir pour mettre le stade aux normes. »',{pop:2},'Les supporters attendent des actes.'),A('« C’est le règlement, nous nous adaptons. »',{},'Réponse administrative.'),A('« Ces normes sont absurdes pour un club comme le nôtre. »',{pop:1,fine:10000},'L’UEFA vous inflige une amende de 10 000 €.')]});
    const y=[...S.acad.y].sort((a,b)=>b.pot-a.pot)[0];
    if(y&&y.pot>=72)pool.push({t:`On parle beaucoup de ${y.n} au centre de formation. Va-t-il rejoindre les pros ?`,a:[A('« Il a un avenir immense ici. »',{pop:1.5},'Les supporters suivent déjà le jeune homme.'),A('« Il faut le laisser grandir tranquillement. »',{mor:.5},'Discours protecteur.'),A('« Il n’est pas encore prêt. »',{},'Sujet clos.')]});
    pool.push({t:`Un mot sur le ${f.home?'public qui sera présent':'déplacement de vos supporters'} ?`,a:[A('« Nous comptons sur eux, ils sont notre douzième homme. »',{pop:1},'Les tribunes apprécient.'),A('« À nous de leur donner envie de chanter. »',{mor:.5,pop:.5},'Message bien reçu.'),A('« Je me concentre sur le terrain. »',{},'Rien à signaler.')]});
    qs.push(pick(pool));
  }else{
    const sc=`${f.gf}–${f.ga}`;
    if(f.res==='V')qs.push({t:`Victoire ${sc} face à ${o}. Votre réaction ?`,a:[A('« Je suis fier de mes joueurs. »',{mor:3},'Le vestiaire savoure.'),A('« On peut encore faire beaucoup mieux. »',{motiv:1,mor:-1},'Les joueurs comprennent que rien n’est acquis.'),A('« Cette victoire est pour nos supporters. »',{pop:1.5},'Les supporters reprennent votre phrase.')]});
    else if(f.res==='N')qs.push({t:`Match nul ${sc} contre ${o}. Satisfait ?`,a:[A('« C’est un résultat mérité. »',{mor:1},'Le groupe garde confiance.'),A('« Nous aurions dû gagner. »',{motiv:1,mor:-1},'L’exigence est affichée.'),A('« L’arbitrage nous a privés de la victoire. »',{pop:1,mor:1,fine:5000},'La commission de discipline vous inflige 5 000 € d’amende.')]});
    else qs.push({t:`Défaite ${sc} face à ${o}. Que s’est-il passé ?`,a:[A('« J’en assume l’entière responsabilité. »',{mor:2,pop:-.5},'Vos joueurs apprécient que vous preniez les coups.'),A('« Mes joueurs n’ont pas été au niveau. »',{mor:-4,motiv:2},'Le vestiaire accuse le coup.'),A('« L’arbitre a fait basculer le match. »',{pop:1,mor:1,fine:8000},'La commission de discipline vous inflige 8 000 € d’amende.')]});
    const pool=[],our=(S.lastGoals||[]).filter(g=>g.us);
    if(our.length)pool.push({t:`${our[0].n} a marqué. Un mot sur lui ?`,a:[A('« Un grand joueur, et il le prouve. »',{mor:1},'Le buteur rayonne.'),A('« Il a fait son travail. »',{},'Réponse neutre.'),A('« Il peut faire beaucoup mieux. »',{motiv:.5,mor:-1},'Il n’a pas vraiment apprécié.')]});
    if(f.comp==='L')pool.push({t:`Vous êtes ${ord(myRank())} au classement. Quel est votre objectif ?`,a:[A(ME().d?'« La montée. »':'« Le titre. »',{pop:2,motiv:.5},'Les supporters rêvent déjà.'),A('« Finir dans la première moitié. »',{mor:.5},'Objectif raisonnable.'),A('« Progresser match après match. »',{},'Rien de neuf.')]});
    if(isEU(f))pool.push({t:'Que représente ce parcours européen pour le club ?',a:[A('« C’est historique, toute la ville vibre. »',{pop:2},'Les supporters sont aux anges.'),A('« Chaque point compte pour le coefficient de notre pays. »',{mor:.5},'Discours apprécié.'),A('« Nous voulons aller beaucoup plus loin. »',{motiv:1,promise:1},'Promesse notée par les médias.')]});
    if(S.squad.some(p=>p.inj))pool.push({t:'Des nouvelles de l’infirmerie ?',a:[A('« Le staff médical fait le maximum. »',{mor:.5},'Le staff apprécie.'),A('« Nous serons prudents avec les retours. »',{},'Réponse mesurée.'),A('« Nous avons un effectif pour compenser. »',{mor:1},'Les remplaçants se sentent concernés.')]});
    if(pool.length)qs.push(pick(pool));
  }
  S.modal={type:'press',kind,o,label:f.label||compLabel(f),qs,i:0,ans:null,media:pick(MEDIA),jour:pick(FN)+' '+pick(LN)};
}
function applyEff(eff){const T=S.team;if(eff.mor)T.mor=cl(T.mor+eff.mor,0,100);if(eff.motiv)T.motiv=cl(T.motiv+eff.motiv,-3,4);if(eff.pop)S.pop=cl(S.pop+eff.pop,5,100);if(eff.promise)T.promise=1;if(eff.fine)addW('dep','Amendes',eff.fine)}

// ---------- mercato : fenêtres, achats, ventes, prêts, contrats, fair-play financier ----------
const winOpen=()=>WINDOW(S.cal[S.day].date);
function winLabel(){const m=+S.cal[S.day].date.slice(5,7);if(winOpen())return m===1?'Fenêtre d’hiver ouverte jusqu’au 31 janvier':'Fenêtre d’été ouverte jusqu’au 31 août';return m>=9?'Fenêtre fermée, réouverture le 1er janvier':'Fenêtre fermée, réouverture le 1er juillet'}
const allIds=()=>S.clubs.map((x,i)=>i).filter(i=>i!==S.me);
function clubPick(lo,hi){const c=allIds().filter(i=>S.clubs[i].s>=lo&&S.clubs[i].s<=hi);return pick(c.length?c:allIds())}
const clubTag=id=>id==null?'Libre':`${cname(id)} · ${CO[S.clubs[id].c].k} D${S.clubs[id].d+1}`;
function scoutEst(p){const err=Math.round((100-S.staff.scout.r)/8*(1-.1*(tcL('video')-1)));p.lo=Math.max(p.ovr,p.pot-RI(0,err));p.hi=p.lo+err}
const NOTREV=['Ventes de joueurs','Emprunt bancaire','Ventes d’actifs'], CAPEX=['Achats de joueurs','Travaux et équipements','Remboursement d’emprunt'];
// encaissement / décaissement immédiat, reporté dans les comptes de la semaine
function cashIn(cat,v){S.money+=v;addW('rec',cat,v);S.wk.imm=(S.wk.imm||0)+v}
function cashOut(cat,v){S.money-=v;addW('dep',cat,v);S.wk.imm=(S.wk.imm||0)-v}

const isWinter=()=>{if(!S.cal||!S.cal[S.day])return false;const m=+S.cal[S.day].date.slice(5,7);return m>=1&&m<=6};
// fin de la fenêtre dans 3 jours ou moins : « jour de clôture »
const deadline=()=>{const d=S.cal[S.day].date,m=+d.slice(5,7),j=+d.slice(8);return winOpen()&&((m===1&&j>=29)||(m===8&&j>=29))};
function mkMarket(n){const C=ME(),m=Math.max(lgMean(C.c,C.d),S.squad.length>=11?S.squad.map(p=>p.ovr).sort((a,b)=>b-a).slice(0,11).reduce((a,b)=>a+b,0)/11-3:0),sc=S.staff.scout.r,win=isWinter();for(let i=0;i<n;i++){
  const age=RI(17,33),ovr=cl(Math.round(R(m-12,m+4)+(sc-50)*.25+(S.pop-40)*.05+gauss()*4),42,92);
  const pot=age<21?ovr+RI(3,22):age<24?ovr+RI(0,12):age<28?ovr+RI(0,4):ovr;
  const p=mkP(pick(['G','D','D','D','M','M','M','A','A']),ovr-(win?2:0),age,pot),pre=win&&age>=22&&Math.random()<.25,free=!pre&&age>=23&&Math.random()<(win?.06:.12);
  if(free){p.club=null;p.ct=0;p.ask=0}else{p.club=clubPick(ovr-6,ovr+8);if(pre){p.pre=1;p.ct=1;p.ask=0}else p.ask=rnd(pval(p)*R(1.05,1.35)*(S.clubs[p.club].d===0?1.1:1)*(win?R(1.1,1.25):1))}
  p.tries=0;scoutEst(p);S.market.push(p)}}
function mkLoans(n){const C=ME(),m=lgMean(C.c,C.d);for(let i=0;i<n;i++){
  const young=Math.random()<.7,age=young?RI(18,22):RI(27,32),ovr=cl(Math.round(R(m-7,m+3)+gauss()*3),40,90),pot=young?ovr+RI(6,22):ovr;
  const p=mkP(pick(['G','D','D','M','M','M','A','A']),ovr,age,pot);p.ct=RI(2,4);p.club=clubPick(m+4,m+24);
  p.lfee=rnd(pval(p)*R(.02,.08));p.share=Math.round(R(.5,1)*20)/20;p.opt=Math.random()<.6?rnd(pval(p)*R(1.05,1.3)):null;scoutEst(p);S.lmkt.push(p)}}

function signP(p,fee){delete p.lo;delete p.hi;delete p.ask;delete p.tries;delete p.agreed;p.from=p.club;delete p.club;
  p.ct=p.ct||3;p.ct0=p.ct;p.fee=fee;p.bk=fee;p.w=p.w||wageFor(p);S.squad.push(p)}
function bid(pid,amt){const p=S.market.find(x=>x.id===pid);if(!p)return;
  if(S.squad.length>=65){toast('Effectif complet : 65 joueurs maximum.');return}
  if(p.club==null){ctOpen(p,'free',0);return}
  if(p.pre){ctOpen(p,'pre',0);return}
  if(!winOpen()){toast('Fenêtre des transferts fermée.');return}
  if(S.ban){toast('Recrutement interdit par la commission de contrôle.');return}
  if(p.agreed){ctOpen(p,'buy',p.agreed);return}
  tnegOpen(p,Math.round(amt)||p.ask);return;
  const r=amt/p.ask;p.tries++;
  if(r>=1||(r>=.85&&Math.random()<(r-.85)/.15)){p.agreed=amt;news(`${cname(p.club)} accepte ${eur(amt)} pour ${p.n}. Place à la négociation du contrat avec le joueur.`);ctOpen(p,'buy',amt)}
  else if(p.tries>=3){S.market=S.market.filter(x=>x!==p);news(`${cname(p.club)} rompt les négociations pour ${p.n}.`);toast('Négociations rompues.')}
  else{if(r<.7)p.ask=rnd(p.ask*1.05);toast(`${cname(p.club)} refuse ${eur(amt)} et réclame ${eur(p.ask)}. Encore ${3-p.tries} tentative${3-p.tries>1?'s':''}.`)}}
function borrow(pid){const p=S.lmkt.find(x=>x.id===pid);if(!p)return;
  if(!winOpen()){toast('Fenêtre des transferts fermée.');return}if(S.ban){toast('Recrutement interdit par la commission de contrôle.');return}
  if(S.squad.length>=65){toast('Effectif complet : 65 joueurs maximum.');return}if(S.money<p.lfee){toast('Trésorerie insuffisante.');return}
  if(p.lfee)cashOut('Frais de prêt',p.lfee);S.lmkt=S.lmkt.filter(x=>x!==p);p.loan={club:p.club,share:p.share,opt:p.opt,fee0:p.lfee};delete p.lo;delete p.hi;delete p.club;delete p.lfee;delete p.share;delete p.opt;S.squad.push(p);
  news(`${p.n} arrive en prêt de ${cname(p.loan.club)} jusqu’à la fin de la saison (vous payez ${Math.round(p.loan.share*100)} % de son salaire).`);S.modal=signWelcome(p,'loan',p.loan.fee0||0,p.loan.club)}
function lever(pid){const p=S.squad.find(x=>x.id===pid);if(!p||!p.loan||!p.loan.opt)return;if(!winOpen()){toast('Fenêtre des transferts fermée.');return}if(S.ban){toast('Recrutement interdit par la commission de contrôle.');return}
  if(S.money<p.loan.opt){toast('Trésorerie insuffisante.');return}ctOpen(p,'opt',p.loan.opt)}
function extend(pid){const p=S.squad.find(x=>x.id===pid);if(!p||p.loan||p.ct>2)return;if(p.gone){toast(`${p.n} a déjà signé un pré-contrat avec ${cname(p.gone)}.`);return}
  const C=ME();if(p.refusedY===S.year){toast(`${p.n} ne veut plus discuter avant la saison prochaine.`);return}
  if(p.ovr>lgMean(C.c,C.d)+9&&Math.random()<.3){p.refusedY=S.year;news(`${p.n} refuse d’ouvrir des discussions : il estime pouvoir jouer plus haut.`);return}
  ctOpen(p,'ext',0)}

// ---------- négociation du contrat avec le joueur ----------
// attractivité du club : division, popularité, Europe, force du championnat
const clubAttr=()=>{const C=ME();return cl(tcAttr()+S.pop/100*.35+[.4,.2,0][C.d]+(allocOf(S.alloc,S.me)?.15:0)+cstr(C.c)*.1,0,1)};
const expG=p=>({A:12,M:5,D:1.5,G:0})[p.pos]*cl(.6+(p.ovr-(lgMean(ME().c,ME().d)))/20,.3,1.6);
const expA=p=>p.ovr>=lgMean(ME().c,ME().d)-2?30:18;
function ctDemand(p,mode){const C=ME(),att=clubAttr(),lvl=Math.max(0,p.ovr-(lgMean(C.c,C.d)+3))*.03;
  const base=mode==='ext'?Math.max(Math.min(p.w||0,wageFor(p)*1.3),wageFor(p)*1.05):wageFor(p),rival=mode!=='ext'&&(p.riv!=null||((pval(p)>3e6||(p.age<=21&&p.pot>=75))&&Math.random()<.35));
  const w=Math.round(base*(1.15-.3*att)*(1+lvl)*(rival?1.15:1)*(mode==='free'||mode==='pre'?1.1:1)*R(.95,1.08)/50)*50;
  const y=p.age>=32?2:p.age>=29?3:p.age<=21?4:3,b=Math.round(w*(mode==='free'||mode==='pre'?20:mode==='ext'?8:6)/1000)*1000;
  return {w,y,b,rival,att}}
function ctOpen(p,mode,fee){const d=ctDemand(p,mode);S.modal={type:'contract',pid:p.id,mode,fee,d,o:{w:d.w,y:d.y,b:d.b,gb:0,ab:0,rc:0,rp:0},tries:0,msg:''}}
const ctPlayer=M=>(M.mode==='buy'||M.mode==='free'||M.mode==='pre'?S.market:S.squad).find(x=>x.id===M.pid);
// note du joueur sur l'offre : 1 = exactement ce qu'il demande
function ctScore(p,M){const d=M.d,o=M.o;let s=o.w/d.w;
  s+=(o.b-d.b)/(d.w*40);s+=(o.gb*expG(p)+o.ab*expA(p))/(d.w*48)*.8;
  if(o.rc>0){const r=o.rc/pval(p);s+=r<=1.2?.08:r<=2?.04:.01}
  s-=.04*Math.abs(o.y-d.y);s+=[0,.06,.02,-.04][o.rp||0]*(o.rp===1&&p.ovr<teamAvg()-3?.5:1);return s}
function ctCost(p,M){const o=M.o;return {now:(M.fee||0)+o.b,year:o.w*48+o.gb*expG(p)+o.ab*expA(p),total:(M.fee||0)+o.b+o.y*(o.w*48+o.gb*expG(p)+o.ab*expA(p))}}
function ctPropose(){const M=S.modal,p=ctPlayer(M);if(!p){S.modal=null;return}const o=M.o,c=ctCost(p,M);
  if(S.money<c.now){toast('Trésorerie insuffisante pour l’indemnité et la prime.');return}
  const s=ctScore(p,M);M.tries++;
  if(s>=1||(s>=.92&&Math.random()<(s-.92)/.08)){ctSign(p,M);return}
  if(M.tries>=3){ctAbandon(true);return}
  const d=M.d,why=[];if(o.w<d.w*.95)why.push('le salaire est trop bas');if(o.y!==d.y)why.push(`il souhaite un contrat de ${d.y} an${d.y>1?'s':''}`);if(o.b<d.b*.8)why.push('la prime à la signature ne le convainc pas');
  M.msg=`Son agent refuse${why.length?' : '+why.join(', '):', il en attend un peu plus'}. ${s>=.9?'Vous êtes tout près d’un accord.':s>=.8?'L’écart reste raisonnable.':'Vous êtes encore loin.'} Encore ${3-M.tries} proposition${3-M.tries>1?'s':''}.`}
function ctSign(p,M){const o=M.o,fee=M.fee||0,from0=p.loan?p.loan.club:p.club;
  if(M.mode==='buy'){S.market=S.market.filter(x=>x!==p);const from=p.club;cashOut('Achats de joueurs',fee);p.ct=o.y;p.w=o.w;signP(p,fee);dealApply(p);const cb=S.clubs[from];if(cb&&p.ovr>=cb.s)cb.s=Math.max(38,cb.s-1)}
  if(M.mode==='free'){S.market=S.market.filter(x=>x!==p);p.ct=o.y;p.w=o.w;signP(p,0)}
  if(M.mode==='pre'){S.market=S.market.filter(x=>x!==p);p.ct=o.y;p.w=o.w;delete p.pre;delete p.lo;delete p.hi;delete p.ask;delete p.tries;p.from=p.club;delete p.club;S.pre=S.pre||[];S.pre.push(p)}
  if(M.mode==='opt'){const from=p.loan.club;delete p.loan;cashOut('Achats de joueurs',fee);S.squad=S.squad.filter(x=>x!==p);p.club=from;p.ct=o.y;p.w=o.w;signP(p,fee)}
  if(M.mode==='ext'){p.ct=o.y;p.w=o.w;if(p.bk>0){p.fee=p.bk;p.ct0=o.y}}
  if(o.b)cashOut('Primes à la signature',o.b);{const ag=M.mode==='buy'||M.mode==='opt'?Math.round(fee*.1):M.mode==='ext'?o.w*4:o.w*12;if(ag>0){cashOut('Commissions d’agents',ag)}}p.gb=o.gb;p.ab=o.ab;p.rc=o.rc;p.rp=o.rp||0;mxP(p);if(M.mode!=='ext'){p.hap=75;p.pl=.6;if(p.ovr>=teamAvg()+4){S.team.mor=cl(S.team.mor+3,0,100)}}
  const extra=[o.gb?`${eur(o.gb)} par but`:'',o.ab?`${eur(o.ab)} par match joué`:'',o.rc?`clause libératoire ${eur(o.rc)}`:''].filter(Boolean).join(', ');
  news(`${p.n} ${M.mode==='ext'?'prolonge':M.mode==='pre'?'signe un pré-contrat (arrivée libre le 1er juillet, en provenance de '+cname(p.from)+')':'signe'} jusqu’en ${S.year+o.y+(M.mode==='pre'?1:0)} : ${eur(o.w)} par semaine${o.b?', prime '+eur(o.b):''}${M.fee?', indemnité '+eur(M.fee):''}${extra?', '+extra:''}.`);
  S.modal=M.mode==='ext'?null:signWelcome(p,M.mode,fee,from0);toast('Contrat signé !')}
function ctAbandon(broke){const M=S.modal,p=ctPlayer(M);S.modal=null;if(!p)return;
  if(M.mode==='buy'){S.market=S.market.filter(x=>x!==p);news(`${broke?'Aucun accord avec '+p.n:'Vous renoncez à '+p.n} : le transfert depuis ${cname(p.club)} est annulé.`)}
  else if(M.mode==='free'||M.mode==='pre'){if(broke){S.market=S.market.filter(x=>x!==p);news(`${p.n} signe ailleurs, faute d’accord.`)}}
  else if(M.mode==='ext'){if(broke){p.refusedY=S.year;news(`${p.n} refuse de prolonger. Il pourra partir libre à la fin de son contrat.`)}}
  else if(broke)news(`${p.n} refuse vos conditions : l’option d’achat n’est pas levée.`)}

// ventes : liste des transferts avec prix demandé, offres des clubs pendant les fenêtres
function sellOffer(p,amt,spont){const buyer=clubPick(p.ovr-4,p.ovr+14);S.offers.push({id:S.uid++,pid:p.id,club:buyer,amt:rnd(amt),exp:RI(4,7),neg:0,spont});
  if(spont)news(`${cname(buyer)} fait une offre spontanée de ${eur(rnd(amt))} pour ${p.n}.`);else news(`Offre de ${cname(buyer)} : ${eur(rnd(amt))} pour ${p.n}.`)}
function trDaily(){mxDaily();
  const dt=S.cal[S.day].date,mo=+dt.slice(5,7),j=+dt.slice(8);
  if(mo===1&&j===1){S.market=S.market.filter(p=>p.agreed||p.fol);mkMarket(12);S.lmkt=[];mkLoans(6);news('Ouverture du mercato d’hiver jusqu’au 31 janvier. Les clubs vendent plus cher en cours de saison, et les joueurs en fin de contrat peuvent désormais signer un pré-contrat.');S.modal=S.modal||{type:'winter'}}
  if((mo===1||mo===8)&&j===29&&winOpen())news('Derniers jours du mercato : les clubs s’agitent, les offres se multiplient.');
  if(mo===2&&j===1)news('Clôture du mercato d’hiver. Prochaine fenêtre le 1er juillet ; les pré-contrats restent possibles.');
  if(mo>=1&&mo<=5&&S.cal[S.day].wd===0)S.squad.forEach(p=>{if(p.ct!==1||p.loan||p.gone||p.youth)return;const v=pval(p),pr=.02+(v>2e6?.03:0)+(p.ovr>lgMean(ME().c,ME().d)+4?.03:0);if(Math.random()<pr){p.gone=clubPick(p.ovr,p.ovr+12);delete S.tl[p.id];news(`${p.n} signe un pré-contrat avec ${cname(p.gone)} : il partira libre en juin, sans indemnité.`)}});
  S.out.forEach(o=>grow(o.p,.004*(o.gp?o.mp/o.gp:o.pt)*cl(1+(S.clubs[o.club].s-o.p.ovr+5)/40,.6,1.3)));
  S.offers.forEach(o=>o.exp--);S.offers=S.offers.filter(o=>o.exp>0&&S.squad.some(p=>p.id===o.pid));
  if(!winOpen()){if(S.offers.length){S.offers=[];news('Fin de la fenêtre des transferts : les offres en cours sont caduques.')}return}
  S.squad.filter(p=>p.rc>0&&!p.loan).forEach(p=>{const r=p.rc/pval(p);
    if(p.rcW){if(S.day<p.rcW.d)return;const buyer=p.rcW.club;delete p.rcW;if(r>2||S.squad.length<=14){news(`${cname(buyer)} renonce à lever la clause libératoire de ${p.n}, désormais trop élevée.`);return}
      cashIn('Ventes de joueurs',p.rc);S.fy.profit+=p.rc-(p.bk||0);S.fy.sale+=p.rc;ytLeft(p,p.rc,buyer);mxSold(p,p.rc,buyer,null);S.squad=S.squad.filter(x=>x!==p);delete S.tl[p.id];S.offers=S.offers.filter(o=>o.pid!==p.id);news(`${cname(buyer)} lève la clause libératoire de ${p.n} (${eur(p.rc)}) : le joueur part sans que vous puissiez vous y opposer.`);return}
    const pr=r<=1?.03:r<=1.3?.008:r<=2?.002:0;if(S.squad.length>14&&Math.random()<pr){p.rcW={d:S.day+5,club:clubPick(p.ovr,p.ovr+15)};news(`${cname(p.rcW.club)} se renseigne sur la clause libératoire de ${p.n} (${eur(p.rc)}) et peut la payer d’ici 5 jours. Revalorisez-la (Mercato, Plan de recrutement) pour le protéger.`);toast(`Menace sur ${p.n} : sa clause libératoire intéresse ${cname(p.rcW.club)}`)}});
  if(S.offers.length>=6)return;
  for(const pid in S.tl){const p=S.squad.find(x=>x.id===+pid);if(!p){delete S.tl[pid];continue}const v=pval(p),ratio=S.tl[pid]/v;
    if(Math.random()<.1*cl(1.6-ratio,.03,1))sellOffer(p,Math.min(S.tl[pid],v*R(.8,1.12)))}
  S.squad.forEach(p=>{if(p.loan||S.tl[p.id])return;const v=pval(p),hot=(v>4e6?2:1)*(p.age<=21&&p.pot>=75?2.5:1)*(deadline()?3:1)*(p.ct===1&&mo===1?2:1);if(p.gone)return;if(Math.random()<.0015*hot)sellOffer(p,v*R(.9,1.25)*(deadline()?R(1,1.15):1)*(p.ct===1&&mo===1?.6:1),1)})}
function acceptOffer(oid){const o=S.offers.find(x=>x.id===oid);if(!o)return;const p=S.squad.find(x=>x.id===o.pid);if(!p)return;
  if(S.squad.length<=14){toast('Effectif trop réduit : 14 joueurs minimum.');return}
  const profit=o.amt-(p.bk||0);cashIn('Ventes de joueurs',o.amt);S.fy.profit+=profit;S.fy.sale+=o.amt;
  ytLeft(p,o.amt,o.club);mxSold(p,o.amt,o.club,o);S.squad=S.squad.filter(x=>x!==p);delete S.tl[p.id];S.offers=S.offers.filter(x=>x.pid!==p.id);const cb=S.clubs[o.club];if(p.ovr>cb.s)cb.s=Math.min(94,cb.s+1);
  news(`${p.n} est transféré à ${cname(o.club)} pour ${eur(o.amt)} (${profit>=0?'plus-value':'moins-value'} comptable ${eur(Math.abs(profit))}).`)}
function negOffer(oid){const o=S.offers.find(x=>x.id===oid);if(!o||o.neg)return;const p=S.squad.find(x=>x.id===o.pid);
  if(Math.random()<(o.amt<pval(p)?.6:.4)){o.amt=rnd(o.amt*R(1.06,1.15));o.neg=1;o.exp=Math.max(o.exp,3);toast(`${cname(o.club)} améliore son offre : ${eur(o.amt)}.`)}
  else{S.offers=S.offers.filter(x=>x!==o);toast(`${cname(o.club)} se retire des négociations.`);news(`${cname(o.club)} retire son offre pour ${p?p.n:'le joueur'}.`)}}
// prêts sortants : trois propositions de clubs, temps de jeu estimé selon le niveau du club
function trWeek(){S.squad.concat(S.out.map(o=>o.p)).forEach(p=>{if(p.fee>0&&p.bk>0){const am=Math.min(p.bk,p.fee/(p.ct0*48));p.bk-=am;S.fy.amort+=am}});
  {const k=RI(1,3);S.market=S.market.filter((p,i)=>p.agreed||p.fol||i>=k)}mkMarket(12-S.market.length);if(S.lmkt.length&&Math.random()<.5)S.lmkt.splice(0,1);mkLoans(6-S.lmkt.length);
  mxWeek();
  if(S.ban&&S.money>0){S.ban=false;news('La commission de contrôle lève l’interdiction de recruter : la trésorerie est redevenue positive.')}
  const dt=S.cal[S.day].date;if(dt.slice(5,7)==='01'&&+dt.slice(8)<=7){const end=S.squad.filter(p=>p.ct===1&&!p.loan);if(end.length)news(`Dernière année de contrat pour ${end.map(p=>p.n).join(', ')}. Sans prolongation, ils partiront libres en juin.`)}}
// fin de saison : prêts terminés, contrats échus
function trSeasonEnd(){loanSeasonEnd();mxSeason();
  const ret=S.squad.filter(p=>p.loan);if(ret.length)news(`Fin de prêt : ${ret.map(p=>p.n+' retourne à '+cname(p.loan.club)).join(', ')}.`);S.squad=S.squad.filter(p=>!p.loan);
  S.squad.forEach(p=>p.ct--);const gone=S.squad.filter(p=>p.ct<=0);if(gone.length)news(`Fin de contrat : ${gone.map(p=>p.n).join(', ')} quittent le club libres.`);S.squad=S.squad.filter(p=>p.ct>0);
  if(S.pre&&S.pre.length){S.pre.forEach(p=>{p.fee=0;p.bk=0;p.ct0=p.ct;S.squad.push(p)});news(`Arrivées libres (pré-contrats) : ${S.pre.map(p=>p.n).join(', ')}.`);S.pre=[]}
  S.tl={};S.offers=[];S.lmkt=[];mkLoans(6)}

// fair-play financier (règlement UEFA 2025) : ratio du coût de l'effectif ≤ 70 % et résultat sur 3 saisons ≥ −5 M€
function ffpNow(){const F=S.fy,sum=o=>Object.values(o).reduce((a,b)=>a+b,0);
  const rv=sum(F.rev)-NOTREV.reduce((a,k)=>a+(F.rev[k]||0),0),st=S.staff,coachShare=(st.coach.sal+st.adj.sal)/Object.values(st).reduce((a,s)=>a+s.sal,0);
  const wages=F.dep['Salaires joueurs']||0,coach=(F.dep['Salaires staff']||0)*coachShare,sc=wages+coach+F.amort+(F.dep['Frais de prêt']||0)+(F.dep['Primes à la signature']||0)+(F.dep['Primes de match']||0);
  const inc=rv+Math.max(0,F.profit),ratio=inc>0?sc/inc:sc>0?9:0;
  const opx=sum(F.dep)-CAPEX.reduce((a,k)=>a+(F.dep[k]||0),0),res=rv+F.profit-opx-F.amort;
  const hist=(S.ffp.hist||[]).slice(-2),r3=hist.reduce((a,x)=>a+x.res,0)+res;
  return {rv,wages,coach,amort:F.amort,sc,inc,ratio,res,r3,profit:F.profit}}
const newFY=()=>({rev:{},dep:{},amort:0,profit:0,sale:0});
// contrôle en fin de saison. Renvoie la liste des décisions.
function ffpSeasonEnd(st,moves){const f=ffpNow(),out=[],C=ME();S.ffp.hist.push({y:S.year,ratio:f.ratio,res:f.res,rv:f.rv});S.ffp.hist=S.ffp.hist.slice(-5);S.ffp.lpPen=0;
  const eu=allocOf(S.alloc,S.me),pc=x=>Math.round(x*100)+' %';
  if(eu){
    if(f.ratio>.7){const fine=Math.round((f.sc-.7*f.inc)*(f.ratio>.8?.25:.15)/1e4)*1e4;S.money-=fine;S.ffp.rc=(S.ffp.rc||0)+1;out.push(`UEFA · coût de l’effectif à ${pc(f.ratio)} des revenus (limite 70 %) : amende de ${eur(fine)}.`);
      if(S.ffp.rc>=2||f.ratio>.9){S.ffp.lpPen=f.ratio>.9?3:2;out.push(`UEFA · ${S.ffp.rc>=2?'récidive':'dépassement massif'} : ${S.ffp.lpPen} points retirés en phase de ligue la saison prochaine.`)}}
    else{S.ffp.rc=0;out.push(`UEFA · coût de l’effectif à ${pc(f.ratio)} des revenus : conforme.`)}
    if(f.r3<-5e6){S.ffp.er=(S.ffp.er||0)+1;if(S.ffp.er>=2){for(const k in S.alloc.ent)S.alloc.ent[k]=S.alloc.ent[k].filter(id=>id!==S.me);S.ffp.er=0;out.push(`UEFA · pertes de ${eur(-f.r3)} sur trois saisons malgré l’accord de règlement : exclusion des coupes d’Europe la saison prochaine.`)}
      else{const fine=Math.round(Math.min(2e6,-f.r3*.05)/1e4)*1e4;S.money-=fine;out.push(`UEFA · pertes de ${eur(-f.r3)} sur trois saisons (tolérance 5 M€) : accord de règlement, amende de ${eur(fine)}. Une nouvelle infraction entraînera l’exclusion.`)}}
    else S.ffp.er=0}
  // commission nationale de contrôle des comptes
  const severe=S.money<-Math.max(1e6,.2*f.rv);
  if(S.money<0){S.ban=true;out.push(`Commission de contrôle · trésorerie négative (${eur(S.money)}) : interdiction de recruter tant qu’elle ne redevient pas positive.`)}else S.ban=false;
  if(severe){const mm=moves.find(m=>m[0]===S.me),key=d=>lk(C.c,d);
    if(mm&&mm[1]<C.d){moves.splice(moves.indexOf(mm),1);const rel=moves.filter(m=>m[1]===C.d&&S.clubs[m[0]].d===C.d-1).sort((a,b)=>st[key(C.d-1)].indexOf(a[0])-st[key(C.d-1)].indexOf(b[0]))[0];if(rel)moves.splice(moves.indexOf(rel),1);out.push('Commission de contrôle · déficit trop lourd : la montée est refusée. Le meilleur relégué est repêché.')}
    else if(!mm&&C.d<CO[C.c].d.length-1){moves.push([S.me,C.d+1]);const rel=moves.filter(m=>m[1]===C.d+1&&S.clubs[m[0]].d===C.d&&m[0]!==S.me).sort((a,b)=>st[key(C.d)].indexOf(a[0])-st[key(C.d)].indexOf(b[0]))[0];if(rel)moves.splice(moves.indexOf(rel),1);out.push('Commission de contrôle · déficit trop lourd : rétrogradation administrative. Le meilleur relégué est repêché.')}}
  return {f,out}}
// filet de sécurité : sous 16 joueurs à la reprise, la direction sportive complète avec des joueurs libres bon marché
function fillSquad(){const C=ME(),m=lgMean(C.c,C.d),need={G:2,D:5,M:5,A:3},added=[];
  while(S.squad.length<16){const cnt=k=>S.squad.filter(p=>p.pos===k).length,pos=Object.keys(need).find(k=>cnt(k)<need[k])||pick(['D','M','A']);
    const age=RI(22,31),p=mkP(pos,cl(m-RI(6,11),40,90),age,age<25?m-3:m-8);p.ct=RI(1,2);p.ct0=p.ct;p.fee=0;p.bk=0;p.w=Math.round(wageFor(p)*.8/50)*50;S.squad.push(p);added.push(p.n)}
  if(added.length)news(`Effectif trop court : la direction sportive engage ${added.length} joueur${added.length>1?'s':''} libre${added.length>1?'s':''} pour compléter le groupe (${added.join(', ')}).`)}

function stadium(){
  const px=250,py=145,pw=300,ph=190,g=8,dep=l=>l?14+l*11:10,occ=S.lastOcc||[0,0,0,0];
  const st=S.stad.lv.map((l,i)=>{const d=dep(l);return [{x:px-g-d,y:py,w:d,h:ph},{x:px+pw+g,y:py,w:d,h:ph},{x:px,y:py-g-d,w:pw,h:d},{x:px,y:py+ph+g,w:pw,h:d}][i]});
  let s=`<svg viewBox="100 22 600 456" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Vue aérienne du stade"><defs>
  <pattern id="crowd" width="7" height="7" patternUnits="userSpaceOnUse"><rect width="7" height="7" fill="#1b2620"/><circle cx="2" cy="2" r="1.7" fill="${myCol()[0]}"/><circle cx="5.5" cy="5" r="1.6" fill="${myCol()[1]}"/><circle cx="5.5" cy="1.5" r="1.1" fill="#f3c9a0"/></pattern>
  <pattern id="seat" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="${myCol()[0]}"/><rect width="6" height="2" fill="#000" opacity=".22"/></pattern>
  <pattern id="awn" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="3" height="6" fill="#d4142f"/><rect x="3" width="3" height="6" fill="#fff"/></pattern>
  <radialGradient id="glow"><stop offset="0" stop-color="#fffbe0" stop-opacity=".55"/><stop offset="1" stop-color="#fffbe0" stop-opacity="0"/></radialGradient>
  <linearGradient id="gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d4a30"/><stop offset="1" stop-color="#143823"/></linearGradient></defs>
  <rect width="800" height="480" fill="url(#gr)"/><rect x="110" y="30" width="580" height="420" rx="40" fill="#c7cdc4" opacity=".22"/>`;
  for(let i=0;i<10;i++)s+=`<rect x="${px+i*30}" y="${py}" width="30" height="${ph}" fill="${i%2?'#3a9a55':'#33904d'}"/>`;
  s+=`<g fill="none" stroke="#fff" stroke-width="2" opacity=".9"><rect x="${px+6}" y="${py+6}" width="${pw-12}" height="${ph-12}"/><line x1="400" y1="${py+6}" x2="400" y2="${py+ph-6}"/><circle cx="400" cy="240" r="26"/><rect x="${px+6}" y="196" width="44" height="88"/><rect x="${px+pw-50}" y="196" width="44" height="88"/><rect x="${px+6}" y="220" width="15" height="40"/><rect x="${px+pw-21}" y="220" width="15" height="40"/></g>`;
  const k=sessOf(S.day);
  if(k==='match'||k==='repos'){const F=[[264,240],[300,180],[294,220],[294,260],[300,300],[345,165],[340,215],[340,265],[345,315],[382,210],[386,270]];
    if(k==='match'){F.forEach(([x,y])=>s+=`<circle cx="${x}" cy="${y}" r="5" fill="${myCol()[0]}" stroke="${myCol()[1]}" stroke-width="1.5"/>`);F.forEach(([x,y])=>s+=`<circle cx="${800-x+8}" cy="${480-y}" r="5" fill="#1d3f8f" stroke="#cfe0ff" stroke-width="1.5"/>`);s+=`<g class="ball"><circle cx="372" cy="246" r="3.5" fill="#fff" stroke="#111" stroke-width="1"/></g>`}}
  else{const col=SESS[k].col;
    for(let i=0;i<6;i++)s+=`<polygon points="${330+i*14},${170+((i*37)%120)} ${336+i*14},${158+((i*37)%120)} ${342+i*14},${170+((i*37)%120)}" fill="#f28c28" stroke="#fff" stroke-width=".8"/>`;
    const P=[[300,200],[320,230],[300,260],[350,190],[370,240],[350,290],[420,200],[440,250],[420,290],[470,220],[480,270],[400,170],[400,310],[455,180],[330,300],[490,240]];
    P.forEach(([x,y],i)=>s+=`<circle cx="${x}" cy="${y}" r="5" fill="${i%2?'#f5f5f5':myCol()[0]}" stroke="#fff" stroke-width="1.2"/>`);
    s+=`<rect x="${px+pw-140}" y="${py+ph-34}" width="130" height="24" rx="5" fill="${col}"/><text x="${px+pw-75}" y="${py+ph-17}" text-anchor="middle" font-family="Saira Condensed,sans-serif" font-weight="700" font-size="15" fill="#fff">Séance ${esc(SESS[k].n.toLowerCase())}</text>`}
  st.forEach((r,i)=>{const f=cl(occ[i],0,1),v=i<2;let c;
    if(i===0)c={x:r.x+r.w*(1-f),y:r.y,w:r.w*f,h:r.h};else if(i===1)c={x:r.x,y:r.y,w:r.w*f,h:r.h};else if(i===2)c={x:r.x,y:r.y+r.h*(1-f),w:r.w,h:r.h*f};else c={x:r.x,y:r.y,w:r.w,h:r.h*f};
    const cx=r.x+r.w/2,cy=r.y+r.h/2,lab=`${TRIBS[i].n} · ${num(CAP[S.stad.lv[i]])}`;
    s+=`<g data-a="tab" data-v="stade"><rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" fill="url(#seat)" rx="3"/><rect x="${c.x}" y="${c.y}" width="${c.w}" height="${c.h}" fill="url(#crowd)"/><rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" fill="none" stroke="#24352b" stroke-width="2" rx="3"/>
    <text x="${cx}" y="${cy}" ${v?`transform="rotate(-90 ${cx} ${cy})"`:''} text-anchor="middle" dominant-baseline="middle" font-family="Saira Condensed,sans-serif" font-weight="700" font-size="14" fill="#fff" stroke="#14281c" stroke-width="3.5" paint-order="stroke">${esc(lab)}</text></g>`});
  const VN=S.ven;if(VN){st.forEach((r,i)=>{if(VN.roof[i])s+=`<rect x="${r.x-3}" y="${r.y-3}" width="${r.w+6}" height="${r.h+6}" rx="4" fill="#dfe6ea" fill-opacity=".1" stroke="#eef3f5" stroke-opacity=".7" stroke-width="2"/>`});
    if(VN.corners){const [L,Rr,T,B]=st;[[L.x,T.y,L.w,T.h],[Rr.x,T.y,Rr.w,T.h],[L.x,B.y,L.w,B.h],[Rr.x,B.y,Rr.w,B.h]].forEach(([x,y,w,h])=>s+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="url(#seat)" stroke="#24352b" stroke-width="2"/>`)}
    if(VN.screen){const L=st[0];s+=`<rect x="${L.x+L.w/2-14}" y="${L.y-30}" width="28" height="16" rx="2" fill="#111" stroke="#9aa"/><rect x="${L.x+L.w/2-11}" y="${L.y-27}" width="22" height="10" fill="#2e6cd1"/>`}}
  if(S.stad.loges){const o=st[3],n=Math.ceil(S.stad.loges/4),w=Math.min(26,(pw-20)/n-4);for(let i=0;i<n;i++)s+=`<rect x="${o.x+10+i*(w+4)}" y="${o.y+o.h+5}" width="${w}" height="11" rx="2" fill="#b8e4f2" stroke="#e9f8ff"/><rect x="${o.x+10+i*(w+4)}" y="${o.y+o.h+12}" width="${w}" height="4" fill="#5c8fa3"/>`}
  [0,1,2,3,4].map(i=>[px+30+i*60,st[2].y-16]).slice(0,S.buv.lv).forEach(([x,y])=>s+=`<g data-a="tab" data-v="buvette"><rect x="${x-16}" y="${y-6}" width="32" height="16" rx="2" fill="#f3efe4"/><rect x="${x-19}" y="${y-12}" width="38" height="8" rx="2" fill="url(#awn)"/><rect x="${x-19}" y="${y+10}" width="38" height="3" fill="#000" opacity=".25"/></g>`);
  [[st[0].x-16,st[2].y-16],[st[1].x+st[1].w+16,st[2].y-16],[st[0].x-16,st[3].y+st[3].h+16],[st[1].x+st[1].w+16,st[3].y+st[3].h+16]].forEach(([x,y])=>s+=`<circle cx="${x}" cy="${y}" r="${16+S.stad.lux*8}" fill="url(#glow)"/><rect x="${x-9}" y="${y-5}" width="18" height="10" rx="2" fill="#e9eef0" stroke="#5d6b70"/>`);
  return s+'</svg>';
}

// ---------- stade : chantiers, propriété, financement, billetterie avancée, recettes annexes, supporters, sécurité ----------
const VEN0=()=>({own:'muni',cityRel:55,age:22,cond:62,maint:1,works:[],roof:[0,0,0,0],corners:0,pitch:{t:'nat',q:80},screen:0,sound:0,led:0,pmr:0,
  abo:{disc:20,n:[0,0,0,0],done:false,rev:0,last:.5},red:0,dyn:0,visPr:15,
  biz:0,bizPr:90,resto:0,shop:1,museum:0,parking:0,shuttle:0,fanzone:0,solar:0,water:0,
  ultra:{mood:60,pyro:0,ref:0},stew:1,cctv:0,closed:[0,0,0,0],sanc:[],loans:[],rival:null,proj:null,evOffer:null,civic:-1,name:'Stade municipal',old:null});
const OWNN={muni:'Stade municipal (propriété de la ville)',bail:'Bail emphytéotique de 50 ans',prop:'Propriété du club'};
const PITCH={nat:{n:'Pelouse naturelle',cost:300e3,up:3000,wear:1.4,regen:.9,inj:1},hyb:{n:'Pelouse hybride',cost:1.2e6,up:5000,wear:.6,regen:1.2,inj:.9},syn:{n:'Pelouse synthétique',cost:800e3,up:1500,wear:0,regen:0,inj:1.3}};
const BIZC=[0,300,600,1000],PARKC=[0,800,1600,3000],SHOPF=[.4,1,1.8,2.8];
const NEWST=[{n:'20 000 places',lv:2,cost:100e6},{n:'32 000 places',lv:3,cost:160e6},{n:'48 000 places',lv:4,cost:240e6},{n:'68 000 places',lv:5,cost:340e6}];
const divF=()=>[2,1,.5][ME().d];
const laT=i=>(TRIBS[i].v?'le ':'la ')+TRIBS[i].n,deT=i=>(TRIBS[i].v?'du ':'de la ')+TRIBS[i].n;
const access=()=>1+.04*S.ven.parking+.05*S.ven.shuttle;
const venName=()=>{const nm=S.spon.active.find(s=>s.slot==='naming');return nm?nm.name+' Arena':S.ven.name};
const homeMatches=()=>{const z=S.lg[lk(ME().c,ME().d)].length;return z-1};
// ----- chantiers -----
function wspec(k,a){const V=S.ven,st=S.stad;
  switch(k){
  case 'tribune':{const lv=st.lv[a];return lv>=5?null:{label:`Agrandissement ${deT(a)} (${num(CAP[lv+1])} places)`,cost:UPG[lv+1],weeks:[0,0,12,16,20,26][lv+1],stand:a,str:1}}
  case 'stand':return {label:`${TRIBS[a].n} : ${st.stand[a]?'retour aux places assises':'passage en places debout'}`,cost:100e3,weeks:4,stand:a,str:1};
  case 'roof':return V.roof[a]?null:{label:`Toit sur ${laT(a)}`,cost:Math.round((400e3+CAP[st.lv[a]]*150)/1e4)*1e4,weeks:16,stand:a,str:1};
  case 'corners':return V.corners||st.lv.some(l=>l<3)?null:{label:'Fermeture des angles du stade',cost:Math.round(totCap()*.1*1800/1e4)*1e4,weeks:30,str:1};
  case 'lux':return st.lux>=5?null:{label:`Éclairage ${num(LUX[st.lux+1])} lux`,cost:LUPG[st.lux+1],weeks:6,str:1};
  case 'media':return st.media>=5?null:{label:`Tribune de presse (${MED[st.media+1]} places)`,cost:MUPG[st.media+1],weeks:6};
  case 'loge':return st.loges+4>st.lv[3]*8?null:{label:'Quatre loges VIP',cost:280e3,weeks:8,stand:3};
  case 'pitch':return {label:PITCH[a].n,cost:PITCH[a].cost,weeks:3,pitch:1};
  case 'screen':return V.screen?null:{label:'Écran géant',cost:600e3,weeks:6};
  case 'sound':return V.sound?null:{label:'Sonorisation neuve',cost:250e3,weeks:3};
  case 'led':return V.led?null:{label:'Panneaux LED numériques',cost:900e3,weeks:4};
  case 'pmr':return V.pmr>=3?null:{label:`Accessibilité niveau ${V.pmr+1}`,cost:150e3*(V.pmr+1),weeks:4};
  case 'biz':return V.biz>=3?null:{label:`Sièges business (${BIZC[V.biz+1]} places)`,cost:[0,1.5e6,2.5e6,4e6][V.biz+1],weeks:12,stand:2};
  case 'resto':return V.resto?null:{label:'Restaurant panoramique',cost:2.2e6,weeks:16};
  case 'shop':return null;return V.shop>=3?null:{label:['','','Boutique officielle','Mégastore et boutique en ligne'][V.shop+1],cost:[0,0,600e3,1.5e6][V.shop+1],weeks:8};
  case 'museum':return V.museum?null:{label:'Musée du club et visites du stade',cost:1.2e6,weeks:12};
  case 'parking':return V.parking>=3?null:{label:`Parking (${num(PARKC[V.parking+1])} places)`,cost:[0,800e3,1.6e6,3e6][V.parking+1],weeks:10};
  case 'fanzone':return V.fanzone?null:{label:'Fan zone d’avant-match',cost:400e3,weeks:4};
  case 'solar':return V.solar?null:{label:'Panneaux solaires sur les toits',cost:1.5e6,weeks:8};
  case 'water':return V.water?null:{label:'Récupération des eaux de pluie',cost:300e3,weeks:4};
  case 'cctv':return V.cctv?null:{label:'Vidéosurveillance',cost:500e3,weeks:4};
  case 'yt':{const f=YTF[a],nx=S.yt.f[a]+1;return nx>f.max?null:{label:`Centre de formation, ${f.n.toLowerCase()} : ${f.lv(nx).toLowerCase()}`,cost:f.cost[nx],weeks:f.wk[nx]}}
  case 'tc':{const f=TCF[a],nx=S.tc[a]+1;return nx>f.max?null:{label:`${f.n} : ${f.lv(nx).toLowerCase()}`,cost:f.cost[nx],weeks:f.wk[nx]}}
  case 'renov':return V.cond>=90?null:{label:'Rénovation générale',cost:Math.round(totCap()*120/1e4)*1e4,weeks:12,str:1};
  }return null}
const busy=(k,a)=>S.ven.works.some(w=>w.k===k&&w.a===a)||(wspec(k,a)?.stand!=null&&S.ven.works.some(w=>w.stand===wspec(k,a).stand));
const pitchSeason=()=>{const m=+S.cal[S.day].date.slice(5,7);return m===5||m===6||m===7};
function startWork(k,a){const V=S.ven,sp=wspec(k,a);if(!sp)return;
  if(V.proj&&V.proj.phase==='chantier'&&sp.str){toast('Le nouveau stade est en construction : seuls les petits aménagements restent possibles.');return}
  if(V.works.filter(w=>(w.k==='tc'?1:w.k==='yt'?2:0)===(k==='tc'?1:k==='yt'?2:0)).length>=3){toast('Trois chantiers au maximum en même temps'+(k==='tc'?' au centre d’entraînement.':k==='yt'?' au centre de formation.':' au stade.'));return}if(busy(k,a)){toast('Un chantier est déjà en cours à cet endroit.');return}
  if(sp.pitch&&!pitchSeason()){toast('La pelouse ne se change qu’entre mai et juillet, hors saison.');return}
  let sub=0,appr=0;if(V.own==='muni'&&sp.str){if(V.cityRel<25){toast('La mairie refuse le permis de travaux : relations trop tendues.');news('La mairie refuse vos travaux. Améliorez vos relations avec la ville.');return}appr=3;if(V.cityRel>=50)sub=Math.round(sp.cost*.3)}
  const net=sp.cost-sub;if(!pay(net,'Travaux et équipements'))return;
  V.works.push({id:S.uid++,k,a,label:sp.label,stand:sp.stand,left:sp.weeks,tot:sp.weeks,appr,cost:sp.cost,sub});
  news(`Chantier lancé : ${sp.label} (${eur(net)}${sub?`, la ville prend ${eur(sub)} à sa charge`:''}). ${appr?'Autorisation de la mairie attendue sous 3 semaines, puis ':''}${sp.weeks} semaines de travaux${sp.stand!=null?', tribune à moitié fermée pendant les travaux':''}.`)}
function finishWork(w){const V=S.ven,st=S.stad,a=w.a;
  switch(w.k){case 'tribune':st.lv[a]++;break;case 'stand':st.stand[a]=st.stand[a]?0:1;break;case 'roof':V.roof[a]=1;break;case 'corners':V.corners=1;break;
  case 'lux':st.lux++;break;case 'media':st.media++;break;case 'loge':st.loges+=4;break;case 'pitch':V.pitch={t:a,q:100};break;case 'screen':V.screen=1;break;case 'sound':V.sound=1;break;case 'led':V.led=1;break;case 'pmr':V.pmr++;break;
  case 'biz':V.biz++;break;case 'resto':V.resto=1;break;case 'shop':V.shop++;break;case 'museum':V.museum=1;break;case 'parking':V.parking++;break;case 'fanzone':V.fanzone=1;break;case 'solar':V.solar=1;break;case 'water':V.water=1;break;case 'cctv':V.cctv=1;break;
  case 'renov':V.cond=Math.min(100,V.cond+35);break;case 'tc':S.tc[a]++;break;case 'yt':S.yt.f[a]++;break}
  news(`Travaux terminés : ${w.label}.`)}
const standF=i=>S.ven.closed[i]?0:S.ven.works.some(w=>w.stand===i&&!w.appr)?.5:1;
// ----- météo et jour du match -----
function wxDraw(){const m=+S.cal[S.day].date.slice(5,7),win=m===12||m<=2;return {rain:Math.random()<(win?.35:.2),cold:win&&Math.random()<.55}}
const wxTxt=w=>w?(w.rain&&w.cold?'pluie et froid':w.rain?'pluie':w.cold?'froid':'beau temps'):'';
// ----- ambiance : avantage du terrain -----
function amb(){const V=S.ven,u=V.ultra;return cl(.25+u.mood/250+V.roof.reduce((a,b)=>a+b,0)*.05+V.corners*.1+V.sound*.05+V.screen*.03+(S.stad.stand[0]+S.stad.stand[1])*.05,0,1)}
// ----- billetterie : appelé par eco() -----
function dynF(o){const V=S.ven;if(!V.dyn)return 1;return .85+.45*cl((oppF(o)-.8)/.4,0,1)+(V.rival===o?.15:0)}
function visEco(o,cap){const V=S.ven,dem=Math.max(0,(250+(S.clubs[o].s-50)*60)*(V.rival===o?2.5:1)*Math.pow(15/V.visPr,1.2));const att=Math.round(Math.min(cap,dem));return {att,cap,rev:att*V.visPr}}
function bizEco(){const V=S.ven,cap=BIZC[V.biz];if(!cap)return {cap:0,att:0,rev:0};const occ=cl((.35+S.pop/220+(.12*(2-ME().d)))*Math.pow(90/V.bizPr,1.3),.05,1);const att=Math.round(cap*occ);return {cap,att,rev:att*V.bizPr,occ}}
function sideEco(att,cap){const V=S.ven,d=divF(),L=[];
  if(V.resto)L.push(['Restaurant panoramique',Math.round(15000*(1+S.pop/100)*d)]);
  if(V.fanzone)L.push(['Fan zone',Math.round(att*.9)]);
  if(V.parking)L.push(['Parking',Math.round(PARKC[V.parking]*Math.min(1,att/Math.max(1,cap))*.85*8)]);
  if(V.led)L.push(['Panneaux LED',Math.round(8000*d*(1+S.pop/100))]);
  if(V.screen)L.push(['Écran géant (publicité)',Math.round(3000*d)]);
  return L}
// ----- abonnements : campagne d'été, encaissée le jour de la 1re journée -----
function aboEst(){const V=S.ven,f=fanBase(),rate=(.10+.25*S.pop/100)*(.7+.6*V.abo.last)*(1+V.abo.disc/45);
  return TRIBS.map((t,i)=>{const cap=Math.round(CAP[S.stad.lv[i]]*(S.stad.stand[i]?1.4:1)*(1+.1*V.corners)*(i===1?.95:1));const pr=S.stad.pr[i];return Math.round(Math.min(cap*.5,f*t.share*rate*Math.pow(t.ref*(S.stad.stand[i]?.8:1)/pr,1)))})}
const aboPrice=i=>Math.round(homeMatches()*S.stad.pr[i]*(1-S.ven.abo.disc/100));
function aboCampaign(){const V=S.ven,n=aboEst();V.abo.n=n;V.abo.done=true;const rev=n.reduce((a,x,i)=>a+x*aboPrice(i),0);V.abo.rev=rev;if(rev)cashIn('Abonnements',rev);
  news(`Campagne d’abonnements terminée : ${num(n.reduce((a,b)=>a+b,0))} abonnés (remise ${V.abo.disc} %), ${eur(rev)} encaissés d’avance.`)}
// ----- incidents en tribune -----
function incident(o,eu){const V=S.ven,u=V.ultra,derby=V.rival===o;let p=.02+(100-u.mood)/100*.08+(derby?.06:0)+(u.pyro?.05:0)-V.stew*.015-V.cctv*.02+(eu?.02:0);p=cl(p,.005,.3);
  if(Math.random()>=p)return;const lvl=V.sanc.filter(s=>s.y===S.year).length,r=Math.random(),k=eu?3:1,cut=V.cctv?.5:1;
  let s;if(lvl>=2&&r<.25)s={t:'huis',txt:'huis clos pour le prochain match à domicile'};else if(r<.25)s={t:'close',i:RI(0,1),txt:''};else s={t:'fine'};
  const fine=Math.round(R(15e3,120e3)*divF()*k*cut/1000)*1000;cashOut('Amendes',fine);
  if(s.t==='close'){V.closed[s.i]=2;s.txt=`fermeture ${deT(s.i)} pour 2 matchs`}else if(s.t==='huis'){V.closed=[1,1,1,1]}
  V.sanc.push({y:S.year,fine,t:s.t});u.mood=cl(u.mood-4,0,100);V.cityRel=cl(V.cityRel-3,0,100);
  news(`Incidents en tribune${derby?' lors du derby':''} (fumigènes, envahissement). ${eu?'L’UEFA':'La commission de discipline'} inflige ${eur(fine)} d’amende${s.txt?' et '+s.txt:''}.${V.cctv?' La vidéosurveillance a permis d’identifier les fautifs : sanction réduite.':''}`)}
// match à domicile joué : effets sur pelouse, ambiance, sécurité, recettes annexes
function venHome(f,e,res){const V=S.ven,u=V.ultra;
  const P=PITCH[V.pitch.t];V.pitch.q=cl(V.pitch.q-P.wear,0,100);
  u.mood=cl(u.mood+(res==='V'?2:res==='N'?0:-2)+(S.stad.pr[0]<=TRIBS[0].ref?1:S.stad.pr[0]>TRIBS[0].ref*1.3?-2:0)+(u.ref?.5:0)+(u.pyro?.8:0),0,100);
  if(V.red)S.pop=cl(S.pop+.05,5,100);if(V.fanzone)S.pop=cl(S.pop+.05,5,100);if(V.screen)S.pop=cl(S.pop+.03,5,100);
  if(V.dyn&&e&&e.tIdx>1.2)S.pop=cl(S.pop-.1,5,100);
  if(e){addW('dep','Sécurité',Math.round(e.att*[.3,.6,1,1.5][V.stew]+(V.cctv?500:0)));
    if(e.vis)addW('rec','Parcage visiteurs',e.vis.rev);if(e.biz&&e.biz.rev)addW('rec','Hospitalités',e.biz.rev);(e.side||[]).forEach(([k,v])=>addW('rec',k,v));
    if(V.own==='muni')addW('dep','Loyer du stade (part variable)',Math.round(e.tickets*.08));
    if(e.black&&(e.derby||Math.random()<.25))news(`Marché noir autour du stade : la demande dépassait de loin les places disponibles${V.dyn?'':'. Des prix dynamiques auraient capté une partie de cette recette'}.`)}
  for(let i=0;i<4;i++)if(V.closed[i])V.closed[i]--;
  incident(f.opp,false)}
// ----- hebdomadaire -----
function venWeek(){const V=S.ven,d=divF(),st=S.stad,m=+S.cal[S.day].date.slice(5,7);
  // chantiers
  V.works.forEach(w=>{if(w.appr){w.appr--;if(!w.appr)news(`La mairie autorise les travaux : ${w.label}.`);return}w.left--;if(w.left<=0)finishWork(w)});V.works=V.works.filter(w=>w.appr||w.left>0);
  // pelouse
  const P=PITCH[V.pitch.t];if(V.pitch.t!=='syn')V.pitch.q=cl(V.pitch.q+P.regen*(m>=5&&m<=7?3:m===12||m<=2?.3:1)*(.7+.3*V.maint),0,100);addW('dep','Entretien pelouse',P.up);
  // charges et propriété
  if(V.own==='muni')addW('dep','Loyer du stade',Math.round(totCap()*.9));
  if(V.ultra.ref)addW('dep','Référent supporters',1500);if(V.shuttle)addW('dep','Navettes les jours de match',3000);
  // recettes de la semaine
  const stars=S.squad.filter(p=>!p.loan&&pval(p)>5e6).length;
  shopWeek();
  if(V.museum)addW('rec','Musée et visites',Math.round(1500+S.pop*60+S.honours.filter(h=>h.id===S.me).length*400));
  if(V.biz)addW('rec','Séminaires',V.biz*2500*(V.resto?1.5:1));
  // emprunts
  V.loans.forEach(L=>{const r=L.rate/50,int=L.bal*r,pr=Math.min(L.bal,L.pay-int);addW('dep','Intérêts d’emprunt',Math.round(int));addW('dep','Remboursement d’emprunt',Math.round(pr));L.bal-=pr;L.left--});
  V.loans.filter(L=>L.bal<1||L.left<=0).forEach(L=>news(`Emprunt de ${eur(L.amt)} entièrement remboursé.`));V.loans=V.loans.filter(L=>L.bal>=1&&L.left>0);
  // nouveau stade
  projWeek();
  // événements hors match proposés pendant les trêves et l'été
  const it=S.cal[S.day];if(!V.evOffer&&(it.br||it.ph==='pre'||m===6)&&Math.random()<.25)evMake();if(V.evOffer){V.evOffer.exp--;if(V.evOffer.exp<=0)V.evOffer=null}}
// charges structurelles (remplace l'ancien calcul) : la ville en couvre 40 % quand elle est propriétaire ; état et vétusté pèsent
function upkeep(){const V=S.ven,st=S.stad,base=st.lv.reduce((a,l)=>a+l*2500,0)+S.buv.lv*1200+st.loges*150+st.lux*800+V.roof.reduce((a,b)=>a+b,0)*1500+V.corners*3000+V.biz*1500+V.resto*2500+V.museum*1200+V.parking*800;
  return Math.round(base*(V.own==='muni'?.6:1)*(1+Math.max(0,60-V.cond)/100)*[.8,1,1.3][V.maint]*(V.solar?.75:1)*(V.water?.92:1))}
// ----- événements hors match -----
function evMake(){const V=S.ven,cap=totCap(),{c}=uefaCat(),o=[];
  if(cap>=15000)o.push({k:'concert',n:'Concert d’une tournée internationale',rev:Math.round(cap*R(18,35)/1e4)*1e4,dmg:{nat:30,hyb:12,syn:0}});
  if(c>=4&&cap>=25000)o.push({k:'nat',n:'Match de l’équipe nationale',rev:Math.round(R(300e3,500e3)/1e4)*1e4,dmg:{nat:8,hyb:4,syn:0},rel:5});
  o.push({k:'rugby',n:'Match de rugby délocalisé',rev:Math.round(cap*R(4,8)/1e3)*1e3,dmg:{nat:20,hyb:8,syn:0}});
  if(V.biz||V.resto)o.push({k:'gala',n:'Soirée de gala d’entreprise',rev:Math.round(R(60e3,150e3)/1e3)*1e3,dmg:{nat:0,hyb:0,syn:0}});
  V.evOffer={...pick(o),exp:2};news(`Proposition : ${V.evOffer.n} dans votre stade, recette ${eur(V.evOffer.rev)}. Réponse attendue sous 2 semaines (onglet Stade).`)}
function evAccept(){const V=S.ven,E=V.evOffer;if(!E)return;cashIn('Événements',E.rev);const dm=E.dmg[V.pitch.t];V.pitch.q=cl(V.pitch.q-dm,0,100);if(E.rel)V.cityRel=cl(V.cityRel+E.rel,0,100);V.evOffer=null;
  news(`${E.n} : ${eur(E.rev)} de recette${dm?`, mais la pelouse a souffert (−${dm} points)`:''}.`)}
// ----- propriété -----
const buyPrice=()=>Math.round(totCap()*900*(.4+.6*S.ven.cond/100)/1e5)*1e5;
const leasePrice=()=>Math.round(totCap()*350/1e5)*1e5;
function setOwn(k){const V=S.ven;if(V.own===k)return;const c=k==='prop'?buyPrice():leasePrice();if(V.cityRel<35){toast('La mairie refuse de négocier : relations trop tendues.');return}
  if(!pay(c,'Travaux et équipements'))return;V.own=k;news(k==='prop'?`Vous rachetez le stade à la ville pour ${eur(c)}. Plus de loyer ni d’autorisation, mais tout l’entretien est pour vous.`:`Bail emphytéotique de 50 ans signé avec la ville (${eur(c)}). Plus de loyer ni d’autorisation de travaux, mais plus de subventions et tout l’entretien à votre charge.`)}
function civic(){const V=S.ven;if(V.civic===S.year){toast('Une action par saison.');return}if(!pay(50000,'Divers'))return;V.civic=S.year;V.cityRel=cl(V.cityRel+8,0,100);news('Le club organise des stages gratuits dans les quartiers et ouvre le stade aux écoles : la mairie apprécie.')}
// ----- emprunts -----
const loanCap=()=>{const F=S.fy,rv=Object.values(F.rev).reduce((a,b)=>a+b,0),est=Math.max(rv*(50/Math.max(1,S.day/7)),2e6);return Math.max(0,Math.round((est*2.5-S.ven.loans.reduce((a,L)=>a+L.bal,0))/1e5)*1e5)};
const loanRate=()=>+(3.5+ME().d*1+(S.money<0?2:0)+S.ven.loans.length*.3).toFixed(1);
function borrowBank(amt,yrs){const V=S.ven;amt=Math.round(amt);if(!(amt>=1e5)){toast('Montant minimum : 100 k€.');return}if(amt>loanCap()){toast(`La banque plafonne à ${eur(loanCap())}.`);return}
  const rate=loanRate(),n=yrs*50,r=rate/100/50,pmt=amt*r/(1-Math.pow(1+r,-n));V.loans.push({id:S.uid++,amt,bal:amt,rate:rate/100,left:n,pay:pmt,yrs});cashIn('Emprunt bancaire',amt);
  news(`Emprunt de ${eur(amt)} sur ${yrs} ans à ${rate.toLocaleString('fr-FR')} % : ${eur(Math.round(pmt))} à rembourser chaque semaine.`)}
// ----- nouveau stade -----
function projStart(i){const V=S.ven,o=NEWST[i];if(V.proj)return;const land=Math.round(o.cost*.04);if(!pay(land,'Travaux et équipements'))return;
  V.proj={i,phase:'permis',left:16,cost:o.cost,paid:land,sub:V.cityRel>=50?.15:0,recours:0};news(`Projet de nouveau stade (${o.n}, ${eur(o.cost)}) : terrain acheté ${eur(land)}. Dépôt du permis de construire, réponse sous 16 semaines.${V.cityRel>=50?' La ville et la région financeront 15 % de la construction.':''}`)}
function projCancel(){const V=S.ven,P=V.proj;if(!P||P.phase==='chantier')return;const back=Math.round(P.paid*.5);cashIn('Ventes d’actifs',back);V.proj=null;news(`Projet de nouveau stade abandonné : le terrain est revendu ${eur(back)}.`)}
function projWeek(){const V=S.ven,P=V.proj;if(!P)return;
  if(P.phase==='permis'){P.left--;if(P.left<=0){if(!P.recours&&Math.random()<.25){P.recours=1;P.left=12;news('Des riverains déposent un recours contre le permis de construire : 12 semaines de retard.')}else{P.phase='chantier';P.left=P.tot=96;news('Permis de construire accordé : début du chantier du nouveau stade, livraison dans deux saisons.')}}return}
  if(P.phase==='chantier'){const w=Math.round((P.cost*.96)/96*(1-P.sub));cashOut('Travaux et équipements',w);P.paid+=w;P.left--;if(P.left<=0)projDone()}}
function projDone(){const V=S.ven,st=S.stad,o=NEWST[V.proj.i];let sale=0;if(V.own==='prop'){sale=Math.round(buyPrice()*.5/1e5)*1e5;cashIn('Ventes d’actifs',sale)}
  st.lv=[o.lv,o.lv,o.lv,o.lv];st.stand=[0,0,0,0];st.lux=5;st.media=5;st.loges=Math.max(st.loges,o.lv*6);
  Object.assign(V,{own:'prop',age:0,cond:100,roof:[1,1,1,1],corners:1,pitch:{t:'hyb',q:100},screen:1,sound:1,led:1,pmr:3,biz:Math.max(V.biz,2),parking:Math.max(V.parking,2),works:[],proj:null,name:'Nouveau stade',old:sale});
  S.pop=cl(S.pop+8,5,100);news(`Inauguration du nouveau stade : ${num(totCap())} places, toit intégral, catégorie UEFA 4.${sale?` L’ancien stade est revendu ${eur(sale)}.`:' L’ancien stade est rendu à la ville.'}`)}
// ----- début de saison -----
function venSeason(){const V=S.ven;V.age++;V.cond=cl(V.cond-[6,4,2.5][V.maint],0,100);V.abo.last=cl(S.sum?1-(S.sum.pos-1)/Math.max(1,S.sum.z-1):.5,0,1);V.abo.done=false;V.abo.n=[0,0,0,0];V.abo.rev=0;
  V.ultra.mood=Math.round(V.ultra.mood*.6+60*.4);V.closed=[0,0,0,0];
  const req=totCap()>15000?2:totCap()>5000?1:0;if(V.pmr<req){cashOut('Amendes',50000);V.cityRel=cl(V.cityRel-5,0,100);news(`Commission de sécurité : accessibilité insuffisante pour ${num(totCap())} places (niveau ${req} exigé). Amende de 50 k€.`)}
  if(V.cond<35)news('Le stade vieillit mal : affluence en baisse et charges en hausse. Une rénovation s’impose.');
  if(S.sum&&S.sum.pos<=3)V.cityRel=cl(V.cityRel+3,0,100)}
function venInit(){S.ven=VEN0();const C=ME(),L=S.lg[lk(C.c,C.d)].filter(i=>i!==S.me);S.ven.rival=pick(L)}
// vue du stade dans l'onglet
function stadeView(){const V=S.ven,e=eco(homeOpp(),false),{c}=uefaCat();
  const tabs=[['trib','Tribunes'],['travaux',`Travaux${V.works.filter(w=>w.k!=='tc'&&w.k!=='yt').length?' ('+V.works.filter(w=>w.k!=='tc'&&w.k!=='yt').length+')':''}`],['billet','Billetterie'],['recettes','Hospitalités et recettes'],['supp','Supporters et sécurité'],['prop','Propriété et financement'],['neuf','Nouveau stade']];
  let h=`<div class="head"><h2>${esc(venName())}</h2><span class="mut">${num(e.cap)} places dont ${num(seated())} assises · catégorie UEFA ${c} · état ${Math.round(V.cond)} / 100 · ${esc(OWNN[V.own])}</span></div>
  <div class="presets" style="margin-bottom:14px">${tabs.map(([k,n])=>`<button class="sm ${sv===k?'pri':''}" data-a="sv" data-v="${k}">${n}</button>`).join('')}</div>`;
  const W=(k,a,txt,why)=>{const sp=wspec(k,a);if(!sp)return `<span class="tag">${why||'Déjà fait'}</span>`;const b=busy(k,a),sub=V.own==='muni'&&sp.str&&V.cityRel>=50?Math.round(sp.cost*.3):0;return `<button data-a="work" data-v="${k}:${a??''}" ${b||S.money<sp.cost-sub?'disabled':''}>${txt||sp.label} · ${eur(sp.cost-sub)}${sub?' (aide de la ville déduite)':''} · ${sp.weeks} sem.</button>`};
  if(sv==='trib'){h+=s3dBlock(S.me,'s3dme',true).replace('class="card"','class="card" style="margin-bottom:14px;gap:8px"')+'<div class="grid">'+TRIBS.map((t,i)=>{const lv=S.stad.lv[i],tr=e.trib[i],sd=S.stad.stand[i],wk=V.works.find(w=>w.stand===i);return `<div class="card"><div class="row"><h3>${t.n}</h3>${pips(lv)}</div><div class="mut">Tribune ${t.d}. ${sd?'Places debout : 40 % de spectateurs en plus, billet moins cher, mais exclues des normes UEFA.':'Places assises.'} ${V.roof[i]?'Couverte.':'Non couverte : la pluie et le froid font fuir le public.'} Prix conseillé ${Math.round(t.ref*(sd?.8:1))} €.</div>
    ${wk?`<div class="alert">Chantier en cours : ${esc(wk.label)}${wk.appr?' (attente de l’autorisation)':', '+wk.left+' sem. restantes, capacité réduite de moitié'}.</div>`:''}${V.closed[i]?`<div class="alert">Tribune fermée par sanction (${V.closed[i]} match${V.closed[i]>1?'s':''}).</div>`:''}
    <div class="row"><label for="tp${i}">Prix de la place</label><span><input type="number" id="tp${i}" min="3" max="150" step="1" value="${S.stad.pr[i]}" data-in="tp" data-v="${i}"> €</span></div>
    <div><div class="row"><span>Affluence prévue</span><b>${num(tr.att)} / ${num(tr.cap)}</b></div><div class="meter"><i style="width:${tr.cap?tr.att/tr.cap*100:0}%"></i></div><div class="mut">${tr.abo?num(tr.abo)+' abonnés · ':''}${tr.dem>tr.cap?`Demande ${num(tr.dem)} : la tribune affiche complet.`:`Recette prévue ${eur(tr.rev)}`}</div></div>
    ${W('tribune',i,lv<5?`Agrandir à ${num(CAP[lv+1])} places`:null,'Niveau maximum')} ${W('roof',i,'Construire un toit','Tribune couverte')} ${t.v?W('stand',i,sd?'Repasser en places assises':'Passer en places debout'):''}</div>`}).join('')+
    `<div class="card tint"><div class="row"><h3>Loges VIP</h3><b>${S.stad.loges} / ${S.stad.lv[3]*8}</b></div><div class="mut">Sur la Tribune Ouest (8 loges par niveau de tribune), 10 places VIP chacune.</div>
    <div class="row"><label for="lp">Prix d’une loge / match</label><span><input type="number" id="lp" min="200" max="20000" step="50" value="${S.stad.logePr}" data-in="lp"> €</span></div><div class="row"><span>Taux de location prévu</span><b>${S.stad.loges?Math.round(e.locc*100)+' %':'—'}</b></div>${W('loge')}</div>
    <div class="card tint"><div class="row"><h3>Éclairage</h3>${pips(S.stad.lux)}</div><div class="row"><span>Intensité</span><b>${num(LUX[S.stad.lux])} lux</b></div><div class="mut">Catégorie 2 : 800 lux · 3 : 1 200 lux · 4 : 1 400 lux.</div>${W('lux')}</div>
    <div class="card tint"><div class="row"><h3>Tribune de presse</h3>${pips(S.stad.media)}</div><div class="row"><span>Places médias</span><b>${MED[S.stad.media]}</b></div><div class="mut">Catégorie 2 : 20 · 3 : 30 · 4 : 60 places.</div>${W('media')}</div>${catCard()}</div>`}
  else if(sv==='travaux'){const P=PITCH[V.pitch.t];
    h+=`<div class="card" style="margin-bottom:14px"><h3>Chantiers en cours</h3>${V.works.filter(w=>w.k!=='tc'&&w.k!=='yt').length?V.works.filter(w=>w.k!=='tc'&&w.k!=='yt').map(w=>`<div><div class="row"><span>${esc(w.label)}</span><b>${w.appr?'autorisation de la mairie : '+w.appr+' sem.':w.left+' sem. restantes'}</b></div><div class="meter"><i style="width:${(1-w.left/w.tot)*100}%"></i></div></div>`).join(''):'<span class="mut">Aucun chantier. Trois chantiers au maximum en même temps ; une tribune en travaux perd la moitié de sa capacité.</span>'}${V.own==='muni'?`<div class="mut">Stade municipal : les gros travaux (tribunes, toit, angles, éclairage, rénovation) demandent 3 semaines d’autorisation ; la ville en paie 30 % si vos relations sont bonnes (${Math.round(V.cityRel)} / 100, il faut 50).</div>`:''}</div><div class="grid">
    <div class="card"><div class="row"><h3>${P.n}</h3><b>${Math.round(V.pitch.q)} / 100</b></div><div class="meter ${V.pitch.q<50?'c':''}"><i style="width:${V.pitch.q}%"></i></div><div class="mut">Une pelouse abîmée réduit l’avantage du terrain et augmente les blessures. Naturelle : s’use vite, repousse l’été. Hybride : résistante. Synthétique : stable mais plus de blessures et refusée par l’UEFA. Changement possible de mai à juillet.</div>
      <div class="row"><span>Entretien</span><b>${eur(P.up)} / sem</b></div>${['nat','hyb','syn'].filter(t=>t!==V.pitch.t||V.pitch.q<70).map(t=>W('pitch',t,(t===V.pitch.t?'Regazonner : ':'Passer en ')+PITCH[t].n.toLowerCase())).join(' ')}</div>
    <div class="card"><h3>Toit et angles</h3><div class="mut">Un toit protège de la pluie et du froid et renvoie le bruit : plus d’ambiance. Fermer les angles ajoute 10 % de places et ferme le chaudron (toutes les tribunes au niveau 3 minimum).</div><div class="row"><span>Tribunes couvertes</span><b>${V.roof.reduce((a,b)=>a+b,0)} / 4</b></div>${W('corners',undefined,null,V.corners?'Angles fermés':'Toutes les tribunes au niveau 3 d’abord')}</div>
    <div class="card"><h3>Équipements</h3><div class="mut">Écran géant : animation et publicité. Sonorisation : ambiance. Panneaux LED : recette publicitaire à chaque match.</div>${W('screen')} ${W('sound')} ${W('led')}</div>
    <div class="card"><div class="row"><h3>Accessibilité</h3>${pips(V.pmr)}</div><div class="mut">Places pour personnes à mobilité réduite. Exigé : niveau 1 au-delà de 5 000 places, niveau 2 au-delà de 15 000. Contrôle à chaque début de saison (amende de 50 k€).</div>${W('pmr',undefined,null,'Niveau maximum')}</div>
    <div class="card"><h3>Écologie</h3><div class="mut">Panneaux solaires : −25 % de charges d’entretien. Récupération d’eau : −8 %. Les sponsors apprécient.</div>${W('solar')} ${W('water')}</div>
    <div class="card"><div class="row"><h3>État du stade</h3><b>${Math.round(V.cond)} / 100</b></div><div class="meter ${V.cond<50?'c':''}"><i style="width:${V.cond}%"></i></div><div class="mut">Le stade a ${V.age} ans et perd de l’état chaque saison selon le budget d’entretien. En dessous de 40, l’affluence baisse et les charges grimpent.</div>
      <label for="maint">Budget d’entretien</label><select id="maint" data-in="maint">${['Minimum (−20 %, usure rapide)','Normal','Renforcé (+30 %, usure lente)'].map((n,i)=>`<option value="${i}" ${V.maint===i?'selected':''}>${n}</option>`).join('')}</select><div class="row"><span>Charges d’entretien</span><b>${eur(upkeep())} / sem</b></div>${W('renov',undefined,null,'Stade en parfait état')}</div></div>`}
  else if(sv==='billet'){const est=V.abo.done?V.abo.n:aboEst(),tot=est.reduce((a,b)=>a+b,0),vis=e.vis;
    h+=`<div class="grid"><div class="card"><div class="row"><h3>Abonnements</h3><span class="tag ${V.abo.done?'g':''}">${V.abo.done?'campagne terminée':'campagne en cours jusqu’à la 1re journée'}</span></div><div class="mut">Les abonnés paient toute la saison d’avance. Leur nombre dépend de la popularité, de la saison passée, de la remise et du prix des places. Ils occupent leurs sièges à chaque match (sans recette de billetterie le jour J, mais ils consomment à la buvette).</div>
      <div class="row"><label for="abd">Remise sur l’abonnement</label><span><input type="number" id="abd" min="0" max="50" value="${V.abo.disc}" data-in="abd" ${V.abo.done?'disabled':''}> %</span></div>
      ${TRIBS.map((t,i)=>`<div class="row"><span>${t.n} · ${eur(aboPrice(i))} la saison</span><b>${num(est[i])} abonnés</b></div>`).join('')}<div class="row"><span>${V.abo.done?'Encaissé':'Recette prévue'}</span><b>${eur(V.abo.done?V.abo.rev:est.reduce((a,x,i)=>a+x*aboPrice(i),0))}</b></div></div>
    <div class="card"><h3>Politique tarifaire</h3><label class="row"><span>Tarifs réduits (jeunes, familles, étudiants)</span><input type="checkbox" data-in="red" ${V.red?'checked':''}></label><div class="mut">+8 % d’affluence et un peu de popularité, billet moyen 6 % moins cher.</div>
      <label class="row"><span>Prix dynamiques selon l’affiche</span><input type="checkbox" data-in="dyn" ${V.dyn?'checked':''}></label><div class="mut">De −15 % contre un petit club à +45 % pour un gros match ou le derby (${esc(cname(V.rival))}). Rentable, mais les supporters grincent si c’est trop cher.</div></div>
    <div class="card"><h3>Parcage visiteurs</h3><div class="mut">5 % du Virage Sud est réservé aux supporters adverses, comme l’exige le règlement. Plus nombreux contre un gros club ou pour le derby.</div>
      <div class="row"><label for="vpr">Prix de la place visiteur</label><span><input type="number" id="vpr" min="5" max="60" value="${V.visPr}" data-in="vpr"> €</span></div><div class="row"><span>Prochain match</span><b>${num(vis.att)} / ${num(vis.cap)} · ${eur(vis.rev)}</b></div></div>
    <div class="card"><h3>Ce qui fait varier l’affluence</h3><div class="mut">Pluie et froid (moins pour les tribunes couvertes), match en semaine (−12 %), derby (+35 %), affiche, forme du moment, accès (parking, navettes), état du stade. Quand la demande dépasse largement l’offre, un marché noir apparaît.</div>
      <div class="row"><span>Accès au stade</span><b>+${Math.round((access()-1)*100)} %</b></div><label class="row"><span>Navettes gratuites les jours de match (3 000 € / sem)</span><input type="checkbox" data-in="shut" ${V.shuttle?'checked':''}></label></div></div>`}
  else if(sv==='recettes'){const b=bizEco(),sd=sideEco(e.att,e.cap);
    h+=`<div class="grid"><div class="card"><div class="row"><h3>Sièges business</h3><b>${num(b.cap)} places</b></div><div class="mut">Siège, buffet et parking pour les entreprises, en Tribune Est.</div><div class="row"><label for="bzp">Prix par match</label><span><input type="number" id="bzp" min="30" max="400" value="${V.bizPr}" data-in="bzp"> €</span></div><div class="row"><span>Recette prévue</span><b>${eur(b.rev)}${b.cap?' ('+Math.round(b.occ*100)+' %)':''}</b></div>${W('biz',undefined,null,'Niveau maximum')}</div>
    <div class="card"><h3>Restaurant et séminaires</h3><div class="mut">Le restaurant panoramique rapporte à chaque match et dope les séminaires de semaine (sièges business nécessaires).</div><div class="row"><span>Séminaires</span><b>${eur(V.biz*2500*(V.resto?1.5:1))} / sem</b></div>${W('resto')}</div>
    <div class="card"><div class="row"><h3>Boutique</h3><span class="tag">Niveau ${SH().lv} / 4</span></div><div class="mut">${esc(SHOPLV[SH().lv].n)} : stocks, prix, commandes et soldes se gèrent dans l’onglet Boutique.</div><button data-a="tab" data-v="boutique">Ouvrir la boutique</button></div>
    <div class="card"><h3>Musée et visites</h3><div class="mut">Visites du stade et des vestiaires, salle des trophées.</div>${W('museum')}</div>
    <div class="card"><div class="row"><h3>Parking</h3>${pips(V.parking)}</div><div class="mut">Chaque niveau : +4 % d’affluence et une recette les jours de match.</div>${W('parking',undefined,null,'Niveau maximum')}</div>
    <div class="card"><h3>Fan zone</h3><div class="mut">Village d’avant-match : recette et popularité.</div>${W('fanzone')}</div>
    <div class="card"><h3>Événements hors match</h3>${V.evOffer?`<div class="row"><span>${esc(V.evOffer.n)}</span><b>${eur(V.evOffer.rev)}</b></div><div class="mut">Usure de la pelouse : −${V.evOffer.dmg[V.pitch.t]} points. Expire dans ${V.evOffer.exp} sem.</div><button class="pri" data-a="evok">Accepter</button> <button data-a="evno">Refuser</button>`:'<span class="mut">Des propositions arrivent pendant les trêves et l’été : concerts (15 000 places minimum), rugby, galas, équipe nationale (catégorie 4 et 25 000 places).</span>'}</div>
    <div class="card"><h3>Prochain match : recettes annexes</h3>${sd.length?sd.map(([k,v])=>`<div class="row"><span>${k}</span><b>${eur(v)}</b></div>`).join(''):'<span class="mut">Aucune pour l’instant.</span>'}</div></div>`}
  else if(sv==='supp'){const u=V.ultra,risk=cl(.02+(100-u.mood)/100*.08+(u.pyro?.05:0)-V.stew*.015-V.cctv*.02,.005,.3);
    h+=`<div class="grid"><div class="card"><div class="row"><h3>Groupes de supporters</h3><b>humeur ${Math.round(u.mood)} / 100</b></div><div class="meter"><i style="width:${u.mood}%"></i></div><div class="mut">Les ultras des virages font l’ambiance : plus ils sont nombreux et heureux, plus l’avantage du terrain est fort. Résultats, prix des virages et dialogue jouent sur leur humeur.</div>
      <div class="row"><span>Ambiance du stade</span><b>${Math.round(amb()*100)} / 100</b></div>
      <label class="row"><span>Référent supporters (1 500 € / sem)</span><input type="checkbox" data-in="uref" ${u.ref?'checked':''}></label><label class="row"><span>Tolérer les fumigènes</span><input type="checkbox" data-in="pyro" ${u.pyro?'checked':''}></label><div class="mut">Les fumigènes enchantent les ultras mais multiplient les sanctions.</div></div>
    <div class="card"><h3>Sécurité</h3><label for="stew">Stewards</label><select id="stew" data-in="stew">${['Minimum légal','Standard','Renforcé','Maximum'].map((n,i)=>`<option value="${i}" ${V.stew===i?'selected':''}>${n}</option>`).join('')}</select><div class="row"><span>Coût prévu par match</span><b>${eur(Math.round(e.att*[.3,.6,1,1.5][V.stew]))}</b></div>${W('cctv')}<div class="row"><span>Risque d’incident au prochain match</span><b class="${risk>.08?'neg-v':''}">${Math.round(risk*100)} %${V.rival===homeOpp()?' (+6 % : derby)':''}</b></div></div>
    <div class="card"><h3>Sanctions</h3>${V.sanc.length?V.sanc.slice(-6).reverse().map(s=>`<div class="row"><span>${s.y}-${String(s.y+1).slice(2)} · ${s.t==='fine'?'amende':s.t==='close'?'amende et fermeture de tribune':'amende et huis clos'}</span><b>${eur(s.fine)}</b></div>`).join(''):'<span class="mut">Aucune sanction.</span>'}<div class="mut">Amende, fermeture d’un virage, puis huis clos en cas de récidive. Triple tarif en coupe d’Europe.</div></div>
    <div class="card"><h3>Derby</h3><div class="mut">Votre rival historique : <b>${esc(cname(V.rival))}</b>. Le derby remplit le stade (+35 %), triple le parcage visiteurs et augmente le risque d’incidents.</div></div></div>`}
  else if(sv==='prop'){const cap=loanCap(),rate=loanRate();
    h+=`<div class="grid"><div class="card"><div class="row"><h3>Statut du stade</h3><span class="tag">${esc(OWNN[V.own])}</span></div>
      <div class="mut">${V.own==='muni'?`Vous payez un loyer de ${eur(Math.round(totCap()*.9))} par semaine plus 8 % de la billetterie. La ville couvre 40 % de l’entretien, autorise vos gros travaux et en finance 30 % si vos relations sont bonnes.`:V.own==='bail'?'Bail de 50 ans : pas de loyer, liberté totale sur les travaux, mais tout l’entretien est à votre charge et la ville ne subventionne plus.':'Le stade vous appartient : liberté totale, aucun loyer, tout l’entretien à votre charge. Il pourra être revendu si vous construisez un nouveau stade.'}</div>
      ${V.own==='muni'?`<button data-a="own" data-v="bail" ${S.money<leasePrice()?'disabled':''}>Signer un bail emphytéotique · ${eur(leasePrice())}</button> <button data-a="own" data-v="prop" ${S.money<buyPrice()?'disabled':''}>Racheter le stade · ${eur(buyPrice())}</button>`:V.own==='bail'?`<button data-a="own" data-v="prop" ${S.money<buyPrice()?'disabled':''}>Racheter le stade · ${eur(buyPrice())}</button>`:''}</div>
    <div class="card"><div class="row"><h3>Relations avec la mairie</h3><b>${Math.round(V.cityRel)} / 100</b></div><div class="meter"><i style="width:${V.cityRel}%"></i></div><div class="mut">Montent avec les bons résultats et les actions citoyennes, baissent avec les incidents et les manquements aux normes. 50 ou plus : subventions. Moins de 25 : travaux refusés.</div><button data-a="civic" ${V.civic===S.year?'disabled':''}>Action citoyenne dans les quartiers · 50 k€</button></div>
    <div class="card"><h3>Emprunter à la banque</h3><div class="mut">Taux proposé ${rate.toLocaleString('fr-FR')} % (selon la division, la trésorerie et vos dettes). Plafond : 2,5 fois les revenus annuels, moins la dette en cours. Les intérêts comptent dans vos charges ; le capital remboursé n’entre pas dans le fair-play financier.</div>
      <div class="row"><label for="lnA">Montant</label><span><input type="number" id="lnA" min="100000" step="100000" value="${Math.min(cap,5e6)}"> €</span></div><div class="row"><label for="lnY">Durée</label><select id="lnY">${[5,10,20].map(y=>`<option value="${y}">${y} ans</option>`).join('')}</select></div>
      <div class="row"><span>Capacité d’emprunt</span><b>${eur(cap)}</b></div><button class="pri" data-a="loan" ${cap<1e5?'disabled':''}>Emprunter</button></div>
    <div class="card"><h3>Dette en cours</h3>${V.loans.length?V.loans.map(L=>`<div class="row"><span>${eur(L.amt)} sur ${L.yrs} ans à ${(L.rate*100).toLocaleString('fr-FR')} %</span><b>reste ${eur(L.bal)} · ${eur(Math.round(L.pay))} / sem</b></div>`).join(''):'<span class="mut">Aucun emprunt.</span>'}</div>
    <div class="card"><h3>Naming</h3><div class="mut">Vendre le nom du stade se fait dans l’onglet Sponsors (offres « Nom du stade »). Les supporters n’aiment pas voir le nom historique disparaître : popularité −3 à la signature.</div><div class="row"><span>Nom actuel</span><b>${esc(venName())}</b></div></div></div>`}
  else{const P=V.proj;
    h+=P?`<div class="card"><div class="row"><h3>Nouveau stade · ${NEWST[P.i].n}</h3><span class="tag">${P.phase==='permis'?'permis de construire':'chantier'}</span></div>
      <div class="row"><span>Coût total</span><b>${eur(P.cost)}${P.sub?' (15 % financés par la ville et la région)':''}</b></div><div class="row"><span>Déjà payé</span><b>${eur(P.paid)}</b></div>
      ${P.phase==='permis'?`<div class="row"><span>Réponse du permis</span><b>${P.left} sem.${P.recours?' (recours en cours)':''}</b></div><button data-a="pcancel">Abandonner le projet (terrain revendu à moitié prix)</button>`:`<div class="row"><span>Livraison</span><b>${P.left} semaines</b></div><div class="meter"><i style="width:${(1-P.left/P.tot)*100}%"></i></div><div class="row"><span>Paiement hebdomadaire</span><b>${eur(Math.round(P.cost*.96/96*(1-P.sub)))}</b></div><div class="mut">Pensez à emprunter pour ne pas passer dans le rouge : la commission de contrôle veille.</div>`}</div>`
    :`<p class="mut">Un nouveau stade se construit en trois étapes : achat du terrain (4 % du coût), permis de construire (16 semaines, recours possibles), puis deux saisons de chantier payées chaque semaine. Livré avec toit intégral, angles fermés, éclairage et presse au maximum, pelouse hybride, écran, LED, parking et sièges business. Vous en devenez propriétaire ; si l’ancien stade vous appartenait, il est revendu.</p><div class="grid">${NEWST.map((o,i)=>`<div class="card"><h3>${o.n}</h3><div class="row"><span>Coût</span><b>${eur(o.cost)}</b></div><div class="row"><span>Terrain à payer tout de suite</span><b>${eur(o.cost*.04)}</b></div><button class="pri" data-a="proj" data-v="${i}" ${S.money<o.cost*.04?'disabled':''}>Lancer ce projet</button></div>`).join('')}</div>`}
  return h}

// ---------- centre d'entraînement : installations, effets sur l'entraînement, les blessures, le moral et le recrutement ----------
const TCF={
 terr:{n:'Terrains d’entraînement',d:'Nombre et qualité des terrains : progression des joueurs et des jeunes, moins de blessures à l’entraînement.',max:5,cost:[0,0,.8e6,1.8e6,3.5e6,6e6],wk:[0,0,8,10,14,20],up:3000,lv:i=>['','1 terrain en herbe usé','2 terrains','3 terrains dont un hybride','4 terrains et un synthétique','6 terrains, dont un identique à celui du stade'][i]},
 gym:{n:'Salle de préparation physique',d:'Musculation, cardio : meilleure condition physique, fatigue mieux encaissée.',max:5,cost:[0,0,.4e6,1e6,2e6,3.5e6],wk:[0,0,4,6,8,10],up:1500,lv:i=>['','Salle de musculation basique','Salle équipée','Plateau de préparation','Centre de performance','Laboratoire de performance'][i]},
 med:{n:'Centre médical',d:'Kinés, balnéothérapie, cryothérapie, imagerie : moins de blessures, retours plus rapides, meilleure récupération entre les matchs.',max:5,cost:[0,0,.6e6,1.5e6,3e6,5e6],wk:[0,0,6,8,12,16],up:2500,lv:i=>['','Infirmerie','Cabinet de kinésithérapie','Balnéo et salle de soins','Cryothérapie et imagerie','Clinique du sport intégrée'][i]},
 video:{n:'Analyse vidéo et données',d:'Salle vidéo, capteurs GPS, analystes : séances tactiques plus efficaces, recruteur plus précis.',max:5,cost:[0,0,.3e6,.8e6,1.6e6,3e6],wk:[0,0,3,4,6,8],up:1500,lv:i=>['','Téléviseur et magnétoscope','Salle vidéo','Capteurs GPS','Cellule d’analyse','Département data'][i]},
 vie:{n:'Hébergement et vie du groupe',d:'Restauration, chambres, salle de détente : meilleur moral, club plus attractif pour les recrues, jeunes mieux encadrés.',max:5,cost:[0,0,.8e6,2e6,4e6,7e6],wk:[0,0,8,10,14,20],up:3000,lv:i=>['','Vestiaires vétustes','Vestiaires rénovés et cantine','Restaurant et salle de détente','Hôtel du club','Domaine de vie complet'][i]},
 indoor:{n:'Terrain couvert',d:'Halle avec un terrain chauffé : l’entraînement ne perd plus d’efficacité en hiver.',max:1,cost:[0,4e6],wk:[0,16],up:4000,lv:i=>['Aucun','Halle couverte chauffée'][i]}};
const TC0=d=>{const b=[3,2,1][d];return {terr:b,gym:b,med:b,video:Math.max(1,b-1),vie:b,indoor:0}};
const tcL=k=>S.tc?S.tc[k]:1;
// multiplicateurs utilisés par l'entraînement
const tcProg=()=>(1+.06*(tcL('terr')-1))*(tcWinter()?(tcL('indoor')?1:.82):1);
const tcWinter=()=>{const m=+S.cal[S.day].date.slice(5,7);return m===12||m<=2};
const tcInj=()=>(1-.07*(tcL('med')-1))*(1-.04*(tcL('terr')-1));
const tcTac=()=>1+.08*(tcL('video')-1);
const tcCond=()=>1+.06*(tcL('gym')-1);
const tcRec=()=>.5*(tcL('med')-1)+.3*(tcL('gym')-1);
const tcInjDur=d=>Math.max(1,Math.round(d*(1-.08*(tcL('med')-1))));
const tcAttr=()=>.03*(tcL('vie')-1)+.02*(tcL('terr')-1);
const tcUpkeep=()=>Object.entries(TCF).reduce((a,[k,f])=>a+f.up*tcL(k),0);
function tcInit(){S.tc=TC0(ME().d)}
function tcView(){const T=S.tc,V=S.ven,act=V.works.filter(w=>w.k==='tc');
  let h=`<div class="head"><h2>Centre d’entraînement</h2><span class="mut">Entretien ${eur(tcUpkeep())} / sem · ${act.length?act.length+' chantier'+(act.length>1?'s':'')+' en cours':'aucun chantier'}</span></div>
  <div class="card tint" style="margin-bottom:14px"><h3>Effets actuels</h3><div class="grid">
   <div class="row"><span>Progression à l’entraînement</span><b>${pc1(tcProg()*(tcWinter()?1:1))}${tcWinter()&&!T.indoor?' (hiver)':''}</b></div>
   <div class="row"><span>Risque de blessure</span><b>${pc1(tcInj())}</b></div><div class="row"><span>Durée des blessures</span><b>${pc1(1-.08*(T.med-1))}</b></div>
   <div class="row"><span>Efficacité des séances tactiques</span><b>${pc1(tcTac())}</b></div><div class="row"><span>Gains de condition physique</span><b>${pc1(tcCond())}</b></div>
   <div class="row"><span>Récupération quotidienne</span><b>+${tcRec().toLocaleString('fr-FR')} pt de fraîcheur</b></div><div class="row"><span>Attractivité pour les recrues</span><b>+${Math.round(tcAttr()*100)} %</b></div></div></div><div class="grid">`;
  for(const k in TCF){const f=TCF[k],lv=T[k],w=act.find(x=>x.a===k),nx=lv+1,can=nx<=f.max;
    h+=`<div class="card"><div class="row"><h3>${f.n}</h3>${f.max>1?pips(lv):`<span class="tag ${lv?'g':''}">${lv?'oui':'non'}</span>`}</div><div class="mut">${f.d}</div><div class="row"><span>Actuellement</span><b>${esc(f.lv(lv))}</b></div>
    ${w?`<div class="alert">Chantier : ${w.left} sem. restantes</div>`:can?`<button data-a="work" data-v="tc:${k}" ${S.money<f.cost[nx]?'disabled':''}>${esc(f.lv(nx))} · ${eur(f.cost[nx])} · ${f.wk[nx]} sem.</button>`:'<span class="tag">Niveau maximum</span>'}
    <div class="mut">Entretien ${eur(f.up*lv)} / sem</div></div>`}
  return h+'</div><p class="mut">Les travaux du centre d’entraînement ne demandent pas d’autorisation de la mairie et ne gênent pas les matchs. Ils comptent comme investissements (hors fair-play financier).</p>'}
const pc1=x=>(x>=1?'+':'−')+Math.round(Math.abs(x-1)*100)+' %';

// ---------- centre de formation : installations, classement, détection, contrats, équipes de jeunes, indemnités ----------
const YTF={
 terr:{n:'Terrains et équipements',d:'Terrains réservés aux jeunes, salle, matériel : les jeunes progressent plus vite.',max:5,cost:[0,0,.4e6,1e6,2.2e6,4e6],wk:[0,0,6,8,12,16],up:1200,lv:i=>['','Un terrain partagé avec les amateurs','Deux terrains dédiés','Terrains et salle de musculation','Pôle jeunes avec terrain hybride','Académie complète'][i]},
 int:{n:'Internat',d:'Chambres, restauration, encadrement le soir : plus de jeunes par promotion, et les jeunes de loin acceptent de venir.',max:5,cost:[0,0,.5e6,1.2e6,2.5e6,4.5e6],wk:[0,0,8,10,14,18],up:1500,lv:i=>['','Familles d’accueil','Foyer de 15 places','Internat de 30 places','Internat de 50 places','Résidence de l’académie'][i]},
 ecole:{n:'Scolarité',d:'Partenariat avec un lycée et suivi scolaire : les familles font confiance au club, les jeunes partent moins vers les grands clubs.',max:3,cost:[0,0,.25e6,.8e6],wk:[0,0,4,8],up:800,lv:i=>['','Lycée de secteur','Classes à horaires aménagés','École intégrée au centre'][i]},
 enc:{n:'Éducateurs',d:'Nombre et diplômes des éducateurs : potentiel des promotions et progression.',max:5,cost:[0,0,.3e6,.7e6,1.4e6,2.5e6],wk:[0,0,2,3,4,6],up:2000,lv:i=>['','Éducateurs bénévoles','Éducateurs diplômés','Un éducateur par catégorie','Staff complet par catégorie','Staff complet et préparateurs spécialisés'][i]},
 det:{n:'Réseau de détection',d:'Recruteurs de jeunes : prospects plus nombreux et de meilleur niveau, estimations plus fiables.',max:5,cost:[0,0,.2e6,.5e6,1.2e6,2.5e6],wk:[0,0,2,3,4,6],up:1000,lv:i=>['','Départemental','Régional','National','Européen','Mondial'][i]}};
const YT0=d=>{const b=[3,2,1][d];return {terr:b,int:b,ecole:Math.min(3,b),enc:b,det:b}};
const ytL=k=>S.yt?S.yt.f[k]:1;
const ytLv=()=>Math.round((ytL('terr')+ytL('int')+ytL('enc')+ytL('det')+ytL('ecole')*5/3)/5);
// classement inspiré des critères fédéraux : 1 (le meilleur) à 3, 0 = non classé
const ytCat=()=>{const f=S.yt.f,m=Math.min(f.terr,f.int,f.enc);return m>=4&&f.ecole>=2&&f.det>=3?1:m>=3&&f.ecole>=2?2:Math.min(f.terr,f.enc)>=2?3:0};
const CATN=['Non classé','Catégorie 1','Catégorie 2','Catégorie 3'];
// indemnité de formation FIFA par année de formation, selon la catégorie de formation
const ytTC=()=>[10e3,90e3,60e3,30e3][ytCat()];
const ytN=()=>2+Math.round((ytL('int')+ytL('enc'))/2);
const ytGrow=()=>.0037*(.7+.09*ytL('terr')+.06*ytL('enc'))*(1+.05*(tcL('terr')-1))*(S.yt&&S.yt.boost?1.15:1);
const ytPot=()=>5*(ytL('enc')+ytL('det'))/2;
const ytUpkeep=()=>Object.entries(YTF).reduce((a,[k,f])=>a+f.up*ytL(k),0)+S.acad.y.reduce((a,p)=>a+(p.stag?1200:250),0);
const ytFac=()=>Object.entries(YTF).reduce((a,[k,f])=>a+f.up*ytL(k),0);
const ytAid=()=>Math.round([0,9000,5000,2000][ytCat()]*[1.4,1,.5][ME().d]);
const ytErr=()=>Math.max(1,13-2*ytL('det')-(tcL('video')-1));
function ytInit(){const lv=S.acad?S.acad.lv:1;S.yt={f:S.acad&&S.acad.lv>1?{terr:lv,int:lv,ecole:Math.min(3,lv),enc:lv,det:lv}:YT0(ME().d),pros:[],offs:[],alum:[],hist:[],boost:0};S.acad.y.forEach(p=>{p.hg=1;p.ay=p.ay||S.year})}
// promotion annuelle
function intake(n){const d=S.staff.dirf.r,C=ME(),off=(lgMean(C.c,C.d)-62)*.5,out=[];for(let i=0;i<n;i++){const pot=cl(Math.round(50+ytPot()+off+(d-50)*.25+gauss()*9),42,96);const p=mkP(pick(['G','D','D','M','M','A','A']),cl(Math.round(pot*R(.5,.66)),30,64),RI(15,17),pot);p.youth=true;p.hg=1;p.ay=S.year;S.acad.y.push(p);out.push(p)}
  const best=out.sort((a,b)=>b.pot-a.pot)[0];news(`${n} jeunes intègrent le centre de formation.`+(best&&best.pot>=78?` ${best.n} est annoncé comme une pépite (${stars(best)}).`:''))}
// prospects repérés par le réseau de détection
function ytScout(){const Y=S.yt,C=ME(),n=1+Math.round(ytL('det')/2),off=(lgMean(C.c,C.d)-62)*.4;Y.pros=Y.pros.filter(x=>x.exp>0);
  for(let i=0;i<n&&Y.pros.length<6;i++){const far=Math.random()<(ytL('det')-1)*.18,pot=cl(Math.round(56+ytL('det')*3+off+(far?4:0)+gauss()*9),45,96);
    const p=mkP(pick(['G','D','D','M','M','A','A']),cl(Math.round(pot*R(.46,.6)),28,60),RI(14,16),pot);p.youth=true;p.hg=1;
    const est=cl(Math.round(pot+gauss()*ytErr()*.6),40,99),rival=pot>=74?clubPick(C.s+4,94):null;
    Y.pros.push({id:p.id,p,est,far,rival,exp:5,fee:Math.round(Math.max(5e3,(est-55)**2*(far?900:450))/1000)*1000})}}
const ytChance=x=>cl(.3+.07*ytL('int')+.06*ytL('ecole')+(ytCat()?.12*(4-ytCat()):0)+S.pop*.003+.15*cstr(ME().c)-(x.far&&ytL('int')<3?.25:0)-(x.rival!=null?.2+(S.clubs[x.rival].s-ME().s)*.01:0),.05,.95);
function ytOffer(id){const Y=S.yt,x=Y.pros.find(q=>q.id===id);if(!x)return;if(S.acad.y.length>=24){toast('Centre de formation complet : 24 jeunes au maximum.');return}
  if(!pay(x.fee,'Achats de joueurs'))return;Y.pros=Y.pros.filter(q=>q!==x);
  if(Math.random()<ytChance(x)){x.p.ay=S.year;S.acad.y.push(x.p);news(`${x.p.n} (${x.p.age} ans) rejoint le centre de formation${x.far?' depuis l’étranger':''}.`);S.modal=signWelcome(x.p,'youth',x.fee,x.rival!=null&&false?x.rival:null)}
  else{cashIn('Ventes de joueurs',Math.round(x.fee*.8));news(`${x.p.n} décline votre proposition${x.rival!=null?' et choisit '+cname(x.rival):''}. La prime d’engagement vous est rendue, moins les frais.`)}}
// contrat stagiaire : protège le jeune des grands clubs
function ytStag(id){const p=byId(S.acad.y,id);if(!p||p.stag||p.age<16)return;if(!pay(20e3,'Achats de joueurs'))return;p.stag=1;news(`${p.n} signe un contrat stagiaire : le club est protégé, un départ passera désormais par un transfert.`)}
// pillage par les grands clubs, chaque mois
function ytPoach(){const Y=S.yt;S.acad.y.forEach(p=>{if(p.age<16||p.pot<74||Y.offs.some(o=>o.pid===p.id))return;const club=clubPick(Math.max(ME().s+6,80),94);
  if(!p.stag){if(Math.random()<.07*(1-.18*ytL('ecole'))*(p.pot>=82?1.6:1)*ytPoachF(p)){const yrs=Math.max(1,S.year-(p.ay||S.year)+1),ind=Math.round(ytTC()*yrs);S.acad.y=S.acad.y.filter(x=>x!==p);cashIn('Indemnités de formation',ind);Y.alum.push({n:p.n,v:pval({...p,ct:3}),age:p.age,a0:p.age,yrs,club});news(`${p.n} (${p.age} ans), sans contrat stagiaire, part pour ${cname(club)}. Vous touchez seulement l’indemnité de formation : ${eur(ind)}.`)}}
  else if(Math.random()<.05)Y.offs.push({id:S.uid++,pid:p.id,club,amt:Math.round(pval({...p,ct:3})*R(1.2,2.2)/1e4)*1e4,exp:4})})}
function ytAccept(id){const Y=S.yt,o=Y.offs.find(x=>x.id===id);if(!o)return;const p=byId(S.acad.y,o.pid);Y.offs=Y.offs.filter(x=>x!==o);if(!p)return;
  S.acad.y=S.acad.y.filter(x=>x!==p);cashIn('Ventes de joueurs',o.amt);S.fy.profit+=o.amt;S.fy.sale+=o.amt;Y.alum.push({n:p.n,v:o.amt,age:p.age,a0:p.age,yrs:Math.max(1,S.year-(p.ay||S.year)+1),club:o.club});news(`${p.n} est transféré à ${cname(o.club)} pour ${eur(o.amt)}.`)}
// départ d'un joueur formé au club (vente ou clause) : suivi pour le mécanisme de solidarité
function ytLeft(p,fee,club){if(p.hg&&S.yt)S.yt.alum.push({n:p.n,v:fee||pval(p),age:p.age,a0:p.age,yrs:Math.max(1,S.year-(p.ay||S.year)+1),club})}
// part de solidarité FIFA : 0,25 % par saison de 12 à 15 ans, 0,5 % de 16 à 23 ans (5 % au total)
const solPct=a=>{let s=0;for(let y=Math.max(12,a.a0-a.yrs);y<Math.min(24,a.a0);y++)s+=y<16?.0025:.005;return Math.max(s,.005)};
// équipes de jeunes : championnat U19, coupe nationale, Youth League
function ytTeam(){const b=[...S.acad.y].sort((a,c)=>c.ovr-a.ovr).slice(0,11).map(p=>p.ovr);while(b.length<11)b.push(38);return b.reduce((a,c)=>a+c,0)/11+ytL('enc')}
// solidarité sur les reventes d'anciens jeunes, aide de la ligue, en début de saison
function ytNewSeason(){const Y=S.yt;let tot=0;const msg=[];Y.alum.forEach(a=>{a.age++;if(Math.random()<.2&&a.age<=31){const fee=Math.round(a.v*R(.7,2.2)/1e4)*1e4,s=Math.round(fee*solPct(a));a.v=fee;tot+=s;msg.push(`${a.n} (${eur(fee)})`)}});
  Y.alum=Y.alum.filter(a=>a.age<=31);if(tot){cashIn('Indemnités de formation',tot);news(`Mécanisme de solidarité : transferts de joueurs formés au club, ${msg.join(', ')}. Votre part : ${eur(tot)}.`)}
  Y.pros=[];Y.offs=[];yt2New()}
function ytDaily(){const dt=S.cal[S.day].date,mo=+dt.slice(5,7),j=+dt.slice(8);if(!S.yt)return;
  if(S.cal[S.day].wd===0){S.yt.pros.forEach(x=>x.exp--);S.yt.pros=S.yt.pros.filter(x=>x.exp>0);S.yt.offs.forEach(o=>o.exp--);S.yt.offs=S.yt.offs.filter(o=>o.exp>0&&S.acad.y.some(p=>p.id===o.pid))}
  if(j===1&&mo!==6&&mo!==7){const n0=S.yt.pros.length;ytScout();const n=S.yt.pros.length-n0;if(n>0)news(`Détection : ${n} nouveau${n>1?'x':''} prospect${n>1?'s':''} repéré${n>1?'s':''} par vos recruteurs (onglet Formation).`)}
  if(j===15)ytPoach();yt2Daily()}
function ytWeek(){addW('dep','Centre de formation',ytFac());const a=ytAid();if(a)addW('rec','Aide à la formation',a)}
function ytCentre(){const Y=S.yt,lv=ytLv(),y=[...S.acad.y].sort((a,b)=>b.pot-a.pot),act=S.ven.works.filter(w=>w.k==='yt'),cat=ytCat();
  let h=`<div class="head"><h2>Centre de formation</h2><span class="mut">${CATN[cat]} · ${ytN()} jeunes par promotion · coût ${eur(ytUpkeep())} / sem${ytAid()?' · aide de la ligue '+eur(ytAid())+' / sem':''}</span></div>
  <div class="grid" style="margin-bottom:14px"><div class="card tint"><div class="row"><h3>Classement du centre</h3><span class="tag ${cat?'g':''}">${CATN[cat]}</span></div>
   <div class="mut">Catégorie 3 : terrains et éducateurs au niveau 2. Catégorie 2 : terrains, internat et éducateurs au niveau 3, scolarité au niveau 2. Catégorie 1 : ces installations au niveau 4 et un réseau de détection national.</div>
   <div class="row"><span>Indemnité de formation par saison</span><b>${eur(ytTC())}</b></div><div class="row"><span>Erreur d’estimation des prospects</span><b>± ${ytErr()} pts</b></div><div class="row"><span>Progression des jeunes</span><b>${pc1(ytGrow()/.0037/(.7+.15))}${Y.boost?' (bonus de résultats)':''}</b></div></div>
   <div class="card tint"><h3>Direction</h3><div class="row"><span>${esc(S.staff.dirf.n)}</span><b>${S.staff.dirf.r}</b></div><div class="mut">Le directeur du centre influence le potentiel des promotions. À 20 ans, un jeune non promu quitte le club. Un jeune de 16 ans ou plus sans contrat stagiaire peut partir pour un grand club contre une simple indemnité de formation.</div>
   ${Y.hist.length?`<h3 style="margin-top:10px">Équipes de jeunes</h3>${Y.hist.slice(0,3).map(x=>`<div class="row"><span>${x.y}-${String(x.y+1).slice(2)}</span><b>U19 : ${ord(x.rk)} · ${esc(x.cupn)} : ${x.cup}${x.yl?' · Youth League : '+x.yl:''}</b></div>`).join('')}`:'<div class="mut" style="margin-top:8px">Résultats des U19 (championnat, coupe nationale, Youth League si vous jouez la Ligue des champions) en fin de saison.</div>'}</div></div><div class="grid" style="margin-bottom:14px">`;
  for(const k in YTF){const f=YTF[k],l=Y.f[k],w=act.find(x=>x.a===k),nx=l+1;
    h+=`<div class="card"><div class="row"><h3>${f.n}</h3>${pips(l,f.max)}</div><div class="mut">${f.d}</div><div class="row"><span>Actuellement</span><b>${esc(f.lv(l))}</b></div>
    ${w?`<div class="alert">Chantier : ${w.left} sem. restantes</div>`:nx<=f.max?`<button data-a="work" data-v="yt:${k}" ${S.money<f.cost[nx]?'disabled':''}>${esc(f.lv(nx))} · ${eur(f.cost[nx])} · ${f.wk[nx]} sem.</button>`:'<span class="tag">Niveau maximum</span>'}<div class="mut">Entretien ${eur(f.up*l)} / sem</div></div>`}
  h+='</div>';
  if(Y.offs.length)h+=`<div class="card" style="margin-bottom:14px"><h3>Offres pour vos jeunes</h3>${Y.offs.map(o=>{const p=byId(S.acad.y,o.pid);return p?`<div class="row"><span>${esc(cname(o.club))} propose <b>${eur(o.amt)}</b> pour ${esc(p.n)} (${p.age} ans, ${stars(p)}) · ${o.exp} sem.</span><span style="white-space:nowrap"><button class="sm pri" data-a="ytacc" data-v="${o.id}">Accepter</button> <button class="sm" data-a="ytref" data-v="${o.id}">Refuser</button></span></div>`:''}).join('')}</div>`;
  h+=`<div class="card" style="margin-bottom:14px"><div class="row"><h3>Détection</h3><span class="mut">Nouveaux prospects le 1er de chaque mois · réseau ${YTF.det.lv(ytL('det')).toLowerCase()}</span></div>`+
   (Y.pros.length?`<div class="scroll"><table><thead><tr><th>Poste</th><th>Prospect</th><th class="n">Âge</th><th class="n">Note</th><th class="n">Potentiel estimé</th><th>Concurrence</th><th class="n">Chances</th><th></th></tr></thead><tbody>${Y.pros.map(x=>`<tr><td><span class="pos ${x.p.pos}">${x.p.pos}</span></td><td>${esc(x.p.n)}${x.far?' <span class="tag">étranger</span>':''}</td><td class="n">${x.p.age}</td><td class="n">${x.p.ovr}</td><td class="n">${Math.max(40,x.est-ytErr())}–${Math.min(99,x.est+ytErr())}</td><td>${x.rival!=null?esc(cname(x.rival)):'<span class="mut">aucune</span>'}</td><td class="n">${Math.round(ytChance(x)*100)} %</td><td><button class="sm pri" data-a="ytpro" data-v="${x.id}" ${S.money<x.fee?'disabled':''}>Proposer · ${eur(x.fee)}</button></td></tr>`).join('')}</tbody></table></div><div class="mut">La prime d’engagement est rendue à 80 % si le jeune refuse. Un internat insuffisant (moins de 3) décourage les jeunes venant de l’étranger.</div>`:'<div class="mut">Aucun prospect suivi pour le moment.</div>')+'</div>';
  const tbl=`<p class="mut">Cliquez sur un nom pour ouvrir la fiche du jeune : caractère, rôle, évolution, rapport du directeur du centre.</p><div class="scroll"><table><thead><tr><th>Poste</th><th>Jeune</th><th class="n">Âge</th><th class="n">Note</th><th>Potentiel</th><th>Caractère</th><th>Contrat</th><th class="n">Valeur</th><th></th></tr></thead><tbody>`+
  (y.map(p=>{ytE(p);return `<tr><td><span class="pos ${p.pos}">${p.pos}</span></td><td><a href="#" data-a="yfiche" data-v="${p.id}">${esc(p.n)}</a>${p.yinj>0?` <span class="tag r">indispo ${p.yinj} j</span>`:''}${p.sel?' <span class="tag g">international</span>':''}<br><span class="mut">${esc(p.role)}</span></td><td class="n">${p.age}</td><td class="n"><b>${p.ovr}</b></td><td><span class="stars">${stars(p)}</span> <span class="mut">${p.pot}</span></td><td class="mut">${p.tr.map(t=>YTR[t].n).join(', ')}</td><td>${p.stag?'<span class="tag g">stagiaire</span>':p.age>=16?`<button class="sm" data-a="ytstag" data-v="${p.id}" ${S.money<20e3?'disabled':''}>Stagiaire · 20 k€</button>`:'<span class="mut">aspirant</span>'}</td><td class="n">${eur(pval({...p,ct:3}))}</td><td style="white-space:nowrap">${p.stag&&p.age>=17?`<button class="sm" data-a="loanm" data-v="${p.id}" ${winOpen()?'':'disabled'}>Prêter</button> `:''}<button class="sm pri" data-a="prom" data-v="${p.id}" ${S.squad.length>=65?'disabled':''}>Contrat pro</button> <button class="sm" data-a="rel" data-v="${p.id}">Libérer</button></td></tr>`}).join('')||'<tr><td colspan="9" class="mut">Aucun jeune pour l’instant : la prochaine promotion arrive à la reprise.</td></tr>')+'</tbody></table></div>';
  if(Y.alum.length)h+=`<p class="mut">Joueurs formés au club suivis pour le mécanisme de solidarité FIFA (jusqu’à 5 % de chaque transfert futur) : ${Y.alum.slice(-8).map(a=>esc(a.n)).join(', ')}.</p>`;
  return {h,tbl}}

// ---------- centre de formation (suite) : fiches des jeunes, équipes U17/U19 en saison, vie du centre ----------
let fv='centre';
const YTR={trav:{n:'Travailleur',d:'Reste après les séances : progresse plus vite.',g:1.15},brut:{n:'Talent brut',d:'Des gestes rares, mais irrégulier.',g:1.05},tete:{n:'Tête brûlée',d:'Caractère explosif : écarts de conduite possibles.',g:.95},
 lead:{n:'Leader',d:'Capitaine naturel : son équipe joue mieux.',g:1},frag:{n:'Fragile',d:'Corps encore frêle : blessures de croissance plus fréquentes.',g:1},acier:{n:'Mental d’acier',d:'Se transcende dans les grands matchs.',g:1},
 cas:{n:'Attaché au club',d:'Né dans la région, il rêve de ce maillot : les grands clubs ont du mal à l’attirer.',g:1,po:.5},merc:{n:'Courtisé',d:'Son entourage écoute les agents : risque de départ plus élevé.',g:1,po:1.7},prec:{n:'Précoce',d:'Déjà mûr physiquement : progresse vite avant 17 ans.',g:1}};
const ROLES_Y={G:['Gardien libéro','Gardien sur sa ligne'],D:['Défenseur central','Latéral offensif','Stoppeur'],M:['Sentinelle','Meneur de jeu','Box-to-box','Milieu offensif'],A:['Avant-centre','Ailier','Renard des surfaces','Faux neuf']};
function ytE(p){if(p.tr)return p;const k=Object.keys(YTR);p.tr=[pick(k)];if(Math.random()<.45){const b=pick(k.filter(x=>x!==p.tr[0]&&!(x==='cas'&&p.tr[0]==='merc')&&!(x==='merc'&&p.tr[0]==='cas')));p.tr.push(b)}
  p.role=pick(ROLES_Y[p.pos]);p.hh=p.hh||[p.ovr];p.yg=p.yg||0;p.yap=p.yap||0;p.sel=p.sel||0;return p}
const hasT=(p,t)=>p.tr&&p.tr.includes(t);
// facteur de progression individuel : traits, blessure de croissance ou suspension, sélection nationale
function ypF(p){ytE(p);if(p.yinj>0)return 0;let f=p.tr.reduce((a,t)=>a*YTR[t].g,1);if(hasT(p,'prec')&&p.age<=16)f*=1.12;if(p.selB>0)f*=1.2;return f}
const ytPoachF=p=>(p.tr||[]).reduce((a,t)=>a*(YTR[t].po||1),1)*(p.agent?2:1);
// ----- équipes de jeunes -----
const U19=()=>S.acad.y.filter(p=>p.age>=17&&!(p.yinj>0)),U17=()=>S.acad.y.filter(p=>p.age<=16&&!(p.yinj>0));
function uStr(g,fill){const pl=[...g].sort((a,b)=>b.ovr-a.ovr).slice(0,11),b=pl.map(p=>p.ovr);while(b.length<11)b.push(fill);return {pl,s:b.reduce((a,c)=>a+c,0)/11+ytL('enc')*.3+(pl.some(p=>hasT(p,'lead'))?1.5:0)}}
const F19=()=>uOpp()-3+ytL('enc')*.6,F17=()=>uOpp()-7+ytL('enc')*.6;
const uOpp=()=>{const C=ME();return 41+[4,2,0][C.d]+3*cstr(C.c)};
function rrPairs(n,r){const leg=r>=n-1,q=r%(n-1),rot=[...Array(n-1).keys()].map(x=>x+1),arr=[0,...rot.slice(q),...rot.slice(0,q)],out=[];for(let i=0;i<n/2;i++){let p=[arr[i],arr[n-1-i]];if(!!(i===0&&q%2)!==leg)p=[p[1],p[0]];out.push(p)}return out}
function uLeague(cat){const C=ME(),pool=S.clubs.map((c,i)=>i).filter(i=>i!==S.me&&S.clubs[i].c===C.c).sort((a,b)=>S.clubs[b].s-S.clubs[a].s).slice(0,30);shuf(pool);const base=uOpp()-(cat==='u17'?4:0);
  const teams=[{n:ME().n+' '+cat.toUpperCase(),me:1}];pool.slice(0,13).forEach(i=>teams.push({n:S.clubs[i].n+' '+cat.toUpperCase(),s:Math.round((base+(S.clubs[i].s-60)*.12+gauss()*3)*10)/10}));
  while(teams.length<14)teams.push({n:'Sélection régionale '+teams.length,s:base-2});const tab={};teams.forEach((t,i)=>tab[i]={pj:0,g:0,nu:0,p:0,bp:0,bc:0,pts:0});return {teams,tab,games:[]}}
function yt2Init(){const Y=S.yt;Y.u={u19:uLeague('u19'),u17:uLeague('u17'),cup:{r:0,out:null,res:[]},yl:null};Y.log=Y.log||[];Y.ev=Y.ev||{};S.acad.y.forEach(p=>{ytE(p);p.yg=0;p.yap=0})}
function uScorers(pl,n){const out=[];for(let k=0;k<n;k++){const w=pl.map(p=>({p,w:{A:5,M:3,D:1,G:.05}[p.pos]*(1+(p.ovr-35)/30)}));const t=w.reduce((a,x)=>a+x.w,0);let r=Math.random()*t,s=null;for(const x of w){r-=x.w;if(r<=0){s=x.p;break}}if(s){s.yg++;out.push(s.n)}else out.push('un jeune du groupe')}return out}
function uRec(T,i,j,x,y){const A=T[i],B=T[j];A.pj++;B.pj++;A.bp+=x;A.bc+=y;B.bp+=y;B.bc+=x;if(x>y){A.g++;B.p++;A.pts+=3}else if(x<y){B.g++;A.p++;B.pts+=3}else{A.nu++;B.nu++;A.pts++;B.pts++}}
const uTable=L=>Object.keys(L.tab).map(Number).sort((a,b)=>{const A=L.tab[a],B=L.tab[b];return B.pts-A.pts||(B.bp-B.bc)-(A.bp-A.bc)||B.bp-A.bp});
function uDay(cat){const L=S.yt.u[cat];if(L.tab[0].pj>=26)return;const {pl,s}=uStr(cat==='u19'?U19():U17(),cat==='u19'?F19():F17());pl.forEach(p=>p.yap++);
  for(const [i,j] of rrPairs(14,L.tab[0].pj)){const si=i===0?s:L.teams[i].s,sj=j===0?s:L.teams[j].s,[x,y]=resGame(si+.8,sj);uRec(L.tab,i,j,x,y);
    if(i===0||j===0){const us=i===0?x:y,th=i===0?y:x;L.games.unshift({n:L.teams[i===0?j:i].n,us,th,home:i===0,sc:uScorers(pl,us)});L.games=L.games.slice(0,6)}}
  pl.forEach(p=>grow(p,.004))}
// coupe nationale U19 (un tour par mois, de décembre à mai) et Youth League
const CUPR=['32es de finale','16es de finale','8es de finale','quarts de finale','demi-finale','finale'];
function koGame(me,opp,pl){let [x,y]=resGame(me,opp);let tab='';if(x===y){const a=pl.some(p=>hasT(p,'acier'))?.6:.5;tab=Math.random()<a?'w':'l'}return {x,y,tab,win:x>y||tab==='w'}}
function uCup(){const U=S.yt.u,K=U.cup;if(K.out!=null||K.r>=6)return;const {pl,s}=uStr(U19(),F19()),acier=pl.filter(p=>hasT(p,'acier')).length*.8,oc=pick(S.clubs.map((c,i)=>i).filter(i=>i!==S.me&&S.clubs[i].c===ME().c)),opp=uOpp()+K.r*1.6+gauss()*2,g=koGame(s+acier+(Math.random()<.5?.8:0),opp,pl),sc=uScorers(pl,g.x);
  const line=`${CUPR[K.r]} : ${ME().n} U19 ${g.x}-${g.y} ${cname(oc)} U19${g.tab?(g.tab==='w'?', qualifié aux tirs au but':', éliminé aux tirs au but'):''}${sc.length?' ('+sc.join(', ')+')':''}`;K.res.push(line);
  if(g.win){K.r++;if(K.r>=6){K.out='vainqueur';S.pop=cl(S.pop+2,5,100);S.yt.boost=1;finalPop('Coupe nationale U19',line,true)}else news(`Coupe nationale U19, ${line}.`)}
  else{K.out='éliminé en '+CUPR[K.r];if(K.r===5)finalPop('Coupe nationale U19',line,false);else news(`Coupe nationale U19, ${line}.`)}}
const YLR=['8es de finale','quarts de finale','demi-finale','finale'];
function uYL(stage){const U=S.yt.u;if(!S.eu||!S.eu.ucl.ids.includes(S.me))return;if(!U.yl)U.yl={pts:0,pj:0,ko:0,out:null,res:[]};const Y=U.yl;if(Y.out)return;const {pl,s}=uStr(U19(),F19()),acier=pl.filter(p=>hasT(p,'acier')).length*.8,ids=S.eu.ucl.ids.filter(i=>i!==S.me),oc=pick(ids),opp=uOpp()+6+(S.clubs[oc].s-75)*.15+gauss()*2;
  if(stage==='lp'){if(Y.pj>=6)return;const [x,y]=resGame(s+acier,opp),sc=uScorers(pl,x);Y.pj++;Y.pts+=x>y?3:x===y?1:0;const line=`J${Y.pj} : ${ME().n} U19 ${x}-${y} ${cname(oc)} U19${sc.length?' ('+sc.join(', ')+')':''}`;Y.res.push(line);news(`Youth League, ${line}. ${Y.pts} points.`);
    if(Y.pj===6){if(Y.pts>=8)news('Youth League : qualifiés pour les huitièmes de finale !');else{Y.out='éliminé en phase de ligue';news('Youth League : élimination en phase de ligue.')}}return}
  if(Y.pj<6||Y.ko>=4)return;const g=koGame(s+acier,opp+Y.ko*1.5,pl),sc=uScorers(pl,g.x),line=`${YLR[Y.ko]} : ${ME().n} U19 ${g.x}-${g.y} ${cname(oc)} U19${g.tab?(g.tab==='w'?', qualifié aux tirs au but':', éliminé aux tirs au but'):''}${sc.length?' ('+sc.join(', ')+')':''}`;Y.res.push(line);
  if(g.win){Y.ko++;if(Y.ko>=4){Y.out='vainqueur';S.pop=cl(S.pop+3,5,100);S.yt.boost=1;finalPop('Youth League',line,true)}else news(`Youth League, ${line}.`)}else{Y.out='éliminé en '+YLR[Y.ko];if(Y.ko===3)finalPop('Youth League',line,false);else news(`Youth League, ${line}.`)}}
function finalPop(comp,line,win){news(`${comp}, ${line}.${win?' Le trophée revient au centre de formation !':''}`);ylog(`${comp} : ${win?'victoire en finale':'finale perdue'}.`);if(!S.modal)S.modal={type:'yfinal',comp,line,win}}
function ylog(t){S.yt.log.unshift({d:S.cal[S.day].date,t});S.yt.log=S.yt.log.slice(0,30)}
// ----- vie du centre : événements -----
function yEvent(){const Y=S.yt,ys=S.acad.y;if(!ys.length||S.modal)return;const c=[];
  const far=ys.filter(p=>p.age<=16);if(far.length)c.push(['home',pick(far)]);
  const pep=ys.filter(p=>p.pot>=74&&!p.stag&&!p.agent);if(pep.length)c.push(['agent',pick(pep)]);
  const tb=ys.filter(p=>hasT(p,'tete'));if(tb.length)c.push(['disc',pick(tb)],['disc',pick(tb)]);
  const fr=ys.filter(p=>!(p.yinj>0));if(fr.length)c.push(['croiss',pick(fr.filter(p=>hasT(p,'frag')).concat(fr))]);
  const old=ys.filter(p=>p.age>=18&&p.ovr>=lgMean(ME().c,ME().d)-14);if(old.length)c.push(['chance',pick(old)]);
  if(!c.length)return;const [k,p]=pick(c);const E=YEV[k];S.modal={type:'yev',k,pid:p.id,t:E.t(p),opts:E.o(p)}}
const YEV={
 home:{t:p=>`${p.n} (${p.age} ans) a le mal du pays. Les éducateurs le trouvent éteint depuis quelques semaines et ses résultats scolaires chutent.`,o:p=>['Faire venir sa famille quelques jours (15 k€)','Lui accorder un retour chez lui le week-end','Ne rien changer']},
 agent:{t:p=>`Un agent tourne autour de ${p.n} (${stars(p)}). Il promet à la famille un grand club étranger dès cet été.`,o:p=>[p.age>=16?'Lui proposer tout de suite un contrat stagiaire (20 k€)':'Rencontrer la famille avec le directeur du centre','Interdire l’accès du centre à l’agent','Laisser faire']},
 disc:{t:p=>`${p.n} s’est battu avec un coéquipier à l’internat. Le directeur du centre attend votre décision.`,o:p=>['Sanction : exclu des matchs pendant deux semaines','Une discussion à trois avec l’éducateur','Fermer les yeux']},
 croiss:{t:p=>`${p.n} souffre d’une blessure de croissance au genou. Le médecin recommande du repos, l’éducateur voudrait le garder pour la coupe.`,o:p=>['Repos complet (six semaines)','Soins et reprise rapide (trois semaines)']},
 chance:{t:p=>`${p.n} (${p.age} ans, note ${p.ovr}) demande à vous voir : il veut savoir s’il a un avenir chez les pros.`,o:p=>['Lui offrir un contrat professionnel','L’intégrer aux entraînements des pros quelques semaines','Lui demander d’être patient']}};
function yevDo(i){const M=S.modal;if(!M||M.type!=='yev')return;S.modal=null;const p=byId(S.acad.y,M.pid);if(!p)return;let r='';
  if(M.k==='home'){if(i===0){if(!pay(15e3,'Divers'))return;r=`${p.n} retrouve le sourire après la visite de sa famille.`}else if(i===1){r=Math.random()<.75?`Les retours chez lui font du bien à ${p.n}.`:leave(p,'préfère finalement rentrer chez lui')}else r=Math.random()<.5?leave(p,'quitte le centre, rattrapé par le mal du pays'):`${p.n} s’accroche, mais reste fragile.`}
  if(M.k==='agent'){if(i===0){if(p.age>=16){if(!pay(20e3,'Achats de joueurs'))return;p.stag=1;r=`${p.n} signe son contrat stagiaire : l’agent repart les mains vides.`}else{p.agent=0;if(!p.tr.includes('cas')&&Math.random()<.5)p.tr.push('cas');r=`La famille de ${p.n} est rassurée par le projet du club.`}}else if(i===1){r=Math.random()<.7?`L’agent est éconduit. ${p.n} reste concentré.`:(p.agent=1,`L’agent continue de contacter la famille de ${p.n} en dehors du centre.`)}else{p.agent=1;r=`L’agent a désormais l’oreille de la famille de ${p.n}. Un départ devient plus probable.`}}
  if(M.k==='disc'){if(i===0){p.yinj=14;if(Math.random()<.5)p.tr=p.tr.filter(t=>t!=='tete');r=`${p.n} est suspendu deux semaines par le centre.`+(hasT(p,'tete')?'':' La leçon semble retenue.')}else if(i===1){r=Math.random()<.5?(p.tr=p.tr.filter(t=>t!=='tete'),`La discussion porte ses fruits : ${p.n} s’excuse.`):`${p.n} promet de se calmer, sans convaincre.`}else{S.yt.boost=0;r='Le reste du groupe n’a pas compris votre indulgence : l’ambiance du centre se dégrade.'}}
  if(M.k==='croiss'){if(i===0){p.yinj=42;r=`${p.n} est mis au repos complet.`}else{p.yinj=21;if(Math.random()<.25){p.pot=Math.max(p.ovr,p.pot-3);r=`${p.n} reprend trop tôt : la douleur persiste et freine sa progression.`}else r=`${p.n} reprend sans séquelles.`}}
  if(M.k==='chance'){if(i===0){if(S.squad.length>=65){toast('Effectif complet.');return}delete p.youth;delete p.stag;delete p.ry;p.ct=3;p.w=Math.max(600,wageFor(p));S.acad.y=S.acad.y.filter(x=>x!==p);S.squad.push(p);r=`${p.n} signe son premier contrat professionnel.`}else if(i===1){p.selB=28;r=`${p.n} s’entraîne avec les pros : il progresse au contact du groupe.`}else r=Math.random()<.65?`${p.n} accepte d’attendre son heure.`:leave(p,'refuse d’attendre et quitte le club libre')}
  news(r);ylog(r)}
function leave(p,why){S.acad.y=S.acad.y.filter(x=>x!==p);return `${p.n} ${why}.`}
function yOpen(){const Y=S.yt;if(Y.open===S.year)return;if(!pay(15e3,'Divers'))return;Y.open=S.year;S.pop=cl(S.pop+1,5,100);ytScout();const r=`Journée portes ouvertes au centre de formation : 3 000 visiteurs, des familles conquises et de nouveaux prospects repérés.`;news(r);ylog(r)}
function yTourn(ok){const M=S.modal;S.modal=null;if(!ok){ylog('Invitation au tournoi international déclinée.');return}if(!pay(40e3,'Divers'))return;const {pl,s}=uStr(U17(),F17());let r=0;for(;r<4;r++)if(Math.random()>cl(.5+(s-(uOpp()+r*1.5))*.06,.1,.9))break;
  const RS=['éliminé en phase de groupes','éliminé en quarts de finale','éliminé en demi-finale','finaliste','vainqueur'],res=RS[r];S.pop=cl(S.pop+(r>=4?1.5:r>=2?.5:0),5,100);
  if(r>=2){ytScout();S.yt.pros.forEach(x=>{if(!x.far&&Math.random()<.5)x.far=true})}const best=pl.sort((a,b)=>b.ovr-a.ovr)[0];
  const t=`Tournoi international de Pâques (U17) : ${res}.${best?' '+best.n+' est remarqué par les observateurs.':''}${r>=2?' Le parcours attire l’attention de jeunes étrangers.':''}`;news(t);ylog(t)}
function yt2Daily(){const Y=S.yt;if(!Y.u)yt2Init();const dt=S.cal[S.day].date,mo=+dt.slice(5,7),j=+dt.slice(8),wd=S.cal[S.day].wd;
  S.acad.y.forEach(p=>{ytE(p);if(p.yinj>0)p.yinj--;if(p.selB>0)p.selB--;if(j===1){p.hh.push(p.ovr);p.hh=p.hh.slice(-24)}});
  if(S.cal[S.day].ev.some(e=>e.t==='L')){uDay('u19');uDay('u17')}
  if(j===12&&(mo===12||mo<=5))uCup();
  if((j===5||j===20)&&mo>=10&&mo<=12)uYL('lp');if(j===10&&mo>=2&&mo<=5)uYL('ko');
  // sélections nationales de jeunes
  if(j===8&&(mo===9||mo===11||mo===3))S.acad.y.forEach(p=>{if(p.ovr>=38+p.age*.6+(5-ytL('enc'))&&p.pot>=72&&Math.random()<.5){p.sel++;p.selB=21;const t=`${p.n} est appelé en équipe nationale ${p.age<=16?'U17':'U19'}${p.sel>1?' ('+p.sel+'e sélection)':''}.`;news(t);ylog(t)}});
  if(mo===3&&j===15&&!S.modal)S.modal={type:'ytour'};
  if(wd===0&&Math.random()<.13&&mo!==6&&mo!==7)yEvent()}
// bilan de fin de saison des équipes de jeunes (remplace le tirage de fin de saison)
function ytSeason(){const Y=S.yt;if(!Y.u)return;const U=Y.u,r19=uTable(U.u19).indexOf(0)+1,r17=uTable(U.u17).indexOf(0)+1,cup=U.cup.out||'en cours',yl=U.yl?U.yl.out||'en cours':null;
  const top=[...S.acad.y].sort((a,b)=>b.yg-a.yg)[0];const h={y:S.year,rk:r19,rk17:r17,cup,cupn:'coupe nationale des moins de 19 ans',yl,top:top&&top.yg?`${top.n} (${top.yg} buts)`:null};Y.hist=[h,...Y.hist].slice(0,8);
  if(r19<=3)Y.boost=1;S.pop=cl(S.pop+(r19===1?1.5:0),5,100);
  news(`Équipes de jeunes : U19 ${ord(r19)}, U17 ${ord(r17)} de leur championnat. Coupe nationale U19 : ${cup}.`+(yl?` Youth League : ${yl}.`:'')+(h.top?` Meilleur buteur du centre : ${h.top}.`:''))}
function yt2New(){if(!S.yt)return;yt2Init();S.yt.boost=S.yt.boost||0}
// ----- vues -----
function spark(a){if(!a||a.length<2)return '<span class="mut">Pas encore d’historique (relevé le 1er de chaque mois).</span>';const mn=Math.min(...a)-2,mx=Math.max(...a)+2,w=260,h=60,pts=a.map((v,i)=>`${(i/(a.length-1)*w).toFixed(1)},${(h-(v-mn)/(mx-mn)*h).toFixed(1)}`).join(' ');
  return `<svg viewBox="0 0 ${w} ${h+14}" width="100%" style="max-width:${w}px" role="img" aria-label="Évolution de la note : de ${a[0]} à ${a[a.length-1]}"><polyline points="${pts}" fill="none" stroke="#1f7a4a" stroke-width="2.5"/><text x="0" y="${h+12}" font-size="10" fill="#6b7a72">${a[0]}</text><text x="${w}" y="${h+12}" font-size="10" text-anchor="end" fill="#1f7a4a">${a[a.length-1]}</text></svg>`}
function coachRep(p){const gap=p.pot-p.ovr,d=S.staff.dirf.r,err=Math.max(1,Math.round((90-d)/10)),gr=p.hh.length>1?p.hh[p.hh.length-1]-p.hh[Math.max(0,p.hh.length-7)]:0;
  const pro=[...S.squad].filter(x=>x.pos===p.pos).sort((a,b)=>Math.abs(a.ovr-p.pot)-Math.abs(b.ovr-p.pot))[0];
  const t=[p.pot>=82?'Un talent rare, de ceux qu’un centre voit passer une fois tous les dix ans.':p.pot>=74?'Il a les qualités pour faire une vraie carrière professionnelle.':p.pot>=64?'Un bon joueur en devenir, qui devra beaucoup travailler.':'Il lui manque encore beaucoup pour le haut niveau.',
    gr>=3?'Il a beaucoup progressé ces derniers mois.':gr<=0&&p.hh.length>3?'Sa progression marque le pas.':'',hasT(p,'tete')?'Son comportement nous inquiète.':hasT(p,'trav')?'Toujours le premier arrivé, le dernier parti.':'',
    pro?`À terme, il pourrait atteindre le niveau de ${pro.n} (${pro.ovr}).`:''].filter(Boolean).join(' ');
  return {t,err}}
function yFiche(p){ytE(p);const r=coachRep(p);return `<div class="dlg"><div class="hd"><div class="row"><h2 style="margin:0">${esc(p.n)}</h2><span class="pos ${p.pos}">${p.pos}</span></div><div class="mut">${p.age} ans · ${esc(p.role)} · ${p.stag?'contrat stagiaire':p.age>=16?'aspirant (sans contrat stagiaire)':'aspirant'} · au club depuis ${p.ay||S.year}</div></div><div class="bd">
  <div class="grid"><div class="card tint"><div class="row"><span>Note actuelle</span><b>${p.ovr}</b></div><div class="row"><span>Potentiel</span><b><span class="stars">${stars(p)}</span> ${p.pot}</b></div><div class="row"><span>Valeur</span><b>${eur(pval({...p,ct:3}))}</b></div>
   <div class="row"><span>Saison : matchs / buts</span><b>${p.yap||0} / ${p.yg||0}</b></div><div class="row"><span>Sélections nationales</span><b>${p.sel||0}</b></div>${p.yinj>0?`<div class="alert">Indisponible ${p.yinj} j</div>`:''}${p.agent?'<div class="mut">Un agent est en contact avec sa famille.</div>':''}</div>
   <div class="card tint"><h3>Évolution de la note</h3>${spark(p.hh)}</div></div>
  <div class="card"><h3>Caractère</h3>${p.tr.map(t=>`<div class="row"><b>${YTR[t].n}</b><span class="mut" style="text-align:right">${YTR[t].d}</span></div>`).join('')}</div>
  <div class="card"><h3>Rapport du directeur du centre</h3><div class="mut">${esc(S.staff.dirf.n)}</div><div style="font-style:italic">« ${esc(r.t)} »</div><div class="mut">Précision de l’évaluation : ± ${r.err} pts sur le potentiel (selon la note du directeur du centre).</div></div>
  <button data-a="mclose">Fermer</button></div></div>`}
function yEvView(M){return `<div class="dlg"><div class="hd"><div style="letter-spacing:.15em;font-size:.8rem;opacity:.8">VIE DU CENTRE</div><h2 style="margin:4px 0 0">Une décision à prendre</h2></div><div class="bd"><p>${esc(M.t)}</p>${M.opts.map((o,i)=>`<button ${i===0?'class="pri"':''} data-a="yevc" data-v="${i}">${esc(o)}</button>`).join('')}</div></div>`}
function yFinalView(M){return `<div class="dlg"><div class="hd" style="text-align:center"><div style="letter-spacing:.2em;font-size:.8rem;opacity:.8">FINALE · ${esc(M.comp).toUpperCase()}</div><h2 style="margin:6px 0">${M.win?'Victoire des jeunes !':'Défaite en finale'}</h2></div><div class="bd"><p style="text-align:center"><b>${esc(M.line)}</b></p><p class="mut" style="text-align:center">${M.win?'Les joueurs du centre fêtent le trophée devant leurs familles. Toute l’académie en sort grandie : progression accrue la saison prochaine.':'Une belle aventure malgré tout : les jeunes ont pris de l’expérience.'}</p><button class="pri" data-a="mclose">Continuer</button></div></div>`}
function yTourView(){return `<div class="dlg"><div class="hd"><div style="letter-spacing:.15em;font-size:.8rem;opacity:.8">INVITATION</div><h2 style="margin:4px 0 0">Tournoi international de Pâques</h2></div><div class="bd"><p>Vos U17 sont invités à un tournoi réunissant des académies de toute l’Europe. Frais de voyage et d’hébergement : 40 k€. Un bon parcours fait connaître le centre et attire des prospects étrangers.</p><button class="pri" data-a="ytour" data-v="1" ${S.money<40e3?'disabled':''}>Accepter · 40 k€</button><button data-a="ytour" data-v="0">Décliner</button></div></div>`}
function uLeagueCard(cat,L){const t=uTable(L);return `<div class="card"><div class="row"><h3>Championnat ${cat.toUpperCase()}</h3><span class="mut">${L.tab[0].pj}/26 journées</span></div><div class="scroll"><table><thead><tr><th class="n">#</th><th>Équipe</th><th class="n">J</th><th class="n">Diff.</th><th class="n">Pts</th></tr></thead><tbody>${t.map((i,k)=>{const x=L.tab[i];return `<tr style="${i===0?'font-weight:700;background:#eef6ee':''}"><td class="n">${k+1}</td><td>${esc(L.teams[i].n)}</td><td class="n">${x.pj}</td><td class="n">${x.bp-x.bc>0?'+':''}${x.bp-x.bc}</td><td class="n">${x.pts}</td></tr>`}).join('')}</tbody></table></div>
  ${L.games.length?`<h3 style="margin-top:8px">Derniers matchs</h3>${L.games.map(g=>`<div class="row"><span>${g.home?'Dom.':'Ext.'} · ${esc(g.n)}${g.sc.length?`<br><span class="mut">${esc(g.sc.join(', '))}</span>`:''}</span><b>${g.us} – ${g.th}</b></div>`).join('')}`:''}</div>`}
function ytTeamsView(){const Y=S.yt,U=Y.u,sc=[...S.acad.y].filter(p=>p.yg).sort((a,b)=>b.yg-a.yg).slice(0,8),s19=uStr(U19(),F19()).s,s17=uStr(U17(),F17()).s;
  return `<div class="grid" style="margin-bottom:14px"><div class="card tint"><h3>Effectifs</h3><div class="row"><span>U19 (17 ans et plus)</span><b>${U19().length} joueurs · force ${s19.toFixed(1)}</b></div><div class="row"><span>U17 (16 ans et moins)</span><b>${U17().length} joueurs · force ${s17.toFixed(1)}</b></div><div class="mut">Les postes vides sont tenus par des joueurs amateurs, plus faibles. Les éducateurs et les leaders renforcent l’équipe.</div>
   <h3 style="margin-top:8px">Meilleurs buteurs</h3>${sc.length?sc.map(p=>`<div class="row"><span>${esc(p.n)} <span class="mut">${p.pos} · ${p.age} ans</span></span><b>${p.yg} but${p.yg>1?'s':''}</b></div>`).join(''):'<span class="mut">Aucun but pour l’instant.</span>'}</div>
   <div class="card tint"><h3>Coupe nationale U19</h3><div class="mut">Un tour par mois, de décembre à mai.</div>${U.cup.res.map(l=>`<div>${esc(l)}</div>`).join('')||'<span class="mut">Entrée en lice en décembre (32es de finale).</span>'}<b>${U.cup.out?esc(U.cup.out):''}</b>
   <h3 style="margin-top:8px">Youth League</h3>${U.yl?U.yl.res.map(l=>`<div>${esc(l)}</div>`).join('')+`<div class="row"><span>Phase de ligue</span><b>${U.yl.pts} pts en ${U.yl.pj} matchs</b></div><b>${U.yl.out?esc(U.yl.out):''}</b>`:'<span class="mut">Réservée aux clubs qui jouent la Ligue des champions : 6 matchs d’octobre à décembre, puis élimination directe de février à mai (8 points pour se qualifier).</span>'}
   ${Y.hist.length?`<h3 style="margin-top:8px">Palmarès récent</h3>${Y.hist.slice(0,4).map(x=>`<div class="row"><span>${x.y}-${String(x.y+1).slice(2)}</span><b>U19 ${ord(x.rk)}${x.rk17?' · U17 '+ord(x.rk17):''} · coupe : ${esc(x.cup)}${x.yl?' · YL : '+esc(x.yl):''}</b></div>`).join('')}`:''}</div></div>
   <div class="grid">${uLeagueCard('u19',U.u19)}${uLeagueCard('u17',U.u17)}</div>`}
function ytLifeView(){const Y=S.yt,m=+S.cal[S.day].date.slice(5,7),sel=S.acad.y.filter(p=>p.sel);
  return `<div class="grid" style="margin-bottom:14px"><div class="card tint"><h3>Journée portes ouvertes</h3><div class="mut">Une fois par saison, de septembre à novembre : les familles de la région découvrent le centre. Popularité +1 et nouveaux prospects repérés.</div><button data-a="yopen" ${Y.open===S.year||m<9||m>11||S.money<15e3?'disabled':''}>${Y.open===S.year?'Déjà organisée cette saison':'Organiser · 15 k€'}</button></div>
   <div class="card tint"><h3>Internationaux</h3>${sel.length?sel.map(p=>`<div class="row"><span>${esc(p.n)} <span class="mut">${p.age} ans</span></span><b>${p.sel} sélection${p.sel>1?'s':''}</b></div>`).join(''):'<span class="mut">Aucun jeune sélectionné. Les appels ont lieu en septembre, novembre et mars.</span>'}</div></div>
  <div class="card"><h3>Journal du centre</h3>${Y.log.length?Y.log.map(l=>`<div class="row"><span class="mut">${l.d.slice(8)}/${l.d.slice(5,7)}</span><span style="flex:1;margin-left:10px">${esc(l.t)}</span></div>`).join(''):'<span class="mut">Les événements de la vie du centre (mal du pays, agents, écarts de conduite, blessures de croissance, sélections, tournois) apparaîtront ici.</span>'}</div>`}
function ytView(){if(!S.yt.u)yt2Init();const {h,tbl}=ytCentre(),e=h.indexOf('</div>')+6,ev=S.yt.log.length;
  const tabs=[['centre','Installations et détection'],['jeunes',`Jeunes (${S.acad.y.length})`],['equipes','Équipes U17 / U19'],['vie','Vie du centre']];
  const bar=`<div class="presets" style="margin-bottom:14px">${tabs.map(([k,n])=>`<button class="sm ${fv===k?'pri':''}" data-a="fv" data-v="${k}">${n}</button>`).join('')}</div>`;
  return h.slice(0,e)+bar+(fv==='centre'?h.slice(e):fv==='jeunes'?tbl:fv==='equipes'?ytTeamsView():ytLifeView())}

// ---------- équipe réserve : championnat amateur, temps de jeu, progression des jeunes ----------
const RESN=['Division régionale','Division fédérale 2','Division fédérale 1'];
const RESC=[5000,9000,14000];
function resInit(){const C=ME();
  S.res={on:1,tier:[2,1,0][C.d],teams:[],tab:{},games:[],hist:[]};resTeams()}
function resTeams(){const C=ME(),R=S.res,used=new Set(S.clubs.map(c=>c.n)),pool=S.clubs.map((c,i)=>i).filter(i=>i!==S.me&&S.clubs[i].c===C.c);shuf(pool);
  const base=44+R.tier*3+2*cstr(C.c);R.teams=[{n:ME().n+' B',me:1,s:0}];
  for(let i=0;i<15;i++){const b=i<6&&pool[i]!=null;R.teams.push({n:b?S.clubs[pool[i]].n+' B':clubName(CO[C.c].l,used),s:Math.round((base+(b?2:0)+gauss()*3.5)*10)/10})}
  R.tab={};R.teams.forEach((t,i)=>R.tab[i]={pj:0,g:0,nu:0,p:0,bp:0,bc:0,pts:0});R.games=[]}
const resPl=()=>[...S.squad.filter(p=>p.res&&!p.inj),...S.acad.y.filter(p=>p.ry)];
function resStr(){const pl=resPl().map(p=>p.ovr).sort((a,b)=>b-a).slice(0,11),am=44+S.res.tier*2;while(pl.length<11)pl.push(am);return pl.reduce((a,c)=>a+c,0)/11+(S.staff.adj.r-50)*.03}
function resGame(a,b){const d=(a-b)*.06;return [pois(1.35*Math.exp(d)),pois(1.35*Math.exp(-d))]}
function resRec(i,j,x,y){const T=S.res.tab,A=T[i],B=T[j];A.pj++;B.pj++;A.bp+=x;A.bc+=y;B.bp+=y;B.bc+=x;if(x>y){A.g++;B.p++;A.pts+=3}else if(x<y){B.g++;A.p++;B.pts+=3}else{A.nu++;B.nu++;A.pts++;B.pts++}}
const resTable=()=>Object.keys(S.res.tab).map(Number).sort((a,b)=>{const A=S.res.tab[a],B=S.res.tab[b];return B.pts-A.pts||(B.bp-B.bc)-(A.bp-A.bc)||B.bp-A.bp});
// un match de réserve à chaque journée de championnat de l'équipe première, 30 journées
// calendrier aller-retour par la méthode du cercle
function resPairs(r){const n=16,leg=r>=n-1,q=r%(n-1),rot=[...Array(n-1).keys()].map(x=>x+1),arr=[0,...rot.slice(q),...rot.slice(0,q)],out=[];for(let i=0;i<n/2;i++){let p=[arr[i],arr[n-1-i]];if((i===0&&q%2)||leg)p=[p[1],p[0]];if(i===0&&q%2&&leg)p=[p[1],p[0]];out.push(p)}return out}
function resDay(){const R=S.res;if(!R||!R.on||R.tab[0].pj>=30)return;
  const me=resStr();for(const [i,j] of resPairs(R.tab[0].pj)){si=i===0?me:R.teams[i].s,sj=j===0?me:R.teams[j].s,[x,y]=resGame(si+1,sj);resRec(i,j,x,y);
    if(i===0||j===0){const opp=i===0?j:i,us=i===0?x:y,th=i===0?y:x,home=i===0;R.games.unshift({n:R.teams[opp].n,us,th,home});R.games=R.games.slice(0,8)}}
  const k=.012*[.8,1,1.2][R.tier];resPl().forEach(p=>grow(p,k*(p.age<=23?1:.35)));
  S.squad.filter(p=>p.res).forEach(p=>{if(Math.random()<.004)injure(p,20,'avec la réserve')})}
function resSeason(){const R=S.res;if(!R||!R.on)return;const t=resTable(),rk=t.indexOf(0)+1,old=R.tier;
  if(rk<=2&&R.tier<2)R.tier++;else if(rk>=14&&R.tier>0)R.tier--;
  R.hist=[{y:S.year,rk,tier:old,mv:R.tier-old},...R.hist].slice(0,6);
  news(`Équipe réserve : ${ord(rk)} de ${RESN[old]}.`+(R.tier>old?` Montée en ${RESN[R.tier]} !`:R.tier<old?` Descente en ${RESN[R.tier]}.`:''))}
function resNewSeason(){if(S.res&&S.res.on)resTeams()}
function resWeek(){if(S.res&&S.res.on)addW('dep','Équipe réserve',RESC[S.res.tier])}
function resToggle(pid,on){const p=S.squad.find(x=>x.id===pid);if(!p)return;
  if(on){const left=S.squad.filter(x=>!x.res&&x!==p);if(left.length<16){toast('Il faut garder au moins 16 joueurs avec l’équipe première.');return}if(p.pos==='G'&&left.filter(x=>x.pos==='G').length<2){toast('Il faut garder au moins deux gardiens avec l’équipe première.');return}if(p.loan){toast('Un joueur prêté ne peut pas jouer en réserve.');return}p.res=1}
  else delete p.res}
function resYouth(pid){const p=byId(S.acad.y,pid);if(!p)return;if(p.ry)delete p.ry;else if(p.age>=16)p.ry=1}
function resClose(){const R=S.res;if(R.on){R.on=0;S.squad.forEach(p=>delete p.res);S.acad.y.forEach(p=>delete p.ry);R.tier=0;news('L’équipe réserve est supprimée. Le club économise ses frais, mais les jeunes et les remplaçants perdent du temps de jeu.')}
  else{const m=+S.cal[S.day].date.slice(5,7);if(m!==7&&m!==6){toast('Une équipe réserve ne peut être inscrite qu’avant la reprise du championnat, en juillet.');return}R.on=1;R.tier=0;resTeams();news(`L’équipe réserve est inscrite en ${RESN[0]}.`)}}
function resView(){const R=S.res;
  if(!R.on)return `<div class="head"><h2>Équipe réserve</h2></div><div class="card"><h3>Pas d’équipe réserve</h3><div class="mut">Sans réserve, les jeunes du centre et les remplaçants ne jouent pas de matchs officiels. Une nouvelle réserve repart en ${RESN[0]} et ne peut être inscrite qu’en juillet.</div><button class="pri" data-a="rclose">Inscrire une équipe réserve · ${eur(RESC[0])} / sem</button></div>`;
  const t=resTable(),pl=resPl(),str=resStr(),cand=S.squad.filter(p=>!p.res&&!p.loan).sort((a,b)=>a.ovr-b.ovr),yc=S.acad.y.filter(p=>p.age>=16);
  let h=`<div class="head"><h2>Équipe réserve</h2><span class="mut">${RESN[R.tier]} · ${R.tab[0].pj}/30 journées · coût ${eur(RESC[R.tier])} / sem</span></div>
  <div class="grid" style="margin-bottom:14px"><div class="card tint"><h3>Rôle de la réserve</h3><div class="mut">Un match par journée de championnat. Les joueurs de 23 ans ou moins y progressent nettement, les plus âgés y gardent du rythme. Un joueur en réserve n’est plus sélectionnable avec l’équipe première. Les 2 premiers montent, les 3 derniers descendent. Plus la division est élevée, plus le temps de jeu fait progresser.</div>
   <div class="row"><span>Force de la réserve</span><b>${str.toFixed(1)}</b></div><div class="row"><span>Joueurs</span><b>${pl.length}${pl.length<11?' (complétée par des amateurs)':''}</b></div><div class="row"><span>Effet de la division sur la progression</span><b>${['−20 %','normal','+20 %'][R.tier]}</b></div>
   <button data-a="rclose">Supprimer l’équipe réserve</button></div>
   <div class="card"><h3>Derniers matchs</h3>${R.games.length?R.games.map(g=>`<div class="row"><span>${g.home?'Dom.':'Ext.'} · ${esc(g.n)}</span><b>${g.us} – ${g.th}</b></div>`).join(''):'<span class="mut">La saison de la réserve commence avec le championnat.</span>'}
   ${R.hist.length?`<h3 style="margin-top:10px">Saisons précédentes</h3>${R.hist.map(x=>`<div class="row"><span>${x.y}-${String(x.y+1).slice(2)}</span><b>${ord(x.rk)} de ${RESN[x.tier]}${x.mv>0?' · montée':x.mv<0?' · descente':''}</b></div>`).join('')}`:''}</div></div>
  <div class="grid" style="margin-bottom:14px"><div class="card"><h3>Classement</h3><div class="scroll"><table><thead><tr><th class="n">#</th><th>Équipe</th><th class="n">J</th><th class="n">Diff.</th><th class="n">Pts</th></tr></thead><tbody>${t.map((i,k)=>{const x=R.tab[i];return `<tr style="${i===0?'font-weight:700;background:#eef6ee':''}"><td class="n">${k+1}</td><td>${esc(R.teams[i].n)}</td><td class="n">${x.pj}</td><td class="n">${x.bp-x.bc>0?'+':''}${x.bp-x.bc}</td><td class="n">${x.pts}</td></tr>`}).join('')}</tbody></table></div></div>
  <div class="card"><h3>Effectif de la réserve</h3>${pl.length?pl.map(p=>`<div class="row"><span><span class="pos ${p.pos}">${p.pos}</span> ${esc(p.n)} <span class="mut">${p.age} ans · ${p.ovr} (${p.pot})${p.youth?' · centre de formation':''}</span></span><button class="sm" data-a="${p.youth?'ryouth':'rback'}" data-v="${p.id}">${p.youth?'Retirer':'Rappeler'}</button></div>`).join(''):'<span class="mut">Aucun joueur : la réserve aligne des amateurs.</span>'}</div></div>
  <div class="grid"><div class="card"><h3>Joueurs de l’équipe première</h3><div class="mut">Les moins bien notés d’abord.</div>${cand.map(p=>`<div class="row"><span><span class="pos ${p.pos}">${p.pos}</span> ${esc(p.n)} <span class="mut">${p.age} ans · ${p.ovr} (${p.pot})</span></span><button class="sm" data-a="rsend" data-v="${p.id}">En réserve</button></div>`).join('')}</div>
  <div class="card"><h3>Jeunes du centre (16 ans et plus)</h3>${yc.filter(p=>!p.ry).map(p=>`<div class="row"><span><span class="pos ${p.pos}">${p.pos}</span> ${esc(p.n)} <span class="mut">${p.age} ans · ${p.ovr} (${p.pot})</span></span><button class="sm" data-a="ryouth" data-v="${p.id}">Surclasser</button></div>`).join('')||'<span class="mut">Aucun jeune disponible.</span>'}</div></div>`;
  return h}

// ---------- prêts sortants : propositions, clauses, suivi, options d'achat, quota FIFA ----------
const LQ=6; // quota FIFA de joueurs prêtés simultanément (hors joueurs formés au club de 21 ans ou moins)
const lExempt=p=>p.age<=21&&p.hg;
const lCount=()=>S.out.filter(o=>!lExempt(o.p)).length;
const rndK=v=>Math.round(v/1e4)*1e4;
function loanProps(p){const out=[],v=pval({...p,ct:Math.max(p.ct||1,1)}),yt=!!p.youth,mo=+S.cal[S.day].date.slice(5,7),summer=mo>=6&&mo<=8;
  for(let i=0;i<4;i++){const c=clubPick(p.ovr-(yt?16:12),p.ovr+3),pt=cl((p.ovr-S.clubs[c].s+8)/14,.15,1);let share=cl(.3+pt*.6+R(-.1,.1),.2,1);
    const r=Math.random(),opt=yt?(r<.1?{t:'opt',amt:rndK(v*R(1.2,1.6))}:null):r<.3?{t:'opt',amt:rndK(v*R(1.05,1.35))}:r<.42?{t:'obl',amt:rndK(v*R(.95,1.2))}:null;
    const rec=Math.random()<.6;if(rec)share-=.1;
    out.push({club:c,pt:Math.round(pt*100)/100,share:Math.round(cl(share,.1,1)*20)/20,fee:!yt&&pt>.5&&v>8e5&&Math.random()<.55?rndK(v*R(.02,.07)):0,opt,rec,
      pen:pt>=.5&&Math.random()<.35?rndK(Math.max(2e4,v*.04)):0,dur:summer&&Math.random()<.25?'H':'S'})}
  return out}
const ptTxt=x=>x>=.75?'titulaire':x>=.45?'rotation':'peu de temps';
const optTxt=o=>!o?'aucune':o.t==='obl'?`obligation d’achat ${eur(o.amt)} (si 50 % des matchs joués)`:`option d’achat ${eur(o.amt)}`;
function loanDo(p,pr){if(!winOpen()){toast('Fenêtre des transferts fermée.');return false}
  if(!p.youth&&S.squad.length<=14){toast('Effectif trop réduit : 14 joueurs minimum.');return false}
  if(!p.youth&&p.pos==='G'&&S.squad.filter(x=>x.pos==='G'&&x!==p).length<2){toast('Il faut garder au moins deux gardiens.');return false}
  if(!lExempt(p)&&lCount()>=LQ){toast(`Quota atteint : ${LQ} joueurs prêtés au maximum (hors joueurs formés au club de 21 ans ou moins).`);return false}
  if(p.youth)S.acad.y=S.acad.y.filter(x=>x!==p);else{S.squad=S.squad.filter(x=>x!==p);delete S.tl[p.id];S.offers=S.offers.filter(x=>x.pid!==p.id)}delete p.res;delete p.ry;
  S.out.push({p,club:pr.club,share:pr.share,pt:pr.pt,o0:p.ovr,fee:pr.fee,opt:pr.opt,rec:pr.rec,pen:pr.pen,dur:pr.dur,mp:0,gp:0,g:0,rs:0,yt:!!p.youth});
  if(pr.fee)cashIn('Indemnités de prêt',pr.fee);
  news(`${p.n} est prêté à ${cname(pr.club)} ${pr.dur==='H'?'pour six mois':'jusqu’à la fin de la saison'} : ${Math.round(pr.share*100)} % du salaire pris en charge${pr.fee?', indemnité de prêt '+eur(pr.fee):''}${pr.opt?', '+optTxt(pr.opt):''}.`);return true}
function loanOut(pid,i){const M=S.modal;if(!M||!M.props)return;const p=S.squad.find(x=>x.id===pid)||S.acad.y.find(x=>x.id===pid);if(p)loanDo(p,M.props[i])}
function recall(pid){const i=S.out.findIndex(o=>o.p.id===pid);if(i<0)return;const o=S.out[i];if(!o.rec){toast('Pas de clause de rappel dans ce prêt.');return}
  if(!winOpen()||+S.cal[S.day].date.slice(5,7)!==1){toast('Un rappel de prêt n’est possible que pendant le mercato d’hiver.');return}if(!o.yt&&S.squad.length>=65){toast('Effectif complet : 65 joueurs maximum.');return}
  S.out.splice(i,1);loanBack(o);news(`${o.p.n} est rappelé de son prêt à ${cname(o.club)} (${o.o0} → ${o.p.ovr}).`)}
function loanBack(o){if(o.yt&&o.p.age<20)S.acad.y.push(o.p);else{delete o.p.youth;delete o.p.stag;if(o.yt){o.p.ct=Math.max(o.p.ct||0,2);o.p.w=Math.max(600,wageFor(o.p))}S.squad.push(o.p)}}
const lAvg=o=>o.mp?o.rs/o.mp:0;
// une journée de championnat chez le club d'accueil
function loanMatch(){S.out.forEach(o=>{const c=S.clubs[o.club],cur=cl((o.p.ovr-c.s+8)/14,.1,1),pt=.5*o.pt+.5*cur;o.gp++;if(Math.random()>pt)return;o.mp++;
  const rt=cl(6.2+(o.p.ovr-c.s)/12+gauss()*.6,4,9.5);o.rs+=rt;if(Math.random()<{A:.33,M:.13,D:.04,G:0}[o.p.pos]*(1+(o.p.ovr-c.s)/30))o.g++})}
function loanReport(){if(!S.out.length)return;news('Rapport des prêts : '+S.out.map(o=>`${o.p.n} (${cname(o.club)}) ${o.mp}/${o.gp} matchs${o.g?', '+o.g+' but'+(o.g>1?'s':''):''}${o.mp?', note '+lAvg(o).toLocaleString('fr-FR',{maximumFractionDigits:1}):''}`).join(' ; ')+'.')}
// fin de prêt : malus de temps de jeu, levée d'option, retour
function loanEnd(o){const sh=o.gp?o.mp/o.gp:0,c=o.club;let msg=`${o.p.n} : ${o.mp}/${o.gp} matchs, ${o.o0} → ${o.p.ovr}`;
  if(o.pen&&sh<.4){cashIn('Indemnités de prêt',o.pen);msg+=`, malus de temps de jeu payé par ${cname(c)} (${eur(o.pen)})`}
  const buy=o.opt&&(o.opt.t==='obl'?sh>=.5:Math.random()<cl(.15+(lAvg(o)-6.3)*.5+(sh-.5)*.6,.05,.9));
  if(buy){const p=o.p,amt=o.opt.amt;cashIn('Ventes de joueurs',amt);S.fy.profit+=amt-(p.bk||0);S.fy.sale+=amt;ytLeft(p,amt,c);return msg+`, ${o.opt.t==='obl'?'obligation d’achat déclenchée':'option d’achat levée'} : transfert définitif à ${cname(c)} pour ${eur(amt)}`}
  loanBack(o);return msg+', retour au club'}
function loanSeasonEnd(){if(!S.out.length)return;const r=S.out.map(loanEnd);S.out=[];news('Fin des prêts. '+r.join(' ; ')+'.')}
// demandes spontanées de clubs pendant les fenêtres
function loanReqGen(){const {sel}=xi(),c=[...S.squad.filter(p=>!sel.includes(p)&&!p.loan&&!p.gone&&(p.age<=24||p.ovr<lgMean(ME().c,ME().d))),...S.acad.y.filter(p=>p.stag&&p.age>=17)];if(!c.length)return;
  const p=pick(c);if(S.lreq.some(r=>r.pid===p.id))return;const pr=loanProps(p).sort((a,b)=>b.pt-a.pt)[0];S.lreq.push({id:S.uid++,pid:p.id,pr,exp:10});news(`${cname(pr.club)} souhaite emprunter ${p.n} (temps de jeu promis : ${ptTxt(pr.pt)}). Réponse dans l’onglet Mercato, Prêts.`)}
function loanDaily(){if(!S.lreq)S.lreq=[];S.out.forEach(o=>{if(o.gp==null)Object.assign(o,{mp:0,gp:0,g:0,rs:0,rec:1,dur:'S',fee:0,opt:null,pen:0})});const dt=S.cal[S.day].date,mo=+dt.slice(5,7),j=+dt.slice(8);
  if(S.cal[S.day].ev.some(e=>e.t==='L'))loanMatch();
  if(j===1&&mo!==7&&mo!==8&&mo!==6)loanReport();
  if(mo===1&&j===1){const h=S.out.filter(o=>o.dur==='H');if(h.length){S.out=S.out.filter(o=>o.dur!=='H');news('Fin des prêts de six mois. '+h.map(loanEnd).join(' ; ')+'.')}}
  S.lreq.forEach(r=>r.exp--);S.lreq=S.lreq.filter(r=>r.exp>0&&(S.squad.some(p=>p.id===r.pid)||S.acad.y.some(p=>p.id===r.pid)));if(!winOpen())S.lreq=[];
  else if(S.cal[S.day].wd===0&&Math.random()<.35&&S.lreq.length<3)loanReqGen()}
function lreqAns(id,ok){const r=S.lreq.find(x=>x.id===id);if(!r)return;if(ok){const p=S.squad.find(x=>x.id===r.pid)||S.acad.y.find(x=>x.id===r.pid);if(!p||!loanDo(p,r.pr))return}S.lreq=S.lreq.filter(x=>x!==r)}
function loanCard(o,btn){return `<div class="card tint" style="gap:6px"><div class="row"><b>${esc(cname(o.club))}</b><span class="mut">${esc(CO[S.clubs[o.club].c].n)} · ${esc(lgName(S.clubs[o.club].c,S.clubs[o.club].d))}</span></div>
  <div class="row"><span>Temps de jeu estimé</span><b>${ptTxt(o.pt)} (${Math.round(o.pt*100)} %)</b></div><div class="row"><span>Durée</span><b>${o.dur==='H'?'six mois (retour le 1er janvier)':'jusqu’à la fin de la saison'}</b></div>
  <div class="row"><span>Salaire pris en charge</span><b>${Math.round(o.share*100)} %</b></div><div class="row"><span>Indemnité de prêt</span><b>${o.fee?eur(o.fee):'aucune'}</b></div>
  <div class="row"><span>Achat</span><b>${optTxt(o.opt)}</b></div><div class="row"><span>Clause de rappel (janvier)</span><b>${o.rec?'oui':'non'}</b></div><div class="row"><span>Malus si moins de 40 % des matchs</span><b>${o.pen?eur(o.pen):'aucun'}</b></div>${btn}</div>`}
function loanModal(M){const p=S.squad.find(x=>x.id===M.pid)||S.acad.y.find(x=>x.id===M.pid);if(!p)return null;
  return `<div class="dlg"><div class="hd"><h2>Prêter ${esc(p.n)}</h2><div class="mut">${p.age} ans · note ${p.ovr} · potentiel ${p.pot}. Un joueur prêté progresse selon son temps de jeu réel. Prêts en cours : ${lCount()}/${LQ}${lExempt(p)?' (ce joueur formé au club n’entre pas dans le quota)':''}.</div></div><div class="bd"><div class="grid">`+
    M.props.map((o,i)=>loanCard(o,`<button class="pri" data-a="loanpick" data-v="${i}">Prêter à ${esc(cname(o.club))}</button>`)).join('')+`</div><button data-a="mclose">Annuler</button></div></div>`}
function loanOutTable(){if(!S.out.length)return '';const jan=winOpen()&&+S.cal[S.day].date.slice(5,7)===1;
  return `<h3 style="margin:18px 0 8px">Joueurs prêtés · ${lCount()}/${LQ} dans le quota</h3><div class="scroll"><table><thead><tr><th>Joueur</th><th>Club</th><th class="n">Matchs</th><th class="n">Buts</th><th class="n">Note moy.</th><th class="n">Niveau</th><th class="n">Salaire pris en charge</th><th>Clauses</th><th></th></tr></thead><tbody>${S.out.map(o=>`<tr><td>${esc(o.p.n)} <span class="mut">${o.p.pos} · ${o.p.age} ans</span>${o.yt?' <span class="tag">centre de formation</span>':''}</td><td>${esc(clubTag(o.club))}${o.dur==='H'?'<br><span class="mut">six mois</span>':''}</td><td class="n">${o.mp}/${o.gp}</td><td class="n">${o.g}</td><td class="n">${o.mp?lAvg(o).toLocaleString('fr-FR',{maximumFractionDigits:1}):'—'}</td><td class="n">${o.o0} → <b>${o.p.ovr}</b></td><td class="n">${Math.round(o.share*100)} %</td><td class="mut">${[o.opt?optTxt(o.opt):'',o.pen?'malus '+eur(o.pen):'',o.rec?'rappel possible':''].filter(Boolean).join(' · ')||'—'}</td><td><button class="sm" data-a="recall" data-v="${o.p.id}" ${o.rec&&jan?'':'disabled'} title="Avec une clause de rappel, pendant le mercato d’hiver">Rappeler</button></td></tr>`).join('')}</tbody></table></div>`}
function lreqView(){if(!S.lreq||!S.lreq.length)return '';return `<h3 style="margin:0 0 8px">Demandes de prêt reçues</h3><div class="grid" style="margin-bottom:16px">${S.lreq.map(r=>{const p=S.squad.find(x=>x.id===r.pid)||S.acad.y.find(x=>x.id===r.pid);return p?loanCard(r.pr,`<div class="mut">Pour ${esc(p.n)} (${p.pos}, ${p.age} ans, ${p.ovr}) · expire dans ${r.exp} j</div><div class="row"><button class="pri" data-a="lreqok" data-v="${r.id}">Accepter</button><button data-a="lreqno" data-v="${r.id}">Refuser</button></div>`):''}).join('')}</div>`}

// ---------- annonce officielle d'une recrue : maillot, numéro, réaction des supporters, premiers mots ----------
const NUMP={G:[1,16,30,40],D:[2,3,4,5,12,13,15,22,24,25],M:[6,8,10,14,17,18,20,21,23,26],A:[9,11,7,19,27,28,29]};
function shirtNum(p){const used=new Set([...S.squad,...S.out.map(o=>o.p)].filter(x=>x!==p&&x.num).map(x=>x.num)),star=p.ovr>=teamAvg()+4;
  const pref=star&&p.pos==='A'?[9,10,11,7]:star&&p.pos==='M'?[10,8,6]:NUMP[p.pos];for(const n of pref)if(!used.has(n))return n;for(let n=2;n<99;n++)if(!used.has(n))return n;return 99}
const teamAvg=()=>{const s=xi().sel;return s.length?s.reduce((a,p)=>a+p.ovr,0)/s.length:60};
const pk=a=>a[Math.floor(Math.random()*a.length)];
function signWelcome(p,mode,fee,from){const C=ME(),avg=teamAvg(),lvl=p.ovr-avg,yt=mode==='youth',club=esc(C.n),stad=venName(),key=lk(C.c,C.d),pos=C.t&&C.t.pj&&S.lg[key]?table(key).indexOf(S.me)+1:0,z=S.lg[key]?S.lg[key].length:20;
  if(!yt)p.num=shirtNum(p);const per=pk(['humble','ambitieux','charismatique','réservé']),fromN=from!=null&&S.clubs[from]?esc(cname(from)):null,inEU=S.eu&&['ucl','uel','uecl'].some(k=>S.eu[k].ids.includes(S.me));
  const media=pk(MEDIA),role=yt?'jeune':lvl>=5?'star':lvl>=0?'titulaire':p.age<=22?'espoir':'renfort';
  // réaction des supporters et effet sur la popularité
  let pop=0;if(!yt){pop=role==='star'?2+(fee>5e6?1:0):role==='titulaire'?1:.3;if(mode==='loan')pop*=.6}else pop=p.pot>=80?.5:0;pop=Math.round(pop*10)/10;S.pop=cl(S.pop+pop,5,100);
  const fans=yt?(p.pot>=80?'Les observateurs parlent déjà d’un grand talent : le centre de formation fait parler de lui.':'Une arrivée discrète, comme souvent au centre de formation.'):
    role==='star'?pk(['Les réseaux sociaux s’enflamment : les ventes de maillots décollent dans l’heure.','Une foule de supporters attend devant le centre d’entraînement pour l’apercevoir.']):
    role==='titulaire'?pk(['Les supporters saluent une recrue qui doit renforcer le onze de départ.','Accueil chaleureux : le public attend beaucoup de lui.']):
    pk(['Réaction mesurée des supporters, qui attendent de le voir à l’œuvre.','Une recrue d’appoint, accueillie avec curiosité.']);
  // premiers mots
  const why=yt?pk([`Mes parents ont visité le centre et ils ont été rassurés. Ici, on pense à l’école autant qu’au foot.`,`Les éducateurs m’ont expliqué comment je pouvais progresser. Je veux un jour jouer au ${esc(stad)}.`,`Plusieurs clubs me voulaient, mais ici, on m’a donné l’impression qu’il croyait vraiment en moi.`]):
    [inEU?`Jouer la Coupe d’Europe avec ce club, c’est quelque chose que je ne pouvais pas refuser.`:null,
     per==='ambitieux'?`J’ai senti un vrai projet. Le président m’a parlé d’ambitions et j’ai envie de les porter.`:null,
     per==='humble'?`On m’a fait sentir que j’étais vraiment désiré ici. Quand un club vous montre autant de confiance, le choix devient simple.`:null,
     mode==='loan'?`J’ai besoin de temps de jeu et ce club m’offre ce cadre. Je veux en profiter à fond.`:null,
     `J’ai beaucoup parlé avec le coach, ${esc(S.staff.coach.n)}. Sa façon de voir le football m’a convaincu.`,
     `L’ambiance au ${esc(stad)}, je l’ai vue à la télé. J’ai hâte de la vivre de l’intérieur.`].filter(Boolean);
  const qa=[];
  qa.push([yt?'Pourquoi avoir choisi ce centre de formation ?':'Pourquoi avoir signé ici ?',Array.isArray(why)?pk(why):why]);
  if(yt)qa.push(['Quel joueur veux-tu devenir ?',pk([`Je sais que le chemin est long. D’abord travailler, écouter, et peut-être signer pro un jour.`,`Mon rêve, c’est d’être lancé en équipe première. Je vais tout donner pour ça.`])]);
  else if(mode==='loan')qa.push([`Vous arrivez en prêt de ${fromN||'votre club'}. Est-ce une étape ?`,pk([`Oui, et je remercie ${fromN||'mon club'} de me laisser venir. Mais je ne suis pas là en touriste : je veux tout jouer.`,`C’est un prêt, mais je ne pense pas à la suite. Seul compte ce que je vais faire ici cette saison.`])+(p.loan&&p.loan.opt?' Et s’il y a une option d’achat, à moi de donner envie au club de la lever.':'')]);
  else if(mode==='pre')qa.push([`Vous terminez la saison avec ${fromN||'votre club'} : comment allez-vous gérer cela ?`,`Avec professionnalisme. Je dois beaucoup à ${fromN||'mon club'} et je finirai proprement. Le 1er juillet, je serai à 100 % pour mon nouveau club.`]);
  else if(mode==='free')qa.push(['Vous étiez libre : il y avait d’autres pistes ?',pk([`Oui, quelques-unes, même à l’étranger. Mais ici, le discours a été le plus clair.`,`Être libre, ça laisse le temps de réfléchir. Je n’ai aucun regret, c’est le bon choix.`])]);
  else qa.push([fee>=5e6?`${eur(fee)}, c’est un montant important. Ressentez-vous de la pression ?`:`Quitter ${fromN||'votre ancien club'}, ça a été difficile ?`,fee>=5e6?pk([`Le prix, ce n’est pas moi qui l’ai fixé. Moi, je veux juste répondre sur le terrain.`,`La pression fait partie du métier. C’est plutôt une marque de confiance.`]):pk([`Un peu, j’y ai des amis. Mais j’avais besoin d’un nouveau défi.`,`Je garde de bons souvenirs de ${fromN||'là-bas'}, mais une nouvelle page s’ouvre.`])]);
  if(!yt){const amb=C.d===0?(pos&&pos<=3||inEU?'aller chercher un titre':pos&&pos>z-4?'sortir le club de cette situation au classement':'qualifier le club pour l’Europe'):pos&&pos<=4?'aider le club à monter':pos&&pos>z-4?'remonter au classement au plus vite':'jouer la montée';
    qa.push(['Quels sont vos objectifs ?',`${role==='star'?'Je viens pour être décisif':role==='titulaire'?'Gagner ma place, puis la garder':'Travailler, saisir chaque minute qu’on me donnera'}. Collectivement, je veux ${amb}.`+(p.pos==='A'?' Et marquer, bien sûr.':p.pos==='G'?' Et garder mes cages inviolées le plus souvent possible.':'')])}
  qa.push([yt?'Un mot pour les supporters ?':'Un message pour vos nouveaux supporters ?',per==='charismatique'?`Remplissez le ${esc(stad)}, faites du bruit, et on fera le reste ensemble. Allez ${club} !`:per==='réservé'?`Je ne suis pas quelqu’un de très bavard. Je préfère qu’ils me jugent sur le terrain. Merci pour l’accueil.`:pk([`Merci pour les nombreux messages. Je vais tout donner pour ce maillot.`,`J’ai déjà hâte d’entendre le Virage Nord. On compte sur eux.`])]);
  return {type:'sign',pid:p.id,n:p.n,pos:p.pos,age:p.age,ovr:p.ovr,pot:p.pot,num:p.num,mode,fee,fromN,media,qa,fans,pop,role,w:p.w,ct:p.ct}}
const MODEN={buy:'Transfert',free:'Joueur libre',pre:'Pré-contrat',opt:'Option d’achat levée',loan:'Prêt',youth:'Centre de formation'};
function signView(M){const C=ME(),[ka,kb]=myCol(),kt=lum(ka)>170?'#111':'#fff',sh=`<svg viewBox="0 0 120 110" width="120" height="110" aria-hidden="true"><path d="M38 8 L20 14 L4 34 L18 46 L28 38 L28 104 L92 104 L92 38 L102 46 L116 34 L100 14 L82 8 Q60 24 38 8Z" fill="${ka}" stroke="${kb}" stroke-width="3"/><path d="M44 9 Q60 20 76 9" fill="none" stroke="${kb}" stroke-width="3"/>${M.num?`<text x="60" y="80" text-anchor="middle" font-family="Oswald,Impact,sans-serif" font-size="38" font-weight="700" fill="${kt}">${M.num}</text>`:''}</svg>`;
  const det=M.mode==='youth'?`${M.age} ans · ${POSN[M.pos]}`:`${M.age} ans · ${POSN[M.pos]} · note ${M.ovr}${M.mode==='loan'?' · prêt jusqu’à la fin de la saison':` · contrat de ${M.ct} an${M.ct>1?'s':''}`}`;
  return `<div class="dlg"><div class="hd" style="text-align:center"><div style="letter-spacing:.2em;font-size:.8rem;opacity:.8">OFFICIEL · ${esc(MODEN[M.mode]).toUpperCase()}</div>
   <div style="display:flex;align-items:center;justify-content:center;gap:16px;margin-top:8px;flex-wrap:wrap">${sh}<div style="text-align:left"><h2 style="margin:0">${esc(M.n)}</h2><div class="mut">${det}</div>
   <div style="margin-top:6px"><b>${esc(C.n)}</b>${M.fromN?` <span class="mut">en provenance de ${M.fromN}</span>`:''}${M.fee?` <span class="mut">· ${eur(M.fee)}</span>`:''}</div></div></div></div>
   <div class="bd"><div class="card tint"><div class="row"><b>Réaction des supporters</b>${M.pop>0?`<span class="tag g">popularité +${M.pop.toLocaleString('fr-FR')}</span>`:''}</div><div class="mut">${M.fans}</div></div>
   <h3 style="margin:6px 0 0">Premiers mots</h3><div class="mut" style="margin-top:-4px">Interview recueillie par ${esc(M.media)}</div>
   ${M.qa.map(([q,a])=>`<div><div style="font-weight:700">— ${esc(q)}</div><div style="margin:2px 0 0 12px;font-style:italic">« ${a} »</div></div>`).join('')}
   <button class="pri" data-a="mclose">Bienvenue au club !</button></div></div>`}

// ---------- mercato avancé : recherche, suivi, scouting, négociations riches, concurrence, rumeurs, vestiaire ----------
function mxE(){if(!S.mx)S.mx={feed:[],rum:[],srch:0,miss:null,pay:[],son:[],sbon:[],res:[],f:{pos:'',amax:35,omin:0,pmax:0,c:-1},lrec:{},crec:{buy:0,sell:0}};return S.mx}
const PERS={pro:'Professionnel exemplaire',car:'Caractériel',amb:'Ambitieux',fid:'Fidèle',fra:'Fragile physiquement',lead:'Leader de vestiaire'};
function mxP(p){if(!p.pers)p.pers=pick(Object.keys(PERS));if(p.kn==null)p.kn=0;if(p.hap==null||isNaN(p.hap))p.hap=65;if(p.pl==null)p.pl=.6;return p}
const STR={G:['réflexes','jeu au pied','sorties aériennes','commandement de la défense'],D:['jeu de tête','anticipation','relance','vitesse','duels'],M:['vision du jeu','volume de course','récupération','frappe de loin','technique'],A:['finition','appels en profondeur','dribble','jeu dos au but','vitesse']};
const WEAK={G:['jeu au pied','placement sur les centres'],D:['vitesse','relance sous pression'],M:['jeu défensif','impact physique'],A:['repli défensif','régularité']};
// ----- recherche ciblée -----
function mxSearch(){const X=mxE(),f=X.f;if(X.srch>=3){toast('Trois recherches par semaine au maximum.');return}X.srch++;const C=ME(),m=lgMean(C.c,C.d),ids=[];
  for(let i=0;i<6;i++){let p=null;for(let k=0;k<25&&!p;k++){const age=RI(17,Math.max(17,f.amax)),ovr=cl(Math.round(Math.max(f.omin||0,R(m-10,m+6)+(S.staff.scout.r-50)*.2+gauss()*3)),40,92),pot=age<21?ovr+RI(3,20):age<24?ovr+RI(0,10):ovr;
      const q=mkP(f.pos||pick(['G','D','D','M','M','A','A']),ovr,age,pot);const pool=allIds().filter(i=>(f.c<0||S.clubs[i].c===f.c)&&Math.abs(S.clubs[i].s-ovr)<=9);q.club=pool.length?pick(pool):clubPick(ovr-6,ovr+8);
      q.ask=rnd(pval(q)*R(1.05,1.3)*(S.clubs[q.club].d===0?1.1:1)*(isWinter()?R(1.1,1.2):1));if(!f.pmax||q.ask<=f.pmax)p=q}
    if(p){p.tries=0;p.src='Recherche';mxP(p);scoutEst(p);S.market.push(p);ids.push(p.id)}}
  X.res=ids;if(!ids.length)toast('Aucun joueur ne correspond : élargissez les critères.')}
function mxFol(id){const p=byId(S.market,id);if(p)p.fol=!p.fol}
function mxObs(id){const p=byId(S.market,id);if(!p)return;mxP(p);if(p.kn>=3||p.obs)return;if(!pay(5000,'Recrutement (scouting)'))return;p.obs=1;p.fol=1;toast(`Le recruteur ira observer ${p.n} cette semaine.`)}
function mxEst(p){const err=Math.round((100-S.staff.scout.r)/8*(1-.1*(tcL('video')-1))*[1,.65,.4,.2][p.kn||0]);p.lo=Math.max(p.ovr,p.pot-RI(0,err));p.hi=Math.min(99,p.lo+err)}
const MCOST=c=>c===ME().c?20e3:CO[c].k==='ENG'||CO[c].k==='ESP'||CO[c].k==='ITA'||CO[c].k==='GER'?60e3:45e3;
function mxMission(c){const X=mxE();if(X.miss){toast('Une mission est déjà en cours.');return}if(!pay(MCOST(c),'Recrutement (scouting)'))return;X.miss={c,left:2};news(`${S.staff.scout.n} part en mission de détection : ${CO[c].n}, deux semaines.`)}
function mxMissionDone(){const X=S.mx,M=X.miss,C=ME(),m=lgMean(C.c,C.d),pool=allIds().filter(i=>S.clubs[i].c===M.c),got=[];
  for(let i=0;i<5;i++){const cb=pick(pool),age=RI(18,30),ovr=cl(Math.round((S.clubs[cb].s+m)/2+gauss()*4+(S.staff.scout.r-50)*.15),40,92),pot=age<21?ovr+RI(3,20):age<24?ovr+RI(0,10):ovr,p=mkP(pick(['G','D','D','M','M','A','A']),ovr,age,pot);
    p.club=cb;p.ask=rnd(pval(p)*R(1.05,1.3));p.tries=0;p.src='Mission '+CO[M.c].n;mxP(p);p.kn=1;p.fol=1;mxEst(p);S.market.push(p);got.push(p)}
  X.miss=null;news(`Retour de mission (${CO[M.c].n}) : ${got.map(p=>`${p.n} (${p.pos}, ${p.age} ans)`).join(', ')}. Rapports dans Joueurs suivis.`)}
function mxReport(p){mxP(p);const k=p.kn||0;if(!k)return '<span class="mut">Pas encore observé : envoyez le recruteur (5 k€) pour un rapport.</span>';const sd=(p.id*7)%5,s=STR[p.pos],w=WEAK[p.pos];
  return `<div>Points forts : <b>${s[sd%s.length]}</b>${k>=2?`, <b>${s[(sd+2)%s.length]}</b>`:''}.${k>=2?` Point faible : ${w[sd%w.length]}.`:''}${k>=2?` Caractère : <b>${PERS[p.pers]}</b>.`:''}${k>=3?` Exigences salariales attendues : environ ${eur(Math.round(wageFor(p)*1.1/50)*50)} / sem.`:''}</div><div class="mut">Connaissance du joueur : ${k}/3 observation${k>1?'s':''}.</div>`}
// ----- négociation du transfert (achat) -----
function tnegOpen(p,amt){mxP(p);const X=mxE();if(p.riv==null&&(pval(p)>1.5e6||(p.age<=21&&p.pot>=75))&&Math.random()<.4){p.riv=clubPick(ME().s-3,94);p.rivT=RI(4,9);p.ask=rnd(p.ask*1.08);news(`${cname(p.riv)} est aussi sur ${p.n} : la concurrence fait monter le prix.`)}
  S.modal={type:'tneg',pid:p.id,o:{tot:Math.round(amt||p.ask),pct:0,yrs:1,now:Math.round(amt||p.ask),inst:0,bon:0,son:0,inc:0,buyb:0},tries:0,msg:''}}
function tnegSplit(o){if(o.tot==null)return;o.pct=cl(o.pct||0,0,80);o.yrs=cl(o.yrs||1,1,7);o.inst=Math.round(o.tot*o.pct/100);o.now=o.tot-o.inst}
const tnegDisc=y=>Math.pow(.93,((y||1)+1)/2);
function tnegVal(p,o){tnegSplit(o);const inc=o.inc?S.squad.find(x=>x.id===o.inc):null,incV=inc?pval(inc)*cl(.6+(inc.ovr-S.clubs[p.club].s+6)/30,.4,.95):0;
  return {v:o.now+o.inst*tnegDisc(o.yrs)+o.bon*.45+o.son/100*pval(p)*.6+incV+(o.buyb?p.ask*.05:0),incV,inc}}
function tnegGo(){const M=S.modal,p=byId(S.market,M.pid);if(!p){S.modal=null;return}const o=M.o,{v,inc,incV}=tnegVal(p,o);
  if(S.money<o.now){toast('Trésorerie insuffisante pour le paiement immédiat.');return}
  if(inc&&S.squad.length<=15){toast('Effectif trop réduit pour inclure un joueur.');return}
  M.tries++;const need=p.ask*(p.riv!=null?1.04:1),r=v/need;
  if(r>=1||(r>=.88&&Math.random()<(r-.88)/.12)){p.agreed=o.now;p.deal={...o,incV:Math.round(incV),incN:inc?inc.n:''};S.modal=null;news(`${cname(p.club)} accepte votre offre pour ${p.n} : ${eur(o.now)} tout de suite${o.inst?', '+eur(o.inst)+(o.yrs>1?' étalés sur '+o.yrs+' ans':' dans un an'):''}${o.bon?', '+eur(o.bon)+' de bonus':''}${o.son?', '+o.son+' % à la revente':''}${inc?', '+inc.n+' inclus':''}${o.buyb?', clause de rachat':''}. Place au contrat du joueur.`);ctOpen(p,'buy',o.now);return}
  if(M.tries>=3){S.market=S.market.filter(x=>x!==p);S.modal=null;news(`${cname(p.club)} rompt les négociations pour ${p.n}.`);toast('Négociations rompues.');return}
  const gap=need-v,cn=rnd(o.now+gap),alt=rnd(o.now+gap*.6);
  M.msg=`${cname(p.club)} refuse. Contre-proposition : ${eur(cn)} immédiatement, ou ${eur(alt)} immédiatement avec ${eur(rnd(gap*.6))} payés dans un an. ${r>=.9?'Vous êtes tout près.':r>=.75?'L’écart reste raisonnable.':'Vous êtes encore loin.'} Encore ${3-M.tries} proposition${3-M.tries>1?'s':''}.`;M.cn=cn}
// appliqué à la signature du joueur
function dealApply(p){const d=p.deal;if(!d)return;const X=mxE();delete p.deal;let tot=d.now;
  if(d.inst){const n=d.yrs||1;for(let i=1;i<=n;i++)X.pay.push({n:p.n,club:p.from,amt:Math.round(d.inst/n),y:S.year+i,k:i+'/'+n});tot+=d.inst}
  if(d.bon)p.bon={amt:d.bon,need:25,club:p.from};if(d.son)p.sellon={club:p.from,pct:d.son};if(d.buyb)p.buyb={club:p.from,amt:rnd(tot*1.6),until:S.year+2};
  if(d.inc){const x=S.squad.find(y=>y.id===d.inc);if(x){S.squad=S.squad.filter(y=>y!==x);delete S.tl[x.id];S.fy.profit+=d.incV-(x.bk||0);S.fy.sale+=d.incV;ytLeft(x,d.incV,p.from);mxDepart(x);news(`${x.n} part à ${cname(p.from)} dans le cadre de l’échange (valorisé ${eur(d.incV)}).`);tot+=d.incV}}
  p.fee=tot;p.bk=tot;mxRecord('buy',tot,p,p.from)}
// ----- négociation d'une vente -----
function snegOpen(oid){const o=S.offers.find(x=>x.id===oid);if(!o)return;const p=S.squad.find(x=>x.id===o.pid);if(!p)return;if(!o.max)o.max=rnd(o.amt*R(1.05,1.3));
  S.modal={type:'sneg',oid,o:{now:rnd(o.amt*1.15),son:0,bon:0},tries:0,msg:''}}
function snegGo(){const M=S.modal,of=S.offers.find(x=>x.id===M.oid);if(!of){S.modal=null;return}const p=S.squad.find(x=>x.id===of.pid),o=M.o,cost=o.now+o.bon*.5+o.son/100*pval(p)*.5;M.tries++;
  if(cost<=of.max){S.modal=null;of.amt=o.now;of.son=o.son;of.bon=o.bon;acceptOffer(of.id);return}
  if(M.tries>=2||Math.random()<.25){S.offers=S.offers.filter(x=>x!==of);S.modal=null;news(`${cname(of.club)} juge vos exigences excessives et retire son offre pour ${p.n}.`);toast('Offre retirée.');return}
  of.amt=rnd(Math.min(of.max,(of.amt+o.now)/2));M.msg=`${cname(of.club)} refuse mais remonte son offre à ${eur(of.amt)}${o.son||o.bon?', sans bonus ni pourcentage':''}. Une dernière tentative.`}
// ----- concurrence, rumeurs, transferts entre clubs, records -----
function mxFeed(n){const X=mxE();for(let i=0;i<n;i++){let to=clubPick(55,94),toC=S.clubs[to],fr=clubPick(40,Math.max(45,toC.s+2));if(fr===to)continue;const age=RI(19,31),ovr=cl(Math.round(S.clubs[fr].s+R(-2,7)),40,94),p=mkP(pick(['D','M','A','A','G']),ovr,age,ovr+(age<23?RI(2,10):0));p.ct=RI(1,4);fr=feedReal(p,fr,to);if(fr===to)continue;
    const fee=rnd(pval(p)*R(.9,1.5));X.feed.unshift({d:S.cal[S.day].date,t:`${p.n} (${p.pos}, ${p.age} ans) : ${cname(fr)} → ${cname(to)}`,fee});if(ovr>toC.s)toC.s=Math.min(94,toC.s+.4);
    const c=toC.c,r=X.lrec[c]||0;if(fee>r&&fee>5e6){X.lrec[c]=fee;if(c===ME().c)news(`Record de ${CO[c].n} : ${p.n} rejoint ${cname(to)} pour ${eur(fee)}.`)}}X.feed=X.feed.slice(0,40)}
function mxRecord(k,fee,p,club){const X=mxE();if(fee>X.crec[k]&&fee>=5e5){X.crec[k]=fee;news(`Record du club : ${p.n} est ${k==='buy'?'l’achat':'la vente'} la plus chère de votre histoire (${eur(fee)}).`)}
  if(k==='buy'){const c=ME().c;if(fee>(X.lrec[c]||0)&&fee>5e6){X.lrec[c]=fee;news(`Record de ${CO[c].n} : aucun transfert n’avait jamais atteint ${eur(fee)}.`)}}}
function mxRumour(){const X=mxE(),md=pick(MEDIA),r=Math.random();let t='';
  if(r<.45){const c=S.squad.filter(p=>!p.loan&&pval(p)>4e5).sort((a,b)=>pval(b)-pval(a)).slice(0,6);if(!c.length)return;const p=pick(c),cb=clubPick(p.ovr+2,94);t=`${cname(cb)} s’intéresserait à ${p.n}.`;if(Math.random()<.5)p.rumC=cb}
  else if(r<.7){const f=S.market.filter(p=>p.fol&&p.club!=null);if(!f.length)return mxRumour2(md);const p=pick(f);if(p.riv==null){p.riv=clubPick(ME().s-2,94);p.rivT=RI(6,14)}t=`${p.n}, que vous suivez, serait dans le viseur de ${cname(p.riv)}.`}
  else return mxRumour2(md);X.rum.unshift({d:S.cal[S.day].date,t,md});X.rum=X.rum.slice(0,25);news(`Rumeur (${md}) : ${t}`)}
function mxRumour2(md){const X=S.mx,cb=clubPick(70,94),t=pick([`${cname(cb)} prépare une offre record pour un attaquant.`,`L’entraîneur de ${cname(cb)} réclame deux renforts avant la fin du mercato.`,`${cname(cb)} doit vendre pour équilibrer ses comptes.`]);X.rum.unshift({d:S.cal[S.day].date,t,md});X.rum=X.rum.slice(0,25)}
function mxDaily(){const X=mxE(),dt=S.cal[S.day].date,mo=+dt.slice(5,7),j=+dt.slice(8),open=winOpen();
  if(open){mxFeed(Math.random()<(deadline()?.95:.45)?(deadline()?RI(2,4):1):0);
    S.market.forEach(p=>{if(p.riv!=null&&!p.agreed&&--p.rivT<=0){p.gone2=1;X.feed.unshift({d:dt,t:`${p.n} : ${cname(p.club)} → ${cname(p.riv)}`,fee:p.ask});news(`${p.n}${p.fol?', que vous suiviez,':''} s’engage avec ${cname(p.riv)}.`)}});S.market=S.market.filter(p=>!p.gone2);
    S.squad.forEach(p=>{if(p.rumC!=null&&Math.random()<.15){sellOffer(p,pval(p)*R(1,1.35),1);S.offers[S.offers.length-1].club=p.rumC;delete p.rumC}});
    if((mo===8||mo===1)&&j===30&&!S.modal)ddayOpen()}
  if(S.cal[S.day].wd===0&&Math.random()<(open?.6:.2))mxRumour()}
// ----- jour de clôture -----
function ddayOpen(){const X=mxE(),C=ME(),m=lgMean(C.c,C.d);mxFeed(RI(6,10));const urg=[];
  for(let i=0;i<3;i++){const age=RI(21,30),ovr=cl(Math.round(R(m-4,m+5)+gauss()*2),40,92),p=mkP(pick(['D','M','A','G']),ovr,age,age<24?ovr+RI(0,8):ovr);p.club=clubPick(ovr-6,ovr+6);p.ask=rnd(pval(p)*R(.7,.85));p.tries=0;p.urg=1;p.src='Jour de clôture';mxP(p);scoutEst(p);S.market.push(p);urg.push(p.id)}
  S.squad.filter(p=>!p.loan&&pval(p)>3e5).sort(()=>Math.random()-.5).slice(0,RI(0,2)).forEach(p=>sellOffer(p,pval(p)*R(1.05,1.4),1));S.modal={type:'dday',urg,d:S.cal[S.day].date}}
// ----- joueurs et vestiaire -----
const RPN=['Aucune promesse','Titulaire','Rotation','Remplaçant'];
const expRole=p=>{const a=teamAvg();return p.ovr>=a+2?1:p.ovr>=a-4?2:3};
const roleOf=p=>p.rp||expRole(p);
function mxMatch(sel){S.squad.forEach(p=>{mxP(p);const s=sel.includes(p);p.pl=p.pl*.85+(s?.15:0);if(s){p.stT=(p.stT||0)+1;if(p.bon&&p.stT>=p.bon.need){cashOut('Achats de joueurs',p.bon.amt);news(`${p.n} atteint ${p.bon.need} titularisations : bonus de ${eur(p.bon.amt)} versé à ${cname(p.bon.club)}.`);p.fee=(p.fee||0)+p.bon.amt;p.bk=(p.bk||0)+p.bon.amt;delete p.bon}}})}
function mxWeek(){const X=mxE();X.srch=0;if(X.miss&&--X.miss.left<=0)mxMissionDone();
  S.market.forEach(p=>{if(p.obs){delete p.obs;mxP(p);p.kn=Math.min(3,p.kn+1);mxEst(p);news(`Rapport de ${S.staff.scout.n} sur ${p.n} (observation ${p.kn}/3) : potentiel estimé ${p.lo}–${p.hi}.`)}});
  const T=S.team;S.squad.forEach(p=>{if(p.loan||p.inj)return;mxP(p);const tg=[0,.65,.35,.08][roleOf(p)],f=p.pers==='car'?1.5:p.pers==='fid'?.5:p.pers==='amb'?1.3:1;
    if(p.pl>=tg)p.hap=Math.min(100,p.hap+2);else p.hap=Math.max(0,p.hap-(tg-p.pl)*14*f);
    if(p.prom&&S.day>=p.prom){delete p.prom;if(p.pl<.5){p.hap=Math.max(0,p.hap-25);T.mor=cl(T.mor-3,0,100);news(`${p.n} estime que la promesse de temps de jeu n’a pas été tenue. Le vestiaire le soutient.`)}}
    if(p.hap<35)T.mor=cl(T.mor-.5,0,100);
    if(p.hap<30&&!p.req&&!S.tl[p.id]){p.req=1;if(!S.modal)S.modal={type:'treq',pid:p.id};else news(`${p.n} demande à être transféré.`)}
    if(p.hap>=45&&p.req&&!S.tl[p.id])delete p.req})}
function treqDo(i){const M=S.modal;S.modal=null;const p=S.squad.find(x=>x.id===M.pid);if(!p)return;
  if(i===0){S.tl[p.id]=rnd(pval(p));p.hap+=10;news(`${p.n} est placé sur la liste des transferts à sa demande.`)}
  else if(i===1){p.prom=S.day+42;p.hap=Math.min(100,p.hap+20);p.rp=Math.min(roleOf(p),2);news(`Vous promettez du temps de jeu à ${p.n}. Il attend des actes dans les six semaines.`)}
  else{p.hap=Math.max(0,p.hap-10);S.team.mor=cl(S.team.mor-3,0,100);if(Math.random()<.35){S.pop=cl(S.pop-1,5,100);news(`${p.n} étale son mécontentement dans la presse après votre refus.`)}else news(`Vous refusez la demande de transfert de ${p.n}.`)}}
const isCadre=p=>{const top=[...S.squad].filter(x=>!x.loan).sort((a,b)=>b.ovr-a.ovr).slice(0,4);return (top.includes(p)&&p.age>=25)||p.pers==='lead'};
function mxDepart(p){mxP(p);if(isCadre(p)){S.team.mor=cl(S.team.mor-6,0,100);news(`Le vestiaire accuse le coup après le départ de ${p.n}, un cadre du groupe.`)}else if(p.hap<35){S.team.mor=cl(S.team.mor+1,0,100)}}
// à la vente : pourcentage à la revente dû au club d'origine, suivi de nos propres pourcentages et bonus
function mxSold(p,fee,club,of){const X=mxE();if(p.sellon&&fee>(p.fee||0)){const s=rnd((fee-(p.fee||0))*p.sellon.pct/100);if(s>0){cashOut('Reversements à la revente',s);news(`${cname(p.sellon.club)} touche ${p.sellon.pct} % de la plus-value sur ${p.n} : ${eur(s)}.`)}}
  if(of&&of.son)X.son.push({n:p.n,pct:of.son,base:fee,v:fee,club});if(of&&of.bon)X.sbon.push({n:p.n,amt:of.bon,left:2,club});mxRecord('sell',fee,p,club);mxDepart(p)}
function mxSeason(){const X=mxE();const due=X.pay.filter(x=>x.y<=S.year);due.forEach(x=>{cashOut('Achats de joueurs',x.amt);news(`Paiement échelonné : ${eur(x.amt)} versés à ${cname(x.club)} pour ${x.n}.`)});X.pay=X.pay.filter(x=>x.y>S.year);
  X.son.forEach(a=>{if(Math.random()<.2){const fee=rnd(a.v*R(.8,2));const s=rnd(Math.max(0,fee-a.base)*a.pct/100);a.v=fee;if(s>0){cashIn('Pourcentages à la revente',s);news(`${a.n} est revendu ${eur(fee)} : votre pourcentage à la revente rapporte ${eur(s)}.`)}a.done=1}});X.son=X.son.filter(a=>!a.done);
  X.sbon.forEach(b=>{b.left--;if(Math.random()<.5){cashIn('Bonus de transferts',b.amt);news(`Bonus de transfert de ${b.n} versé par ${cname(b.club)} : ${eur(b.amt)}.`);b.left=0}});X.sbon=X.sbon.filter(b=>b.left>0);
  S.squad.forEach(p=>{if(p.buyb){if(S.year>p.buyb.until)delete p.buyb;else if(pval(p)>p.buyb.amt&&Math.random()<.4&&S.squad.length>16){const b=p.buyb;cashIn('Ventes de joueurs',b.amt);S.fy.profit+=b.amt-(p.bk||0);S.fy.sale+=b.amt;S.squad=S.squad.filter(x=>x!==p);news(`${cname(b.club)} active la clause de rachat de ${p.n} : ${eur(b.amt)}.`);mxDepart(p)}}})}
// ----- vues -----
function mxTag(p){mxP(p);return (p.req?' <span class="tag r">Veut partir</span>':p.hap<35?' <span class="tag r">Mécontent</span>':p.hap>=85?' <span class="tag g">Épanoui</span>':'')+(p.rp?` <span class="tag">promis : ${RPN[p.rp].toLowerCase()}</span>`:'')}
function mxRows(L,emp){return L.length?`<div class="scroll"><table><thead><tr><th>Poste</th><th>Joueur</th><th>Club</th><th class="n">Âge</th><th class="n">Note</th><th class="n">Potentiel estimé</th><th class="n">Prix demandé</th><th></th></tr></thead><tbody>${L.map(p=>{mxP(p);return `<tr><td><span class="pos ${p.pos}">${p.pos}</span></td><td>${esc(p.n)}${p.urg?' <span class="tag r">urgent</span>':''}${p.riv!=null?` <span class="tag" style="background:#fbe3c4;color:#7a4a05">concurrence : ${esc(cname(p.riv))}</span>`:''}${p.src?`<br><span class="mut">${esc(p.src)}</span>`:''}<div style="max-width:420px">${mxReport(p)}</div></td><td class="mut">${esc(clubTag(p.club))}</td><td class="n">${p.age}</td><td class="n"><b>${p.ovr}</b></td><td class="n">${p.lo===p.hi?p.lo:p.lo+'–'+p.hi}</td><td class="n">${p.club==null?'libre':eur(p.ask)}</td>
  <td style="white-space:nowrap"><button class="sm" data-a="mxfol" data-v="${p.id}" title="Suivre">${p.fol?'★ Suivi':'☆ Suivre'}</button> <button class="sm" data-a="mxobs" data-v="${p.id}" ${p.kn>=3||p.obs||S.money<5000?'disabled':''}>${p.obs?'Observation en cours':'Observer · 5 k€'}</button> <button class="sm pri" data-a="bid" data-v="${p.id}" ${S.squad.length>=65||(p.club!=null&&!p.pre&&(!winOpen()||S.ban))?'disabled':''}>${p.club==null?'Négocier':p.pre?'Pré-contrat':p.agreed?'Contrat':'Faire une offre'}</button></td></tr>`}).join('')}</tbody></table></div>`:`<p class="mut">${emp}</p>`}
function mxSearchView(){const X=mxE(),f=X.f,C=ME();const res=X.res.map(id=>byId(S.market,id)).filter(Boolean);
  return `<div class="card tint" style="margin-bottom:14px"><h3>Recherche ciblée</h3><div class="grid">
   <label>Poste<select data-in="mxf" data-v="pos"><option value="">Tous</option>${['G','D','M','A'].map(k=>`<option value="${k}" ${f.pos===k?'selected':''}>${POSN[k]}</option>`).join('')}</select></label>
   <label>Âge maximum<input type="number" min="17" max="35" value="${f.amax}" data-in="mxf" data-v="amax"></label>
   <label>Note minimum<input type="number" min="0" max="90" value="${f.omin}" data-in="mxf" data-v="omin"></label>
   <label>Prix maximum (€, 0 = sans limite)<input type="number" min="0" step="100000" value="${f.pmax}" data-in="mxf" data-v="pmax"></label>
   <label>Pays<select data-in="mxf" data-v="c"><option value="-1">Tous</option>${CO.map((x,i)=>`<option value="${i}" ${f.c===i?'selected':''}>${esc(x.n)}</option>`).join('')}</select></label></div>
   <button class="pri" data-a="mxsearch" ${X.srch>=3?'disabled':''}>Lancer la recherche (${3-X.srch} restante${3-X.srch>1?'s':''} cette semaine)</button><div class="mut">Niveau de la division ≈ ${Math.round(lgMean(C.c,C.d))}. Les résultats rejoignent la liste des joueurs repérés.</div></div>
  <h3>Résultats</h3>${mxRows(res,'Lancez une recherche pour afficher des joueurs correspondant à vos critères.')}
  <div class="card" style="margin-top:14px"><div class="row"><h3>Missions de détection</h3>${X.miss?`<span class="tag">En cours : ${esc(CO[X.miss.c].n)}, ${X.miss.left} sem.</span>`:''}</div><div class="mut">Le recruteur part deux semaines dans un pays et rapporte cinq joueurs déjà observés, ajoutés à vos joueurs suivis.</div>
   <div class="presets">${CO.map((x,i)=>`<button class="sm" data-a="mxmis" data-v="${i}" ${X.miss||S.money<MCOST(i)?'disabled':''}>${esc(x.n)} · ${eur(MCOST(i))}</button>`).join('')}</div></div>`}
function mxShortView(){const L=S.market.filter(p=>p.fol);return `<p class="mut">Les joueurs suivis restent dans votre liste d’une semaine à l’autre. Chaque observation (5 k€, une semaine) affine l’estimation du potentiel et révèle points forts, caractère et exigences salariales. Un concurrent peut vous souffler un joueur : agissez avant la date indiquée.</p>${mxRows(L,'Aucun joueur suivi. Cliquez sur « ☆ Suivre » dans les listes de joueurs.')}`}
function mxNewsView(){const X=mxE(),C=ME();return `<div class="grid"><div class="card"><h3>Transferts conclus</h3>${X.feed.length?X.feed.slice(0,20).map(f=>`<div class="row"><span><span class="mut">${f.d.slice(8)}/${f.d.slice(5,7)}</span> ${esc(f.t)}</span><b>${eur(f.fee)}</b></div>`).join(''):'<span class="mut">Les transferts entre clubs apparaîtront ici pendant les fenêtres.</span>'}</div>
  <div class="card"><h3>Rumeurs</h3>${X.rum.length?X.rum.slice(0,12).map(r=>`<div><span class="mut">${r.d.slice(8)}/${r.d.slice(5,7)} · ${esc(r.md)}</span><br>${esc(r.t)}</div>`).join(''):'<span class="mut">Aucune rumeur pour l’instant.</span>'}
  <h3 style="margin-top:10px">Records</h3><div class="row"><span>Record de ${esc(CO[C.c].n)}</span><b>${X.lrec[C.c]?eur(X.lrec[C.c]):'—'}</b></div><div class="row"><span>Achat record du club</span><b>${X.crec.buy?eur(X.crec.buy):'—'}</b></div><div class="row"><span>Vente record du club</span><b>${X.crec.sell?eur(X.crec.sell):'—'}</b></div>
  ${X.pay.length||X.son.length||X.sbon.length?`<h3 style="margin-top:10px">Engagements en cours</h3>${X.pay.map(x=>`<div class="row"><span>${esc(x.n)} : paiement${x.k?' '+x.k:''} à ${esc(cname(x.club))} (juillet ${x.y})</span><b>−${eur(x.amt)}</b></div>`).join('')}${X.son.map(a=>`<div class="row"><span>${esc(a.n)} : ${a.pct} % à la revente</span><b>suivi</b></div>`).join('')}${X.sbon.map(b=>`<div class="row"><span>${esc(b.n)} : bonus attendu</span><b>+${eur(b.amt)}</b></div>`).join('')}`:''}</div></div>`}
function tnegView(M){const p=byId(S.market,M.pid);if(!p)return null;const o=M.o,{v,inc}=tnegVal(p,o),need=p.ask*(p.riv!=null?1.04:1),r=v/need;
  const fld=(k,lab,step,hint)=>`<label for="tn-${k}">${lab}</label><input type="number" id="tn-${k}" min="0" step="${step}" value="${o[k]}" data-in="ct" data-v="${k}" style="width:100%">${hint?`<div class="mut">${hint}</div>`:''}`;
  return `<div class="dlg"><div class="hd"><h2>Transfert de ${esc(p.n)}</h2><div class="mut">${POSN[p.pos]} · ${p.age} ans · note ${p.ovr} · ${esc(clubTag(p.club))} · prix demandé ${eur(p.ask)}</div></div><div class="bd">
  ${p.riv!=null?`<div class="alert">${esc(cname(p.riv))} est aussi sur le coup : le dossier peut se conclure ailleurs d’ici ${p.rivT} jour${p.rivT>1?'s':''}.</div>`:''}
  ${fld('tot','Montant total du transfert (€)',10000)}
  <label for="tn-pct">Part payée plus tard</label><select id="tn-pct" data-in="ct" data-v="pct">${[0,10,20,30,40,50,60,70,80].map(x=>`<option value="${x}" ${o.pct===x?'selected':''}>${x?x+' %':'Rien : tout payer maintenant'}</option>`).join('')}</select>
  ${o.pct?`<label for="tn-yrs">Étaler cette part sur</label><select id="tn-yrs" data-in="ct" data-v="yrs">${[1,2,3,4,5,6,7].map(y=>`<option value="${y}" ${o.yrs===y?'selected':''}>${y} an${y>1?'s':''} (${y>1?'un versement chaque juillet jusqu’en '+(S.year+y):'versé en juillet '+(S.year+1)})</option>`).join('')}</select>
  <div class="card tint" style="gap:4px"><div class="row"><span>Maintenant</span><b>${eur(o.now)}</b></div><div class="row"><span>Puis ${o.yrs>1?'chaque année pendant '+o.yrs+' ans':'dans un an'}</span><b>${eur(Math.round(o.inst/o.yrs))}${o.yrs>1?' / an':''}</b></div><div class="mut">Plus vous étalez longtemps, moins le club vendeur valorise l’argent différé (${Math.round(tnegDisc(o.yrs)*100)} % de sa valeur sur ${o.yrs} an${o.yrs>1?'s':''}).</div></div>`:''}
  ${fld('bon','Bonus après 25 titularisations (€)',10000,'Versé seulement si le joueur s’impose. Le club le valorise à environ 45 %.')}
  <label for="tn-son">Pourcentage à la revente laissé au club</label><select id="tn-son" data-in="ct" data-v="son">${[0,5,10,15,20,30].map(x=>`<option value="${x}" ${o.son===x?'selected':''}>${x} %</option>`).join('')}</select>
  <label for="tn-inc">Joueur inclus dans l’échange</label><select id="tn-inc" data-in="ct" data-v="inc"><option value="0">Aucun</option>${S.squad.filter(x=>!x.loan).map(x=>`<option value="${x.id}" ${o.inc===x.id?'selected':''}>${esc(x.n)} (${x.pos}, ${x.ovr}, ${eur(pval(x))})</option>`).join('')}</select>
  <label for="tn-buyb">Clause de rachat pour le club vendeur</label><select id="tn-buyb" data-in="ct" data-v="buyb"><option value="0" ${!o.buyb?'selected':''}>Non</option><option value="1" ${o.buyb?'selected':''}>Oui : il pourra le racheter pendant deux ans</option></select>
  <div class="card" style="gap:4px"><div class="row"><span>Valeur de l’offre pour le club</span><b>${eur(rnd(v))}</b></div>${inc?`<div class="row"><span>Dont ${esc(inc.n)}</span><b>${eur(rnd(tnegVal(p,o).incV))}</b></div>`:''}<div class="row"><span>À payer maintenant</span><b>${eur(o.now)}</b></div>
   <div><div class="row mut"><span>Accord</span><span>${r>=1?'probable':r>=.88?'possible':'peu probable'}</span></div><div class="meter ${r>=1?'':r>=.88?'w':'c'}"><i style="width:${cl((r-.6)/.5*100,3,100)}%"></i></div></div></div>
  ${M.msg?`<div class="react">${esc(M.msg)}</div>`:''}<button class="pri" data-a="tngo">Envoyer l’offre (${M.tries+1}/3)</button>${M.cn?`<button data-a="tncn">Accepter la contre-proposition (${eur(M.cn)})</button>`:''}<button data-a="mclose">Abandonner</button></div></div>`}
function snegView(M){const of=S.offers.find(x=>x.id===M.oid),p=of&&S.squad.find(x=>x.id===of.pid);if(!p)return null;const o=M.o;
  return `<div class="dlg"><div class="hd"><h2>Négocier la vente de ${esc(p.n)}</h2><div class="mut">Offre de ${esc(cname(of.club))} : ${eur(of.amt)} · valeur ${eur(pval(p))}</div></div><div class="bd">
  <label for="sn-now">Montant demandé (€)</label><input type="number" id="sn-now" min="0" step="10000" value="${o.now}" data-in="ct" data-v="now" style="width:100%">
  <label for="sn-son">Pourcentage à la revente</label><select id="sn-son" data-in="ct" data-v="son">${[0,5,10,15,20].map(x=>`<option value="${x}" ${o.son===x?'selected':''}>${x} %</option>`).join('')}</select><div class="mut">Vous toucherez ce pourcentage de la plus-value si le joueur est revendu plus tard.</div>
  <label for="sn-bon">Bonus conditionnels (€)</label><input type="number" id="sn-bon" min="0" step="10000" value="${o.bon}" data-in="ct" data-v="bon" style="width:100%"><div class="mut">Versés plus tard si les objectifs sont atteints (environ une chance sur deux).</div>
  ${M.msg?`<div class="react">${esc(M.msg)}</div>`:''}<button class="pri" data-a="sngo">Proposer ces conditions (${M.tries+1}/2)</button><button data-a="oacc" data-v="${of.id}">Accepter ${eur(of.amt)}</button><button data-a="mclose">Fermer</button></div></div>`}
function ddayView(M){const X=mxE(),today=X.feed.filter(f=>f.d===M.d),urg=M.urg.map(id=>byId(S.market,id)).filter(Boolean);
  return `<div class="dlg"><div class="hd" style="text-align:center"><div style="letter-spacing:.2em;font-size:.8rem;opacity:.8">DERNIER JOUR DU MERCATO</div><h2 style="margin:6px 0 0">Jour de clôture</h2><div class="mut">Dernières heures avant la fermeture de la fenêtre, demain soir à minuit.</div></div><div class="bd">
  <div class="card tint"><h3>En direct</h3>${today.slice(0,10).map(f=>`<div class="row"><span>${esc(f.t)}</span><b>${eur(f.fee)}</b></div>`).join('')||'<span class="mut">Calme plat.</span>'}</div>
  <div class="card"><h3>Occasions de dernière minute</h3><div class="mut">Des clubs pressés de vendre bradent ces joueurs (environ −20 %).</div>${urg.map(p=>`<div class="row"><span><span class="pos ${p.pos}">${p.pos}</span> ${esc(p.n)} <span class="mut">${p.age} ans · ${p.ovr} · ${esc(cname(p.club))}</span></span><button class="sm pri" data-a="bid" data-v="${p.id}" ${S.ban||S.squad.length>=65?'disabled':''}>${eur(p.ask)}</button></div>`).join('')}</div>
  ${S.offers.length?`<div class="mut">${S.offers.length} offre${S.offers.length>1?'s':''} reçue${S.offers.length>1?'s':''} pour vos joueurs : onglet Mercato, Offres reçues.</div>`:''}<button data-a="mclose">Suivre la journée</button></div></div>`}
function treqView(M){const p=S.squad.find(x=>x.id===M.pid);if(!p)return null;return `<div class="dlg"><div class="hd"><div style="letter-spacing:.15em;font-size:.8rem;opacity:.8">VESTIAIRE</div><h2 style="margin:4px 0 0">${esc(p.n)} demande à partir</h2></div><div class="bd"><p>${esc(p.n)} (${p.age} ans, note ${p.ovr}) ne joue pas assez à son goût : titulaire ${Math.round(p.pl*100)} % du temps ces dernières semaines${p.rp?`, alors qu’on lui avait promis un rôle de ${RPN[p.rp].toLowerCase()}`:''}. Son agent demande un transfert.</p>
  <button class="pri" data-a="treq" data-v="0">Le placer sur la liste des transferts</button><button data-a="treq" data-v="1">Lui promettre du temps de jeu (six semaines)</button><button data-a="treq" data-v="2">Refuser</button></div></div>`}

const $=id=>document.getElementById(id);
const TABS=[['calendrier','Calendrier'],['entrainement','Entraînement'],['championnats','Championnats'],['europe','Europe'],['effectif','Effectif'],['mercato','Mercato'],['staff','Staff'],['formation','Formation'],['reserve','Réserve'],['centre','Centre d’entraînement'],['stade','Stade'],['buvette','Buvette'],['sponsors','Sponsors'],['finances','Finances']];
let sv='trib',mv='buy',bids={},tab='calendrier',calM=null,sel=null,lastDay=-1,wc=null,wd=0,wv='table',ev='coef',setup={c:4,d:1,n:'FC Rivebelle'};
const meter=(lab,v,cls)=>`<div>${lab} <b style="float:right;color:var(--ink)">${Math.round(v)}</b><div class="meter ${cls||''}"><i style="width:${cl(v,0,100)}%"></i></div></div>`;
const pips=(l,m=5)=>`<span class="pips">${[1,2,3,4,5].slice(0,m).map(i=>`<i class="${i<=l?'on':''}"></i>`).join('')}</span>`;
const sessOpts=(cur,def)=>(def?`<option value="">Selon le plan (${SESS[def].n})</option>`:'')+Object.entries(SESS).map(([k,s])=>`<option value="${k}" ${k===cur?'selected':''}>${s.n}</option>`).join('');
const seasonLbl=()=>`${S.year}-${String(S.year+1).slice(2)}`;
const lgName=(c,d)=>CO[c].d[d][0];
function nextFix(){for(let i=S.day;i<Math.min(S.cal.length,S.day+60);i++){if(S.ds[i]&&S.ds[i].m)continue;const f=fixOf(i);if(f&&f.comp!=='FR')return {i,f}}return null}
const homeOpp=()=>{for(let i=S.day;i<S.cal.length;i++){const f=fixOf(i);if(f&&f.comp==='L'&&f.home)return f.opp}return S.lg[lk(ME().c,ME().d)].find(x=>x!==S.me)};
const news5=()=>`<ul class="news" aria-label="Boîte de réception">${S.news.slice(0,8).map(n=>`<li><b>${esc(n.w)}</b>${esc(n.t)}</li>`).join('')}</ul>`;
function side(){
  if(S.over){const s=S.sum;return `<h2>Saison terminée</h2><div class="big">${ord(s.pos)} sur ${s.z}</div><div class="mut">${esc(s.league)} · ${s.pts} points${s.move==='up'?' · promu':s.move==='down'?' · relégué':''}</div><button class="pri" data-a="newseason">Préparer la saison ${S.year+1}-${String(S.year+2).slice(2)}</button>`+news5()}
  const it=S.cal[S.day],ds=S.ds[S.day]||{},P=power(),f=ds.m||fixOf(S.day),nf=fixOf(S.day+1);let h='';
  h+=`<div class="row"><div class="today">${esc(fdate(it.date))}</div><span class="tag">${it.br||PHASES[it.ph]}</span></div><ul class="agenda">`;
  if(nf&&nf.comp!=='FR'&&!f)h+=`<li class="${ds.pre?'done':''}"><i style="background:var(--ink)"></i><span>Conférence de presse d’avant-match</span><span class="tag">${ds.pre?'faite':'à venir'}</span></li>`;
  if(f){const m=ds.m;h+=`<li class="${m?'done':''}"><i style="background:${isEU(f)?EUCOL[f.k]:f.comp==='NSC'?'#8a6d12':'var(--club)'}"></i><span><b>${esc(m?m.label:compLabel(f))}</b> · ${f.neutral?'terrain neutre contre':f.home?'reçoit':'à'} ${esc(cname(f.opp))}</span><span class="tag ${m?(m.res==='D'?'r':'g'):''}">${m?m.gf+'–'+m.ga:f.home?'domicile':'extérieur'}</span></li>`;
    if(f.comp!=='FR')h+=`<li class="${ds.post?'done':''}"><i style="background:var(--ink)"></i><span>Conférence de presse d’après-match</span><span class="tag">${ds.post?'faite':'à venir'}</span></li>`}
  else{const k=sessOf(S.day),s=SESS[k];h+=`<li><i style="background:${s.col}"></i><span>Séance <b>${s.n.toLowerCase()}</b> · intensité ${INT[S.plan[it.ph].int].n.toLowerCase()}${S.ov[it.date]?' (modifiée)':''}</span><button class="sm" data-a="selday" data-v="${S.day}">Changer</button></li>`}
  h+=`</ul><div class="btns"><button class="pri" data-a="go" style="min-height:50px;font-size:17px">Continuer</button><button data-a="skip">Jusqu’au prochain événement</button></div>`;
  const n=nextFix();if(n){const o=S.clubs[n.f.opp];h+=`<div class="card tint" style="gap:6px;padding:12px 14px"><div class="row"><span class="mut">Prochain match · ${esc(fdate(S.cal[n.i].date,{weekday:'short',day:'numeric',month:'short'}))}</span><span class="tag ${n.f.home?'r':''}">${n.f.neutral?'Neutre':n.f.home?'Domicile':'Extérieur'}</span></div><div class="row"><b>${esc(o.n)}</b><span class="mut">${P.ov.toFixed(1)} contre ${o.s}</span></div><div class="row"><span class="mut">${esc(compLabel(n.f))}</span>${n.f.neutral?'':`<button class="sm" data-a="s3d" data-v="${n.f.home?S.me:n.f.opp}">Voir le stade</button>`}</div><div class="meter c"><i style="width:${cl(50+(P.ov-o.s)*3,5,95)}%"></i></div></div>`}
  const T=S.team;h+=`<div class="mini">${meter('Fraîcheur',T.fr,T.fr<55?'c':'')}${meter('Moral',T.mor)}${meter('Cohésion tactique',T.tac)}${meter('Condition physique',T.cond,'w')}</div>`;
  return h+news5();
}
function render(){
  if(S.day!==lastDay){calM=S.cal[S.day].date.slice(0,7);lastDay=S.day}
  const C=ME();if(wc==null){wc=C.c;wd=C.d}
  shell();
  $('alert').innerHTML=S.money<0?`<div class="alert">Trésorerie négative : la commission de contrôle surveille le club. Vendez des joueurs, signez des sponsors ou augmentez vos recettes.</div>`:'';
  $('view').innerHTML=(V[tab]||V.calendrier)();
  modal();save();afterRender();
}
const TG=(t,col)=>`<span class="tag" style="background:${col};color:#fff">${t}</span>`;
function zoneTags(c,d,n){const out=Array(n).fill(''),t=table(lk(c,d)),pos=id=>t.indexOf(id);
  if(d>0){const cfg=pcfg(c,d-1);for(let i=0;i<cfg.up&&i<n;i++)out[i]='<span class="tag g">Montée</span>';(cfg.r||[]).forEach(r=>(r.add||[]).forEach(x=>{if(x[0]==='L'&&+x.slice(1)<=n)out[+x.slice(1)-1]='<span class="tag">Barrage ↑</span>'}))}
  if(d<CO[c].d.length-1){const cfg=pcfg(c,d);for(let i=n-cfg.dn;i<n;i++)out[i]='<span class="tag r">Relégation</span>';(cfg.r||[]).forEach(r=>(r.add||[]).forEach(x=>{if(x[0]==='B')out[n-+x.slice(1)]='<span class="tag r" style="background:#fbe3c4;color:#7a4a05">Barrage ↓</span>'}))}
  if(d===0){const r=coRank().indexOf(c),eps=(S.lastAnnual?CO.map((x,i)=>i).sort((a,b)=>S.lastAnnual[b]-S.lastAnnual[a]).slice(0,2):[]).includes(c);
    accCountry(c,r,t,S.cup[c].win,eps).forEach(([id,tg])=>{const [k,cup]=tg.split('|');const q=k.split('.')[0],i=pos(id);if(i<0||out[i].includes('Relégation'))return;out[i]=TG(tgtShort(k)+(cup?' (coupe)':''),EUCOL[q])})}
  return out}
function leagueTable(c,d,compact){const key=lk(c,d),t=table(key),zt=zoneTags(c,d,t.length);
  return `<div class="scroll"><table><thead><tr><th class="n">#</th><th>Club</th><th></th><th class="n">J</th>${compact?'':'<th class="n">G</th><th class="n">N</th><th class="n">P</th><th class="n">Buts</th>'}<th class="n">Diff.</th><th class="n">Pts</th><th>Forme</th></tr></thead><tbody>`+
  t.map((id,i)=>{const cb=S.clubs[id],x=cb.t;return `<tr class="${id===S.me?'me':''}"><td class="n">${i+1}</td><td><button class="lnk" data-a="s3d" data-v="${id}" title="Voir l’effectif de ${esc(cb.n)}">${esc(cb.n)}</button></td><td>${zt[i]}</td><td class="n">${x.pj}</td>${compact?'':`<td class="n">${x.g}</td><td class="n">${x.nu}</td><td class="n">${x.p}</td><td class="n">${x.bp}:${x.bc}</td>`}<td class="n">${x.bp-x.bc>0?'+':''}${x.bp-x.bc}</td><td class="n"><b>${x.pts}</b></td><td style="white-space:nowrap">${[...x.f].map(f=>`<span class="tag ${f==='D'?'r':f==='V'?'g':''}" style="padding:1px 5px">${f}</span>`).join(' ')}</td></tr>`}).join('')+'</tbody></table></div>'}
function playedSlots(){let n=0;for(let i=0;i<S.day;i++)if(S.cal[i].ev.some(e=>e.t==='L'))n++;if(S.ds[S.day]&&S.cal[S.day].ev.some(e=>e.t==='L')&&S.ds[S.day].m)n++;return n}
function roundList(key,which){const n=S.lg[key].length,R=nRounds(n),ps=playedSlots();let r=-1;
  if(which==='last'){for(let i=0;i<R;i++)if(slotOf(R,i)<ps)r=i}else{for(let i=R-1;i>=0;i--)if(slotOf(R,i)>=ps)r=i}
  if(r<0)return '';const lr=S.lres&&S.lres[key];
  const rows=fixtures(key,r).map(([h,a])=>{let sc='–';if(which==='last'&&lr){const m=lr.m.find(x=>x[0]===h&&x[1]===a);if(m)sc=m[2]+' – '+m[3]}return `<tr class="${h===S.me||a===S.me?'me':''}"><td style="text-align:right">${esc(cname(h))}</td><td class="n" style="text-align:center">${sc}</td><td>${esc(cname(a))}</td></tr>`}).join('');
  return `<div class="card"><h3>${which==='last'?'Dernière journée':'Prochaine journée'} · J${r+1}</h3><div class="scroll"><table><tbody>${rows}</tbody></table></div></div>`}
function cupView(c){const cu=S.cup[c],R=cupRounds(c);let h=`<div class="row" style="flex-wrap:wrap"><h3>${esc(CO[c].cup)}</h3><span class="mut">${cu.win!=null?'Vainqueur : '+esc(cname(cu.win)):`${cupRName(c,cu.r)} · ${cu.alive.length} clubs en lice`}</span></div>`;
  const show=(pairs,title)=>`<div class="card"><h3>${title}</h3><div class="scroll"><table><tbody>${pairs.map(p=>`<tr class="${p.h===S.me||p.a===S.me?'me':''}"><td style="text-align:right;${p.w===p.h?'font-weight:700':''}">${esc(cname(p.h))} <span class="mut">D${S.clubs[p.h].d+1}</span></td><td class="n" style="text-align:center">${p.sc?p.sc[0]+' – '+p.sc[1]+(p.pen?' (t.a.b.)':''):'–'}</td><td style="${p.w===p.a?'font-weight:700':''}">${esc(cname(p.a))} <span class="mut">D${S.clubs[p.a].d+1}</span></td></tr>`).join('')}</tbody></table></div>${title.includes('à venir')&&cu.byes.length?`<div class="mut">Exemptés de ce tour : ${cu.byes.length} clubs.</div>`:''}</div>`;
  h+='<div class="grid" style="margin-top:12px">';if(cu.pairs.length)h+=show(cu.pairs,`${cupRName(c,cu.r)} · à venir le ${esc(fdate(dateOfCup(c,cu.r),{day:'numeric',month:'long'}))}`);const last=cu.hist[cu.hist.length-1];if(last)h+=show(last.pairs,`${cupRName(c,last.r)} · résultats`);
  return h+'</div>'}
function dateOfCup(c,j){const w=CUPW.indexOf(cupRoundW(c,j));const it=S.cal.find(x=>x.ev.some(e=>e.t==='CUP'&&e.w===w));return it?it.date:S.cal[0].date}
function catCard(){const {c,v}=uefaCat(),r4=CATR[4];const row=(lab,val,req,unit)=>`<tr><td>${lab}</td><td class="n">${num(val)}${unit}</td><td class="n">${num(req)}${unit}</td><td>${val>=req?'<span class="tag g">conforme</span>':'<span class="tag r">insuffisant</span>'}</td></tr>`;
  return `<div class="card ${c>=4?'tint':''}"><div class="row"><h3>Homologation UEFA</h3><span class="tag ${c>=4?'g':'r'}">Catégorie ${c||'—'}</span></div><div class="mut">Les tours de qualification exigent la catégorie 3 ; les barrages de la ${EUN.ucl} et les phases de ligue, la catégorie 4. Les places debout ne comptent pas : à partir de la catégorie 2, l’UEFA impose un stade entièrement assis.</div><div class="scroll"><table><thead><tr><th>Critère</th><th class="n">Votre stade</th><th class="n">Catégorie 4</th><th></th></tr></thead><tbody>${row('Places assises',v.seats,r4.seats,'')}${row('Éclairage',v.lux,r4.lux,' lux')}${row('Places presse',v.media,r4.media,'')}${row('Places VIP (loges)',v.vip,r4.vip,'')}</tbody></table></div></div>`}
function euTable(k){const E=S.eu[k];if(!E.ids.length)return '<p class="mut">Compétition non commencée.</p>';const lpDone=!!E.rank,rk=lpRank(k);
  let h=`<div class="grid">`;
  if(E.ko||E.past){const all=[...(E.past||[]),...(E.ko?[{st:E.ko.st,ties:E.ko.ties,cur:1}]:[])].reverse();h+=all.map(s=>`<div class="card"><h3>${KON[s.st]}${s.cur?' · en cours':''}</h3><div class="scroll"><table><tbody>${s.ties.map(t=>{const a1=t.l1?t.l1[0]:null,b1=t.l1?t.l1[1]:null,ag=t.l1?t.l1[0]+(t.l2?t.l2[1]:0):'',bg=t.l1?t.l1[1]+(t.l2?t.l2[0]:0):'';return `<tr class="${t.a===S.me||t.b===S.me?'me':''}"><td style="text-align:right;${t.w===t.a?'font-weight:700':''}">${esc(cname(t.a))}</td><td class="n" style="text-align:center">${t.l1?(s.st==='f'?a1+' – '+b1:`${ag} – ${bg}`):'–'}${t.pen?' (t.a.b.)':''}</td><td style="${t.w===t.b?'font-weight:700':''}">${esc(cname(t.b))}</td></tr>`}).join('')}</tbody></table></div></div>`).join('')}
  if(E.win!=null)h=`<div class="card tint" style="margin-bottom:12px"><h3>Vainqueur : ${esc(cname(E.win))}</h3></div>`+h;
  h+='</div>';
  h+=`<h3 style="margin:18px 0 8px">Phase de ligue ${lpDone?'(terminée)':`· ${E.lp.filter(m=>m.every(p=>p.sc)).length}/${EUMD[k].length} journées`}</h3><div class="scroll"><table><thead><tr><th class="n">#</th><th>Club</th><th>Pays</th><th class="n">J</th><th class="n">Diff.</th><th class="n">Pts</th><th></th></tr></thead><tbody>`+
  rk.map((id,i)=>{const t=E.tab[id]||{pj:0,bp:0,bc:0,pts:0};return `<tr class="${id===S.me?'me':''}"><td class="n">${i+1}</td><td>${esc(cname(id))}</td><td class="mut">${CO[S.clubs[id].c].k}</td><td class="n">${t.pj}</td><td class="n">${t.bp-t.bc}</td><td class="n"><b>${t.pts}</b></td><td>${i<8?'<span class="tag g">1/8</span>':i<24?'<span class="tag">barrages</span>':'<span class="tag r">éliminé</span>'}</td></tr>`}).join('')+'</tbody></table></div>';
  return h}
function poView(c){let h='';const x=CO[c];if(x.d.length<2)return h+'<p class="mut">Une seule division.</p>';
  for(let d=0;d<x.d.length-1;d++){const cfg=pcfg(c,d),B=S.po&&S.po[lk(c,d)];
    h+=`<div class="card" style="margin-bottom:14px"><div class="row" style="flex-wrap:wrap"><h3>${esc(x.d[d][0])} ↔ ${esc(x.d[d+1][0])}</h3><span class="mut">${cfg.dn} relégué(s) et ${cfg.up} promu(s) directs</span></div><div class="mut">${esc(cfg.x)}</div>`;
    if(cfg.r.length){const poDay=s=>{const it=S.cal.find(y=>y.ev.some(e=>e.t==='PO'&&e.s===s));return it?fdate(it.date,{day:'numeric',month:'short'}):''};
      if(!B)h+=`<div class="mut">Barrages du ${poDay(cfg.r[0].s[0])} au ${poDay(cfg.r[cfg.r.length-1].s.slice(-1)[0])}, après la dernière journée. Clubs actuellement concernés : ${cfg.r.flatMap(r=>r.add||[]).map(r=>esc(cname(poRef(c,d,r)))).join(', ')}.</div>`;
      else h+=B.rounds.map((R,i)=>`<div><b>${(x=>x[0].toUpperCase()+x.slice(1))(poRName(i,cfg.r.length,R.ties.length))}</b> <span class="mut">${cfg.r[i].legs===2?'aller-retour':cfg.r[i].n?'match sur terrain neutre':'match unique chez le mieux classé'} · ${cfg.r[i].s.map(poDay).join(' et ')}</span><div class="scroll"><table><tbody>${R.ties.map(t=>{const [a,b]=poAgg(t),pl=t.m.filter(Boolean).length;return `<tr class="${t.a===S.me||t.b===S.me?'me':''}"><td style="text-align:right;${t.w===t.a?'font-weight:700':''}">${esc(cname(t.a))} <span class="mut">D${S.clubs[t.a].d+1}</span></td><td class="n" style="text-align:center">${pl?a+' – '+b:'–'}${t.pen?' (t.a.b.)':t.adv?' (mieux classé)':''}</td><td style="${t.w===t.b?'font-weight:700':''}">${esc(cname(t.b))} <span class="mut">D${S.clubs[t.b].d+1}</span></td></tr>`}).join('')}</tbody></table></div></div>`).join('')+(B.res?`<div class="react">${B.res.up.length?'Montée : '+B.res.up.map(i=>esc(cname(i))).join(', '):'Aucun club ne monte par les barrages'}${B.res.down.length?' · Descente : '+B.res.down.map(i=>esc(cname(i))).join(', '):''}</div>`:'')}
    h+='</div>'}
  return h}
function qualView(){const order=Object.keys(QR).sort((a,b)=>QR[a].w[0]-QR[b].w[0]||'ucl uel uecl'.indexOf(QR[a].c)-'ucl uel uecl'.indexOf(QR[b].c));
  return `<p class="mut">Tours de qualification en juillet et août, en matchs aller-retour. Les clubs au meilleur coefficient sont têtes de série. Un perdant de la ${EUN.ucl} est reversé en ${EUN.uel} ou en ${EUN.uecl}. Les champions des petits pays passent par la voie des champions, les autres par la voie de la Ligue.</p><div class="grid">`+
  order.map(k=>{const Q=S.eu.q[k],R=QR[k];if(!Q.ent.length&&!Q.ties.length)return '';const it=S.cal.find(x=>x.wk===R.w[0]);
    return `<div class="card"><div class="row" style="flex-wrap:wrap"><h3 style="color:${EUCOL[R.c]}">${EUS[R.c]} · ${QN[R.st]}</h3><span class="mut">${R.p?PATHN[R.p]+' · ':''}${it?esc(fdate(it.date,{day:'numeric',month:'short'})):''}</span></div>`+
    (Q.drawn?`<div class="scroll"><table><tbody>${Q.ties.map(t=>`<tr class="${t.a===S.me||t.b===S.me?'me':''}"><td style="text-align:right;${t.w===t.a?'font-weight:700':''}">${esc(cname(t.a))} <span class="mut">${CO[S.clubs[t.a].c].k}</span></td><td class="n" style="text-align:center">${t.l1?(t.l1[0]+(t.l2?t.l2[1]:0))+' – '+(t.l1[1]+(t.l2?t.l2[0]:0)):'–'}${t.pen?' (t.a.b.)':''}</td><td style="${t.w===t.b?'font-weight:700':''}">${esc(cname(t.b))} <span class="mut">${CO[S.clubs[t.b].c].k}</span></td></tr>`).join('')}</tbody></table></div>`:`<div class="mut">${Q.ent.length} clubs engagés, tirage après les tours précédents.</div>`)+
    `<div class="mut">Vainqueurs : ${esc(tgtLabel(R.win))}. Perdants : ${R.lose?esc(tgtLabel(R.lose)):'éliminés'}.</div></div>`}).join('')+'</div>'}
const accSum=r=>{const L=ACC(r),m={};L.forEach(t=>{const k=t.replace('cup>','');m[k]=(m[k]||0)+1});return Object.entries(m).map(([k,n])=>`${tgtShort(k)}${n>1?' ×'+n:''}`).join(' · ')};
function myEuStatus(){const me=S.me;for(const k of ['ucl','uel','uecl']){const E=S.eu[k];if(E.ids.includes(me))return `Phase de ligue de la <b>${EUN[k]}</b>${E.win===me?' : vainqueur !':E.elim.includes(me)?' (éliminé)':''}.`}
  for(const q in S.eu.q){const Q=S.eu.q[q];if(Q.ent.includes(me)&&!Q.done)return `En lice : <b>${esc(tgtLabel(q))}</b>.`}
  const out=Object.keys(S.eu.q).find(q=>S.eu.q[q].ties.some(t=>(t.a===me||t.b===me)&&t.w!=null&&t.w!==me));if(out)return `Éliminé : ${esc(tgtLabel(out))}.`;
  return null}
const V={
calendrier(){
  const [y,mo]=calM.split('-').map(Number),first=new Date(y,mo-1,1),off=(first.getDay()+6)%7,dim=new Date(y,mo,0).getDate(),cells=Math.ceil((off+dim)/7)*7;
  const idx={};S.cal.forEach((c,i)=>idx[c.date]=i);
  const months=[...new Set(S.cal.map(c=>c.date.slice(0,7)))],mi=months.indexOf(calM);
  let h=`<div class="head"><h2 style="text-transform:capitalize">${first.toLocaleDateString('fr-FR',{month:'long',year:'numeric'})}</h2><span class="btns" style="flex:0 0 auto"><button class="sm" data-a="month" data-v="${months[mi-1]||''}" ${mi<=0?'disabled':''}>Mois précédent</button><button class="sm" data-a="month" data-v="${months[mi+1]||''}" ${mi>=months.length-1?'disabled':''}>Mois suivant</button></span></div><div class="cal">${WD.map(d=>`<div class="dh">${d}</div>`).join('')}`;
  for(let c=0;c<cells;c++){const d=new Date(y,mo-1,c-off+1),key=ds(d),i=idx[key],inM=d.getMonth()===mo-1;
    if(i==null||!inM){h+=`<div class="day out"><span class="dn">${inM?d.getDate():''}</span></div>`;continue}
    const it=S.cal[i],st=S.ds[i]||{},past=i<S.day;let body='';const m=st.m,f=m?null:(i<S.day?null:fixOf(i));
    if(m){const col=m.res==='V'?'#17803f':m.res==='D'?'#b4232f':'#56685e';body=`<span class="chip" style="background:${col}">${esc(m.short)} · ${m.gf}–${m.ga}</span><span class="mt">${esc(cname(m.opp))}</span>`}
    else if(f){body=`<span class="chip" style="background:${isEU(f)?EUCOL[f.k]:f.comp==='CUP'?'#6b3fa0':f.comp==='PO'?'#a5650b':f.comp==='NSC'?'#8a6d12':'#0f1f17'}">${esc(compShort(f))} ${f.neutral?'N':f.home?'D':'E'}</span><span class="mt">${esc(cname(f.opp))}</span>`}
    else{const pnd=i>=S.day?pendingOf(i):null;if(pnd)body=`<span class="chip" style="background:#9aa79f">${esc(pnd)}</span><span class="mt mut">tirage à venir</span>`;else{const s=SESS[sessOf(i)]||SESS.repos;body=`<span class="chip ${S.ov[it.date]?'ov':''}" style="background:${s.col}" title="${s.n}">${s.c}</span>`}}
    const nx=fixOf(i+1);if(!m&&!f&&nx&&nx.comp!=='FR')body+=`<span class="mt mut">Conf. presse</span>`;if(it.br&&it.wd===0)body+=`<span class="mt mut">${it.br}</span>`;
    h+=`<button class="day ${past?'past':''} ${i===S.day?'now':''} ${i===sel?'sel':''}" data-a="selday" data-v="${i}" aria-label="${esc(fdate(key))}"><span class="dn">${d.getDate()}${i===S.day?'<span class="tag r" style="padding:0 5px">auj.</span>':''}</span>${body}</button>`}
  h+=`</div><div class="legend">${Object.values(SESS).map(s=>`<span><i style="background:${s.col}"></i>${s.c} ${s.n}</span>`).join('')}<span><i style="background:#0f1f17"></i>Championnat</span><span><i style="background:#6b3fa0"></i>Coupe nationale</span><span><i style="background:#a5650b"></i>Barrage de montée</span><span><i style="background:${EUCOL.ucl}"></i>C1</span><span><i style="background:${EUCOL.uel}"></i>C2</span><span><i style="background:${EUCOL.uecl}"></i>C3</span></div>`;
  if(sel!=null&&S.cal[sel]){const it=S.cal[sel],st=S.ds[sel]||{},f=st.m||(sel>=S.day?fixOf(sel):null);h+=`<div class="card" style="margin-top:16px"><div class="row"><h3 style="text-transform:capitalize">${esc(fdate(it.date))}</h3><span class="tag">${it.br||PHASES[it.ph]}</span></div>`;
    if(f){h+=`<div><b>${esc(st.m?st.m.label:compLabel(f))}</b> : ${f.home?'à domicile contre':f.neutral?'sur terrain neutre contre':'à l’extérieur chez'} <b>${esc(cname(f.opp))}</b> (${CO[S.clubs[f.opp].c].n}, force ${S.clubs[f.opp].s}).${st.m?` Résultat : <b>${st.m.gf}–${st.m.ga}</b>.`:''}</div>`}
    else if(sel<S.day)h+=`<div>Séance effectuée : <b>${SESS[sessOf(sel)].n}</b>.</div>`;
    else{const def=S.plan[it.ph].t[it.wd],k=sessOf(sel);h+=`<div class="row" style="flex-wrap:wrap;align-items:center"><label for="dsess">Séance du jour</label><select id="dsess" data-in="ovr" data-v="${it.date}">${sessOpts(S.ov[it.date]||'',def)}</select></div><div class="mut">${SESS[k].e}. Le plan de la ${PHASES[it.ph].toLowerCase()} prévoit « ${SESS[def].n} » ce jour-là.${pendingOf(sel)?' Un match peut s’ajouter ce jour-là selon le tirage.':''}</div>`}
    h+='</div>'}
  return h},
entrainement(){const T=S.team,nov=Object.keys(S.ov).length;
  let h=`<div class="head"><h2>Entraînement</h2><span class="mut">Plan de saison par phase, modifiable à tout moment. Les journées changées à la main dans le calendrier restent prioritaires. Les jours de match remplacent la séance prévue.</span></div>
  <div class="grid" style="margin-bottom:18px"><div class="card tint"><h3>État du groupe</h3><div class="mini">${meter('Fraîcheur',T.fr,T.fr<55?'c':'')}${meter('Condition physique',T.cond,'w')}${meter('Cohésion tactique',T.tac)}${meter('Moral',T.mor)}${meter('Affûtage offensif',T.att,'c')}${meter('Solidité défensive',T.def)}${meter('Coups de pied arrêtés',T.cpa,'w')}<div>Motivation <b style="float:right;color:var(--ink)">${T.motiv>0?'+':''}${T.motiv.toFixed(1)}</b></div></div><div class="mut">Une fraîcheur sous 55 augmente fortement le risque de blessure. ${S.squad.filter(p=>p.inj).length} joueur(s) blessé(s). Avec la coupe d’Europe, prévoyez le modèle « Semaine européenne ».</div></div>
  <div class="card tint"><h3>Effets des séances</h3><div class="scroll"><table><tbody>${Object.values(SESS).map(s=>`<tr><td><span class="chip" style="background:${s.col};display:inline-block">${s.c}</span></td><td>${s.n}<br><span class="mut">${s.e}</span></td><td class="n">${s.fr>0?'+':''}${s.fr} fraîch.</td></tr>`).join('')}</tbody></table></div></div></div>`;
  h+=Object.entries(PHASES).map(([ph,n])=>{const p=S.plan[ph],days=S.cal.filter(c=>c.ph===ph);return `<div class="card" style="margin-bottom:14px"><div class="row" style="flex-wrap:wrap"><h3>${n}</h3><span class="mut">${days.length?esc(fdate(days[0].date,{day:'numeric',month:'short'}))+' – '+esc(fdate(days[days.length-1].date,{day:'numeric',month:'short'})):''}${S.cal[S.day].ph===ph?' · en cours':''}</span></div>
    <div class="presets"><span class="mut" style="align-self:center">Modèle :</span>${Object.entries(PRESETS).map(([k,x])=>`<button class="sm ${p.p===k?'pri':''}" data-a="preset" data-v="${ph}:${k}">${x.n}</button>`).join('')}</div>
    <div class="week">${p.t.map((k,i)=>`<label>${WD[i]}<select data-in="tpl" data-v="${ph}:${i}">${sessOpts(k)}</select></label>`).join('')}</div>
    <div class="row" style="justify-content:flex-start;align-items:center;gap:10px;flex-wrap:wrap"><label for="int-${ph}">Intensité</label><select id="int-${ph}" data-in="int" data-v="${ph}">${Object.entries(INT).map(([k,x])=>`<option value="${k}" ${p.int===k?'selected':''}>${x.n}</option>`).join('')}</select><span class="mut">Intense : progrès ×1,35, fatigue ×1,5, blessures ×1,8.</span></div></div>`}).join('');
  if(nov)h+=`<p><button data-a="clearov">Annuler les ${nov} séance(s) modifiée(s) à la main</button></p>`;
  return h},
championnats(){const rk=coRank();
  let h=`<div class="head"><h2>Championnats d’Europe</h2><span class="mut">${CO.length} pays, ${Object.keys(S.lg).length} divisions, ${S.clubs.length} clubs. Montées et descentes à chaque fin de saison.</span></div>
  <div class="tl" style="margin-bottom:10px;flex-wrap:wrap">${rk.map((c,r)=>`<button class="sm ${c===wc?'pri':''}" data-a="wc" data-v="${c}">${r+1}. ${CO[c].n}</button>`).join('')}</div>
  <div class="presets" style="margin-bottom:14px">${CO[wc].d.map((x,d)=>`<button class="sm ${wv==='table'&&d===wd?'pri':''}" data-a="wd" data-v="${d}">D${d+1} · ${esc(x[0])}</button>`).join('')}<button class="sm ${wv==='cup'?'pri':''}" data-a="wv" data-v="cup">${esc(CO[wc].cup)}</button><button class="sm ${wv==='po'?'pri':''}" data-a="wv" data-v="po">Montées et barrages</button><button class="sm ${wv==='hon'?'pri':''}" data-a="wv" data-v="hon">Palmarès</button><button class="sm ${wv==='tv'?'pri':''}" data-a="wv" data-v="tv">Droits TV</button></div>`;
  if(wv==='cup')return h+nscCard(wc)+cupView(wc);
  if(wv==='po')return h+poView(wc);
  if(wv==='tv')return h+tvView(wc);
  if(wv==='hon'){const H=S.honours.filter(x=>x.k==='L'+wc||x.k==='C'+wc||x.k==='T'+wc);return h+(H.length?`<div class="scroll"><table><thead><tr><th>Saison</th><th>Compétition</th><th>Vainqueur</th></tr></thead><tbody>${[...H].reverse().map(x=>`<tr><td>${x.y}-${String(x.y+1).slice(2)}</td><td>${x.k[0]==='L'?esc(lgName(wc,0)):x.k[0]==='T'?esc(TDCN(wc)):esc(CO[wc].cup)}</td><td>${esc(cname(x.id))}</td></tr>`).join('')}</tbody></table></div>`:'<p class="mut">Le palmarès se remplit à la fin de chaque saison.</p>')}
  const key=lk(wc,wd),z=S.lg[key].length;
  h+=`<div class="mut" style="margin-bottom:8px">${z} clubs · ${nRounds(z)} journées · ${wd<CO[wc].d.length-1?pcfg(wc,wd).dn+' relégué(s) direct(s)'+(pcfg(wc,wd).r.length?' + barrages':''):'division la plus basse'}${wd>0?' · '+pcfg(wc,wd-1).up+' promu(s) direct(s)'+(pcfg(wc,wd-1).r.length?' + barrages':''):''}${wd===0?' · places européennes selon le rang UEFA du pays ('+ord(rk.indexOf(wc)+1)+')':''}</div>`;
  h+=leagueTable(wc,wd)+`<div class="grid" style="margin-top:14px">${roundList(key,'last')}${roundList(key,'next')}</div>`;
  return h},
europe(){const C=ME(),stt=myEuStatus(),rent=rentals(),{c}=uefaCat();
  let h=`<div class="head"><h2>Coupes d’Europe</h2><span class="mut">Format 2024 : tours préliminaires en été, phase de ligue à 36 clubs, barrages, puis élimination directe en aller-retour.</span></div>`;
  h+=`<div class="grid" style="margin-bottom:16px"><div class="card ${stt?'tint':''}"><h3>${esc(C.n)} en Europe</h3>${stt?`<div>${stt}</div>`:'<div class="mut">Pas de coupe d’Europe cette saison. Visez le haut du classement de première division ou la coupe nationale.</div>'}${S.ffp.lpPen?`<div class="neg-v">Sanction UEFA : −${S.ffp.lpPen} points en phase de ligue.</div>`:''}
    <div class="row" style="align-items:center;flex-wrap:wrap"><label for="eupr">Prix moyen d’un billet européen</label><span><input type="number" id="eupr" min="5" max="200" value="${S.euPr}" data-in="eupr"> €</span></div>
    <label for="venue">Stade pour les matchs européens à domicile</label><select id="venue" data-in="venue"><option value="home" ${(S.euVenue||'home')==='home'?'selected':''}>Notre stade (${num(seated())} places assises, catégorie ${c})${c<3?' : refusé par l’UEFA':c<4?' : tours préliminaires seulement':''}</option>${rent.map((r,i)=>`<option value="r${i}" ${S.euVenue==='r'+i?'selected':''}>${esc(r.n)} · ${num(r.cap)} places · location ${eur(r.rent)} par match</option>`).join('')}</select>
    <div class="mut">Dans un stade loué, vous gardez la billetterie mais pas la buvette, et environ 15 % des supporters ne font pas le déplacement.${c<4?' Sans mise aux normes, l’UEFA délocalise d’office vos matchs non autorisés au stade régional.':''}</div></div>${catCard()}</div>`;
  if(S.scup){const X=S.scup,it=S.cal.find(x=>x.ev.some(e=>e.t==='SC')),mine=X.a===S.me||X.b===S.me;
    h+=`<div class="card ${mine?'tint':''}" style="margin-bottom:16px"><div class="row"><h3>${EUN.sc} ${X.y}</h3><span class="tag">${X.y===S.year&&it?fdate(it.date,{weekday:'long',day:'numeric',month:'long'}):''} · terrain neutre</span></div>
    <div class="row"><span>${esc(cname(X.a))} <span class="mut">(vainqueur ${EUS.ucl})</span></span><b>${X.sc?X.sc[0]+' – '+X.sc[1]:'contre'}</b><span>${esc(cname(X.b))} <span class="mut">(vainqueur ${EUS.uel})</span></span></div>
    <div class="mut">${X.w!=null?`${esc(cname(X.w))} remporte le trophée${X.pen?' aux tirs au but ('+X.pen+')':''}.`:'Match unique à la mi-août ; en cas d’égalité, tirs au but directement.'} Primes UEFA : ${eur(SCP.p)} par participant, ${eur(SCP.win)} de plus pour le vainqueur.${mine?'':' Pour la jouer, il faut remporter la '+EUN.ucl+' ou la '+EUN.uel+'.'}</div></div>`}
  h+=`<div class="presets" style="margin-bottom:14px">${[['coef','Coefficients UEFA'],['ucl',EUN.ucl],['uel',EUN.uel],['uecl',EUN.uecl],['qual','Tours préliminaires'],['pal','Palmarès']].map(([k,n])=>`<button class="sm ${ev===k?'pri':''}" data-a="ev" data-v="${k}">${n}</button>`).join('')}</div>`;
  if(ev==='coef'){const rk=coRank(),last=S.lastAnnual||CO.map((x,i)=>S.co[i][4]),eps=CO.map((x,i)=>i).sort((a,b)=>last[b]-last[a]).slice(0,2);
    h+=`<p class="mut">Chaque victoire rapporte 2 points et chaque nul 1 point au club (moitié en tour préliminaire), plus des bonus : 6 points pour la participation à la phase de ligue de C1, un bonus selon le classement final de la phase de ligue, et 1,5 / 1 / 0,5 point par tour atteint à partir des huitièmes en C1 / C2 / C3. Le total d’un pays est divisé par son nombre de clubs engagés, puis additionné sur cinq saisons. Les deux pays au meilleur total annuel gagnent une place de performance européenne (EPS) en C1. Les places dépendent du rang du pays dans la liste d’accès : C1, C2, C3 = phase de ligue directe ; T1 à T3 = tours de qualification ; barr. = barrages.</p>
    <div class="scroll"><table><thead><tr><th class="n">Rang</th><th>Pays</th>${[4,3,2,1,0].map(k=>`<th class="n">${S.year-1-k}-${String(S.year-k).slice(2)}</th>`).join('')}<th class="n">Total</th><th>Places la saison prochaine</th></tr></thead><tbody>`+
    rk.map((c,r)=>{return `<tr class="${c===C.c?'me':''}"><td class="n">${r+1}</td><td>${CO[c].n}</td>${S.co[c].map(v=>`<td class="n">${v.toFixed(3)}</td>`).join('')}<td class="n"><b>${coef(c).toFixed(3)}</b></td><td style="white-space:nowrap">${accSum(r)}${eps.includes(c)?' · +1 C1 (EPS)':''}</td></tr>`}).join('')+'</tbody></table></div>';
    const tc=Object.keys(S.uefa).map(Number).sort((a,b)=>S.uefa[b]-S.uefa[a]).slice(0,10);if(tc.length)h+=`<h3 style="margin:18px 0 8px">Meilleurs clubs cette saison (points UEFA)</h3><div class="scroll"><table><tbody>${tc.map(id=>`<tr class="${id===S.me?'me':''}"><td>${esc(cname(id))}</td><td class="mut">${CO[S.clubs[id].c].n}</td><td class="n">${S.uefa[id].toFixed(2)}</td></tr>`).join('')}</tbody></table></div>`}
  else if(ev==='qual')h+=qualView();
  else if(ev==='pal'){const H=S.honours.filter(x=>EUN[x.k]);h+=H.length?`<div class="scroll"><table><tbody>${[...H].reverse().map(x=>`<tr><td>${x.y}-${String(x.y+1).slice(2)}</td><td>${EUN[x.k]}</td><td>${esc(cname(x.id))}</td><td class="mut">${CO[S.clubs[x.id].c].n}</td></tr>`).join('')}</tbody></table></div>`:'<p class="mut">Aucune finale jouée pour l’instant.</p>'}
  else h+=euTable(ev);
  return h},
stade(){return stadeView()},
buvette(){const e=eco(homeOpp(),false),lv=S.buv.lv;
  return `<div class="head"><h2>Buvette</h2><span class="mut">${lv} point${lv>1?'s':''} de vente · ${num(e.bcap)} ventes possibles par match</span></div>
  <div class="grid" style="margin-bottom:14px"><div class="card tint"><div class="row"><h3>Points de vente</h3>${pips(lv)}</div><div class="mut">Chaque niveau ajoute un kiosque, réduit l’attente et débloque de nouveaux produits.</div>${lv<5?`<button data-a="upB" ${S.money<BUPG[lv+1]?'disabled':''}>Ouvrir le kiosque ${lv+1} · ${eur(BUPG[lv+1])}</button>`:'<span class="tag">Niveau maximum</span>'}</div>
  <div class="card tint"><h3>Prochain match à domicile</h3><div class="row"><span>Demande</span><b>${num(e.tot)} ventes</b></div><div class="row"><span>Clients perdus (attente)</span><b class="${e.queue>.1?'neg-v':''}">${Math.round(e.queue*100)} %</b></div><div class="row"><span>Variété de la carte</span><b>${Math.round(e.variety*100)} %</b></div><div class="row"><span>Marge prévue</span><b>${eur(e.brev-e.bcost)}</b></div></div></div>
  <div class="scroll"><table><thead><tr><th>Carte</th><th>Produit</th><th class="n">Coût</th><th class="n">Conseillé</th><th class="n">Votre prix</th><th class="n">Ventes</th><th class="n">Marge</th></tr></thead><tbody>`+
  PRODS.map(p=>{const lock=p.lv>lv,it=e.items.find(x=>x.k===p.k);return `<tr class="${lock?'lock':''}"><td><input type="checkbox" aria-label="Vendre ${esc(p.n)}" data-in="bo" data-v="${p.k}" ${S.buv.on[p.k]?'checked':''} ${lock?'disabled':''}></td><td>${p.n}${lock?` <span class="tag">kiosque ${p.lv}</span>`:''}</td><td class="n">${eur2(p.c)}</td><td class="n">${eur2(p.ref)}</td><td class="n"><input type="number" min="0.5" max="40" step="0.5" value="${S.buv.pr[p.k]}" data-in="bp" data-v="${p.k}" aria-label="Prix ${esc(p.n)}" ${lock?'disabled':''} style="width:5.5em"></td><td class="n">${it?num(it.u):'—'}</td><td class="n">${it?eur(it.rev-it.cost):'—'}</td></tr>`}).join('')+
  `</tbody></table></div><p class="mut">Au-delà de 30 % au-dessus du prix conseillé, les supporters râlent et la popularité baisse.</p>`},
sponsors(){const used=k=>S.spon.active.filter(s=>s.slot===k).length,cl2=s=>{const f=sponCl(s);return f<1?' · clause relégation −30 %':f>1?' · prime de montée +20 %':''};
  return `<div class="head"><h2>Sponsors</h2><span class="mut">${eur(sponTot())} par saison garantis (versés chaque semaine). Les montants dépendent du pays, de la division, du niveau de l’équipe, de la popularité et d’une qualification européenne. Contrats d’une saison ou plus selon la somme ; en cas de relégation le partenaire paie 30 % de moins, en cas de montée 20 % de plus.</span></div><div class="grid">`+
  SLOTS.map(sl=>`<div class="card"><div class="row"><h3>${sl.n}</h3><span class="tag">${used(sl.k)} / ${sl.max}</span></div>${S.spon.active.filter(s=>s.slot===sl.k).map(s=>`<div class="card tint" style="gap:4px"><b>${esc(s.name)}</b><div class="row mut"><span>${eur(Math.round(s.amt*sponCl(s)))} / saison${cl2(s)}${s.bonus?' · prime victoire '+eur(s.bonus):''}</span><span>${s.left>1?s.left+' saisons':'dernière saison'}</span></div><button class="sm" data-a="cancel" data-v="${s.id}">Résilier · ${eur(sRnd(s.amt*s.left*.25))}</button></div>`).join('')||'<span class="mut">Emplacement libre.</span>'}${sl.k==='naming'?`<span class="mut">Exige 20 000 places ou plus de 55 de popularité. La somme dépend de la capacité du stade.</span>`:''}</div>`).join('')+
  `</div><h3 style="margin:22px 0 10px">Offres reçues</h3><div class="scroll"><table><thead><tr><th>Entreprise</th><th>Emplacement</th><th class="n">Par saison</th><th class="n">Prime victoire</th><th class="n">Durée</th><th class="n">Total</th><th class="n">Expire</th><th></th></tr></thead><tbody>`+
  (S.spon.offers.map(o=>{const sl=SLOTS.find(x=>x.k===o.slot),full=used(o.slot)>=sl.max,req=o.slot==='naming'&&totCap()<20000&&S.pop<55;return `<tr><td>${esc(o.name)}</td><td>${sl.n}</td><td class="n">${eur(o.amt)}</td><td class="n">${eur(o.bonus)}</td><td class="n">${yrsL(o.yrs)}</td><td class="n">${eur(o.amt*o.yrs)}</td><td class="n">${o.exp} sem.</td><td><button class="sm pri" data-a="sign" data-v="${o.id}" ${full||req?'disabled':''}>${full?'Complet':req?'Stade trop petit':'Signer'}</button></td></tr>`}).join('')||'<tr><td colspan="8" class="mut">Aucune offre pour le moment.</td></tr>')+'</tbody></table></div>'},
effectif(){const {sel:x}=xi(),sq=[...S.squad].sort((a,b)=>PORD[a.pos]-PORD[b.pos]||b.ovr-a.ovr),C=ME(),wo=winOpen();
  return `<div class="head"><h2>Effectif</h2><span class="mut">${sq.length} joueurs · masse salariale ${eur(sq.reduce((a,p)=>a+psal(p),0))} / sem · valeur totale ${eur(sq.reduce((a,p)=>a+(p.loan?0:pval(p)),0))} · niveau de la division ≈ ${Math.round(lgMean(C.c,C.d))} · ${esc(winLabel())}</span></div>
  <p class="mut">La valeur dépend du niveau, de l’âge, du potentiel restant (un jeune prometteur vaut bien plus qu’un joueur confirmé de même niveau) et des années de contrat restantes. Un joueur en fin de contrat part libre en juin.</p>
  <div class="scroll"><table><thead><tr><th>Poste</th><th>Joueur</th><th>État</th><th class="n">Âge</th><th class="n">Note</th><th class="n">Pot.</th><th class="n">Contrat</th><th class="n">Salaire / sem</th><th class="n">Valeur</th><th></th></tr></thead><tbody>`+
  sq.map(p=>{const tl=S.tl[p.id];return `<tr><td><span class="pos ${p.pos}" title="${POSN[p.pos]}">${p.pos}</span></td><td style="${x.includes(p)?'font-weight:700':''}">${esc(p.n)}${p.loan?`<br><span class="mut">prêté par ${esc(cname(p.loan.club))}</span>`:''}</td><td>${p.inj?`<span class="tag r">Blessé ${p.inj} j</span>`:p.res?'<span class="tag" style="background:#dfe8f7;color:#1d3b6e">Réserve</span>':x.includes(p)?'<span class="tag g">Titulaire</span>':'<span class="tag">Remplaçant</span>'}${tl?` <span class="tag" style="background:#fbe3c4;color:#7a4a05">À vendre ${eur(tl)}</span>`:''}${p.gone?` <span class="tag r">Pré-contrat avec ${esc(cname(p.gone))}</span>`:''}${p.loan?'':mxTag(p)}</td><td class="n">${p.age}</td><td class="n"><b>${p.ovr}</b></td><td class="n">${p.pot}</td><td class="n">${p.loan?'prêt':p.ct+' an'+(p.ct>1?'s':'')}${p.rc?`<br><span class="mut">clause ${eur(p.rc)}</span>`:''}${p.gb||p.ab?`<br><span class="mut">primes${p.gb?' '+eur(p.gb)+'/but':''}${p.ab?' '+eur(p.ab)+'/match':''}</span>`:''}</td><td class="n">${eur(psal(p))}</td><td class="n">${p.loan?'—':eur(pval(p))}</td>
  <td style="white-space:nowrap">${p.loan?(p.loan.opt?`<button class="sm" data-a="lever" data-v="${p.id}" ${!wo||S.money<p.loan.opt?'disabled':''}>Lever l’option · ${eur(p.loan.opt)}</button>`:''):`<button class="sm" data-a="sellm" data-v="${p.id}">Vendre</button> <button class="sm" data-a="loanm" data-v="${p.id}" ${wo?'':'disabled'}>Prêter</button>${p.ct<=2&&!p.gone?` <button class="sm" data-a="extend" data-v="${p.id}">Prolonger</button>`:''}`}</td></tr>`}).join('')+'</tbody></table></div>'+
  loanOutTable()},
mercato(){const wo=winOpen(),tabs=[['buy','Transferts'],['search','Recherche'],['short',`Joueurs suivis${S.market.some(p=>p.fol)?' ('+S.market.filter(p=>p.fol).length+')':''}`],['news','Actualité'],['loan','Prêts'],['offers',`Offres reçues${S.offers.length?' ('+S.offers.length+')':''}`],['list','Liste des transferts']];
  let h=`<div class="head"><h2>Mercato</h2><span class="tag ${wo?'g':''}">${esc(winLabel())}</span></div>${S.ban?'<div class="alert">Interdiction de recruter : la commission de contrôle bloque les transferts payants et les prêts entrants. Seuls les joueurs libres peuvent signer.</div>':''}
  <div class="presets" style="margin-bottom:14px">${tabs.map(([k,n])=>`<button class="sm ${mv===k?'pri':''}" data-a="mv" data-v="${k}">${n}</button>`).join('')}</div>`;
  if(mv==='buy'){h+=`<p class="mut">Joueurs repérés par ${esc(S.staff.scout.n)} (recruteur, note ${S.staff.scout.r}) : un meilleur recruteur trouve de meilleurs joueurs et estime mieux leur potentiel. Faites une offre : au prix demandé elle est acceptée, jusqu’à 15 % en dessous le club peut accepter, au-delà il refuse. Trois tentatives par joueur. Une fois l’indemnité acceptée par le club, il reste à convaincre le joueur : salaire, durée, primes et clause libératoire. Les joueurs libres se négocient à tout moment. À partir du 1er janvier, les joueurs en fin de contrat peuvent signer un pré-contrat : sans indemnité, ils vous rejoignent le 1er juillet.</p>${deadline()?'<div class="alert">Derniers jours du mercato : les offres pleuvent et les clubs paient un peu plus cher.</div>':''}${S.pre&&S.pre.length?`<div class="card" style="margin-bottom:12px"><h3>Arrivées prévues le 1er juillet</h3>${S.pre.map(p=>`<div class="row"><span>${esc(p.n)} <span class="mut">${p.pos} · ${p.age} ans · ${p.ovr} · de ${esc(cname(p.from))}</span></span><b>${eur(p.w)} / sem · ${p.ct} ans</b></div>`).join('')}</div>`:''}
    <div class="scroll"><table><thead><tr><th>Poste</th><th>Joueur</th><th>Club</th><th class="n">Âge</th><th class="n">Note</th><th class="n">Potentiel estimé</th><th class="n">Valeur</th><th class="n">Prix demandé</th><th class="n">Salaire / sem</th><th>Votre offre</th></tr></thead><tbody>`+
    S.market.map(p=>{const free=p.club==null,b=bids[p.id]??p.ask;if(p.pre)return `<tr><td><span class="pos ${p.pos}">${p.pos}</span></td><td>${esc(p.n)}<br><span class="tag">fin de contrat en juin</span></td><td class="mut">${esc(clubTag(p.club))}</td><td class="n">${p.age}</td><td class="n"><b>${p.ovr}</b></td><td class="n">${p.lo===p.hi?p.lo:p.lo+'–'+p.hi}</td><td class="n">${eur(pval(p))}</td><td class="n">libre en juillet</td><td class="n">${eur(p.w)}</td><td><button class="sm pri" data-a="bid" data-v="${p.id}">Pré-contrat</button></td></tr>`;return `<tr><td><span class="pos ${p.pos}">${p.pos}</span></td><td>${esc(p.n)}</td><td class="mut">${esc(clubTag(p.club))}</td><td class="n">${p.age}</td><td class="n"><b>${p.ovr}</b></td><td class="n">${p.lo===p.hi?p.lo:p.lo+'–'+p.hi}</td><td class="n">${eur(pval(p))}</td><td class="n">${free?'libre':eur(p.ask)}</td><td class="n">${eur(p.w)}</td>
      <td style="white-space:nowrap">${free?`<button class="sm pri" data-a="bid" data-v="${p.id}" ${S.squad.length>=65?'disabled':''}>Négocier</button>`:p.agreed?`<button class="sm pri" data-a="bid" data-v="${p.id}">Contrat · indemnité ${eur(p.agreed)} acceptée</button>`:`<input type="number" min="0" step="10000" value="${b}" data-in="bidv" data-v="${p.id}" aria-label="Offre pour ${esc(p.n)}" style="width:7.5em"> <button class="sm pri" data-a="bid" data-v="${p.id}" ${!wo||S.ban||S.squad.length>=65?'disabled':''}>Offrir</button>`}</td></tr>`}).join('')+
    `</tbody></table></div><p><button data-a="mref" ${S.money<20000?'disabled':''}>Envoyer le recruteur en tournée · 20 k€</button> <span class="mut">Renouvelle toute la liste.</span></p>`}
  else if(mv==='loan'){h+=lreqView()+`<h3 style="margin:0 0 8px">Emprunter un joueur</h3><p class="mut">Prêt jusqu’à la fin de la saison. Vous payez les frais de prêt et une partie du salaire ; certains prêts incluent une option d’achat que vous pouvez lever depuis l’Effectif pendant une fenêtre.</p><div class="scroll"><table><thead><tr><th>Poste</th><th>Joueur</th><th>Club prêteur</th><th class="n">Âge</th><th class="n">Note</th><th class="n">Potentiel estimé</th><th class="n">Frais de prêt</th><th class="n">Salaire à votre charge</th><th class="n">Option d’achat</th><th></th></tr></thead><tbody>`+
    S.lmkt.map(p=>`<tr><td><span class="pos ${p.pos}">${p.pos}</span></td><td>${esc(p.n)}</td><td class="mut">${esc(clubTag(p.club))}</td><td class="n">${p.age}</td><td class="n"><b>${p.ovr}</b></td><td class="n">${p.lo===p.hi?p.lo:p.lo+'–'+p.hi}</td><td class="n">${eur(p.lfee)}</td><td class="n">${eur(Math.round(p.w*p.share))} (${Math.round(p.share*100)} %)</td><td class="n">${p.opt?eur(p.opt):'—'}</td><td><button class="sm pri" data-a="borrow" data-v="${p.id}" ${!wo||S.ban||S.squad.length>=65||S.money<p.lfee?'disabled':''}>Emprunter</button></td></tr>`).join('')+'</tbody></table></div>'+`<p class="mut" style="margin-top:14px">Pour prêter un de vos joueurs, utilisez le bouton « Prêter » dans l’Effectif (ou dans le Centre de formation pour un stagiaire de 17 ans et plus). Au plus ${LQ} joueurs prêtés en même temps, hors joueurs formés au club de 21 ans ou moins.</p>`+loanOutTable()}
  else if(mv==='search')h+=mxSearchView();else if(mv==='short')h+=mxShortView();else if(mv==='news')h+=mxNewsView();
  else if(mv==='offers'){h+=`<p class="mut">Les clubs font des offres pendant les fenêtres de transferts, pour les joueurs mis en vente et parfois spontanément pour vos meilleurs éléments. Négocier peut faire monter l’offre… ou faire fuir l’acheteur.</p><div class="scroll"><table><thead><tr><th>Joueur</th><th>Club acheteur</th><th class="n">Offre</th><th class="n">Valeur</th><th class="n">Plus-value comptable</th><th class="n">Expire</th><th></th></tr></thead><tbody>`+
    (S.offers.map(o=>{const p=S.squad.find(x=>x.id===o.pid);if(!p)return '';return `<tr><td>${esc(p.n)} <span class="mut">${p.pos} · ${p.age} ans · ${p.ovr}</span>${o.spont?' <span class="tag">spontanée</span>':''}</td><td class="mut">${esc(clubTag(o.club))}</td><td class="n"><b>${eur(o.amt)}</b></td><td class="n">${eur(pval(p))}</td><td class="n">${sg(o.amt-(p.bk||0))}</td><td class="n">${o.exp} j</td><td style="white-space:nowrap"><button class="sm pri" data-a="oacc" data-v="${o.id}">Accepter</button> <button class="sm" data-a="oneg" data-v="${o.id}" ${o.neg?'disabled':''}>Négocier</button> <button class="sm" data-a="oref" data-v="${o.id}">Refuser</button></td></tr>`}).join('')||'<tr><td colspan="7" class="mut">Aucune offre en cours.</td></tr>')+'</tbody></table></div>'}
  else{const L=Object.keys(S.tl).map(id=>S.squad.find(p=>p.id===+id)).filter(Boolean);h+=`<p class="mut">Mettez un joueur en vente depuis l’Effectif en fixant votre prix. Plus le prix dépasse la valeur du joueur, plus les offres sont rares.</p><div class="scroll"><table><thead><tr><th>Joueur</th><th class="n">Âge</th><th class="n">Note</th><th class="n">Valeur</th><th class="n">Prix demandé</th><th></th></tr></thead><tbody>`+
    (L.map(p=>`<tr><td>${esc(p.n)}</td><td class="n">${p.age}</td><td class="n">${p.ovr}</td><td class="n">${eur(pval(p))}</td><td class="n"><b>${eur(S.tl[p.id])}</b></td><td><button class="sm" data-a="sellm" data-v="${p.id}">Modifier</button> <button class="sm" data-a="unlist" data-v="${p.id}">Retirer</button></td></tr>`).join('')||'<tr><td colspan="6" class="mut">Aucun joueur sur la liste des transferts.</td></tr>')+'</tbody></table></div>'}
  return h},
staff(){return `<div class="head"><h2>Staff</h2><span class="mut">Masse salariale ${eur(Object.values(S.staff).reduce((a,s)=>a+s.sal,0))} / sem. Embaucher coûte une prime de 4 semaines de salaire.</span></div><div class="grid">`+
  ROLES.map(r=>{const c=S.staff[r.k];return `<div class="card"><h3>${r.n}</h3><div class="mut">${r.w}</div><div class="card tint" style="gap:2px"><div class="row"><b>${esc(c.n)}</b><span class="big" style="font-size:26px">${c.r}</span></div><div class="mut">En poste · ${eur(c.sal)} / sem</div></div>`+
  S.cands[r.k].map((x,i)=>`<div class="row"><span>${esc(x.n)} <b>${x.r}</b><br><span class="mut">${eur(x.sal)} / sem</span></span><button class="sm" data-a="hire" data-v="${r.k}:${i}" ${S.money<x.sal*4?'disabled':''}>Embaucher · ${eur(x.sal*4)}</button></div>`).join('')+'</div>'}).join('')+'</div>'},
centre(){return tcView()},
formation(){return ytView()},
reserve(){return resView()},
finances(){const l=S.ledger[0];let h=`<div class="head"><h2>Finances</h2><span class="mut">Trésorerie ${eur(S.money)} · droits TV ${eur(tvWeek())} / sem en ${esc(lgName(ME().c,ME().d))} · comptes arrêtés chaque dimanche</span></div><div class="grid" style="margin-bottom:18px">`;
  if(l){const all=[...Object.entries(l.rec).map(x=>[...x,0]),...Object.entries(l.dep).map(x=>[...x,1])].filter(x=>x[1]>0),mx=Math.max(...all.map(x=>x[1]));
    h+=`<div class="card"><div class="row"><h3>${esc(l.w)}</h3>${sg(l.net)}</div><div class="bars">${all.map(([k,v,d])=>`<div class="b ${d?'d':''}"><span>${k}</span><i style="width:${v/mx*100}%"></i><span>${d?'−':'+'}${eur(v)}</span></div>`).join('')}</div></div>`}
  h+=`</div>`;
  h+=tvCard();
  const f=ffpNow(),pc=x=>Math.round(x*100)+' %',okR=f.ratio<=.7,okE=f.r3>=-5e6;
  h+=`<div class="grid" style="margin-bottom:18px"><div class="card ${okR&&okE?'tint':''}"><div class="row"><h3>Fair-play financier UEFA</h3><span class="tag ${okR&&okE?'g':'r'}">${okR&&okE?'conforme':'hors limites'}</span></div>
    <div class="mut">Saison en cours. Contrôlé en fin de saison pour les clubs qualifiés en Europe : coût de l’effectif (salaires des joueurs et des entraîneurs, amortissement des transferts, frais de prêt et primes) limité à 70 % des revenus et des plus-values ; pertes limitées à 5 M€ sur trois saisons, hors investissements dans le stade et le centre de formation.</div>
    <div><div class="row"><span>Coût de l’effectif / revenus</span><b class="${okR?'':'neg-v'}">${pc(f.ratio)}</b></div><div class="meter ${okR?'':'c'}"><i style="width:${cl(f.ratio/1.2*100,0,100)}%"></i></div><div class="mut">Limite 70 % · salaires ${eur(f.wages)} · entraîneurs ${eur(f.coach)} · amortissements ${eur(f.amort)} · revenus ${eur(f.rv)} · plus-values ${eur(f.profit)}</div></div>
    <div class="row"><span>Résultat football de la saison</span><b>${sg(f.res)}</b></div><div class="row"><span>Cumul sur trois saisons</span><b class="${okE?'':'neg-v'}">${sg(f.r3)}</b></div>
    ${S.ffp.lpPen?`<div class="neg-v">Sanction en cours : −${S.ffp.lpPen} points en phase de ligue.</div>`:''}</div>
    <div class="card ${S.ban?'':'tint'}"><div class="row"><h3>Commission nationale de contrôle</h3><span class="tag ${S.ban?'r':'g'}">${S.ban?'recrutement interdit':'aucune mesure'}</span></div><div class="mut">Examen des comptes à chaque fin de saison. Trésorerie négative : interdiction de recruter jusqu’au retour à l’équilibre. Déficit supérieur à 20 % des revenus (au moins 1 M€) : rétrogradation administrative ou montée refusée.</div>
    ${S.ffp.hist.length?`<div class="scroll"><table><thead><tr><th>Saison</th><th class="n">Ratio</th><th class="n">Résultat</th></tr></thead><tbody>${[...S.ffp.hist].reverse().map(x=>`<tr><td>${x.y}-${String(x.y+1).slice(2)}</td><td class="n">${pc(x.ratio)}</td><td class="n">${sg(x.res)}</td></tr>`).join('')}</tbody></table></div>`:''}</div></div>`;
  h+=`<div class="scroll"><table><thead><tr><th>Semaine</th><th></th><th class="n">Recettes</th><th class="n">Dépenses</th><th class="n">Solde</th></tr></thead><tbody>`+(S.ledger.slice(0,22).map(x=>{const r=Object.values(x.rec).reduce((a,b)=>a+b,0);return `<tr><td>${esc(x.w)}</td><td class="mut">${x.home?'match à domicile':''}</td><td class="n">${eur(r)}</td><td class="n">${eur(r-x.net)}</td><td class="n">${sg(x.net)}</td></tr>`}).join('')||'<tr><td colspan="5" class="mut">Les premiers comptes seront arrêtés dimanche.</td></tr>')+'</tbody></table></div>';
  return h}
};
function modal(){
  const ov=$('ov'),M=S.modal;if(!M){ov.classList.remove('on');ov.innerHTML='';return}
  let h='';
  if(M.type==='setup'){const c=+setup.c;h=`<div class="dlg"><div class="hd"><h2>Nouvelle partie</h2><div class="mut">Choisissez votre pays et votre division de départ. Votre club remplace un club du milieu de tableau.</div></div><div class="bd">
    ${setupClubPick()}${setup.rc?'':`<label for="su-n">Nom de votre club</label><input type="text" id="su-n" data-in="su-n" value="${esc(setup.n)}" style="width:100%">`}
    <label for="su-c">Pays</label><select id="su-c" data-in="su-c">${CO.map((x,i)=>`<option value="${i}" ${i===c?'selected':''}>${x.n} · ${x.d.length} divisions</option>`).join('')}</select>
    <label for="su-d">Division</label><select id="su-d" data-in="su-d">${CO[c].d.map((x,d)=>`<option value="${d}" ${d===+setup.d?'selected':''}>D${d+1} · ${esc(x[0])} (${x[1]} clubs, niveau ≈ ${Math.round(lgMean(c,d))})</option>`).join('')}</select>
    <div class="mut">Plus la division est haute, plus le budget, les droits TV et le niveau des adversaires sont élevés.</div>
    <button class="pri" data-a="create">Créer le club</button>${M.cancel?'<button data-a="mclose">Annuler</button>':''}</div></div>`}
  else if(M.type==='plan'){h=`<div class="dlg"><div class="hd"><h2>Planification de la saison ${seasonLbl()}</h2><div class="mut">Choisissez un modèle de semaine et une intensité pour chaque phase. Tout reste modifiable dans l’onglet Entraînement et jour par jour dans le calendrier.</div></div><div class="bd">`+
    Object.entries(PHASES).map(([ph,n])=>{const p=S.plan[ph],days=S.cal.filter(c=>c.ph===ph);return `<div class="card tint" style="gap:8px"><div class="row"><h3>${n}</h3><span class="mut">${esc(fdate(days[0].date,{day:'numeric',month:'short'}))} – ${esc(fdate(days[days.length-1].date,{day:'numeric',month:'short'}))}</span></div><div class="btns"><select aria-label="Modèle ${n}" data-in="pp" data-v="${ph}">${Object.entries(PRESETS).map(([k,x])=>`<option value="${k}" ${p.p===k?'selected':''}>${x.n}</option>`).join('')}${PRESETS[p.p]?'':'<option selected>Personnalisé</option>'}</select><select aria-label="Intensité ${n}" data-in="int" data-v="${ph}">${Object.entries(INT).map(([k,x])=>`<option value="${k}" ${p.int===k?'selected':''}>Intensité ${x.n.toLowerCase()}</option>`).join('')}</select></div><div class="legend" style="margin:0">${p.t.map((k,i)=>`<span><i style="background:${SESS[k].col}"></i>${WD[i]} ${SESS[k].c}</span>`).join('')}</div></div>`}).join('')+
    `<button class="pri" data-a="mclose">Valider le plan et commencer</button></div></div>`}
  else if(M.type==='press'){const q=M.qs[M.i];h=`<div class="dlg"><div class="hd"><div class="mut">Salle de presse · ${esc(M.label)} · question ${M.i+1} sur ${M.qs.length}</div><h2>Conférence ${M.kind==='pre'?'d’avant-match':'d’après-match'} · ${esc(M.o)}</h2></div><div class="bd"><div class="mut">${esc(M.jour)}, ${esc(M.media)}</div><div class="q">${esc(q.t)}</div><div class="ans">${q.a.map((a,j)=>`<button data-a="ans" data-v="${j}" ${M.ans!=null?'disabled':''} class="${M.ans===j?'pick':''}">${esc(a.t)}</button>`).join('')}</div>`+
    (M.ans!=null?`<div class="react">${esc(q.a[M.ans].r)}<div style="margin-top:6px">${effTags(q.a[M.ans].eff)}</div></div><button class="pri" data-a="pnext">${M.i+1<M.qs.length?'Question suivante':'Quitter la salle de presse'}</button>`:`<button data-a="pskip">Envoyer l’adjoint à votre place</button>`)+'</div></div>'}
  else if(M.type==='report'){const r=M;h=`<div class="dlg"><div class="hd"><div class="mut">${esc(r.label)}${r.att!=null?' · '+num(r.att)+' spectateurs':''}${r.venue?' · '+esc(r.venue):''}</div><h2>Rapport de match</h2></div><div class="bd"><div class="score"><div class="t">${esc(r.H)}</div><div class="s">${r.gh} – ${r.gaw}</div><div class="t">${esc(r.A)}</div></div>
    <div class="goals">${(()=>{const hg=r.goals.filter(g=>g.us),ag=r.goals.filter(g=>!g.us),n=Math.max(hg.length,ag.length);let s='';for(let i=0;i<n;i++)s+=`<div>${hg[i]?`${hg[i].m}′ ${esc(hg[i].n)}`:''}</div><div>${ag[i]?`${esc(ag[i].n)} ${ag[i].m}′`:''}</div>`;return s||'<div class="mut">Aucun but</div><div></div>'})()}</div>
    ${r.agg?`<div class="react">${esc(r.agg)}</div>`:''}
    <div><div class="row mut"><span>Possession ${r.poss} %</span><span>${100-r.poss} %</span></div><div class="meter c"><i style="width:${r.poss}%"></i></div></div>
    <div class="row"><span>Homme du match</span><b>${esc(r.motm)}</b></div>${r.inj.length?`<div class="row"><span>Blessés</span><b class="neg-v">${esc(r.inj.join(', '))}</b></div>`:''}${r.rev!=null?`<div class="row"><span>Recettes nettes du jour</span><b>${eur(r.rev)}</b></div>`:''}
    <button class="pri" data-a="mclose">${r.friendly?'Fermer':'Aller en conférence de presse'}</button></div></div>`}
  else if(M.type==='sell'){const p=S.squad.find(x=>x.id===M.pid);if(!p){S.modal=null;return modal()}const v=pval(p);h=`<div class="dlg"><div class="hd"><h2>Vendre ${esc(p.n)}</h2><div class="mut">${POSN[p.pos]} · ${p.age} ans · note ${p.ovr} · potentiel ${p.pot} · contrat ${p.ct} an${p.ct>1?'s':''}</div></div><div class="bd">
    <div class="row"><span>Valeur marchande</span><b>${eur(v)}</b></div><div class="row"><span>Valeur comptable (reste à amortir)</span><b>${eur(p.bk||0)}</b></div>
    <label for="askp">Prix demandé (€)</label><input type="number" id="askp" min="0" step="10000" value="${S.tl[p.id]||v}" style="width:100%">
    <div class="mut">Les offres n’arrivent que pendant les fenêtres de transferts. Au-dessus de 1,5 fois la valeur, presque personne ne se manifestera. ${esc(winLabel())}.</div>
    <button class="pri" data-a="tlist" data-v="${p.id}">${S.tl[p.id]?'Modifier le prix':'Mettre sur la liste des transferts'}</button>${S.tl[p.id]?`<button data-a="unlist" data-v="${p.id}">Retirer de la liste</button>`:''}<button data-a="mclose">Annuler</button></div></div>`}
  else if(M.type==='contract'){const p=ctPlayer(M);if(!p){S.modal=null;return modal()}const d=M.d,o=M.o,c=ctCost(p,M),s=ctScore(p,M),title={buy:'Contrat de',free:'Joueur libre :',opt:'Option d’achat :',ext:'Prolongation de'}[M.mode];
    const fld=(k,lab,step,hint)=>`<label for="ct-${k}">${lab}</label><input type="number" id="ct-${k}" min="0" step="${step}" value="${o[k]}" data-in="ct" data-v="${k}" style="width:100%">${hint?`<div class="mut">${hint}</div>`:''}`;
    h=`<div class="dlg"><div class="hd"><h2>${title} ${esc(p.n)}</h2><div class="mut">${POSN[p.pos]} · ${p.age} ans · note ${p.ovr} · valeur ${eur(pval(p))}${M.fee?` · indemnité convenue ${eur(M.fee)}`:''}</div></div><div class="bd">
    <div class="card tint" style="gap:4px"><b>Demandes de l’agent</b><div class="row"><span>Salaire</span><b>${eur(d.w)} / sem</b></div><div class="row"><span>Durée souhaitée</span><b>${d.y} an${d.y>1?'s':''}</b></div><div class="row"><span>Prime à la signature</span><b>${eur(d.b)}</b></div>${d.rival?'<div class="neg-v">D’autres clubs sont sur le coup : ses exigences sont plus élevées.</div>':''}<div class="mut">Attractivité de votre club : ${Math.round(d.att*100)} / 100 (division, popularité, Europe).${M.mode==='ext'?` Salaire actuel ${eur(p.w)} / sem.`:''}</div></div>
    ${fld('w','Salaire hebdomadaire (€)',50)}
    <label for="ct-y">Durée du contrat</label><select id="ct-y" data-in="ct" data-v="y">${[1,2,3,4,5,6,7].map(y=>`<option value="${y}" ${o.y===y?'selected':''}>${y} an${y>1?'s':''} (jusqu’en ${S.year+y})</option>`).join('')}</select>
    <label for="ct-rp">Rôle promis</label><select id="ct-rp" data-in="ct" data-v="rp">${RPN.map((n,i)=>`<option value="${i}" ${(o.rp||0)===i?'selected':''}>${n}</option>`).join('')}</select><div class="mut">Une promesse de temps de jeu rassure le joueur, mais il deviendra mécontent si elle n’est pas tenue. Rôle attendu à son niveau : ${RPN[expRole(p)].toLowerCase()}.</div>
    ${fld('b','Prime à la signature (€)',1000,'Versée tout de suite. Une prime plus forte fait accepter un salaire plus bas.')}
    ${fld('gb','Prime par but (€)',100,`Environ ${Math.round(expG(p))} buts attendus par saison.`)}
    ${fld('ab','Prime par match joué (€)',100,`Environ ${expA(p)} matchs attendus par saison. Primes versées seulement si elles se réalisent.`)}
    ${fld('rc','Clause libératoire (€, 0 = aucune)',50000,'Le joueur l’apprécie, mais tout club qui paie ce montant pendant une fenêtre peut le recruter sans votre accord.')}
    <div class="card" style="gap:4px"><div class="row"><span>À payer maintenant</span><b>${eur(c.now)}</b></div><div class="row"><span>Coût par saison (salaire + primes estimées)</span><b>${eur(c.year)}</b></div><div class="row"><span>Coût total sur le contrat</span><b>${eur(c.total)}</b></div><div class="mut">Tout compte dans le coût de l’effectif du fair-play financier (indemnité étalée sur la durée du contrat).</div>
    <div><div class="row mut"><span>Accord</span><span>${s>=1?'probable':s>=.92?'possible':'peu probable'}</span></div><div class="meter ${s>=1?'':s>=.92?'w':'c'}"><i style="width:${cl((s-.6)/.5*100,3,100)}%"></i></div></div></div>
    ${M.msg?`<div class="react">${esc(M.msg)}</div>`:''}
    <button class="pri" data-a="ctgo">Proposer ce contrat (${M.tries+1}/3)</button><button data-a="ctstop">Abandonner</button></div></div>`}
  else if(M.type==='sign'){h=signView(M)}
  else if(M.type==='tneg'||M.type==='sneg'||M.type==='dday'||M.type==='treq'){h=M.type==='tneg'?tnegView(M):M.type==='sneg'?snegView(M):M.type==='dday'?ddayView(M):treqView(M);if(!h){S.modal=null;return modal()}}
  else if(M.type==='yev'){h=yEvView(M)}else if(M.type==='yfinal'){h=yFinalView(M)}else if(M.type==='ytour'){h=yTourView()}else if(M.type==='yf'){const p=byId(S.acad.y,M.pid);if(!p){S.modal=null;return modal()}h=yFiche(p)}
  else if(M.type==='loan'){h=loanModal(M);if(!h){S.modal=null;return modal()}}
  else if(M.type==='winter'){const C=ME(),st=table(lk(C.c,C.d)),pos=st.indexOf(S.me)+1,inj=S.squad.filter(p=>p.inj>14),end=S.squad.filter(p=>p.ct===1&&!p.loan&&!p.gone);
    h=`<div class="dlg"><div class="hd"><h2>Mercato d’hiver</h2></div><div class="bd"><p>La fenêtre est ouverte jusqu’au 31 janvier. Vous êtes ${ord(pos)} de ${esc(lgName(C.c,C.d))} à mi-saison.</p>
    <div class="row"><span>Trésorerie</span><b>${eur(S.money)}</b></div><div class="row"><span>Effectif</span><b>${S.squad.length} joueurs</b></div>
    ${inj.length?`<div class="row"><span>Blessés longue durée</span><b>${inj.map(p=>esc(p.n)+' ('+p.inj+' j)').join(', ')}</b></div>`:''}
    ${end.length?`<div class="row"><span>En fin de contrat en juin</span><b>${end.map(p=>esc(p.n)).join(', ')}</b></div><p class="mut">Sans prolongation, d’autres clubs peuvent leur faire signer un pré-contrat dès maintenant : ils partiraient libres. Les vendre en janvier rapporte moins, mais toujours plus que rien.</p>`:''}
    <p class="mut">En hiver, les clubs vendent 10 à 25 % plus cher, les joueurs libres sont rares, et vous pouvez rappeler un joueur prêté. Les derniers jours, les offres se multiplient.</p><div class="btns"><button class="pri" data-a="wingo">Aller au mercato</button><button data-a="mclose">Plus tard</button></div></div></div>`}
  else if(M.type==='season'){const s=S.sum;h=`<div class="dlg"><div class="hd"><h2>Bilan de la saison ${seasonLbl()}</h2></div><div class="bd"><div class="big">${ord(s.pos)} sur ${s.z} · ${s.pts} points</div><div class="mut">${esc(s.league)}</div>
    ${s.move==='up'?'<div class="react"><b>Promotion !</b> Le club monte en division supérieure : droits TV, sponsors et adversaires changent de dimension.</div>':s.move==='down'?'<div class="react"><b>Relégation.</b> Les recettes vont baisser : surveillez la masse salariale.</div>':''}
    ${s.cup?`<div class="react">Vainqueur de la ${esc(CO[ME().c].cup)} !</div>`:''}
    ${s.euRes.map(x=>`<div class="row"><span>${EUN[x.k]}</span><b>${x.win?'Vainqueur !':x.rk?ord(x.rk)+' de la phase de ligue':'participation'}</b></div>`).join('')}
    <div class="row"><span>Droits TV liés au classement</span><b>${eur(s.prize)}</b></div>
    ${s.po?`<div class="react">${s.po==='won'?'<b>Barrages gagnés !</b>':'<b>Barrages perdus.</b>'}</div>`:''}
    <div class="row"><span>Saison prochaine en Europe</span><b>${esc(tgtLabel(allocOf(S.alloc,S.me)))}</b></div>
    <div class="row"><span>Coût de l’effectif / revenus</span><b>${Math.round(s.ratio*100)} %</b></div><div class="row"><span>Résultat football de la saison</span><b>${sg(s.res)}</b></div>
    ${s.ffp.map(t=>`<div class="mut">${esc(t)}</div>`).join('')}
    ${allocOf(S.alloc,S.me)&&uefaCat().c<4?`<div class="react">Votre stade est en catégorie ${uefaCat().c} : il faut la catégorie 3 pour les tours préliminaires et la catégorie 4 pour les barrages de C1 et les phases de ligue. Mettez-le aux normes dans l’onglet Stade ou louez un stade dans l’onglet Europe.</div>`:''}
    <div class="mut">À la reprise, les montées et descentes s’appliquent dans les ${CO.length} pays, les prêts prennent fin, les contrats échus partent libres, les joueurs prennent un an et une nouvelle promotion de ${ytN()} jeunes arrive au centre.</div><button class="pri" data-a="newseason">Préparer la saison ${S.year+1}-${String(S.year+2).slice(2)}</button></div></div>`}
  ov.innerHTML=h;ov.classList.add('on');
}
const effTags=e=>[e.mor?['Moral',e.mor]:0,e.motiv?['Motivation',e.motiv]:0,e.pop?['Popularité',e.pop]:0].filter(Boolean).map(([k,v])=>`<span class="tag ${v>0?'g':'r'}">${k} ${v>0?'↑':'↓'}</span>`).join(' ')+(e.promise?' <span class="tag r">Promesse de victoire</span>':'')+(e.fine?` <span class="tag r">Amende ${eur(e.fine)}</span>`:'');
function drawChart(){const s=$('chart');if(!s)return;const W=s.clientWidth,H=s.clientHeight,d=S.hist.slice(-40);if(d.length<2){s.innerHTML='<p class="mut">La courbe apparaît après deux semaines.</p>';return}
  const lo=Math.min(0,...d),hi=Math.max(...d),m={l:58,r:10,t:10,b:20},x=i=>m.l+i*(W-m.l-m.r)/(d.length-1),y=v=>m.t+(hi-v)/(hi-lo||1)*(H-m.t-m.b);
  const pts=d.map((v,i)=>`${x(i)},${y(v)}`).join(' ');
  s.innerHTML=`<svg viewBox="0 0 ${W} ${H}"><line x1="${m.l}" x2="${W-m.r}" y1="${y(0)}" y2="${y(0)}" stroke="var(--line)"/><text x="${m.l-6}" y="${y(hi)+4}" text-anchor="end" font-size="13" fill="var(--mut)">${eur(hi)}</text><text x="${m.l-6}" y="${y(lo)}" text-anchor="end" font-size="13" fill="var(--mut)">${eur(lo)}</text><polygon points="${x(0)},${y(lo)} ${pts} ${x(d.length-1)},${y(lo)}" fill="var(--pitch)" opacity=".15"/><polyline points="${pts}" fill="none" stroke="var(--pitch)" stroke-width="2.5"/><circle cx="${x(d.length-1)}" cy="${y(d[d.length-1])}" r="4" fill="var(--club)"/></svg>`}
const chartRO=new ResizeObserver(()=>drawChart());
function afterRender(){const c=$('chart');chartRO.disconnect();if(c)chartRO.observe(c)}
function toast(t){const e=$('toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.h);toast.h=setTimeout(()=>e.classList.remove('on'),2600)}
function pay(c,cat){if(S.money<c){toast('Trésorerie insuffisante.');return false}cashOut(cat||'Divers',c);return true}
const byId=(a,id)=>a.find(x=>String(x.id)===String(id));
function setPreset(ph,k){if(!PRESETS[k])return;S.plan[ph].t=[...PRESETS[k].t];S.plan[ph].p=k}
function act(a,v,b){
  if(a==='tab'){if(location.hash.slice(1)===v){tab=v;render();window.scrollTo(0,0)}else location.hash=v;return}
  if(a==='go')advance();
  else if(a==='skip'){for(let n=0;n<60;n++){if(advance()!=='next')break;const f=fixOf(S.day),nx=fixOf(S.day+1);if(f||(nx&&nx.comp!=='FR'))break}}
  else if(a==='newseason'){S.modal=null;newSeason();tab='calendrier';sel=null;wc=null;try{history.replaceState(null,'','#calendrier')}catch(e){}}
  else if(a==='create'){newGame(+setup.c,+setup.d,(setup.n||'FC Rivebelle').trim().slice(0,40));tab='calendrier';sel=null;lastDay=-1;wc=null;location.hash='calendrier'}
  else if(a==='s3d'){S.modal={type:'s3d',id:+v}}
  else if(a==='mclose'){const M=S.modal;S.modal=null;if(M&&M.type==='report'){const ds=S.ds[S.day];if(M.friendly){}else{openPress('post',ds.m);render();return}}if(M&&(M.type==='report'))advance()}
  else if(a==='ans'){const M=S.modal;if(M&&M.ans==null){M.ans=+v;applyEff(M.qs[M.i].a[+v].eff)}}
  else if(a==='pnext'||a==='pskip'){const M=S.modal,ds=S.ds[S.day]||(S.ds[S.day]={});if(a==='pskip')S.pop=cl(S.pop-.1,5,100);if(a==='pnext'&&M.i+1<M.qs.length){M.i++;M.ans=null}else{if(M.kind==='pre')ds.pre=1;else ds.post=1;S.modal=null;if(a==='pskip')news('Votre adjoint a répondu aux journalistes à votre place.');advance()}}
  else if(a==='selday'){sel=+v;if(tab!=='calendrier'){location.hash='calendrier';return}calM=S.cal[sel].date.slice(0,7)}
  else if(a==='month'){if(v)calM=v}
  else if(a==='wc'){wc=+v;wd=0;wv='table'}else if(a==='wd'){wd=+v;wv='table'}else if(a==='wv'){wv=v}else if(a==='ev'){ev=v}
  else if(a==='preset'){const [ph,k]=v.split(':');setPreset(ph,k)}
  else if(a==='clearov'){S.ov={}}
  else if(a==='upT'){const i=+v,lv=S.stad.lv[i];if(lv<5&&pay(UPG[lv+1],'Travaux et équipements')){S.stad.lv[i]++;news(`Travaux terminés : la ${TRIBS[i].n} passe à ${num(CAP[lv+1])} places.`)}}
  else if(a==='stand'){const i=+v;if(pay(100000,'Travaux et équipements')){S.stad.stand[i]=S.stad.stand[i]?0:1;news(`${TRIBS[i].n} : ${S.stad.stand[i]?'passage en places debout':'retour aux places assises'}.`)}}
  else if(a==='upL'){const l=S.stad.lux;if(l<5&&pay(LUPG[l+1],'Travaux et équipements')){S.stad.lux++;news(`Nouvel éclairage installé : ${num(LUX[l+1])} lux.`)}}
  else if(a==='upM'){const l=S.stad.media;if(l<5&&pay(MUPG[l+1],'Travaux et équipements')){S.stad.media++;news(`Tribune de presse agrandie : ${MED[l+1]} places.`)}}
  else if(a==='loge'){if(S.stad.loges+4<=S.stad.lv[3]*8&&pay(280000,'Travaux et équipements')){S.stad.loges+=4;news('Quatre nouvelles loges VIP sont livrées en Tribune Ouest.')}}
  else if(a==='upB'){const lv=S.buv.lv;if(lv<5&&pay(BUPG[lv+1],'Travaux et équipements')){S.buv.lv++;news(`Le kiosque ${lv+1} ouvre ses volets. Nouveaux produits disponibles.`)}}
  else if(a==='fv')fv=v;else if(a==='yfiche')S.modal={type:'yf',pid:+v};else if(a==='yevc')yevDo(+v);else if(a==='yopen')yOpen();else if(a==='ytour')yTourn(v==='1');
  else if(a==='mxfol')mxFol(+v);else if(a==='mxobs')mxObs(+v);else if(a==='mxsearch')mxSearch();else if(a==='mxmis')mxMission(+v);else if(a==='tngo')tnegGo();else if(a==='tncn'){S.modal.o.tot=S.modal.cn;S.modal.o.pct=0;S.modal.o.now=S.modal.cn;delete S.modal.cn;tnegGo()}else if(a==='sngo')snegGo();else if(a==='treq')treqDo(+v);
  else if(a==='rsend')resToggle(+v,1);else if(a==='rback')resToggle(+v,0);else if(a==='ryouth')resYouth(+v);else if(a==='rclose')resClose();
  else if(a==='ytpro')ytOffer(+v);else if(a==='ytstag')ytStag(+v);else if(a==='ytacc')ytAccept(+v);else if(a==='ytref'){S.yt.offs=S.yt.offs.filter(o=>o.id!==+v);toast('Offre refusée.')}
  else if(a==='sign'){const o=byId(S.spon.offers,v);if(o){S.spon.active.push({id:o.id,name:o.name,slot:o.slot,amt:o.amt,bonus:o.bonus,left:o.yrs,d:ME().d});S.spon.offers=S.spon.offers.filter(x=>x!==o);news(`Contrat signé avec ${o.name} : ${eur(o.amt)} par saison pendant ${yrsL(o.yrs)}, soit ${eur(o.amt*o.yrs)} au total.`);if(o.slot==='naming'){S.pop=cl(S.pop-3,5,100);news(`Le stade s’appelle désormais ${o.name} Arena. Les supporters regrettent l’ancien nom.`)}}}
  else if(a==='cancel'){const s=byId(S.spon.active,v);if(s&&pay(sRnd(s.amt*s.left*.25),'Indemnités de résiliation')){S.spon.active=S.spon.active.filter(x=>x!==s);news(`Contrat avec ${s.name} résilié.`)}}
  else if(a==='mv'){mv=v}
  else if(a==='lgopen'){const [c,d]=v.split(':');wc=+c;wd=+d;wv='table';location.hash='championnats';return}
  else if(a==='mvgo'){mv=v;location.hash='mercato';return}
  else if(a==='ctgo')ctPropose();else if(a==='ctstop')ctAbandon(false);
  else if(a==='bid'){const p=byId(S.market,v);if(p)bid(p.id,bids[p.id]??p.ask)}
  else if(a==='borrow')borrow(+v);else if(a==='lever')lever(+v);else if(a==='extend')extend(+v);else if(a==='sv')sv=v;else if(a==='work'){const [k,x]=v.split(':');startWork(k,x===''?undefined:isNaN(+x)?x:+x)}else if(a==='own')setOwn(v);else if(a==='civic')civic();else if(a==='loan')borrowBank(+$('lnA').value,+$('lnY').value);else if(a==='proj')projStart(+v);else if(a==='pcancel')projCancel();else if(a==='evok')evAccept();else if(a==='evno'){S.ven.evOffer=null}else if(a==='recall')recall(+v);else if(a==='wingo'){S.modal=null;mv='buy';location.hash='mercato'}
  else if(a==='sellm')S.modal={type:'sell',pid:+v};
  else if(a==='tlist'){const x=parseFloat($('askp').value);if(x>0){S.tl[+v]=rnd(x);news(`${byId(S.squad,v).n} est placé sur la liste des transferts (${eur(S.tl[+v])}).`)}S.modal=null}
  else if(a==='unlist'){delete S.tl[+v];S.offers=S.offers.filter(o=>o.pid!==+v);if(S.modal&&S.modal.type==='sell')S.modal=null}
  else if(a==='lreqok')lreqAns(+v,1);else if(a==='lreqno')lreqAns(+v,0);
  else if(a==='loanm'){const p=byId(S.squad,v)||byId(S.acad.y,v);if(p)S.modal={type:'loan',pid:p.id,props:loanProps(p)}}
  else if(a==='loanpick'){const M=S.modal;loanOut(M.pid,+v);S.modal=null}
  else if(a==='oacc')acceptOffer(+v);else if(a==='oneg')snegOpen(+v);else if(a==='oref'){const o=S.offers.find(x=>x.id===+v);S.offers=S.offers.filter(x=>x.id!==+v);if(o)news(`Offre de ${cname(o.club)} refusée.`)}
  else if(a==='mref'){if(pay(20000,'Recrutement (scouting)')){S.market=S.market.filter(p=>p.agreed||p.fol);mkMarket(12);toast('Nouvelle liste de joueurs (les joueurs suivis sont conservés).')}}
  else if(a==='hire'){const [k,i]=v.split(':'),c=S.cands[k][+i];if(c&&pay(c.sal*4,'Primes staff')){const old=S.staff[k];S.staff[k]=c;S.cands[k].splice(+i,1,old);news(`${c.n} est nommé ${ROLES.find(r=>r.k===k).n.toLowerCase()}.`)}}
  else if(a==='prom'){const p=byId(S.acad.y,v);if(p&&S.squad.length<65){delete p.youth;delete p.stag;delete p.ry;p.ct=3;p.w=Math.max(600,wageFor(p));S.acad.y=S.acad.y.filter(x=>x!==p);S.squad.push(p);news(`${p.n} signe son premier contrat professionnel.`)}}
  else if(a==='rel'){const p=byId(S.acad.y,v);if(p)S.acad.y=S.acad.y.filter(x=>x!==p)}
  else if(a==='reset'){S.modal={type:'setup',cancel:1,prev:S.modal}}
  render();
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;e.preventDefault();act(b.dataset.a,b.dataset.v,b)});
document.addEventListener('input',e=>{const d=e.target.dataset;if(d.in==='su-n')setup.n=e.target.value;if(d.in==='bidv'){const x=parseFloat(e.target.value);if(x>=0)bids[d.v]=x}});
document.addEventListener('change',e=>{const el=e.target,k=el.dataset.in;if(!k)return;const v=el.dataset.v,x=parseFloat(el.value);
  if(k==='su-n'){setup.n=el.value;return}
  if(k==='su-c'){setup.c=+el.value;setup.d=Math.min(+setup.d,CO[setup.c].d.length-1);modal();return}
  if(k==='su-d'){setup.d=+el.value;return}
  if(k==='bidv'){if(x>=0)bids[v]=x;return}
  if(k==='mxf'){const F=mxE().f;F[v]=v==='pos'?el.value:+el.value;render();return}
  if(k==='ct'){const M=S.modal;if(M&&M.o&&x>=0)M.o[v]=v==='y'?cl(Math.round(x),1,7):Math.round(x);const id=el.id;render();if($(id))$(id).focus();return}
  if(k==='bo')S.buv.on[v]=el.checked?1:0;
  else if(k==='red')S.ven.red=el.checked?1:0;else if(k==='dyn')S.ven.dyn=el.checked?1:0;else if(k==='shut')S.ven.shuttle=el.checked?1:0;else if(k==='uref')S.ven.ultra.ref=el.checked?1:0;else if(k==='pyro')S.ven.ultra.pyro=el.checked?1:0;
  else if(k==='maint')S.ven.maint=+el.value;else if(k==='stew')S.ven.stew=+el.value;
  else if(k==='abd'&&isFinite(x))S.ven.abo.disc=cl(Math.round(x),0,50);else if(k==='vpr'&&isFinite(x))S.ven.visPr=cl(Math.round(x),5,60);else if(k==='bzp'&&isFinite(x))S.ven.bizPr=cl(Math.round(x),30,400);
  else if(k==='tpl'){const [ph,i]=v.split(':');S.plan[ph].t[+i]=el.value;S.plan[ph].p=Object.keys(PRESETS).find(p=>PRESETS[p].t.join()===S.plan[ph].t.join())||'perso'}
  else if(k==='pp')setPreset(v,el.value);
  else if(k==='int')S.plan[v].int=el.value;
  else if(k==='ovr'){if(el.value)S.ov[v]=el.value;else delete S.ov[v]}
  else if(k==='venue')S.euVenue=el.value;
  else if(!isFinite(x)){render();return}
  else if(k==='eupr')S.euPr=cl(Math.round(x),5,200);
  else if(k==='tp')S.stad.pr[+v]=cl(Math.round(x),3,150);
  else if(k==='lp')S.stad.logePr=cl(Math.round(x),200,20000);
  else if(k==='bp')S.buv.pr[v]=cl(Math.round(x*2)/2,.5,40);
  const id=el.id;render();if(id&&$(id))$(id).focus()});
function route(){const h=location.hash.slice(1);tab=TABS.some(t=>t[0]===h)?h:'accueil';render();window.scrollTo(0,0)}
window.addEventListener('hashchange',route);
function save(){try{localStorage.setItem('pdc-save-v4',JSON.stringify(S))}catch(e){}}
function start(d){
  S=null;if(d&&d.v===4)S=d;else{try{const j=JSON.parse(localStorage.getItem('pdc-save-v4')||'null');if(j&&j.v===4)S=j}catch(e){}}
  if(S&&!S.tv)tvInit();if(S&&!S.ven)venInit();if(S&&!S.tc)tcInit();if(S&&!S.yt)ytInit();if(S&&!S.res)resInit();if(S&&!S.tvh)tvSeed();if(S&&S.spon&&!S.spon.yr){S.spon.active.forEach(s=>{s.amt=Math.round(s.amt*52);s.bonus=s.bonus||0;s.left=Math.max(1,Math.round(s.left/40));s.d=ME().d});S.spon.offers=[];S.spon.yr=1;genOffers(6)}
  if(!S){newGame(4,1,'FC Rivebelle');S.modal={type:'setup'}}
  route();
}
window.claude?.hot?.snapshot?.(()=>S);

function tvView(c){const rk=coRank(),r=rk.indexOf(c),trend=c-r;
  let h=`<div class="card" style="margin-bottom:14px"><h3>Comment sont vendus les droits TV</h3><div class="mut">Chaque division vend ses droits pour 3 saisons. À l’échéance, la ligue lance un appel d’offres : les chaînes enchérissent selon le niveau des clubs et la progression du pays au classement UEFA. Plus il y a de chaînes en concurrence, plus le prix grimpe ; une seule candidate, et la ligue doit accepter une offre au rabais. Un club relégué touche un parachute la saison suivante.</div><div class="mut" style="margin-top:6px"><b>Répartition en ${esc(CO[c].n)}.</b> ${esc(tvModel(c).x)}</div>
  <div class="row" style="margin-top:8px"><span>${esc(CO[c].n)} au classement UEFA</span><b>${ord(r+1)} ${trend>0?`<span class="tag g">${trend} place(s) au-dessus de son rang habituel</span>`:trend<0?`<span class="tag r">${-trend} place(s) en dessous de son rang habituel</span>`:''}</b></div></div><div class="grid">`;
  CO[c].d.forEach((x,d)=>{const T=S.tv[lk(c,d)],z=S.lg[lk(c,d)].length,fv=tvFair(c,d);
    h+=`<div class="card ${c===ME().c&&d===ME().d?'tint':''}"><div class="row"><h3>${esc(x[0])}</h3><span class="tag">${esc(T.ch)}</span></div>
    <div class="row"><span>Contrat</span><b>${eur(T.amt)} / saison</b></div><div class="row"><span>Part moyenne par club</span><b>${eur(T.amt/z)}</b></div>
    <div class="row"><span>Échéance</span><b>${T.left<=1?'fin de saison : appel d’offres à l’été':'encore '+T.left+' saisons'}</b></div>
    <div class="row"><span>Valeur de marché estimée aujourd’hui</span><b class="${fv>=T.amt?'':'neg-v'}">${eur(r5(fv))} (${fv>=T.amt?'+':''}${Math.round((fv/T.amt-1)*100)} %)</b></div>
    ${T.bids?`<div class="mut" style="margin-top:6px">Dernier appel d’offres (${T.from}) : ${T.bids.map((b,i)=>`${i===0?'<b>':''}${esc(b.ch)} ${eur(b.amt)}${i===0?'</b>':''}`).join(' · ')}${T.prev?` · ancien contrat ${eur(T.prev)}`:''}</div>`:''}
    <div class="mut" style="margin-top:6px">Historique : ${T.hist.map(o=>`${o.y} ${esc(o.ch)} ${eur(o.amt)}`).join(' → ')}</div></div>`});
  h+=`</div><h3 style="margin:18px 0 8px">Les contrats les plus riches d’Europe</h3><div class="scroll"><table><thead><tr><th>Championnat</th><th>Pays</th><th>Diffuseur</th><th class="num">Par saison</th><th class="num">Par club</th><th class="num">Fin</th></tr></thead><tbody>${Object.values(S.tv).sort((a,b)=>b.amt-a.amt).slice(0,20).map(T=>`<tr${T.c===ME().c&&T.d===ME().d?' class="me"':''}><td>${esc(lgName(T.c,T.d))}</td><td>${esc(CO[T.c].n)}</td><td>${esc(T.ch)}</td><td class="num">${eur(T.amt)}</td><td class="num">${eur(T.amt/S.lg[lk(T.c,T.d)].length)}</td><td class="num">${T.from+3}</td></tr>`).join('')}</tbody></table></div>`;
  return h}
function tvCard(){const T=myTV(),s=tvSplit(),C=ME(),st=table(lk(C.c,C.d)),pos=st.indexOf(S.me)+1,mr=tvMerit(pos,s.z),wk=s.parts.reduce((a,p)=>a+p.amt,0);
  const lbl=p=>TVN[p.k]+` (${Math.round(s.M[p.k]*100)} %)`+(p.k==='imp'||p.k==='fac'?`, popularité ${Math.round(S.pop)}`:p.k==='rk5'?`, moyenne ${rk5Score().toLocaleString("fr-FR",{maximumFractionDigits:1})} pts sur ${s.z}`:p.k==='yth'?`, ${S.squad.filter(p=>p.age<=23&&!p.loan).length} joueurs de 23 ans ou moins`:'');
  return `<div class="card" style="margin-bottom:18px"><div class="row"><h3>Droits TV · ${esc(lgName(C.c,C.d))}</h3><span class="tag">${esc(T.ch)} · ${T.left<=1?'appel d’offres cet été':'jusqu’en '+(T.from+3)}</span></div>
  <div class="mut">Contrat de ${eur(T.amt)} par saison pour ${s.z} clubs. ${esc(s.M.x)}</div>
  ${s.parts.map(p=>`<div class="row"><span>${lbl(p)}</span><b>${eur(p.amt)}</b></div>`).join('')}
  ${s.M.rk?`<div class="row"><span>${TVN.rk} (${Math.round(s.M.rk*100)} %), si la saison finissait ${ord(pos)}</span><b>${eur(mr)}</b></div>`:''}
  ${S.para?`<div class="row"><span>Parachute de relégation</span><b>${eur(S.para*TVW)}</b></div>`:''}
  <div class="row"><span>Total estimé sur la saison</span><b>${eur(wk+mr+(S.para||0)*TVW)}</b></div></div>`}

function nscCard(c){const X=S.nsc&&S.nsc[c];if(!X)return '';const it=S.cal.find(x=>x.ev.some(e=>e.t==='NSC')),mine=X.a===S.me||X.b===S.me,pr=nscPrize(c);
  return `<div class="card ${mine?'tint':''}" style="margin-bottom:16px"><div class="row"><h3>${esc(TDCN(c))} ${X.y}</h3><span class="tag">${X.y===S.year&&it?fdate(it.date,{weekday:'long',day:'numeric',month:'long'}):''} · terrain neutre</span></div>
  <div class="row"><span>${esc(cname(X.a))} <span class="mut">(champion)</span></span><b>${X.sc?X.sc[0]+' – '+X.sc[1]:'contre'}</b><span>${esc(cname(X.b))} <span class="mut">(${X.dbl?'dauphin, le champion a réalisé le doublé':'vainqueur de la '+esc(CO[c].cup)})</span></span></div>
  <div class="mut">${X.w!=null?`${esc(cname(X.w))} remporte le trophée${X.pen?' aux tirs au but ('+X.pen+')':''}.`:'Match unique en ouverture de saison ; en cas d’égalité, tirs au but directement.'} Recette partagée : ${eur(pr)} par club, ${eur(pr)} de plus pour le vainqueur.</div></div>`}

// ---------- interface : navigation à deux niveaux, portail, fiche club, finances, recrutement, composition ----------
const NAV=[
 ['portail','Accueil',[['accueil','Portail'],['monde','Championnats'],['calendrier','Calendrier'],['championnats','Classements et coupes'],['europe','Europe']]],
 ['effectif','Effectif',[['effectif','Joueurs'],['compo','Tactique'],['entrainement','Entraînement'],['staff','Staff']]],
 ['recrut','Recrutement',[['recrutement','Vue d’ensemble'],['mercato','Mercato']]],
 ['form','Formation',[['formation','Centre de formation'],['reserve','Réserve']]],
 ['club','Club',[['club','Vue d’ensemble'],['finances','Finances'],['sponsors','Sponsors'],['boutique','Boutique']]],
 ['infra','Installations',[['stade','Stade'],['buvette','Buvette'],['centre','Centre d’entraînement']]]];
const NAVK={};NAV.forEach(([g,,s])=>s.forEach(([k])=>NAVK[k]=g));
[['accueil','Portail'],['monde','Championnats'],['compo','Tactique'],['recrutement','Recrutement'],['club','Club'],['boutique','Boutique']].forEach(t=>{if(!TABS.some(x=>x[0]===t[0]))TABS.push(t)});
const DESK=['accueil','calendrier'];
const CHEV='<svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M2 3.5 5 6.5 8 3.5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
const LGCOL=['#6a1f33','#1f3f6a','#6a4a1f','#3a2c6a','#1f5a45','#6a5a1f','#1f566a','#5a1f5e'];
const hsh=s=>{let h=7;for(const ch of String(s))h=(h*31+ch.charCodeAt(0))>>>0;return h};
const CRC=['#d4142f','#1d5fbf','#178a4a','#e0a21b','#6a35b5','#0f8c8c','#c2410c','#334155','#be185d','#0b6e4f'];
function crestMini(id,sz=16){const c=S.clubs[id];if(!c)return '';const h=hsh(c.n),a=id===S.me?'#d4142f':CRC[h%CRC.length],b=id===S.me?'#ffffff':CRC[(h>>>4)%CRC.length]===a?'#ffffff':CRC[(h>>>4)%CRC.length],t=(h>>>8)%3;
  const inner=t===0?`<path d="M8 1.5 14 3.5V8c0 3.6-2.6 5.6-6 6.6Z" fill="${b}"/>`:t===1?`<rect x="2" y="6.5" width="12" height="3" fill="${b}"/>`:`<circle cx="8" cy="8" r="3" fill="${b}"/>`;
  return `<svg class="cm" width="${sz}" height="${sz}" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 .8 15 3V8c0 4.2-3 6.4-7 7.4C4 14.4 1 12.2 1 8V3Z" fill="${a}" stroke="rgba(255,255,255,.55)" stroke-width=".8"/>${inner}</svg>`}
function nextIn(){const n=nextFix();if(!n)return '';const d=n.i-S.day;return `${esc(cname(n.f.opp))} ${n.f.neutral?'(N)':n.f.home?'(D)':'(E)'} · ${d===0?'aujourd’hui':d===1?'demain':'dans '+d+' jours'}`}
function ppTrack(){S.pp=S.pp||{};S.pc=S.pc||{};for(const key in S.lg){const n=S.lg[key].reduce((a,id)=>a+S.clubs[id].t.pj,0),c=S.pc[key];if(c&&c.n===n)continue;
  if(c&&c.n<n)S.pp[key]=c.o;else delete S.pp[key];S.pc[key]={n,o:table(key).slice()}}}
function badgeN(g){if(g==='recrut')return S.offers.length+((S.lreq||[]).length);if(g==='effectif')return S.squad.filter(p=>p.req).length;return 0}
function shell(){ppTrack();const C=ME(),g=NAVK[tab]||'portail',G=NAV.find(x=>x[0]===g),it=S.cal[S.day];
  $('mainnav').innerHTML=NAV.map(([k,n,subs])=>{const b=badgeN(k);return `<div class="ng ${k===g?'on':''}"><a href="#${subs[0][0]}" class="ngm">${n}${b?`<span class="bdg">${b}</span>`:''}${CHEV}</a><div class="dd">${subs.map(([s,sn])=>`<a href="#${s}" class="${s===tab?'on':''}">${sn}</a>`).join('')}</div></div>`}).join('');
  $('grp').innerHTML=`${crestMini(S.me,20)}<span>${esc(G[1])}</span>`;
  $('tabs').innerHTML=G[2].map(([k,n])=>`<a href="#${k}" class="${k===tab?'on':''}">${n}</a>`).join('');
  $('datebox').innerHTML=`<b>${esc(new Date(it.date).toLocaleDateString('fr-FR',{weekday:'short',day:'numeric',month:'numeric',year:'numeric'}))}</b><span>${S.over?'Saison terminée':nextIn()||esc(it.br||PHASES[it.ph])}</span>`;
  const P=power(),rk=myRank(),z=S.lg[lk(C.c,C.d)].length;
  $('kpis').innerHTML=[[eur(S.money),'Trésorerie',S.money<0?'neg-v':''],[Math.round(S.pop)+'/100','Popularité'],[C.t.pj?ord(rk)+' / '+z:'—','Classement'],[P.ov.toFixed(1),'Force']].map(([b,s,c])=>`<div class="kpi"><span>${s}</span><b class="${c||''}">${b}</b></div>`).join('');
  const dk=DESK.includes(tab);$('desk').style.display=dk?'':'none';if(dk){$('fig').innerHTML=stadium();$('side').innerHTML=side()}else{$('fig').innerHTML='';$('side').innerHTML=''}
  $('gobtn').innerHTML=(S.over?'Saison suivante':'Continuer')+' <span aria-hidden="true">»</span>';$('gobtn').dataset.a=S.over?'newseason':'go';$('skipbtn').style.display=S.over?'none':'';
}
// ----- cartes de championnat -----
function zoneKinds(c,d,n){return zoneTags(c,d,n).map(h=>{if(!h)return null;const t=h.replace(/<[^>]+>/g,'').trim();let col=(h.match(/background:([^;"]+)/)||[])[1];
  if(/Barrage ↓/.test(t))col='#e08a2a';else if(/Barrage ↑/.test(t))col='#8bbf3f';else if(/Montée/.test(t))col='#2fa35d';else if(/Relégation/.test(t))col='#d4142f';return {t:t.replace(/ \(coupe\)/,''),col:col||'#888'}})}
function lgCard(c,d,o={}){const key=lk(c,d),t=table(key),zk=zoneKinds(c,d,t.length),pp=S.pp&&S.pp[key],mine=key===lk(ME().c,ME().d);
  const hold=d===0?[...S.honours].reverse().find(x=>x.k==='L'+c):null,lead=t[0],best=[...t].sort((a,b)=>S.clubs[b].t.bp-S.clubs[a].t.bp)[0];
  const leg=[];zk.forEach(z=>{if(z&&!leg.some(l=>l.t===z.t))leg.push(z)});
  const rows=t.map((id,i)=>{const x=S.clubs[id].t,pv=pp?pp.indexOf(id):-1,mv=pv<0||!x.pj?'<span class="mvn">–</span>':pv>i?'<span class="mvu" title="Gagne '+(pv-i)+' place(s)">▲</span>':pv<i?'<span class="mvd" title="Perd '+(i-pv)+' place(s)">▼</span>':'<span class="mvn">–</span>';
    return `<tr class="${id===S.me?'me':''}"><td class="zb" style="--z:${zk[i]?zk[i].col:'transparent'}">${i+1}</td><td class="mvc">${mv}</td><td class="cl">${crestMini(id)}<button class="lnk" data-a="s3d" data-v="${id}" title="Voir l’effectif de ${esc(S.clubs[id].n)}">${esc(S.clubs[id].n)}</button></td><td class="n">${x.pj}</td><td class="n">${x.bp-x.bc>0?'+':''}${x.bp-x.bc}</td><td class="n"><b>${x.pts}</b></td></tr>`}).join('');
  return `<section class="lgc ${mine?'mine':''}" style="--lg:${LGCOL[c%LGCOL.length]}"><header><div class="lgt"><span class="lgb">D${d+1}</span><div><h3>${esc(lgName(c,d))}</h3><span class="ctry">${esc(CO[c].k)} · ${esc(CO[c].n)}</span></div></div>${o.link===false?'':`<button class="sm ghost" data-a="lgopen" data-v="${c}:${d}" aria-label="Classement complet ${esc(lgName(c,d))}">Détail</button>`}</header>
  <dl class="lgi"><div><dt>${hold?'Tenant du titre':'Leader'}</dt><dd>${crestMini(hold?hold.id:lead)} ${esc(cname(hold?hold.id:lead))}</dd></div><div><dt>Meilleure attaque</dt><dd>${S.clubs[best].t.pj?`${esc(cname(best))} (${S.clubs[best].t.bp})`:'–'}</dd></div></dl>
  <div class="lgtb"><table><thead><tr><th class="n">Pl.</th><th></th><th>Équipe</th><th class="n">J</th><th class="n">Diff.</th><th class="n">Pts</th></tr></thead><tbody>${rows}</tbody></table></div>
  ${leg.length?`<div class="lgl">${leg.map(l=>`<span><i style="background:${l.col}"></i>${esc(l.t)}</span>`).join('')}</div>`:''}</section>`}
function tile(lab,val,sub,act){return `<${act?'a href="#'+act+'"':'div'} class="tile"><span class="tl1">${lab}</span><b>${val}</b>${sub?`<span class="mut">${sub}</span>`:''}</${act?'a':'div'}>`}
V.monde=function(){const C=ME();let h=`<div class="head"><h2>Championnats</h2><span class="mut">Saison ${seasonLbl()} · flèches : évolution depuis la dernière journée</span></div><div class="lgg">`;
  h+=lgCard(C.c,C.d);if(C.d>0)h+=lgCard(C.c,0);CO.forEach((x,c)=>{if(c!==C.c)h+=lgCard(c,0)});if(C.d===0&&CO[C.c].d.length>1)h+=lgCard(C.c,1);
  return h+'</div>'};
V.accueil=function(){const C=ME(),n=nextFix(),rk=myRank(),z=S.lg[lk(C.c,C.d)].length,T=S.team,X=mxE();
  let h=`<div class="tiles">${tile('Prochaine rencontre',n?esc(cname(n.f.opp)):'—',n?`${esc(compLabel(n.f))} · ${esc(fdate(S.cal[n.i].date,{weekday:'short',day:'numeric',month:'short'}))}`:'',  'calendrier')}${tile('Classement',C.t.pj?ord(rk)+' / '+z:'—',`${esc(lgName(C.c,C.d))} · ${C.t.pts} pts`,'monde')}${tile('Trésorerie',eur(S.money),`Masse salariale ${eur(S.squad.reduce((a,p)=>a+psal(p),0))} / sem`,'finances')}${tile('Vestiaire',Math.round(T.mor)+' / 100',`Moral · ${S.squad.filter(p=>p.hap<35||p.req).length} joueur(s) mécontent(s)`,'effectif')}${tile('Mercato',esc(winOpen()?'Ouvert':'Fermé'),`${S.offers.length} offre(s) reçue(s) · ${S.market.filter(p=>p.fol).length} suivi(s)`,'recrutement')}</div>`;
  h+=`<div class="pgrid"><div>${lgCard(C.c,C.d)}</div><div class="card"><div class="row"><h3>Actualités du club</h3><a href="#club" class="lnk">Fiche du club</a></div><ul class="feed">${S.news.slice(0,9).map(x=>`<li><span class="mut">${esc(x.w)}</span>${esc(x.t)}</li>`).join('')}</ul></div>
  <div class="card"><div class="row"><h3>Autour du mercato</h3><a href="#recrutement" class="lnk">Recrutement</a></div><ul class="feed">${[...X.rum.slice(0,3).map(r=>`<li><span class="mut">${esc(r.md||'Rumeur')}</span>${esc(r.t)}</li>`),...X.feed.slice(0,5).map(f=>`<li><span class="mut">Transfert</span>${esc(f.t)}${f.fee?' · '+eur(f.fee):''}</li>`)].join('')||'<li class="mut">Rien à signaler pour l’instant.</li>'}</ul></div></div>`;
  return h};
// ----- historique des transferts du club -----
function trfLog(dir,p,club,fee,kind){S.trf=S.trf||[];S.trf.unshift({y:S.year,dir,n:p.n,pos:p.pos,club,fee:fee||0,k:kind||''});S.trf=S.trf.slice(0,80)}
{const _s=signP;signP=function(p,fee){const fr=p.club;_s(p,fee);trfLog(1,p,fr,fee,fee?'':'libre')}}
{const _m=mxSold;mxSold=function(p,fee,club,of){trfLog(0,p,club,fee);return _m(p,fee,club,of)}}
{const _l=loanDo;loanDo=function(p,pr){const r=_l(p,pr);if(r!==false&&S.out.some(o=>o.p===p))trfLog(0,p,pr&&pr.club,0,'prêt');return r}}
{const _b=borrow;borrow=function(id){const p=S.lmkt.find(x=>x.id===id),fr=p&&p.club;_b(id);if(p&&S.squad.includes(p))trfLog(1,p,fr,p.lfee||0,'prêt')}}
// ----- fiche du club -----
function kit(a,b,st){return `<svg width="46" height="52" viewBox="0 0 46 52" aria-hidden="true"><path d="M14 3 L4 9 L1 20 L8 23 L10 18 V49 H36 V18 L38 23 L45 20 L42 9 L32 3 Q23 9 14 3 Z" fill="${a}" stroke="rgba(0,0,0,.35)"/>${st?`<path d="M19 6 V49 H27 V6" fill="${b}"/>`:`<path d="M14 3 Q23 9 32 3" fill="none" stroke="${b}" stroke-width="3"/><path d="M1 20 L8 23 M45 20 L38 23" stroke="${b}" stroke-width="3"/>`}</svg>`}
function repLabel(){const p=S.pop,d=ME().d;return p>=80&&d===0?'Continentale':p>=60?'Nationale':p>=35?'Régionale':'Locale'}
V.club=function(){const C=ME(),n=nextFix(),sq=S.squad.filter(p=>!p.loan),{sel}=xi();if(!S.found)S.found=1880+hsh(C.n)%85;
  const cap=[...sq].sort((a,b)=>(b.ovr+b.age*.6+(b.pers==='lead'?6:0))-(a.ovr+a.age*.6+(a.pers==='lead'?6:0)))[0],
    young=[...S.squad.filter(p=>p.age<=21),...S.acad.y].sort((a,b)=>b.pot-a.pot)[0],cap0=S.stad.lv.reduce((a,l)=>a+CAP[l],0);
  const pal=S.honours.filter(x=>x.id===S.me),trs=(S.trf||[]).filter(x=>x.y===S.year),inn=trs.filter(x=>x.dir===1),outt=trs.filter(x=>x.dir===0),sum=a=>a.reduce((s,x)=>s+x.fee,0);
  const hist=[...(S.tvh||[])].reverse(),cur={pos:myRank(),z:S.lg[lk(C.c,C.d)].length,d:C.d,now:1};const pts=C.t.pj?[...hist,cur]:hist;
  const W=300,H=110,px=i=>14+i*(W-28)/Math.max(1,pts.length-1),py=x=>8+((x.d*20+x.pos-1)/((Math.max(...pts.map(q=>q.d),C.d)+1)*20))*(H-26);
  const chart=pts.length?`<svg viewBox="0 0 ${W} ${H}" class="hch" role="img" aria-label="Classements des dernières saisons"><line x1="10" x2="${W-10}" y1="8" y2="8" stroke="var(--line)"/>${pts.length>1?`<polyline points="${pts.map((x,i)=>px(i)+','+py(x)).join(' ')}" fill="none" stroke="var(--club)" stroke-width="2"/>`:''}${pts.map((x,i)=>`<circle cx="${px(i)}" cy="${py(x)}" r="4" fill="${x.now?'var(--bg)':'var(--club)'}" stroke="var(--club)" stroke-width="2"/><text x="${px(i)}" y="${py(x)-8}" text-anchor="middle" font-size="10" fill="var(--mut)">${x.pos}e D${x.d+1}</text>`).join('')}</svg>`:'<p class="mut">L’historique se dessine à la fin de la première saison.</p>';
  const trRows=(a,lab)=>a.length?a.slice(0,8).map(x=>`<div class="trr"><span>${esc(x.n)} <span class="mut">${x.pos}</span></span><span class="mut">${x.club!=null?crestMini(x.club)+' '+esc(cname(x.club)):'—'}</span><b>${x.k==='prêt'?'Prêt':x.fee?eur(x.fee):'Libre'}</b></div>`).join(''):`<div class="mut">${lab} cette saison.</div>`;
  return `<div class="clubhd"><svg width="64" height="74" viewBox="0 0 48 56" aria-hidden="true"><path d="M24 2 L45 9 V28 C45 42 35 50 24 54 C13 50 3 42 3 28 V9 Z" fill="#fff"/><path d="M24 6 L41 12 V28 C41 39 33 46 24 50 Z" fill="#d4142f"/><circle cx="24" cy="27" r="8" fill="#fff" stroke="#0e3a22" stroke-width="2"/></svg>
   <div class="cn"><h2>${esc(C.n)}</h2><span class="mut">${esc(CO[C.c].n)} · ${esc(lgName(C.c,C.d))}</span></div><div class="kits">${myKits()}</div>
   <dl class="meta"><div><dt>Statut</dt><dd>Professionnel</dd></div><div><dt>Fondé en</dt><dd>${S.found}</dd></div><div><dt>Stade</dt><dd>${esc(venName())} · ${num(cap0)} places</dd></div><div><dt>Réputation</dt><dd>${repLabel()}</dd></div></dl></div>
  <div class="tiles">${tile('Classement actuel',C.t.pj?ord(myRank())+' / '+cur.z:'—',esc(lgName(C.c,C.d)),'monde')}${tile('Prochaine rencontre',n?esc(cname(n.f.opp)):'—',n?esc(compLabel(n.f))+' · '+esc(fdate(S.cal[n.i].date,{day:'numeric',month:'short'})):'','calendrier')}${tile('Entraîneur',esc(S.staff.coach.n),'Note '+S.staff.coach.r,'staff')}${tile('Capitaine',cap?esc(cap.n):'—',cap?`${POSN[cap.pos]} · ${cap.age} ans · ${cap.ovr}`:'','effectif')}${tile('Jeune prometteur',young?esc(young.n):'—',young?`${young.age} ans · potentiel ${young.youth?'estimé ':''}${young.pot}`:'','formation')}</div>
  <div class="c4"><div class="card"><div class="row"><h3>Équipe première</h3><a class="lnk" href="#compo">Tactique</a></div><div class="xil">${[...S.squad].filter(p=>!p.res).sort((a,b)=>(sel.includes(b)-sel.includes(a))||PORD[a.pos]-PORD[b.pos]||b.ovr-a.ovr).map((p,i)=>`<div class="${sel.includes(p)?'':'sub'}"><span class="pos ${p.pos}">${sel.includes(p)?p.pos:'R'}</span><span>${esc(p.n)}</span>${p.inj?'<span class="tag r">Blessé</span>':''}<b class="nb">${p.ovr}</b></div>`).join('')}</div></div>
  <div class="card"><h3>Historique en championnat</h3>${chart}<h3>Palmarès</h3>${pal.length?pal.slice().reverse().map(x=>`<div class="row"><span>🏆 ${x.k[0]==='L'?esc(lgName(+x.k.slice(1),0)):x.k[0]==='C'?esc(CO[+x.k.slice(1)].cup):x.k[0]==='T'?esc(TDCN(+x.k.slice(1))):esc(EUN[x.k]||x.k)}</span><span class="mut">${x.y}-${String(x.y+1).slice(2)}</span></div>`).join(''):'<div class="mut">Pas encore de trophée. La vitrine attend.</div>'}</div>
  <div class="card"><h3>Transferts ${seasonLbl()}</h3><div class="row"><b>Arrivées (${inn.length})</b><span>${eur(sum(inn))}</span></div>${trRows(inn,'Aucune arrivée')}<div class="row" style="margin-top:8px"><b>Départs (${outt.length})</b><span>${eur(sum(outt))}</span></div>${trRows(outt,'Aucun départ')}</div>
  <div class="card"><h3>Actualités du club</h3><ul class="feed">${S.news.slice(0,10).map(x=>`<li><span class="mut">${esc(x.w)}</span>${esc(x.t)}</li>`).join('')}</ul></div></div>`};
// ----- finances : tableau de bord -----
function finTop(){const F=S.fy,l=S.ledger[0]||{rec:{},dep:{}},tot=o=>Object.values(o).reduce((a,b)=>a+b,0),rv=tot(F.rev),dp=tot(F.dep);
  const wks=S.ledger.slice(0,8),avg=wks.length?wks.reduce((a,x)=>a+x.net,0)/wks.length:0,left=Math.max(0,Math.round((S.cal.length-S.day)/7)),proj=S.money+avg*left;
  const wage=S.squad.reduce((a,p)=>a+psal(p),0),wkRev=wks.length?wks.reduce((a,x)=>a+tot(x.rec),0)/wks.length:0,ratio=wkRev?wage/wkRev:0,res=Math.max(0,S.money-wage*8),f=ffpNow(),ok=f.ratio<=.7&&f.r3>=-5e6;
  const tb=(o,last,t)=>`<table class="ft"><thead><tr><th>Détail</th><th class="n">Total</th><th class="n">%</th><th class="n">Dern. sem.</th></tr></thead><tbody>${Object.entries(o).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`<tr><td>${esc(k)}</td><td class="n">${eur(v)}</td><td class="n">${t?Math.round(v/t*100):0} %</td><td class="n">${last[k]?eur(last[k]):'–'}</td></tr>`).join('')||'<tr><td colspan="4" class="mut">Premières écritures dimanche.</td></tr>'}</tbody></table>`;
  return `<div class="fgrid"><div class="card fmain"><div class="fsold"><div><span class="mut">Solde général</span><div class="big ${S.money<0?'neg-v':'acc'}">${eur(S.money)}</div></div><div><span class="mut">Projection fin de saison</span><div class="big2 ${proj<0?'neg-v':''}">${eur(proj)}</div><span class="mut">${sg(Math.round(avg))} / sem en moyenne sur ${wks.length||0} sem.</span></div><div><span class="mut">Résultat de la saison</span><div class="big2">${sg(rv-dp)}</div></div></div><div class="chart" id="chart"></div>
    <div class="f2"><div><div class="row"><h3>Revenus</h3><b class="pos-v">${eur(rv)}</b></div>${tb(F.rev,l.rec,rv)}</div><div><div class="row"><h3>Dépenses</h3><b class="neg-v">${eur(dp)}</b></div>${tb(F.dep,l.dep,dp)}</div></div></div>
  <div class="fside"><div class="card"><span class="tl1">Capacité de recrutement</span><b class="big2 acc">${eur(res)}</b><span class="mut">Trésorerie moins huit semaines de salaires</span><div class="meter"><i style="width:${S.money>0?cl(res/S.money*100,0,100):0}%"></i></div><div class="row"><span class="mut">Achats cette saison</span><span>${eur(F.dep['Achats de joueurs']||0)}</span></div><div class="row"><span class="mut">Ventes cette saison</span><span>${eur(F.sale)}</span></div></div>
  <div class="card"><span class="tl1">Masse salariale</span><b class="big2">${eur(wage)} <small>/ sem</small></b><span class="mut">${Math.round(ratio*100)} % des revenus hebdomadaires moyens</span><div class="meter ${ratio>.7?'c':''}"><i style="width:${cl(ratio*100,0,100)}%"></i></div></div>
  <div class="card"><span class="tl1">Fair-play financier</span><b class="${ok?'pos-v':'neg-v'}">${ok?'✓ Conforme':'✗ Hors limites'}</b><span class="mut">Coût de l’effectif : ${Math.round(f.ratio*100)} % des revenus (limite 70 %)</span></div>
  <div class="card"><span class="tl1">Commission de contrôle</span><b class="${S.ban?'neg-v':'pos-v'}">${S.ban?'Recrutement interdit':'Aucune mesure'}</b></div></div></div>`}
{const _f=V.finances;V.finances=function(){const h=_f();const i=h.indexOf('<div class="grid"');return h.slice(0,i)+finTop()+h.slice(i)}}
// ----- recrutement : vue d’ensemble -----
const GRADES=[[7,'A+','Priorité'],[4,'A','Excellent'],[1.5,'B+','Très bon'],[-1,'B','Bon'],[-4,'C+','Correct'],[-99,'C','Insuffisant']];
function grade(p,avg){const mid=(p.lo+p.hi)/2,sc=Math.max(p.ovr-avg,p.age<=23?(mid-avg)*.7-1:-99,p.age<=20?(mid-avg)*.55:-99)-(p.age>=31?2:0);return GRADES.find(g=>sc>=g[0])}
function valRange(p){if(p.club==null)return 'Libre';if(p.pre)return 'Pré-contrat';const a=pval({...p,pot:p.lo}),b=pval({...p,pot:p.hi}),lo=Math.min(a,p.ask||a),hi=Math.max(b,p.ask||b);return lo===hi?eur(lo):`${eur(lo)} – ${eur(hi)}`}
V.recrutement=function(){const X=mxE(),avg=teamAvg(),wo=winOpen(),C=ME(),list=S.market.map(p=>({p,g:grade(p,avg)})).sort((a,b)=>GRADES.indexOf(a.g)-GRADES.indexOf(b.g)||b.p.ovr-a.p.ovr),good=list.filter(x=>GRADES.indexOf(x.g)<=2).length,res=Math.max(0,S.money-S.squad.reduce((a,p)=>a+psal(p),0)*8);
  let h=`<div class="head"><h2>Recrutement</h2><span class="tag ${wo?'g':''}">${esc(winLabel())}</span></div>
  <div class="tiles">${tile('Conseils',good+' joueur(s) recommandé(s)','Note B+ ou mieux','recrutement')}${tile('Budget transferts / salaires',eur(res),'Masse salariale '+eur(S.squad.reduce((a,p)=>a+psal(p),0))+' / sem','finances')}${tile('Recherche ciblée',(3-X.srch)+' / 3 cette semaine','Créer une recherche','mercato')}${tile('Mission de détection',X.miss?esc(CO[X.miss.c].n):'Aucune',X.miss?'Retour dans '+X.miss.left+' sem.':'Envoyer le recruteur','mercato')}${tile('Joueurs suivis',String(S.market.filter(p=>p.fol).length),'Observations et rapports','mercato')}</div>
  <div class="card"><div class="row"><h3>${list.length} joueurs repérés</h3><span class="mut">Recruteur ${esc(S.staff.scout.n)} · note ${S.staff.scout.r} · note moyenne de votre onze ${avg.toFixed(1)}</span></div>
  <div class="scroll"><table class="rt"><thead><tr><th>Statut</th><th>Nom</th><th class="n">Âge</th><th>Pays</th><th>Club</th><th>Division</th><th>Poste</th><th>Efficacité</th><th class="n">Montant transfert</th><th>Recommandation</th><th></th></tr></thead><tbody>`+
  list.map(({p,g})=>{const cb=p.club!=null?S.clubs[p.club]:null,st=[p.agreed?['Accord','g']:0,p.riv!=null?['Rival','r']:0,p.fol?['Suivi','b']:0,p.kn?['Obs '+p.kn,'o']:0,p.club==null?['Libre','g']:0,p.pre?['Fin ct.','']:0].filter(Boolean);
    const ef=cl(50+(p.ovr-avg)*5,4,100);
    return `<tr><td>${st.map(([t,c])=>`<span class="chip2 ${c}">${t}</span>`).join(' ')||'<span class="mut">—</span>'}</td><td><b>${esc(p.n)}</b>${p.src?`<br><span class="mut">${esc(p.src)}</span>`:''}</td><td class="n">${p.age}</td><td>${cb?esc(CO[cb.c].n):'—'}</td><td>${cb?crestMini(p.club)+' '+esc(cb.n):'<span class="mut">Sans club</span>'}</td><td class="mut">${cb?esc(lgName(cb.c,cb.d)):'—'}</td><td><span class="pos ${p.pos}">${p.pos}</span> <span class="mut">${POSN[p.pos]}</span></td>
    <td><span class="eff" title="Note ${p.ovr}, potentiel estimé ${p.lo===p.hi?p.lo:p.lo+'–'+p.hi}"><i style="width:${ef}%"></i></span> <span class="mut">${p.ovr}</span></td><td class="n"><span class="vchip">${valRange(p)}</span></td><td><span class="gr g${GRADES.indexOf(g)}">${g[1]}</span> ${g[2]}</td>
    <td style="white-space:nowrap"><button class="sm" data-a="mxfol" data-v="${p.id}" aria-label="${p.fol?'Ne plus suivre':'Suivre'} ${esc(p.n)}">${p.fol?'★':'☆'}</button> <button class="sm pri" data-a="bid" data-v="${p.id}" ${(p.club!=null&&!p.pre&&(!wo||S.ban))||S.squad.length>=65?'disabled':''}>${p.agreed?'Contrat':p.club==null?'Négocier':p.pre?'Pré-contrat':'Offre'}</button></td></tr>`}).join('')+`</tbody></table></div></div>
  <div class="c4" style="margin-top:14px"><div class="card"><div class="row"><h3>Offres reçues</h3><span class="tag">${S.offers.length}</span></div>${S.offers.slice(0,4).map(o=>{const p=S.squad.find(x=>x.id===o.pid);return `<div class="row"><span>${p?esc(p.n):'?'} <span class="mut">· ${esc(cname(o.club))}</span></span><b>${eur(o.amt)}</b></div>`}).join('')||'<div class="mut">Aucune offre pour vos joueurs.</div>'}<a class="lnk" href="#mercato" data-a="mvgo" data-v="offers">Gérer les offres</a></div>
  <div class="card"><h3>Équipe de recrutement</h3><div class="row"><span>Recruteur · ${esc(S.staff.scout.n)}</span>${pips(Math.ceil(S.staff.scout.r/20))}</div><div class="row"><span>Analyse vidéo</span>${pips(tcL('video'))}</div><div class="mut">Un meilleur recruteur propose de meilleurs joueurs et resserre les estimations de potentiel.</div></div>
  <div class="card"><h3>Rumeurs</h3><ul class="feed">${X.rum.slice(0,4).map(r=>`<li><span class="mut">${esc(r.md||'')}</span>${esc(r.t)}</li>`).join('')||'<li class="mut">Aucune rumeur.</li>'}</ul></div>
  <div class="card"><h3>Marché</h3><b class="${wo?'pos-v':''}">${wo?'Fenêtre ouverte':'Fenêtre fermée'}</b><div class="mut">${esc(winLabel())}</div><div class="row"><span class="mut">Record d’achat du club</span><span>${X.crec.buy?eur(X.crec.buy):'–'}</span></div><div class="row"><span class="mut">Record de vente du club</span><span>${X.crec.sell?eur(X.crec.sell):'–'}</span></div></div></div>`;
  return h};

// ---------- tactique : formations, rôles, consignes individuelles et d'équipe ----------
const SG=c=>c==='GB'?'G':c[0]==='D'?'D':c[0]==='M'?'M':'A';
const FORMS={
 '442':{n:'4-4-2',s:[['GB',50,91],['DG',12,71],['DC',37,75],['DC',63,75],['DD',88,71],['MG',12,45],['MC',37,50],['MC',63,50],['MD',88,45],['BU',32,17],['BU',68,17]]},
 '433':{n:'4-3-3',s:[['GB',50,91],['DG',12,71],['DC',37,75],['DC',63,75],['DD',88,71],['MC',28,50],['MDC',50,59],['MC',72,50],['AG',15,21],['BU',50,15],['AD',85,21]]},
 '4231':{n:'4-2-3-1',s:[['GB',50,91],['DG',12,71],['DC',37,75],['DC',63,75],['DD',88,71],['MDC',36,58],['MDC',64,58],['MOG',14,35],['MOC',50,37],['MOD',86,35],['BU',50,14]]},
 '451':{n:'4-5-1',s:[['GB',50,91],['DG',12,71],['DC',37,75],['DC',63,75],['DD',88,71],['MG',10,43],['MC',31,50],['MDC',50,58],['MC',69,50],['MD',90,43],['BU',50,15]]},
 '352':{n:'3-5-2',s:[['GB',50,91],['DC',25,75],['DC',50,77],['DC',75,75],['MG',8,46],['MC',31,48],['MDC',50,59],['MC',69,48],['MD',92,46],['BU',34,17],['BU',66,17]]},
 '532':{n:'5-3-2',s:[['GB',50,91],['DG',8,64],['DC',28,75],['DC',50,77],['DC',72,75],['DD',92,64],['MC',28,48],['MC',50,52],['MC',72,48],['BU',34,17],['BU',66,17]]},
 '343':{n:'3-4-3',s:[['GB',50,91],['DC',25,75],['DC',50,77],['DC',75,75],['MG',10,47],['MC',37,52],['MC',63,52],['MD',90,47],['AG',17,20],['BU',50,15],['AD',83,20]]}};
const CODEN={GB:'Gardien',DC:'Défenseur central',DG:'Latéral gauche',DD:'Latéral droit',MDC:'Milieu défensif',MC:'Milieu central',MG:'Milieu gauche',MD:'Milieu droit',MOC:'Milieu offensif',MOG:'Milieu offensif gauche',MOD:'Milieu offensif droit',AG:'Ailier gauche',AD:'Ailier droit',BU:'Buteur'};
// rôles : effet sur l'attaque (a) et la défense (d), consignes imposées (lk)
const ROLES_T={
 GB:[['Gardien classique',.3,.3,{}],['Gardien libéro',.45,.2,{passr:2,rel:0}]],
 DC:[['Défenseur axial',.2,.4,{}],['Stoppeur',.1,.5,{marq:2,runs:0}],['Relanceur',.35,.3,{passr:2}]],
 DL:[['Latéral',.25,.3,{}],['Latéral offensif',.45,.15,{runs:2,larg:2}],['Latéral défensif',.1,.45,{runs:0}]],
 MDC:[['Récupérateur',.2,.4,{}],['Sentinelle',.1,.5,{runs:0,lib:0}],['Meneur reculé',.4,.25,{passr:2}]],
 MC:[['Box-to-box',.3,.3,{runs:2}],['Meneur de jeu',.45,.15,{passr:2}],['Milieu défensif',.15,.45,{runs:0}]],
 ML:[['Milieu latéral',.3,.3,{}],['Ailier',.45,.15,{larg:2,cent:2}],['Milieu intérieur',.35,.25,{larg:0}]],
 MO:[['Meneur offensif',.45,.1,{passr:2}],['Ailier de débordement',.45,.1,{larg:2,drib:2}],['Ailier inversé',.5,.05,{larg:0,tirs:2}]],
 AL:[['Ailier',.45,.1,{larg:2,cent:2}],['Attaquant intérieur',.55,.0,{larg:0,tirs:2}]],
 BU:[['Attaquant pivot',.45,.1,{drib:0}],['Renard des surfaces',.6,0,{tirs:0,lib:0}],['Faux neuf',.4,.15,{lib:2}],['Attaquant de pressing',.35,.3,{press:2}]]};
const rfam=c=>c==='GB'?'GB':c==='DC'?'DC':c==='DG'||c==='DD'?'DL':c==='MDC'?'MDC':c==='MC'?'MC':c==='MG'||c==='MD'?'ML':c[0]==='M'?'MO':c==='BU'?'BU':'AL';
const RAB=n=>n.split(/[ -]/).filter(w=>w.length>2||w===n).map(w=>w[0].toUpperCase()).join('').slice(0,3);
// consignes individuelles : 3 valeurs, la 2e est neutre
const INS={
 larg:{n:'Largeur',v:['Resserrée','Standard','Large'],g:'DMA',a:[-.1,0,.15],d:[.1,0,-.1],ic:'w'},
 runs:{n:'Courses vers l’avant',v:['Rarement','Normales','Souvent'],g:'DM',a:[-.15,0,.2],d:[.15,0,-.2],ic:'u'},
 lib:{n:'Liberté de mouvement',v:['Suivre le poste','Normale','Libre'],g:'MA',a:[-.1,0,.2],d:[.1,0,-.15],ic:'f'},
 drib:{n:'Dribbles',v:['Moins','Normaux','Plus'],g:'DMA',a:[-.05,0,.15],d:[.05,0,-.05],ic:'z'},
 tirs:{n:'Tirs de loin',v:['Moins','Normaux','Plus'],g:'MA',a:[.05,0,-.05],d:[0,0,0],ic:'s'},
 passr:{n:'Risque des passes',v:['Passes sûres','Normal','Passes risquées'],g:'GDMA',a:[-.1,0,.2],d:[.08,0,-.1],ic:'p'},
 press:{n:'Pressing individuel',v:['Moins','Normal','Plus'],g:'DMA',a:[0,0,.05],d:[-.1,0,.15],ic:'x',fat:[0,0,.6]},
 marq:{n:'Marquage',v:['En zone','Mixte','Individuel'],g:'DM',a:[0,0,0],d:[.05,0,.1],ic:'m'},
 cent:{n:'Centres',v:['Moins','Normaux','Plus'],g:'DMA',a:[-.05,0,.1],d:[0,0,0],ic:'c'},
 rel:{n:'Relance du gardien',v:['Courte','Mixte','Longue'],g:'G',a:[.05,0,0],d:[-.05,0,.05],ic:'r'}};
// consignes d'équipe
const TP={
 press:{n:'Ligne de pressing',v:['Basse','Médiane','Haute','Très haute'],d0:1,a:[0,0,.4,.7],d:[-.5,0,.7,1],fat:[0,0,3,6]},
 line:{n:'Ligne défensive',v:['Basse','Standard','Haute'],d0:1,a:[-.3,0,.3],d:[.4,0,-.4]},
 width:{n:'Largeur offensive',v:['Resserrée','Standard','Large'],d0:1,a:[-.4,0,.5],d:[.4,0,-.3]},
 tempo:{n:'Tempo',v:['Lent','Normal','Rapide'],d0:1,a:[-.4,0,.6],d:[.2,0,-.2],fat:[0,0,2]},
 pass:{n:'Longueur des passes',v:['Courtes','Mixtes','Longues'],d0:1,a:[-.1,0,.2],d:[.1,0,-.1]},
 ctr:{n:'Contre-attaques',v:['Non','Oui'],d0:0,a:[0,.8],d:[0,0]},
 cpr:{n:'Contre-pressing',v:['Non','Oui'],d0:0,a:[0,.2],d:[0,.7],fat:[0,3]},
 time:{n:'Gestion du temps',v:['Normale','Gagner du temps'],d0:0,a:[0,-.5],d:[0,.6]}};
const MENT=['Très défensive','Prudente','Équilibrée','Positive','Offensive'],MA=[-2.5,-1.2,0,1.2,2.5],MD=[2,1,0,-1,-2];
const STYLES={equi:['Équilibré',2,{}],poss:['Possession',3,{pass:0,tempo:0,cpr:1}],ctr:['Contre-attaque',1,{press:0,line:0,ctr:1,tempo:2,pass:2}],gp:['Pressing haut',3,{press:3,line:2,cpr:1,tempo:2}],bloc:['Bloc bas',0,{press:0,line:0,width:0,time:1}],dir:['Jeu direct',3,{pass:2,tempo:2,width:2}]};
const tpDef=()=>Object.fromEntries(Object.entries(TP).map(([k,x])=>[k,x.d0]));
function mkTac(n,f){return {n,f:f||'442',ment:2,style:'equi',tp:tpDef(),sl:FORMS[f||'442'].s.map(()=>({r:0,ins:{}})),lock:[]}}
function tacE(){if(!S.tac)S.tac={a:0,t:[mkTac('Tactique 1'),mkTac('Tactique 2','433'),mkTac('Tactique 3','4231')],fam:{'442':80},sel:0,v:'pos'};return S.tac}
const TA=()=>{const X=tacE();return X.t[X.a]};
const famOf=f=>tacE().fam[f]??45;
// ----- sélection du onze selon la formation -----
xi=function(){const T=TA(),F=FORMS[T.f].s,pool=fit(),sel=[],slots=[];let oop=0;
  F.forEach((s,i)=>{const id=T.lock[i],p=id!=null?pool.find(x=>x.id===id&&!sel.includes(x)):null;if(p){slots[i]=p;sel.push(p)}});
  F.forEach((s,i)=>{if(slots[i])return;const c=pool.filter(p=>!sel.includes(p)&&p.pos===SG(s[0])).sort((a,b)=>b.ovr-a.ovr)[0];if(c){slots[i]=c;sel.push(c)}});
  F.forEach((s,i)=>{if(slots[i])return;const c=pool.filter(p=>!sel.includes(p)&&p.pos!=='G').sort((a,b)=>b.ovr-a.ovr)[0]||pool.find(p=>!sel.includes(p));if(c){slots[i]=c;sel.push(c)}});
  slots.forEach((p,i)=>{if(p&&p.pos!==SG(F[i][0]))oop++});return {sel,oop,slots}};
// ----- effets -----
function insEff(sl,code,k){const R=ROLES_T[rfam(code)][sl.r]||ROLES_T[rfam(code)][0];if(R[3][k]!=null)return {v:R[3][k],lk:1};return {v:sl.ins[k]??1,lk:0}}
function tacFx(){const T=TA(),F=FORMS[T.f].s,o={a:MA[T.ment],d:MD[T.ment],g:0,fat:0,cx:0,w:[]};
  for(const k in TP){const x=TP[k],v=T.tp[k]??x.d0;o.a+=x.a[v]-x.a[x.d0];o.d+=x.d[v]-x.d[x.d0];if(x.fat)o.fat+=x.fat[v];if(v!==x.d0)o.cx++}
  if(T.tp.ctr&&T.ment>=3){o.a-=.5;o.w.push('Contre-attaques et mentalité offensive se marient mal : l’équipe a rarement l’espace pour contrer.')}
  if(T.tp.press>=2&&T.tp.line===0){o.d-=.8;o.w.push('Pressing haut avec une ligne défensive basse : le bloc est coupé en deux.')}
  if(T.tp.press===0&&T.tp.line===2){o.d-=.8;o.w.push('Ligne défensive haute sans pressing : l’adversaire joue facilement dans votre dos.')}
  if(T.tp.time&&T.ment>=3)o.w.push('Gagner du temps avec une mentalité offensive : consignes contradictoires.');
  let ia=0,id=0;F.forEach((s,i)=>{const sl=T.sl[i]||{r:0,ins:{}},fam=ROLES_T[rfam(s[0])],R=fam[sl.r]||fam[0];ia+=R[1]-fam[0][1];id+=R[2]-fam[0][2];
    for(const k in INS){const I=INS[k];if(!I.g.includes(SG(s[0])))continue;const e=insEff(sl,s[0],k);if(e.lk)continue;ia+=I.a[e.v];id+=I.d[e.v];if(I.fat)o.fat+=I.fat[e.v];if(e.v!==1)o.cx+=.5}});
  o.a+=cl(ia,-2,2);o.d+=cl(id,-2,2);
  const fm=famOf(T.f),req=40+o.cx*3;o.g+=(fm-75)*.04;if(fm<req){o.g-=(req-fm)*.03;o.w.push(`Consignes nombreuses pour une formation encore peu maîtrisée (familiarité ${Math.round(fm)} %) : les joueurs s’y perdent.`)}
  if(o.fat>=6&&S.team.cond<60){o.g-=.5;o.w.push('Plan très intense pour une condition physique moyenne : l’équipe risque de s’écrouler en fin de match.')}
  const {slots}=xi();slots.forEach((p,i)=>{if(p&&p.pos!==SG(F[i][0]))o.w.push(`${p.n} joue hors de son poste (${CODEN[F[i][0]].toLowerCase()}).`)});
  return o}
{const _p=power;power=function(){const r=_p(),e=tacFx();r.ov+=e.g+(e.a+e.d)/4;r.att+=e.g+e.a;r.def+=e.g+e.d;r.tfx=e;return r}}
{const _m=mxMatch;mxMatch=function(sel){_m(sel);const X=tacE(),T=TA(),e=tacFx();X.fam[T.f]=Math.min(100,famOf(T.f)+5);for(const f in FORMS)if(f!==T.f&&X.fam[f]!=null)X.fam[f]=Math.max(45,X.fam[f]-.5);S.team.fr=cl(S.team.fr-e.fat*.8,0,100)}}
// ----- actions -----
function tacAct(a,v){const X=tacE(),T=TA(),F=FORMS[T.f].s;
  if(a==='tsel')X.sel=+v;else if(a==='tview')X.v=v;else if(a==='tset'){X.a=+v;X.sel=0}
  else if(a==='tins'){const [k,d]=v.split(':'),sl=T.sl[X.sel];if(!sl)return;const I=INS[k];if(insEff(sl,F[X.sel][0],k).lk)return;sl.ins[k]=cl((sl.ins[k]??1)+(+d),0,I.v.length-1)}
  else if(a==='ttp'){const [k,d]=v.split(':'),x=TP[k];T.tp[k]=cl((T.tp[k]??x.d0)+(+d),0,x.v.length-1);T.style='perso'}
  else if(a==='tireset'){const sl=T.sl[X.sel];if(sl)sl.ins={}}}
function tacSet(k,val){const X=tacE(),T=TA();
  if(k==='f'&&FORMS[val]){const old=FORMS[T.f].s,ns=FORMS[val].s,used=new Set();T.sl=ns.map(s=>{const j=old.findIndex((o,i)=>!used.has(i)&&o[0]===s[0]);if(j>=0){used.add(j);return T.sl[j]}return {r:0,ins:{}}});T.lock=ns.map(()=>null);T.f=val;X.sel=Math.min(X.sel,ns.length-1);if(famOf(val)<60)toast(`Formation ${FORMS[val].n} encore peu travaillée : familiarité ${Math.round(famOf(val))} %. Elle progresse à chaque match.`)}
  else if(k==='ment')T.ment=+val;
  else if(k==='style'&&STYLES[val]){T.style=val;T.ment=STYLES[val][1];T.tp={...tpDef(),...STYLES[val][2]}}
  else if(k==='role'){const sl=T.sl[X.sel];if(sl){sl.r=+val;const R=ROLES_T[rfam(FORMS[T.f].s[X.sel][0])][+val];for(const q in R[3])delete sl.ins[q]}}
  else if(k==='lock'){T.lock[X.sel]=val===''?null:+val;if(val!==''){T.lock.forEach((id,i)=>{if(i!==X.sel&&id===+val)T.lock[i]=null})}}
  else if(k==='name')T.n=String(val).slice(0,24)||T.n}
{const _a=act;act=function(a,v,b){if(['tsel','tview','tset','tins','ttp','tireset'].includes(a)){tacAct(a,v);render();return}return _a(a,v,b)}}
document.addEventListener('change',e=>{const el=e.target;if(el.dataset.in!=='tac')return;tacSet(el.dataset.v,el.value);render()});
// ----- vue -----
const ICO={w:v=>`<path d="M${[30,18,6][v]} 30h${[40,64,88][v]}M${[30,18,6][v]} 22v16M${[70,82,94][v]} 22v16" />`,u:v=>`<path d="M50 50V${[34,24,12][v]}m-6 8 6-8 6 8"/><circle cx="50" cy="54" r="4"/>`,f:v=>`<circle cx="50" cy="30" r="5"/>${[[0],[0,1],[0,1,2,3]][v].map(i=>`<path d="M50 30 ${[[30,30],[70,30],[50,10],[50,50]][i].join(' ')}"/>`).join('')}`,
 z:v=>`<path d="M10 40 ${['30 40 50 40 70 40','30 30 50 45 70 30','25 20 40 50 55 20 70 50'][v]} 90 30"/>`,s:v=>`<rect x="20" y="8" width="60" height="44" rx="2"/><circle cx="${[50,50,50][v]}" cy="${[46,36,22][v]}" r="4"/>`,p:v=>`<path d="M14 46 ${['40 40','60 28','86 12'][v]}"/><circle cx="14" cy="46" r="4"/>`,
 x:v=>`<circle cx="50" cy="30" r="${[8,14,20][v]}"/><circle cx="50" cy="30" r="3"/>`,m:v=>`<circle cx="35" cy="30" r="4"/><circle cx="${[70,60,46][v]}" cy="30" r="4"/>`,c:v=>`<path d="M14 50Q${[30,40,50][v]} ${[30,15,4][v]} 70 26"/><rect x="62" y="16" width="30" height="24"/>`,r:v=>`<path d="M50 52V${[42,28,8][v]}"/><rect x="36" y="48" width="28" height="8"/>`};
const GCOL={G:'#c98a12',D:'#2864b4',M:'#2e8b4a',A:'#d4142f'};
function tacCard(n,val,ic,act,lk,nv,chg){return `<div class="tcard ${lk?'lk':''} ${chg?'chg':''}"><div class="tch">${esc(n)}${lk?' <span title="Imposé par le rôle" aria-label="Consigne imposée">🔒</span>':''}</div>${ic?`<svg viewBox="0 0 100 60" aria-hidden="true">${ic}</svg>`:''}<div class="tcv">${lk?'':`<button class="sm ar" data-a="${act[0]}" data-v="${act[1]}:-1" aria-label="${esc(n)} : valeur précédente" ${nv.i<=0?'disabled':''}>‹</button>`}<span>${esc(val)}</span>${lk?'':`<button class="sm ar" data-a="${act[0]}" data-v="${act[1]}:1" aria-label="${esc(n)} : valeur suivante" ${nv.i>=nv.n-1?'disabled':''}>›</button>`}</div></div>`}
function bars(v,mx){const n=Math.round(cl(v/mx,0,1)*10);return `<span class="tbar">${[...Array(10)].map((_,i)=>`<i class="${i<n?'on':''}"></i>`).join('')}</span>`}
V.compo=function(){const X=tacE(),T=TA(),F=FORMS[T.f].s,{sel,slots}=xi(),avg=teamAvg(),P=power(),e=P.tfx,fm=famOf(T.f),si=Math.min(X.sel,F.length-1),code=F[si][0],sl=T.sl[si],fam=ROLES_T[rfam(code)],R=fam[sl.r]||fam[0],pl=slots[si];
  const top=`<div class="tbar0"><div class="tsets">${X.t.map((t,i)=>`<button class="sm ${i===X.a?'pri':''}" data-a="tset" data-v="${i}">${esc(t.n)}</button>`).join('')}</div>
   <label class="tsl">Formation <select data-in="tac" data-v="f">${Object.entries(FORMS).map(([k,f])=>`<option value="${k}" ${k===T.f?'selected':''}>${f.n} · ${Math.round(famOf(k))} %</option>`).join('')}</select></label>
   <label class="tsl">Style <select data-in="tac" data-v="style">${T.style==='perso'?'<option selected value="perso">Personnalisé</option>':''}${Object.entries(STYLES).map(([k,s])=>`<option value="${k}" ${k===T.style?'selected':''}>${s[0]}</option>`).join('')}</select></label>
   <label class="tsl">Mentalité <select data-in="tac" data-v="ment">${MENT.map((m,i)=>`<option value="${i}" ${i===T.ment?'selected':''}>${m}</option>`).join('')}</select></label>
   <div class="tind"><span>Intensité ${bars(e.fat,12)}</span><span>Complexité ${bars(e.cx,12)}</span><span>Familiarité ${bars(fm,100)}</span></div></div>
  <div class="tvt">${[['pos','Positionnement de l’équipe'],['team','Consignes d’équipe'],['ana','Analyse']].map(([k,n])=>`<button class="${X.v===k?'on':''}" data-a="tview" data-v="${k}">${n}</button>`).join('')}</div>`;
  const pitch=`<div class="pitch tp" role="group" aria-label="Positions sur le terrain"><svg viewBox="0 0 100 120" preserveAspectRatio="none" aria-hidden="true"><g fill="none" stroke="rgba(255,255,255,.25)" stroke-width=".4"><rect x="3" y="3" width="94" height="114"/><line x1="3" y1="60" x2="97" y2="60"/><circle cx="50" cy="60" r="10"/><rect x="25" y="3" width="50" height="17"/><rect x="25" y="100" width="50" height="17"/></g></svg>${F.map(([c,x,y],i)=>{const p=slots[i],s2=T.sl[i],fm2=ROLES_T[rfam(c)],r2=fm2[s2.r]||fm2[0],oop=p&&p.pos!==SG(c),st=p?cl(Math.round((p.ovr-avg+12)/5)-(oop?2:0),1,5):0;
    return `<button class="slot ${i===si?'on':''}" style="left:${x}%;top:${y}%;--g:${GCOL[SG(c)]}" data-a="tsel" data-v="${i}" data-ds="${i}" ${p?`data-dp="${p.id}"`:''} aria-label="${CODEN[c]} : ${p?esc(p.n):'vide'}, ${r2[0]}"><span class="sc">${c}</span><span class="sr">${esc(r2[0])}</span><span class="ss">${'★'.repeat(st)}<i>${'★'.repeat(5-st)}</i></span><span class="sn">${p?esc(p.n.split(' ').slice(-1)[0]):'—'}${T.lock[i]!=null?' 📌':''}</span></button>`}).join('')}</div>`;
  let panel='';
  if(X.v==='pos'){const opts=S.squad.filter(p=>!p.inj&&!p.res);
    panel=`<div class="card tpan"><div class="row"><h3>${CODEN[code]}</h3><span class="tag" style="background:${GCOL[SG(code)]};color:#fff">${code}</span></div>
     <label>Rôle <select data-in="tac" data-v="role">${fam.map((r,i)=>`<option value="${i}" ${i===sl.r?'selected':''}>${r[0]}</option>`).join('')}</select></label>
     <label>Joueur <select data-in="tac" data-v="lock"><option value="">Choix de l’entraîneur${T.lock[si]==null&&pl?' ('+esc(pl.n)+')':''}</option>${opts.sort((a,b)=>(b.pos===SG(code))-(a.pos===SG(code))||b.ovr-a.ovr).map(p=>`<option value="${p.id}" ${T.lock[si]===p.id?'selected':''}>${esc(p.n)} · ${p.pos} · ${p.ovr}</option>`).join('')}</select></label>
     ${pl?`<div class="tpl"><span class="shirt ${pl.pos}">${pl.num||si+1}</span><div><b>${esc(pl.n)}</b><div class="mut">${POSN[pl.pos]} · ${pl.age} ans · note ${pl.ov||pl.ovr} · moral ${Math.round(pl.hap??65)}</div>${pl.pos!==SG(code)?'<div class="neg-v">Hors de son poste naturel</div>':''}</div></div>`:''}
     <div class="mut">${esc(R[0])} : attaque ${R[1]-fam[0][1]>=0?'+':''}${(R[1]-fam[0][1]).toFixed(2)}, défense ${R[2]-fam[0][2]>=0?'+':''}${(R[2]-fam[0][2]).toFixed(2)} par rapport au rôle de base. Les consignes 🔒 sont imposées par le rôle.</div></div>
     <div class="tcards">${Object.entries(INS).filter(([,I])=>I.g.includes(SG(code))).map(([k,I])=>{const ev=insEff(sl,code,k);return tacCard(I.n,I.v[ev.v],ICO[I.ic](ev.v),['tins',k],ev.lk,{i:ev.v,n:3},!ev.lk&&ev.v!==1)}).join('')}</div>
     <button class="sm" data-a="tireset">Réinitialiser les consignes du poste</button>`}
  else if(X.v==='team')panel=`<div class="tcards wide">${Object.entries(TP).map(([k,x])=>{const v=T.tp[k]??x.d0;return tacCard(x.n,x.v[v],'',['ttp',k],0,{i:v,n:x.v.length},v!==x.d0)}).join('')}</div><div class="mut" style="margin-top:8px">Choisir un style applique ses consignes ; toute modification passe le style en « Personnalisé ».</div>`;
  else{const sg=x=>`<b class="${x>=0?'pos-v':'neg-v'}">${x>=0?'+':''}${x.toFixed(1)}</b>`;
    panel=`<div class="card"><h3>Effets attendus</h3><div class="row"><span>Attaque</span>${sg(e.a+e.g)}</div><div class="row"><span>Défense</span>${sg(e.d+e.g)}</div><div class="row"><span>Maîtrise de la formation</span>${sg(e.g)}</div><div class="row"><span>Fatigue supplémentaire par match</span><b>${(e.fat*.8).toFixed(1)} pts</b></div><div class="row"><span>Force du jour</span><b>${P.ov.toFixed(1)}</b></div><div class="mut">Une mentalité offensive marque plus mais encaisse plus. La familiarité progresse de 5 % à chaque match joué dans la formation et baisse lentement pour les autres.</div></div>
    <div class="card"><h3>Remarques du staff</h3>${e.w.length?e.w.map(w=>`<div class="twarn">⚠ ${esc(w)}</div>`).join(''):'<div class="pos-v">Rien à redire : le plan est cohérent.</div>'}</div>`}
  const bench=fit().filter(p=>!sel.includes(p)).sort((a,b)=>PORD[a.pos]-PORD[b.pos]||b.ovr-a.ovr);
  return `<div class="head"><h2>Tactique</h2><label class="mut">Nom <input type="text" value="${esc(T.n)}" data-in="tac" data-v="name" aria-label="Nom de la tactique" style="width:10em"></label></div>${top}
  <div class="tgrid"><div>${pitch}</div><div class="tright">${panel}<div class="card"><h3>Remplaçants</h3><div class="mut">Glissez un joueur sur le terrain pour le titulariser, ou deux titulaires l’un sur l’autre pour les échanger.</div><div class="bench">${bench.slice(0,14).map((p,i)=>`<div data-dp="${p.id}"><span class="rb">R${i+1}</span><span>${esc(p.n)}</span><span class="pos ${p.pos}">${p.pos}</span><b>${p.ovr}</b></div>`).join('')||'<span class="mut">Aucun.</span>'}</div></div></div></div>`};

// ---------- vrais clubs (composition 2025-26 approximative), du plus fort au plus faible ; nom/couleur1/couleur2 ----------

const rcList=(c,d)=>{const L=RC[CO[c].k];return L&&L[d]?L[d].split(',').map(s=>{const [n,a,b]=s.split('/');return {n,col:['#'+a,'#'+b]}}):[]};

// ---------- vrais joueurs (effectifs 2025-26 approximatifs) : nom:poste:âge en 2026:note[:potentiel], notes sur une échelle 40-95 ----------

// ---------- vrais joueurs : autres championnats et divisions inférieures (cadres seulement) ----------
Object.assign(RP,{
// Pays-Bas
'PSV':'Matej Kovář:G:26:77;Ryan Flamingo:D:23:76;Jerdy Schouten:M:29:79;Joey Veerman:M:27:79;Guus Til:M:28:77;Ivan Perišić:A:37:77;Ismael Saibari:M:25:79;Ricardo Pepi:A:23:76;Couhaib Driouech:A:24:75',
'Feyenoord':'Timon Wellenreuther:G:30:76;Gernot Trauner:D:34:75;Tsuyoshi Watanabe:D:29:75;Quinten Timber:M:25:79;In-beom Hwang:M:29:78;Anis Hadj Moussa:A:24:77;Ayase Ueda:A:27:76;Sem Steijn:M:24:76',
'Ajax':'Vítězslav Jaroš:G:25:76;Josip Šutalo:D:26:77;Youri Baas:D:23:76;Jorrel Hato:D:20:78:87;Kenneth Taylor:M:24:78;Davy Klaassen:M:33:74;Mika Godts:A:21:76:83;Oscar Gloukh:M:22:77:83;Wout Weghorst:A:33:75',
'AZ':'Rome-Jayden Owusu-Oduro:G:22:74;Wouter Goes:D:22:73;Sven Mijnans:M:26:77;Jordy Clasie:M:35:73;Troy Parrott:A:24:77;Ibrahim Sadiq:A:24:74',
'FC Twente':'Lars Unnerstall:G:35:74;Mees Hilgers:D:25:76;Michel Vlap:M:28:74;Sem Steijn:M:24:76;Ricky van Wolfswinkel:A:37:71',
'FC Utrecht':'Vasilis Barkas:G:31:74;Mike van der Hoorn:D:33:72;Victor Jensen:M:26:75;Yoann Cathline:A:23:75;David Min:A:26:73',
// Portugal
'Benfica':'Anatoliy Trubin:G:24:81;Nicolás Otamendi:D:38:79;António Silva:D:22:80:86;Fredrik Aursnes:M:30:80;Enzo Barrenechea:M:25:78;Richard Ríos:M:26:79;Georgiy Sudakov:M:23:80;Vangelis Pavlidis:A:27:81',
'Sporting CP':'Rui Silva:G:32:79;Gonçalo Inácio:D:25:81;Ousmane Diomande:D:22:80:86;Maximiliano Araújo:D:26:78;Morten Hjulmand:M:27:81;Hidemasa Morita:M:31:78;Pedro Gonçalves:M:28:80;Francisco Trincão:A:26:81;Geovany Quenda:A:19:76:87;Luis Suárez:A:28:78',
'FC Porto':'Diogo Costa:G:26:84;Jan Bednarek:D:30:77;Nehuén Pérez:D:26:77;Francisco Moura:D:26:77;Alan Varela:M:25:80;Victor Froholdt:M:20:76:85;Gabri Veiga:M:24:79;Rodrigo Mora:M:19:77:88;William Gomes:A:20:75:85;Samu Aghehowa:A:22:79:86',
'Braga':'Lukáš Horníček:G:23:73;Robson Bambu:D:28:73;Vítor Carvalho:M:28:75;João Moutinho:M:39:73;Ricardo Horta:A:31:78;Roger Fernandes:A:20:74:84;Amine El Ouazzani:A:25:73',
'Vitória Guimarães':'Charles:G:30:73;Tomás Händel:M:26:74;Nélson Oliveira:A:35:71;Samu:M:24:72',
// Belgique
'Club Brugge':'Simon Mignolet:G:38:76;Brandon Mechele:D:33:75;Joaquin Seys:D:21:74:82;Hans Vanaken:M:33:78;Raphael Onyedika:M:25:77;Hugo Vetlesen:M:26:75;Christos Tzolis:A:24:78;Nicolò Tresoldi:A:22:74',
'Union Saint-Gilloise':'Kjell Scherpen:G:26:75;Christian Burgess:D:34:74;Kevin Mac Allister:D:29:74;Ross Sykes:D:27:73;Anouar Ait El Hadj:M:24:74;Promise David:A:24:74',
'Anderlecht':'Colin Coosemans:G:33:75;Jan-Carlo Simić:D:20:72:80;Ludwig Augustinsson:D:32:72;Yari Verschaeren:M:25:75;Mario Stroeykens:M:21:74:81;Nathan De Cat:M:17:68:84;Kasper Dolberg:A:28:75',
'Genk':'Hendrik Van Crombrugge:G:33:73;Matte Smets:D:21:72;Bryan Heynen:M:29:74;Patrik Hrošovský:M:33:72;Jarne Steuckers:A:23:73;Tolu Arokodare:A:25:74',
'Gent':'Davy Roef:G:32:73;Tsuyoshi Watanabe:D:29:73;Momodou Sonko:A:21:72;Max Dean:A:22:72',
'Antwerp':'Senne Lammens:G:24:74;Toby Alderweireld:D:37:72;Mahamadou Doumbia:M:22:71;Vincent Janssen:A:32:73',
// Turquie
'Galatasaray':'Uğurcan Çakır:G:30:81;Davinson Sánchez:D:30:79;Abdülkerim Bardakcı:D:31:77;Wilfried Singo:D:25:79;Lucas Torreira:M:30:80;Gabriel Sara:M:27:79;İlkay Gündoğan:M:35:80;Barış Alper Yılmaz:A:26:79;Leroy Sané:A:30:81;Victor Osimhen:A:27:86',
'Fenerbahçe':'Ederson:G:32:83;Milan Škriniar:D:31:81;Jayden Oosterwolde:D:25:76;Nélson Semedo:D:32:77;Fred:M:33:78;Edson Álvarez:M:28:79;Marco Asensio:M:30:79;Kerem Aktürkoğlu:A:27:79;Jhon Durán:A:22:79;Talisca:A:32:77',
'Beşiktaş':'Ersin Destanoğlu:G:25:76;Felix Uduokhai:D:28:75;Emmanuel Agbadou:D:29:76;Orkun Kökçü:M:25:80;Wilfred Ndidi:M:29:78;Rafa Silva:M:33:79;Cengiz Ünder:A:29:76;Tammy Abraham:A:28:77',
'Trabzonspor':'André Onana:G:30:80;Stefan Savić:D:35:75;Anthony Nwakaeme:A:37:72;Ernest Muçi:A:25:74;Paul Onuachu:A:32:76',
'Başakşehir':'Muhammed Şengezer:G:29:73;Jérôme Opoku:D:27:73;Krzysztof Piątek:A:31:75;Davie Selke:A:31:73',
// Écosse
'Celtic':'Kasper Schmeichel:G:39:77;Cameron Carter-Vickers:D:28:77;Liam Scales:D:28:74;Callum McGregor:M:33:77;Arne Engels:M:22:76:83;Reo Hatate:M:28:77;Daizen Maeda:A:28:78;Adam Idah:A:25:72',
'Rangers':'Jack Butland:G:33:77;John Souttar:D:29:73;James Tavernier:D:34:76;Nicolas Raskin:M:25:75;Mohamed Diomande:M:24:76;Cyriel Dessers:A:31:73;Danilo:A:27:74',
'Heart of Midlothian':'Craig Gordon:G:43:70;Lawrence Shankland:A:30:71;Cammy Devlin:M:28:69',
'Aberdeen':'Dimitar Mitov:G:29:70;Graeme Shinnie:M:34:68;Kevin Nisbet:A:29:68',
'Hibernian':'Jordan Smith:G:31:68;Martin Boyle:A:33:69;Josh Campbell:M:25:68',
// Suisse
'Basel':'Marwin Hitz:G:38:72;Adrian Barišić:D:24:72;Dominik Schmid:D:28:72;Xherdan Shaqiri:M:34:77;Léo Leroy:M:26:73;Albian Ajeti:A:29:72;Philip Otele:A:27:73',
'Young Boys':'David von Ballmoos:G:31:73;Loris Benito:D:34:71;Sandro Lauper:M:29:73;Joël Monteiro:A:27:72;Chris Bedia:A:30:72',
'Servette':'Joël Mall:G:35:71;Steve Rouiller:D:36:70;Timothé Cognat:M:28:72;Miroslav Stevanović:A:36:71',
'Lugano':'Amir Saipi:G:26:71;Mattia Bottani:M:35:71;Georgios Koutsias:A:22:70',
// Autriche
'Red Bull Salzburg':'Alexander Schlager:G:30:75;Jacob Rasmussen:D:28:73;Mamady Diambou:M:24:73;Maurits Kjærgaard:M:23:75;Karim Onisiwo:A:34:70;Kerim Alajbegović:A:19:72:84',
'Sturm Graz':'Oliver Christensen:G:27:72;Gregory Wüthrich:D:31:71;Otar Kiteishvili:M:30:74;Tochi Chukwuani:M:23:71;Mika Biereth:A:23:74',
'Rapid Wien':'Niklas Hedl:G:25:71;Serge-Philippe Raux-Yao:D:26:70;Lukas Grgić:M:30:71;Claudy Mbuyi:A:24:70',
'Austria Wien':'Samuel Şahin-Radlinger:G:33:70;Aleksandar Dragović:D:35:70;Manfred Fischer:M:30:71',
'LASK':'Lukas Jungwirth:G:22:68;Sascha Horvath:M:29:70;Moses Usor:A:24:70',
// Danemark
'FC Copenhagen':'Dominik Kotarski:G:26:74;Kevin Diks:D:29:74;Pantelis Hatzidiakos:D:29:73;Mohamed Elyounoussi:A:32:73;Lukas Lerager:M:33:73;Viktor Claesson:M:34:72;Jordan Larsson:A:29:73;Youssoufa Moukoko:A:21:73',
'Midtjylland':'Jonas Lössl:G:37:71;Mads Bech Sørensen:D:27:71;Ousmane Diao:D:22:72;Aral Şimşir:A:23:75;Franculino Djú:A:22:73;Dario Osorio:A:22:74',
'Brøndby':'Patrick Pentz:G:29:71;Sean Klaiber:D:31:70;Nicolai Vallys:M:29:72;Mathias Kvistgaarden:A:24:72',
// Norvège
'Bodø/Glimt':'Nikita Haikin:G:31:74;Haitam Aleesami:D:35:68;Odin Bjørtuft:D:27:71;Patrick Berg:M:28:74;Ulrik Saltnes:M:33:72;Jens Petter Hauge:A:26:75;Kasper Høgh:A:25:72',
'Viking':'Patrik Gunnarsson:G:25:69;Zlatko Tripić:M:34:70;Kristoffer Askildsen:M:25:70',
'Brann':'Mathias Dyngeland:G:30:70;Felix Horn Myhre:M:27:71;Bard Finne:A:31:70',
'Rosenborg':'Sander Tangvik:G:23:70;Ole Selnæs:M:31:71;Dino Islamović:A:31:69',
'Molde':'Albert Posiadała:G:22:69;Eirik Hestad:M:30:70;Magnus Wolff Eikrem:M:35:69',
// Pologne
'Lech Poznań':'Bartosz Mrozek:G:26:72;Antonio Milić:D:32:72;Joel Pereira:D:29:71;Radosław Murawski:M:32:71;Afonso Sousa:M:26:73;Mikael Ishak:A:33:73',
'Raków Częstochowa':'Kacper Trelowski:G:23:71;Zoran Arsenić:D:31:71;Ivi López:M:32:72;Jonatan Braut Brunes:A:25:71',
'Legia Warszawa':'Kacper Tobiasz:G:23:72;Steve Kapuadi:D:27:71;Rúben Vinagre:D:27:71;Bartosz Kapustka:M:29:72;Juergen Elitim:M:27:71;Mileta Rajović:A:26:72',
'Jagiellonia':'Sławomir Abramowicz:G:21:70;Dušan Stojinović:D:26:70;Taras Romanczuk:M:34:70;Afimico Pululu:A:27:72',
'Pogoń Szczecin':'Valentin Cojocaru:G:30:69;Kamil Grosicki:A:38:70;Efthymios Koulouris:A:30:71',
// Grèce
'Olympiacos':'Konstantinos Tzolakis:G:23:76;Panagiotis Retsos:D:27:73;Lorenzo Pirola:D:24:74;Francisco Ortega:D:27:73;Santiago Hezze:M:24:74;Chiquinho:M:30:75;Gelson Martins:A:31:76;Daniel Podence:A:30:76;Ayoub El Kaabi:A:32:78',
'PAOK':'Jiří Pavlenka:G:34:74;Tomasz Kędziora:D:32:72;Giannis Konstantelias:M:23:76;Magomed Ozdoev:M:33:73;Andrija Živković:A:30:76;Fedor Chalov:A:28:73',
'AEK Athens':'Thomas Strakosha:G:31:75;Domagoj Vida:D:37:70;Orbelín Pineda:M:30:74;Petros Mantalos:M:35:72;Luka Jović:A:28:74',
'Panathinaikos':'Alban Lafont:G:27:76;Tin Jedvaj:D:30:71;Anastasios Bakasetas:M:33:73;Filip Đuričić:M:34:72;Fotis Ioannidis:A:26:75',
// Tchéquie
'Slavia Praha':'Jindřich Staněk:G:30:74;Tomáš Holeš:D:33:72;David Zima:D:25:72;Oscar Dorley:M:28:73;Lukáš Provod:M:29:73;Václav Jurečka:A:31:71;Mojmír Chytil:A:27:72',
'Sparta Praha':'Peter Vindahl:G:28:72;Asger Sørensen:D:30:71;Kaan Kairinen:M:27:72;Lukáš Haraslín:A:30:73;Albion Rrahmani:A:25:71',
'Viktoria Plzeň':'Martin Jedlička:G:28:71;Lukáš Kalvach:M:30:70;Rafiu Durosinmi:A:23:73',
// Croatie
'Dinamo Zagreb':'Ivan Nevistić:G:27:72;Kévin Théophile-Catherine:D:36:70;Josip Mišić:M:32:71;Martin Baturina:M:23:76;Marko Pjaca:A:31:71;Sandro Kulenović:A:26:71',
'Hajduk Split':'Lovre Kalinić:G:36:69;Michele Šego:A:25:70;Marko Livaja:A:32:72',
'Rijeka':'Martin Zlomislić:G:27:69;Toni Fruk:M:25:71',
// Serbie
'Crvena zvezda':'Omri Glazer:G:30:73;Rade Krunić:M:32:72;Timi Max Elšnik:M:28:72;Mirko Ivanić:M:33:73;Bruno Duarte:A:29:72;Cherif Ndiaye:A:30:72',
'Partizan':'Aleksandar Jovanović:G:33:69;Bibras Natkho:M:37:68;Bogdan Kostić:A:24:68',
// Chypre
'Pafos':'Neofytos Michael:G:33:68;David Luiz:D:39:70;Jaja:M:24:69;Mislav Oršić:A:33:70',
'APOEL':'Vid Belec:G:36:67;Marquinhos:A:30:68',
// Suède
'Malmö FF':'Ricardo Friedrich:G:33:69;Pontus Jansson:D:35:70;Anders Christiansen:M:36:70;Otto Rosengren:M:22:68;Isaac Kiese Thelin:A:33:69',
'Hammarby':'Warner Hahn:G:33:68;Nahir Besara:M:35:70;Montader Madjed:A:20:66',
'AIK':'Kristoffer Nordfeldt:G:37:68;Bersant Celina:M:29:69',
// Hongrie
'Ferencváros':'Dénes Dibusz:G:35:71;Ibrahim Cissé:D:26:70;Mohammed Abu Fani:M:28:72;Kristoffer Zachariassen:M:32:71;Barnabás Varga:A:31:72',
'Puskás Akadémia':'Ármin Pécsi:G:21:66;Szabolcs Schön:A:25:67',
// Roumanie
'FCSB':'Ștefan Târnovanu:G:26:71;Siyabonga Ngezana:D:28:69;Darius Olaru:M:28:72;Adrian Șut:M:27:70;Florin Tănase:M:31:71;Daniel Bîrligea:A:26:70',
'CFR Cluj':'Mihai Popa:G:33:67;Mario Camora:D:39:66;Louis Munteanu:A:23:69',
'Universitatea Craiova':'Laurențiu Popescu:G:29:66;Alexandru Mitriță:A:31:68',
// Slovaquie
'Slovan Bratislava':'Dominik Takáč:G:27:68;Guram Kashia:D:38:67;Kyriakos Savvidis:M:31:68;Tigran Barseghyan:A:33:69;Nino Marcelli:A:21:67',
'DAC Dunajská Streda':'Aleksandar Popović:G:26:64;Ammar Ramadan:A:26:65',
// Championship et autres D2 des grands championnats
'Leicester City':'Mads Hermansen:G:26:77;Jannik Vestergaard:D:34:72;Harry Winks:M:30:73;Bilal El Khannouss:M:22:76:83;Stephy Mavididi:A:28:74;Jordan Ayew:A:35:71',
'Ipswich Town':'Arijanit Muric:G:28:72;Leif Davis:D:26:74;Sam Morsy:M:35:70;Omari Hutchinson:A:22:76;Liam Delap:A:23:76',
'Southampton':'Aaron Ramsdale:G:28:78;Taylor Harwood-Bellis:D:24:73;Kyle Walker-Peters:D:29:74;Flynn Downes:M:27:72;Adam Armstrong:A:29:72',
'Sheffield United':'Michael Cooper:G:26:71;Anel Ahmedhodžić:D:27:72;Gustavo Hamer:M:29:75;Vinícius Souza:M:27:72',
'Middlesbrough':'Seny Dieng:G:31:70;Hayden Hackney:M:24:73;Finn Azaz:M:26:72',
'Coventry City':'Oliver Dovin:G:23:69;Jack Rudoni:M:25:71;Haji Wright:A:28:72;Ellis Simms:A:25:70',
'Norwich City':'Vladan Kovačević:G:28:71;Kenny McLean:M:34:69;Borja Sainz:A:25:73',
'Wrexham':'Arthur Okonkwo:G:24:67;George Thomason:M:25:68;Nathan Broadhead:A:28:68;Sam Smith:A:28:68',
'Saint-Étienne':'Gautier Larsonneur:G:29:72;Dennis Appiah:D:34:68;Florian Tardieu:M:34:67;Lucas Stassin:A:21:72:82;Zuriko Davitashvili:A:25:72',
'Montpellier':'Benjamin Lecomte:G:35:73;Téji Savanier:M:34:73;Wahbi Khazri:A:35:69',
'Reims':'Yehvann Diouf:G:27:71;Teddy Teuma:M:32:70;Keito Nakamura:A:26:72;Mamadou Diakhon:A:20:68',
'Schalke 04':'Loris Karius:G:33:72;Kenan Karaman:A:32:71;Bryan Lasme:A:28:69;Moussa Sylla:A:26:68',
'Hertha BSC':'Tjark Ernst:G:23:70;Toni Leistner:D:36:68;Fabian Reese:A:28:73;Michael Cuisance:M:27:70',
'VfL Bochum':'Timo Horn:G:33:68;Ibrahima Sissoko:M:28:68;Philipp Hofmann:A:33:68',
'Holstein Kiel':'Timon Weiner:G:26:67;Lewis Holtby:M:35:67;Phil Harres:A:24:68',
'Palermo':'Jesse Joronen:G:33:70;Jacopo Segre:M:29:70;Joel Pohjanpalo:A:31:72',
'Monza':'Stefano Turati:G:24:70;Andrea Carboni:D:25:69;Andrea Colpani:M:27:72;Dany Mota:A:28:69',
'Empoli':'Devis Vásquez:G:28:70;Lorenzo Colombo:A:24:70',
'Venezia':'Filip Stanković:G:24:71;Gianluca Busio:M:24:72;Antonio Candela:D:26:70',
'Sampdoria':'Simone Romagnoli:D:35:66;Massimo Coda:A:37:68',
'Las Palmas':'Dinko Horkaš:G:26:68;Kirian Rodríguez:M:30:73;Jonathan Viera:M:37:70;Sandro Ramírez:A:31:70',
'Leganés':'Marko Dmitrović:G:34:72;Sergio González:D:29:70;Juan Cruz:A:26:70',
'Real Valladolid':'Karl Hein:G:24:70;Javi Sánchez:D:29:68;Mario Martín:M:22:68',
'Deportivo La Coruña':'Germán Parreño:G:32:68;Diego Villares:M:30:68;Yeremay Hernández:A:23:75:83;Mario Soriano:M:24:70',
'Sporting Gijón':'Rubén Yáñez:G:32:66;Nacho Martín:M:27:68;Juan Otero:A:30:67'});

// ---------- effectifs 2026-27 d'après Transfermarkt (notes déduites de la valeur marchande et de l'âge) ----------

{const tmN=new Set();for(const k in TMD)for(const [,s] of TMD[k])for(const x of s.split(';'))tmN.add(x.split(':')[0]);
for(const cn in RP)RP[cn]=RP[cn].split(';').filter(x=>!tmN.has(x.split(':')[0])).join(';');
const col={};for(const k in RC)RC[k].forEach(s=>s.split(',').forEach(x=>{const i=x.indexOf('/');col[x.slice(0,i)]=x.slice(i)}));
for(const k in RC){if(!TMD[k])continue;const L=RC[k].map(s=>s.split(',').map(x=>x.split('/')[0]));const sz=L.map(a=>a.length);
  const tl=sz.map((_,d)=>{const t=TMD[d?k+(d+1):k];return t?t.map(([n,s])=>{RP[n]=s;return n.replace('/','∕')}):null});
  const used=new Set(tl.flat().filter(Boolean));let pool=L.flat().filter(n=>!used.has(n));const lv=[];
  for(let d=0;d<sz.length;d++){let a=tl[d]?tl[d].slice(0,sz[d]):[];if(tl[d]&&tl[d].length>sz[d])pool=[...tl[d].slice(sz[d]),...pool];
    const lvSet=new Set(a);while(a.length<sz[d]&&pool.length){const n=pool.shift();if(!lvSet.has(n)){a.push(n);lvSet.add(n)}}lv.push(a)}
  RC[k]=lv.map(a=>a.map(n=>n+(col[n]||TMC[n]||'/777/fff')).join(','))}}

// ---------- branchement des vrais clubs et des vrais joueurs ----------
const gOvr=r=>Math.round(cl(74+(r-78)*1.3,35,95));
let RPB=null;// base analysée : liste de joueurs {n,pos,age,ovr,pot,cn}
function rpBase(){if(RPB)return RPB;RPB=[];const seen=new Set();for(const cn in RP){for(const s of RP[cn].split(';')){const [n,pos,age,r,pt]=s.split(':');if(!n||seen.has(n))continue;seen.add(n);const ovr=gOvr(+r),a=+age;
  const pot=pt?Math.max(ovr,gOvr(+pt)):a<=23?Math.min(95,ovr+Math.round((24-a)*1.6)):ovr;RPB.push({n,pos,age:a,ovr,pot,cn})}}return RPB}
const rpAge=x=>x.age+(S&&S.year?S.year-2026:0);
const rpClub=x=>(S.rmv&&S.rmv[x.n])||x.cn;
// Index par club : relire toute la base pour chaque club prenait la moitié du démarrage.
let RPI=null;
const rosterOf=cn=>{if(!RPI||RPI.src!==rpBase()){RPI={src:rpBase(),c:new Map(),n:new Map()};RPI.src.forEach((x,i)=>{if(!RPI.c.has(x.cn))RPI.c.set(x.cn,[]);RPI.c.get(x.cn).push(x);RPI.n.set(x.n,[x,i])})}
  const own=RPI.c.get(cn)||[],mv=S&&S.rmv;if(!mv)return own.slice();
  const out=own.filter(x=>!mv[x.n]||mv[x.n]===cn);let add=0;
  for(const n in mv)if(mv[n]===cn){const e=RPI.n.get(n);if(e&&e[0].cn!==cn){out.push(e[0]);add=1}}
  return add?out.sort((a,b)=>RPI.n.get(a.n)[1]-RPI.n.get(b.n)[1]):out};
const clubIdByName=n=>{if(!S._cix){S._cix={};S.clubs.forEach((c,i)=>S._cix[c.n]=i)}const i=S._cix[n];return i!=null&&S.clubs[i]&&S.clubs[i].n===n?i:S.clubs.findIndex(c=>c.n===n)};
function takenNames(){const t=new Set();for(const a of [S.squad,S.market,S.lmkt,S.acad.y,(S.out||[]).map(o=>o.p),S.pre||[]])for(const p of a)if(p&&p.n)t.add(p.n);return t}
const RCI={};for(const k in RC)RC[k].forEach(s=>s.split(',').forEach(x=>{const [n,a,b]=x.split('/');RCI[n.replace('∕','/')]=['#'+a,'#'+b]}));
// remplace un joueur généré par un vrai joueur du club (ou d'un club de même niveau) au même poste
function realize(p,o={}){if(!S||!p)return false;const ages=x=>rpAge(x),tk=takenNames(),own=p.club!=null?S.clubs[p.club]:null;
  const ok=x=>!tk.has(x.n)&&x.pos===p.pos&&(!o.amax||ages(x)<=o.amax)&&(!o.c&&o.c!==0||(()=>{const i=clubIdByName(rpClub(x));return i>=0&&S.clubs[i].c===o.c})())&&rpClub(x)!==ME().n;
  let c=own?rosterOf(own.n).filter(x=>ok(x)&&Math.abs(x.ovr-p.ovr)<=9):[];let x=c.length?pick(c):null;
  if(!x&&!o.same){const g=rpBase().filter(y=>Math.abs(y.ovr-p.ovr)<=3&&ok(y));if(g.length){x=pick(g);const id=clubIdByName(rpClub(x));if(id<0||id===S.me)x=null;else if(p.club!=null)p.club=id}}
  if(!x)return false;const old=pval(p);p.n=x.n;p.age=ages(x);p.ovr=x.ovr;p.pot=Math.max(x.ovr,x.pot-(S.year-2026));p.real=1;const f=pval(p)/old;
  if(p.ask)p.ask=rnd(p.ask*f);if(p.lfee)p.lfee=rnd(p.lfee*f);if(p.opt)p.opt=rnd(p.opt*f);p.w=wageFor(p);if(p.kn)mxEst(p);else if(p.lo!=null)scoutEst(p);return true}
function realizeNew(arr,from,o){for(let i=from;i<arr.length;i++){const p=arr[i];if(p.club!=null&&!p.real){const bk={...p};if(realize(p,o)&&o&&o.pmax&&p.ask>o.pmax)Object.assign(p,bk)}}}
{const _f=mkMarket;mkMarket=function(n){const k=S.market.length;_f(n);realizeNew(S.market,k)}}
{const _f=mkLoans;mkLoans=function(n){const k=S.lmkt.length;_f(n);realizeNew(S.lmkt,k)}}
{const _f=mxSearch;mxSearch=function(){const k=S.market.length,F=mxE().f;_f();realizeNew(S.market,k,{amax:F.amax,c:F.c>=0?F.c:undefined,pmax:F.pmax})}}
{const _f=mxMissionDone;mxMissionDone=function(){const k=S.market.length,c=S.mx.miss&&S.mx.miss.c;_f();realizeNew(S.market,k,{c})}}
{const _f=ddayOpen;ddayOpen=function(){const k=S.market.length;_f();realizeNew(S.market,k)}}
{const _f=mxSold;mxSold=function(p,fee,club,of){if(p.real){S.rmv=S.rmv||{};S.rmv[p.n]=cname(club)}return _f(p,fee,club,of)}}
function feedReal(p,fr,to){p.club=fr;if(realize(p,{})&&p.club!==to){S.rmv=S.rmv||{};S.rmv[p.n]=cname(to);fr=p.club}delete p.club;return fr}
function oppScorer(id){const L=rosterOf(cname(id)).filter(x=>x.pos==='A'||x.pos==='M'),w=L.map(x=>x.pos==='A'?3:1),t=w.reduce((a,b)=>a+b,0);if(!t)return pick(FN)[0]+'. '+pick(LN);let r=Math.random()*t;for(let i=0;i<L.length;i++){r-=w[i];if(r<=0)return L[i].n}return L[0].n}
// ----- monde : vrais clubs dans toutes les divisions -----
let RCPICK=null;
{const _bw=buildWorld;buildWorld=function(country,div,name){const q=[];CO.forEach((c,ci)=>c.d.forEach(([,z],d)=>{const L=rcList(ci,d);for(let i=0;i<z;i++)q.push(L[i]||null)}));
  let k=0;const _cn=clubName;clubName=function(l,used){const r=q[k++];const n=r&&r.n.replace('∕','/');if(n&&!used.has(n)){used.add(n);return n}return _cn(l,used)};
  try{_bw(country,div,name)}finally{clubName=_cn}
  const lg=S.lg[lk(country,div)],mid=lg[Math.floor(lg.length*.55)];
  if(RCPICK){const real=q[mid]&&q[mid].n.replace('∕','/');if(real)S.clubs[mid].n=real;const me=S.clubs.findIndex(c=>c.n===RCPICK&&c.c===country&&c.d===div);if(me>=0)S.me=me}
  delete S._cix;
  S.clubs.forEach(cb=>{if(RCI[cb.n])cb.col=RCI[cb.n];const L=rosterOf(cb.n).map(x=>x.ovr).sort((a,b)=>b-a).slice(0,11);if(L.length>=4){const rs=L.reduce((a,b)=>a+b,0)/L.length-(11-L.length)*.4;cb.s=Math.round(cl((cb.s+rs)/2,40,92))}});
  if(!RCPICK)S.clubs[S.me].s=Math.round(lgMean(country,div)-1);
  const st={};Object.keys(S.lg).forEach(k2=>st[k2]=[...S.lg[k2]].sort((a,b)=>S.clubs[b].s+R(-4,4)-S.clubs[a].s-R(-4,4)));
  const cw=CO.map((c,ci)=>pick(st[lk(ci,0)].slice(0,6))),annual=CO.map((c,ci)=>S.co[ci][4]),top2=CO.map((c,i)=>i).sort((a,b)=>annual[b]-annual[a]).slice(0,2);
  S.clubs.forEach(cb=>{if(cb.d===0){const qq=Math.max(0,cb.s-58-cb.c*.6);cb.co=[0,1,2,3,4].map(()=>+(qq*R(.3,.9)).toFixed(2))}});
  S.alloc=allocate(st,cw,top2)}}
{const _ng=newGame;newGame=function(c,d,name){const rc=setup&&setup.rc&&rcList(c,d).some(x=>x.n.replace('∕','/')===setup.rc)?setup.rc:null;RCPICK=rc;
  try{_ng(c,d,rc||name)}finally{RCPICK=null}
  if(rc){const me=ME(),L=rosterOf(rc).filter(x=>!S.squad.some(p=>p.n===x.n));const real=L.map(x=>{const p=mkP(x.pos,x.ovr,rpAge(x),x.pot);p.n=x.n;p.real=1;p.ct=RI(1,5);p.w=Math.round(wageFor(p)*.9/50)*50;return p});
    const need={G:3,D:8,M:8,A:5},keep=[];for(const pos in need){const r=real.filter(p=>p.pos===pos);keep.push(...r);const gen=S.squad.filter(p=>p.pos===pos).sort((a,b)=>b.ovr-a.ovr);for(let i=r.length;i<need[pos]&&gen.length;i++){const g=gen.shift();const m=me.s;g.ovr=Math.round(cl(m-6+gauss()*3,40,92));g.pot=Math.max(g.pot,g.ovr);g.w=wageFor(g);keep.push(g)}}
    S.squad=keep.slice(0,28);const boost=Math.max(0,me.s-lgMean(c,d)-2);S.money=Math.round(S.money*(1+boost*.18)/1e4)*1e4;S.pop=cl(40+boost*3+(d===0?6:0),5,95);
    S.news=S.news.filter(n=>!/^Bienvenue/.test(n.t));news(`Bienvenue au ${rc}, pensionnaire de ${CO[c].d[d][0]} (${CO[c].n}). Le conseil d’administration vous confie les clés du club.`)}}}
// ----- écussons aux couleurs des clubs -----
crestMini=function(id,sz=16){const c=S.clubs[id];if(!c)return '';const h=hsh(c.n),col=c.col||(id===S.me?['#d4142f','#ffffff']:[CRC[h%CRC.length],'#ffffff']),a=col[0],b=col[1]===a?'#ffffff':col[1],t=(h>>>8)%4;
  const ini=c.n.replace(/^(FC|AC|AS|SC|SV|VfL|VfB|RB|SS|US|CD|CF|SL|OGC|RC|1\.|FK|NK|HNK|KV|KAA|AEK|PAE)\s+/i,'').split(/[\s-]+/).filter(w=>/^[A-ZÀ-ÖØ-ÞŚŁŻŽČŠ]/.test(w)).slice(0,3).map(w=>w[0]).join('')||c.n[0];
  const inner=t===0?`<path d="M8 1.6 14.2 3.6V8c0 3.6-2.7 5.6-6.2 6.6Z" fill="${b}"/>`:t===1?`<rect x="1.5" y="6" width="13" height="3.6" fill="${b}"/>`:t===2?`<path d="M4.5 2.3V13M8 1.4V15M11.5 2.3V13" stroke="${b}" stroke-width="1.6"/>`:`<path d="M1.5 3.5 14.5 13" stroke="${b}" stroke-width="3"/>`;
  return `<svg class="cm" width="${sz}" height="${sz}" viewBox="0 0 16 16" aria-hidden="true"><defs><clipPath id="k${id}"><path d="M8 .8 15 3V8c0 4.2-3 6.4-7 7.4C4 14.4 1 12.2 1 8V3Z"/></clipPath></defs><g clip-path="url(#k${id})"><rect width="16" height="16" fill="${a}"/>${inner}</g><path d="M8 .8 15 3V8c0 4.2-3 6.4-7 7.4C4 14.4 1 12.2 1 8V3Z" fill="none" stroke="rgba(255,255,255,.6)" stroke-width=".7"/>${sz>=28?`<text x="8" y="10.4" text-anchor="middle" font-size="${ini.length>2?4.2:5.2}" font-weight="800" font-family="Saira Condensed,sans-serif" fill="${a}" stroke="${b}" stroke-width=".9" paint-order="stroke">${esc(ini)}</text>`:''}</svg>`};
{const _s=shell;shell=function(){_s();const cr=document.querySelector('.top .crest');if(cr)cr.innerHTML=crestMini(S.me,38)}}
{const _c=V.club;V.club=function(){return _c().replace(/<div class="clubhd"><svg[\s\S]*?<\/svg>/,'<div class="clubhd">'+crestMini(S.me,72))}}
// ----- nouvelle partie : choix d'un vrai club -----
document.addEventListener('change',e=>{const k=e.target.dataset.in;if(k==='su-c'||k==='su-d'){setup.rc='';if(k==='su-d'){setup.d=+e.target.value;modal()}}else if(k==='su-r'){setup.rc=e.target.value;modal()}},true);
function setupClubPick(){const L=rcList(+setup.c,+setup.d);return `<label for="su-r">Club</label><select id="su-r" data-in="su-r"><option value="">Créer mon propre club (il remplace un club du milieu de tableau)</option>${L.map(x=>{const n=x.n.replace('∕','/');return `<option value="${esc(n)}" ${setup.rc===n?'selected':''}>${esc(n)}</option>`}).join('')}</select>`}
window.PDC={CO,rcList,rpBase,lk,st:()=>S};

// ---------- écussons générés (pas de logos officiels) : forme, motif et emblème propres à chaque club ----------
const CSH=[
  'M16 1.5 29 5v10c0 8-6 13-13 15.5C9 28 3 23 3 15V5Z',                 // écu classique
  'M16 1.6a14.4 14.4 0 1 0 .01 0Z',                                       // rond
  'M3 2.5h26V14c0 8.5-6 13.5-13 16.5C9 27.5 3 22.5 3 14Z',               // écu à épaules carrées
  'M4 6.5Q16 .5 28 6.5V16c0 8-6 12.5-12 14.5C10 28.5 4 24 4 16Z',        // écu à fronton arrondi
  'M16 1.5 29.5 9 25 27 16 30.8 7 27 2.5 9Z'                              // écu taillé
];
function crestSvg(name,a,b,sz,me,ov){
  const h=hsh(name);let sh=me?0:h%CSH.length,pt=(h>>>3)%8,em=(h>>>6)%3;if(ov){sh=ov.sh%CSH.length;pt=ov.pt%8;em=ov.em%3}const P=CSH[sh],k='q'+(h%1e7)+'_'+sz,big=sz>=28;
  const c2=b===a?'#ffffff':b,dark=c=>{const n=parseInt(c.slice(1).padEnd(6,c.slice(1)),16);return ((n>>16&255)*.3+(n>>8&255)*.59+(n&255)*.11)<140};
  const pats=[
    '',
    [6,13,20,27].map(x=>`<rect x="${x}" y="0" width="3.5" height="32" fill="${c2}"/>`).join(''),
    [7,14,21,28].map(y=>`<rect x="0" y="${y}" width="32" height="3.5" fill="${c2}"/>`).join(''),
    `<path d="M-2 6 6-2 34 26 26 34Z" fill="${c2}"/>`,
    `<rect x="16" y="0" width="16" height="32" fill="${c2}"/>`,
    `<rect x="16" y="0" width="16" height="16" fill="${c2}"/><rect x="0" y="16" width="16" height="16" fill="${c2}"/>`,
    `<path d="M0 10 16 19 32 10V16L16 25 0 16Z" fill="${c2}"/>`,
    `<rect x="13" y="0" width="6" height="32" fill="${c2}"/><rect x="0" y="11" width="32" height="6" fill="${c2}"/>`];
  const ini=name.replace(/^(FC|AC|AS|SC|SV|VfL|VfB|RB|SS|US|CD|CF|SL|OGC|RC|1\.|FK|NK|HNK|KV|KAA|AEK|PAE|AFC|SK|IF|BK)\s+/i,'').split(/[\s-]+/).filter(w=>/^[A-ZÀ-ÖØ-ÞŚŁŻŽČŠ0-9]/.test(w)).slice(0,3).map(w=>w[0]).join('')||name[0];
  const tc=dark(a)?'#ffffff':'#111111';
  let emb='';
  if(big){
    const disc=`<circle cx="16" cy="16.5" r="7.2" fill="${a}" stroke="${c2}" stroke-width="1.3"/>`;
    if(em===0)emb=disc+`<text x="16" y="19.4" text-anchor="middle" font-size="${ini.length>2?6:7.6}" font-weight="800" font-family="Saira Condensed,sans-serif" fill="${tc}">${esc(ini)}</text>`;
    else if(em===1)emb=disc+`<path d="M16 11.2l1.6 3.4 3.7.4-2.8 2.5.8 3.6-3.3-1.9-3.3 1.9.8-3.6-2.8-2.5 3.7-.4Z" fill="${c2}"/>`;
    else emb=disc+`<circle cx="16" cy="16.5" r="4.4" fill="#fff" stroke="#111" stroke-width=".5"/><path d="M16 14.4l1.6 1.2-.6 1.9h-2l-.6-1.9Z" fill="#111"/><path d="M16 12.1v2.3M17.6 15.6l2.2-.8M17 17.5l1.4 1.9M15 17.5l-1.4 1.9M14.4 15.6l-2.2-.8" stroke="#111" stroke-width=".45"/>`;
    if(sh!==1)emb+=`<rect x="7" y="${sh===3?7.2:5.2}" width="18" height="3" rx=".6" fill="${c2}" opacity=".95"/>`;
  }
  const ring=sh===1?`<circle cx="16" cy="16" r="12.2" fill="none" stroke="${c2}" stroke-width="${big?1.4:2}"/>`:'';
  return `<svg class="cm" width="${sz}" height="${sz}" viewBox="0 0 32 32" aria-hidden="true"><defs><clipPath id="${k}"><path d="${P}"/></clipPath></defs><g clip-path="url(#${k})"><rect width="32" height="32" fill="${a}"/>${pats[pt]}${ring}${emb}</g><path d="${P}" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="1.3"/><path d="${P}" fill="none" stroke="rgba(255,255,255,.55)" stroke-width=".6"/></svg>`}
crestMini=function(id,sz=16){const c=S.clubs[id];if(!c)return '';const h=hsh(c.n),col=c.col||(id===S.me?['#d4142f','#ffffff']:[CRC[h%CRC.length],'#ffffff']);return crestSvg(c.n,col[0],col[1],sz,false)};
// ---------- maillots aux couleurs du club ----------
function myCol(){const c=ME(),col=c&&c.col||['#d4142f','#ffffff'];return [col[0],col[1]===col[0]?'#ffffff':col[1]]}
function lum(c){c=c.replace('#','');if(c.length===3)c=c.split('').map(x=>x+x).join('');const n=parseInt(c,16);return ((n>>16&255)*.3+(n>>8&255)*.59+(n&255)*.11)}
kit=function(a,b,st,cid){const k='kt'+Math.random().toString(36).slice(2,7),P='M14 3 L4 9 L1 20 L8 23 L10 18 V49 H36 V18 L38 23 L45 20 L42 9 L32 3 Q23 9 14 3 Z';
  const pat=st===1?`<path d="M19 0V52M27 0V52" stroke="${b}" stroke-width="0"/><rect x="19" y="0" width="8" height="52" fill="${b}"/>`:st==='rayures'?[10,18,26,34].map(x=>`<rect x="${x}" y="0" width="4" height="52" fill="${b}"/>`).join(''):st==='cerceaux'?[14,24,34,44].map(y=>`<rect x="0" y="${y}" width="46" height="5" fill="${b}"/>`).join(''):st==='echarpe'?`<path d="M6 8 14 3 42 47 34 52Z" fill="${b}"/>`:st==='moities'?`<rect x="23" y="0" width="23" height="52" fill="${b}"/>`:'';
  return `<svg width="46" height="52" viewBox="0 0 46 52" aria-hidden="true"><defs><clipPath id="${k}"><path d="${P}"/></clipPath></defs><g clip-path="url(#${k})"><rect width="46" height="52" fill="${a}"/>${pat}</g><path d="${P}" fill="none" stroke="rgba(0,0,0,.35)"/><path d="M14 3 Q23 9 32 3" fill="none" stroke="${st&&st!==1?a:b}" stroke-width="3"/><path d="M1 20 L8 23 M45 20 L38 23" stroke="${st&&st!==1?a:b}" stroke-width="3"/></svg>`};
const KITPAT={'Juventus':'rayures','Newcastle United':'rayures','Atlético Madrid':'rayures'};
function myKits(){const C=ME(),[a,b]=myCol(),pt=(hsh(C.n)>>3)%8,st=KITPAT[C.n]||(pt===1?'rayures':pt===2?'cerceaux':pt===3?'echarpe':pt===4?'moities':0);
  const awA=lum(b)>200?b:'#f4f4f4',awT=lum(b)>200?a:b,th=lum(a)<70&&lum(b)<70?'#e6e6e6':'#1c2b3a';
  return kit(a,b,st)+kit(awA,awT,0)+kit(th,lum(a)>60?a:b,1)}

// ---------- stades en 3D : chaque club a un stade modélisé (nom et capacité réels d'après Transfermarkt quand on les connaît) ----------
function stadSpec(id){
  const c=S.clubs[id],me=id===S.me,col=c.col||['#d4142f','#ffffff'],h=hsh(c.n);
  if(me){const V=S.ven,st=S.stad;
    return icon({n:venName(),cap:totCap(),col:[col[0],col[1]===col[0]?'#ffffff':col[1]],
      st:st.lv.map((l,i)=>Math.round(CAP[l]*(st.stand[i]?1.4:1))),roof:V.roof.slice(),corners:!!V.corners,track:false,me:true,h},true)}
  const T=(typeof TMS!=='undefined'&&TMS[c.n])||null;
  let cap=T&&T[1]?T[1]:Math.round([24000,9000,4500,2500][Math.min(3,c.d||0)]*(.6+(c.s-40)/60)/500)*500;
  cap=Math.max(1500,cap);const nm=T&&T[0]?T[0]:'Stade de '+c.n.replace(/^(FC|AC|AS|SC|SV|VfL|VfB|RB|SS|US|CD|CF|SL|OGC|RC|FK|NK|SK|IF|BK|KV)\s+/,'');
  const bowl=cap>=56000||(cap>=24000&&h%4===0),track=/olimpi|olympi|olímpi|athlet|atletico de|stadio comunale|nemzeti|narodowy|národ|poljud|maksimir|letzigrund|marakana|rajko|partizan/i.test(nm)&&cap>15000;
  const w=bowl?[.22,.22,.28,.28]:[.2+(h%5)*.012,.2+((h>>>3)%5)*.012,.31,.29];const sw=w.reduce((a,b)=>a+b,0);
  const st=w.map(x=>Math.round(cap*x/sw));
  const rf=cap>=14000||bowl?[1,1,1,1]:cap>=6000?[h%2,(h>>>1)%2,1,1]:[0,0,(h>>>2)%2,1];
  return icon({n:nm,cap,col:[col[0],col[1]===col[0]?'#ffffff':col[1]],st,roof:rf,corners:bowl,track,real:!!T,h},c.n,false)}

function s3dModel(P){
  const hx=52.5,hz=34,g=P.track?13:6,a=hx+g,b=hz+g,Q=[];
  const hex=c=>{c=c.replace('#','');if(c.length===3)c=c.split('').map(x=>x+x).join('');const n=parseInt(c,16);return [n>>16&255,n>>8&255,n&255]};
  const mix=(c,d,t)=>c.map((x,i)=>Math.round(x+(d[i]-x)*t));
  const C0=hex(P.col[0]),C1=hex(P.col[1]),lum=c=>c[0]*.3+c[1]*.59+c[2]*.11;
  const seatA=lum(C0)<35?mix(C0,[90,90,90],.35):C0,seatB=mix(seatA,lum(seatA)>150?[0,0,0]:[255,255,255],.14);
  const CON=[176,178,174],CON2=[120,124,122],RF=[[232,236,238],[150,156,160],[205,210,214]][P.h%3];
  const add=(p,c,o={})=>Q.push({p,c,...o});
  const SP=x=>{const c=hex(x),A=lum(c)<35?mix(c,[90,90,90],.35):c;return [A,mix(A,lum(A)>150?[0,0,0]:[255,255,255],.14)]};
  const SEAT=[0,1,2,3].map(s=>{const x=typeof P.seat==='string'?P.seat:P.seat&&P.seat[s];return x?SP(x):[seatA,seatB]});
  const RFc=P.roofCol?hex(P.roofCol):RF,SK=P.skin?hex(P.skin.col):CON,SK2=mix(SK,[255,255,255],.22),SK3=mix(SK,[0,0,0],.25);
  // façade extérieure : coussins (losange), lames d'acier (lames) ou consoles de béton (ribs)
  const wallQ=(b0,b1,t0,t1,j)=>{const pt=P.skin&&P.skin.pat,L=(p,q,f)=>p.map((x,i)=>x+(q[i]-x)*f);
    if(pt==='losange'||pt==='lames'){const n=pt==='lames'?6:3;for(let r=0;r<n;r++){const f0=r/n,f1=(r+1)/n;add([L(b0,t0,f0),L(b1,t1,f0),L(b1,t1,f1),L(b0,t0,f1)],pt==='lames'?(r%2?SK3:SK2):((j+r)%2?SK:SK2),{glow:P.skin.glow?1:0})}}
    else add([b0,b1,t1,t0],SK)};
  const wave=(u,L)=>P.wave?P.wave*(1-(u/L)*(u/L)):0;
  // profil d'une tribune : points (d,h) le long de la coupe, et nombre de gradins
  const tiersOf=c=>c<=0?0:c<4500?1:c<12000?2:3;
  function prof(c,t){const D=3+.28*Math.sqrt(c),out=[];let d=0,hh=1.2;
    for(let k=0;k<t;k++){const w=D/t*(k?1.05:1),sl=.42+.1*k,d1=d+w;out.push({k,d0:d,h0:hh,d1,h1:hh+w*sl});d=d1-(k<t-1?w*.18:0);hh=hh+w*sl+(k<t-1?2.6:0)}
    return {D:out.length?out[out.length-1].d1:0,H:out.length?out[out.length-1].h1:0,T:out}}
  // position monde d'un point de profil : côté s, abscisse u le long du côté, profondeur d, hauteur y
  const W=(s,u,d,y)=>s===0?[-a-d,y,u]:s===1?[a+d,y,-u]:s===2?[-u,y,-b-d]:[u,y,b+d];
  const LEN=s=>s<2?b:a;
  const stands=P.st.map((c,s)=>{const t=P.tiers&&P.tiers[s]?P.tiers[s]:P.corners?Math.max(...P.st.map(tiersOf)):tiersOf(c);return c>0?{...prof(c,t),t}:null});
  // gradins, avec rangées alternées pour donner la texture des sièges
  const STR=4;
  stands.forEach((S0,s)=>{if(!S0)return;const L=LEN(s),seg=Math.max(3,Math.round(L/14));
    for(let j=0;j<seg;j++){const u0=-L+2*L*j/seg,u1=-L+2*L*(j+1)/seg;
      S0.T.forEach(T=>{for(let r=0;r<STR;r++){const f0=r/STR,f1=(r+1)/STR,d0=T.d0+(T.d1-T.d0)*f0,d1=T.d0+(T.d1-T.d0)*f1,y0=T.h0+(T.h1-T.h0)*f0,y1=T.h0+(T.h1-T.h0)*f1;
          add([W(s,u0,d0,y0),W(s,u1,d0,y0),W(s,u1,d1,y1),W(s,u0,d1,y1)],SEAT[s][r%2])}
        add([W(s,u0,T.d0,0),W(s,u1,T.d0,0),W(s,u1,T.d0,T.h0),W(s,u0,T.d0,T.h0)],T.k?C1:CON2);
        if(T.k)add([W(s,u0,T.d0,T.h0-2.6),W(s,u1,T.d0,T.h0-2.6),W(s,u1,T.d0,T.h0),W(s,u0,T.d0,T.h0)],C1)});
      {const th=S0.H+(P.roof[s]?5:1);wallQ(W(s,u0,S0.D,0),W(s,u1,S0.D,0),W(s,u0,S0.D,th),W(s,u1,S0.D,th),j);
        if(P.skin&&P.skin.pat==='ribs')add([W(s,u0,S0.D,0),W(s,u0,S0.D+8,0),W(s,u0,S0.D+2.5,th+1),W(s,u0,S0.D,th+1)],SK3)}
      if(P.roof[s]){const ry=S0.H+5.5,rd=P.roofFull?Math.max(0,S0.T[0].d0-1):S0.D*(.38+(P.h%3)*.06),w0=wave(u0,L),w1=wave(u1,L);
        add([W(s,u0,S0.D+1,ry-.6+w0*.5),W(s,u1,S0.D+1,ry-.6+w1*.5),W(s,u1,rd,ry+1.2+w1),W(s,u0,rd,ry+1.2+w0)],RFc,{a:P.roofFull?.46:.7,roof:1});
        if(!P.corners&&S0.t<3&&j%2===0)add([W(s,u0+.3,rd+1,0),W(s,u0+.9,rd+1,0),W(s,u0+.9,rd+1,ry+1),W(s,u0+.3,rd+1,ry+1)],[200,204,206])}}
    if(!P.corners||(P.tiers&&new Set(P.tiers).size>1))[-L,L].forEach(u=>{const pts=[W(s,u,S0.T[0].d0,0)];S0.T.forEach(T=>{pts.push(W(s,u,T.d0,T.h0),W(s,u,T.d1,T.h1))});pts.push(W(s,u,S0.D,S0.H+(P.roof[s]?5:1)),W(s,u,S0.D,0));add(pts,CON2)})});
  // angles fermés : arcs qui relient deux tribunes voisines (effet « chaudron »)
  if(P.corners){const CR=[[0,2,-a,-b,Math.PI,1.5*Math.PI],[2,1,a,-b,1.5*Math.PI,2*Math.PI],[1,3,a,b,0,.5*Math.PI],[3,0,-a,b,.5*Math.PI,Math.PI]],N=6;
    CR.forEach(([sa,sb,cx,cz,t0,t1])=>{const A=stands[sa],B=stands[sb];if(!A||!B)return;const KT=Math.min(A.T.length,B.T.length);
      const lerp=(f,k,key)=>A.T[k][key]+(B.T[k][key]-A.T[k][key])*f,LP=(f,key)=>A[key]+(B[key]-A[key])*f;
      const pt=(i,d,y)=>{const th=t0+(t1-t0)*i/N;return [cx+d*Math.cos(th),y,cz+d*Math.sin(th)]};
      for(let i=0;i<N;i++){const f0=i/N,f1=(i+1)/N;
        A.T.slice(0,KT).forEach((_,k)=>{for(let r=0;r<STR;r++){const q0=r/STR,q1=(r+1)/STR,P4=[];
            for(const [f,ii,q] of [[f0,i,q0],[f1,i+1,q0],[f1,i+1,q1],[f0,i,q1]]){const d0=lerp(f,k,'d0'),d1=lerp(f,k,'d1'),h0=lerp(f,k,'h0'),h1=lerp(f,k,'h1');P4.push(pt(ii,d0+(d1-d0)*q,h0+(h1-h0)*q))}
            add(P4,SEAT[sa][r%2])}
          const d00=lerp(f0,k,'d0'),d01=lerp(f1,k,'d0'),h00=lerp(f0,k,'h0'),h01=lerp(f1,k,'h0');
          add([pt(i,d00,k?h00-2.6:0),pt(i+1,d01,k?h01-2.6:0),pt(i+1,d01,h01),pt(i,d00,h00)],k?C1:CON2)});
        const D0=LP(f0,'D'),D1=LP(f1,'D'),H0=LP(f0,'H')+5,H1=LP(f1,'H')+5;
        wallQ(pt(i,D0,0),pt(i+1,D1,0),pt(i,D0,H0),pt(i+1,D1,H1),i);
        if(P.roof[sa]&&P.roof[sb]){const k0=.38+(P.h%3)*.06,r0=P.roofFull?Math.max(0,lerp(f0,0,'d0')-1):D0*k0,r1=P.roofFull?Math.max(0,lerp(f1,0,'d0')-1):D1*k0;
          add([pt(i,D0+1,H0-.1),pt(i+1,D1+1,H1-.1),pt(i+1,r1,H1+1.7),pt(i,r0,H0+1.7)],RFc,{a:P.roofFull?.46:.7,roof:1})}}})}
  // pylônes d'éclairage dans les angles quand le toit ne fait pas le tour
  const lights=!P.roof.every(Boolean)||!P.corners,maxH=Math.max(12,...stands.filter(Boolean).map(x=>x.H));
  if(lights)[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([sx,sz])=>{const x=sx*(a+6),z=sz*(b+6),H=maxH+16;
    add([[x-.5,0,z],[x+.5,0,z],[x+.5,H,z],[x-.5,H,z]],[150,154,156]);add([[x,0,z-.5],[x,0,z+.5],[x,H,z+.5],[x,H,z-.5]],[150,154,156]);
    const fx=-sx*.7,fz=-sz*.7;add([[x-2.2,H,z+fz],[x+2.2,H,z+fz],[x+2.2,H+3.4,z+fz*.2],[x-2.2,H+3.4,z+fz*.2]],[255,244,190],{glow:1})});
  const rib=(p,q,w,col,o)=>add([p,q,[q[0],q[1]+w,q[2]],[p[0],p[1]+w,p[2]]],col,o);
  const prism=(x,z,r,y0,y1,col,n=8)=>{for(let i=0;i<n;i++){const t0=i/n*Math.PI*2,t1=(i+1)/n*Math.PI*2;add([[x+r*Math.cos(t0),y0,z+r*Math.sin(t0)],[x+r*Math.cos(t1),y0,z+r*Math.sin(t1)],[x+r*Math.cos(t1),y1,z+r*Math.sin(t1)],[x+r*Math.cos(t0),y1,z+r*Math.sin(t0)]],col)}};
  const SD=s=>stands[s]||{D:8,H:8,T:[{d0:0}]};
  if(P.pylons){const c=hex(P.pylons.col),m=Math.max(1,P.pylons.n/2);[2,3].forEach(s=>{const S0=SD(s),L=LEN(s);
    for(let k=0;k<m;k++){const u=m===1?0:-L*.8+1.6*L*k/(m-1),top=S0.H+5.5+P.pylons.h,b=W(s,u,S0.D+6,0),t=W(s,u,S0.D+6,top);
      add([W(s,u-.8,S0.D+6,0),W(s,u+.8,S0.D+6,0),W(s,u+.4,S0.D+6,top),W(s,u-.4,S0.D+6,top)],c);add([W(s,u,S0.D+5.2,0),W(s,u,S0.D+6.8,0),W(s,u,S0.D+6.4,top),W(s,u,S0.D+5.6,top)],c);
      const fr=P.roofFull?Math.max(0,S0.T[0].d0-1):S0.D*.45;[-.18,0,.18].forEach(du=>rib(t,W(s,u+du*L,fr,S0.H+6.7),.35,[60,60,60]));rib(t,W(s,u,S0.D+18,0),.35,[60,60,60])}})}
  if(P.towers){const c=hex(P.towers.col);[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([sx,sz],i)=>{const d=(SD(i<2?0:1).D+SD(2).D)/2*.72+6,x=sx*(a+d),z=sz*(b+d);prism(x,z,4.5,0,maxH+14,c)});
    const n=P.towers.ramps||0,per=[];for(let s=0;s<4;s++)per.push(s);for(let k=0;k<n;k++){const s=[2,3,0,1][k%4],S0=SD(s),L=LEN(s),u=-L*.7+1.4*L*((k>>2)+.5)/Math.ceil(n/4),p=W(s,u,S0.D+4.5,0);prism(p[0],p[2],3.6,0,S0.H*.8,[150,150,146],7)}}
  if(P.beams){const c=hex(P.beams.col);[0,1,2,3].forEach(s=>{const S0=SD(s),L=LEN(s),y=S0.H+7.2,fr=Math.max(0,S0.T[0].d0-1);[.3,.7].forEach(f=>{const d=fr+(S0.D-fr)*f;for(let k=0;k<4;k++){const u0=-L-8+(2*L+16)*k/4,u1=-L-8+(2*L+16)*(k+1)/4;rib(W(s,u0,d,y),W(s,u1,d,y),2.4,c)}})})}
  if(P.arches){const c=hex(P.arches.col);[2,3].forEach(s=>{const S0=SD(s),L=LEN(s),n=P.arches.n||1,big=P.arches.big,d=big?S0.D*.55:S0.D*.5,y0=S0.H+5.5,A=big?42:17,span=big?L+28:L;
    for(let q=0;q<n;q++){const ua=-span+2*span*q/n,ub=-span+2*span*(q+1)/n,N=14;let prev=null;
      for(let i=0;i<=N;i++){const f=i/N,u=ua+(ub-ua)*f,y=(big?0:y0)+(big?y0+A:A)*Math.sin(Math.PI*f),p=W(s,u,d,y);if(prev){rib(prev,p,2.6,c);const o=W(s,0,1.2,0),z0=W(s,0,0,0),off=[o[0]-z0[0],0,o[2]-z0[2]],sh=q=>[q[0]+off[0],q[1],q[2]+off[2]];rib(sh(prev),sh(p),2.6,mix(c,[0,0,0],.2))}prev=p}}})}
  const ext=Math.max(...stands.map(x=>x?x.D:0))+(lights?10:6)+(P.towers||P.pylons?6:0);
  return {Q,a,b,hx,hz,ext,track:P.track,trackCol:P.trackCol,g,maxH}}

const S3D={tok:0};
function s3dMount(cid,P){const cv=$(cid);if(!cv)return;const tok=++S3D.tok,M=s3dModel(P),red=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const v={yaw:.7,el:.55,zoom:1,auto:!red,drag:null,dirty:1};
  const fit=()=>{const r=cv.getBoundingClientRect(),dp=Math.min(2,devicePixelRatio||1);cv.width=Math.round(r.width*dp);cv.height=Math.round(r.height*dp);v.dirty=1};
  fit();addEventListener('resize',fit,{once:true});
  cv.onpointerdown=e=>{v.drag=[e.clientX,e.clientY,v.yaw,v.el];v.auto=false;cv.setPointerCapture(e.pointerId)};
  cv.onpointermove=e=>{if(!v.drag)return;v.yaw=v.drag[2]-(e.clientX-v.drag[0])*.008;v.el=cl(v.drag[3]+(e.clientY-v.drag[1])*.006,.12,1.35);v.dirty=1};
  cv.onpointerup=cv.onpointercancel=()=>{v.drag=null};
  cv.onwheel=e=>{e.preventDefault();v.zoom=cl(v.zoom*(e.deltaY>0?1.1:.9),.45,1.8);v.dirty=1};
  cv.onkeydown=e=>{const k=e.key;if(k==='ArrowLeft')v.yaw+=.12;else if(k==='ArrowRight')v.yaw-=.12;else if(k==='ArrowUp')v.el=cl(v.el+.08,.12,1.35);else if(k==='ArrowDown')v.el=cl(v.el-.08,.12,1.35);else if(k==='+')v.zoom=cl(v.zoom*.9,.45,1.8);else if(k==='-')v.zoom=cl(v.zoom*1.1,.45,1.8);else return;v.auto=false;v.dirty=1;e.preventDefault()};
  const bt=document.querySelector(`[data-s3d="${cid}"]`);if(bt)bt.onclick=()=>{v.auto=!v.auto;bt.textContent=v.auto?'Pause':'Rotation';v.dirty=1};
  if(bt)bt.textContent=v.auto?'Pause':'Rotation';
  const Ld=(()=>{const l=[-.35,1,-.45],n=Math.hypot(...l);return l.map(x=>x/n)})();
  M.Q.forEach(q=>{const [p0,p1,p2]=q.p,u=[p1[0]-p0[0],p1[1]-p0[1],p1[2]-p0[2]],w=[p2[0]-p0[0],p2[1]-p0[1],p2[2]-p0[2]];
    let n=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]];const m=Math.hypot(...n)||1;n=n.map(x=>x/m);
    const sh=q.glow?1:.58+.42*Math.abs(n[0]*Ld[0]+n[1]*Ld[1]+n[2]*Ld[2]);q.fill=`rgba(${q.c.map(x=>Math.min(255,Math.round(x*sh))).join(',')},${q.a||1})`;
    q.cx=q.p.reduce((s,p)=>s+p[0],0)/q.p.length;q.cy=q.p.reduce((s,p)=>s+p[1],0)/q.p.length;q.cz=q.p.reduce((s,p)=>s+p[2],0)/q.p.length});
  function frame(){if(tok!==S3D.tok||!cv.isConnected)return;
    if(v.auto){v.yaw+=.0025;v.dirty=1}
    if(v.dirty){v.dirty=0;draw()}requestAnimationFrame(frame)}
  function draw(){const ctx=cv.getContext('2d'),Wd=cv.width,Ht=cv.height;if(!Wd||!Ht)return;
    const R=(M.a+M.ext)*2.5*v.zoom,cam=[R*Math.cos(v.el)*Math.sin(v.yaw),R*Math.sin(v.el)+4,R*Math.cos(v.el)*Math.cos(v.yaw)],tg=[0,4,0];
    let f=[tg[0]-cam[0],tg[1]-cam[1],tg[2]-cam[2]];const fm=Math.hypot(...f);f=f.map(x=>x/fm);
    let r=[f[2],0,-f[0]];const rm=Math.hypot(...r);r=r.map(x=>-x/rm);const u=[r[1]*f[2]-r[2]*f[1],r[2]*f[0]-r[0]*f[2],r[0]*f[1]-r[1]*f[0]];
    const F=Math.min(Wd,Ht*1.7)*.85;
    const pr=p=>{const d=[p[0]-cam[0],p[1]-cam[1],p[2]-cam[2]],z=d[0]*f[0]+d[1]*f[1]+d[2]*f[2];if(z<1)return null;return [Wd/2+(d[0]*r[0]+d[1]*r[1]+d[2]*r[2])*F/z,Ht/2-(d[0]*u[0]+d[1]*u[1]+d[2]*u[2])*F/z+Ht*.04,z]};
    const sky=ctx.createLinearGradient(0,0,0,Ht);const dayV=S&&S.vis18&&S.vis18.day;sky.addColorStop(0,dayV?'#6fa8dc':'#16263a');sky.addColorStop(1,dayV?'#d6ebfa':'#0b1420');ctx.fillStyle=sky;ctx.fillRect(0,0,Wd,Ht);
    const poly=(pts,fill,stroke,lw)=>{const P2=pts.map(pr);if(P2.some(x=>!x))return;ctx.beginPath();P2.forEach((q,i)=>i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill()}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=lw||1;ctx.stroke()}};
    const E=M.a+M.ext+30,G=M.a+M.ext;
    poly([[-E,0,-E+M.a-M.b],[E,0,-E+M.a-M.b],[E,0,E-M.a+M.b],[-E,0,E-M.a+M.b]],'#1c3524');
    poly([[-G,0,-G+M.a-M.b],[G,0,-G+M.a-M.b],[G,0,G-M.a+M.b],[-G,0,G-M.a+M.b]],'#5d6266');
    poly([[-M.a,0,-M.b],[M.a,0,-M.b],[M.a,0,M.b],[-M.a,0,M.b]],M.track?(M.trackCol||'#a8483a'):'#2f7a43');
    if(M.track){const t=M.g-2;poly([[-M.hx-t+8,0,-M.hz-1.5],[M.hx+t-8,0,-M.hz-1.5],[M.hx+t-8,0,M.hz+1.5],[-M.hx-t+8,0,M.hz+1.5]],'#2f7a43')}
    const hx=M.hx,hz=M.hz;for(let i=0;i<12;i++){const x0=-hx+i*hx/6;poly([[x0,0,-hz],[x0+hx/6,0,-hz],[x0+hx/6,0,hz],[x0,0,hz]],i%2?'#3c9a55':'#35904d')}
    const ln='rgba(255,255,255,.85)',lw=Math.max(1,F/900);
    poly([[-hx,0,-hz],[hx,0,-hz],[hx,0,hz],[-hx,0,hz]],null,ln,lw);poly([[0,0,-hz],[0,0,hz],[0,0,hz],[0,0,-hz]],null,ln,lw);
    const circ=[];for(let i=0;i<24;i++){const t=i/24*Math.PI*2;circ.push([9.15*Math.cos(t),0,9.15*Math.sin(t)])}poly(circ,null,ln,lw);
    [-1,1].forEach(s=>{poly([[s*hx,0,-20.16],[s*(hx-16.5),0,-20.16],[s*(hx-16.5),0,20.16],[s*hx,0,20.16]],null,ln,lw);poly([[s*hx,0,-9.16],[s*(hx-5.5),0,-9.16],[s*(hx-5.5),0,9.16],[s*hx,0,9.16]],null,ln,lw);
      poly([[s*hx,0,-3.66],[s*hx,2.44,-3.66],[s*hx,2.44,3.66],[s*hx,0,3.66]],'rgba(255,255,255,.25)','#fff',lw*1.4)});
    const L=M.Q.map(q=>{const d=[q.cx-cam[0],q.cy-cam[1],q.cz-cam[2]];return [d[0]*f[0]+d[1]*f[1]+d[2]*f[2]+(q.roof?-.5:0),q]}).sort((x,y)=>y[0]-x[0]);
    for(const [,q] of L)poly(q.p,q.fill,q.roof?'rgba(255,255,255,.1)':q.glow?null:'rgba(0,0,0,.18)',.6)}
  requestAnimationFrame(frame)}

function s3dBlock(id,cid,big){const P=stadSpec(id),c=S.clubs[id];
  return `<div class="card" style="gap:8px"><div class="row"><div><h3 style="margin:0">${esc(P.n)}</h3><div class="mut">${esc(c.n)} · ${num(P.cap)} places${P.me?'':P.real?'':' (estimation)'}${P.corners?' · enceinte fermée':''}${P.track?' · piste d’athlétisme':''}</div></div><button class="sm" data-s3d="${cid}">Pause</button></div>
  <canvas id="${cid}" tabindex="0" role="img" aria-label="Maquette 3D du stade ${esc(P.n)}, ${num(P.cap)} places. Glisser ou utiliser les flèches pour tourner, molette ou plus et moins pour zoomer." style="width:100%;height:${big?380:300}px;border-radius:10px;display:block;touch-action:none;cursor:grab;background:#0b1420"></canvas>
  ${P.d?`<div style="font-size:13px;line-height:1.45"><b>Stade emblématique.</b> ${esc(P.d)}</div>`:''}<div class="mut" style="font-size:12px">Glissez pour tourner autour du stade, molette pour zoomer.${P.me?' La maquette suit vos travaux : agrandissements, toits et angles.':''}</div></div>`}

{const _m=modal;modal=function(){const M=S.modal;if(!M||M.type!=='s3d')return _m();const ov=$('ov');
  ov.innerHTML=`<div class="dlg" style="max-width:760px"><div class="bd">${s3dBlock(M.id,'s3dm',true)}<button class="pri" data-a="mclose">Fermer</button></div></div>`;ov.classList.add('on');s3dMount('s3dm',stadSpec(M.id))}}
{const _r=render;render=function(){const r=_r.apply(this,arguments);const cv=$('s3dme');if(cv&&!cv.dataset.on){cv.dataset.on=1;s3dMount('s3dme',stadSpec(S.me))}return r}}
// un vrai club démarre dans son vrai stade : nom réel, tribunes dimensionnées d'après la capacité réelle
{const _ng=newGame;newGame=function(){const r=_ng.apply(this,arguments);const C=ME(),T=typeof TMS!=='undefined'&&TMS[C.n];
  if(T&&T[0]&&S.ven){S.ven.name=T[0];const cap=T[1]||0;
    if(cap>0){const sh=TRIBS.map(t=>t.share),sw=sh.reduce((a,b)=>a+b,0);
      S.stad.lv=sh.map(x=>{const tg=cap*x/sw;let l=1;while(l<5&&CAP[l]<tg*.92)l++;return l});
      const cf=cap>=38000?1.1:1;for(let n=0;n<12&&totCap()*cf>cap*1.06;n++){let i=0;S.stad.lv.forEach((l,j)=>{if(l>S.stad.lv[i]||(l===S.stad.lv[i]&&TRIBS[j].v&&!TRIBS[i].v))i=j});if(S.stad.lv[i]<=1)break;S.stad.lv[i]--}
      if(cap>=14000)S.ven.roof=[1,1,1,1];else if(cap>=6000)S.ven.roof=[0,0,1,1];
      if(cap>=38000&&S.stad.lv.every(l=>l>=3))S.ven.corners=1}}
  return r}}
// ---------- stades emblématiques : silhouette, couleurs et éléments d'architecture propres ----------
// tribunes : [0] derrière le but ouest, [1] derrière le but est, [2] latérale nord, [3] latérale sud
const SANSIRO={d:"San Siro : onze tours-rampes en spirale et quatre tours d'angle qui portent les poutres rouges du toit.",corners:true,tiers:[3,3,3,3],roof:[1,1,1,1],roofFull:1,roofCol:'#e4e4e4',towers:{col:'#c8102e',ramps:11},beams:{col:'#c8102e'}};
const OLIMPICO={d:"Le Stadio Olimpico, au pied du Monte Mario : piste d'athlétisme et toit en anneau suspendu par des câbles.",track:true,trackCol:'#4f79b0',corners:true,tiers:[2,2,2,2],roof:[1,1,1,1],roofFull:1,roofCol:'#f1f1f1',seat:'#3d6db5'};
const ICON={
 'Borussia Dortmund':{d:"La Südtribüne, le « Mur jaune » : près de 25 000 supporters sur une seule tribune, la plus grande d'Europe. Huit pylônes jaunes tiennent le toit.",st:[17000,25000,20000,19000],tiers:[2,1,2,2],corners:true,roof:[1,1,1,1],roofFull:1,roofCol:'#e9e9e9',seat:['#fde100','#fde100','#fde100','#fde100'],pylons:{n:8,col:'#fde100',h:22}},
 'Bayern Munich':{d:"L'Allianz Arena et sa façade de coussins gonflables qui s'illumine en rouge les soirs de match.",corners:true,tiers:[3,3,3,3],roof:[1,1,1,1],roofFull:1,roofCol:'#f4f4f4',seat:'#8d949b',skin:{col:'#e3343f',pat:'losange',glow:1}},
 'Real Madrid':{d:"Le Santiago Bernabéu rénové : une peau de lames d'acier argentées et un toit rétractable au-dessus de la pelouse.",corners:true,tiers:[3,3,3,3],roof:[1,1,1,1],roofFull:1,roofCol:'#c3c8cd',seat:'#e8ebee',skin:{col:'#b9c0c7',pat:'lames'}},
 'Barcelona':{d:"Le Camp Nou, plus grand stade d'Europe : trois anneaux de tribunes en cours de rénovation, encore largement à ciel ouvert.",corners:true,tiers:[3,3,3,3],roof:[0,0,0,0],seat:['#a50044','#a50044','#004d98','#004d98']},
 'Marseille':{d:"Le Vélodrome et son toit blanc ondulé qui couvre toutes les tribunes depuis la rénovation de 2014.",corners:true,roof:[1,1,1,1],roofFull:1,roofCol:'#fafafa',wave:9,seat:'#2faee0'},
 'Paris Saint-Germain':{d:"Le Parc des Princes et ses consoles de béton qui portent le toit en porte-à-faux, sans aucun poteau dans les tribunes.",corners:true,tiers:[2,2,2,2],roof:[1,1,1,1],roofFull:1,roofCol:'#b4b2aa',seat:'#004170',skin:{col:'#cbc6b8',pat:'ribs'}},
 'Liverpool':{d:"Anfield : le Kop, tribune géante derrière le but où résonne « You'll Never Walk Alone », face à la Main Stand à trois niveaux.",st:[12850,11500,20500,16500],tiers:[1,2,3,2],corners:true,roof:[1,1,1,1],seat:'#c8102e'},
 'Manchester United':{d:"Old Trafford, le « Théâtre des rêves » : trois tribunes en anneau et la South Stand, plus basse, longée par la voie ferrée.",st:[19500,19500,25000,10000],tiers:[3,3,3,1],corners:true,roof:[1,1,1,1],seat:'#c70101'},
 'Milan':SANSIRO,'Inter':SANSIRO,'Roma':OLIMPICO,'Lazio':OLIMPICO,
 'Juventus':{d:"L'Allianz Stadium : un stade compact sans piste, au toit tenu par des câbles accrochés à deux pylônes de 85 m.",corners:true,tiers:[2,2,2,2],roof:[1,1,1,1],roofFull:1,roofCol:'#eeeeee',seat:['#111111','#111111','#f2f2f2','#111111'],pylons:{n:2,col:'#d6d6d6',h:42}},
 'Newcastle United':{d:"St James' Park : les immenses Milburn et Leazes Stands dominent la ville, face à deux tribunes bien plus basses.",st:[17000,7000,8700,20000],tiers:[2,1,1,2],corners:true,roof:[1,1,1,1],roofFull:1,seat:['#1a1a1a','#f2f2f2','#f2f2f2','#1a1a1a']},
 'Hertha BSC':{d:"L'Olympiastadion de Berlin : piste bleue, toit en anneau et l'ouverture du Marathontor derrière un but.",track:true,trackCol:'#1f5aa6',st:[5000,20000,25000,24500],corners:true,tiers:[1,2,2,2],roof:[0,1,1,1],roofFull:1,roofCol:'#e8e8e8',seat:'#8a8f93'},
 'Celtic':{d:"Celtic Park, le « Paradise » : une enceinte fermée d'un seul tenant, aux sièges verts et blancs.",corners:true,tiers:[2,2,2,2],roof:[1,1,1,1],seat:['#018749','#018749','#018749','#f2f2f2']},
 'Benfica':{d:"L'Estádio da Luz : sièges rouges et grandes arches rouges qui soutiennent le toit au-dessus des tribunes latérales.",corners:true,tiers:[3,3,3,3],roof:[1,1,1,1],roofFull:1,seat:'#e30613',arches:{col:'#e30613',n:2}},
 'Panathinaikos':{d:"Le stade olympique d'Athènes et les deux grandes arches blanches de Santiago Calatrava qui portent le toit.",track:true,trackCol:'#b04a3a',corners:true,tiers:[2,2,2,2],roof:[0,0,1,1],roofFull:1,roofCol:'#f1f1f1',arches:{col:'#f4f4f4',n:1,big:1}},
 'Atlético Madrid':{d:"Le Metropolitano et son grand toit ondulé qui recouvre tout l'anneau de tribunes rouges et blanches.",corners:true,tiers:[3,3,3,3],roof:[1,1,1,1],roofFull:1,roofCol:'#f2f2f2',wave:7,seat:['#cb3524','#cb3524','#f2f2f2','#cb3524']},
 'Saint-Étienne':{d:"Geoffroy-Guichard, le « Chaudron » : quatre tribunes à l'anglaise collées à la pelouse et une ambiance brûlante.",corners:true,tiers:[2,2,2,2],roof:[1,1,1,1],seat:'#009639'},
 'Lens':{d:"Bollaert-Delelis : quatre tribunes sang et or et l'un des publics les plus fervents de France.",corners:false,roof:[1,1,1,1],seat:['#fde100','#e2001a','#fde100','#e2001a']},
 'Tottenham Hotspur':{d:"Le Tottenham Hotspur Stadium et sa South Stand de 17 500 places, la plus grande tribune à un seul niveau du Royaume-Uni.",st:[17500,13500,16500,15350],tiers:[1,3,3,3],corners:true,roof:[1,1,1,1],roofFull:1,seat:'#132257'},
 'Ajax':{d:"La Johan Cruijff ArenA, premier stade d'Europe équipé d'un toit rétractable.",corners:true,tiers:[2,2,2,2],roof:[1,1,1,1],roofFull:1,roofCol:'#9aa3aa',seat:'#d2122e'},
 'Galatasaray':{d:"Le RAMS Park, réputé pour son vacarme : tribunes raides, sièges rouge et jaune et toit fermé.",corners:true,tiers:[2,2,2,2],roof:[1,1,1,1],roofFull:1,seat:['#a90432','#fdb912','#a90432','#fdb912']},
 'Napoli':{d:"Le stade Diego Armando Maradona, avec sa piste et ses deux anneaux de tribunes bleu ciel.",track:true,trackCol:'#5d7fa6',corners:true,tiers:[2,2,2,2],roof:[1,1,1,1],seat:'#12a0d7'}};
// le club du joueur garde ses tribunes et ses toits de jeu ; seuls les détails visuels s'appliquent
function icon(P,name,me){const I=ICON[name];if(!I)return P;const o={...I};
  if(me){delete o.st;delete o.tiers;delete o.corners;delete o.roof;delete o.track}
  if(o.st&&P.cap){const sw=o.st.reduce((a,b)=>a+b,0);o.st=o.st.map(x=>Math.round(x*P.cap/sw))}
  return {...P,...o}}

// ---------- boutique du club : quatre niveaux, trois canaux de vente, stocks, commandes, soldes ----------
const SHOPLV=[null,
 {n:'Boutique du stade',d:'Un comptoir sous la tribune, ouvert les soirs de match. On n’y vend que les maillots.',cap:3000},
 {n:'Boutique du stade et produits dérivés',d:'Le comptoir devient une vraie boutique : écharpes, bonnets, mugs, peluches et ballons rejoignent les maillots.',cap:6000,cost:90e3,wk:4},
 {n:'Magasin en centre-ville',d:'Un magasin dans la rue commerçante, ouvert toute la semaine, en plus de la boutique du stade. Sweats et survêtements entrent dans la gamme.',cap:15000,cost:450e3,wk:8},
 {n:'Boutique en ligne',d:'Un site marchand et un entrepôt : ventes dans tout le pays et à l’étranger, soldes, ventes flash, réassort automatique et maillot collector.',cap:40000,cost:900e3,wk:10}];
const SHIT={
 dom:{n:'Maillot domicile',lv:1,c:28,ref:85,sh:1,w:.34,lead:3},
 ext:{n:'Maillot extérieur',lv:1,c:28,ref:85,sh:1,w:.2,lead:3},
 enf:{n:'Maillot enfant',lv:1,c:17,ref:60,sh:1,w:.17,lead:3},
 ech:{n:'Écharpe',lv:2,c:4,ref:20,w:.45,lead:2},
 bon:{n:'Bonnet et casquette',lv:2,c:5,ref:22,w:.28,lead:2},
 mug:{n:'Mug',lv:2,c:3,ref:14,w:.22,lead:2},
 pel:{n:'Peluche mascotte',lv:2,c:6,ref:25,w:.14,lead:2},
 bal:{n:'Ballon',lv:2,c:7,ref:28,w:.13,lead:2},
 swe:{n:'Sweat à capuche',lv:3,c:19,ref:65,w:.16,lead:3},
 sur:{n:'Survêtement',lv:3,c:32,ref:95,w:.09,lead:3},
 col:{n:'Maillot collector (édition limitée)',lv:4,c:45,ref:150,sh:1,w:.05,lead:4,lim:3000}};
const SHCH={stade:'Boutique du stade',ville:'Magasin du centre-ville',web:'Boutique en ligne'};
const SHMO={sh:[0,.75,.7,.8,.85,.95,.45,1.9,1.6,1.25,1,1.1,1.9],go:[0,.8,.8,.9,.9,.9,.6,1,1,1,1,1.15,2.3]};

function shopNew(lv){const it={};for(const k in SHIT)it[k]={st:0,pr:SHIT[k].ref,ord:[],q:k==='col'?500:SHIT[k].sh?300:200};
  const p=S.pop||40,tc=S.stad?totCap():15000;it.dom.st=Math.round((150+p*3+tc*.012)/10)*10;it.ext.st=Math.round((100+p*2+tc*.007)/10)*10;it.enf.st=Math.round((80+p*1.5+tc*.005)/10)*10;
  if(lv>=2){it.ech.st=300;it.bon.st=200;it.mug.st=150;it.pel.st=100;it.bal.st=100}
  if(lv>=3){it.swe.st=150;it.sur.st=80}
  return {lv,up:null,it,old:0,flPr:15,fl:{},hype:{},known:S.squad?S.squad.map(p=>p.id):[],sale:null,flashCd:0,auto:0,cov:6,cur:shopCur(),hist:[],sea:{rev:0,u:0,lost:0,buy:0},colY:-1,lastNews:-1}}
const shopCur=()=>({ch:{stade:{u:0,r:0},ville:{u:0,r:0},web:{u:0,r:0}},it:{},lost:0,old:0,fl:{},flLost:0});
function SH(){if(!S.shop)S.shop=shopNew(Math.min(3,Math.max(1,(S.ven&&S.ven.shop)||1)));const H=S.shop;if(H.flPr==null){H.flPr=15;H.fl={};H.hype={};H.known=S.squad.map(p=>p.id)}if(!H.cur.fl){H.cur.fl={};H.cur.flLost=0}return H}
// ----- maillots floqués : un maillot domicile du stock + le nom et le numéro d'une vedette -----
const FLC=3,FLREF=15;
function shAppeal(p){const H=SH(),v=pval(p)/1e6;return Math.sqrt(Math.max(.05,v))*(1+.06*(p.gS||0))*(p.real?1.1:1)*(H.hype[p.id]?1.8:1)*({A:1.3,M:1.1,D:.9,G:.7}[p.pos]||1)}
function shStarsL(){const L=S.squad.filter(p=>!p.loan).map(p=>({p,a:shAppeal(p)})).sort((x,y)=>y.a-x.a);const top=L.filter(x=>pval(x.p)>=5e5).slice(0,6);return top.length>=3?top:L.slice(0,3)}
function shSellFl(ch,att){const H=SH(),C=H.cur,it=H.it.dom;let rev=0;const pr=shPrice('dom')+H.flPr*(H.sale?1-H.sale.pct/100:1),pf=Math.min(3,Math.pow((SHIT.dom.ref+FLREF)/Math.max(1,pr),1.6));
  for(const {p,a} of shStarsL()){const dm=Math.round(shBuyers(ch,att)*.06*a/(a+4)*pf*shSeason('dom')*(H.sale?1.25:1)*shMul('fl',ch)*(.85+Math.random()*.3));if(!dm)continue;
    const u=Math.min(it.st,dm),lost=dm-u;it.st-=u;const r=u*pr*shFidP(ch);rev+=r;C.fl[p.id]=(C.fl[p.id]||0)+u;C.flLost+=lost;C.lost+=lost;
    const F=H.fl[p.id]||(H.fl[p.id]={n:p.n,u:0,r:0});F.n=p.n;F.u+=u;F.r+=r;H.sea.u+=u;H.sea.lost+=lost;
    const ci=C.it.dom||(C.it.dom={u:0,lost:0,r:0});ci.u+=u;ci.lost+=lost;const cc=C.ch[ch]||(C.ch[ch]={u:0,r:0});cc.u+=u;cc.r+=r}
  H.sea.rev+=rev;return rev}
const shOpen=k=>SH().lv>=SHIT[k].lv;
const shMonth=()=>+S.cal[S.day].date.slice(5,7);
const shStars=()=>S.squad.filter(p=>!p.loan&&pval(p)>5e6).length;
const shDiv=()=>ME().d;
// prix réellement payé : prix affiché moins la remise des soldes en cours
const shPrice=k=>{const H=SH(),x=H.it[k].pr;return H.sale?Math.round(x*(1-H.sale.pct/100)*100)/100:x};
// élasticité : un prix au-dessus de la référence fait fuir les acheteurs, en dessous en attire
function shPF(k){const I=SHIT[k],r=I.ref/Math.max(1,shPrice(k));return Math.min(3.2,Math.pow(r,I.sh?1.5:2))}
function shSeason(k){const m=shMonth();return (SHIT[k].sh?SHMO.sh:SHMO.go)[m]}
// clients potentiels par canal
function shBuyers(ch,att){const p=S.pop,d=shDiv(),c=cstr(ME().c);
  if(ch==='stade')return att*(.012+.022*p/100);
  if(ch!=='ville'&&ch!=='web')return shBuyers2(ch);
  if(ch==='ville')return (60+9*p)*[1,.6,.35][d]*(.7+.6*c);
  return p*p*.12*[1,.4,.15][d]*(.6+.8*c)*(1+.04*Math.min(10,shStars()))}
function shDemand(k,ch,att){const H=SH(),I=SHIT[k];if(!shOpen(k))return 0;if(ch==='stade'&&H.lv<2&&!I.sh&&!I.ev)return 0;if(I.web&&ch!=='web')return 0;if(I.ev&&!shEvOn(I.ev))return 0;
  const buzz=H.sale?1.25:1;return shBuyers(ch,att)*I.w*shPF(k)*shSeason(k)*buzz*shMul(k,ch)*(.85+Math.random()*.3)}
function shSell(ch,att){const H=SH(),C=H.cur;let rev=0;
  for(const k in SHIT){const dm=Math.round(shDemand(k,ch,att));if(!dm)continue;const it=H.it[k],u=Math.min(it.st,dm),lost=dm-u;it.st-=u;const r=u*shPrice(k)*shFidP(ch);rev+=r;
    const ci=C.it[k]||(C.it[k]={u:0,lost:0,r:0});ci.u+=u;ci.lost+=lost;ci.r+=r;const cc=C.ch[ch]||(C.ch[ch]={u:0,r:0});cc.u+=u;cc.r+=r;C.lost+=lost;H.sea.u+=u;H.sea.lost+=lost}
  // ancienne collection : ne part qu'en soldes ou en vente flash
  if(H.sale&&H.old>0){const dm=Math.round(shBuyers(ch,att)*.25*(H.sale.pct/30)*(.85+Math.random()*.3)),u=Math.min(H.old,dm),pr=Math.round(SHIT.dom.ref*.9*(1-H.sale.pct/100));H.old-=u;rev+=u*pr;C.old+=u;const co=C.ch[ch]||(C.ch[ch]={u:0,r:0});co.u+=u;co.r+=u*pr;H.sea.u+=u}
  H.sea.rev+=rev;return rev}
// jour de match à domicile : la boutique du stade tourne
function shopMatch(e){if(!e||!e.att)return;const H=SH(),rev=shSell('stade',e.att)+shSellFl('stade',e.att);if(rev)addW('rec','Boutique : ventes',Math.round(rev));addW('dep','Boutique : vendeurs jour de match',H.lv>=2?1500:800)}
const shStock=()=>{const H=SH();let n=H.old;for(const k in H.it)n+=H.it[k].st+H.it[k].ord.reduce((a,o)=>a+o.q,0);return n};
const shUnitCost=(k,q)=>Math.round(SHIT[k].c*shCostF(k)*(q>=8000?.78:q>=3000?.85:q>=1000?.92:1)*100)/100;
function shOrder(k,q,auto){const H=SH(),I=SHIT[k];q=Math.round(q);if(!shOpen(k)||q<50){if(!auto)toast('Commande minimale : 50 pièces.');return false}
  const room=SHOPLV[H.lv].cap-shStock();if(q>room){if(auto)q=room;else{toast(`Entrepôt plein : ${num(Math.max(0,room))} pièces de place.`);return false}}if(q<50)return false;
  if(I.lim){H.limY=H.limY||{};if(H.limY[k]===S.year){if(!auto)toast('Édition limitée : une seule commande par saison.');return false}q=Math.min(q,I.lim)}
  const cost=Math.round(q*shUnitCost(k,q)*(auto?1.03:1));if(!pay(cost,'Boutique : achats de stock'))return false;
  if(I.lim)H.limY[k]=S.year;H.it[k].ord.push({q,eta:I.lead});H.sea.buy+=cost;if(!auto)toast(`${num(q)} × ${I.n} commandés, livraison dans ${I.lead} semaines.`);return true}
// fin de semaine : magasin et site, livraisons, stockage, réassort, soldes, bilan
function shopWeek(){const H=SH(),d=shDiv();let rev=0;
  if(H.up){H.up.left--;if(H.up.left<=0){H.lv=H.up.to;H.up=null;news(`Boutique : ${SHOPLV[H.lv].n} ouverte !`);for(const k in SHIT)if(SHIT[k].lv===H.lv&&!H.it[k].st&&!H.it[k].ord.length)H.it[k].st=k==='col'?0:120}}
  if(H.lv>=3){rev+=shSell('ville',0)+shSellFl('ville',0);addW('dep','Boutique : loyer et vendeurs du magasin',Math.round(6500*[1,.6,.4][d]))}
  if(H.lv>=4){const r=shSell('web',0)+shSellFl('web',0);rev+=r;addW('dep','Boutique : site et logistique',2000);addW('dep','Boutique : expéditions et retours',Math.round(H.cur.ch.web.u*4+r*.03))}
  if(rev)addW('rec','Boutique : ventes',Math.round(rev));
  {const n=Object.values(H.cur.fl).reduce((a,b)=>a+b,0);if(n)addW('dep','Boutique : flocage',n*FLC)}
  for(const id in H.hype){H.hype[id]--;if(H.hype[id]<=0)delete H.hype[id]}
  {const kn=new Set(H.known||[]);S.squad.forEach(p=>{if(!kn.has(p.id)&&!p.loan&&pval(p)>=3e6){H.hype[p.id]=8;news(`Effet ${p.n} : son maillot floqué s’arrache dès son arrivée. Vérifiez le stock de maillots domicile.`)}});H.known=S.squad.map(p=>p.id)}
  for(const k in H.it){const it=H.it[k];it.ord.forEach(o=>o.eta--);const ok=it.ord.filter(o=>o.eta<=0);ok.forEach(o=>it.st+=o.q);it.ord=it.ord.filter(o=>o.eta>0)}
  const n=shStock();if(n>0)addW('dep','Boutique : stockage',Math.round((n*.03+(H.lv>=4?800:0))*(H.mgr?1-.05*H.mgr.r:1)));
  // ruptures : un message par mois au plus
  const worst=Object.entries(H.cur.it).sort((a,b)=>b[1].lost-a[1].lost)[0];
  if(worst&&worst[1].lost>=40&&S.day-H.lastNews>28){H.lastNews=S.day;news(`Rupture de stock : ${num(worst[1].lost)} ${SHIT[worst[0]].n.toLowerCase()}${worst[1].lost>1?'s':''} n’ont pas pu être vendus cette semaine. Pensez à recommander.`);S.pop=cl(S.pop-.3,5,100)}
  const m=shMonth(),dd=+S.cal[S.day].date.slice(8,10);if(m===11&&dd>=10&&dd<17&&H.lv>=1)news('Noël approche : les ventes de maillots et de produits dérivés doublent en décembre. Vérifiez vos stocks, les délais de livraison vont de 2 à 4 semaines.');
  // réassort automatique (boutique en ligne)
  if((H.lv>=4||(H.lv>=3&&H.mgr&&H.mgr.r>=4))&&H.auto)for(const k in SHIT){if(!shOpen(k)||SHIT[k].lim||SHIT[k].ev)continue;const avg=shAvgF(k),it=H.it[k],have=it.st+it.ord.reduce((a,o)=>a+o.q,0),need=Math.round(avg*(SHIT[k].lead+H.cov)-have);if(avg>0&&need>=50)shOrder(k,need,true)}
  if(H.sale){H.sale.left--;if(H.sale.left<=0){news(`Fin des ${H.sale.flash?'ventes flash':'soldes'} : les prix reviennent à la normale.`);H.sale=null}}
  if(H.flashCd>0)H.flashCd--;
  H.hist.unshift(H.cur);H.hist=H.hist.slice(0,10);H.cur=shopCur()}
const shAvg=k=>{const L=SH().hist.slice(0,4);return L.length?L.reduce((a,w)=>a+((w.it[k]&&w.it[k].u+w.it[k].lost)||0),0)/L.length:0};
// nouvelle saison : nouvelle collection, les maillots invendus passent en ancienne collection
function shopSeason(){const H=SH();let n=0;['dom','ext','enf'].forEach(k=>{n+=H.it[k].st;H.it[k].st=0});H.old+=n;
  if(n)news(`Nouvelle collection : ${num(n)} maillots de la saison passée deviennent « ancienne collection ». Ils ne partiront qu’en soldes${H.lv<4?' (boutique en ligne) ou chez un déstockeur':''}.`);
  else news('Nouvelle collection de maillots : pensez à commander, les ventes de juillet et août sont parmi les plus fortes de l’année.');
  H.sea={rev:0,u:0,lost:0,buy:0};H.fl={};S.squad.forEach(p=>p.gS=0)}
const shSaleWin=()=>{const m=shMonth();return m===1||m===7};
function shSale(kind){const H=SH();if(H.lv<4)return;if(H.sale){toast('Une opération est déjà en cours.');return}
  if(kind==='soldes'){if(!shSaleWin()){toast('Les soldes ont lieu en janvier et en juillet.');return}if(H.soldY===S.year+'-'+shMonth()){toast('Soldes déjà faites pour cette période.');return}H.soldY=S.year+'-'+shMonth();H.sale={pct:H.sp||30,left:3};news(`Soldes : −${H.sale.pct} % sur toute la boutique pendant 3 semaines.`)}
  else{if(H.flashCd>0){toast(`Prochaine vente flash possible dans ${H.flashCd} semaine${H.flashCd>1?'s':''}.`);return}H.sale={pct:20,left:1,flash:1};H.flashCd=6;news('Vente flash en ligne : −20 % pendant une semaine.')}}
function shLiquidate(){const H=SH();if(!H.old)return;const v=Math.round(H.old*SHIT.dom.c*.2);cashIn('Boutique : déstockage',v);news(`${num(H.old)} maillots de l’ancienne collection cédés à un déstockeur pour ${eur(v)}.`);H.old=0}
function shUpgrade(){const H=SH(),L=SHOPLV[H.lv+1];if(!L||H.up)return;const c=Math.round(L.cost*[1,.6,.35][shDiv()]/1e4)*1e4;if(!pay(c,'Travaux et équipements'))return;H.up={to:H.lv+1,left:L.wk,tot:L.wk};news(`Travaux lancés : ${L.n} (${L.wk} semaines).`)}

// ---------- écran Boutique ----------
function shopParts(){const P={},H=SH(),L=SHOPLV[H.lv],d=shDiv(),last=H.hist[0],dv=[1,.6,.35][d];
  const step=(i)=>{const s=SHOPLV[i],on=H.lv>=i,cur=H.lv===i,bld=H.up&&H.up.to===i;return `<div class="card ${cur?'tint':''}" style="gap:6px;${on?'':'opacity:.8'}"><div class="row"><h3 style="margin:0">${i}. ${s.n}</h3>${on?'<span class="tag g">Ouvert</span>':bld?'<span class="tag">En travaux</span>':'<span class="tag">À débloquer</span>'}</div><div class="mut">${s.d}</div>${bld?`<div class="meter"><i style="width:${(1-H.up.left/H.up.tot)*100}%"></i></div><div class="mut">Ouverture dans ${H.up.left} semaine${H.up.left>1?'s':''}.</div>`:''}${!on&&!H.up&&i===H.lv+1?`<button class="pri" data-a="bqup" ${S.money<Math.round(s.cost*dv/1e4)*1e4?'disabled':''}>Lancer les travaux · ${eur(Math.round(s.cost*dv/1e4)*1e4)} · ${s.wk} sem.</button>`:''}</div>`};
  let h=`<div class="head"><h2>Boutique</h2><span class="mut">Niveau ${H.lv} / 4 · ${esc(L.n)} · entrepôt ${num(shStock())} / ${num(L.cap)} pièces</span></div>`;P.top=h;h=`<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(230px,1fr));margin-bottom:14px">${[1,2,3,4].map(step).join('')}</div>`;
  P.steps=h;h='';
  const ch=(k,open,why)=>{const w=last&&last.ch[k];return `<div class="card"><div class="row"><h3>${SHCH[k]}</h3>${open?'<span class="tag g">Ouvert</span>':'<span class="tag">Fermé</span>'}</div><div class="mut">${why}</div>${open&&w?`<div class="row"><span>Semaine passée</span><b>${num(w.u)} pièces · ${eur(Math.round(w.r))}</b></div>`:''}</div>`};
  h+=`<div class="grid" style="margin-bottom:14px">${ch('stade',true,'Les soirs de match : vos spectateurs. Plus d’affluence et de popularité, plus de ventes.')}${ch('ville',H.lv>=3,'Toute la semaine : les habitants et les touristes. Loyer et vendeurs '+eur(Math.round(6500*dv))+' / sem.')}${ch('web',H.lv>=4,'Toute la semaine, partout : dépend surtout de la popularité, de la division et des vedettes. Site 2 000 € / sem, expédition 4 € par pièce.')}
  <div class="card tint"><h3>Saison en cours</h3><div class="row"><span>Chiffre d’affaires</span><b>${eur(Math.round(H.sea.rev))}</b></div><div class="row"><span>Achats de stock</span><b>${eur(H.sea.buy)}</b></div><div class="row"><span>Pièces vendues</span><b>${num(H.sea.u)}</b></div><div class="row"><span>Ventes perdues (ruptures)</span><b class="${H.sea.lost>0?'neg-v':''}">${num(H.sea.lost)}</b></div></div></div>`;
  P.chan=h;h='';
  const rows=Object.entries(SHIT).map(([k,I])=>{const it=H.it[k],op=shOpen(k);if(I.ev)return '';if(!op)return `<tr class="mut"><td>${esc(I.n)}</td><td colspan="7">Débloqué au niveau ${I.lv} : ${esc(SHOPLV[I.lv].n.toLowerCase())}</td></tr>`;
    const w=last&&last.it[k],avg=shAvg(k),cov=avg>0?it.st/avg:null,pend=it.ord.reduce((a,o)=>a+o.q,0),mg=Math.round((1-I.c/Math.max(1,it.pr))*100);
    return `<tr><td><b>${esc(I.n)}</b><div class="mut">coût ${eur(I.c)} · référence ${I.ref} € · marge ${mg} %</div></td>
    <td class="n"><input type="number" min="1" max="400" step="1" value="${it.pr}" data-in="bqpr" data-v="${k}" aria-label="Prix de vente ${esc(I.n)}" style="width:5em"> €${H.sale?`<div class="mut">soldé ${shPrice(k)} €</div>`:''}</td>
    <td class="n"><b class="${it.st===0?'neg-v':''}">${num(it.st)}</b></td><td class="n">${pend?num(pend)+'<div class="mut">'+it.ord.map(o=>o.eta+' sem.').join(', ')+'</div>':'—'}</td>
    <td class="n">${w?num(w.u):'—'}${w&&w.lost?`<div class="neg-v">${num(w.lost)} perdues</div>`:''}</td>
    <td class="n">${cov===null?'—':`<span class="tag ${cov<I.lead?'r':cov>14?'':'g'}">${cov>52?'> 1 an':Math.round(cov)+' sem.'}</span>`}</td>
    <td class="n"><input type="number" min="50" step="50" value="${it.q}" data-in="bqq" data-v="${k}" aria-label="Quantité à commander ${esc(I.n)}" style="width:5.5em"><div class="mut">${eur(shUnitCost(k,it.q))} / pièce</div></td>
    <td><button class="sm" data-a="bqord" data-v="${k}" ${I.lim&&(H.limY||{})[k]===S.year?'disabled':''}>Commander · ${eur(Math.round(it.q*shUnitCost(k,it.q)))}</button><div class="mut">livré en ${I.lead} sem.${I.lim?' · 1 fois par saison, '+num(I.lim)+' max.':''}</div></td></tr>`}).join('');
  h+=`<div class="card" style="margin-bottom:14px"><div class="row"><h3>Stocks et commandes</h3><span class="mut">Remise fournisseur : −8 % dès 1 000 pièces, −15 % dès 3 000, −22 % dès 8 000. Stockage 0,03 € par pièce et par semaine.</span></div>
   <div class="meter"><i style="width:${Math.min(100,shStock()/L.cap*100)}%"></i></div>
   <div class="scroll"><table><thead><tr><th>Article</th><th class="n">Prix de vente</th><th class="n">En stock</th><th class="n">En commande</th><th class="n">Vendus sem. passée</th><th class="n">Couverture</th><th class="n">Quantité</th><th></th></tr></thead><tbody>${rows}</tbody></table></div>
   <div class="mut">Couverture : nombre de semaines de ventes que le stock permet de tenir au rythme actuel. En rouge, moins que le délai de livraison : la rupture menace. Les ventes doublent en décembre (Noël) et explosent en juillet et août (nouveau maillot).</div></div>`;
  P.stock=h;h='';
  {const L=shStarsL(),tot=Object.values(H.fl).reduce((a,f)=>a+f.u,0),lw=last&&last.fl||{},past=Object.entries(H.fl).filter(([id])=>!S.squad.some(p=>String(p.id)===id)).sort((a,b)=>b[1].u-a[1].u);
   h+=`<div class="card" style="margin-bottom:14px"><div class="row"><h3>Maillots floqués des vedettes</h3><span class="mut">${num(tot)} vendus cette saison</span></div>
   <div class="mut">Chaque maillot floqué part du stock de <b>maillots domicile</b> : sans maillots domicile, plus de flocage. Le prix est celui du maillot domicile plus le supplément de flocage (lettres et numéro : ${FLC} € de coût). Les vedettes les plus chères, les buteurs, les attaquants et les recrues de prestige font vendre ; un joueur transféré ne vend plus rien.</div>
   <div class="row"><label for="bqfl">Supplément de flocage</label><span><input type="number" id="bqfl" min="0" max="60" step="1" value="${H.flPr}" data-in="bqfl" style="width:5em"> € · prix total ${eur(H.it.dom.pr+H.flPr)}${H.sale?` · soldé ${eur(Math.round(shPrice('dom')+H.flPr*(1-H.sale.pct/100)))}`:''}</span></div>
   <div class="scroll"><table><thead><tr><th>Vedette</th><th>Poste</th><th class="n">Valeur</th><th class="n">Buts</th><th>Attractivité</th><th class="n">Vendus sem. passée</th><th class="n">Vendus saison</th><th class="n">Recettes saison</th></tr></thead><tbody>
   ${L.map(({p,a})=>{const F=H.fl[p.id];return `<tr><td><b>${esc(p.n)}</b>${H.hype[p.id]?' <span class="tag g">nouvelle recrue</span>':''}</td><td>${POSN[p.pos]}</td><td class="n">${eur(pval(p))}</td><td class="n">${p.gS||0}</td><td>${pips(Math.max(1,Math.min(5,Math.round(a/(a+4)*7))))}</td><td class="n">${num(lw[p.id]||0)}</td><td class="n">${num(F?F.u:0)}</td><td class="n">${eur(Math.round(F?F.r:0))}</td></tr>`}).join('')}
   ${past.slice(0,3).map(([id,F])=>`<tr class="mut"><td>${esc(F.n)} <span class="tag">parti</span></td><td>—</td><td class="n">—</td><td class="n">—</td><td>—</td><td class="n">0</td><td class="n">${num(F.u)}</td><td class="n">${eur(Math.round(F.r))}</td></tr>`).join('')}</tbody></table></div>
   ${last&&last.flLost?`<div class="alert">${num(last.flLost)} maillots floqués n’ont pas pu être vendus la semaine passée faute de maillots domicile.</div>`:''}</div>`}
  P.fl=h;h='';
  h+=`<div class="grid"><div class="card"><div class="row"><h3>Ancienne collection</h3><b>${num(H.old)} maillots</b></div><div class="mut">À chaque nouvelle saison, les maillots invendus deviennent l’ancienne collection : ils ne se vendent plus qu’en soldes, ou chez un déstockeur à 20 % de leur coût.</div>${H.old?`<button data-a="bqliq">Céder à un déstockeur · ${eur(Math.round(H.old*SHIT.dom.c*.2))}</button>`:''}</div>
   <div class="card ${H.lv>=4?'':'tint'}"><div class="row"><h3>Soldes et ventes flash</h3>${H.sale?`<span class="tag g">−${H.sale.pct} % · ${H.sale.left} sem.</span>`:''}</div>${H.lv<4?'<div class="mut">Disponibles avec la boutique en ligne (niveau 4).</div>':`<div class="mut">Soldes en janvier et en juillet (3 semaines) : prix baissés, affluence de clients et écoulement de l’ancienne collection. Vente flash : −20 % pendant une semaine, toutes les 6 semaines au plus.</div>
     <div class="row"><label for="bqsp">Remise des soldes</label><select id="bqsp" data-in="bqsp">${[20,30,40,50].map(x=>`<option value="${x}" ${(H.sp||30)===x?'selected':''}>−${x} %</option>`).join('')}</select></div>
     <div class="btns"><button class="pri" data-a="bqsale" data-v="soldes" ${H.sale||!shSaleWin()?'disabled':''}>Lancer les soldes</button><button data-a="bqsale" data-v="flash" ${H.sale||H.flashCd?'disabled':''}>Vente flash${H.flashCd?' (dans '+H.flashCd+' sem.)':''}</button></div>`}</div>
   <div class="card ${H.lv>=4||(H.mgr&&H.mgr.r>=4)?'':'tint'}"><h3>Réassort automatique</h3>${H.lv<4&&!(H.lv>=3&&H.mgr&&H.mgr.r>=4)?'<div class="mut">Disponible avec l’entrepôt de la boutique en ligne (niveau 4), ou dès le magasin en centre-ville avec un gérant noté 4 ou plus.</div>':`<div class="mut">Le logisticien recommande chaque semaine ce qu’il faut pour tenir le délai de livraison plus la couverture choisie, au rythme des 4 dernières semaines. Frais de 3 % sur ces commandes. Il ne prévoit ni Noël ni la rentrée : à vous d’anticiper.</div>
     <label class="row"><span>Activer le réassort automatique</span><input type="checkbox" data-in="bqauto" ${H.auto?'checked':''}></label>
     <div class="row"><label for="bqcov">Couverture visée</label><select id="bqcov" data-in="bqcov">${[3,4,6,8,10].map(x=>`<option value="${x}" ${H.cov===x?'selected':''}>${x} semaines</option>`).join('')}</select></div>`}</div></div>`;
  P.misc=h;return P}

// ---------- branchements ----------
{const _a=act;act=function(a,v,b){
  if(a==='bqup'){shUpgrade();render();return}
  if(a==='bqord'){const it=SH().it[v];shOrder(v,it.q,false);render();return}
  if(a==='bqsale'){shSale(v);render();return}
  if(a==='bqliq'){shLiquidate();render();return}
  return _a(a,v,b)}}
document.addEventListener('change',e=>{const el=e.target,k=el.dataset&&el.dataset.in;if(!k||!/^bq/.test(k))return;e.stopImmediatePropagation();const H=SH(),v=el.dataset.v,x=parseFloat(el.value);
  if(k==='bqpr'&&isFinite(x))H.it[v].pr=cl(Math.round(x),1,400);
  else if(k==='bqq'&&isFinite(x))H.it[v].q=Math.max(50,Math.round(x/10)*10);
  else if(k==='bqfl'&&isFinite(x))H.flPr=cl(Math.round(x),0,60);
  else if(k==='bqsp')H.sp=+el.value;else if(k==='bqauto')H.auto=el.checked?1:0;else if(k==='bqcov')H.cov=+el.value;
  else shChange2(k,v,el,x);
  const id=el.id;render();if(id&&$(id))$(id).focus()},true);
{const _v=venHome;venHome=function(f,e,res){const r=_v(f,e,res);shopMatch(e);return r}}
{const _n=newSeason;newSeason=function(){const r=_n.apply(this,arguments);shopSeason();return r}}
{const _g=newGame;newGame=function(){const r=_g.apply(this,arguments);S.shop=shopNew(1);return r}}

// ---------- boutique, suite : équipementier, maillots d'événement, design, gammes, points de vente, gérant, contrefaçon, fidélité, plan de la ville ----------
SHIT.col.web=1;
Object.assign(SHIT,{
 ret:{n:'Maillot rétro des légendes',lv:2,c:24,ref:80,w:.08,lead:3},
 fem:{n:'Collection femme',lv:3,c:20,ref:70,w:.12,lead:3},
 stw:{n:'Collab streetwear (drop limité)',lv:4,c:34,ref:120,w:.05,lead:4,lim:1500,web:1},
 der:{n:'Maillot spécial derby',lv:1,c:30,ref:90,sh:1,w:.16,lead:2,ev:'derby'},
 eur:{n:'Maillot européen',lv:1,c:30,ref:90,sh:1,w:.14,lead:3,ev:'eu'},
 cha:{n:'Tee-shirt « Champions »',lv:1,c:5,ref:25,w:.7,lead:1,ev:'champ'},
 ann:{n:'Maillot anniversaire',lv:1,c:35,ref:110,sh:1,w:.12,lead:3,ev:'anniv'}});
const EVN={derby:'Derby',eu:'Coupe d’Europe',champ:'Titre ou coupe gagné',anniv:'Anniversaire du club'};
const EVD={derby:'Disponible les 4 semaines qui précèdent un derby à domicile.',eu:'Disponible tant que le club joue une coupe d’Europe.',champ:'Disponible 6 semaines après un trophée : le tee-shirt part très vite, puis plus du tout.',anniv:'Disponible toute la saison des 25, 50, 75 ou 100 ans du club.'};
const EQ={marque:{n:'Grande marque de sport',fee:1,cost:1.4,dem:1.12,d:'Grosse prime annuelle, maillots plus chers à l’achat (la marque prend sa part), mais une image qui fait vendre.'},
 nat:{n:'Équipementier national',fee:.45,cost:1.2,dem:1.04,d:'Prime moyenne, coût d’achat un peu plus élevé, image correcte.'},
 propre:{n:'Marque du club',fee:0,cost:1,dem:.92,d:'Aucune prime, mais toute la marge pour vous. L’image de la marque grandit chaque saison où vous la gardez.'}};
const DES={classique:{n:'Classique',d:'Fidèle à l’histoire du club. Valeur sûre.',r:[.97,1.05]},audacieux:{n:'Audacieux',d:'Un design qui tranche. Énorme succès ou flop.',r:[.72,1.42]},retro:{n:'Rétro',d:'Inspiré d’un maillot mythique. Les anciens adorent.',r:[1,1.16]}};
const POS={gare:{n:'Boutique de la gare',lv:3,cost:150e3,wk:4,rent:2500,pop:0,d:'Les voyageurs et les supporters qui arrivent les jours de match.'},
 aero:{n:'Boutique de l’aéroport',lv:3,cost:300e3,wk:6,rent:5000,pop:45,d:'Touristes et voyageurs : surtout des petits produits (écharpes, mugs, peluches).'},
 etr:{n:'Boutique à l’étranger',lv:4,cost:600e3,wk:10,rent:9000,pop:60,d:'Un magasin dans une grande capitale étrangère : il faut une marque connue.'}};
Object.assign(SHCH,{gare:'Boutique de la gare',aero:'Boutique de l’aéroport',etr:'Boutique à l’étranger',popup:'Boutique éphémère (Europe)'});
let bqt='vue';
{const _s=SH;SH=function(){const H=_s();if(!H.v2){Object.assign(H,{v2:1,eq:{k:'marque',until:S.year+1,age:0},design:null,desOpt:null,evOn:{},evSeen:{},honN:(S.honours||[]).filter(x=>x.id===S.me).length,pos:{},popup:0,mgr:null,cand:null,fake:null,fid:null,limY:H.limY||{}});
  for(const k in SHIT)if(!H.it[k])H.it[k]={st:0,pr:SHIT[k].ref,ord:[],q:SHIT[k].lim?500:SHIT[k].sh?300:200}}return H}}
const shDv=()=>[1,.6,.35][ME().d];
const shEvOn=k=>(SH().evOn[k]||0)>0;
const shEqFee=()=>Math.round(sponRef()*.7/52*EQ[SH().eq.k].fee); // grande marque : environ 70 % du sponsor maillot (contrats réels)
const shEqDem=()=>{const E=SH().eq;return EQ[E.k].dem+(E.k==='propre'?Math.min(.15,.04*E.age):0)};
const shDesF=()=>{const D=SH().design;return D&&D.y===S.year?D.f:1};
const SHARE={stade:.55,ville:.3,web:.12};
const shFidP=ch=>{const F=SH().fid;return F&&F.on?1-F.disc/100*(SHARE[ch]||.1):1};
// multiplicateur de demande pour un article et un canal
function shMul(k,ch){const H=SH(),I=SHIT[k]||{sh:1},sh=k==='fl'||I.sh;let m=1;
  if(sh){m*=shEqDem();if(H.fake&&H.fake.on)m*=1-H.fake.lvl}
  if(k==='fl'||k==='dom'||k==='ext'||k==='enf')m*=shDesF();
  if(H.fid&&H.fid.on)m*=1+(SHARE[ch]||.1)*H.fid.disc/100*2.2;
  if(H.mgr)m*=1+.025*H.mgr.r;
  if(ch==='aero')m*=sh?.7:1.5;
  return m}
const shCostF=k=>SHIT[k].sh&&!SHIT[k].ev?EQ[SH().eq.k].cost:1;
function shBuyers2(ch){const p=S.pop,c=cstr(ME().c),dv=shDv();
  if(ch==='gare')return (40+3*p)*dv;if(ch==='aero')return (25+4*p)*dv*(.6+.8*c);if(ch==='etr')return p*p*.05*(.5+c);if(ch==='popup')return 300+p*15;return 0}
// prévision du gérant : tient compte du mois à venir (Noël, rentrée)
function shAvgF(k){const H=SH(),a=shAvg(k);if(!H.mgr||H.mgr.r<3)return a;const m=shMonth(),n=m%12+1,T=SHIT[k].sh?SHMO.sh:SHMO.go;return a*Math.max(.6,T[n]/T[m])}

// ----- semaine : événements, points de vente, contrefaçon, fidélité, équipementier -----
function shopPre(){const H=SH(),dv=shDv();let rev=0;
  // événements
  const rv=S.ven&&S.ven.rival;let dly=null;for(let i=S.day;i<Math.min(S.cal.length,S.day+28);i++){const f=fixOf(i);if(f&&f.home&&f.opp===rv&&f.comp==='L'){dly=i-S.day;break}}
  if(dly!==null){if(!shEvOn('derby'))news(`Derby contre ${cname(rv)} dans ${Math.ceil(dly/7)} semaine${dly>7?'s':''} : le maillot spécial derby est en vente.`);H.evOn.derby=Math.ceil(dly/7)+1}
  let eu=false;for(let i=Math.max(0,S.day-7);i<Math.min(S.cal.length,S.day+35);i++){const f=fixOf(i);if(f&&isEU(f)){eu=true;break}}
  if(eu){if(H.evSeen.eu!==S.year){H.evSeen.eu=S.year;news('Campagne européenne : le maillot européen est disponible à la boutique.')}H.evOn.eu=2}
  const hn=(S.honours||[]).filter(x=>x.id===S.me).length;if(hn>H.honN){H.evOn.champ=6;news('Trophée ! Le tee-shirt « Champions » peut être commandé : il se vend en quelques semaines seulement.')}H.honN=hn;
  if(S.found&&(S.year-S.found)%25===0&&S.year>S.found){if(H.evSeen.anniv!==S.year){H.evSeen.anniv=S.year;news(`${S.year-S.found} ans du club : un maillot anniversaire peut être lancé cette saison.`)}H.evOn.anniv=2}
  // points de vente
  for(const k in POS){const Q=H.pos[k];if(!Q)continue;if(Q.left>0){Q.left--;if(!Q.left)news(`${POS[k].n} ouverte !`);continue}
    rev+=shSell(k,0)+shSellFl(k,0);addW('dep','Boutique : loyers des points de vente',Math.round(POS[k].rent*(k==='etr'?1:dv)))}
  if(H.popup){let n=0;for(let i=Math.max(0,S.day-6);i<=S.day;i++){const f=fixOf(i);if(f&&isEU(f)&&!f.home)n++}
    for(let j=0;j<n;j++){rev+=shSell('popup',0)+shSellFl('popup',0);addW('dep','Boutique : boutique éphémère',15000)}}
  if(rev)addW('rec','Boutique : ventes',Math.round(rev));
  // équipementier
  const fee=shEqFee();if(fee)addW('rec','Équipementier',fee);
  // gérant
  if(H.mgr)addW('dep','Boutique : gérant',H.mgr.sal);
  // contrefaçon
  const F=H.fake;
  if(!F||!F.on){const pr=H.it.dom.pr/SHIT.dom.ref;if(Math.random()<.012*(S.pop/50)*pr*pr&&S.pop>25){H.fake={on:1,lvl:.22+Math.random()*.15,legal:0};news('Contrefaçon : des faux maillots du club inondent les marchés et les sites. Vos ventes de maillots chutent.')}}
  else{if(F.legal>0){F.legal--;if(!F.legal){if(Math.random()<.75){F.on=0;news('Contrefaçon : le tribunal fait saisir les faux maillots. Les ventes repartent.')}else{F.lvl/=2;news('Contrefaçon : saisie partielle, le réseau continue en partie.')}}}
    else if(H.it.dom.pr<=Math.round(SHIT.dom.ref*.85))F.lvl-=.05;else F.lvl=Math.min(.5,F.lvl+.015);if(F.on&&F.lvl<=.03){F.on=0;news('Contrefaçon : avec des prix plus doux, les faux maillots ne trouvent plus preneur.')}}
  // fidélité
  if(H.fid&&H.fid.on){S.ven.ultra.mood=cl(S.ven.ultra.mood+.15,0,100);S.pop=cl(S.pop+.02,5,100)}}
function shopPost(){const H=SH();for(const k in H.evOn){H.evOn[k]--;if(H.evOn[k]<=0)delete H.evOn[k]}
  const m=shMonth(),dd=+S.cal[S.day].date.slice(8,10);if(m===7&&dd<8&&(!H.design||H.design.y!==S.year))news('Boutique : choisissez le design du nouveau maillot (onglet Maillots), ou faites voter les supporters.');
  if(m===8&&(!H.design||H.design.y!==S.year))shDesign('classique',true)}
{const _w=shopWeek;shopWeek=function(){shopPre();_w();shopPost()}}
{const _n=shopSeason;shopSeason=function(){_n();const H=SH();H.desOpt=null;H.cand=null;if(H.eq.k==='propre')H.eq.age++;
  if(S.year>=H.eq.until)news(`Le contrat avec ${EQ[H.eq.k].n.toLowerCase()} arrive à échéance : choisissez votre équipementier cet été (onglet Boutique, Maillots).`)}}

// ----- actions -----
function shDesOpt(){const H=SH();if(!H.desOpt||H.desOpt.y!==S.year){const f={};for(const k in DES){const [a,b]=DES[k].r;f[k]=Math.round((a+Math.random()*(b-a))*100)/100}H.desOpt={y:S.year,f}}return H.desOpt}
function shDesign(k,auto,vote){const H=SH(),O=shDesOpt();if(H.design&&H.design.y===S.year)return;
  if(vote){if(!pay(20000,'Boutique : consultation des supporters'))return;k=Object.keys(O.f).sort((a,b)=>O.f[b]-O.f[a])[0];S.ven.ultra.mood=cl(S.ven.ultra.mood+6,0,100);S.pop=cl(S.pop+1,5,100)}
  const f=O.f[k]*(vote?1.05:1);H.design={y:S.year,k,f,vote:!!vote};
  news(`${auto?'Faute de choix, le design classique est retenu':vote?`Les supporters ont voté : le design ${DES[k].n.toLowerCase()} l’emporte`:`Nouveau maillot : design ${DES[k].n.toLowerCase()}`}. Accueil du public : ${f>=1.2?'triomphal':f>=1.05?'très bon':f>=.95?'correct':'mitigé'}.`)}
function shEquip(k){const H=SH();if(S.year<H.eq.until){toast('Le contrat en cours n’est pas terminé.');return}const m=shMonth();if(m<6||m>8){toast('Les contrats d’équipementier se signent l’été (juin à août).');return}
  if(H.eq.k!==k&&k!=='propre')H.eq.age=0;if(k==='propre'&&H.eq.k!=='propre')H.eq.age=0;H.eq={k,until:S.year+2,age:H.eq.k===k?H.eq.age:0};news(`Équipementier : ${EQ[k].n} pour deux saisons.`)}
function shPos(k){const H=SH(),P=POS[k];if(H.pos[k])return;if(H.lv<P.lv){toast('Niveau de boutique insuffisant.');return}if(S.pop<P.pop){toast(`Il faut ${P.pop} de popularité.`);return}
  const c=Math.round(P.cost*(k==='etr'?1:shDv())/1e4)*1e4;if(!pay(c,'Travaux et équipements'))return;H.pos[k]={left:P.wk};news(`Travaux lancés : ${P.n} (${P.wk} semaines).`)}
const FNs=['Claire','Julien','Sofia','Malik','Inès','Thomas','Léa','Karim','Nadia','Hugo','Camille','Yanis'],LNs=['Martin','Bernard','Haddad','Moreau','Lefèvre','Diallo','Rossi','Garcia','Lambert','Fontaine','Chevalier','Benali'];
function shCands(){const H=SH();if(!H.cand)H.cand=[0,1,2].map(i=>{const r=Math.min(5,Math.max(1,Math.round(1+Math.random()*4.2)));return {n:FNs[RI(0,FNs.length-1)]+' '+LNs[RI(0,LNs.length-1)],r,sal:Math.round((900+r*700)*shDv()/50)*50}});return H.cand}
function shHire(i){const H=SH(),c=shCands()[i];if(!c)return;if(H.mgr){toast('Remerciez d’abord le gérant actuel.');return}H.mgr=c;H.cand=null;news(`${c.n} devient gérant${'e'.repeat(0)} de la boutique (note ${c.r} / 5).`)}
function shFire(){const H=SH();if(!H.mgr)return;if(!pay(H.mgr.sal*4,'Boutique : indemnités'))return;news(`${H.mgr.n} quitte la boutique.`);H.mgr=null}
function shLegal(){const H=SH(),F=H.fake;if(!F||!F.on||F.legal)return;if(!pay(Math.round(60000*shDv()/1e3)*1e3,'Boutique : frais d’avocats'))return;F.legal=3;news('Action en justice contre la contrefaçon : décision attendue dans 3 semaines.')}
function shFid(){const H=SH();if(H.fid&&H.fid.on){H.fid.on=0;news('Carte de fidélité suspendue.');return}if(!H.fid){if(!pay(Math.round(25000*shDv()/1e3)*1e3,'Boutique : carte de fidélité'))return;H.fid={on:1,disc:10};news('Carte de fidélité lancée : remise réservée aux abonnés.')}else H.fid.on=1}
function shLiqItem(k){const H=SH(),it=H.it[k];if(!it.st)return;const v=Math.round(it.st*SHIT[k].c*.2);cashIn('Boutique : déstockage',v);news(`${num(it.st)} × ${SHIT[k].n.toLowerCase()} cédés à un déstockeur pour ${eur(v)}.`);it.st=0}
function shChange2(k,v,el,x){const H=SH();if(k==='bqpop')H.popup=el.checked?1:0;else if(k==='bqfidd'&&H.fid)H.fid.disc=+el.value}
{const _a=act;act=function(a,v,b){const F={bqt:()=>{bqt=v},bqdes:()=>shDesign(v),bqvote:()=>shDesign(null,false,true),bqeq:()=>shEquip(v),bqpos:()=>shPos(v),bqhire:()=>shHire(+v),bqfire:shFire,bqcand:()=>{if(pay(5000,'Boutique : cabinet de recrutement'))SH().cand=null},bqlegal:shLegal,bqfid:shFid,bqliqi:()=>shLiqItem(v)}[a];
  if(F){F();render();return}return _a(a,v,b)}}

// ----- écran -----
function shKitDes(k){const C=ME(),[a,b]=myCol(),pt=(hsh(C.n)>>3)%8,st=(typeof KITPAT!=='undefined'&&KITPAT[C.n])||(pt===1?'rayures':pt===2?'cerceaux':pt===3?'echarpe':pt===4?'moities':0);
  return k==='classique'?kit(a,b,st):k==='audacieux'?kit(lum(a)>60?'#151515':b,a,'echarpe'):kit(a,b,st==='cerceaux'?0:'cerceaux')}
function shMap(){const H=SH(),[a]=myCol(),on=k=>!!H.pos[k]&&!H.pos[k].left,dot=(x,y,lab,ok,ic)=>`<g><circle cx="${x}" cy="${y}" r="${ok?11:9}" fill="${ok?a:'#3a4652'}" stroke="#fff" stroke-width="2"/><text x="${x}" y="${y+4}" text-anchor="middle" font-size="11" fill="#fff" font-weight="700">${ic}</text><text x="${x}" y="${y+26}" text-anchor="middle" font-size="12" fill="${ok?'#fff':'#9aa6b2'}" font-family="Saira Condensed,sans-serif" font-weight="600">${lab}</text></g>`;
  return `<div class="card" style="margin-bottom:14px"><div class="row"><h3>Plan de la ville</h3><span class="mut">Vos points de vente${H.lv>=4?' · boutique en ligne : livraison partout':''}</span></div>
  <svg viewBox="0 0 720 250" role="img" aria-label="Plan de la ville et des points de vente du club" style="width:100%;height:auto;max-height:300px;border-radius:10px;background:#18222c">
  <path d="M0 190 C120 160 200 230 330 200 S560 150 720 185 L720 215 C560 185 450 235 330 228 S120 195 0 222Z" fill="#244c6e"/>
  <g stroke="#2c3a47" stroke-width="10" fill="none"><path d="M0 80H720M0 140H720M160 0V250M300 0V250M460 0V250M600 0V250"/></g>
  <path d="M300 140H460" stroke="${H.lv>=3?a:'#3d4b58'}" stroke-width="12" stroke-linecap="round" opacity=".85"/><text x="380" y="128" text-anchor="middle" font-size="11" fill="#c9d3dc" font-family="Saira Condensed,sans-serif">rue commerçante</text>
  <g stroke="#8a94a0" stroke-width="3" stroke-dasharray="8 5"><path d="M0 30H720"/></g><text x="700" y="22" text-anchor="end" font-size="11" fill="#8a94a0">voie ferrée</text>
  <ellipse cx="620" cy="110" rx="58" ry="38" fill="#2f7a43" stroke="${a}" stroke-width="7"/><text x="620" y="114" text-anchor="middle" font-size="12" fill="#fff" font-family="Saira Condensed,sans-serif" font-weight="700">STADE</text>
  ${dot(620,165,'Boutique du stade',true,'1')}${dot(380,108-38,'Magasin centre-ville',H.lv>=3,'3')}${dot(230,48,'Gare',on('gare'),'G')}${dot(70,120,'Aéroport',on('aero'),'A')}
  ${H.lv>=4?`<g><circle cx="90" cy="45" r="16" fill="none" stroke="${a}" stroke-width="2"/><path d="M74 45H106M90 29C80 38 80 52 90 61M90 29C100 38 100 52 90 61" stroke="${a}" stroke-width="1.5" fill="none"/><text x="90" y="80" text-anchor="middle" font-size="12" fill="#fff" font-family="Saira Condensed,sans-serif">En ligne${on('etr')?' + étranger':''}</text></g>`:''}
  </svg></div>`}
V.boutique=function(){const H=SH(),P=shopParts(),last=H.hist[0],dv=shDv();
  const tabs=[['vue','Vue d’ensemble'],['stock','Stocks et commandes'],['maillot','Maillots'],['reseau','Points de vente et équipe'],['marque','Fidélité et contrefaçon']];
  let h=P.top+`<div class="presets" style="margin-bottom:14px">${tabs.map(([k,n])=>`<button class="sm ${bqt===k?'pri':''}" data-a="bqt" data-v="${k}">${n}</button>`).join('')}</div>`;
  const alerts=[];if(H.fake&&H.fake.on)alerts.push(`Contrefaçon en cours : −${Math.round(H.fake.lvl*100)} % sur les ventes de maillots.`);for(const k in H.evOn)alerts.push(`Événement : ${EVN[k]} (maillot ${SHIT[Object.keys(SHIT).find(x=>SHIT[x].ev===k)].n.toLowerCase()} en vente).`);
  if(shMonth()>=6&&shMonth()<=8&&S.year>=H.eq.until)alerts.push('Contrat d’équipementier à renouveler (onglet Maillots).');if(shMonth()===7&&(!H.design||H.design.y!==S.year))alerts.push('Design du nouveau maillot à choisir (onglet Maillots).');
  if(alerts.length)h+=`<div class="alert" style="margin-bottom:14px">${alerts.map(esc).join('<br>')}</div>`;
  if(bqt==='vue'){h+=P.steps+shMap()+P.chan;
    const ex=Object.keys(POS).concat('popup').filter(k=>last&&last.ch[k]&&last.ch[k].u);if(ex.length)h+=`<div class="card" style="margin-top:14px"><h3>Autres points de vente · semaine passée</h3>${ex.map(k=>`<div class="row"><span>${SHCH[k]}</span><b>${num(last.ch[k].u)} pièces · ${eur(Math.round(last.ch[k].r))}</b></div>`).join('')}</div>`}
  else if(bqt==='stock'){h+=P.stock;{    const ev=Object.entries(SHIT).filter(([,I])=>I.ev);
    h+=`<div class="card" style="margin:14px 0"><h3>Maillots et produits d’événement</h3><div class="mut">Des occasions limitées dans le temps : commandez à temps, mais pas trop. Les invendus ne se vendent plus une fois l’événement passé, sauf à un déstockeur.</div>
     <div class="scroll"><table><thead><tr><th>Article</th><th>Événement</th><th class="n">Prix</th><th class="n">Stock</th><th class="n">En commande</th><th class="n">Quantité</th><th></th></tr></thead><tbody>${ev.map(([k,I])=>{const it=H.it[k],on=shEvOn(I.ev),pend=it.ord.reduce((a,o)=>a+o.q,0);
      return `<tr><td><b>${esc(I.n)}</b><div class="mut">coût ${eur(I.c)} · livré en ${I.lead} sem.</div></td><td>${on?`<span class="tag g">${EVN[I.ev]} · ${H.evOn[I.ev]} sem.</span>`:`<span class="tag">${EVN[I.ev]}</span>`}<div class="mut">${EVD[I.ev]}</div></td>
      <td class="n"><input type="number" min="1" max="400" value="${it.pr}" data-in="bqpr" data-v="${k}" aria-label="Prix ${esc(I.n)}" style="width:5em"> €</td><td class="n">${num(it.st)}</td><td class="n">${pend?num(pend):'—'}</td>
      <td class="n"><input type="number" min="50" step="50" value="${it.q}" data-in="bqq" data-v="${k}" aria-label="Quantité ${esc(I.n)}" style="width:5.5em"></td>
      <td><button class="sm" data-a="bqord" data-v="${k}">Commander · ${eur(Math.round(it.q*shUnitCost(k,it.q)))}</button>${!on&&it.st?` <button class="sm" data-a="bqliqi" data-v="${k}">Déstocker · ${eur(Math.round(it.st*I.c*.2))}</button>`:''}</td></tr>`}).join('')}</tbody></table></div></div>`}h+=P.misc}
  else if(bqt==='maillot'){const O=shDesOpt(),D=H.design&&H.design.y===S.year?H.design:null,E=H.eq,canEq=S.year>=E.until&&shMonth()>=6&&shMonth()<=8;
    h+=`<div class="card" style="margin-bottom:14px"><div class="row"><h3>Design du maillot ${seasonLbl()}</h3>${D?`<span class="tag g">${DES[D.k].n}${D.vote?' · voté par les supporters':''}</span>`:''}</div>
     <div class="mut">${D?`Accueil du public : <b>${D.f>=1.2?'triomphal':D.f>=1.05?'très bon':D.f>=.95?'correct':'mitigé'}</b> (ventes de maillots ×${D.f.toFixed(2)}).`:'Choisissez le design du maillot de la saison : il joue sur toutes les ventes de maillots domicile, extérieur, enfant et floqués. Le succès d’un design ne se découvre qu’après coup. Faire voter les supporters (20 000 €) retient le design préféré du public, réjouit les ultras et donne un petit bonus. Sans choix avant août, le classique est retenu.'}</div>
     <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(200px,1fr))">${Object.entries(DES).map(([k,x])=>`<div class="card tint" style="align-items:center;text-align:center;gap:6px;${D&&D.k===k?'outline:2px solid var(--club)':''}">${shKitDes(k)}<b>${x.n}</b><span class="mut">${x.d}</span>${D?'':`<button class="sm" data-a="bqdes" data-v="${k}">Choisir</button>`}</div>`).join('')}</div>
     ${D?'':'<button class="pri" data-a="bqvote">Faire voter les supporters · 20 000 €</button>'}</div>
    <div class="card" style="margin-bottom:14px"><div class="row"><h3>Équipementier</h3><span class="tag">${EQ[E.k].n} · ${S.year<E.until?'contrat jusqu’en '+E.until:'contrat terminé'}</span></div>
     <div class="mut">Choix l’été, pour deux saisons. Il touche les maillots : prix d’achat, attrait et prime versée chaque semaine. Prime actuelle : <b>${eur(shEqFee())} / sem</b>.</div>
     <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(220px,1fr))">${Object.entries(EQ).map(([k,x])=>{const fee=Math.round(40000*S.pop*[1,.35,.12][ME().d]*(.6+.8*cstr(ME().c))/52*x.fee);return `<div class="card tint" style="gap:6px;${E.k===k?'outline:2px solid var(--club)':''}"><b>${x.n}</b><span class="mut">${x.d}</span><div class="row"><span>Prime</span><b>${eur(fee)} / sem</b></div><div class="row"><span>Coût d’un maillot</span><b>${x.cost===1?'normal':'+'+Math.round((x.cost-1)*100)+' %'}</b></div><div class="row"><span>Attrait</span><b>${k==='propre'?'−8 %, puis +4 % par saison':'+'+Math.round((x.dem-1)*100)+' %'}</b></div>${canEq?`<button class="sm" data-a="bqeq" data-v="${k}">Signer</button>`:''}</div>`}).join('')}</div></div>`;
    h+=P.fl;
    h+=`<div class="card tint"><div class="row"><span>Les maillots et produits d’événement (derby, Europe, titre, anniversaire) se commandent dans <b>Stocks et commandes</b>.</span><button class="sm" data-a="bqt" data-v="stock">Y aller</button></div></div>`}
  else if(bqt==='reseau'){h+=`<div class="grid" style="margin-bottom:14px">${Object.entries(POS).map(([k,P])=>{const Q=H.pos[k],c=Math.round(P.cost*(k==='etr'?1:dv)/1e4)*1e4,w=last&&last.ch[k];
      return `<div class="card"><div class="row"><h3>${P.n}</h3>${Q?Q.left?'<span class="tag">En travaux</span>':'<span class="tag g">Ouverte</span>':''}</div><div class="mut">${P.d} Loyer et vendeurs ${eur(Math.round(P.rent*(k==='etr'?1:dv)))} / sem. Demande le niveau ${P.lv}${P.pop?` et ${P.pop} de popularité`:''}.</div>
      ${Q&&Q.left?`<div class="mut">Ouverture dans ${Q.left} semaine${Q.left>1?'s':''}.</div>`:''}${Q&&!Q.left&&w?`<div class="row"><span>Semaine passée</span><b>${num(w.u)} pièces · ${eur(Math.round(w.r))}</b></div>`:''}
      ${Q?'':`<button data-a="bqpos" data-v="${k}" ${H.lv<P.lv||S.pop<P.pop||S.money<c?'disabled':''}>Ouvrir · ${eur(c)} · ${P.wk} sem.</button>`}</div>`}).join('')}
     <div class="card"><div class="row"><h3>Boutique éphémère en Europe</h3>${H.popup?'<span class="tag g">Active</span>':''}</div><div class="mut">Un stand monté dans la ville de l’adversaire lors des matchs européens à l’extérieur : 15 000 € par déplacement, ventes aux supporters en voyage.</div><label class="row"><span>Monter un stand à chaque déplacement européen</span><input type="checkbox" data-in="bqpop" ${H.popup?'checked':''}></label></div></div>`;
    const M=H.mgr;h+=`<div class="card"><div class="row"><h3>Gérant de la boutique</h3>${M?pips(M.r):''}</div>${M?`<div class="row"><span><b>${esc(M.n)}</b> · ${eur(M.sal)} / sem</span><button class="sm" data-a="bqfire">Se séparer · ${eur(M.sal*4)}</button></div>`:''}
     <div class="mut">Un gérant fait vendre (+2,5 % par point de note), réduit les frais de stockage et améliore les prévisions. À partir de 3, le réassort automatique anticipe Noël et la rentrée ; à partir de 4, il est disponible dès le magasin en centre-ville.</div>
     ${M?'':`<div class="scroll"><table><thead><tr><th>Candidat</th><th>Note</th><th class="n">Salaire</th><th></th></tr></thead><tbody>${shCands().map((c,i)=>`<tr><td>${esc(c.n)}</td><td>${pips(c.r)}</td><td class="n">${eur(c.sal)} / sem</td><td><button class="sm" data-a="bqhire" data-v="${i}">Recruter</button></td></tr>`).join('')}</tbody></table></div><button class="sm" data-a="bqcand">Autres candidats · 5 000 €</button>`}</div>`}
  else if(bqt==='marque'){const F=H.fid,K=H.fake,ab=S.ven&&S.ven.abo?S.ven.abo.n.reduce((a,b)=>a+b,0):0;
    h+=`<div class="grid"><div class="card"><div class="row"><h3>Carte de fidélité</h3>${F&&F.on?'<span class="tag g">Active</span>':''}</div><div class="mut">Une remise réservée aux abonnés${ab?` (${num(ab)} cette saison)`:''}. Ils achètent plus, surtout à la boutique du stade, et l’ambiance s’en ressent (humeur des ultras, popularité). En échange, vous gagnez moins sur chaque pièce qu’ils achètent.</div>
     ${F?`<div class="row"><label for="bqfidd">Remise abonnés</label><select id="bqfidd" data-in="bqfidd">${[5,10,15,20].map(x=>`<option value="${x}" ${F.disc===x?'selected':''}>−${x} %</option>`).join('')}</select></div>`:''}
     <button class="${F&&F.on?'':'pri'}" data-a="bqfid">${F?F.on?'Suspendre la carte':'Réactiver la carte':`Lancer la carte · ${eur(Math.round(25000*dv/1e3)*1e3)}`}</button></div>
     <div class="card"><div class="row"><h3>Contrefaçon</h3>${K&&K.on?`<span class="tag r">−${Math.round(K.lvl*100)} % de ventes</span>`:'<span class="tag g">Sous contrôle</span>'}</div><div class="mut">Plus le club est populaire et plus le maillot est cher, plus les faussaires s’y intéressent. Deux réponses : une action en justice (75 % de réussite, décision en 3 semaines), ou un maillot domicile à ${Math.round(SHIT.dom.ref*.85)} € ou moins pour leur couper l’herbe sous le pied.</div>
     ${K&&K.on?K.legal?`<div class="mut">Décision du tribunal dans ${K.legal} semaine${K.legal>1?'s':''}.</div>`:`<button class="pri" data-a="bqlegal">Action en justice · ${eur(Math.round(60000*dv/1e3)*1e3)}</button>`:''}</div></div>`}
  return h};

// ---------- présidence : sauvegarde exportable, défi entre amis, conseil et actionnaires, DNCG, entraîneur ----------
{const add=(g,L)=>{const G=NAV.find(x=>x[0]===g);L.forEach(([k,n])=>{G[2].push([k,n]);NAVK[k]=g;if(!TABS.some(x=>x[0]===k))TABS.push([k,n])})};
 add('portail',[['partage','Défi et sauvegarde']]);add('effectif',[['coach','Entraîneur']]);add('recrut',[['reseau','Réseau multi-clubs']]);add('form',[['feminines','Section féminine']]);add('club',[['conseil','Conseil'],['supporters','Supporters'],['histoire','Histoire']]);NAV.find(x=>x[0]==='form')[1]='Équipes'}
NOTREV.push('Augmentation de capital','Vente de club');CAPEX.push('Rachat de parts','Achat de club');
const PCSS=`.pz-feed{display:flex;flex-direction:column;gap:8px}.pz-post{display:grid;grid-template-columns:36px 1fr;gap:10px;padding:10px 12px;border:1px solid var(--line);border-radius:10px;background:var(--card)}.pz-av{width:36px;height:36px;border-radius:50%;display:grid;place-items:center;color:#fff;font-weight:700;font-size:13px}.pz-post .h{font-size:13px}.pz-post .h b{margin-right:6px}.pz-post .t{margin-top:2px}.pz-post .l{font-size:12px;color:var(--mut);margin-top:4px}
.pz-code{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:12px;word-break:break-all;background:var(--bg);border:1px dashed var(--line);border-radius:8px;padding:8px 10px;user-select:all}
textarea.pz{width:100%;background:var(--bg);color:inherit;border:1px solid var(--line);border-radius:8px;padding:8px;min-height:90px;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:12px;box-sizing:border-box}
.pz-shelf{display:flex;flex-wrap:wrap;gap:10px;align-items:flex-end;padding:14px;border-radius:10px;background:linear-gradient(#2b2118,#3b2c1e);min-height:120px}.pz-shelf figure{margin:0;text-align:center;color:#f1e3c6;font-size:11px;width:78px}
.lv-wrap{display:grid;gap:10px}.lv-sb{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:10px;font-size:15px}.lv-sb .s{font-size:30px;font-weight:800;font-variant-numeric:tabular-nums}.lv-sb .r{text-align:right}
.lv-pitch{width:min(100%,calc(40vh*1.544));height:auto;border-radius:10px;display:block;margin:0 auto}.lv-pitch .pl{transition:transform .45s ease}.lv-pitch .ball{transition:transform .35s ease}
.lv-com{max-height:180px;overflow:auto;display:flex;flex-direction:column;gap:4px;font-size:14px}.lv-com div{padding:3px 0;border-bottom:1px solid var(--line)}.lv-com .g{font-weight:700;color:var(--club)}
.lv-flash{position:absolute;inset:0;display:grid;place-items:center;font-size:44px;font-weight:900;color:#fff;text-shadow:0 2px 12px rgba(0,0,0,.6);pointer-events:none;animation:lvf 1.4s ease forwards}@keyframes lvf{0%{opacity:0;transform:scale(.6)}20%{opacity:1;transform:scale(1.1)}80%{opacity:1}100%{opacity:0}}
@media (prefers-reduced-motion:reduce){.lv-pitch .pl,.lv-pitch .ball{transition:none}.lv-flash{animation:none;opacity:0}}
.tifo{border-radius:8px;overflow:hidden}`;
{const st=document.createElement('style');st.textContent=PCSS;document.head.appendChild(st)}
const FRA=()=>CO[ME().c].n==='France';
const DNCGN=()=>FRA()?'la DNCG':'la commission de contrôle financier';
// ---------- sauvegarde exportable ----------
const b64e=s=>btoa(unescape(encodeURIComponent(s))),b64d=s=>decodeURIComponent(escape(atob(s)));
const b64u=s=>b64e(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''),b64ud=s=>{s=s.replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';return b64d(s)};
async function pzPack(s){if(!window.CompressionStream)return 'PDC1:P'+b64e(s);const cs=new Blob([s]).stream().pipeThrough(new CompressionStream('gzip')),u=new Uint8Array(await new Response(cs).arrayBuffer());let bin='';for(let i=0;i<u.length;i+=32768)bin+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return 'PDC1:Z'+btoa(bin)}
async function pzUnpack(t){t=String(t).trim().replace(/\s+/g,'');if(t[0]==='{')return t;t=t.replace(/^PDC1:/,'');if(t[0]==='P')return b64d(t.slice(1));if(t[0]==='Z'){const bin=atob(t.slice(1)),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);const ds=new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'));return await new Response(ds).text()}throw new Error('format')}
let pzExp='',pzMsg='';
async function pzExport(dl){const txt=await pzPack(JSON.stringify(S));pzExp=txt;
  if(dl){const nm=(ME().n||'club').normalize('NFD').replace(/[^\w]+/g,'-').replace(/^-|-$/g,''),fn=`president-de-club_${nm}_${seasonLbl()}.txt`;let dlc=null;try{dlc=window.claude&&window.claude.use?await window.claude.use('downloads'):null}catch(e){}
    if(dlc){try{await dlc.save({filename:fn,data:txt});pzMsg='Sauvegarde enregistrée ('+fn+').'}catch(e){pzMsg=e&&e.code==='declined'?'Téléchargement annulé.':'Le téléchargement n’est pas disponible ici : copiez le code ci-dessous.'}render();return}
   try{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type:'text/plain'}));a.download=fn;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500);pzMsg='Fichier de sauvegarde téléchargé. Si rien ne s’est passé, copiez le code ci-dessous.'}catch(e){pzMsg='Le téléchargement est bloqué ici : copiez le code ci-dessous.'}}
  render()}
async function pzImport(txt){try{const d=JSON.parse(await pzUnpack(txt));if(!d||d.v!==4||!d.clubs||!d.squad)throw new Error('v');S=null;start(d);save();toast('Sauvegarde chargée : '+cname(S.me)+', saison '+seasonLbl()+'.');pzMsg=''}catch(e){toast('Ce fichier ou ce code n’est pas une sauvegarde valide.')}}
document.addEventListener('change',e=>{const el=e.target;if(!el.dataset||el.dataset.in!=='pdcimp')return;e.stopImmediatePropagation();const f=el.files&&el.files[0];if(!f)return;const r=new FileReader();r.onload=()=>pzImport(r.result);r.readAsText(f)},true);
// ---------- défi entre amis ----------
function seeded(seed,fn){const R0=Math.random;let a=seed>>>0;Math.random=function(){a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};try{return fn()}finally{Math.random=R0}}
setup.dc='';setup.pn='';
function defiParse(code){const m=String(code||'').trim().toUpperCase().match(/^DEFI-(\d+)-(\d)-(\d+)-([0-9A-Z]{3,8})$/);if(!m)return null;const c=+m[1],d=+m[2],ri=+m[3];if(!CO[c]||!CO[c].d[d])return null;const L=rcList(c,d);if(ri>L.length)return null;return {c,d,ri,seed:parseInt(m[4],36),code:m[0]}}
const defiMake=(c,d,ri)=>`DEFI-${c}-${d}-${ri}-${(Math.floor(Math.random()*36**5)+36**4).toString(36).toUpperCase()}`;
function defiScore(o){return Math.round(o.pts+(o.z-o.pos+1)/o.z*40+o.tr*30+(o.mv==='up'?40:o.mv==='down'?-40:0)+o.pop/2+cl(o.m/1000,-30,30))}
function defiResult(){const D=S.defi;if(!D)return;const s=S.sum,tr=(S.honours||[]).filter(x=>x.id===S.me&&x.y===S.year).length;
  const o={k:D.code,p:(D.pn||'Président').slice(0,24),n:cname(S.me).slice(0,32),s:S.season,y:seasonLbl(),pos:s.pos,z:s.z,pts:s.pts,lg:s.league,tr,mv:s.move||'',m:Math.round(S.money/1e5)/10,pop:Math.round(S.pop),ac:Object.keys(S.ach||{}).length};
  o.sc=defiScore(o);D.tot=(D.tot||0)+o.sc;o.t=D.tot;const j=JSON.stringify(o);D.res=D.res||[];const code='R1.'+b64u(j)+'.'+hsh(j+'|pdc|'+o.k).toString(36);D.res.push(code);D.last=code;defiStore([code]);if(typeof onlinePush==='function')onlinePush()}
function defiDecode(code){const m=String(code).trim().match(/^R1\.([\w-]+)\.([0-9a-z]+)$/);if(!m)return null;try{const j=b64ud(m[1]),o=JSON.parse(j);o.ok=hsh(j+'|pdc|'+o.k).toString(36)===m[2];o.code=m[0];return o}catch(e){return null}}
function defiBoard(){try{return JSON.parse(localStorage.getItem('pdc-defi-board')||'[]')}catch(e){return []}}
function defiStore(codes){const B=defiBoard();let n=0;codes.forEach(c=>{const o=defiDecode(c);if(o&&!B.includes(o.code)){B.push(o.code);n++}});try{localStorage.setItem('pdc-defi-board',JSON.stringify(B.slice(-300)))}catch(e){}return n}
let defiIn='',defiShow=null;
document.addEventListener('input',e=>{const d=e.target.dataset;if(!d)return;if(d.in==='su-dc')setup.dc=e.target.value;else if(d.in==='su-pn')setup.pn=e.target.value;else if(d.in==='dfin')defiIn=e.target.value;else if(d.in==='pzin')pzExp=e.target.value});
// ---------- conseil d'administration et actionnaires ----------
const INVN=['Atlas Sports Capital','Northbridge Holdings','Golfe Invest Partners','Pacific Crown Group','Helvetia Football Fund','Meridian Equity','Lone Star Sports Ventures','Orient Pearl Capital'];
function BRD(){if(!S.brd)S.brd={conf:62,obj:null,sh:{me:40,fam:25,sup:15,pet:20,inv:0},invN:null,offer:null,appeal:0,log:[],wk:0,fire:0};if(!S.brd.obj)brdObjSet();return S.brd}
const SHN={me:'Vous (président)',fam:'Famille fondatrice',sup:'Association des supporters',pet:'Petits porteurs',inv:'Investisseur'},SHC={me:'var(--club)',fam:'#6b7280',sup:'#16a34a',pet:'#e0a21b',inv:'#1d5fbf'};
function brdObjSet(){const B=S.brd,C=ME(),key=lk(C.c,C.d),L=S.lg[key],z=L.length,mine=power().base,ex=[...L].sort((a,b)=>(b===S.me?mine:S.clubs[b].s)-(a===S.me?mine:S.clubs[a].s)).indexOf(S.me)+1-(B.sh.inv?1:0);
  const last=C.d>=CO[C.c].d.length-1,dn=last?0:pcfg(C.c,C.d).dn,up=C.d>0?pcfg(C.c,C.d-1).up:0;let pos,lab;
  if(ex<=1){pos=1;lab='Remporter le championnat'}else if(up&&ex<=up+1){pos=up;lab='Monter en division supérieure'}else if(!C.d&&ex<=5){pos=5;lab='Finir dans les cinq premiers (places européennes)'}else if(ex<=Math.ceil(z/2)+1){pos=Math.ceil(z/2);lab='Finir dans la première moitié du classement'}else{pos=z-dn;lab='Assurer le maintien'}
  B.obj={pos,lab,y:S.year,ex:Math.max(1,ex)}}
function brdMonth(){const B=BRD(),C=ME();if(C.t.pj<4)return;const z=S.lg[lk(C.c,C.d)].length,r=myRank();let d=cl((B.obj.pos-r)/z*14,-6,5);
  if(S.money<0)d-=3;if(S.ven&&S.ven.ultra.mood<30)d-=1;if(S.pop>70)d+=.5;if(B.sh.inv)d*=d<0?1.4:1;const old=B.conf;B.conf=cl(B.conf+d+(60-B.conf)*.04,0,100);
  if(old>=30&&B.conf<30)news('Le conseil d’administration s’inquiète : la confiance des actionnaires est au plus bas.');
  if(old<30&&B.conf>=30)news('Le conseil d’administration retrouve confiance dans votre gestion.');brdCheck()}
const brdLim=()=>S.brd.sh.inv?20:12;
function brdCheck(){const B=S.brd;if(B.sh.me>50||B.conf>=brdLim()||S.modal)return;S.modal={type:'fired'}}
function brdSeason(){const B=BRD(),s=S.sum,ok=s.pos<=B.obj.pos||(B.obj.lab.startsWith('Monter')&&s.move==='up');let d=ok?Math.min(25,14+(B.obj.pos-s.pos)*1.5):-(8+(s.pos-B.obj.pos)*3);if(s.move==='down')d-=10;if(S.money<0)d-=8;else d+=3;if(s.cup)d+=8;
  B.conf=cl(B.conf+d,0,100);B.log.unshift({y:seasonLbl(),lab:B.obj.lab,pos:s.pos,ok});s.ffp.push(`Conseil d’administration · objectif « ${B.obj.lab} » ${ok?'atteint':'manqué'} : confiance ${d>=0?'+':''}${Math.round(d)}, désormais ${Math.round(B.conf)} / 100.`)}
function clubVal(){const C=ME(),sq=S.squad.filter(p=>!p.loan).reduce((a,p)=>a+pval(p),0),rv=Object.entries(S.fy.rev||{}).filter(([k])=>!NOTREV.includes(k)).reduce((a,[,v])=>a+v,0);return Math.max(1e6,Math.round((sq*.7+Math.max(rv,S.wkRev||0)*1.1+2.5e6*[3,1,.35][C.d]*(.5+cstr(C.c)))/1e5)*1e5)}
function brdOffer(){const B=BRD();if(B.offer||B.sh.inv)return;const m=pd(S.cal[S.day].date).getMonth();if(!(m>=8||m<=2)||Math.random()>.1)return;const p=pick([10,15,20,25]),v=clubVal();B.offer={n:pick(INVN),p,amt:Math.round(v*p/100*R(1,1.25)/1e5)*1e5,exp:6};news(`${B.offer.n}, un fonds étranger, propose d’entrer au capital : ${eur(B.offer.amt)} pour ${p} % des parts. Réponse dans l’onglet Conseil.`)}
function brdAccept(){const B=BRD(),o=B.offer;if(!o)return;const f=1-o.p/100;for(const k in B.sh)B.sh[k]=Math.round(B.sh[k]*f*10)/10;B.sh.inv=o.p;B.invN=o.n;B.invAmt=o.amt;cashIn('Augmentation de capital',o.amt);B.offer=null;B.conf=cl(B.conf+5,0,100);brdObjSet();news(`${o.n} entre au capital (${o.p} %) et injecte ${eur(o.amt)}. L’investisseur attend des résultats rapides.`);fanPost&&fanPost('inv',{n:o.n})}
function brdBuyBack(){const B=BRD();if(!B.sh.inv)return;const c=Math.round(clubVal()*B.sh.inv/100*1.3/1e5)*1e5;if(!pay(c,'Rachat de parts'))return;B.sh.me=Math.round((B.sh.me+B.sh.inv)*10)/10;news(`Vous rachetez les ${B.sh.inv} % de ${B.invN} pour ${eur(c)}. L’investisseur quitte le club.`);B.sh.inv=0;B.invN=null;brdObjSet()}
function brdBuy(k){const B=BRD();if(B.sh[k]<5)return;const c=Math.round(clubVal()*.05*1.2/1e4)*1e4;if(!pay(c,'Rachat de parts'))return;B.sh[k]=Math.round((B.sh[k]-5)*10)/10;B.sh.me=Math.round((B.sh.me+5)*10)/10;if(k==='sup'){S.ven.ultra.mood=cl(S.ven.ultra.mood-8,0,100);S.pop=cl(S.pop-1,5,100)}news(`Vous rachetez 5 % des parts (${SHN[k].toLowerCase()}) pour ${eur(c)} : vous détenez désormais ${B.sh.me} % du club.`+(B.sh.me>50?' Vous êtes majoritaire : plus personne ne peut vous démettre.':''))}
function brdSupp(){const B=BRD();if(B.sh.me<10)return;const c=Math.round(clubVal()*.05*.7/1e4)*1e4;B.sh.me=Math.round((B.sh.me-5)*10)/10;B.sh.sup=Math.round((B.sh.sup+5)*10)/10;cashIn('Augmentation de capital',c);S.ven.ultra.mood=cl(S.ven.ultra.mood+12,0,100);S.pop=cl(S.pop+2,5,100);B.conf=cl(B.conf+2,0,100);news(`Actionnariat populaire : les supporters achètent 5 % du club pour ${eur(c)}. Les tribunes adorent.`);fanPost&&fanPost('supsh',{})}
// ---------- DNCG ----------
function dncgSeason(){const C=ME(),D=S.dncg||(S.dncg={neg:0,hist:[],pen:0}),rv=Math.max(1,Object.entries(S.fy.rev).filter(([k])=>!NOTREV.includes(k)).reduce((a,[,v])=>a+v,0)),m=S.money;
  D.neg=m<0?D.neg+1:0;const lvl=m>=0?0:m>-.15*rv?1:m>-.35*rv?2:3,N=DNCGN(),s=S.sum;let txt;
  if(lvl===0)txt=`${N[0].toUpperCase()+N.slice(1)} valide vos comptes sans réserve.`;
  else if(lvl===1)txt=`${N[0].toUpperCase()+N.slice(1)} vous place sous surveillance : interdiction de recruter tant que la trésorerie reste négative.`;
  else{const last=C.d>=CO[C.c].d.length-1,moveTo=s.move==='up'?C.d-1:s.move==='down'?C.d+1:C.d,canRel=moveTo+1<CO[C.c].d.length;
    if(lvl===3&&D.neg>=2&&canRel){dncgRelegate(moveTo);txt=`${N[0].toUpperCase()+N.slice(1)} prononce une rétrogradation administrative : déficit de ${eur(-m)} pour la deuxième saison de suite. Le club descend d’une division supplémentaire.`;s.move=moveTo+1>C.d?'down':moveTo+1<C.d?'up':null;s.dncgRel=1}
    else{D.pen=lvl===3?8:RI(3,5);txt=`${N[0].toUpperCase()+N.slice(1)} sanctionne un déficit de ${eur(-m)} : ${D.pen} points de pénalité la saison prochaine et interdiction de recruter.`}}
  D.hist.unshift({y:seasonLbl(),lvl,m,txt});s.ffp.push(txt);news(txt);if(lvl>=2){BRD().conf=cl(S.brd.conf-10,0,100);fanPost&&fanPost('dncg',{})}}
function dncgRelegate(o){const C=ME(),mv=S.pending.moves.filter(x=>x[0]!==S.me);mv.push([S.me,o+1]);const lowKey=lk(C.c,o+1),moving=new Set(mv.map(x=>x[0]));
  const cand=table(lowKey).filter(id=>id!==S.me&&!moving.has(id)&&S.clubs[id].d===o+1);if(cand[0]!=null)mv.push([cand[0],o]);S.pending.moves=mv}
function dncgMid(){const m=pd(S.cal[S.day].date);if(m.getMonth()!==0||m.getDate()>7)return;if(S.money<0)news(`Audition de mi-saison devant ${DNCGN()} : la trésorerie est négative (${eur(S.money)}). Sans redressement d’ici juin, des sanctions sportives sont possibles.`)}
// ---------- entraîneur : style, caractère, exigences ----------
const CSTY={off:{n:'Offensif',d:'Pressing haut : plus de buts marqués, plus de buts encaissés.',att:1.3,def:-.8},def:{n:'Défensif',d:'Bloc bas et rigueur : peu de buts encaissés.',att:-.7,def:1.3},pos:{n:'Possession',d:'Le ballon d’abord : la cohésion tactique progresse plus vite.',att:.4,def:.4,tac:1},cnt:{n:'Contre-attaque',d:'Solide et rapide vers l’avant.',att:.6,def:.3},frm:{n:'Formateur',d:'Fait progresser les jeunes joueurs.',att:0,def:.2,yth:1}};
const CCAR={calme:{n:'Calme',d:'Patient, critique rarement le président.',k:.7},exi:{n:'Exigeant',d:'Réclame des moyens et le fait savoir.',k:1.1},car:{n:'Caractériel',d:'Prend vite la parole dans la presse.',k:1.6},fid:{n:'Fidèle',d:'Très attaché au club, ne démissionne presque jamais.',k:.5}};
const CDEM={rec:'Une recrue de niveau titulaire pendant le mercato',nosell:'Ne vendre aucun des trois meilleurs joueurs',tc:'Améliorer le centre d’entraînement',none:'Aucune exigence particulière'};
function coachT(c){if(!c||(CSTY[c.sty]&&CCAR[c.car]&&CDEM[c.dem]))return c;const h=hsh(c.n);c.sty=Object.keys(CSTY)[h%5];c.car=Object.keys(CCAR)[(h>>>3)%4];c.dem=['rec','nosell','tc','none'][(h>>>6)%4];c.sat=c.sat==null?65:c.sat;c.ct=c.ct||RI(1,3);return c}
function CO2(){const c=coachT(S.staff.coach);if(!S.cx)S.cx={top:topIds(),ids:S.squad.map(p=>p.id),rec:0,meet:-99,tcl:tcLvl()};return c}
const topIds=()=>[...S.squad].filter(p=>!p.loan).sort((a,b)=>b.ovr-a.ovr).slice(0,3).map(p=>p.id);
const tcLvl=()=>{try{return Object.values(S.tc).reduce((a,x)=>a+(typeof x==='number'?x:0),0)}catch(e){return 0}};
{const _p=power;power=function(){const P=_p(),c=S.staff&&S.staff.coach;if(c&&c.sty&&CSTY[c.sty]){const s=CSTY[c.sty];P.att+=s.att;P.def+=s.def;if(c.sat<30){P.att-=.8;P.def-=.8;P.ov-=.8}}return P}}
function coachMonth(){const c=CO2(),X=S.cx,K=CCAR[c.car].k,f=ME().t.f.slice(-5),w=(f.match(/V/g)||[]).length,l=(f.match(/D/g)||[]).length;let d=(w-l)*1.6;if(S.money<0)d-=2;
  if(c.dem==='nosell'&&!X.sold&&X.top.some(id=>!S.squad.some(p=>p.id===id))){X.sold=1;d-=20;news(`${c.n} est furieux : vous avez vendu l’un de ses cadres malgré sa demande.`)}
  if(c.dem==='rec'&&!X.rec){const avg=xi().sel.reduce((a,p)=>a+p.ovr,0)/11;if(S.squad.some(p=>!X.ids.includes(p.id)&&p.ovr>=avg&&!p.youth)){X.rec=1;d+=12;news(`${c.n} salue l’arrivée d’un renfort de niveau titulaire.`)}else if(pd(S.cal[S.day].date).getMonth()===9&&!X.recW){X.recW=1;d-=12;news(`${c.n} regrette publiquement de ne pas avoir obtenu la recrue promise.`)}}
  if(c.dem==='tc'&&!X.tcd&&tcLvl()>X.tcl){X.tcd=1;d+=12;news(`${c.n} remercie le président pour les nouveaux équipements du centre d’entraînement.`)}
  if(c.sty==='pos')S.team.tac=cl(S.team.tac+1,0,100);if(c.sty==='frm')S.squad.forEach(p=>{if(p.age<=21&&p.ovr<p.pot&&Math.random()<.25)p.ovr++});
  c.sat=cl(c.sat+(d<0?d*K:d)+(60-c.sat)*.05,0,100);
  if(c.sat<35&&Math.random()<.3*K){const q=pick([`« Je n’ai pas les moyens de mes ambitions. »`,`« Le président doit prendre ses responsabilités. »`,`« Avec cet effectif, on ne peut pas faire de miracles. »`,`« On m’avait promis autre chose en signant ici. »`]);news(`${c.n} critique la direction dans la presse : ${q}`);BRD().conf=cl(S.brd.conf-2,0,100);S.pop=cl(S.pop-.5,5,100);S.team.mor=cl(S.team.mor-2,0,100);fanPost&&fanPost('coachcrit',{n:c.n,q})}
  if(c.sat<12&&!(c.car==='fid'&&Math.random()<.7)){news(`Coup de tonnerre : ${c.n} démissionne. Son adjoint assure l’intérim.`);coachInterim();BRD().conf=cl(S.brd.conf-5,0,100);fanPost&&fanPost('coachquit',{n:c.n})}}
function coachInterim(){const old=S.staff.coach;S.staff.coach=coachT(mkStaff(Math.max(40,S.staff.adj.r-6)));S.staff.coach.sat=60;S.staff.coach.interim=1;S.cx=null;CO2();if(S.cands&&S.cands.coach)S.cands.coach.forEach(coachT);return old}
function coachFire(){const c=CO2(),ind=c.sal*16*Math.max(1,c.ct);if(!pay(ind,'Indemnités de licenciement'))return;const f=ME().t.f.slice(-5),bad=(f.match(/D/g)||[]).length>=3;news(`${c.n} est limogé (indemnité ${eur(ind)}). Son adjoint assure l’intérim.`);coachInterim();S.team.mor=cl(S.team.mor+(bad?6:-4),0,100);BRD().conf=cl(S.brd.conf+(bad?4:-6),0,100);fanPost&&fanPost('coachfire',{n:c.n,bad})}
function coachMeet(){const c=CO2(),X=S.cx;if(S.day-X.meet<28){toast('Vous l’avez déjà rencontré ce mois-ci.');return}X.meet=S.day;c.sat=cl(c.sat+(c.car==='car'?3:6),0,100);toast('Réunion constructive : l’entraîneur se sent soutenu.')}
{const _a=act;act=function(a,v,b){
  if(a==='hire'&&v&&v.startsWith('coach:')){const c=S.cands.coach[+v.split(':')[1]];if(c)coachT(c);const r=_a(a,v,b);if(S.staff.coach===c){c.sat=72;delete c.interim;S.cx=null;CO2();news(`${c.n} (${CSTY[c.sty].n.toLowerCase()}, ${CCAR[c.car].n.toLowerCase()}) pose ses exigences : ${CDEM[c.dem].toLowerCase()}.`)}return r}
  const F={pzexp:()=>pzExport(true),pzcode:()=>pzExport(false),pzcopy:()=>{try{navigator.clipboard.writeText(pzExp);toast('Code copié.')}catch(e){toast('Sélectionnez le code et copiez-le.')}},pzload:()=>pzImport(pzExp),
    defnew:()=>{const ri=setup.rc?rcList(+setup.c,+setup.d).findIndex(x=>x.n.replace('∕','/')===setup.rc)+1:0;setup.dc=defiMake(+setup.c,+setup.d,ri);defiShow=setup.dc;modal()},
    defjoin:()=>{const D=defiParse(setup.dc);if(!D){toast('Code de défi invalide (format DEFI-…).');return}setup.c=D.c;setup.d=D.d;setup.rc=D.ri?rcList(D.c,D.d)[D.ri-1].n.replace('∕','/'):'';const n=(setup.n||'FC Rivebelle').trim().slice(0,40);
      seeded(D.seed,()=>_a('create'));S.defi={code:D.code,seed:D.seed,pn:(setup.pn||'').trim().slice(0,24),y0:S.year,tot:0,res:[]};defiShow=null;news(`Défi entre amis ${D.code} : même pays, même division, même saison pour tous. Le code résultat apparaîtra au bilan de fin de saison.`);render()},
    defcopy:()=>{try{navigator.clipboard.writeText(v);toast('Code copié.')}catch(e){toast('Sélectionnez le code et copiez-le.')}},
    defadd:()=>{const n=defiStore(defiIn.split(/\s+/).filter(Boolean));toast(n?n+' résultat(s) ajouté(s) au classement.':'Aucun code résultat valide.');defiIn=''},
    defclr:()=>{try{localStorage.removeItem('pdc-defi-board')}catch(e){}if(S.defi)defiStore(S.defi.res||[])},
    bracc:brdAccept,brref:()=>{const B=BRD();if(B.offer){news(`Vous déclinez l’offre de ${B.offer.n}.`);B.offer=null}},brback:brdBuyBack,brbuy:()=>brdBuy(v),brsup:brdSupp,
    fappeal:()=>{const B=BRD();B.appeal=1;B.conf=35;S.modal=null;news('Assemblée générale extraordinaire : vous sauvez votre fauteuil de justesse. C’est votre dernière chance.')},
    cfire:coachFire,cmeet:coachMeet,crecr:()=>{if(pay(20000,'Recrutement staff')){S.cands.coach=[0,1,2].map(()=>coachT(mkStaff(R(45,90))))}},lvmode:()=>{S.lvOff=!S.lvOff}}[a];
  if(F){F();if(a!=='pzexp'&&a!=='pzcode'&&a!=='defjoin'&&a!=='pzload')render();return}
  if(a==='create'&&defiShow&&setup.dc===defiShow){return F2.defjoin()}
  return _a(a,v,b)};const F2={defjoin:()=>act('defjoin')}}
{const _w=weekClose;weekClose=function(){_w();const B=BRD();B.wk=(B.wk||0)+1;if(B.offer&&--B.offer.exp<=0){news(`${B.offer.n} retire son offre d’entrée au capital.`);B.offer=null}
  if(B.wk%4===0){brdMonth();coachMonth();brdOffer()}dncgMid()}}
{const _e=endSeason;endSeason=function(){_e();brdSeason();dncgSeason();const c=CO2();c.ct--;if(S.defi)defiResult()}}
{const _n=newSeason;newSeason=function(){const B=BRD();if(B.conf<brdLim()&&B.sh.me<=50&&!B.fireSeen){B.fireSeen=1;S.modal={type:'fired',end:1};return}B.fireSeen=0;
  _n();B.obj=null;brdObjSet();news(`Le conseil d’administration fixe l’objectif de la saison : ${B.obj.lab.toLowerCase()}${B.sh.inv?` (exigence de ${B.invN})`:''}.`);
  const D=S.dncg;if(D&&D.pen){ME().t.pts-=D.pen;news(`Pénalité de ${DNCGN()} : le club démarre la saison avec ${-D.pen} points.`);D.pen=0}
  const c=CO2();S.cx=null;CO2();if(c.ct<=0&&!c.interim){c.ct=RI(1,3);c.sal=Math.round(c.sal*1.1/50)*50;news(`${c.n} prolonge de ${c.ct} saison(s) et obtient une revalorisation.`)}}}
{const _g=newGame;newGame=function(...a){_g(...a);S.brd=null;S.cx=null;BRD();CO2();if(S.cands&&S.cands.coach)S.cands.coach.forEach(coachT)}}
{const _m=mkCands;mkCands=function(){_m();if(S.cands&&S.cands.coach)S.cands.coach.forEach(coachT)}}
// ---------- vues ----------
function donut(parts,sz=150){let a=-Math.PI/2,s='';const R0=sz/2-6,r0=R0-22,cx=sz/2;parts.filter(p=>p.v>0).forEach(p=>{const da=p.v/100*Math.PI*2,a2=a+da,l=da>Math.PI?1:0,P=(r,t)=>`${(cx+r*Math.cos(t)).toFixed(1)} ${(cx+r*Math.sin(t)).toFixed(1)}`;s+=`<path d="M${P(R0,a)} A${R0} ${R0} 0 ${l} 1 ${P(R0,a2)} L${P(r0,a2)} A${r0} ${r0} 0 ${l} 0 ${P(r0,a)}Z" fill="${p.c}"><title>${esc(p.n)} ${p.v} %</title></path>`;a=a2});return `<svg width="${sz}" height="${sz}" viewBox="0 0 ${sz} ${sz}" role="img" aria-label="Répartition du capital">${s}</svg>`}
V.conseil=function(){const B=BRD(),C=ME(),r=myRank(),z=S.lg[lk(C.c,C.d)].length,D=S.dncg||{hist:[]},cv=clubVal(),lim=brdLim();
  let h=`<div class="head"><h2>Conseil d’administration</h2><span class="tag ${B.conf<30?'r':B.conf>=60?'g':''}">confiance ${Math.round(B.conf)} / 100</span></div><div class="grid">`;
  h+=`<div class="card ${B.conf<30?'':'tint'}"><h3>Objectif de la saison</h3><div class="big" style="font-size:20px">${esc(B.obj.lab)}</div><div class="row"><span>Place visée</span><b>${ord(B.obj.pos)} ou mieux</b></div><div class="row"><span>Place actuelle</span><b class="${r<=B.obj.pos?'pos-v':'neg-v'}">${C.t.pj?ord(r)+' sur '+z:'saison pas commencée'}</b></div><div class="row"><span>Finances</span><b class="${S.money<0?'neg-v':'pos-v'}">${S.money<0?'dans le rouge':'trésorerie positive'}</b></div>
    ${meter('Confiance des actionnaires',B.conf,B.conf<30?'c':'')}<div class="mut">Si la confiance passe sous ${lim} et que vous n’êtes pas majoritaire, les actionnaires vous démettent de la présidence.${B.sh.inv?' La présence de l’investisseur rend le conseil plus exigeant.':''}</div></div>`;
  h+=`<div class="card"><h3>Actionnariat</h3><div style="display:flex;gap:16px;align-items:center;flex-wrap:wrap">${donut(Object.keys(B.sh).map(k=>({n:k==='inv'&&B.invN?B.invN:SHN[k],v:B.sh[k],c:SHC[k]})))}<div style="flex:1;min-width:180px">${Object.keys(B.sh).filter(k=>B.sh[k]>0).map(k=>`<div class="row"><span><i style="display:inline-block;width:10px;height:10px;border-radius:2px;background:${SHC[k]};margin-right:6px"></i>${esc(k==='inv'&&B.invN?B.invN:SHN[k])}</span><b>${B.sh[k]} %</b></div>`).join('')}</div></div>
    <div class="row"><span>Valeur estimée du club</span><b>${eur(cv)}</b></div>
    <div class="btns"><button class="sm" data-a="brbuy" data-v="pet" ${B.sh.pet<5?'disabled':''}>Racheter 5 % aux petits porteurs · ${eur(Math.round(cv*.06/1e4)*1e4)}</button><button class="sm" data-a="brbuy" data-v="fam" ${B.sh.fam<5?'disabled':''}>Racheter 5 % à la famille · ${eur(Math.round(cv*.06/1e4)*1e4)}</button><button class="sm" data-a="brsup" ${B.sh.me<10?'disabled':''}>Céder 5 % aux supporters · +${eur(Math.round(cv*.035/1e4)*1e4)}</button>${B.sh.inv?`<button class="sm" data-a="brback">Racheter les parts de ${esc(B.invN)} · ${eur(Math.round(cv*B.sh.inv/100*1.3/1e5)*1e5)}</button>`:''}</div>
    <div class="mut">Au-delà de 50 %, vous êtes intouchable. Les sommes sont prélevées sur la trésorerie du club.</div></div>`;
  h+=`<div class="card ${B.offer?'tint':''}"><h3>Investisseur étranger</h3>${B.offer?`<div><b>${esc(B.offer.n)}</b> propose <b>${eur(B.offer.amt)}</b> pour <b>${B.offer.p} %</b> du capital (augmentation de capital : l’argent va au club).</div><div class="mut">Plus d’argent tout de suite, mais moins de pouvoir : l’investisseur relève l’objectif et le conseil devient impatient (seuil de destitution ${20}). Offre valable ${B.offer.exp} semaine(s).</div><div class="btns"><button class="pri sm" data-a="bracc">Accepter</button><button class="sm" data-a="brref">Refuser</button></div>`:B.sh.inv?`<div>${esc(B.invN)} détient ${B.sh.inv} % depuis son apport de ${eur(B.invAmt||0)}.</div><div class="mut">Il attend une progression rapide au classement.</div>`:'<div class="mut">Aucune offre en cours. Des fonds étrangers se manifestent parfois entre septembre et mars.</div>'}</div>`;
  h+=`<div class="card"><h3>${FRA()?'DNCG':'Contrôle financier'}</h3><div class="mut">Examen des comptes chaque été. Trésorerie négative : interdiction de recruter. Déficit supérieur à 15 % des revenus : retrait de points. Supérieur à 35 % deux saisons de suite : rétrogradation administrative.</div>
    <div class="row"><span>Situation actuelle</span><b class="${S.money<0?'neg-v':'pos-v'}">${S.money<0?'en danger':'sereine'}</b></div>${D.pen?`<div class="row"><span>Pénalité à venir</span><b class="neg-v">−${D.pen} points</b></div>`:''}${D.hist.slice(0,4).map(x=>`<div class="mut"><b>${x.y}</b> · ${esc(x.txt)}</div>`).join('')}</div>`;
  h+=`</div>${B.log.length?`<h3 style="margin:18px 0 8px">Historique des objectifs</h3><div class="scroll"><table><thead><tr><th>Saison</th><th>Objectif</th><th class="n">Classement</th><th>Verdict</th></tr></thead><tbody>${B.log.map(x=>`<tr><td>${x.y}</td><td>${esc(x.lab)}</td><td class="n">${ord(x.pos)}</td><td><span class="tag ${x.ok?'g':'r'}">${x.ok?'atteint':'manqué'}</span></td></tr>`).join('')}</tbody></table></div>`:''}`;
  return h};
V.coach=function(){const c=CO2(),s=CSTY[c.sty],k=CCAR[c.car],X=S.cx,ind=c.sal*16*Math.max(1,c.ct),cands=(S.cands&&S.cands.coach||[]).map(coachT);
  const dst=c.dem==='rec'?(X.rec?'satisfaite':X.recW?'non tenue':'en attente'):c.dem==='nosell'?(X.sold?'non tenue':'respectée'):c.dem==='tc'?(X.tcd?'satisfaite':'en attente'):'—';
  let h=`<div class="head"><h2>Entraîneur principal</h2><span class="tag ${c.sat<30?'r':c.sat>=60?'g':''}">${c.sat<30?'au bord de la rupture':c.sat<55?'mitigé':'satisfait'}</span></div><div class="grid">
  <div class="card tint"><div class="row"><h3>${esc(c.n)}${c.interim?' <span class="tag">intérim</span>':''}</h3>${pips(Math.round(c.r/20))}</div><div class="row"><span>Note</span><b>${c.r}</b></div><div class="row"><span>Style de jeu</span><b>${s.n}</b></div><div class="mut">${s.d}</div><div class="row"><span>Caractère</span><b>${k.n}</b></div><div class="mut">${k.d}</div>
   <div class="row"><span>Exigence</span><b>${esc(CDEM[c.dem])}</b></div><div class="row"><span>État de l’exigence</span><b>${dst}</b></div><div class="row"><span>Salaire</span><b>${eur(c.sal)} / sem</b></div><div class="row"><span>Contrat</span><b>${Math.max(0,c.ct)} saison(s)</b></div>
   ${meter('Satisfaction',c.sat,c.sat<30?'c':'')}<div class="btns"><button class="sm" data-a="cmeet">Réunion en tête-à-tête</button><button class="sm" data-a="cfire" ${S.money<ind?'disabled':''}>Le limoger · indemnité ${eur(ind)}</button></div>
   <div class="mut">Un entraîneur mécontent joue moins bien, critique la direction dans la presse et peut démissionner. Un limogeage après une mauvaise série crée un choc psychologique.</div></div>
  <div class="card"><div class="row"><h3>Entraîneurs disponibles</h3><button class="sm" data-a="crecr">Chasseur de têtes · ${eur(20000)}</button></div>${cands.map((x,i)=>`<div class="row" style="align-items:flex-start"><span><b>${esc(x.n)}</b> · ${x.r}<br><span class="mut">${CSTY[x.sty].n} · ${CCAR[x.car].n} · exige : ${esc(CDEM[x.dem].toLowerCase())}</span><br><span class="mut">${eur(x.sal)} / sem</span></span><button class="sm" data-a="hire" data-v="coach:${i}" ${S.money<x.sal*4?'disabled':''}>Embaucher · ${eur(x.sal*4)}</button></div>`).join('')||'<div class="mut">Aucun candidat.</div>'}
  <div class="mut">L’embauche remplace l’entraîneur actuel (il rejoint la liste des candidats, sans indemnité s’il accepte de partir).</div></div></div>`;
  return h};
V.partage=function(){const D=S.defi,B=defiBoard().map(defiDecode).filter(Boolean);const grp={};B.forEach(o=>{(grp[o.k]=grp[o.k]||[]).push(o)});
  const keys=Object.keys(grp).sort((a,b)=>(b===(D&&D.code))-(a===(D&&D.code)));
  let h=`<div class="head"><h2>Défi entre amis et sauvegarde</h2></div><div class="grid">
  <div class="card tint"><h3>Défi entre amis</h3>${D?`<div>Vous jouez le défi <b>${esc(D.code)}</b>${D.pn?` sous le nom <b>${esc(D.pn)}</b>`:''}.</div><div class="pz-code">${esc(D.code)}</div><button class="sm" data-a="defcopy" data-v="${esc(D.code)}">Copier le code du défi</button><div class="mut">Envoyez ce code à vos amis : dans « Nouvelle partie », ils le collent dans la case Défi et démarrent avec le même club, le même effectif et le même monde que vous.</div>
    ${D.last?`<h3 style="margin-top:8px">Votre dernier code résultat</h3><div class="pz-code">${esc(D.last)}</div><button class="sm" data-a="defcopy" data-v="${esc(D.last)}">Copier mon résultat</button>`:'<div class="mut">Votre code résultat apparaîtra au bilan de fin de saison.</div>'}`
    :`<div class="mut">Pour lancer un défi : « Nouvelle partie » en bas de page (ou recommencer), choisissez pays, division et club puis cliquez sur « Créer un défi ». Partagez le code obtenu : tout le monde démarre exactement dans les mêmes conditions. À chaque fin de saison, un code résultat se partage pour établir le classement des présidents.</div><button class="sm" data-a="reset">Nouvelle partie en mode défi</button>`}</div>
  <div class="card"><h3>Classement des présidents</h3><label for="dfin">Collez les codes résultats de vos amis (un ou plusieurs)</label><textarea class="pz" id="dfin" data-in="dfin" placeholder="R1.…">${esc(defiIn)}</textarea><div class="btns"><button class="pri sm" data-a="defadd">Ajouter au classement</button><button class="sm" data-a="defclr">Vider</button></div>
   <div class="mut">Score d’une saison : points + classement + 30 par trophée ± 40 pour une montée ou une descente + popularité + trésorerie. Le score cumulé additionne toutes les saisons.</div></div></div>`;
  keys.forEach(k=>{const L=grp[k],best={};L.forEach(o=>{const id=o.p+'|'+o.n;if(!best[id]||best[id].s<o.s)best[id]=o});const R2=Object.values(best).sort((a,b)=>b.t-a.t||b.sc-a.sc);
    h+=`<h3 style="margin:18px 0 8px">Défi ${esc(k)}${D&&D.code===k?' · le vôtre':''}</h3><div class="scroll"><table><thead><tr><th class="n">#</th><th>Président</th><th>Club</th><th>Saison</th><th class="n">Classement</th><th class="n">Points</th><th class="n">Trophées</th><th class="n">Score saison</th><th class="n">Score cumulé</th><th></th></tr></thead><tbody>${R2.map((o,i)=>`<tr${D&&o.p===(D.pn||'Président')&&o.n===cname(S.me)?' class="me"':''}><td class="n">${i+1}</td><td><b>${esc(o.p)}</b></td><td>${esc(o.n)}</td><td>${esc(o.y)} (S${o.s})</td><td class="n">${ord(o.pos)} / ${o.z}${o.mv==='up'?' ↑':o.mv==='down'?' ↓':''}</td><td class="n">${o.pts}</td><td class="n">${o.tr}</td><td class="n">${o.sc}</td><td class="n"><b>${o.t}</b></td><td>${o.ok?'':'<span class="tag r" title="Le code a été modifié">douteux</span>'}</td></tr>`).join('')}</tbody></table></div>`});
  h+=`<div class="grid" style="margin-top:18px"><div class="card"><h3>Exporter la sauvegarde</h3><div class="mut">Téléchargez un fichier de sauvegarde (.txt) pour continuer la partie sur un autre ordinateur ou la confier à un ami. Si le téléchargement est bloqué, générez un code texte à copier.</div><div class="btns"><button class="pri sm" data-a="pzexp">Télécharger la sauvegarde</button><button class="sm" data-a="pzcode">Afficher le code de sauvegarde</button></div>${pzMsg?`<div class="mut">${esc(pzMsg)}</div>`:''}
    ${pzExp?`<textarea class="pz" id="pzin" data-in="pzin" aria-label="Code de sauvegarde">${esc(pzExp)}</textarea><div class="btns"><button class="sm" data-a="pzcopy">Copier le code</button><span class="mut">${num(pzExp.length)} caractères</span></div>`:''}</div>
   <div class="card"><h3>Importer une sauvegarde</h3><label for="pzf">Fichier de sauvegarde</label><input type="file" id="pzf" accept=".pdc,.txt,.json" data-in="pdcimp"><label for="pzin2">ou collez un code de sauvegarde</label><textarea class="pz" id="pzin2" data-in="pzin" placeholder="PDC1:…"></textarea><button class="sm" data-a="pzload">Charger ce code</button><div class="mut">Attention : la partie en cours est remplacée. Exportez-la d’abord si vous voulez la garder.</div></div>
   <div class="card"><h3>Options</h3><label class="row"><span>Matchs en direct (terrain animé et choix à la mi-temps)</span><input type="checkbox" data-a="lvmode" ${S.lvOff?'':'checked'}></label><div class="mut">Désactivez pour passer directement au rapport de match.</div></div></div>`;
  return h};
{const _m=modal;modal=function(){const M=S.modal;
  if(M&&M.type==='fired'){const B=BRD(),ov=$('ov');ov.innerHTML=`<div class="dlg"><div class="hd"><h2>Les actionnaires vous démettent</h2><div class="mut">Confiance du conseil : ${Math.round(B.conf)} / 100 · vous détenez ${B.sh.me} % du club</div></div><div class="bd"><div class="react">Résultats décevants, finances fragiles : le conseil d’administration vote votre départ de la présidence${B.sh.inv?`, poussé par ${esc(B.invN)}`:''}.</div>
    ${B.appeal?'<div class="mut">Vous avez déjà utilisé votre recours devant l’assemblée générale.</div>':'<button class="pri" data-a="fappeal">Convoquer une assemblée générale extraordinaire (dernière chance)</button>'}<button data-a="reset">Recommencer avec un nouveau club</button>${M.end&&B.appeal?'':''}</div></div>`;ov.classList.add('on');return}
  _m();
  if(M&&M.type==='setup'){const bd=$('ov').querySelector('.bd'),bt=bd&&bd.querySelector('[data-a=create]');if(bt){bt.insertAdjacentHTML('beforebegin',`<details style="margin-top:6px" ${setup.dc?'open':''}><summary><b>Défi entre amis</b> · même club, même monde pour tous</summary><div style="display:grid;gap:6px;margin-top:6px">
      <label for="su-pn">Votre nom de président (classement)</label><input type="text" id="su-pn" data-in="su-pn" value="${esc(setup.pn)}" maxlength="24">
      <label for="su-dc">Code du défi</label><input type="text" id="su-dc" data-in="su-dc" value="${esc(setup.dc)}" placeholder="DEFI-4-1-0-ABC12" style="text-transform:uppercase">
      ${defiShow&&setup.dc===defiShow?`<div class="mut">Code créé avec les réglages ci-dessus : partagez-le à vos amis, puis lancez la partie.</div>`:''}
      <div class="btns"><button class="sm" data-a="defnew">Créer un défi avec ces réglages</button><button class="sm pri" data-a="defjoin">Jouer ce défi</button></div></div></details>
      <details><summary><b>Reprendre une sauvegarde</b> (fichier)</summary><input type="file" accept=".pdc,.txt,.json" data-in="pdcimp" aria-label="Fichier de sauvegarde" style="margin-top:6px"></details>`)}}
  if(M&&M.type==='season'&&S.defi&&S.defi.last){const bt=$('ov').querySelector('[data-a=newseason]');if(bt)bt.insertAdjacentHTML('beforebegin',`<div class="card tint" style="padding:10px 12px"><b>Défi entre amis · code résultat</b><div class="pz-code">${esc(S.defi.last)}</div><button class="sm" data-a="defcopy" data-v="${esc(S.defi.last)}">Copier</button></div>`)}
}}
document.addEventListener('change',e=>{const k=e.target.dataset&&e.target.dataset.in;if(k==='su-pn'||k==='su-dc'||k==='dfin'||k==='pzin')e.stopImmediatePropagation()},true);

// ---------- match en direct : terrain 2D, commentaires minute par minute, choix à la mi-temps ----------
const LVF=[[.05,.5,'G'],[.2,.14,'D'],[.2,.38,'D'],[.2,.62,'D'],[.2,.86,'D'],[.38,.14,'M'],[.38,.38,'M'],[.38,.62,'M'],[.38,.86,'M'],[.46,.4,'A'],[.46,.6,'A']];
const LVTAC={off:{n:'Tout pour l’attaque',f:1.3,a:1.25},eq:{n:'Équilibre',f:1,a:1},def:{n:'Bloc bas',f:.75,a:.7}};
const LVT={h:null};const lvRgb=h=>{h=String(h).replace('#','');if(h.length===3)h=h.split('').map(x=>x+x).join('');const n=parseInt(h,16);return [n>>16&255,n>>8&255,n&255]},lvDist=(a,b)=>{const x=lvRgb(a),y=lvRgb(b);return Math.hypot(x[0]-y[0],x[1]-y[1],x[2]-y[2])};let lvSO='',lvSI='';
const lvOn=f=>f&&f.comp!=='FR'&&!S.lvOff;
function lvStart(f){const P=power(),o=S.clubs[f.opp],occ=S.lastOcc&&S.lastOcc.length?S.lastOcc.reduce((a,b)=>a+b,0)/S.lastOcc.length:.8;
  const hb=f.neutral?0:f.home?1.5+1.2*occ+amb():0,hT=f.neutral||f.home?0:2,{sel}=xi();
  const lf=1.25*Math.exp((P.att+hb-o.s)/14),la=1.1*Math.exp((o.s+hT-P.def)/14),pu=cl(.5+(P.ov-o.s)*.012,.3,.7);
  const bench=fit().filter(p=>!sel.includes(p)).sort((a,b)=>b.ovr-a.ovr).slice(0,7).map(p=>p.id);
  const tifo=typeof tifoDecide==='function'?tifoDecide(f):false;
  S.modal={type:'live',lf,la,pu,min:0,gf:0,ga:0,ph:'play',sp:1,pz:0,tac:'eq',talk:null,mf:1,ma:1,xi:sel.map(p=>p.id),bench,out:[],subs:0,
    st:RI(1,5),goals:[],sc:[],com:[],ball:[.5,.5],pos:[0,0],H:cname(f.h),A:cname(f.a),home:f.h===S.me,opp:f.opp,label:compLabel(f),tifo,oppN:[...Array(11)].map(()=>oppScorer(f.opp))};
  lvSay(0,`Coup d’envoi ! ${cname(f.h)} reçoit ${cname(f.a)}${f.neutral?' sur terrain neutre':''}.`);if(tifo)lvSay(0,'Tifo géant en tribune : le stade est en feu avant le coup d’envoi !','g')}
const lvM=()=>S.modal&&S.modal.type==='live'?S.modal:null;
function lvSay(m,t,k){const M=lvM();M.com.unshift({m,t,k:k||''});M.com=M.com.slice(0,40)}
const lvP=id=>S.squad.find(p=>p.id===id);
function lvPick(){const M=lvM(),L=M.xi.map(lvP).filter(Boolean),w={A:5,M:2.2,D:.7,G:0},t=L.reduce((a,p)=>a+w[p.pos],0)||1;let r=Math.random()*t;for(const p of L){r-=w[p.pos];if(r<=0)return p}return L[0]}
function lvTick(){const M=lvM();if(!M||M.ph!=='play')return;M.min++;const m=M.min,T=LVTAC[M.tac],us=Math.random()<M.pu;M.pos[us?0:1]++;
  const our=cname(S.me),opp=cname(M.opp),oN=()=>pick(M.oppN),gk=(M.xi.map(lvP).find(p=>p&&p.pos==='G')||{n:'le gardien'}).n;let goal=0;
  if(Math.random()<M.lf*M.mf*T.f/90){M.gf++;const p=lvPick();M.sc.push(p.id);M.goals.push({us:1,m,n:p.n});lvSay(m,pick([`BUT ! ${p.n} trompe le gardien et fait exploser le stade !`,`BUUUT ! ${p.n} conclut une action magnifique !`,`BUT ! Frappe imparable de ${p.n} !`,`BUT ! ${p.n} surgit au second poteau !`]),'g');M.ball=[.99,.5];goal=1}
  else if(Math.random()<M.la*M.ma*T.a/90){M.ga++;const n=oN();M.goals.push({us:0,m,n});lvSay(m,pick([`But de ${opp} : ${n} ne laisse aucune chance à ${gk}.`,`${opp} marque par ${n}. Coup dur.`,`${n} égalise… non, il marque pour ${opp} !`.replace('égalise… non, il marque','marque')]),'b');M.ball=[.01,.5];goal=2}
  else{M.ball=us?[R(.5,.93),R(.12,.88)]:[R(.07,.5),R(.12,.88)];
    if(Math.random()<.13){const p=lvPick();if(us)lvSay(m,pick([`${p.n} frappe… au-dessus !`,`${p.n} s’infiltre mais le gardien sort bien.`,`Corner pour ${our}.`,`Tête de ${p.n}, juste à côté !`,`${p.n} trouve le poteau !`,`Belle combinaison de ${our}, la défense repousse.`]));
      else lvSay(m,pick([`${opp} pousse : ${oN()} frappe sur ${gk} !`,`Arrêt décisif de ${gk} !`,`${oN()} trouve le poteau, quelle frayeur !`,`Contre rapide de ${opp}, la défense se replie à temps.`,`Coup franc dangereux pour ${opp}.`]))}
    else if(Math.random()<.025){const p=lvPick();lvSay(m,`Carton jaune pour ${p.n}.`)}}
  if(m===45&&M.half!==2){M.ph='ht';M.half=1;lvSay(45,`Mi-temps : ${M.home?our:opp} ${M.home?M.gf:M.ga} – ${M.home?M.ga:M.gf} ${M.home?opp:our}.`,'h')}
  if(m>=90+M.st){M.ph='ft';lvSay(m,`Coup de sifflet final : ${M.H} ${M.home?M.gf:M.ga} – ${M.home?M.ga:M.gf} ${M.A}.`,'h')}
  return goal}
function lvSkip(){const M=lvM();if(!M)return;if(M.ph==='ht'){M.ph='play';M.half=2}while(M.ph==='play'){lvTick();if(M.ph==='ht'){M.ph='play';M.half=2}}}
function lvLayout(){const M=lvM(),[bx,by]=M.ball,sh=(bx-.5)*.32,s=[];LVF.forEach(([x,y],i)=>{s.push([cl(x+sh+R(-.02,.02),.02,.98),cl(y+(by-.5)*.15+R(-.03,.03),.04,.96)])});LVF.forEach(([x,y])=>{s.push([cl(1-x+sh+R(-.02,.02),.02,.98),cl(y+(by-.5)*.15+R(-.03,.03),.04,.96)])});return s}
function lvPaint(goal){const M=lvM(),sv=$('lvsv');if(!M||!sv)return;const W=525,H=340,L=lvLayout();
  L.forEach(([x,y],i)=>{const g=$('lvp'+i);if(g)g.style.transform=`translate(${(x*W).toFixed(1)}px,${(y*H).toFixed(1)}px)`});
  const b=$('lvball');if(b)b.style.transform=`translate(${(M.ball[0]*W).toFixed(1)}px,${(M.ball[1]*H).toFixed(1)}px)`;
  const sc=$('lvsc');if(sc)sc.textContent=`${M.home?M.gf:M.ga} – ${M.home?M.ga:M.gf}`;const mn=$('lvmin');if(mn)mn.textContent=M.min>90?`90+${M.min-90}′`:M.min+'′';
  const cm=$('lvcom');if(cm)cm.innerHTML=lvComH();
  if(goal){const w=$('lvwrap');if(w){const d=document.createElement('div');d.className='lv-flash';d.textContent=goal===1?'BUT !':'But adverse';d.style.color=goal===1?'#fff':'#fecaca';w.appendChild(d);setTimeout(()=>d.remove(),1500)}}}
const lvComH=()=>lvM().com.map(c=>`<div class="${c.k==='g'?'g':''}"><b>${c.m}′</b> ${esc(c.t)}</div>`).join('');
function lvLoop(){const M=lvM();if(!M||M.ph!=='play'||M.pz){clearInterval(LVT.h);LVT.h=null;return}const g=lvTick();if(M.ph!=='play'){clearInterval(LVT.h);LVT.h=null;render();return}lvPaint(g)}
function lvRun(){clearInterval(LVT.h);LVT.h=null;const M=lvM();if(!M||M.ph!=='play'||M.pz)return;LVT.h=setInterval(lvLoop,M.sp>1?70:matchMedia('(prefers-reduced-motion: reduce)').matches?160:220)}
function lvHtml(){const M=lvM(),[c1,c2]=myCol(),oc=(S.clubs[M.opp].col||['#334155','#ffffff']),ocol=[oc[0],oc[1],'#f4f4f5','#111827'].find(x=>lvDist(x,c1)>150&&lvDist(x,'#2f7d3b')>90)||'#111827',L=lvLayout(),W=525,H=340;
  const pl=L.map(([x,y],i)=>{const me=i<11,col=me?c1:ocol,st=me?c2:'#ffffff';return `<g class="pl" id="lvp${i}" style="transform:translate(${(x*W).toFixed(1)}px,${(y*H).toFixed(1)}px)"><circle r="7.5" fill="${col}" stroke="${st}" stroke-width="2"/></g>`}).join('');
  const pitch=`<svg class="lv-pitch" id="lvsv" viewBox="0 0 ${W} ${H}" role="img" aria-label="Terrain : ${esc(cname(S.me))} attaque vers la droite"><rect width="${W}" height="${H}" fill="#2f7d3b"/>${[...Array(10)].map((_,i)=>i%2?'':`<rect x="${i*W/10}" width="${W/10}" height="${H}" fill="#2a7235"/>`).join('')}
    <g fill="none" stroke="rgba(255,255,255,.8)" stroke-width="2"><rect x="6" y="6" width="${W-12}" height="${H-12}"/><line x1="${W/2}" y1="6" x2="${W/2}" y2="${H-6}"/><circle cx="${W/2}" cy="${H/2}" r="45"/><rect x="6" y="${H/2-80}" width="80" height="160"/><rect x="${W-86}" y="${H/2-80}" width="80" height="160"/><rect x="6" y="${H/2-35}" width="28" height="70"/><rect x="${W-34}" y="${H/2-35}" width="28" height="70"/><rect x="0" y="${H/2-18}" width="6" height="36" fill="rgba(255,255,255,.35)"/><rect x="${W-6}" y="${H/2-18}" width="6" height="36" fill="rgba(255,255,255,.35)"/></g>
    ${pl}<g class="ball" id="lvball" style="transform:translate(${(M.ball[0]*W).toFixed(1)}px,${(M.ball[1]*H).toFixed(1)}px)"><circle r="5" fill="#fff" stroke="#111" stroke-width="1.2"/></g></svg>`;
  const pu=M.pos[0]+M.pos[1]?Math.round(M.pos[0]/(M.pos[0]+M.pos[1])*100):50;
  let mg='';if(M.ph!=='ft'&&(M.ph==='ht'||M.pz)){const xi=lvXI(),bn=M.bench.map(lvP).filter(p=>p&&!M.xi.includes(p.id));
    mg=`<div class="card tint" style="padding:12px 14px;gap:8px"><b>${M.ph==='ht'?'Mi-temps : vos consignes':'Match en pause'}</b>
     <div><span class="mut">Tactique</span><div class="btns">${Object.entries(LVTAC).map(([k,t])=>`<button class="sm ${M.tac===k?'pri':''}" data-a="lvtac" data-v="${k}" aria-pressed="${M.tac===k}">${t.n}</button>`).join('')}</div></div>
     ${M.ph==='ht'&&!M.talk?`<div><span class="mut">Causerie dans le vestiaire</span><div class="btns"><button class="sm" data-a="lvtalk" data-v="enc">Encourager</button><button class="sm" data-a="lvtalk" data-v="sec">Secouer le groupe</button><button class="sm" data-a="lvtalk" data-v="cal">Rester calme</button></div></div>`:M.talk?`<div class="mut">Causerie : ${esc(M.talkT||'')}</div>`:''}
     <div><span class="mut">Changements (${3-M.subs} restant${3-M.subs>1?'s':''})</span>${M.subs<3&&bn.length?`<div class="btns" style="align-items:center"><select data-in="lvso" aria-label="Joueur qui sort">${xi.map(p=>`<option value="${p.id}" ${String(p.id)===lvSO?'selected':''}>Sort : ${esc(p.n)} (${p.pos} ${p.ovr})</option>`).join('')}</select><select data-in="lvsi" aria-label="Joueur qui entre">${bn.map(p=>`<option value="${p.id}" ${String(p.id)===lvSI?'selected':''}>Entre : ${esc(p.n)} (${p.pos} ${p.ovr})</option>`).join('')}</select><button class="sm" data-a="lvsub">Faire le changement</button></div>`:'<div class="mut">Plus de changement possible.</div>'}</div>
     <button class="pri" data-a="lvgo">${M.ph==='ht'?'Lancer la seconde période':'Reprendre le match'}</button></div>`}
  return `<div class="dlg" style="max-width:720px"><div class="hd"><div class="mut">${esc(M.label)} · en direct</div><h2>Match en direct</h2></div><div class="bd lv-wrap">
   <div class="lv-sb"><div><b>${esc(M.H)}</b></div><div style="text-align:center"><div class="s" id="lvsc" aria-live="polite">${M.home?M.gf:M.ga} – ${M.home?M.ga:M.gf}</div><div class="mut" id="lvmin">${M.min>90?'90+'+(M.min-90):M.min}′</div></div><div class="r"><b>${esc(M.A)}</b></div></div>
   ${M.tifo&&M.min<3?`<div class="react">Tifo géant en tribune avant le coup d’envoi !</div>`:''}
   <div id="lvwrap" style="position:relative">${pitch}</div>
   <div class="row mut"><span>${esc(cname(S.me))} en ${M.tac==='eq'?'équilibre':LVTAC[M.tac].n.toLowerCase()} · possession ${pu} %</span><span>${M.subs} changement(s)</span></div>
   ${mg}
   <div class="lv-com" id="lvcom" aria-label="Commentaires">${lvComH()}</div>
   <div class="btns">${M.ph==='ft'?`<button class="pri" data-a="lvend">Voir le rapport de match</button>`:`${M.ph==='play'?`<button class="sm" data-a="lvpause">${M.pz?'Reprendre':'Pause et consignes'}</button><button class="sm" data-a="lvspd">${M.sp>1?'Vitesse normale':'Accélérer ×3'}</button>`:''}<button class="sm" data-a="lvskip">Passer au résultat</button>`}</div></div></div>`}
function lvXI(){return lvM().xi.map(lvP).filter(Boolean).sort((a,b)=>(a.pos==='G')-(b.pos==='G')||a.ovr-b.ovr)}
function lvSub(){const M=lvM();if(!M||M.subs>=3)return;const o=+lvSO||(lvXI()[0]||{}).id,i=+lvSI||M.bench.find(id=>!M.xi.includes(id)),po=lvP(o),pi=lvP(i);if(!po||!pi||!M.xi.includes(o)||M.xi.includes(i))return;
  M.xi[M.xi.indexOf(o)]=i;M.out.push(o);M.subs++;const d=pi.ovr-po.ovr+3,at=pi.pos==='A'||pi.pos==='M',df=pi.pos==='D'||pi.pos==='G';M.mf*=Math.exp(d*(at?1:.4)/14/5);M.ma*=Math.exp(-d*(df?1:.4)/14/5);
  lvSay(M.min,`Changement : ${pi.n} remplace ${po.n}.`);lvSO='';lvSI=''}
function lvTalk(k){const M=lvM();if(!M||M.talk)return;M.talk=k;const dn=M.gf-M.ga;
  if(k==='enc'){M.mf*=1.05;S.team.mor=cl(S.team.mor+2,0,100);M.talkT='vos joueurs repartent gonflés à bloc.'}
  else if(k==='sec'){if(dn<=0&&Math.random()<.6){M.mf*=1.15;M.talkT='le coup de gueule fait effet, l’équipe revient avec la rage.'}else{M.mf*=.95;S.team.mor=cl(S.team.mor-3,0,100);M.talkT='le vestiaire accuse le coup.'}}
  else{M.ma*=.93;M.talkT='l’équipe reste concentrée et disciplinée.'}}
{const _a=act;act=function(a,v,b){const M=lvM();const F={lvtac:()=>{if(M&&LVTAC[v]){M.tac=v;lvSay(M.min,`Consigne tactique : ${LVTAC[v].n.toLowerCase()}.`)}},lvtalk:()=>lvTalk(v),lvsub:lvSub,
    lvgo:()=>{if(!M)return;if(M.ph==='ht'){M.ph='play';M.half=2;lvSay(45,'Reprise de la seconde période.')}M.pz=0},lvpause:()=>{if(M)M.pz=M.pz?0:1},lvspd:()=>{if(M)M.sp=M.sp>1?1:3},lvskip:lvSkip,
    lvend:()=>{if(!M)return;const xi=M.xi.map(lvP).filter(Boolean),sc=M.sc.map(lvP).filter(Boolean),motm=(sc.length?pick(sc):pick(xi)||{n:''}).n;S.lvRes={gf:M.gf,ga:M.ga,sc:M.sc,goals:M.goals.slice().sort((a,b)=>a.m-b.m),motm,xi:M.xi.slice(),out:M.out.slice()};S.modal=null;clearInterval(LVT.h);LVT.h=null;advance()}}[a];
  if(F){F();render();return}return _a(a,v,b)}}
document.addEventListener('change',e=>{const k=e.target.dataset&&e.target.dataset.in;if(k==='lvso'){lvSO=e.target.value;e.stopImmediatePropagation()}else if(k==='lvsi'){lvSI=e.target.value;e.stopImmediatePropagation()}},true);
{const _ad=advance;advance=function(){if(!S.modal&&!S.over&&!S.lvRes){const ds=S.ds[S.day]||{},f=ds.m?null:fixOf(S.day);if(f&&lvOn(f)){lvStart(f);return 'stop'}}return _ad()}}
{const _m=modal;modal=function(){const M=S.modal;if(M&&M.type==='live'){const ov=$('ov');ov.innerHTML=lvHtml();ov.classList.add('on');lvRun();return}if(LVT.h){clearInterval(LVT.h);LVT.h=null}_m()}}

// ---------- supporters et réseaux sociaux, histoire et musée, section féminine, réseau multi-clubs ----------
function FANS(){if(!S.fans)S.fans={feed:[],meet:-99,tifoF:0,tf:null,prot:0};return S.fans}
const shortN=()=>{const n=cname(S.me).replace(/^(FC|AS|SC|RC|OGC|AJ|US|Stade|Olympique|Racing|Real|Club|SV|VfB|VfL|1\. FC|Borussia|Sporting)\s+/i,'').split(/[\s-]/)[0];return n.normalize('NFD').replace(/[^\w]/g,'')||'Club'};
const FHAND=()=>{const s=shortN();return [['@Virage_'+s,'#b91c1c'],['@'+s+'Ultras','#7c2d12'],['@AllezLes'+s,'#1d4ed8'],['@LeVieuxSupporter','#4b5563'],['@'+s+'Stats','#0f766e'],['@MamanDuKop','#9d174d'],['@Abonne_Tribune','#6d28d9'],['@Gazette'+s,'#334155']]};
function fanPost(k,o){const F=FANS(),H=FHAND(),sn=shortN(),T={
  win:[`Quelle victoire ! ${o.sc} et ${o.p||'tout le groupe'} en patron. #Allez${sn}`,`On y croit !!! ${o.sc} face à ${o.o} 🔥`,`Les trois points sont pour nous. Prochain match : on remplit le stade.`],
  draw:[`Match nul ${o.sc} contre ${o.o}. Peut mieux faire.`,`Un point, c’est mieux que rien… #${sn}`,`On manque de tueur devant. ${o.sc}.`],
  loss:[`Défaite ${o.sc} contre ${o.o}. On veut des explications.`,`Honteux. ${o.sc}. Réveillez-vous !`,`Ça devient inquiétant… #${sn}Out`,`Je paie mon abonnement pour ça ?`],
  bigwin:[`FESSÉE ! ${o.sc} 🎉 Soirée historique pour le club !`,`${o.sc} !!! Je n’en reviens pas. #${sn}`],
  tifo:[`Le tifo de ce soir 😍 Merci les groupes !`,`Frissons dans le virage. Ce tifo restera dans l’histoire.`],
  prot:[`Banderole déployée : « Président, réveille-toi ! »`,`Les supporters font grève des encouragements pendant 10 minutes.`,`« Direction démission ! » scandé dans tout le stade.`],
  inv:[`Un fonds étranger au capital ? On veut savoir qui dirige le club. #${sn}NotForSale`,`${o.n}, bienvenue… si l’argent sert à recruter.`],
  supsh:[`Les supporters actionnaires du club : un grand jour !`,`Le club appartient aussi à ceux qui le font vivre. Fiers !`],
  dncg:[`Sanction financière… Qui va payer les erreurs de gestion ? #${sn}`,`On joue avec le feu. La direction doit rendre des comptes.`],
  coachcrit:[`L’entraîneur règle ses comptes dans la presse. Ambiance…`,`${o.n} a raison, il faut des moyens !`],
  coachquit:[`${o.n} démissionne. Le chaos continue.`,`Départ de ${o.n}… On repart de zéro ?`],
  coachfire:[o.bad?`Enfin ! ${o.n} viré, il était temps.`:`Virer ${o.n} maintenant ? Incompréhensible.`],
  sign:[`Bienvenue à ${o.n} ! 🔥 Enfin un vrai renfort.`,`${o.n} chez nous ? Je valide à 100 %.`,`Recrue intéressante : ${o.n}. Wait and see.`],
  sell:[`Vendre ${o.n} ?! On brade nos meilleurs joueurs.`,`Merci pour tout ${o.n}. Bonne continuation.`,`${o.n} parti… et on recrute qui ?`],
  fem:[`Les féminines gagnent encore ! Fiers de nos joueuses 💪`,`Grosse perf des féminines ce week-end.`],
  musee:[`Le musée du club est magnifique, allez-y en famille !`,`Visite du musée : frissons devant la vitrine des trophées.`],
  legend:[`${o.n}, une légende du club. Merci pour tout ❤️`,`On n’oubliera jamais ${o.n}.`],
  meet:[`Rencontre constructive avec la direction. Enfin du dialogue.`,`Le président est venu nous voir. Respect.`]}[k];if(!T)return;
  const pol={win:1,bigwin:1,tifo:1,supsh:1,sign:1,fem:1,musee:1,legend:1,meet:1,draw:0,coachfire:o.bad?1:-1,loss:-1,prot:-1,inv:-1,dncg:-1,coachcrit:-1,coachquit:-1,sell:-1}[k];
  const h=pick(H),base=Math.round((S.pop*8+200)*R(.4,1.8)*(k==='bigwin'||k==='tifo'||k==='prot'?2.5:1));F.feed.unshift({d:S.cal[S.day]?S.cal[S.day].date:'',h:h[0],c:h[1],t:pick(T),l:base,rt:Math.round(base*R(.08,.3)),p:pol});F.feed=F.feed.slice(0,60)}
function tifoDecide(f){const F=FANS();if(f.comp==='FR')return false;if(F.tf&&F.tf.day===S.day)return F.tf.on;const u=S.ven.ultra.mood,big=S.ven.rival===f.opp||isEU(f)||f.comp==='CUP'&&f.r>=3||S.clubs[f.opp].s>=power().ov+3;
  const on=!!(f.home&&!f.neutral&&(F.tifoF||(big&&u>=45&&Math.random()<.65)));F.tf={day:S.day,on};if(on){if(F.tifoF)F.tifoF=0;S.team.motiv=cl(S.team.motiv+.6,-3,4)}return on}
{const _p=playOurs;playOurs=function(f){const F=FANS(),tifo=tifoDecide(f);_p(f);const M=S.modal;if(!M||M.type!=='report')return;const m=S.ds[S.day].m,sc=`${m.gf}–${m.ga}`,o=cname(f.opp),fm=ME().t.f.slice(-5);
  if(tifo&&!M.friendly){M.tifo=1;S.pop=cl(S.pop+.4,5,100);S.ven.ultra.mood=cl(S.ven.ultra.mood+2,0,100);fanPost('tifo',{});news(`Tifo géant ${S.ven.rival===f.opp?'pour le derby':'pour ce grand rendez-vous'} : les images font le tour des réseaux sociaux.`)}
  if(f.home&&!M.friendly&&(S.ven.ultra.mood<28||(fm.match(/D/g)||[]).length>=4)&&m.res!=='V'&&Math.random()<.6){M.prot=pick(['Banderole « Président, réveille-toi ! » en tribune.','Grève des encouragements pendant dix minutes.','« Direction démission ! » scandé par tout le virage.']);F.prot++;S.pop=cl(S.pop-1,5,100);BRD().conf=cl(S.brd.conf-3,0,100);fanPost('prot',{});news('Les supporters manifestent leur colère : '+M.prot.toLowerCase())}
  if(!M.friendly){const sc0=(S.lastGoals||[]).find(g=>g.us);fanPost(m.gf-m.ga>=3?'bigwin':m.res==='V'?'win':m.res==='N'?'draw':'loss',{sc,o,p:sc0&&sc0.n});if(Math.random()<.5)fanPost(m.res==='V'?'win':m.res==='N'?'draw':'loss',{sc,o})}
  hxMatch(f,m,M);if(MUS().lv&&f.home&&!isEU(f))musMatch()}}
// suivi des arrivées et départs pour les réactions
function fanTrack(){const F=FANS(),ids=S.squad.map(p=>p.id);if(F.ids){S.squad.filter(p=>!F.ids.includes(p.id)&&!p.youth&&p.ovr>=teamAvg()-2&&Math.random()<.8).slice(0,2).forEach(p=>fanPost('sign',{n:p.n}));
  (F.top||[]).filter(x=>!ids.includes(x.id)).slice(0,1).forEach(x=>{if(!(NET().loans||[]).some(l=>l.p.id===x.id))fanPost('sell',{n:x.n})})}F.ids=ids;F.top=[...S.squad].sort((a,b)=>b.ovr-a.ovr).slice(0,5).map(p=>({id:p.id,n:p.n}))}
function fanMeet(){const F=FANS();if(S.day-F.meet<28){toast('Une rencontre par mois au maximum.');return}if(!pay(20000,'Relations supporters'))return;F.meet=S.day;S.ven.ultra.mood=cl(S.ven.ultra.mood+10,0,100);S.pop=cl(S.pop+1,5,100);fanPost('meet',{});news('Rencontre avec les groupes de supporters : le dialogue est renoué.')}
function fanTifo(){const F=FANS();if(F.tifoF){toast('Un tifo est déjà financé.');return}if(!pay(15000,'Relations supporters'))return;F.tifoF=1;S.ven.ultra.mood=cl(S.ven.ultra.mood+3,0,100);toast('Tifo financé : il sera déployé au prochain match à domicile.')}
function fanCheap(){const F=FANS();if(S.day-(F.cheap||-99)<28){toast('Une opération par mois au maximum.');return}if(!pay(30000,'Relations supporters'))return;F.cheap=S.day;S.ven.ultra.mood=cl(S.ven.ultra.mood+6,0,100);S.pop=cl(S.pop+1.5,5,100);news('Opération places à 5 € pour les moins de 18 ans : succès populaire.')}
function tifoSvg(){const [a,b]=myCol(),n=shortN().toUpperCase().slice(0,10);return `<svg class="tifo" viewBox="0 0 300 70" width="100%" role="img" aria-label="Tifo aux couleurs du club"><rect width="300" height="70" fill="${a}"/>${[...Array(12)].map((_,i)=>`<rect x="${i*25}" y="0" width="12.5" height="70" fill="${b}" opacity=".85"/>`).join('')}<rect x="40" y="16" width="220" height="38" rx="6" fill="${a}" stroke="${b}" stroke-width="3"/><text x="150" y="42" text-anchor="middle" textLength="196" lengthAdjust="spacingAndGlyphs" font-size="18" font-weight="900" fill="${b}" font-family="system-ui,sans-serif">${esc(n)} ★ ${esc(n)}</text></svg>`}
V.supporters=function(){const F=FANS(),u=S.ven.ultra.mood,L=F.feed.slice(0,25),pos=L.filter(x=>x.p>0).length,neg=L.filter(x=>x.p<0).length,sent=L.length?Math.round((pos-neg)/L.length*100):0;
  const tags={};F.feed.slice(0,30).forEach(x=>(x.t.match(/#\w+/g)||[]).forEach(t=>tags[t]=(tags[t]||0)+1));const top=Object.entries(tags).sort((a,b)=>b[1]-a[1]).slice(0,4);
  return `<div class="head"><h2>Supporters et réseaux sociaux</h2><span class="tag ${u<30?'r':u>=60?'g':''}">humeur des tribunes ${Math.round(u)} / 100</span></div><div class="grid">
  <div class="card tint">${meter('Humeur des groupes de supporters',u,u<30?'c':'')}${meter('Popularité du club',S.pop)}<div class="row"><span>Sentiment sur les réseaux</span><b class="${sent<0?'neg-v':'pos-v'}">${sent>0?'+':''}${sent}</b></div>${top.length?`<div class="row"><span>Tendances</span><b>${top.map(t=>esc(t[0])).join(' ')}</b></div>`:''}
   <div class="mut">Des tribunes heureuses déploient des tifos lors des grands soirs (derby, Europe, gros adversaire) et poussent l’équipe. En colère, elles manifestent : banderoles, grève des encouragements, pression sur le conseil.</div></div>
  <div class="card"><h3>Actions</h3><div class="row"><span>Rencontre avec les groupes (une par mois)</span><button class="sm" data-a="fmeet">Organiser · ${eur(20000)}</button></div><div class="row"><span>Financer un tifo pour le prochain match à domicile</span><button class="sm" data-a="ftifo" ${F.tifoF?'disabled':''}>${F.tifoF?'Financé':'Financer · '+eur(15000)}</button></div><div class="row"><span>Places à 5 € pour les moins de 18 ans</span><button class="sm" data-a="fcheap">Lancer · ${eur(30000)}</button></div>
   <div class="row"><span>Manifestations cette saison</span><b>${F.prot}</b></div>${tifoSvg()}</div></div>
  <h3 style="margin:18px 0 8px">Fil des réseaux sociaux</h3><div class="pz-feed">${L.map(x=>`<div class="pz-post"><div class="pz-av" style="background:${x.c}" aria-hidden="true">${esc(x.h.slice(1,3).toUpperCase())}</div><div><div class="h"><b>${esc(x.h)}</b><span class="mut">${x.d?esc(fdate(x.d,{day:'numeric',month:'short'})):''}</span></div><div class="t">${esc(x.t)}</div><div class="l">♥ ${num(x.l)} · ↻ ${num(x.rt)}</div></div></div>`).join('')||'<div class="mut">Le fil s’animera après le premier match.</div>'}</div>`};
// ---------- histoire, records, légendes, musée ----------
function HX(){if(!S.hx)S.hx={rec:{},seasons:[],leg:[],ret:[],mus:{lv:0,vis:0,rev:0}};return S.hx}
const MUS=()=>HX().mus;
function hxMatch(f,m,M){const R0=HX().rec,d=m.gf-m.ga,lab=`${m.gf}–${m.ga} contre ${cname(f.opp)} (${seasonLbl()})`;if(f.comp==='FR')return;
  if(d>0&&(!R0.bw||d>R0.bw.d||(d===R0.bw.d&&m.gf>R0.bw.gf))){if(R0.bw)news(`Record : plus large victoire de l’histoire du club (${m.gf}–${m.ga}) !`);R0.bw={d,gf:m.gf,t:lab}}
  if(d<0&&(!R0.bl||d<R0.bl.d)){R0.bl={d,t:lab}}
  if(M.att&&f.home&&!M.venue&&(!R0.att||M.att>R0.att.n)){if(R0.att)news(`Record d’affluence : ${num(M.att)} spectateurs !`);R0.att={n:M.att,t:`contre ${cname(f.opp)} (${seasonLbl()})`}}
  const C=ME();if(C.t.f.endsWith('VVVVV')&&(!R0.str||R0.str.n<5)){}let s=0;for(const c of [...C.t.f].reverse()){if(c==='V')s++;else break}if(s>=3&&(!R0.str||s>R0.str.n)){R0.str={n:s,t:seasonLbl()};if(s>=5)news(`Record : ${s} victoires de suite en championnat !`)}}
function hxSeason(){const H=HX(),s=S.sum,C=ME();const top=[...S.squad].sort((a,b)=>(b.gS||0)-(a.gS||0))[0];
  S.squad.forEach(p=>{p.gC=(p.gC||0)+(p.gS||0);p.sz=(p.sz||0)+1});
  H.seasons.unshift({y:seasonLbl(),lg:s.league,pos:s.pos,z:s.z,pts:s.pts,mv:s.move,cup:s.cup,eu:s.euRes.filter(x=>x.in).map(x=>x.win?EUN[x.k]+' (vainqueur)':EUN[x.k]).join(', '),ts:top&&top.gS?`${top.n} (${top.gS})`:''});
  if(top&&top.gS&&(!H.rec.ts||top.gS>H.rec.ts.g))H.rec.ts={g:top.gS,t:`${top.n} en ${seasonLbl()}`};
  const best=[...S.squad].sort((a,b)=>(b.gC||0)-(a.gC||0))[0];if(best&&best.gC&&(!H.rec.atg||best.gC>H.rec.atg.g))H.rec.atg={g:best.gC,t:best.n}}
const isLeg=p=>(p.sz||0)>=4&&((p.gC||0)>=25||(p.sz||0)>=6||p.ovr>=teamAvg()+6);
{const _n=newSeason;newSeason=function(){const before=S.squad.filter(isLeg).map(p=>({...p}));_n();if(S.over)return;const H=HX();FANS().prot=0;
  before.filter(p=>!S.squad.some(x=>x.id===p.id)&&!(NET().loans||[]).some(l=>l.p.id===p.id)&&!H.leg.some(l=>l.id===p.id)).forEach(p=>{H.leg.push({id:p.id,n:p.n,pos:p.pos,sz:p.sz,g:p.gC||0,num:p.num||null,y:S.year-1});news(`${p.n} quitte le club en légende : ${p.sz} saisons, ${p.gC||0} buts. Son maillot peut être retiré (onglet Histoire).`);fanPost('legend',{n:p.n})})}}
function hxRetire(id){const H=HX(),l=H.leg.find(x=>String(x.id)===String(id));if(!l||!l.num||H.ret.some(r=>r.num===l.num))return;H.ret.push({num:l.num,n:l.n,y:S.year});S.pop=cl(S.pop+1.5,5,100);S.ven.ultra.mood=cl(S.ven.ultra.mood+6,0,100);news(`Cérémonie : le numéro ${l.num} de ${l.n} est retiré à jamais.`);fanPost('legend',{n:l.n})}
{const _s=shirtNum;shirtNum=function(p){let n=_s(p);const R0=S.hx?S.hx.ret.map(r=>r.num):[];if(!R0.includes(n))return n;const used=new Set([...S.squad].filter(x=>x!==p&&x.num).map(x=>x.num).concat(R0));for(let k=2;k<99;k++)if(!used.has(k))return k;return n}}
const MUSC=[0,400e3,1.2e6,3e6],MUSN=['Aucun musée','Salle des trophées','Musée du club','Musée et visite du stade'];
function musBuild(){const M=MUS(),C=ME();if(M.lv>=3)return;const c=Math.round(MUSC[M.lv+1]*[1,.6,.4][C.d]/1e4)*1e4;if(!pay(c,'Travaux et équipements'))return;M.lv++;S.pop=cl(S.pop+1,5,100);news(`Inauguration : ${MUSN[M.lv].toLowerCase()} ouvre ses portes.`);fanPost('musee',{})}
function musMatch(){const M=MUS(),H=HX(),hon=(S.honours||[]).filter(x=>x.id===S.me).length,v=Math.round((M.lv*700+hon*180+H.leg.length*120+H.ret.length*150)*(.4+S.pop/80)*R(.85,1.15)),rev=v*[0,8,11,15][M.lv];M.vis+=v;M.rev+=rev;addW('rec','Musée',rev)}
const HONN=k=>k[0]==='L'?'Championnat':k[0]==='C'?'Coupe nationale':k[0]==='T'?'Trophée des champions':k==='ucl'?EUN.ucl:k==='uel'?EUN.uel:k==='uecl'?EUN.uecl:k==='sc'?EUN.sc:k==='F'?'Championnat féminin':k==='FD2'?'Titre de D2 féminine':EUN[k]||k;
function trophy(k,y){const g=k[0]==='L'||k==='F'?'#e0b84a':k==='ucl'?'#d8dde6':k[0]==='C'?'#c9a227':'#b8c4d6';return `<figure><svg width="54" height="70" viewBox="0 0 54 70" aria-hidden="true"><path d="M14 6h26v14c0 10-6 17-13 17S14 30 14 20Z" fill="${g}"/><path d="M14 10H6c0 9 4 13 9 13M40 10h8c0 9-4 13-9 13" fill="none" stroke="${g}" stroke-width="3"/><rect x="24" y="36" width="6" height="14" fill="${g}"/><rect x="15" y="50" width="24" height="6" rx="1" fill="${g}"/><rect x="11" y="56" width="32" height="9" rx="2" fill="#4a3424"/></svg><figcaption>${esc(HONN(k))}<br>${y}</figcaption></figure>`}
V.histoire=function(){const H=HX(),M=MUS(),C=ME(),hon=(S.honours||[]).filter(x=>x.id===S.me),R0=H.rec,act=S.squad.filter(p=>(p.sz||0)>=3).sort((a,b)=>(b.sz||0)-(a.sz||0)||(b.gC||0)-(a.gC||0)).slice(0,6),nc=M.lv<3?Math.round(MUSC[M.lv+1]*[1,.6,.4][C.d]/1e4)*1e4:0,found=S.found||'';
  return `<div class="head"><h2>Histoire du club</h2><span class="mut">${esc(cname(S.me))}${found?' · fondé en '+found:''}</span></div>
  <div class="pz-shelf" aria-label="Vitrine des trophées">${hon.length?hon.map(x=>trophy(x.k,x.y)).join(''):'<div style="color:#f1e3c6">La vitrine attend son premier trophée.</div>'}</div>
  <div class="grid" style="margin-top:14px"><div class="card"><h3>Records</h3>
   <div class="row"><span>Plus large victoire</span><b>${R0.bw?esc(R0.bw.t):'—'}</b></div><div class="row"><span>Plus lourde défaite</span><b>${R0.bl?esc(R0.bl.t):'—'}</b></div><div class="row"><span>Record d’affluence</span><b>${R0.att?num(R0.att.n)+' '+esc(R0.att.t):'—'}</b></div><div class="row"><span>Série de victoires</span><b>${R0.str?R0.str.n+' ('+R0.str.t+')':'—'}</b></div><div class="row"><span>Meilleur buteur sur une saison</span><b>${R0.ts?esc(R0.ts.t)+' · '+R0.ts.g+' buts':'—'}</b></div><div class="row"><span>Meilleur buteur de l’histoire (depuis votre arrivée)</span><b>${R0.atg?esc(R0.atg.t)+' · '+R0.atg.g+' buts':'—'}</b></div></div>
  <div class="card"><h3>Musée</h3><div class="row"><span>Niveau</span><b>${MUSN[M.lv]}</b></div>${M.lv?`<div class="row"><span>Visiteurs depuis l’ouverture</span><b>${num(M.vis)}</b></div><div class="row"><span>Recettes cumulées</span><b>${eur(M.rev)}</b></div>`:''}
   <div class="mut">Les visiteurs viennent les jours de match à domicile : plus la vitrine est garnie (trophées, légendes, maillots retirés), plus ils sont nombreux.</div>${M.lv<3?`<button class="sm" data-a="musb" ${S.money<nc?'disabled':''}>${M.lv?'Agrandir':'Construire'} : ${MUSN[M.lv+1].toLowerCase()} · ${eur(nc)}</button>`:''}</div>
  <div class="card"><h3>Légendes du club</h3>${H.leg.length?H.leg.map(l=>`<div class="row"><span><b>${esc(l.n)}</b> <span class="mut">${POSN[l.pos]||''} · ${l.sz} saisons · ${l.g} buts${l.num?' · n° '+l.num:''}</span></span>${l.num&&!H.ret.some(r=>r.num===l.num)?`<button class="sm" data-a="hxret" data-v="${l.id}">Retirer le n° ${l.num}</button>`:l.num?'<span class="tag g">maillot retiré</span>':''}</div>`).join(''):'<div class="mut">Un joueur devient légende après au moins quatre saisons marquantes au club (buts, longévité ou niveau).</div>'}
   ${act.length?`<div class="mut" style="margin-top:6px">Futures légendes : ${act.map(p=>`${esc(p.n)} (${p.sz} saisons, ${p.gC||0} buts)`).join(', ')}</div>`:''}${H.ret.length?`<div class="row"><span>Numéros retirés</span><b>${H.ret.map(r=>r.num).join(', ')}</b></div>`:''}</div></div>
  ${H.seasons.length?`<h3 style="margin:18px 0 8px">Saison par saison</h3><div class="scroll"><table><thead><tr><th>Saison</th><th>Championnat</th><th class="n">Classement</th><th class="n">Points</th><th>Coupe / Europe</th><th>Meilleur buteur</th></tr></thead><tbody>${H.seasons.map(x=>`<tr><td>${x.y}</td><td>${esc(x.lg)}</td><td class="n">${ord(x.pos)} / ${x.z}${x.mv==='up'?' ↑':x.mv==='down'?' ↓':''}</td><td class="n">${x.pts}</td><td>${x.cup?'Coupe nationale ':''}${esc(x.eu||'')}</td><td>${esc(x.ts)}</td></tr>`).join('')}</tbody></table></div>`:''}`};
// ---------- section féminine ----------
function FEM(){return S.fem||(S.fem={on:0})}
const femCost=()=>Math.round([600e3,250e3,120e3][ME().d]/1e4)*1e4;
function femCreate(){const F=FEM();if(F.on)return;if(!pay(femCost(),'Section féminine'))return;const C=ME(),pool=S.clubs.map((c,i)=>i).filter(i=>i!==S.me&&S.clubs[i].c===C.c).sort((a,b)=>S.clubs[b].s-S.clubs[a].s).slice(0,30);
  const opp=shuf(pool).slice(0,11);Object.assign(F,{on:1,lv:2,str:48,pro:0,r:0,since:S.year,lg:[{id:S.me,s:48},...opp.map(id=>({id,s:Math.round(cl(S.clubs[id].s-19+R(-5,5),35,62))}))].map(x=>({...x,pts:0,pj:0,bp:0,bc:0})),hist:[],spon:Math.round([9000,4000,1800][C.d]),fans:0});
  news('Création de la section féminine : l’équipe démarre en deuxième division nationale.');S.pop=cl(S.pop+2,5,100)}
function femWeek(){const F=FEM();if(!F.on)return;const C=ME();addW('dep','Section féminine',Math.round([30e3,12e3,5e3][C.d]*(F.lv===1?1.8:1)*(1+F.pro*.5)));addW('rec','Section féminine',Math.round(F.spon*(1+F.fans/50)));S.pop=cl(S.pop+.04,5,100);
  const mo=pd(S.cal[S.day].date).getMonth();if(F.r>=22||!(mo>=8||mo<=4))return;F.r++;const me=F.lg.find(x=>x.id===S.me);me.s=F.str;const L=shuf([...F.lg]);
  for(let i=0;i+1<L.length;i+=2){const a=L[i],b=L[i+1],x=pois(1.3*Math.exp((a.s-b.s)/14)),y=pois(1.3*Math.exp((b.s-a.s)/14));[[a,x,y],[b,y,x]].forEach(([t,g,c])=>{t.pj++;t.bp+=g;t.bc+=c;t.pts+=g>c?3:g===c?1:0});
    if(a.id===S.me||b.id===S.me){const us=a.id===S.me?x:y,th=a.id===S.me?y:x,o=cname(a.id===S.me?b.id:a.id);F.last=`${us}–${th} contre les joueuses de ${o}`;if(us>th){F.fans=cl(F.fans+1,0,100);if(Math.random()<.3)fanPost('fem',{})}}}
  if(F.r===22){const t=femTab(),pos=t.findIndex(x=>x.id===S.me)+1;F.hist.unshift({y:seasonLbl(),lv:F.lv,pos});
    if(pos===1){S.honours.push({y:S.year,k:F.lv===1?'F':'FD2',id:S.me});S.pop=cl(S.pop+(F.lv===1?4:2),5,100)}
    if(F.lv===2&&pos<=2){F.lv=1;news(`Les féminines terminent ${ord(pos)} et montent en première division !`)}else if(F.lv===1&&pos>=11){F.lv=2;news('Les féminines sont reléguées en deuxième division.')}else news(`Fin de saison des féminines : ${ord(pos)} de ${F.lv===1?'première':'deuxième'} division.`+(F.lv===1&&pos<=2?' Qualification européenne !':''));
    if(F.lv===1&&pos<=2)addW('rec','Section féminine',Math.round(150e3*(3-pos)))}}
function femSeason(){const F=FEM();if(!F.on)return;F.r=0;F.lg.forEach(x=>{x.pts=x.pj=x.bp=x.bc=0;if(x.id!==S.me)x.s=Math.round(cl(x.s+(F.lv===1?6:0)*.3+R(-3,3),35,78))});if(F.lv===1&&!F.d1){F.d1=1;F.lg.forEach(x=>{if(x.id!==S.me)x.s=Math.round(cl(x.s+8,40,80))})}if(F.lv===2&&F.d1){F.d1=0;F.lg.forEach(x=>{if(x.id!==S.me)x.s=Math.round(cl(x.s-8,35,72))})}F.str=Math.round(cl(F.str-2+F.pro*2,35,90))}
const femTab=()=>[...FEM().lg].sort((a,b)=>b.pts-a.pts||(b.bp-b.bc)-(a.bp-a.bc)||b.bp-a.bp);
function femInv(k){const F=FEM(),C=ME();if(!F.on)return;if(k==='rec'){const c=Math.round(80e3*[2,1,.6][C.d]*(1+(F.str-46)/25)/1e3)*1e3;if(pay(c,'Section féminine')){F.str=Math.min(90,F.str+3);toast('Trois nouvelles joueuses rejoignent l’équipe.')}}
  else if(k==='pro'&&F.pro<2){F.pro++;F.str=Math.min(90,F.str+2);news(F.pro===1?'Les joueuses passent sous contrat semi-professionnel.':'La section féminine devient entièrement professionnelle.')}
  else if(k==='stade'){if(S.day-(F.st||-99)<60){toast('Un grand match au stade tous les deux mois au maximum.');return}F.st=S.day;const v=Math.round((2500+F.fans*120+S.pop*40)*(F.lv===1?1.6:1)*R(.8,1.2));addW('rec','Section féminine',v*6);F.fans=cl(F.fans+5,0,100);S.pop=cl(S.pop+1,5,100);news(`Les féminines jouent au stade principal : ${num(v)} spectateurs, un record pour la section.`)}}
V.feminines=function(){const F=FEM(),C=ME();if(!F.on)return `<div class="head"><h2>Section féminine</h2></div><div class="card tint"><h3>Créer une équipe féminine</h3><div class="mut">Une section féminine renforce l’image du club : popularité en hausse, sponsors dédiés, nouveaux publics. L’équipe démarre en deuxième division nationale et peut monter, gagner des titres et jouer l’Europe.</div><div class="row"><span>Investissement initial</span><b>${eur(femCost())}</b></div><div class="row"><span>Coût de fonctionnement</span><b>${eur([30e3,12e3,5e3][C.d])} / sem</b></div><button class="pri" data-a="femc" ${S.money<femCost()?'disabled':''}>Créer la section féminine</button></div>`;
  const t=femTab(),pos=t.findIndex(x=>x.id===S.me)+1,rc=Math.round(80e3*[2,1,.6][C.d]*(1+(F.str-46)/25)/1e3)*1e3;
  return `<div class="head"><h2>Section féminine</h2><span class="tag">${F.lv===1?'Première':'Deuxième'} division · ${F.r}/22 journées</span></div><div class="grid">
  <div class="card tint"><div class="row"><span>Classement</span><b>${F.r?ord(pos)+' sur 12':'saison à venir'}</b></div>${F.last?`<div class="row"><span>Dernier match</span><b>${esc(F.last)}</b></div>`:''}${meter('Niveau de l’équipe',F.str)}${meter('Public et notoriété',F.fans)}
   <div class="row"><span>Statut</span><b>${['Amateur','Semi-professionnel','Professionnel'][F.pro]}</b></div><div class="row"><span>Sponsors dédiés</span><b>${eur(Math.round(F.spon*(1+F.fans/50)))} / sem</b></div></div>
  <div class="card"><h3>Développement</h3><div class="row"><span>Recruter trois joueuses (+3 niveau)</span><button class="sm" data-a="femi" data-v="rec">Recruter · ${eur(rc)}</button></div><div class="row"><span>${F.pro<2?'Professionnaliser (+salaires, +progression)':'Section entièrement professionnelle'}</span>${F.pro<2?'<button class="sm" data-a="femi" data-v="pro">Passer à l’étape suivante</button>':''}</div><div class="row"><span>Jouer un grand match au stade principal</span><button class="sm" data-a="femi" data-v="stade">Organiser</button></div>
   <div class="mut">Les deux premières de D2 montent ; en D1, les deux premières jouent l’Europe et les deux dernières descendent.</div></div></div>
  <h3 style="margin:18px 0 8px">Classement</h3><div class="scroll"><table><thead><tr><th class="n">#</th><th>Équipe</th><th class="n">J</th><th class="n">Diff.</th><th class="n">Pts</th></tr></thead><tbody>${t.map((x,i)=>`<tr${x.id===S.me?' class="me"':''}><td class="n">${i+1}</td><td>${esc(cname(x.id))} (F)</td><td class="n">${x.pj}</td><td class="n">${x.bp-x.bc>0?'+':''}${x.bp-x.bc}</td><td class="n"><b>${x.pts}</b></td></tr>`).join('')}</tbody></table></div>
  ${F.hist.length?`<div class="mut" style="margin-top:8px">Historique : ${F.hist.map(h=>`${h.y} ${ord(h.pos)} en D${h.lv}`).join(' · ')}</div>`:''}`};
// ---------- réseau multi-clubs ----------
function NET(){return S.net||(S.net={club:null,loans:[],pros:[],inv:0})}
const netPrice=id=>{const c=S.clubs[id];return Math.round((400e3+Math.max(0,c.s-38)*70e3)*(.6+cstr(c.c))*(1.4-c.d*.15)/1e4)*1e4};
function netCands(){const C=ME(),N=NET();if(!N.cand||N.candY!==S.year){N.candY=S.year;N.cand=shuf(S.clubs.map((c,i)=>i).filter(i=>i!==S.me&&S.clubs[i].c!==C.c&&S.clubs[i].d>=CO[S.clubs[i].c].d.length-2&&S.clubs[i].d>0)).slice(0,6)}return N.cand}
function netBuy(id){const N=NET();if(N.club!=null)return;const p=netPrice(id);if(!pay(p,'Achat de club'))return;N.club=id;N.since=S.year;N.paid=p;news(`Vous rachetez ${cname(id)} (${CO[S.clubs[id].c].n}) pour ${eur(p)} : un club partenaire pour prêter vos jeunes et repérer des talents.`)}
function netSell(){const N=NET();if(N.club==null)return;const v=Math.round(netPrice(N.club)*.85/1e4)*1e4;N.loans.forEach(l=>{S.squad.push(l.p)});N.loans=[];cashIn('Vente de club',v);news(`Vous revendez ${cname(N.club)} pour ${eur(v)}. Les joueurs prêtés rentrent au club.`);N.club=null;N.pros=[]}
function netLoan(pid){const N=NET();if(N.club==null)return;const p=S.squad.find(x=>x.id===+pid);if(!p||p.loan||p.age>23)return;if(N.loans.length>=5){toast('Cinq prêts au maximum vers le club partenaire.');return}S.squad=S.squad.filter(x=>x!==p);N.loans.push({p,y:S.year});news(`${p.n} est prêté à ${cname(N.club)} jusqu’à la fin de la saison.`)}
function netRecall(pid){const N=NET(),l=N.loans.find(x=>x.p.id===+pid);if(!l)return;if(!winOpen()){toast('Rappel possible seulement pendant un mercato.');return}N.loans=N.loans.filter(x=>x!==l);S.squad.push(l.p);news(`${l.p.n} est rappelé de ${cname(N.club)}.`)}
function netWeek(){const N=NET();if(N.club==null)return;const c=S.clubs[N.club];addW('dep','Club partenaire',Math.round(netPrice(N.club)*.0035+N.loans.reduce((a,l)=>a+psal(l.p)*.5,0)));
  if(Math.random()<.06&&N.pros.length<4){const C=ME(),m=lgMean(C.c,C.d),pos=pick(['D','M','M','A','A','G']),age=RI(17,20),ovr=R(m-16,m-8),p=mkP(pos,ovr,age,Math.min(92,ovr+RI(12,24)+N.inv*2));p.fee=Math.round(pval(p)*.45/5e3)*5e3;p.from=N.club;N.pros.push(p);news(`Le réseau de ${cname(N.club)} signale un talent : ${p.n}, ${age} ans (${POSN[pos].toLowerCase()}), potentiel élevé.`)}}
function netSign(pid){const N=NET(),p=N.pros.find(x=>x.id===+pid);if(!p)return;if(S.squad.length>=65){toast('Effectif complet (65 joueurs).');return}if(!pay(p.fee,'Achats de joueurs'))return;N.pros=N.pros.filter(x=>x!==p);delete p.fee;p.num=shirtNum(p);S.squad.push(p);news(`${p.n} arrive de ${cname(N.club)} grâce au réseau multi-clubs.`)}
function netInvest(){const N=NET();if(N.club==null)return;const c=Math.round(netPrice(N.club)*.25/1e4)*1e4;if(!pay(c,'Club partenaire'))return;N.inv++;S.clubs[N.club].s=Math.min(90,S.clubs[N.club].s+2);news(`Investissement dans ${cname(N.club)} : effectif renforcé et cellule de recrutement étoffée.`)}
function netSeason(){const N=NET();if(N.club==null)return;N.loans.forEach(l=>{const p=l.p,g=p.age<=20?RI(2,6):RI(1,4);p.ovr=Math.min(p.pot,p.ovr+g);S.squad.push(p);news(`${p.n} revient de prêt de ${cname(N.club)} avec ${g} points de progression (note ${p.ovr}).`)});N.loans=[];N.pros=N.pros.slice(-2)}
V.reseau=function(){const N=NET(),C=ME();if(N.club==null){const L=netCands();return `<div class="head"><h2>Réseau multi-clubs</h2></div><div class="card tint"><div class="mut">Rachetez un petit club étranger : vous y prêtez vos jeunes pour qu’ils jouent et progressent, et son réseau vous signale des talents à prix réduit. Le club partenaire coûte chaque semaine, mais vous pourrez le revendre.</div></div>
  <div class="scroll" style="margin-top:12px"><table><thead><tr><th>Club</th><th>Pays</th><th>Championnat</th><th class="n">Niveau</th><th class="n">Prix</th><th></th></tr></thead><tbody>${L.map(id=>{const c=S.clubs[id],p=netPrice(id);return `<tr><td>${crestMini(id)} ${esc(c.n)}</td><td>${esc(CO[c.c].n)}</td><td>${esc(lgName(c.c,c.d))}</td><td class="n">${c.s}</td><td class="n">${eur(p)}</td><td><button class="sm" data-a="netbuy" data-v="${id}" ${S.money<p?'disabled':''}>Racheter</button></td></tr>`}).join('')}</tbody></table></div>`}
  const c=S.clubs[N.club],k=lk(c.c,c.d),pos=table(k).indexOf(N.club)+1,yng=S.squad.filter(p=>p.age<=23&&!p.loan&&!p.youth).sort((a,b)=>b.pot-a.pot);
  return `<div class="head"><h2>Réseau multi-clubs</h2><span class="tag">${esc(c.n)} · ${esc(CO[c.c].n)}</span></div><div class="grid">
  <div class="card tint"><h3>${crestMini(N.club,22)} ${esc(c.n)}</h3><div class="row"><span>Championnat</span><b>${esc(lgName(c.c,c.d))}</b></div><div class="row"><span>Classement</span><b>${c.t.pj?ord(pos)+' sur '+S.lg[k].length:'—'}</b></div><div class="row"><span>Niveau</span><b>${c.s}</b></div><div class="row"><span>Propriétaire depuis</span><b>${N.since}</b></div><div class="row"><span>Coût hebdomadaire</span><b>${eur(Math.round(netPrice(N.club)*.0035+N.loans.reduce((a,l)=>a+psal(l.p)*.5,0)))}</b></div>
   <div class="btns"><button class="sm" data-a="netinv">Investir (+niveau, +recrutement) · ${eur(Math.round(netPrice(N.club)*.25/1e4)*1e4)}</button><button class="sm" data-a="netsell">Revendre · ${eur(Math.round(netPrice(N.club)*.85/1e4)*1e4)}</button></div></div>
  <div class="card"><h3>Joueurs prêtés (${N.loans.length}/5)</h3>${N.loans.map(l=>`<div class="row"><span><span class="pos ${l.p.pos}">${l.p.pos}</span> ${esc(l.p.n)} <span class="mut">${l.p.age} ans · ${l.p.ovr} → pot. ${l.p.pot}</span></span><button class="sm" data-a="netrec" data-v="${l.p.id}">Rappeler</button></div>`).join('')||'<div class="mut">Aucun joueur prêté. Ils reviennent en fin de saison avec 1 à 6 points de progression ; le club partenaire paie la moitié du salaire.</div>'}
   ${yng.length?`<div class="mut" style="margin-top:6px">Prêter un jeune (23 ans ou moins) :</div>${yng.slice(0,6).map(p=>`<div class="row"><span><span class="pos ${p.pos}">${p.pos}</span> ${esc(p.n)} <span class="mut">${p.age} ans · ${p.ovr} · pot. ${p.pot}</span></span><button class="sm" data-a="netloan" data-v="${p.id}">Prêter</button></div>`).join('')}`:''}</div>
  <div class="card"><h3>Talents repérés</h3>${N.pros.map(p=>`<div class="row"><span><span class="pos ${p.pos}">${p.pos}</span> ${esc(p.n)} <span class="mut">${p.age} ans · ${p.ovr} · pot. ${p.pot}</span></span><button class="sm" data-a="netsign" data-v="${p.id}" ${S.money<p.fee?'disabled':''}>Recruter · ${eur(p.fee)}</button></div>`).join('')||'<div class="mut">Le réseau signale régulièrement des jeunes à fort potentiel, environ à moitié prix.</div>'}</div></div>`};
// ---------- branchements ----------
{const _a=act;act=function(a,v,b){const F={fmeet:fanMeet,ftifo:fanTifo,fcheap:fanCheap,musb:musBuild,hxret:()=>hxRetire(v),femc:femCreate,femi:()=>femInv(v),netbuy:()=>netBuy(+v),netsell:netSell,netloan:()=>netLoan(v),netrec:()=>netRecall(v),netsign:()=>netSign(v),netinv:netInvest}[a];if(F){F();render();return}return _a(a,v,b)}}
{const _w=weekClose;weekClose=function(){femWeek();netWeek();if(MUS().lv)S.pop=cl(S.pop+.015*MUS().lv,5,100);_w();fanTrack()}}
{const _e=endSeason;endSeason=function(){_e();hxSeason()}}
{const _n=newSeason;newSeason=function(){_n();if(S.over||(S.modal&&S.modal.type==='fired'))return;femSeason();netSeason()}}
{const _g=newGame;newGame=function(...a){_g(...a);S.fans=null;S.hx=null;S.fem=null;S.net=null;FANS();HX();FEM();NET();fanTrack()}}
{const _m=modal;modal=function(){_m();const M=S.modal;if(M&&M.type==='report'&&(M.tifo||M.prot)){const bt=$('ov').querySelector('[data-a=mclose]');if(bt)bt.insertAdjacentHTML('beforebegin',(M.tifo?`<div>${tifoSvg()}<div class="mut">Tifo géant déployé par les supporters avant le coup d’envoi.</div></div>`:'')+(M.prot?`<div class="react">Colère des supporters : ${esc(M.prot)}</div>`:''))}}}

// ---------- classement en ligne, succès, scénarios, vestiaire, événements, sélections, agents, médias, statistiques, carrière ----------
{const add=(g,L,at)=>{const G=NAV.find(x=>x[0]===g);L.forEach(([k,n])=>{if(at!=null)G[2].splice(at,0,[k,n]);else G[2].push([k,n]);NAVK[k]=g;if(!TABS.some(x=>x[0]===k))TABS.push([k,n])})};
 add('portail',[['carriere','Carrière']]);add('effectif',[['vestiaire','Vestiaire'],['stats','Statistiques']]);add('club',[['medias','Médias']],4)}
{const st=document.createElement('style');st.textContent=`.ach{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:10px}.ach>div{display:grid;grid-template-columns:38px 1fr;gap:10px;align-items:center;padding:10px 12px;border:1px solid var(--line);border-radius:10px;background:var(--card)}.ach .ic{width:38px;height:38px;border-radius:50%;display:grid;place-items:center;font-size:18px;background:var(--bg);filter:grayscale(1);opacity:.45}.ach .on .ic,.ach>div.on .ic{filter:none;opacity:1;background:linear-gradient(135deg,#f5d26b,#c9971c)}.ach>div:not(.on){opacity:.75}.ach b{display:block;font-size:14px}.ach span{font-size:12px;color:var(--mut)}
.nt{display:inline-block;min-width:34px;text-align:center;border-radius:6px;padding:1px 6px;font-weight:700;font-variant-numeric:tabular-nums}.nt.h{background:#166534;color:#fff}.nt.m{background:#3f3f46;color:#fff}.nt.l{background:#991b1b;color:#fff}
.clan{display:flex;flex-wrap:wrap;gap:6px}.clan span{border:1px solid var(--line);border-radius:999px;padding:2px 10px;font-size:13px}`;document.head.appendChild(st)}
// ---------- succès ----------
const ACH=[['promo','⬆','Première montée','Monter en division supérieure'],['titre','🏆','Champion','Remporter le championnat'],['coupe','🥇','Vainqueur de coupe','Gagner la coupe nationale'],['europe','🌍','Soirée européenne','Jouer un match de coupe d’Europe'],['eurowin','⭐','Roi d’Europe','Gagner une coupe d’Europe'],
 ['invaincu','🛡','Invincibles','10 matchs officiels sans défaite'],['serie','🔥','Série en cours','5 victoires officielles de suite'],['fessee','💥','Fessée','Gagner par 5 buts d’écart'],['guichets','🎟','Guichets fermés','Stade rempli à 100 %'],['vente','💰','Négociateur','20 M€ de ventes de joueurs en une saison'],
 ['riche','🏦','Coffre-fort','Trésorerie de 50 M€'],['pop','📣','Club adoré','Popularité de 90'],['fem','⚽','Pionnier','Créer la section féminine'],['femt','👑','Championnes','Titre avec les féminines'],['reseau','🔗','Multipropriétaire','Racheter un club partenaire'],
 ['musee','🏛','Mémoire du club','Musée et visite du stade'],['legende','👕','Numéro retiré','Retirer le maillot d’une légende'],['stade','🏟','Cathédrale','Stade de 50 000 places'],['jeunes','🌱','Made in club','3 joueurs formés au club titulaires'],['intl','🌐','Vivier international','5 internationaux dans l’effectif'],
 ['ballon','✨','Ballon d’or','Un joueur élu meilleur joueur du championnat'],['defi','🤝','Défi relevé','Terminer une saison en mode défi'],['survie','😅','Miraculé','Survivre à une assemblée générale'],['scen','🎯','Scénariste','Réussir un scénario'],['carriere','🧳','Globe-trotter','Prendre la présidence d’un autre club'],
 ['media','📺','Média maison','Lancer la plateforme premium du club'],['harmonie','🤗','Vestiaire uni','Harmonie du vestiaire à 85']];
const ACHN=Object.fromEntries(ACH.map(a=>[a[0],a]));
function ach(k){S.ach=S.ach||{};if(S.ach[k]||!ACHN[k])return;S.ach[k]={y:seasonLbl()};news(`Succès débloqué : « ${ACHN[k][2]} » (${ACHN[k][3].toLowerCase()}).`);toast('Succès débloqué : '+ACHN[k][2])}
function achCheck(){const me=S.honours.filter(x=>x.id===S.me);if(me.some(x=>x.k[0]==='L'))ach('titre');if(me.some(x=>x.k[0]==='C'))ach('coupe');if(me.some(x=>['ucl','uel','uecl'].includes(x.k)))ach('eurowin');if(me.some(x=>x.k==='F'||x.k==='FD2'))ach('femt');
  if(S.money>=50e6)ach('riche');if(S.pop>=90)ach('pop');if(S.fem&&S.fem.on)ach('fem');if(S.net&&S.net.club!=null)ach('reseau');if(S.hx&&S.hx.mus.lv>=3)ach('musee');if(S.hx&&S.hx.ret.length)ach('legende');if(totCap()>=50000)ach('stade');
  if(xi().sel.filter(p=>p.hg).length>=3)ach('jeunes');if(S.squad.filter(p=>(p.caps||0)>0).length>=5)ach('intl');if(S.brd&&S.brd.appeal)ach('survie');if(S.media&&S.media.lv>=3)ach('media');if(S.vst&&S.vst.harm>=85)ach('harmonie')}
// ---------- classement en ligne ----------
const ONL={db:null,uid:null,docs:null,st:'off',unsub:null,t:null,err:''};
async function onlineInit(){if(ONL.st!=='off')return;ONL.st='wait';try{if(!window.claude||!window.claude.use){ONL.st='none';return}const [db,u]=await Promise.all([window.claude.use('db'),window.claude.use('user')]);if(!db){ONL.st='none';rr();return}ONL.db=db;ONL.uid=u?await u.id():null;
  ONL.t=setTimeout(()=>{if(ONL.st==='wait'){ONL.st='slow';rr()}},10000);
  ONL.unsub=db.collection('defi').onSnapshot(s=>{ONL.docs=s.docs.filter(d=>d.exists).map(d=>({id:d.id,...d.data()}));if(!s.metadata.fromCache){clearTimeout(ONL.t);ONL.st='ok'}else if(ONL.st==='wait')ONL.st='ok';rr()},e=>{clearTimeout(ONL.t);ONL.st='err';ONL.err=e&&e.code||'';rr()})}catch(e){ONL.st='none'}}
const rr=()=>{if(tab==='partage'||tab==='carriere')render()};
async function onlinePush(){try{if(!ONL.db)await onlineInit();if(!ONL.db||!ONL.uid||!S.defi)return;const D=S.defi,res=(D.res||[]).map(defiDecode).filter(Boolean).slice(-12);
  const prev=(ONL.docs||[]).find(d=>d.id===ONL.uid)||{},codes={...(prev.codes||{})};codes[D.code]=res.map(o=>({p:o.p,n:o.n,s:o.s,y:o.y,pos:o.pos,z:o.z,pts:o.pts,tr:o.tr,mv:o.mv,sc:o.sc,t:o.t,ac:o.ac||0,ok:o.ok}));
  const ks=Object.keys(codes);while(ks.length>8)delete codes[ks.shift()];await ONL.db.doc('defi/'+ONL.uid).set({p:(D.pn||'Président').slice(0,24),codes,ach:Object.keys(S.ach||{}).length,at:new Date().toISOString()});ONL.err='';toast('Résultat publié dans le classement en ligne.')}catch(e){ONL.err=e&&e.code||'erreur';rr()}}
function onlineHtml(){const D=S.defi;if(ONL.st==='off')onlineInit();
  const head=`<h3 style="margin:18px 0 8px">Classement en ligne</h3>`;
  if(ONL.st==='none'||ONL.st==='off')return head+`<div class="mut">Le classement en ligne fonctionne sur la page publiée du jeu (claude.ai), quand vous êtes connecté. Dans le fichier HTML, utilisez les codes résultats ci-dessus.</div>`;
  if(ONL.st==='wait')return head+'<div class="mut">Chargement du classement…</div>';
  if(ONL.st==='err')return head+`<div class="mut">Classement en ligne indisponible pour le moment.</div>`;
  const rows=[];(ONL.docs||[]).forEach(d=>{Object.entries(d.codes||{}).forEach(([k,L])=>{const o=(L||[]).slice(-1)[0];if(o)rows.push({k,me:d.id===ONL.uid,p:String(d.p||o.p||'?'),...o,ach:+d.ach||0})})});
  const keys=[...new Set(rows.map(r=>r.k))].sort((a,b)=>(b===(D&&D.code))-(a===(D&&D.code)));
  let h=head+`<div class="mut">Chaque fin de saison en mode défi publie automatiquement votre résultat. Pour y participer, vos amis doivent avoir l’accès « Contributeur » à la page.${ONL.st==='slow'?' La connexion est lente : le classement peut être incomplet.':''}${ONL.err?' Votre résultat n’a pas pu être publié (accès en lecture seule ?).':''}</div>${D&&D.res&&D.res.length?'<button class="sm" data-a="onpush">Publier mon dernier résultat</button>':''}`;
  if(!rows.length)return h+'<div class="mut" style="margin-top:6px">Aucun résultat en ligne pour le moment.</div>';
  keys.forEach(k=>{const R2=rows.filter(r=>r.k===k).sort((a,b)=>(+b.t||0)-(+a.t||0));h+=`<h3 style="margin:14px 0 6px;font-size:16px">${esc(k)}${D&&D.code===k?' · votre défi':''}</h3><div class="scroll"><table><thead><tr><th class="n">#</th><th>Président</th><th>Club</th><th>Saison</th><th class="n">Classement</th><th class="n">Trophées</th><th class="n">Succès</th><th class="n">Score cumulé</th></tr></thead><tbody>${R2.map((o,i)=>`<tr${o.me?' class="me"':''}><td class="n">${i+1}</td><td><b>${esc(o.p)}</b></td><td>${esc(String(o.n||''))}</td><td>${esc(String(o.y||''))} (S${+o.s||0})</td><td class="n">${+o.pos||0} / ${+o.z||0}${o.mv==='up'?' ↑':o.mv==='down'?' ↓':''}</td><td class="n">${+o.tr||0}</td><td class="n">${+o.ach||+o.ac||0}</td><td class="n"><b>${+o.t||0}</b></td></tr>`).join('')}</tbody></table></div>`});return h}
{const _v=V.partage;V.partage=function(){return _v()+onlineHtml()}}
// ---------- scénarios ----------
const SCEN={faillite:{n:'Sauver le club de la faillite',d:'Le club démarre avec une lourde dette. Terminez deux saisons de suite avec une trésorerie positive sans être relégué.',sea:2},
  ascension:{n:'L’ascension',d:'Partez de la plus petite division et atteignez la première division en cinq saisons.',sea:5,div:'last'},
  europe:{n:'Le petit poucet européen',d:'En première division, qualifiez le club pour une coupe d’Europe en trois saisons.',sea:3,div:0},
  titre:{n:'Le rêve du titre',d:'Partez de deuxième division et devenez champion de première division en six saisons.',sea:6,div:1}};
setup.sc='';
function scenApply(k){const X=SCEN[k];if(!X)return;S.scen={k,y0:S.season,ok:0,fail:0,cnt:0};if(k==='faillite'){const d=-Math.round(Math.max(1.5e6,S.money*1.1)/1e4)*1e4;S.money=d;S.ven.ultra.mood=35;S.pop=cl(S.pop-8,5,100);news(`Scénario « ${X.n} » : le club accuse une dette de ${eur(-d)}. Les banques et ${DNCGN()} vous surveillent.`)}else news(`Scénario « ${X.n} » : ${X.d}`)}
function scenSeason(){const X=S.scen;if(!X||X.ok||X.fail)return;const Y=SCEN[X.k],n=S.season-X.y0+1,s=S.sum,C=ME();let ok=false;
  if(X.k==='faillite'){if(S.money>=0&&s.move!=='down')X.cnt++;else X.cnt=0;ok=X.cnt>=2}
  if(X.k==='ascension')ok=C.d===0||(C.d===1&&s.move==='up');if(X.k==='europe')ok=!!allocOf(S.alloc,S.me);if(X.k==='titre')ok=C.d===0&&s.pos===1;
  if(ok){X.ok=1;s.ffp.push(`Scénario « ${Y.n} » réussi en ${n} saison(s) !`);news(`Scénario réussi : « ${Y.n} » en ${n} saison(s).`);ach('scen')}else if(n>=Y.sea){X.fail=1;s.ffp.push(`Scénario « ${Y.n} » échoué : délai dépassé. La partie continue librement.`)}else s.ffp.push(`Scénario « ${Y.n} » : saison ${n} sur ${Y.sea}.`)}
// ---------- vestiaire ----------
const lead=p=>{if(p.lead==null)p.lead=cl(1+((hsh(p.n)>>>2)%3)+(p.age>=29?1:0)+(p.ovr>=teamAvg()+4?1:0),1,5);return p.lead};
function VST(){if(!S.vst)S.vst={harm:62,capt:null,log:[]};const v=S.vst;if(!S.squad.some(p=>p.id===v.capt)){const c=[...S.squad].filter(p=>!p.loan).sort((a,b)=>lead(b)*3+b.age/4-(lead(a)*3+a.age/4))[0];v.capt=c?c.id:null}return v}
const clans=()=>{const L=S.squad.filter(p=>!p.loan);return {Anciens:L.filter(p=>p.age>=29),Cadres:L.filter(p=>p.age>=23&&p.age<29),Jeunes:L.filter(p=>p.age<23)}};
function vstWeek(){const v=VST(),L=S.squad.filter(p=>!p.loan),hap=L.length?L.reduce((a,p)=>a+(p.hap==null?65:p.hap),0)/L.length:60,c=L.find(p=>p.id===v.capt),base=hap*.8+(c?lead(c)*4:0)-4;
  v.harm=cl(v.harm+(base-v.harm)*.12,0,100);S.team.mor=cl(S.team.mor+(v.harm-55)*.03,0,100)}
function vstSetCapt(id){const v=VST(),p=S.squad.find(x=>x.id===+id);if(!p||v.capt===p.id)return;const o=S.squad.find(x=>x.id===v.capt);v.capt=p.id;p.hap=Math.min(100,(p.hap||65)+12);if(o)o.hap=Math.max(0,(o.hap||65)-12);v.harm=cl(v.harm+(lead(p)-3)*3,0,100);news(`${p.n} reçoit le brassard de capitaine${o?' à la place de '+o.n:''}.`)}
function vstSemi(){if(!pay(40000,'Séminaire de cohésion'))return;const v=VST();v.harm=cl(v.harm+12,0,100);S.squad.forEach(p=>p.hap=Math.min(100,(p.hap||65)+4));news('Séminaire de cohésion à la montagne : le groupe revient soudé.')}
// ---------- événements et dilemmes ----------
const EVT=[];const evD=(k,w,cond,mk)=>EVT.push({k,w,cond,mk});
const rndP=f=>{const L=S.squad.filter(p=>!p.loan&&!p.inj&&(!f||f(p)));return L.length?pick(L):null};
evD('boite',3,()=>S.squad.length>15,()=>{const p=rndP(p=>p.age<30);return p&&{t:'Scandale',txt:`${p.n} a été photographié en boîte de nuit à 3 heures du matin, deux jours avant un match. Les photos circulent sur les réseaux.`,pid:p.id,o:[['Amende salariale',{hap:-10,mor:2,cash:5000}],['L’écarter du groupe une semaine',{hap:-22,mor:3,inj:7}],['Le couvrir publiquement',{pop:-2,mor:-1,hap:8}]]}});
evD('bagarre',3,()=>S.squad.length>15,()=>{const a=rndP(p=>p.age>=27),b=rndP(p=>p.age<23);return a&&b&&a!==b&&{t:'Bagarre à l’entraînement',txt:`${a.n} et ${b.n} en sont venus aux mains pendant la séance. Anciens et jeunes se regardent en chiens de faïence.`,pid:a.id,pid2:b.id,o:[['Amende pour les deux',{hap:-8,hap2:-8,harm:2}],['Donner raison à l’ancien',{hap:6,hap2:-18,harm:-6}],['Séminaire de cohésion (40 k€)',{cost:40000,harm:12}],['Fermer les yeux',{harm:-10}]]}});
evD('boude',3,()=>true,()=>{const top=[...S.squad].filter(p=>!p.loan&&!p.inj).sort((a,b)=>b.ovr-a.ovr).slice(0,6),sel=xi().sel,p=top.find(x=>!sel.includes(x));return p&&{t:'Une star boude',txt:`${p.n} (${p.ovr}) ne supporte plus le banc. Il fait la tête à l’entraînement et son entourage parle dans la presse.`,pid:p.id,o:[['Lui promettre du temps de jeu',{hap:15,mor:-1}],['Lui proposer le brassard',{capt:1}],['Le recadrer devant le groupe',{hap:-15,harm:4}]]}});
evD('clans',2,()=>clans().Anciens.length>=3&&clans().Jeunes.length>=3,()=>({t:'Clans dans le vestiaire',txt:'Les anciens reprochent aux jeunes leur manque d’investissement ; les jeunes trouvent les anciens dépassés. Le capitaine vous demande de trancher.',o:[['Soutenir les anciens',{clan:'Anciens',harm:-3}],['Soutenir les jeunes',{clan:'Jeunes',harm:-3}],['Séminaire de cohésion (40 k€)',{cost:40000,harm:14}]]}));
evD('concert',2,()=>pd(S.cal[S.day].date).getMonth()>=4&&pd(S.cal[S.day].date).getMonth()<=8,()=>{const v=Math.round(totCap()*14/1e4)*1e4;return {t:'Concert au stade',txt:`Un producteur veut louer le stade pour un concert géant : ${eur(v)} de recettes, mais la pelouse risque de souffrir.`,o:[['Accepter',{cashin:v,pitch:-25}],['Refuser',{}]]}});
evD('mairie',2,()=>true,()=>{const v=Math.round([600e3,200e3,80e3][ME().d]/1e4)*1e4;return {t:'Proposition de la mairie',txt:`La mairie offre une subvention de ${eur(v)} si le club organise des stages gratuits pour les enfants de la ville.`,o:[['Accepter (fatigue des joueurs)',{cashin:v,pop:2,fr:-6}],['Refuser poliment',{pop:-.5}]]}});
evD('sponsor',2,()=>S.spon.active.length>1,()=>{const s=S.spon.active[0];return {t:'Sponsor dans la tourmente',txt:`${s.name}, votre sponsor « ${s.slot} », est accusé de pratiques douteuses. Les supporters demandent la rupture du contrat.`,sid:s.id,o:[['Rompre le contrat',{spon:1,pop:2,mood:5}],['Garder le sponsor',{pop:-2,mood:-6}]]}});
evD('caritatif',2,()=>true,()=>{const p=rndP();return p&&{t:'Match caritatif',txt:`${p.n} veut organiser un match caritatif pour l’hôpital de la ville, avec plusieurs coéquipiers.`,pid:p.id,o:[['Accepter',{pop:2.5,hap:8,fr:-5}],['Refuser (calendrier chargé)',{hap:-10}]]}});
evD('stadiers',1,()=>true,()=>({t:'Grève des stadiers',txt:'Les stadiers menacent de faire grève au prochain match à domicile : ils réclament une prime.',o:[['Payer la prime (25 k€)',{cost:25000}],['Refuser',{mood:-8,pop:-1}]]}));
evD('agentaug',3,()=>true,()=>{const p=[...S.squad].filter(p=>!p.loan&&!p.youth&&p.ovr>=teamAvg()).sort(()=>Math.random()-.5)[0];if(!p)return null;const a=agentOf(p);return {t:'Un agent réclame',txt:`${a}, l’agent de ${p.n}, exige une revalorisation de 25 % (${eur(Math.round((p.w||0)*.25))} de plus par semaine), sinon il « étudiera les offres ».`,pid:p.id,ag:a,o:[['Accepter',{wage:1.25,hap:15,rel:8}],['Négocier 10 %',{wage:1.1,hap:2,rel:0}],['Refuser',{hap:-20,rel:-12}]]}});
evD('agentpep',2,()=>S.squad.length<27,()=>{const a=pick(AGN),C=ME(),m=lgMean(C.c,C.d),pos=pick(['D','M','A']),age=RI(17,19),ovr=R(m-14,m-7),fee=Math.round(R(60e3,250e3)*[2,1,.6][C.d]/5e3)*5e3;return {t:'Un agent propose une pépite',txt:`${a} vous propose un jeune ${POSN[pos].toLowerCase()} de ${age} ans très prometteur pour ${eur(fee)}… en échange d’une « faveur » plus tard.`,ag:a,pep:{pos,age,ovr,fee},o:[['Accepter le marché',{pep:1,rel:10}],['Refuser',{rel:-4}]]}});
evD('agentfav',4,()=>S.ags&&Object.values(S.ags).some(x=>x.fav),()=>{const a=Object.keys(S.ags).find(k=>S.ags[k].fav),c=Math.round(R(100e3,300e3)*[2,1,.6][ME().d]/1e4)*1e4;return {t:'L’agent réclame sa faveur',txt:`${a} vient réclamer la faveur promise : une commission de ${eur(c)} sur un transfert à venir.`,ag:a,o:[['Payer',{cost:c,rel:6,fav:0}],['Refuser',{rel:-25,fav:0,agHap:-12}]]}});
const AGN=['Agence Horizon','Ballon d’Or Management','Stellar Foot','Groupe Lys Sports','Atlantic Players','Prime Talent','Elite 11 Agency','Pedro Mendoza Conseil','Kingsley Sports','Agence Rive Gauche'];
const agentOf=p=>{if(!p.ag)p.ag=AGN[hsh(p.n+'ag')%AGN.length];return p.ag};
function agRel(a){S.ags=S.ags||{};return S.ags[a]||(S.ags[a]={rel:50})}
function evtWeek(){if(S.modal||S.over)return;const E=S.evs||(S.evs={last:-99,n:0});if(S.day-E.last<14||Math.random()>.16)return;const L=EVT.filter(e=>e.cond());let t=L.reduce((a,e)=>a+e.w,0),r=Math.random()*t,e=L.find(e=>(r-=e.w)<=0);if(!e)return;const M=e.mk();if(!M)return;E.last=S.day;E.n++;S.modal={type:'evt',k:e.k,...M}}
function evtApply(i){const M=S.modal;if(!M||M.type!=='evt')return;const o=M.o[+i];if(!o)return;const f=o[1],p=S.squad.find(x=>x.id===M.pid),p2=S.squad.find(x=>x.id===M.pid2),v=VST();
  if(f.cost&&!pay(f.cost,'Divers'))return;if(f.cashin)cashIn('Recettes exceptionnelles',f.cashin);if(f.cash)cashIn('Amendes joueurs',f.cash);
  if(p&&f.hap)p.hap=cl((p.hap||65)+f.hap,0,100);if(p2&&f.hap2)p2.hap=cl((p2.hap||65)+f.hap2,0,100);if(f.mor)S.team.mor=cl(S.team.mor+f.mor,0,100);if(f.pop)S.pop=cl(S.pop+f.pop,5,100);if(f.harm)v.harm=cl(v.harm+f.harm,0,100);
  if(f.mood)S.ven.ultra.mood=cl(S.ven.ultra.mood+f.mood,0,100);if(f.fr)S.team.fr=cl(S.team.fr+f.fr,0,100);if(f.pitch)S.ven.pitch.q=cl(S.ven.pitch.q+f.pitch,10,100);if(p&&f.inj)p.inj=Math.max(p.inj||0,f.inj);if(p&&f.capt)vstSetCapt(p.id);
  if(f.clan){const C=clans();Object.entries(C).forEach(([k,L])=>L.forEach(x=>x.hap=cl((x.hap||65)+(k===f.clan?8:k==='Cadres'?0:-10),0,100)))}
  if(f.spon){S.spon.active=S.spon.active.filter(s=>s.id!==M.sid)}if(p&&f.wage)p.w=Math.round(p.w*f.wage/50)*50;
  if(M.ag){const A=agRel(M.ag);if(f.rel)A.rel=cl(A.rel+f.rel,0,100);if(f.fav===0)A.fav=0;if(f.agHap)S.squad.filter(x=>agentOf(x)===M.ag).forEach(x=>x.hap=cl((x.hap||65)+f.agHap,0,100))}
  if(f.pep){const q=M.pep;if(!pay(q.fee,'Achats de joueurs'))return;const np=mkP(q.pos,q.ovr,q.age,Math.min(92,q.ovr+RI(16,26)));np.ag=M.ag;np.num=shirtNum(np);S.squad.push(np);agRel(M.ag).fav=1;news(`${np.n} (${q.age} ans) signe au club via ${M.ag}.`)}
  S.modal=null;S.vst.log.unshift({d:S.cal[S.day].date,t:M.t,c:o[0]});S.vst.log=S.vst.log.slice(0,20);news(`${M.t} : ${o[0].toLowerCase()}.`)}
// ---------- sélections nationales ----------
const NATS=[['Brésil',77],['Argentine',77],['Portugal',74],['Pays-Bas',73],['Belgique',73],['Croatie',71],['Uruguay',71],['Colombie',70],['Sénégal',69],['Maroc',70],['Côte d’Ivoire',68],['Mali',66],['Algérie',67],['Cameroun',67],['Japon',68],['Corée du Sud',68],['États-Unis',68],['Suisse',70],['Danemark',70],['Pologne',68],['Serbie',69],['Norvège',68],['Suède',68],['Ghana',66],['Nigeria',67],['Tunisie',65],['Écosse',67],['Autriche',69],['Ukraine',68],['Mexique',68]];
const NATBIG={'France':77,'Angleterre':77,'Espagne':77,'Allemagne':76,'Italie':75};
function natOf(p){if(!p.nat){const h=hsh(p.n+'nat'),home=CO[ME().c].n;p.nat=h%10<6?home:NATS[(h>>>4)%NATS.length][0]}return p.nat}
const natThr=n=>NATBIG[n]||(NATS.find(x=>x[0]===n)||[0,66])[1];
function intlWeek(){const d=pd(S.cal[S.day].date),m=d.getMonth();if(![8,9,10,2].includes(m)||d.getDate()>7)return;const L=S.squad.filter(p=>!p.loan&&!p.inj&&p.ovr>=natThr(natOf(p)));if(!L.length)return;
  L.forEach(p=>{p.caps=(p.caps||0)+RI(1,2);p.hap=Math.min(100,(p.hap||65)+3);if(Math.random()<.06)injure(p,25,'en sélection')});S.team.fr=cl(S.team.fr-L.length*.8,0,100);S.pop=cl(S.pop+L.length*.1,5,100);
  news(`Trêve internationale : ${L.length} joueur(s) appelé(s) en sélection (${L.slice(0,4).map(p=>p.n+' – '+natOf(p)).join(', ')}${L.length>4?'…':''}).`)}
function intlSummer(){const y=S.year+1;if(y%2)return;const comp=y%4===0?'l’Euro et les grands tournois continentaux':'la Coupe du monde';const L=S.squad.filter(p=>!p.loan&&(p.caps||0)>0&&p.ovr>=natThr(natOf(p))-1);if(!L.length)return;const out=[];
  L.forEach(p=>{const r=Math.random();if(r<.25){p.ovr=Math.min(99,p.ovr+1);p.pot=Math.max(p.pot,p.ovr+2);p.hap=Math.min(100,(p.hap||65)+10);out.push(`${p.n} brille avec ${natOf(p)} : sa cote s’envole`)}else if(r<.33){p.inj=RI(10,40);out.push(`${p.n} revient blessé`)}});
  S.sum.ffp.push(`Été ${y} : ${L.length} joueur(s) disputent ${comp}.`+(out.length?' '+out.join(' ; ')+'.':''))}
// ---------- médias du club ----------
const MEDL=[['Aucun média','—',0],['Chaîne vidéo','Coulisses, résumés et interviews en vidéo',150e3],['Application officielle','Billetterie, notifications et contenus exclusifs',450e3],['Plateforme premium','Abonnement payant : matchs amicaux, documentaires, accès vestiaire',1.2e6]];
function MDA(){return S.media||(S.media={lv:0,subs:0,rev:0,doc:-99,hist:[]})}
function medWeek(){const M=MDA();if(!M.lv)return;const C=ME(),f=ME().t.f.slice(-5),w=(f.match(/V/g)||[]).length-(f.match(/D/g)||[]).length,tgt=(S.pop*S.pop*[60,22,8][C.d]*(.5+cstr(C.c)))*[0,1,1.6,2.2][M.lv]*(1+S.ven.ultra.mood/200);
  M.subs=Math.max(0,Math.round(M.subs+(tgt-M.subs)*.06+w*tgt*.004));const rev=Math.round(M.subs*[0,.004,.009,.03][M.lv]+(M.lv>=3?M.subs*.0005*55:0));M.rev+=rev;addW('rec','Médias du club',rev);addW('dep','Médias du club',Math.round([0,3000,9000,25000][M.lv]*[1,.6,.4][C.d]));
  M.hist.push(M.subs);M.hist=M.hist.slice(-40)}
function medUp(){const M=MDA(),C=ME();if(M.lv>=3)return;const c=Math.round(MEDL[M.lv+1][2]*[1,.6,.4][C.d]/1e4)*1e4;if(!pay(c,'Médias du club'))return;M.lv++;M.subs=Math.round(M.subs*1.2+S.pop*50);news(`Lancement : ${MEDL[M.lv][0].toLowerCase()} du club.`)}
function medDoc(){const M=MDA();if(!M.lv)return;if(S.day-M.doc<90){toast('Un documentaire tous les trois mois au maximum.');return}if(!pay(Math.round(60e3*[1,.6,.4][ME().d]),'Médias du club'))return;M.doc=S.day;M.subs=Math.round(M.subs*1.15+2000);S.pop=cl(S.pop+1.5,5,100);if(Math.random()<.35){VST().harm=cl(S.vst.harm-6,0,100);news('Le documentaire « Au cœur du vestiaire » cartonne, mais certaines scènes agacent les joueurs.')}else news('Le documentaire « Au cœur du vestiaire » cartonne sur la plateforme du club.')}
// ---------- notes et statistiques ----------
const ST0=()=>({mj:0,n:0,b:0,pd:0,cs:0});
function rateMatch(lineup,m,M){const our=(S.lastGoals||[]).filter(g=>g.us).map(g=>g.n),rs={},w={A:2,M:3,D:1,G:0};
  const motm=M.motm;const notes=lineup.map(p=>{let n=6.2+(m.res==='V'?.45:m.res==='D'?-.45:0)+R(-.8,.8);const g=our.filter(x=>x===p.n).length;n+=g*1;if(p.pos==='G'||p.pos==='D'){n+=m.ga===0?.7:-.22*m.ga}if(p.n===motm)n+=.6;rs[p.id]={p,n,g,a:0};return rs[p.id]});
  our.forEach(sc=>{if(Math.random()>.8)return;const L=notes.filter(x=>x.p.n!==sc&&w[x.p.pos]>0),t=L.reduce((a,x)=>a+w[x.p.pos],0);let r=Math.random()*t;for(const x of L){r-=w[x.p.pos];if(r<=0){x.a++;x.n+=.6;break}}});
  notes.forEach(x=>{x.n=Math.round(cl(x.n,3,10)*10)/10;const p=x.p,s=p.ss||(p.ss=ST0());s.mj++;s.n+=x.n;s.b+=x.g;s.pd+=x.a;if((p.pos==='G'||p.pos==='D')&&m.ga===0)s.cs++});
  M.notes=notes.sort((a,b)=>b.n-a.n).map(x=>({n:x.p.n,pos:x.p.pos,note:x.n,g:x.g,a:x.a}))}
const ntC=n=>n>=7.5?'h':n<6?'l':'m';
function seasonAwards(){const L=S.squad.filter(p=>p.ss&&p.ss.mj>=8).map(p=>({p,avg:p.ss.n/p.ss.mj}));if(!L.length)return;const best=L.sort((a,b)=>b.avg-a.avg)[0],s=S.sum,C=ME(),won=best.avg>=7.0&&s.pos<=3||best.avg>=7.25;
  const team=[];[['G',1],['D',4],['M',4],['A',2]].forEach(([k,n])=>team.push(...L.filter(x=>x.p.pos===k).slice(0,n)));S.awards={y:seasonLbl(),best:{n:best.p.n,avg:Math.round(best.avg*100)/100},team:team.map(x=>({n:x.p.n,pos:x.p.pos,avg:Math.round(x.avg*100)/100})),ballon:won?best.p.n:null};
  if(won){s.ffp.push(`Ballon d’or du championnat : ${best.p.n} (note moyenne ${best.avg.toFixed(2)}) !`);S.pop=cl(S.pop+3,5,100);best.p.hap=100;ach('ballon')}else{const ch=table(lk(C.c,C.d)).find(id=>id!==S.me);s.ffp.push(`Joueur de la saison du club : ${best.p.n} (${best.avg.toFixed(2)}). Ballon d’or du championnat : ${oppScorer(ch)} (${cname(ch)}).`)}}
function statsRoll(){S.squad.forEach(p=>{if(p.ss&&p.ss.mj){const c=p.car||(p.car=ST0());for(const k in c)c[k]+=p.ss[k];p.ssPrev=p.ss}p.ss=ST0()})}
// ---------- carrière de président ----------
function CAR(){if(!S.car)S.car={pn:(S.defi&&S.defi.pn)||setup.pn||'',clubs:[{n:cname(S.me),from:S.year,to:null,hon:0}],rep:30,offers:[]};return S.car}
function carSeason(){const K=CAR(),B=S.brd,s=S.sum,ok=B&&B.log[0]&&B.log[0].ok,hon=S.honours.filter(x=>x.id===S.me&&x.y===S.year).length;K.rep=cl(K.rep+(ok?6:-6)+hon*8+(s.move==='up'?6:s.move==='down'?-8:0),0,100);K.clubs[K.clubs.length-1].hon+=hon;K.offers=[];
  if(K.rep>=45&&ok&&Math.random()<.75)K.offers=carOffers(1);}
function carOffers(up){const C=ME(),my=S.clubs[S.me].s,out=[],tries=[];CO.forEach((x,c)=>{for(let d=0;d<Math.min(2,x.d.length);d++)tries.push([c,d])});
  shuf(tries).forEach(([c,d])=>{if(out.length>=3)return;const L=rcList(c,d).map(x=>x.n.replace('∕','/')).map(n=>({n,id:clubIdByName(n)})).filter(o=>o.id>=0&&o.id!==S.me);const ok=L.filter(o=>{const s=S.clubs[o.id].s;return up?s>=my+2&&s<=my+12+CAR().rep/10:s<=my&&s>=my-12});if(ok.length&&Math.random()<.5){const o=pick(ok);out.push({c,d,n:o.n,s:S.clubs[o.id].s})}});return out}
function carMove(i){const K=CAR(),o=K.offers[+i];if(!o)return;const keep={car:K,ach:S.ach,lvOff:S.lvOff,year:S.year,season:S.season,defi:S.defi};K.clubs[K.clubs.length-1].to=S.year;K.clubs.push({n:o.n,from:S.year+1,to:null,hon:0});K.offers=[];K.rep=cl(K.rep-5,0,100);
  setup.c=o.c;setup.d=o.d;setup.rc=o.n;newGame(o.c,o.d,o.n);S.car=keep.car;S.ach=keep.ach;S.lvOff=keep.lvOff;if(keep.defi){S.defi=keep.defi;S.defi.left=1}
  S.year=keep.year+1;S.season=keep.season+1;Object.values(S.nsc||{}).forEach(x=>{if(x)x.y=S.year});if(S.scup)S.scup.y=S.year;S.news=[];startSeason();ach('carriere');S.brd=null;BRD();
  news(`Nouvelle aventure : vous prenez la présidence de ${o.n} (${CO[o.c].n}). Votre réputation vous précède.`);tab='carriere';location.hash='carriere'}
V.carriere=function(){const K=CAR(),X=S.scen,got=Object.keys(S.ach||{}).length;
  let h=`<div class="head"><h2>Carrière et succès</h2><span class="tag">${got} / ${ACH.length} succès</span></div><div class="grid">
  <div class="card tint"><h3>Carrière du président${K.pn?' '+esc(K.pn):''}</h3>${meter('Réputation',K.rep)}${K.clubs.map(c=>`<div class="row"><span>${esc(c.n)}</span><b>${c.from}${c.to?'–'+c.to:' – aujourd’hui'}${c.hon?' · '+c.hon+' trophée(s)':''}</b></div>`).join('')}
   <div class="mut">Atteignez les objectifs du conseil et gagnez des trophées : votre réputation grimpe et de plus grands clubs vous proposent leur présidence en fin de saison.</div>
   ${K.offers.length?`<h3 style="margin-top:6px">Offres de présidence</h3>${K.offers.map((o,i)=>`<div class="row"><span>${esc(o.n)} <span class="mut">${esc(CO[o.c].n)} · D${o.d+1} · niveau ${o.s}</span></span><button class="sm pri" data-a="carmv" data-v="${i}">Accepter</button></div>`).join('')}<div class="mut">Accepter vous fait quitter le club : nouvel effectif, nouveau stade. Votre carrière et vos succès vous suivent.</div>`:''}</div>
  <div class="card"><h3>Scénario</h3>${X?`<div><b>${esc(SCEN[X.k].n)}</b></div><div class="mut">${esc(SCEN[X.k].d)}</div><div class="row"><span>Avancement</span><b class="${X.ok?'pos-v':X.fail?'neg-v':''}">${X.ok?'réussi':X.fail?'échoué':'saison '+(S.season-X.y0+1)+' sur '+SCEN[X.k].sea}</b></div>`:'<div class="mut">Aucun scénario en cours. Choisissez-en un dans « Nouvelle partie » : sauver un club de la faillite, l’ascension depuis la dernière division, le petit poucet européen ou le rêve du titre.</div>'}</div></div>
  <h3 style="margin:18px 0 8px">Succès</h3><div class="ach">${ACH.map(([k,ic,n,d])=>`<div class="${S.ach&&S.ach[k]?'on':''}"><div class="ic" aria-hidden="true">${ic}</div><div><b>${esc(n)}</b><span>${esc(d)}${S.ach&&S.ach[k]?' · '+S.ach[k].y:''}</span></div></div>`).join('')}</div>`;return h};
V.vestiaire=function(){const v=VST(),C=clans(),c=S.squad.find(p=>p.id===v.capt),L=S.squad.filter(p=>!p.loan).sort((a,b)=>(a.hap||65)-(b.hap||65)),intl=S.squad.filter(p=>(p.caps||0)>0);
  return `<div class="head"><h2>Vestiaire</h2><span class="tag ${v.harm<40?'r':v.harm>=70?'g':''}">harmonie ${Math.round(v.harm)} / 100</span></div><div class="grid">
  <div class="card tint">${meter('Harmonie du vestiaire',v.harm,v.harm<40?'c':'')}<div class="row"><span>Capitaine</span><b>${c?esc(c.n)+' · leadership '+lead(c)+'/5':'—'}</b></div>
   <label for="vcap">Changer de capitaine</label><select id="vcap" data-in="vcap">${[...S.squad].filter(p=>!p.loan).sort((a,b)=>lead(b)-lead(a)||b.age-a.age).map(p=>`<option value="${p.id}" ${p.id===v.capt?'selected':''}>${esc(p.n)} · ${p.age} ans · leadership ${lead(p)}/5</option>`).join('')}</select>
   <button class="sm" data-a="vsemi">Séminaire de cohésion · ${eur(40000)}</button><div class="mut">L’harmonie dépend du bonheur des joueurs et du leadership du capitaine ; elle fait monter ou baisser le moral chaque semaine.</div></div>
  <div class="card"><h3>Clans</h3>${Object.entries(C).map(([k,L])=>`<div><b>${k}</b> <span class="mut">(${L.length})</span><div class="clan">${L.slice(0,8).map(p=>`<span>${esc(p.n)}</span>`).join('')}${L.length>8?'<span>…</span>':''}</div></div>`).join('')}</div>
  <div class="card"><h3>Humeurs</h3>${L.slice(0,8).map(p=>`<div class="row"><span>${esc(p.n)} <span class="mut">agent : ${esc(agentOf(p))}</span></span><b class="${(p.hap||65)<35?'neg-v':(p.hap||65)>=80?'pos-v':''}">${Math.round(p.hap==null?65:p.hap)}</b></div>`).join('')}<div class="mut">Les huit joueurs les moins heureux.</div></div>
  <div class="card"><h3>Internationaux</h3>${intl.length?intl.map(p=>`<div class="row"><span>${esc(p.n)}</span><b>${esc(natOf(p))} · ${p.caps} sél.</b></div>`).join(''):'<div class="mut">Aucun international pour l’instant. Les joueurs assez forts sont appelés lors des trêves (septembre, octobre, novembre, mars).</div>'}</div></div>
  ${(v.log||[]).length?`<h3 style="margin:18px 0 8px">Décisions récentes</h3>${v.log.slice(0,8).map(x=>`<div class="row"><span>${esc(fdate(x.d,{day:'numeric',month:'short'}))} · ${esc(x.t)}</span><b>${esc(x.c)}</b></div>`).join('')}`:''}`};
V.stats=function(){const L=S.squad.filter(p=>!p.loan).map(p=>({p,s:p.ss||ST0()})).sort((a,b)=>(b.s.mj?b.s.n/b.s.mj:0)-(a.s.mj?a.s.n/a.s.mj:0)),A=S.awards;
  return `<div class="head"><h2>Statistiques ${seasonLbl()}</h2></div><div class="scroll"><table><thead><tr><th>Joueur</th><th>Poste</th><th>Nationalité</th><th class="n">Matchs</th><th class="n">Note moy.</th><th class="n">Buts</th><th class="n">Passes déc.</th><th class="n">Clean sheets</th><th class="n">Carrière au club</th></tr></thead><tbody>${L.map(({p,s})=>{const a=s.mj?s.n/s.mj:0,c=p.car;return `<tr><td>${esc(p.n)}</td><td><span class="pos ${p.pos}">${p.pos}</span></td><td>${esc(natOf(p))}</td><td class="n">${s.mj}</td><td class="n">${s.mj?`<span class="nt ${ntC(a)}">${a.toFixed(2)}</span>`:'—'}</td><td class="n">${s.b}</td><td class="n">${s.pd}</td><td class="n">${p.pos==='G'||p.pos==='D'?s.cs:'—'}</td><td class="n">${c?`${c.mj+s.mj} m · ${c.b+s.b} b`:''}</td></tr>`}).join('')}</tbody></table></div>
  ${A?`<h3 style="margin:18px 0 8px">Équipe type ${esc(A.y)}</h3><div class="mut">Meilleur joueur : <b>${esc(A.best.n)}</b> (${A.best.avg})${A.ballon?' · Ballon d’or du championnat':''}</div><div class="clan" style="margin-top:6px">${A.team.map(x=>`<span><span class="pos ${x.pos}">${x.pos}</span> ${esc(x.n)} · ${x.avg}</span>`).join('')}</div>`:''}`};
V.medias=function(){const M=MDA(),C=ME(),nc=M.lv<3?Math.round(MEDL[M.lv+1][2]*[1,.6,.4][C.d]/1e4)*1e4:0;
  return `<div class="head"><h2>Médias du club</h2><span class="tag">${esc(MEDL[M.lv][0])}</span></div><div class="grid">
  <div class="card tint"><div class="row"><span>Abonnés et utilisateurs</span><b>${num(M.subs)}</b></div><div class="row"><span>Recettes cumulées</span><b>${eur(M.rev)}</b></div>${M.lv?`<div class="mut">${esc(MEDL[M.lv][1])}.</div>`:''}
   <div class="mut">L’audience grimpe avec la popularité, l’humeur des supporters et les victoires ; elle chute après une mauvaise série.</div>${M.hist.length>1?spk(M.hist):''}</div>
  <div class="card"><h3>Développer</h3>${M.lv<3?`<div class="row"><span>${esc(MEDL[M.lv+1][0])}</span><button class="sm" data-a="medup" ${S.money<nc?'disabled':''}>Lancer · ${eur(nc)}</button></div><div class="mut">${esc(MEDL[M.lv+1][1])}.</div>`:'<div class="mut">Toutes les offres sont lancées.</div>'}
   ${M.lv?`<div class="row"><span>Documentaire « Au cœur du vestiaire »</span><button class="sm" data-a="meddoc">Tourner · ${eur(Math.round(60e3*[1,.6,.4][C.d]))}</button></div><div class="mut">Gros gain d’abonnés et de popularité, mais certaines scènes peuvent agacer le vestiaire.</div>`:''}</div></div>`};
function spk(a){const W=300,H=60,mx=Math.max(...a,1),pts=a.map((v,i)=>`${(i/(a.length-1)*W).toFixed(1)},${(H-v/mx*H*.9).toFixed(1)}`).join(' ');return `<svg viewBox="0 0 ${W} ${H}" width="100%" height="60" role="img" aria-label="Évolution des abonnés"><polyline points="${pts}" fill="none" stroke="var(--club)" stroke-width="2"/></svg>`}
// ---------- branchements ----------
document.addEventListener('change',e=>{const k=e.target.dataset&&e.target.dataset.in;if(k==='vcap'){e.stopImmediatePropagation();vstSetCapt(e.target.value);render()}else if(k==='su-sc'){e.stopImmediatePropagation();setup.sc=e.target.value}},true);
{const _a=act;act=function(a,v,b){
  if(a==='create'||a==='defjoin'){const X=SCEN[setup.sc];if(X&&a==='create'){if(X.div==='last')setup.d=CO[+setup.c].d.length-1;else if(X.div!=null)setup.d=Math.min(X.div,CO[+setup.c].d.length-1);setup.rc=setup.rc&&rcList(+setup.c,+setup.d).some(x=>x.n.replace('∕','/')===setup.rc)?setup.rc:''}
    const sc=setup.sc,r=_a(a,v,b);if(sc&&S&&!S.scen){scenApply(sc);setup.sc='';render()}return r}
  const F={onpush:onlinePush,evt:()=>evtApply(v),vsemi:vstSemi,medup:medUp,meddoc:medDoc,carmv:()=>carMove(v),fapost:()=>{CAR().offers=carOffers(0);if(!CAR().offers.length)toast('Aucun club ne vous fait d’offre pour le moment.')}}[a];
  if(F){F();render();return}if(a==='fappeal'){const r=_a(a,v,b);ach('survie');return r}return _a(a,v,b)}}
{const _p=playOurs;playOurs=function(f){const LV=S.lvRes,lineup=LV&&LV.xi?[...LV.xi,...(LV.out||[])].map(id=>S.squad.find(p=>p.id===id)).filter(Boolean):xi().sel.slice(0,11);_p(f);const M=S.modal;if(!M||M.type!=='report'||M.friendly)return;const m=S.ds[S.day].m;
  rateMatch(lineup,m,M);const A=S.achS||(S.achS={unb:0,win:0});A.unb=m.res==='D'?0:A.unb+1;A.win=m.res==='V'?A.win+1:0;if(A.unb>=10)ach('invaincu');if(A.win>=5)ach('serie');if(m.gf-m.ga>=5)ach('fessee');if(isEU(f))ach('europe');if(f.home&&S.lastOcc&&S.lastOcc.length&&S.lastOcc.every(x=>x>=.995))ach('guichets');achCheck()}}
{const _w=weekClose;weekClose=function(){medWeek();_w();vstWeek();intlWeek();achCheck();evtWeek()}}
{const _e=endSeason;endSeason=function(){_e();const s=S.sum;if(s.move==='up')ach('promo');if((S.fy.rev['Ventes de joueurs']||0)>=20e6)ach('vente');if(S.defi)ach('defi');seasonAwards();intlSummer();scenSeason();carSeason();achCheck()}}
{const _n=newSeason;newSeason=function(){_n();if(S.over||(S.modal&&S.modal.type==='fired'))return;statsRoll();VST();if(S.car)S.car.offers=[]}}
{const _g=newGame;newGame=function(...a){_g(...a);S.ach={};S.vst=null;S.media=null;S.evs=null;S.awards=null;S.achS=null;S.scen=null;S.car=null;S.ags=null;VST();MDA();CAR()}}
{const _m=modal;modal=function(){const M=S.modal;
  if(M&&M.type==='evt'){const ov=$('ov');ov.innerHTML=`<div class="dlg"><div class="hd"><div class="mut">Décision du président</div><h2>${esc(M.t)}</h2></div><div class="bd"><div>${esc(M.txt)}</div>${M.o.map((o,i)=>`<button class="${i?'':'pri'}" data-a="evt" data-v="${i}">${esc(o[0])}</button>`).join('')}</div></div>`;ov.classList.add('on');return}
  _m();if(!M)return;const ov=$('ov');
  if(M.type==='report'&&M.notes){const bt=ov.querySelector('[data-a=mclose]');if(bt)bt.insertAdjacentHTML('beforebegin',`<details><summary>Notes des joueurs</summary><div class="scroll"><table><tbody>${M.notes.map(x=>`<tr><td><span class="pos ${x.pos}">${x.pos}</span> ${esc(x.n)}${x.g?' · '+'⚽'.repeat(x.g):''}${x.a?' · '+x.a+' passe'+(x.a>1?'s':''):''}</td><td class="n"><span class="nt ${ntC(x.note)}">${x.note.toFixed(1)}</span></td></tr>`).join('')}</tbody></table></div></details>`)}
  if(M.type==='setup'){const bt=ov.querySelector('[data-a=create]');if(bt)bt.insertAdjacentHTML('beforebegin',`<label for="su-sc">Scénario (facultatif)</label><select id="su-sc" data-in="su-sc"><option value="">Partie libre</option>${Object.entries(SCEN).map(([k,x])=>`<option value="${k}" ${setup.sc===k?'selected':''}>${esc(x.n)}</option>`).join('')}</select><div class="mut">Un scénario impose la division de départ et un objectif à atteindre dans un délai donné.</div>`)}
  if(M.type==='season'&&S.car&&S.car.offers.length){const bt=ov.querySelector('[data-a=newseason]');if(bt)bt.insertAdjacentHTML('beforebegin',`<div class="react"><b>Offres de présidence :</b> ${S.car.offers.map(o=>esc(o.n)).join(', ')}. Consultez-les dans l’onglet Carrière avant de préparer la saison.</div>`)}
  if(M.type==='fired'){const bd=ov.querySelector('.bd');if(bd)bd.insertAdjacentHTML('beforeend',CAR().offers.length?`<div><b>Clubs intéressés par votre profil</b></div>${S.car.offers.map((o,i)=>`<button data-a="carmv" data-v="${i}">Rebondir à ${esc(o.n)} (${esc(CO[o.c].n)}, D${o.d+1})</button>`).join('')}`:'<button data-a="fapost">Chercher une présidence dans un autre club</button>')}}}
// ---------- le calendrier s'ouvre depuis la date du bandeau ----------
{const G=NAV.find(x=>x[0]==='portail');G[2]=G[2].filter(x=>x[0]!=='calendrier');
 const st=document.createElement('style');st.textContent=`.datebox{cursor:pointer;transition:border-color .15s,background .15s}.datebox:hover,.datebox:focus-visible{border-color:var(--club);background:#18202c;outline:none}.datebox.on{border-color:var(--club);box-shadow:inset 0 -2px 0 var(--club)}.datebox b::after{content:" ▾";font-size:11px;opacity:.6}
 @media(max-width:520px){.datebox{display:flex!important;padding:4px 8px}.datebox span{display:none}.datebox b{font-size:13px}}`;document.head.appendChild(st);
 const goCal=()=>{if(S&&S.modal)return;tab='calendrier';try{if(location.hash!=='#calendrier')history.replaceState(null,'','#calendrier')}catch(e){}render();window.scrollTo(0,0)};
 document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#datebox')){e.preventDefault();goCal()}},true);
 document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target&&e.target.id==='datebox'){e.preventDefault();goCal()}},true)}
{const _s=shell;shell=function(){_s();const db=$('datebox');if(db){db.classList.toggle('on',tab==='calendrier');if(!db.hasAttribute('role')){db.setAttribute('role','button');db.setAttribute('tabindex','0');db.setAttribute('title','Ouvrir le calendrier');db.setAttribute('aria-label','Ouvrir le calendrier')}}}}

// ---------- mercato 2 : plan, budget, comparateur, réseau, essais, enchères, visite médicale, bilans, historique ----------
function MZ(){const X=mxE();if(!X.z)X.z={cmp:[],bud:60,win:null,grades:[],th:[],ant:{},part:null,pc:null,rq:[],obj:[]};return X.z}
{const st=document.createElement('style');st.textContent=`.mzg{width:58px;height:58px;border-radius:12px;display:grid;place-items:center;color:#fff;font-size:34px;font-weight:800;flex:none}
.mzg.A{background:#15803d}.mzg.B{background:#4d7c0f}.mzg.C{background:#a16207}.mzg.D{background:#c2410c}.mzg.E{background:#b91c1c}.mzg.F{background:#7f1d1d}
.mzrow{display:flex;gap:12px;align-items:center}.mzant{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:10px}.mzant>div{border:1px solid var(--line);border-radius:10px;padding:10px 12px;background:var(--card);display:flex;flex-direction:column;gap:6px}.mzant>div.on{border-color:var(--club)}
.mzleg{display:flex;flex-wrap:wrap;gap:12px;font-size:13px}.mzleg i{display:inline-block;width:12px;height:12px;border-radius:3px;margin-right:5px;vertical-align:-1px}
.mzc .row b{white-space:nowrap;padding-left:8px}.mzbar{height:8px;border-radius:4px;background:var(--line);overflow:hidden}.mzbar i{display:block;height:100%;background:#16a34a}.mzbar.o i{background:#dc2626}`;document.head.appendChild(st)}
const PRF={tj:'Temps de jeu',eu:'Jouer une coupe d’Europe',sal:'Le salaire',ville:'Le cadre de vie',proj:'Le projet du club'};
const wbill=()=>S.squad.reduce((a,p)=>a+psal(p),0);
// ----- préférences et fragilité des joueurs -----
{const _p=mxP;mxP=function(p){_p(p);if(!p.prf)p.prf=pick(Object.keys(PRF));if(p.frag==null)p.frag=S.squad.includes(p)?0:(p.pers==='fra'||Math.random()<.12?1:0);return p}}
function mzPf(p,mode){mxP(p);const eu=!!allocOf(S.alloc,S.me),r=mode==='ext'?roleOf(p):expRole(p),att=clubAttr();
  return ({tj:r===1?.93:r===3?1.22:1,eu:eu?.92:1.15,sal:1.12,ville:S.pop>=60?.95:1.06,proj:att>=.55?.93:1.08})[p.prf]||1}
{const _d=ctDemand;ctDemand=function(p,mode){const d=_d(p,mode),f=mzPf(p,mode)*(p.vet&&mode!=='ext'?1.2:1)*(p.trialOk?.95:1)*(p.lik?.95:1);
  d.w=Math.round(d.w*f/50)*50;d.b=Math.round(d.w*(mode==='free'||mode==='pre'?20:mode==='ext'?8:6)/1000)*1000;d.pf=f;return d}}
{const _i=injure;injure=function(p,maxd,why){_i(p,p.frag?Math.round(maxd*1.6):maxd,why);if(p.frag)p.fragK=1}}
{const _r=mxReport;mxReport=function(p){let h=_r(p);if((p.kn||0)>=1&&p.prf)h+=`<div class="mut">Priorité : ${PRF[p.prf]}${p.fragK&&p.frag?' · <span style="color:#dc2626">physique fragile</span>':''}${p.trialOk?' · testé à l’essai':''}</div>`;return h}}
// ----- historique des transferts du club -----
function mzTh(dir,p,fee,club,k){const Z=MZ(),e={y:seasonLbl(),d:S.cal[S.day].date,pid:p.id,n:p.n,pos:p.pos,age:p.age,ovr:p.ovr,dir,fee:fee||0,club:club==null?'Libre':cname(club),k,pf:dir==='out'?(p.fee||0):0};
  Z.th.unshift(e);Z.th=Z.th.slice(0,250);if(Z.win)Z.win[dir].push({n:p.n,pos:p.pos,ovr:p.ovr,age:p.age,fee:fee||0,k})}
function mzStar(p){if(p.ovr<teamAvg()+5)return;S.pop=cl(S.pop+2,5,100);if(S.ven)S.ven.ultra.mood=cl(S.ven.ultra.mood+5,0,100);news(`Les supporters exultent après l’arrivée de ${p.n} : les maillots floqués à son nom s’arrachent et les abonnements repartent.`)}
{const _g=signP;signP=function(p,fee){const from=p.club;_g(p,fee);mzTh('in',p,fee,from,fee?'transfert':'libre');mzStar(p);mzWageChk()}}
{const _da=dealApply;dealApply=function(p){_da(p);const e=MZ().th.find(x=>x.pid===p.id&&x.dir==='in');if(e)e.fee=p.fee||e.fee;const w=S.mx.z.win;if(w){const x=w.in.find(y=>y.n===p.n);if(x)x.fee=p.fee||x.fee}}}
{const _s=mxSold;mxSold=function(p,fee,club,of){const fav=isCadre(p)||(p.stT||0)>=40||(S.vst&&S.vst.capt===p.id);_s(p,fee,club,of);mzTh('out',p,fee,club,'vente');
  if(fav){S.pop=cl(S.pop-RI(2,4),5,100);if(S.ven)S.ven.ultra.mood=cl(S.ven.ultra.mood-7,0,100);news(`Colère des supporters après le départ de ${p.n} : banderoles hostiles et sifflets annoncés au prochain match.`)}}}
// ----- budget du mercato et suivi de la fenêtre -----
{const _o=cashOut;cashOut=function(cat,v){_o(cat,v);const Z=S.mx&&S.mx.z;if(Z&&Z.win&&['Achats de joueurs','Frais de prêt','Primes à la signature','Commissions d’agents'].includes(cat)){Z.win.spent+=v;mzBudChk()}}}
{const _i=cashIn;cashIn=function(cat,v){_i(cat,v);const Z=S.mx&&S.mx.z;if(Z&&Z.win&&cat==='Ventes de joueurs')Z.win.earned+=v}}
const mzTrB=()=>{const Z=MZ(),W=Z.win;return W?Math.round(W.E*Z.bud/100):0};
const mzAvail=()=>{const W=MZ().win;return W?mzTrB()+W.earned*.5-W.spent:0};
const mzCap=()=>{const Z=MZ(),W=Z.win;return W?Math.round((W.wb0+W.E*(100-Z.bud)/100/144)/50)*50:0};
function mzBudChk(){const W=MZ().win;if(!W||W.ov||mzAvail()>=0)return;W.ov=1;const B=BRD();B.conf=cl(B.conf-5,0,100);news(`Le conseil d’administration désapprouve : le budget transferts de la fenêtre est dépassé (${eur(W.spent)} dépensés). Confiance en baisse.`)}
function mzWageChk(){const W=MZ().win;if(!W||W.ow)return;const cap=mzCap();if(wbill()>cap){W.ow=1;const B=BRD();B.conf=cl(B.conf-4,0,100);news(`Le conseil d’administration désapprouve : la masse salariale (${eur(wbill())} / sem.) dépasse le plafond fixé (${eur(cap)} / sem.).`)}}
function mzOpen(){const Z=MZ(),E=rnd(Math.max(0,S.money)*.7),wi=isWinter();Z.win={lbl:wi?'Hiver '+(S.year+1):'Été '+S.year,E,ovr0:teamAvg(),wb0:wbill(),spent:0,earned:0,in:[],out:[],ov:0,ow:0};Z.obj=mzObjs();
  news(`Mercato : le conseil d’administration fixe l’enveloppe de la fenêtre à ${eur(E)} (${Z.bud} % pour les indemnités, le reste pour les salaires) et vous confie deux objectifs : ${Z.obj.map(o=>o.lab.toLowerCase()).join(' ; ')}.`)}
function mzObjs(){const need=mzNeeds()[0],L=[{k:'young',pos:need.pos,lab:`Recruter un joueur au poste ${POSN[need.pos].toLowerCase()} de moins de 23 ans`}],sv=rnd(Math.max(3e5,S.squad.reduce((a,p)=>a+(p.loan?0:pval(p)),0)*.06)),ta=Math.round(teamAvg()+3);
  L.push(pick([{k:'sell',amt:sv,lab:`Vendre pour au moins ${eur(sv)}`},{k:'wage',lab:'Baisser la masse salariale de 10 %'},{k:'star',ovr:ta,lab:`Recruter un joueur noté au moins ${ta}`},{k:'net',lab:'Finir la fenêtre avec plus de ventes que d’achats'}]));return L}
function mzObjOk(o,W){return o.k==='young'?W.in.some(x=>x.pos===o.pos&&x.age<23):o.k==='sell'?W.earned>=o.amt:o.k==='wage'?wbill()<=W.wb0*.9:o.k==='star'?W.in.some(x=>x.ovr>=o.ovr):W.earned>=W.spent&&W.out.length>0}
const MZPR={A:['Un mercato de maître : chaque recrue a un sens.','Le président a frappé fort et juste.'],B:['Un mercato solide, sans fausse note.','Des choix cohérents, l’équipe sort renforcée.'],C:['Un mercato correct, sans plus.','Peu de risques pris, peu de surprises.'],D:['Un mercato décevant : l’effectif reste fragile.','Les supporters attendaient davantage.'],E:['Des choix incompréhensibles et un budget mal utilisé.','L’équipe sort affaiblie de cette fenêtre.'],F:['Un mercato catastrophique : la colère gronde.','Le club a bradé son effectif sans le remplacer.']};
function mzClose(){const Z=MZ(),W=Z.win;Z.win=null;S.squad.forEach(p=>delete p.rcW);const d=teamAvg()-W.ovr0,net=W.earned-W.spent,E=Math.max(W.E,5e5),ob=Z.obj.map(o=>({lab:o.lab,ok:mzObjOk(o,W)}));Z.obj=[];
  let sc=55+d*10+cl(net/E*15,-20,15)-(W.ov?15:0)-(W.ow?8:0)+ob.filter(o=>o.ok).length*6-ob.filter(o=>!o.ok).length*3;if(!W.in.length&&!W.out.length)sc=50;sc=cl(sc,0,100);
  const g=sc>=80?'A':sc>=66?'B':sc>=52?'C':sc>=40?'D':sc>=28?'E':'F',eff={A:3,B:1.5,C:0,D:-1,E:-2,F:-3}[g];S.pop=cl(S.pop+eff,5,100);if(S.ven)S.ven.ultra.mood=cl(S.ven.ultra.mood+eff*2,0,100);
  const B=BRD();ob.forEach(o=>B.conf=cl(B.conf+(o.ok?4:-2),0,100));
  Z.grades.unshift({lbl:W.lbl,g,sc:Math.round(sc),d:Math.round(d*10)/10,spent:W.spent,earned:W.earned,in:W.in,out:W.out,ob,pr:pick(MZPR[g]),md:pick(MEDIA)});Z.grades=Z.grades.slice(0,12);
  news(`Bilan du mercato (${W.lbl}) : la presse lui attribue la note ${g}.`);if(!S.modal)S.modal={type:'mzgrade',i:0}}
// ----- besoins de l'effectif -----
function mzNeeds(){const C=ME(),m=lgMean(C.c,C.d),own=S.squad.filter(p=>!p.gone),T={G:[2,1],D:[7,4],M:[7,4],A:[5,2]};
  return Object.entries(T).map(([pos,[n,k]])=>{const L=own.filter(p=>p.pos===pos).sort((a,b)=>b.ovr-a.ovr),top=L.slice(0,k),avg=top.length?top.reduce((a,p)=>a+p.ovr,0)/top.length:40,old=L.filter(p=>p.age>=31).length,end=L.filter(p=>p.ct===1&&!p.loan).length,lo=L.filter(p=>p.loan).length;
    const pr=Math.max(0,n-L.length)*14+(m-avg)*4+old*6+end*7+lo*4+(top.length<k?30:0);return {pos,n:L.length,want:n,avg:Math.round(avg),old,end,lo,pr:Math.round(pr)}}).sort((a,b)=>b.pr-a.pr)}
// ----- clauses libératoires -----
function mzRc(id){const p=S.squad.find(x=>x.id===id);if(!p||!p.rc)return;const c=p.w*6;if(p.hap<50){toast(`${p.n} refuse : il n’est pas assez heureux au club pour s’engager davantage.`);return}if(!pay(c,'Primes à la signature'))return;
  p.rc=rnd(pval(p)*2.2);p.hap=Math.max(0,p.hap-3);news(`${p.n} accepte une clause libératoire revalorisée à ${eur(p.rc)} contre une prime de ${eur(c)}.`)}
// ----- enchères pour nos joueurs -----
{const _s=sellOffer;sellOffer=function(p,amt,spont){const n0=S.offers.length;_s(p,amt,spont);if(S.offers.length===n0)return;const o=S.offers[S.offers.length-1];
  if(S.offers.some(x=>x!==o&&x.pid===p.id&&x.auc)||pval(p)<8e5||Math.random()>=.35)return;o.auc=1;const k=RI(1,2);
  for(let i=0;i<k;i++){const c=clubPick(p.ovr-2,p.ovr+16);if(c===o.club||S.offers.some(x=>x.pid===p.id&&x.club===c))continue;S.offers.splice(S.offers.indexOf(o),0,{id:S.uid++,pid:p.id,club:c,amt:rnd(o.amt*R(.93,1.06)),exp:o.exp+1,neg:0,spont:o.spont,auc:1})}
  if(S.offers.filter(x=>x.pid===p.id&&x.auc).length>1){news(`Enchères pour ${p.n} : plusieurs clubs se positionnent, les offres vont monter.`);toast(`Enchères ouvertes pour ${p.n}`)}}}
const mzAucG=()=>{const G={};S.offers.filter(o=>o.auc).forEach(o=>(G[o.pid]=G[o.pid]||[]).push(o));return Object.entries(G).filter(([,L])=>L.length>1)};
function mzAuc(){mzAucG().forEach(([pid,L])=>{const p=S.squad.find(x=>x.id===+pid);if(!p)return;const best=L.reduce((a,b)=>b.amt>a.amt?b:a),cap=pval(p)*1.7;let up=null;
  L.forEach(x=>{if(x===best)return;const r=Math.random();if(r<.4){const nb=rnd(best.amt*R(1.03,1.09));if(nb<=cap){x.amt=nb;x.exp=Math.max(x.exp,2);up=x}}else if(r>.93)x.exp=0});
  if(up)news(`Enchères pour ${p.n} : ${cname(up.club)} relance à ${eur(up.amt)}.`)})}
function mzAucPush(pid){const L=S.offers.filter(o=>o.auc&&o.pid===pid);const p=S.squad.find(x=>x.id===pid);if(!p||!L.length||L.some(o=>o.push))return;const cap=pval(p)*1.8,t=[];
  L.forEach(o=>{o.push=1;const r=Math.random();const nb=rnd(o.amt*R(1.04,1.1));if(r<.5&&nb<=Math.max(cap,o.amt*1.05)){o.amt=nb;t.push(`${cname(o.club)} monte à ${eur(o.amt)}`)}else if(r<.8)t.push(`${cname(o.club)} maintient son offre`);else{o.exp=0;t.push(`${cname(o.club)} se retire`)}});
  S.offers=S.offers.filter(o=>o.exp>0);news(`Vous faites monter les enchères pour ${p.n} : ${t.join(', ')}.`)}
// ----- essais, joueurs libres, vétérans -----
function mzTrial(id){const p=byId(S.market,id);if(!p||p.club!=null||p.pre||p.trial||p.trialOk)return;if(!pay(5000,'Recrutement (scouting)'))return;p.trial=S.day+7;p.fol=1;toast(`${p.n} rejoint l’entraînement à l’essai pour une semaine.`)}
function mzVets(){const C=ME(),m=lgMean(C.c,C.d),L=[];for(let i=0;i<4;i++){const age=RI(31,35),ovr=cl(Math.round(m+RI(2,9)),40,90),p=mkP(pick(['G','D','D','M','M','A']),ovr,age,ovr);
    p.club=null;p.ct=0;p.ask=0;p.tries=0;p.vet=1;p.src='Vétéran libre';mxP(p);p.pers='lead';p.frag=0;p.kn=2;p.fol=1;mxEst(p);S.market.push(p);L.push(p)}
  news(`Fin de saison : ${L.length} joueurs expérimentés se retrouvent libres (${L.map(p=>p.n+', '+p.age+' ans').join(' ; ')}). Ils sont dans Mercato, Libres et essais.`)}
// ----- réseau : antennes à l'étranger et club partenaire -----
const ANT=[['afr','Afrique de l’Ouest',200e3,['Moussa','Ibrahima','Kwame','Seydou','Abdoulaye','Yaya','Cheikh','Kofi'],['Diarra','Mensah','Traoré','Koné','Bamba','Ouattara','Sarr','Boateng']],
 ['sam','Amérique du Sud',280e3,['Matías','Thiago','Facundo','Joaquín','Lucas','Gabriel','Nicolás','Rodrigo'],['Fernández','Silva','Acosta','Ramírez','Pereira','Gómez','Correa','Duarte']],
 ['sca','Scandinavie',160e3,['Erik','Mads','Oskar','Henrik','Lars','Jonas','Emil','Viktor'],['Andersen','Lindqvist','Halvorsen','Nyström','Berg','Johansen','Dahl','Eriksson']],
 ['est','Europe de l’Est',140e3,['Luka','Marko','Andrei','Pavel','Bogdan','Dmytro','Nikola','Tomasz'],['Petrović','Ionescu','Kowalski','Novak','Horvat','Popescu','Kovalenko','Dimitrov']],
 ['asi','Asie',180e3,['Kaito','Min-jun','Haruto','Ji-ho','Ren','Seung-woo','Daiki','Hyun'],['Tanaka','Kim','Watanabe','Park','Suzuki','Lee','Yamamoto','Choi']],
 ['nam','Amérique du Nord',220e3,['Tyler','Brandon','Diego','Ethan','Jordan','Malik','Caleb','Owen'],['Johnson','Reyna','Miller','Davis','Mendez','Brooks','Carter','Hughes']]];
const ANTN=Object.fromEntries(ANT.map(a=>[a[0],a]));
function mzAnt(k){const Z=MZ(),a=ANTN[k];if(!a||Z.ant[k])return;if(!pay(a[2],'Recrutement (scouting)'))return;Z.ant[k]={since:seasonLbl(),found:0};news(`Ouverture d’une antenne de recrutement : ${a[1]}. Premiers rapports dans les semaines à venir.`)}
function mzAntX(k){const Z=MZ();if(!Z.ant[k])return;delete Z.ant[k];news(`L’antenne de recrutement ${ANTN[k][1]} ferme ses portes.`)}
function mzAntFind(k){const a=ANTN[k],C=ME(),m=lgMean(C.c,C.d),age=RI(17,23),ovr=cl(Math.round(m-RI(4,10)+(S.staff.scout.r-50)*.1+gauss()*3),40,85),p=mkP(pick(['G','D','D','M','M','A','A']),ovr,age,ovr+RI(6,22));
  p.n=pick(a[3])+' '+pick(a[4]);p.club=null;p.ct=0;p.ask=0;p.tries=0;p.indem=Math.max(2e4,rnd(pval({...p,ct:3})*R(.15,.3)));p.src='Antenne '+a[1];mxP(p);p.kn=1;p.fol=1;mxEst(p);S.market.push(p);MZ().ant[k].found++;
  news(`Antenne ${a[1]} : ${p.n} (${POSN[p.pos].toLowerCase()}, ${age} ans), libre de tout contrat européen, potentiel estimé ${p.lo}–${p.hi}. Indemnité de formation : ${eur(p.indem)}.`)}
function mzPcand(){const Z=MZ(),me=ME().s;if(!Z.pc||!Z.pc.every(i=>S.clubs[i])){const L=allIds().filter(i=>S.clubs[i].s<=me-5&&S.clubs[i].s>=me-25).sort(()=>Math.random()-.5);Z.pc=L.slice(0,5)}return Z.pc}
function mzPart(c){const Z=MZ();if(Z.part||!S.clubs[c])return;if(!pay(120e3,'Recrutement (scouting)'))return;Z.part={club:c,since:seasonLbl(),wk:0,got:0};news(`Partenariat signé avec ${cname(c)} : vos jeunes y seront prêtés en priorité et ses meilleurs espoirs vous seront proposés d’abord.`)}
function mzPartX(){const Z=MZ();if(!Z.part)return;news(`Fin du partenariat avec ${cname(Z.part.club)}.`);Z.part=null}
{const _l=loanProps;loanProps=function(p){const out=_l(p),Z=S.mx&&S.mx.z;if(Z&&Z.part&&S.clubs[Z.part.club]&&out.length)out[out.length-1]={club:Z.part.club,pt:.85,share:.35,fee:0,opt:null,rec:true,pen:0,dur:'S'};return out}}
// ----- rumeurs à traiter -----
function mzRqNew(){const Z=MZ(),md=pick(MEDIA),r=Math.random();let it=null;
  if(r<.45){const c=S.squad.filter(p=>!p.loan&&!p.gone&&pval(p)>3e5).sort((a,b)=>pval(b)-pval(a)).slice(0,6);if(c.length){const p=pick(c),cb=clubPick(p.ovr+2,94);it={k:'own',pid:p.id,club:cb,t:`${cname(cb)} serait prêt à tout pour recruter ${p.n}.`}}}
  else if(r<.8&&winOpen()){const f=S.market.filter(p=>p.club!=null&&!p.pre),L=f.filter(p=>p.fol);const p=L.length?pick(L):f.length?pick(f):null;if(p)it={k:'tgt',pid:p.id,t:`${cname(S.me)} aurait formulé une offre pour ${p.n} (${cname(p.club)}).`}}
  if(!it)it={k:'fake',v:RI(0,2),t:['Le président s’apprêterait à vendre le club à un fonds étranger.','L’entraîneur aurait déjà un accord avec un autre club.','Le club serait au bord de la faillite.'][RI(0,2)]};
  it.id=S.uid++;it.md=md;it.exp=S.day+7;Z.rq.unshift(it);Z.rq=Z.rq.slice(0,4);news(`Rumeur (${md}) : ${it.t} À vous de réagir (Mercato, Actualité).`)}
function mzRqDo(v){const [id,c]=String(v).split(':').map(Number),Z=MZ(),it=Z.rq.find(x=>x.id===id);if(!it)return;Z.rq=Z.rq.filter(x=>x!==it);
  if(it.k==='own'){const p=S.squad.find(x=>x.id===it.pid);if(!p)return;mxP(p);
    if(c===0){p.hap=Math.max(0,p.hap-(p.pers==='amb'?10:3));S.pop=cl(S.pop+1,5,100);news(`Vous démentez : ${p.n} n’est pas à vendre. Les supporters apprécient${p.pers==='amb'?', le joueur beaucoup moins':''}.`)}
    else if(c===1){if(!winOpen()){toast('Fenêtre fermée : aucun club ne peut faire d’offre maintenant.');p.rumC=it.club;return}sellOffer(p,pval(p)*R(1.1,1.4),1);S.offers[S.offers.length-1].club=it.club;p.hap=Math.min(100,p.hap+5);if(S.ven)S.ven.ultra.mood=cl(S.ven.ultra.mood-4,0,100);news(`Vous confirmez des contacts avec ${cname(it.club)} pour ${p.n} : une offre arrive.`)}
    else{p.rumC=it.club;news(`Vous laissez courir la rumeur autour de ${p.n}.`)}}
  else if(it.k==='tgt'){const p=byId(S.market,it.pid);if(!p)return;
    if(c===0)news(`Vous démentez tout intérêt pour ${p.n} : le dossier reste discret.`);
    else if(c===1){p.ask=rnd(p.ask*1.08);p.lik=1;news(`Vous confirmez votre intérêt pour ${p.n} : son club fait monter le prix, mais le joueur est flatté et se montrera moins exigeant.`)}
    else{p.ask=rnd(p.ask*1.04);if(p.riv==null&&Math.random()<.3){p.riv=clubPick(ME().s-2,94);p.rivT=RI(6,12);news(`La rumeur attire ${cname(p.riv)} sur la piste de ${p.n}.`)}else news(`La rumeur fait légèrement monter le prix de ${p.n}.`)}}
  else{const B=BRD();if(c===0){B.conf=cl(B.conf+1,0,100);S.pop=cl(S.pop+1,5,100);news('Vous démentez fermement la rumeur. Les actionnaires sont rassurés.')}else{B.conf=cl(B.conf-2,0,100);if(it.v===1)S.team.mor=cl(S.team.mor-2,0,100);news('Vous laissez courir la rumeur : le doute s’installe.')}}}
// ----- dossier de suivi -----
function mzTrack(){const C=ME(),m=lgMean(C.c,C.d),dt=S.cal[S.day].date;S.market.filter(p=>p.fol).forEach(p=>{
  if(p.age<24&&p.ovr<p.pot&&Math.random()<.12){p.ovr++;if(p.club!=null&&p.ask)p.ask=rnd(p.ask*1.05)}
  p.fm=(p.fm||[]).concat([cl(Math.round((6.4+(p.ovr-m)/12+gauss()*.7)*10)/10,4,10)]).slice(-6);
  p.trk=(p.trk||[]).concat([{d:dt,ovr:p.ovr,v:p.club==null?pval(p):p.ask,riv:p.riv!=null?cname(p.riv):''}]).slice(-16)})}
// ----- comparateur -----
const mzFind=id=>S.squad.find(x=>String(x.id)===String(id))||byId(S.market,id)||byId(S.lmkt,id);
function mzCmp(id,del){const Z=MZ();id=+id;if(del||Z.cmp.includes(id)){Z.cmp=Z.cmp.filter(x=>x!==id);return}const p=mzFind(id);if(!p)return;Z.cmp.push(id);if(Z.cmp.length>3)Z.cmp.shift();toast(`${p.n} ajouté au comparateur (${Z.cmp.length}/3).`)}
// ----- visite médicale, signature éclair, demandes de départ -----
{const _s=ctSign;ctSign=function(p,M){
  if(['buy','free','pre','opt'].includes(M.mode)&&!M.med){M.med=1;mxP(p);if(p.frag&&!p.fragK&&!p.trialOk){S.modal={type:'mzmed',M,pid:p.id};return}toast('Visite médicale : rien à signaler.')}
  if(M.mode==='free'&&p.indem&&S.money<p.indem){toast('Trésorerie insuffisante pour l’indemnité de formation.');return}
  const req=p.req,ind=M.mode==='free'?p.indem:0;_s(p,M);
  if(ind){cashOut('Achats de joueurs',ind);p.fee=ind;p.bk=ind;delete p.indem;const e=MZ().th.find(x=>x.pid===p.id&&x.dir==='in');if(e){e.fee=ind;e.k='formation'}const W=MZ().win;if(W){const x=W.in.find(y=>y.n===p.n);if(x)x.fee=ind}}
  if(M.mode==='pre')mzTh('in',p,0,p.from,'pré-contrat');
  if(M.mode==='ext'&&req){delete p.req;delete p.reqWhy;p.hap=Math.max(p.hap,70);news(`${p.n} retire sa demande de transfert après sa revalorisation.`)}}}
{const _o=ctOpen;ctOpen=function(p,mode,fee){_o(p,mode,fee);if(mode==='free'&&p.indem&&S.modal&&S.modal.type==='contract')S.modal.fee=p.indem}}
function mzMedDo(k){const Z=S.modal;if(!Z||Z.type!=='mzmed')return;const M=Z.M,p=ctPlayer(M);if(!p){S.modal=null;return}
  if(k==='ok'){p.fragK=1;S.modal=M;ctSign(p,M);return}
  if(k==='no'){S.modal=M;ctAbandon(false);news(`Vous renoncez à ${p.n} après la visite médicale.`);return}
  if(k==='neg'&&M.mode==='buy'&&M.fee>0&&!Z.neg){Z.neg=1;if(Math.random()<.65){M.fee=rnd(M.fee*.85);p.agreed=M.fee;if(p.deal)p.deal.now=M.fee;Z.msg=`${cname(p.club)} accepte de baisser l’indemnité à ${eur(M.fee)} au vu des examens.`}else Z.msg=`${cname(p.club)} refuse toute baisse : c’est à prendre ou à laisser.`}}
{const _d=ddayOpen;ddayOpen=function(){_d();const C=ME(),m=lgMean(C.c,C.d),age=RI(25,30),ovr=cl(Math.round(m+RI(3,7)),40,92),p=mkP(pick(['D','M','A','A']),ovr,age,ovr);
  p.club=clubPick(ovr-4,ovr+6);p.ask=rnd(pval(p)*R(.55,.65));p.tries=0;p.snap=1;p.urg=1;p.src='Coup de dernière minute';mxP(p);p.frag=0;scoutEst(p);S.market.push(p);if(S.modal&&S.modal.type==='dday')S.modal.snap=p.id}}
function mzSnap(){const M=S.modal,p=M&&byId(S.market,M.snap);if(!p)return;if(!winOpen()||S.ban){toast('Signature impossible.');return}if(S.squad.length>=65){toast('Effectif complet : 65 joueurs maximum.');return}
  const fee=p.ask,ag=rnd(fee*.1);if(S.money<fee+ag){toast('Trésorerie insuffisante.');return}const from=p.club;S.market=S.market.filter(x=>x!==p);
  cashOut('Achats de joueurs',fee);cashOut('Commissions d’agents',ag);p.w=Math.round(wageFor(p)*1.15/50)*50;p.ct=2;signP(p,fee);mxP(p);p.hap=75;p.pl=.6;mxRecord('buy',fee,p,from);
  news(`Coup de dernière minute : ${p.n} signe pour ${eur(fee)} en provenance de ${cname(from)}, deux ans de contrat à ${eur(p.w)} par semaine.`);S.modal=signWelcome(p,'buy',fee,from)}
// ----- prêts avec obligation d'achat -----
{const _l=mkLoans;mkLoans=function(n){const k=S.lmkt.length;_l(n);S.lmkt.slice(k).forEach(p=>{if(p.opt&&Math.random()<.4){p.obl={amt:rnd(p.opt*.92),need:RI(12,20)};p.opt=null;p.lfee=rnd(p.lfee*.5)}})}}
{const _b=borrow;borrow=function(pid){const p=S.lmkt.find(x=>x.id===pid),ob=p&&p.obl;_b(pid);const q=S.squad.find(x=>x.id===pid);if(q&&q.loan&&!q.loan.seen){q.loan.seen=1;if(ob){q.loan.obl=ob;q.loan.apps=0;delete q.obl}mzTh('in',q,q.loan.fee0||0,q.loan.club,'prêt');mzWageChk()}}}
{const _m=mxMatch;mxMatch=function(sel){_m(sel);sel.forEach(p=>{if(p&&p.loan&&p.loan.obl)p.loan.apps=(p.loan.apps||0)+1})}}
{const _t=trSeasonEnd;trSeasonEnd=function(){const Z=MZ();
  S.squad.filter(p=>p.loan&&p.loan.obl).forEach(p=>{const o=p.loan.obl,club=p.loan.club,a=p.loan.apps||0;if(a>=o.need){cashOut('Achats de joueurs',o.amt);delete p.loan;p.ct=4;p.ct0=3;p.fee=o.amt;p.bk=o.amt;mzTh('in',p,o.amt,club,'obligation d’achat');news(`${p.n} a joué ${a} matchs : l’obligation d’achat se déclenche, ${eur(o.amt)} versés à ${cname(club)}. Il signe pour trois saisons.`)}
    else news(`Obligation d’achat de ${p.n} non déclenchée (${a}/${o.need} matchs) : il retourne à ${cname(club)}.`)});
  _t();Z.pc=null;if(Z.part){if(S.money>=120e3){cashOut('Recrutement (scouting)',120e3);news(`Partenariat avec ${cname(Z.part.club)} reconduit pour une saison (${eur(120e3)}).`)}else{news(`Faute de trésorerie, le partenariat avec ${cname(Z.part.club)} prend fin.`);Z.part=null}}}}
// ----- branchements quotidiens et hebdomadaires -----
{const _t=trDaily;trDaily=function(){_t();const Z=MZ(),dt=S.cal[S.day].date,mo=+dt.slice(5,7),j=+dt.slice(8),o=winOpen();
  if(o&&!Z.win)mzOpen();else if(!o&&Z.win)mzClose();if(o)mzAuc();if(mo===6&&j===1)mzVets()}}
{const _w=mxWeek;mxWeek=function(){_w();const Z=MZ(),C=ME(),m=lgMean(C.c,C.d);
  S.market.filter(p=>p.trial&&S.day>=p.trial).forEach(p=>{delete p.trial;mxP(p);p.trialOk=1;p.kn=3;p.fragK=1;p.lo=p.hi=p.pot;news(`Fin de l’essai de ${p.n} : potentiel réel ${p.pot}, caractère ${PERS[p.pers].toLowerCase()}, priorité : ${PRF[p.prf].toLowerCase()}${p.frag?'. Attention : physique fragile':''}. Il a apprécié l’accueil et se montrera moins exigeant.`)});
  for(const k in Z.ant){const a=ANTN[k];if(!a){delete Z.ant[k];continue}cashOut('Recrutement (scouting)',Math.round(a[2]*.015/100)*100);if(Math.random()<.3&&S.market.filter(p=>p.src&&p.src.startsWith('Antenne')).length<8)mzAntFind(k)}
  if(Z.part&&S.clubs[Z.part.club]&&++Z.part.wk%4===0){const age=RI(17,19),ovr=cl(Math.round(m-RI(8,14)+gauss()*2),40,80),p=mkP(pick(['D','M','M','A','A','G']),ovr,age,ovr+RI(10,24));
    p.club=Z.part.club;p.ask=rnd(pval(p)*.6);p.tries=0;p.src='Club partenaire';mxP(p);p.kn=2;p.fol=1;mxEst(p);S.market.push(p);Z.part.got++;news(`${cname(Z.part.club)} vous propose en priorité ${p.n} (${age} ans, potentiel estimé ${p.lo}–${p.hi}) pour ${eur(p.ask)}.`)}
  S.squad.filter(p=>p.vet).forEach(v=>{S.squad.filter(y=>y.age<=21&&y.ovr<y.pot).sort((a,b)=>(b.pot-b.ovr)-(a.pot-a.ovr)).slice(0,3).forEach(y=>grow(y,.0025))});
  S.squad.forEach(p=>{if(p.frag&&!p.inj&&!p.loan&&Math.random()<.012)injure(p,25,'à l’entraînement')});
  for(const p of S.squad){if(p.loan||p.req||p.gone||p.youth||S.tl[p.id])continue;mxP(p);let w='';
    if(p.pers==='amb'&&p.ovr>=m+7&&p.age<=29&&Math.random()<.012)w='amb';else if(p.w<wageFor(p)*.7&&Math.random()<.02)w='sal';if(!w)continue;
    p.req=1;p.reqWhy=w;p.hap=Math.max(0,p.hap-(w==='amb'?15:10));if(!S.modal)S.modal={type:'treq',pid:p.id};else news(`${p.n} demande à être transféré.`);break}
  Z.rq=Z.rq.filter(x=>x.exp>S.day);if(Math.random()<(winOpen()?.35:.1))mzRqNew();mzTrack()}}
// ----- vues -----
const mzCmpBtn=id=>`<button class="sm" data-a="cmpadd" data-v="${id}" title="Ajouter au comparateur" aria-label="Comparer">⚖</button> `;
function mzRadar(L){const ax=['Niveau','Potentiel','Jeunesse','Prix','Salaire'],C=['var(--club)','#3b82f6','#f59e0b'],R0=90,cx=130,cy=112,pt=(i,v)=>{const a=-Math.PI/2+i*2*Math.PI/5;return [cx+Math.cos(a)*R0*v,cy+Math.sin(a)*R0*v]};
  let s=`<svg viewBox="0 0 260 230" width="100%" style="max-width:340px" role="img" aria-label="Comparaison des joueurs">`;[.25,.5,.75,1].forEach(r=>{s+=`<polygon points="${ax.map((_,i)=>pt(i,r).join(',')).join(' ')}" fill="none" stroke="var(--line)"/>`});
  ax.forEach((a,i)=>{const [x,y]=pt(i,1.17);s+=`<text x="${x}" y="${y}" font-size="10" text-anchor="middle" dominant-baseline="middle" fill="var(--mut)">${a}</text>`});
  L.forEach((o,k)=>{s+=`<polygon points="${o.v.map((v,i)=>pt(i,cl(v,.04,1)).join(',')).join(' ')}" fill="${C[k]}" fill-opacity=".18" stroke="${C[k]}" stroke-width="2"/>`});return s+'</svg>'}
function mzCmpView(){const Z=MZ(),L=Z.cmp.map(mzFind).filter(Boolean);Z.cmp=L.map(p=>p.id);const C=['var(--club)','#3b82f6','#f59e0b'];
  const sel=`<label for="mzcs">Ajouter un joueur de votre effectif</label> <select id="mzcs" data-in="mzcmpsq"><option value="">Choisir…</option>${S.squad.filter(p=>!Z.cmp.includes(p.id)).sort((a,b)=>b.ovr-a.ovr).map(p=>`<option value="${p.id}">${esc(p.n)} (${p.pos}, ${p.ovr})</option>`).join('')}</select>`;
  if(!L.length)return `<p class="mut">Ajoutez jusqu’à trois joueurs avec le bouton ⚖ dans les listes du mercato (Transferts, Recherche, Joueurs suivis, Prêts, Libres) ou depuis votre effectif ci-dessous.</p><div class="card">${sel}</div>`;
  const D=L.map(p=>{const own=S.squad.includes(p),est=own?p.pot:Math.round(((p.lo??p.pot)+(p.hi??p.pot))/2),cost=own?pval(p):p.loan?0:p.lfee!=null?p.lfee:p.club==null?(p.indem||0):p.ask||pval(p),w=own?psal(p):p.lfee!=null?Math.round(p.w*p.share):Math.round(wageFor(p)*1.1*mzPf(p,p.club==null?'free':'buy')/50)*50;mxP(p);return {p,own,est,cost,w}});
  const mc=Math.max(...D.map(d=>d.cost),1),mw=Math.max(...D.map(d=>d.w),1);D.forEach(d=>{d.v=[(d.p.ovr-40)/55,(d.est-40)/55,(35-d.p.age)/18,1-d.cost/mc*.85,1-d.w/mw*.85];d.s=(d.p.ovr*2+d.est)/3-4*Math.log10(1+d.cost/1e5)});
  const best=D.reduce((a,b)=>b.s>a.s?b:a),strong=D.reduce((a,b)=>b.p.ovr>a.p.ovr?b:a),kn=d=>d.own||(d.p.kn||0)>=2;
  const row=(lab,f)=>`<tr><th style="text-align:left">${lab}</th>${D.map(d=>`<td>${f(d)}</td>`).join('')}</tr>`;
  return `<div class="grid"><div class="card" style="align-items:center">${mzRadar(D)}<div class="mzleg">${D.map((d,k)=>`<span><i style="background:${C[k]}"></i>${esc(d.p.n)}</span>`).join('')}</div></div>
   <div class="card"><h3>L’avis du recruteur</h3><p>${D.length>1?`Meilleur rapport qualité-prix : <b>${esc(best.p.n)}</b>.${strong!==best?` Le plus fort aujourd’hui : <b>${esc(strong.p.n)}</b>, mais pour ${eur(strong.cost)}.`:' C’est aussi le plus fort aujourd’hui.'}`:`Ajoutez un deuxième joueur pour comparer.`}</p><div class="mut">Les estimations dépendent de la note du recruteur et du nombre d’observations.</div>${sel}</div></div>
   <div class="scroll" style="margin-top:14px"><table><thead><tr><th></th>${D.map((d,k)=>`<th style="text-align:left"><span style="color:${C[k]}">●</span> ${esc(d.p.n)} <button class="sm" data-a="cmpdel" data-v="${d.p.id}" aria-label="Retirer">✕</button></th>`).join('')}</tr></thead><tbody>
   ${row('Club',d=>d.own?'<b>Votre effectif</b>':esc(clubTag(d.p.club)))}${row('Poste',d=>`<span class="pos ${d.p.pos}">${d.p.pos}</span> ${POSN[d.p.pos]}`)}${row('Âge',d=>d.p.age+' ans')}${row('Note',d=>`<b>${d.p.ovr}</b>`)}
   ${row('Potentiel',d=>d.own?d.p.pot:(d.p.lo===d.p.hi?d.p.lo:d.p.lo+'–'+d.p.hi))}${row('Valeur',d=>eur(pval(d.p)))}${row(D.some(d=>!d.own)?'Coût d’acquisition':'Valeur',d=>d.own?'—':eur(d.cost))}${row('Salaire / sem',d=>(d.own?'':'≈ ')+eur(d.w))}
   ${row('Contrat',d=>d.own?d.p.ct+' an'+(d.p.ct>1?'s':''):d.p.club==null?'libre':'—')}${row('Caractère',d=>kn(d)?PERS[d.p.pers]:'<span class="mut">inconnu</span>')}${row('Priorité',d=>d.own||(d.p.kn||0)>=1?PRF[d.p.prf]:'<span class="mut">inconnue</span>')}
   ${row('Physique',d=>d.p.fragK&&d.p.frag?'<span style="color:#dc2626">fragile</span>':d.own||d.p.trialOk?'solide':'<span class="mut">à vérifier</span>')}${row('Forme récente',d=>d.p.fm&&d.p.fm.length?d.p.fm.slice(-3).map(x=>`<span class="nt ${ntC(x)}">${x.toFixed(1)}</span>`).join(' '):'<span class="mut">—</span>')}
   </tbody></table></div>`}
function mzPlanView(){const Z=MZ(),W=Z.win,N=mzNeeds(),lab=pr=>pr>=40?'<span class="tag r">Urgent</span>':pr>=15?'<span class="tag" style="background:#fbe3c4;color:#7a4a05">À renforcer</span>':'<span class="tag g">Correct</span>';
  const tr=mzTrB(),av=mzAvail(),cap=mzCap(),wb=wbill();let h=`<div class="grid"><div class="card"><h3>Budget du mercato</h3>
   <label for="mzbud">Répartition de l’enveloppe : <b>${Z.bud} %</b> indemnités · <b>${100-Z.bud} %</b> salaires</label><input type="range" id="mzbud" min="20" max="90" step="5" value="${Z.bud}" data-in="mzbud" style="width:100%">
   ${W?`<div class="row"><span>Enveloppe autorisée par le conseil</span><b>${eur(W.E)}</b></div><div class="row"><span>Budget indemnités (+ 50 % des ventes)</span><b>${eur(tr+W.earned*.5)}</b></div>
   <div class="row"><span>Dépensé</span><b>${eur(W.spent)}</b></div><div class="mzbar ${av<0?'o':''}"><i style="width:${cl(W.spent/Math.max(1,tr+W.earned*.5)*100,0,100)}%"></i></div><div class="row"><span>Reste</span><b style="color:${av<0?'#dc2626':'inherit'}">${eur(av)}</b></div>
   <div class="row"><span>Masse salariale / plafond</span><b style="color:${wb>cap?'#dc2626':'inherit'}">${eur(wb)} / ${eur(cap)}</b></div><div class="mzbar ${wb>cap?'o':''}"><i style="width:${cl(wb/Math.max(1,cap)*100,0,100)}%"></i></div>`
   :`<div class="mut">Fenêtre fermée. À l’ouverture, le conseil autorise jusqu’à 70 % de la trésorerie ; votre répartition fixe le budget indemnités et le plafond de masse salariale.</div>`}
   <div class="mut">Dépasser le budget ou le plafond fait baisser la confiance du conseil d’administration.</div></div>
   <div class="card"><h3>Objectifs du conseil</h3>${W&&Z.obj.length?Z.obj.map(o=>{const ok=mzObjOk(o,W);return `<div class="row"><span>${esc(o.lab)}</span>${ok?'<span class="tag g">atteint</span>':'<span class="tag">en cours</span>'}</div>`}).join('')+'<div class="mut">Chaque objectif atteint : +4 de confiance ; manqué : −2. Évalués à la clôture de la fenêtre.</div>':'<span class="mut">Les objectifs sont fixés à l’ouverture de chaque fenêtre.</span>'}</div></div>
  <h3 style="margin:16px 0 8px">Besoins par poste</h3><div class="scroll"><table><thead><tr><th>Poste</th><th class="n">Joueurs</th><th class="n">Niveau des titulaires</th><th class="n">31 ans et +</th><th class="n">Fin de contrat</th><th class="n">Prêtés chez nous</th><th>Diagnostic</th><th></th></tr></thead><tbody>
  ${N.map(n=>`<tr><td><span class="pos ${n.pos}">${n.pos}</span> ${POSN[n.pos]}</td><td class="n">${n.n} / ${n.want}</td><td class="n">${n.avg}</td><td class="n">${n.old}</td><td class="n">${n.end}</td><td class="n">${n.lo}</td><td>${lab(n.pr)}</td><td><button class="sm" data-a="mzsrch" data-v="${n.pos}" ${mxE().srch>=3?'disabled':''}>Chercher</button></td></tr>`).join('')}</tbody></table></div>
  <div class="mut">Niveau de la division ≈ ${Math.round(lgMean(ME().c,ME().d))}.</div>`;
  const need=N.filter(n=>n.pr>=15).slice(0,2),lim=W?Math.max(0,av):Infinity,picks=[];
  need.forEach(n=>S.market.filter(p=>p.pos===n.pos&&!p.gone2&&(p.club==null||p.pre||p.ask<=lim)).sort((a,b)=>(b.ovr+((b.hi||b.ovr)-b.ovr)*.3)-(a.ovr+((a.hi||a.ovr)-a.ovr)*.3)).slice(0,2).forEach(p=>picks.push(p)));
  h+=`<h3 style="margin:16px 0 8px">Recommandations du directeur sportif</h3>${need.length?mxRows(picks,'Aucune cible abordable dans vos listes pour ces postes : lancez une recherche ou envoyez le recruteur en mission.'):'<p class="mut">Effectif équilibré : aucune urgence. Pensez aux contrats qui se terminent.</p>'}`;
  const rc=S.squad.filter(p=>p.rc>0&&!p.loan);
  h+=`<h3 style="margin:16px 0 8px">Clauses libératoires</h3>${rc.length?`<div class="scroll"><table><thead><tr><th>Joueur</th><th class="n">Valeur</th><th class="n">Clause</th><th>Risque</th><th></th></tr></thead><tbody>${rc.map(p=>{const r=p.rc/pval(p);return `<tr><td>${esc(p.n)}</td><td class="n">${eur(pval(p))}</td><td class="n">${eur(p.rc)}</td><td>${p.rcW?`<span class="tag r">${esc(cname(p.rcW.club))} prêt à payer (J−${Math.max(0,p.rcW.d-S.day)})</span>`:r<=1?'<span class="tag r">élevé</span>':r<=1.3?'<span class="tag" style="background:#fbe3c4;color:#7a4a05">moyen</span>':r<=2?'<span class="tag">faible</span>':'<span class="tag g">nul</span>'}</td><td><button class="sm" data-a="mzrc" data-v="${p.id}" ${r>2||S.money<p.w*6?'disabled':''}>Revaloriser · ${eur(p.w*6)}</button></td></tr>`}).join('')}</tbody></table></div><div class="mut">Si un club paie la clause, le joueur part sans que vous puissiez refuser. Revaloriser la porte à environ 2,2 fois sa valeur (prime de six semaines de salaire ; le joueur doit être heureux au club).</div>`:'<p class="mut">Aucun joueur n’a de clause libératoire. Vous pouvez en négocier une à la signature ou à la prolongation.</p>'}`;
  const ob=S.squad.filter(p=>p.loan&&p.loan.obl);if(ob.length)h+=`<h3 style="margin:16px 0 8px">Prêts avec obligation d’achat</h3>${ob.map(p=>`<div class="row"><span>${esc(p.n)} (${esc(cname(p.loan.club))}) : achat obligatoire de ${eur(p.loan.obl.amt)} à partir de ${p.loan.obl.need} matchs</span><b>${p.loan.apps||0} / ${p.loan.obl.need}</b></div>`).join('')}`;
  return h}
function mzFreeView(){const L=S.market.filter(p=>p.club==null);const D=L.map(p=>{mxP(p);return p});
  return `<p class="mut">Joueurs sans club : ils se négocient à tout moment, même fenêtre fermée. Un essai d’une semaine (5 k€) révèle leur potentiel réel, leur caractère et leur condition physique, et les rend un peu moins exigeants. Les joueurs repérés par vos antennes à l’étranger demandent une indemnité de formation ; les vétérans libérés en juin encadrent vos jeunes.</p>
  ${D.length?`<div class="scroll"><table><thead><tr><th>Poste</th><th>Joueur</th><th class="n">Âge</th><th class="n">Note</th><th class="n">Potentiel estimé</th><th class="n">Salaire attendu</th><th class="n">Indemnité</th><th></th></tr></thead><tbody>${D.map(p=>`<tr><td><span class="pos ${p.pos}">${p.pos}</span></td><td>${esc(p.n)}${p.vet?' <span class="tag">vétéran · mentor</span>':''}${p.trialOk?' <span class="tag g">essai concluant</span>':''}${p.trial?` <span class="tag">à l’essai (J−${Math.max(0,p.trial-S.day)})</span>`:''}${p.src?`<br><span class="mut">${esc(p.src)}</span>`:''}<div style="max-width:420px">${mxReport(p)}</div></td><td class="n">${p.age}</td><td class="n"><b>${p.ovr}</b></td><td class="n">${p.lo===p.hi?p.lo:p.lo+'–'+p.hi}</td>
   <td class="n">≈ ${eur(Math.round(wageFor(p)*1.1*mzPf(p,'free')*(p.vet?1.2:1)/50)*50)}</td><td class="n">${p.indem?eur(p.indem):'—'}</td><td style="white-space:nowrap"><button class="sm" data-a="mztrial" data-v="${p.id}" ${p.trial||p.trialOk||S.money<5000?'disabled':''}>Essai · 5 k€</button> <button class="sm pri" data-a="bid" data-v="${p.id}" ${S.squad.length>=65?'disabled':''}>Négocier</button></td></tr>`).join('')}</tbody></table></div>`:'<p class="mut">Aucun joueur libre repéré pour l’instant. Les listes se renouvellent chaque semaine ; les vétérans arrivent le 1er juin.</p>'}`}
function mzNetView(){const Z=MZ(),P=Z.part;let h=`<h3 style="margin:0 0 8px">Antennes de recrutement à l’étranger</h3><p class="mut">Une antenne coûte une somme à l’ouverture puis environ 1,5 % de ce montant chaque semaine. Elle repère des jeunes libres de tout contrat européen, souvent à fort potentiel, contre une simple indemnité de formation.</p><div class="mzant">`+
  ANT.map(([k,n,c])=>{const a=Z.ant[k];return `<div class="${a?'on':''}"><b>${n}</b>${a?`<span class="mut">Ouverte depuis ${a.since} · ${a.found} joueur${a.found>1?'s':''} repéré${a.found>1?'s':''}</span><button class="sm" data-a="mzantx" data-v="${k}">Fermer l’antenne</button>`:`<span class="mut">Ouverture ${eur(c)} · ${eur(Math.round(c*.015/100)*100)} / sem.</span><button class="sm pri" data-a="mzant" data-v="${k}" ${S.money<c?'disabled':''}>Ouvrir</button>`}</div>`}).join('')+'</div>';
  h+=`<h3 style="margin:18px 0 8px">Club partenaire</h3>`;
  if(P&&S.clubs[P.club])h+=`<div class="card"><div class="row"><span>Partenaire : <b>${esc(clubTag(P.club))}</b> depuis ${P.since}</span><button class="sm" data-a="mzpartx">Mettre fin</button></div><div class="mut">Quand vous prêtez un joueur, ${esc(cname(P.club))} fait toujours une proposition avec du temps de jeu garanti. Toutes les quatre semaines, il vous propose en priorité l’un de ses espoirs à prix réduit (${P.got} proposé${P.got>1?'s':''} jusqu’ici). Coût : ${eur(120e3)} par saison.</div></div>`;
  else h+=`<p class="mut">Un accord avec un club plus modeste : vos jeunes y sont prêtés avec du temps de jeu garanti, et ses meilleurs espoirs vous sont proposés en priorité, à prix réduit. Coût : ${eur(120e3)} par saison.</p><div class="scroll"><table><thead><tr><th>Club</th><th class="n">Niveau</th><th></th></tr></thead><tbody>${mzPcand().map(i=>`<tr><td>${esc(clubTag(i))}</td><td class="n">${Math.round(S.clubs[i].s)}</td><td><button class="sm pri" data-a="mzpart" data-v="${i}" ${S.money<120e3?'disabled':''}>Signer · ${eur(120e3)}</button></td></tr>`).join('')||'<tr><td colspan="3" class="mut">Aucun club candidat.</td></tr>'}</tbody></table></div>`;
  return h}
function mzWho(e){const p=S.squad.find(x=>x.id===e.pid);if(e.dir==='in'){if(p)return `au club, note ${p.ovr}${p.ovr!==e.ovr?` (${p.ovr>e.ovr?'+':''}${p.ovr-e.ovr})`:''}`;const o=MZ().th.find(x=>x.pid===e.pid&&x.dir==='out');return o?`revendu ${eur(o.fee)} à ${esc(o.club)}`:'a quitté le club'}return `parti à ${esc(e.club)}`}
function mzBilanView(){const Z=MZ(),W=Z.win,T=Z.th;let h='';
  if(W)h+=`<div class="card tint"><h3>Fenêtre en cours · ${esc(W.lbl)}</h3><div class="row"><span>Arrivées</span><b>${W.in.length}</b></div><div class="row"><span>Départs</span><b>${W.out.length}</b></div><div class="row"><span>Dépenses / recettes</span><b>${eur(W.spent)} / ${eur(W.earned)}</b></div><div class="row"><span>Niveau moyen du onze</span><b>${(teamAvg()).toFixed(1)} (début ${W.ovr0.toFixed(1)})</b></div><div class="mut">La presse rendra sa note à la clôture.</div></div>`;
  h+=`<h3 style="margin:14px 0 8px">Notes des mercatos</h3>${Z.grades.length?`<div class="grid">${Z.grades.map((g,i)=>`<div class="card"><div class="mzrow"><div class="mzg ${g.g}">${g.g}</div><div><b>${esc(g.lbl)}</b><div class="mut">${g.in.length} arrivée${g.in.length>1?'s':''} · ${g.out.length} départ${g.out.length>1?'s':''} · solde ${sg(g.earned-g.spent)}</div><div>« ${esc(g.pr)} »</div></div></div><button class="sm" data-a="mzgr" data-v="${i}">Détails</button></div>`).join('')}</div>`:'<p class="mut">La première note sera attribuée à la clôture de la fenêtre en cours.</p>'}`;
  const ins=T.filter(e=>e.dir==='in'&&e.fee>0).sort((a,b)=>b.fee-a.fee).slice(0,5),outs=T.filter(e=>e.dir==='out').sort((a,b)=>b.fee-a.fee).slice(0,5);
  const deals=T.filter(e=>e.dir==='out').map(e=>({e,g:e.fee-e.pf,t:`acheté ${e.pf?eur(e.pf):'0 €'}, vendu ${eur(e.fee)}`})).concat(T.filter(e=>e.dir==='in'&&e.fee>0&&e.k!=='prêt').map(e=>{const p=S.squad.find(x=>x.id===e.pid);return p?{e,g:pval(p)-e.fee,t:`acheté ${eur(e.fee)}, vaut ${eur(pval(p))}`}:null}).filter(Boolean)).sort((a,b)=>b.g-a.g);
  const li=(L,f)=>L.length?L.map(f).join(''):'<span class="mut">—</span>';
  h+=`<div class="grid mzc" style="margin-top:14px"><div class="card"><h3>Achats records</h3>${li(ins,e=>`<div class="row"><span>${esc(e.n)} <span class="mut">${e.y} · de ${esc(e.club)} · ${mzWho(e)}</span></span><b>${eur(e.fee)}</b></div>`)}</div>
   <div class="card"><h3>Ventes records</h3>${li(outs,e=>`<div class="row"><span>${esc(e.n)} <span class="mut">${e.y} · ${esc(e.club)}</span></span><b>${eur(e.fee)}</b></div>`)}</div>
   <div class="card"><h3>Meilleures affaires</h3>${li(deals.filter(d=>d.g>0).slice(0,5),d=>`<div class="row"><span>${esc(d.e.n)} <span class="mut">${d.t}</span></span><b style="color:#16a34a">${sg(d.g)}</b></div>`)}</div>
   <div class="card"><h3>Pires affaires</h3>${li(deals.filter(d=>d.g<0).slice(-5).reverse(),d=>`<div class="row"><span>${esc(d.e.n)} <span class="mut">${d.t}</span></span><b style="color:#dc2626">${sg(d.g)}</b></div>`)}</div></div>`;
  h+=`<h3 style="margin:16px 0 8px">Historique des transferts du club</h3>${T.length?`<div class="scroll"><table><thead><tr><th>Date</th><th></th><th>Joueur</th><th>Club</th><th>Type</th><th class="n">Montant</th><th>Devenir</th></tr></thead><tbody>${T.slice(0,60).map(e=>`<tr><td class="mut">${e.d.slice(8)}/${e.d.slice(5,7)}/${e.d.slice(0,4)}</td><td>${e.dir==='in'?'<span class="tag g">arrivée</span>':'<span class="tag r">départ</span>'}</td><td><span class="pos ${e.pos}">${e.pos}</span> ${esc(e.n)} <span class="mut">${e.age} ans · ${e.ovr}</span></td><td class="mut">${esc(e.club)}</td><td>${esc(e.k)}</td><td class="n">${e.fee?eur(e.fee):'—'}</td><td class="mut">${mzWho(e)}</td></tr>`).join('')}</tbody></table></div>`:'<p class="mut">Les arrivées et départs du club apparaîtront ici.</p>'}`;
  return h}
function mzRqHtml(){const Z=MZ();if(!Z.rq.length)return '';return `<div class="card tint" style="margin-bottom:14px"><h3>Rumeurs à traiter</h3>${Z.rq.map(r=>`<div style="padding:6px 0;border-bottom:1px solid var(--line)"><span class="mut">${esc(r.md)} · encore ${Math.max(0,r.exp-S.day)} j</span><br>${esc(r.t)}<div class="presets" style="margin-top:6px"><button class="sm" data-a="mzrq" data-v="${r.id}:0">Démentir</button>${r.k!=='fake'?`<button class="sm" data-a="mzrq" data-v="${r.id}:1">Confirmer</button>`:''}<button class="sm" data-a="mzrq" data-v="${r.id}:2">Laisser courir</button></div></div>`).join('')}<div class="mut">Démentir rassure mais peut froisser un joueur ambitieux ; confirmer accélère les choses mais fait monter les prix ; laisser courir, c’est laisser faire le hasard.</div></div>`}
function mzAucHtml(){const G=mzAucG();if(!G.length)return '';return `<div class="card tint" style="margin-bottom:14px"><h3>Enchères en cours</h3>${G.map(([pid,L])=>{const p=S.squad.find(x=>x.id===+pid);if(!p)return '';const b=L.reduce((a,c)=>c.amt>a.amt?c:a);return `<div style="padding:6px 0"><div class="row"><span><b>${esc(p.n)}</b> · ${L.length} clubs · valeur ${eur(pval(p))}</span><b>${eur(b.amt)}</b></div><div class="mut">${L.sort((a,c)=>c.amt-a.amt).map(o=>`${esc(cname(o.club))} ${eur(o.amt)}`).join(' · ')}</div><div class="presets" style="margin-top:6px"><button class="sm pri" data-a="oacc" data-v="${b.id}">Accepter la meilleure offre (${esc(cname(b.club))})</button><button class="sm" data-a="mzauc" data-v="${p.id}" ${L.some(o=>o.push)?'disabled':''}>Faire monter les enchères</button></div></div>`}).join('')}<div class="mut">Chaque jour, les clubs peuvent relancer. Faire monter les enchères est possible une fois : certains surenchérissent, d’autres se retirent.</div></div>`}
function mzDosView(M){const p=byId(S.market,M.pid);if(!p)return null;mxP(p);const T=p.trk||[];
  return `<div class="dlg"><div class="hd"><div class="mut">Dossier de suivi</div><h2>${esc(p.n)}</h2><div class="mut">${POSN[p.pos]} · ${p.age} ans · note ${p.ovr} · ${esc(clubTag(p.club))}${p.src?' · '+esc(p.src):''}</div></div><div class="bd">
  <div>${mxReport(p)}</div>
  ${T.length>1?`<div><b>Évolution de sa cote</b>${spk(T.map(t=>t.v))}<div class="row mut"><span>${eur(T[0].v)}</span><span>${eur(T[T.length-1].v)}</span></div></div>`:'<div class="mut">Le suivi hebdomadaire de sa cote commence cette semaine.</div>'}
  <div><b>Derniers matchs</b> ${p.fm&&p.fm.length?p.fm.map(x=>`<span class="nt ${ntC(x)}">${x.toFixed(1)}</span>`).join(' '):'<span class="mut">pas encore de données</span>'}</div>
  <div><b>Concurrence</b> : ${p.riv!=null?`${esc(cname(p.riv))} est sur le coup (décision d’ici ${p.rivT} jour${p.rivT>1?'s':''})`:'aucun autre club déclaré'}</div>
  ${T.length?`<div class="scroll"><table><thead><tr><th>Semaine</th><th class="n">Note</th><th class="n">${p.club==null?'Valeur':'Prix demandé'}</th><th>Concurrence</th></tr></thead><tbody>${T.slice().reverse().map(t=>`<tr><td>${t.d.slice(8)}/${t.d.slice(5,7)}</td><td class="n">${t.ovr}</td><td class="n">${eur(t.v)}</td><td class="mut">${esc(t.riv||'—')}</td></tr>`).join('')}</tbody></table></div>`:''}
  <button data-a="cmpadd" data-v="${p.id}">Ajouter au comparateur</button><button data-a="mclose">Fermer</button></div></div>`}
function mzGradeView(M){const g=MZ().grades[M.i];if(!g)return null;const L=(A,em)=>A.length?A.map(x=>`<div class="row"><span><span class="pos ${x.pos}">${x.pos}</span> ${esc(x.n)} <span class="mut">${x.age} ans · ${x.ovr}${x.k&&x.k!=='transfert'&&x.k!=='vente'?' · '+esc(x.k):''}</span></span><b>${x.fee?eur(x.fee):'—'}</b></div>`).join(''):`<span class="mut">${em}</span>`;
  return `<div class="dlg"><div class="hd"><div class="mut">Bilan du mercato · ${esc(g.lbl)}</div><h2>La note de la presse</h2></div><div class="bd">
  <div class="mzrow"><div class="mzg ${g.g}">${g.g}</div><div><div>« ${esc(g.pr)} »</div><div class="mut">${esc(g.md)} · niveau du onze ${g.d>=0?'+':''}${g.d} · dépenses ${eur(g.spent)} · recettes ${eur(g.earned)}</div></div></div>
  <div class="grid"><div><b>Arrivées</b>${L(g.in,'Aucune')}</div><div><b>Départs</b>${L(g.out,'Aucun')}</div></div>
  ${g.ob.length?`<div><b>Objectifs du conseil</b>${g.ob.map(o=>`<div class="row"><span>${esc(o.lab)}</span>${o.ok?'<span class="tag g">atteint</span>':'<span class="tag r">manqué</span>'}</div>`).join('')}</div>`:''}
  <div class="mut">Popularité ${({A:'+3',B:'+1,5',C:'inchangée',D:'−1',E:'−2',F:'−3'})[g.g]}${g.g==='C'?'':''}.</div><button class="pri" data-a="mclose">Fermer</button></div></div>`}
function mzMedView(Z){const M=Z.M,p=ctPlayer(M);if(!p)return null;const zone=['aux ischio-jambiers','au genou','à la cheville','au dos'][p.id%4];
  return `<div class="dlg"><div class="hd"><div class="mut">Visite médicale</div><h2>Alerte sur ${esc(p.n)}</h2></div><div class="bd"><p>Les examens révèlent une fragilité ${zone}. Le staff médical prévoit des blessures plus fréquentes et plus longues que la moyenne.</p>
  ${Z.msg?`<div class="react">${esc(Z.msg)}</div>`:''}<button class="pri" data-a="mzmed" data-v="ok">Signer quand même</button>${M.mode==='buy'&&M.fee>0&&!Z.neg?`<button data-a="mzmed" data-v="neg">Demander une baisse de l’indemnité (−15 %)</button>`:''}<button data-a="mzmed" data-v="no">Renoncer au joueur</button></div></div>`}
// ----- onglets du mercato -----
const MZT=[['plan','Plan de recrutement'],['libres','Libres et essais'],['cmp','Comparateur'],['reseau','Réseau'],['bilan','Bilans et historique']];
V.mercato=(_v=>function(){const nw=MZT.some(t=>t[0]===mv),k=mv,Z=MZ();if(nw)mv='list';let h=_v.call(V);if(nw)mv=k;
  const i=h.indexOf('<div class="presets" style="margin-bottom:14px">'),j=h.indexOf('</div>',i);if(i<0||j<0)return h;
  let head=h.slice(0,j),rest=h.slice(j);if(nw){head=head.replace('class="sm pri" data-a="mv" data-v="list"','class="sm" data-a="mv" data-v="list"');rest='</div>'}
  head+=MZT.map(([a,n])=>`<button class="sm ${mv===a?'pri':''}" data-a="mv" data-v="${a}">${n}${a==='cmp'&&Z.cmp.length?' ('+Z.cmp.length+')':''}${a==='libres'&&S.market.some(p=>p.club==null)?' ('+S.market.filter(p=>p.club==null).length+')':''}</button>`).join('');
  if(nw)rest+=k==='plan'?mzPlanView():k==='libres'?mzFreeView():k==='cmp'?mzCmpView():k==='reseau'?mzNetView():mzBilanView();
  else{if(mv==='news')rest=rest.replace('</div>','</div>'+mzRqHtml());if(mv==='offers')rest=rest.replace('</div>','</div>'+mzAucHtml());
    if(mv==='loan')S.lmkt.forEach(p=>{if(p.obl)rest=rest.replace(`<td class="n">—</td><td><button class="sm pri" data-a="borrow" data-v="${p.id}"`,`<td class="n">obligation ${eur(p.obl.amt)}<br><span class="mut">dès ${p.obl.need} matchs</span></td><td><button class="sm pri" data-a="borrow" data-v="${p.id}"`)})}
  return mzDeco(head+rest)})(V.mercato);
const mzDeco=h=>h.replace(/<button class="sm pri" data-a="(bid|borrow)" data-v="(\d+)"/g,(m,a,id)=>mzCmpBtn(id)+m).replace(/(<button class="sm" data-a="mxfol" data-v="(\d+)" title="Suivre">★ Suivi<\/button>)/g,'$1 <button class="sm" data-a="mzdos" data-v="$2">Dossier</button>');
// ----- actions, champs, fenêtres -----
document.addEventListener('change',e=>{const k=e.target.dataset&&e.target.dataset.in;if(k==='mzbud'){e.stopImmediatePropagation();MZ().bud=+e.target.value;render()}else if(k==='mzcmpsq'){e.stopImmediatePropagation();if(e.target.value)mzCmp(+e.target.value);render()}},true);
{const _a=act;act=function(a,v,b){const F={cmpadd:()=>{mzCmp(v);if(S.modal&&S.modal.type==='mzdos')S.modal=null},cmpdel:()=>mzCmp(v,1),mzsrch:()=>{const X=mxE();X.f.pos=v;mxSearch();mv='search'},mzrc:()=>mzRc(+v),mztrial:()=>mzTrial(v),mzant:()=>mzAnt(v),mzantx:()=>mzAntX(v),
  mzpart:()=>mzPart(+v),mzpartx:mzPartX,mzrq:()=>mzRqDo(v),mzauc:()=>mzAucPush(+v),mzdos:()=>{S.modal={type:'mzdos',pid:v}},mzsnap:mzSnap,mzmed:()=>mzMedDo(v),mzgr:()=>{S.modal={type:'mzgrade',i:+v}},
  mztreqsal:()=>{const M=S.modal,p=M&&S.squad.find(x=>x.id===M.pid);S.modal=null;if(p)ctOpen(p,'ext',0)}}[a];if(F){F();render();return}return _a(a,v,b)}}
{const _m=modal;modal=function(){const M=S.modal;
  if(M&&(M.type==='mzgrade'||M.type==='mzmed'||M.type==='mzdos')){const h=M.type==='mzgrade'?mzGradeView(M):M.type==='mzmed'?mzMedView(M):mzDosView(M);if(!h){S.modal=null;return modal()}const ov=$('ov');ov.innerHTML=h;ov.classList.add('on');return}
  _m();if(!M)return;const ov=$('ov');
  if(M.type==='contract'){const p=ctPlayer(M),bd=ov.querySelector('.bd');if(p&&bd&&M.d&&M.d.pf){mxP(p);const f=M.d.pf,pc=Math.round(Math.abs(f-1)*100);bd.insertAdjacentHTML('afterbegin',`<div class="react">Priorité de ${esc(p.n)} : <b>${PRF[p.prf]}</b>. ${f>1.03?`Ses exigences sont ${pc} % plus élevées.`:f<.97?`Il fait un effort de ${pc} % sur ses exigences.`:'Cela ne change presque rien à ses exigences.'}${M.fee&&M.mode==='free'&&p.indem?` Indemnité de formation à verser : ${eur(p.indem)}.`:''}</div>`)}}
  if(M.type==='treq'){const p=S.squad.find(x=>x.id===M.pid);if(p&&p.reqWhy){const t=ov.querySelector('.bd p');if(t)t.textContent=p.reqWhy==='amb'?`${p.n} (${p.age} ans, note ${p.ovr}) estime avoir fait le tour du club et veut rejoindre un club plus ambitieux. Son agent a déjà été approché.`:`${p.n} (${p.age} ans, note ${p.ovr}) juge son salaire (${eur(p.w)} par semaine) indigne de son niveau : il en réclame au moins ${eur(wageFor(p))}.`;
    if(p.reqWhy==='sal'){const bt=ov.querySelector('[data-a=treq][data-v="2"]');if(bt)bt.insertAdjacentHTML('beforebegin','<button data-a="mztreqsal">Lui proposer une revalorisation</button>')}}}
  if(M.type==='dday'&&M.snap!=null){const p=byId(S.market,M.snap),bt=ov.querySelector('[data-a=mclose]');if(p&&bt){const w=Math.round(wageFor(p)*1.15/50)*50;bt.insertAdjacentHTML('beforebegin',`<div class="card tint"><h3>Coup de dernière minute</h3><div>${esc(cname(p.club))} doit vendre avant minuit : <b>${esc(p.n)}</b> (${POSN[p.pos].toLowerCase()}, ${p.age} ans, note ${p.ovr}) pour <b>${eur(p.ask)}</b>, environ 40 % sous sa valeur. Accord immédiat : contrat de deux ans à ${eur(w)} par semaine, plus 10 % de commission d’agent.</div><button class="pri" data-a="mzsnap" ${S.ban||S.squad.length>=65||S.money<p.ask*1.1?'disabled':''}>Signer immédiatement</button></div>`)}}}}

// ========== Fiche des améliorations · lot 1 (Mercato) ==========
// Événements et règles ajoutés d'après la fiche : ultimatum d'agent, club de rêve, ligues lointaines,
// retour d'un ancien, résiliation à l'amiable, mise à l'écart, prêté qui veut rester, club qui brade,
// joueurs blessés à prix réduit, rival qui vend plus cher, sponsor qui finance, déception des fans,
// club racheté par un milliardaire, recrue star chez le rival, record mondial, avis de l'adjoint.
const FX={};
const evF=(k,w,c,mk)=>evD(k,w,()=>{try{return c()}catch(e){return false}},()=>{try{return mk()}catch(e){return null}});
const fiOut=(p,amt,lab)=>{cashIn('Ventes de joueurs',amt);S.fy.profit+=amt-(p.bk||0);S.fy.sale+=amt;S.squad=S.squad.filter(x=>x!==p);delete S.tl[p.id];S.offers=S.offers.filter(o=>o.pid!==p.id);news(lab)};
const EXO=[['Al-Nasr Riyadh','Saudi Pro League'],['Al-Rayyan Doha','Qatar Stars League'],['Austin Lone Stars','MLS'],['Shanghai Harbour','Chinese Super League'],['Al-Wahda Abu Dhabi','UAE Pro League'],['Yokohama Marinos FC','J1 League']];
// 1. Ultimatum de l'agent pour un joueur suivi
evF('fiulti',3,()=>winOpen()&&S.market.some(p=>p.fol&&p.club!=null&&!p.agreed&&!p.pre),()=>{const p=pick(S.market.filter(p=>p.fol&&p.club!=null&&!p.agreed&&!p.pre));const a=agentOf(p);
  return {t:'Ultimatum de l’agent',txt:`${a}, l’agent de ${p.n} (${cname(p.club)}), vous met la pression : plusieurs clubs sont prêts à payer le prix demandé (${eur(p.ask)}). Sans offre de votre part maintenant, il emmène son joueur ailleurs.`,mid:p.id,o:[['Faire une offre au prix demandé',{fx:'ultiGo'}],['Laisser filer le joueur',{fx:'ultiLose'}]]}});
FX.ultiGo=M=>{const p=byId(S.market,M.mid);if(p)tnegOpen(p,p.ask)};
FX.ultiLose=M=>{const p=byId(S.market,M.mid);if(!p)return;S.market=S.market.filter(x=>x!==p);news(`${p.n} s’engage finalement avec un autre club.`)};
// 2. Un joueur rêve d'un club précis
evF('fireve',2,()=>S.squad.some(p=>!p.loan&&!p.dream&&p.ovr>=teamAvg()+2&&p.age<=29),()=>{const p=pick(S.squad.filter(p=>!p.loan&&!p.dream&&p.ovr>=teamAvg()+2&&p.age<=29)),c=clubPick(Math.max(ME().s+4,p.ovr),94);
  return {t:'Un joueur rêve d’un autre club',txt:`${p.n} confie à la presse que jouer un jour pour ${cname(c)} est le rêve de sa vie. Son entourage demande que le club ne bloque pas un éventuel transfert.`,pid:p.id,dc:c,o:[['Promettre de ne pas le retenir',{hap:12,fx:'dreamOk'}],['Refuser : il est sous contrat',{hap:-15,mor:1,fx:'dreamNo'}]]}});
FX.dreamOk=M=>{const p=byId(S.squad,M.pid);if(!p)return;p.dream=M.dc;if(winOpen()){S.offers.push({id:S.uid++,pid:p.id,club:M.dc,amt:rnd(pval(p)*R(1,1.2)),exp:7,neg:0});news(`${cname(M.dc)} passe à l’action : offre pour ${p.n}.`)}};
FX.dreamNo=M=>{const p=byId(S.squad,M.pid);if(p)p.dream=-1};
// 3. Ligues lointaines qui achètent les joueurs de 30 ans et plus
evF('fiexo',3,()=>winOpen()&&S.squad.length>16&&S.squad.some(p=>!p.loan&&p.age>=30&&p.ovr>=lgMean(ME().c,ME().d)-6),()=>{const p=pick(S.squad.filter(p=>!p.loan&&p.age>=30&&p.ovr>=lgMean(ME().c,ME().d)-6)),[club,lg]=pick(EXO),amt=rnd(pval(p)*R(1.4,2));
  return {t:'Offre venue de loin',txt:`${club} (${lg}) propose ${eur(amt)} pour ${p.n}, ${p.age} ans, et lui offre un salaire trois fois supérieur. Le joueur est tenté par cette dernière grosse expérience.`,pid:p.id,amt,ex:club,o:[['Accepter la vente',{fx:'exoSell'}],['Refuser',{hap:-10}]]}});
FX.exoSell=M=>{const p=byId(S.squad,M.pid);if(!p||S.squad.length<=14)return;fiOut(p,M.amt,`${p.n} part à ${M.ex} pour ${eur(M.amt)}.`)};
// 4. Retour d'un ancien joueur du club
evF('firet',2,()=>{const Z=MZ();return Z.th.some(e=>e.dir==='out'&&e.y!==seasonLbl()&&e.age<=31&&!e.back)},()=>{const Z=MZ(),L=Z.th.filter(e=>e.dir==='out'&&e.y!==seasonLbl()&&e.age<=31&&!e.back);if(!L.length)return null;const e=pick(L);e.back=1;
  const yrs=Math.max(1,S.year-(+String(e.y).slice(0,4)||S.year)),p=mkP(e.pos,cl(e.ovr+RI(-2,2),40,92),e.age+yrs,e.ovr);p.n=e.n;p.club=null;p.ct=0;p.ask=0;p.exr=1;p.src='Ancien joueur du club';p.fol=1;scoutEst(p);S.market.push(p);
  return {t:'Un ancien veut revenir',txt:`${p.n}, parti du club en ${e.y} (${e.club}), est libre. Il vous appelle : il rêve de revenir et de porter à nouveau vos couleurs. Les supporters ne l’ont pas oublié.`,mid:p.id,o:[['Discuter de son contrat',{fx:'retGo'}],['Pas cette fois',{}]]}});
FX.retGo=M=>{const p=byId(S.market,M.mid);if(p&&S.squad.length<65)ctOpen(p,'free',0)};
// 5. Résiliation de contrat à l'amiable
evF('firesil',2,()=>S.squad.length>18&&S.squad.some(p=>!p.loan&&(p.hap||65)<45&&p.ct>=2&&p.ovr<teamAvg()-3),()=>{const p=pick(S.squad.filter(p=>!p.loan&&(p.hap||65)<45&&p.ct>=2&&p.ovr<teamAvg()-3)),c=rnd(p.w*48*p.ct*.5);
  return {t:'Résiliation à l’amiable',txt:`${p.n} ne joue plus et souhaite partir. Son agent propose de résilier le contrat : le club verserait ${eur(c)}, soit la moitié des salaires restants, et économiserait le reste.`,pid:p.id,amt:c,o:[[`Résilier (${eur(c)})`,{fx:'resil'}],['Le garder',{hap:-6}]]}});
FX.resil=M=>{const p=byId(S.squad,M.pid);if(!p||S.squad.length<=14)return;if(!pay(M.amt,'Indemnités de résiliation'))return;S.squad=S.squad.filter(x=>x!==p);delete S.tl[p.id];S.offers=S.offers.filter(o=>o.pid!==p.id);news(`Contrat de ${p.n} résilié d’un commun accord.`)};
// 6. Mise à l'écart d'un joueur qui veut partir
evF('filoft',2,()=>S.squad.some(p=>p.req&&!p.loan&&!p.inj),()=>{const p=pick(S.squad.filter(p=>p.req&&!p.loan&&!p.inj));
  return {t:'Un joueur pourrit l’ambiance',txt:`${p.n}, qui veut partir, traîne des pieds à l’entraînement et critique le club en privé. Le capitaine vous demande d’agir.`,pid:p.id,o:[['L’écarter du groupe (un mois)',{hap:-20,mor:3,pop:-1,inj:28}],['Le réintégrer et calmer le jeu',{hap:10,mor:-2}],['Le mettre en vente',{fx:'loftSell'}]]}});
FX.loftSell=M=>{const p=byId(S.squad,M.pid);if(!p)return;S.tl[p.id]=rnd(pval(p)*.9);news(`${p.n} est placé sur la liste des transferts (${eur(S.tl[p.id])}).`)};
// 7. Un joueur prêté veut rester dans son club d'accueil
evF('fistay',2,()=>{const m=+S.cal[S.day].date.slice(5,7);return m>=3&&m<=5&&S.out.some(o=>o.mp>=8&&lAvg(o)>=6.6&&!o.stayAsk)},()=>{const L=S.out.filter(o=>o.mp>=8&&lAvg(o)>=6.6&&!o.stayAsk);if(!L.length)return null;const o=pick(L);o.stayAsk=1;const amt=rnd(pval(o.p)*R(.9,1.15));
  return {t:'Un prêté veut rester',txt:`${o.p.n} s’épanouit à ${cname(o.club)} (${o.mp} matchs, note ${lAvg(o).toLocaleString('fr-FR',{maximumFractionDigits:1})}). Il demande à y rester définitivement ; ${cname(o.club)} propose ${eur(amt)}.`,lid:o.p.id,amt,o:[[`Le vendre (${eur(amt)})`,{fx:'staySell'}],['Refuser : il reviendra',{fx:'stayNo'}]]}});
FX.staySell=M=>{const i=S.out.findIndex(o=>o.p.id===M.lid);if(i<0)return;const o=S.out[i],p=o.p;S.out.splice(i,1);cashIn('Ventes de joueurs',M.amt);S.fy.profit+=M.amt-(p.bk||0);S.fy.sale+=M.amt;news(`${p.n} est transféré définitivement à ${cname(o.club)} pour ${eur(M.amt)}.`)};
FX.stayNo=M=>{const o=S.out.find(o=>o.p.id===M.lid);if(o)o.p.hap=cl((o.p.hap||65)-15,0,100)};
// 8. Un club en difficulté brade un joueur
evF('fibrade',2,()=>winOpen()&&S.squad.length<65,()=>{const C=ME(),m=lgMean(C.c,C.d),c=clubPick(m-6,m+8),age=RI(21,29),ovr=cl(Math.round(m+RI(-1,6)),40,90),p=mkP(pick(['D','M','M','A','A','G']),ovr,age,ovr+(age<24?RI(1,6):0));
  p.club=c;p.ct=RI(1,3);p.ask=rnd(pval(p)*.5);p.tries=0;p.src='Bradé : son club est en difficulté financière';p.fol=1;scoutEst(p);S.market.push(p);
  return {t:'Un club brade ses joueurs',txt:`${cname(c)} est au bord de la faillite et doit vendre vite. ${p.n} (${POSN[p.pos].toLowerCase()}, ${age} ans, note ${ovr}) est proposé à ${eur(p.ask)}, environ la moitié de sa valeur.`,mid:p.id,o:[['Faire une offre',{fx:'bradeGo'}],['Pas intéressé',{}]]}});
FX.bradeGo=M=>{const p=byId(S.market,M.mid);if(p)tnegOpen(p,p.ask)};
// pousse un peu la fréquence des décisions, puisque la liste d'événements s'allonge
{const _w=weekClose;weekClose=function(){_w();if(!S.modal&&!S.over&&Math.random()<.5)evtWeek()}}
{const _e=evtApply;evtApply=function(i){const M=S.modal,o=M&&M.type==='evt'&&M.o[+i];_e(i);if(o&&o[1].fx&&FX[o[1].fx]&&S.modal!==M)FX[o[1].fx](M)}}
// 9. Joueurs blessés sur le marché, moins chers
{const _m=mkMarket;mkMarket=function(n){const k=S.market.length;_m(n);S.market.slice(k).forEach(p=>{if(p.club!=null&&!p.pre&&Math.random()<.08){p.injM=RI(20,70);p.ask=rnd(p.ask*.6);p.src=`Blessé (environ ${Math.ceil(p.injM/7)} semaines) : prix réduit de 40 %`}})}}
{const _s=signP;signP=function(p,fee){const ex=p.exr;_s(p,fee);if(p.injM){p.inj=p.injM;news(`${p.n} arrive blessé : indisponible environ ${Math.ceil(p.injM/7)} semaines.`);delete p.injM}
  if(ex){delete p.exr;S.pop=cl(S.pop+2,5,100);news(`Retour aux sources : ${p.n} revient au club, les supporters sont ravis.`)}}}
// 10. Le rival historique vend plus cher
{const _t=tnegOpen;tnegOpen=function(p,amt){if(S.ven&&p.club!=null&&p.club===S.ven.rival&&!p.rivx){p.rivx=1;p.ask=rnd(p.ask*1.3);amt=Math.max(amt||0,p.ask);news(`${cname(p.club)}, votre rival historique, n’aime pas traiter avec vous : il réclame 30 % de plus pour ${p.n}.`)}_t(p,amt)}}
// 11. Sponsor qui finance une partie d'une grosse recrue · 12. déception des supporters après un échec
{const _c=ctSign;ctSign=function(p,M){_c(p,M);if(M.mode==='buy'&&(M.fee||0)>=1e6&&p.ovr>=teamAvg()+2&&Math.random()<.35){const s=rnd(M.fee*R(.1,.2));cashIn('Sponsors',s);news(`Un de vos partenaires finance une partie de l’arrivée de ${p.n} : ${eur(s)} versés en échange de sa présence dans les campagnes publicitaires.`)}}}
{const _a=ctAbandon;ctAbandon=function(broke){const M=S.modal,p=M&&ctPlayer(M);_a(broke);if(p&&M.mode==='buy'&&p.ovr>=teamAvg()+4){S.pop=cl(S.pop-1.5,5,100);news(`Les supporters sont déçus : l’arrivée de ${p.n}, annoncée dans la presse, tombe à l’eau.`)}}}
// 13. Un club rival racheté par un milliardaire
{const _n=newSeason;newSeason=function(){_n();if(Math.random()<.35){const C=ME(),L=allIds().filter(i=>S.clubs[i].c===C.c&&S.clubs[i].d<=C.d+1);if(L.length){const c=pick(L),cb=S.clubs[c];cb.s=Math.min(94,cb.s+5);cb.rich=S.year;news(`Coup de tonnerre : ${cb.n} est racheté par un milliardaire étranger. Le club annonce un mercato XXL et se renforce nettement.`)}}}}
// 14. Recrue star chez le rival et record du monde
{const _f=mxFeed;mxFeed=function(n){const X=mxE(),top=X.feed[0];_f(n);const nw=[];for(const f of X.feed){if(f===top)break;nw.push(f)}
  const rv=S.ven&&S.ven.rival!=null?cname(S.ven.rival):null;nw.forEach(f=>{if(rv&&f.fee>=3e6&&f.t.endsWith('→ '+rv)){news(`Votre rival ${rv} frappe fort : ${f.t.split(' : ')[0]} pour ${eur(f.fee)}.`);toast(`${rv} s’offre une recrue de prestige`)}
    if(f.fee>(S.fiWR||2.2e8)){S.fiWR=f.fee;news(`Record du monde ! ${f.t} pour ${eur(f.fee)}, le transfert le plus cher de l’histoire.`)}})}}
// 15. L'avis de l'adjoint avant une offre de transfert
const fiAdvice=p=>{const ta=teamAvg(),N=mzNeeds(),nd=N.find(x=>x.pos===p.pos),v=pval(p),r=p.ask/v,t=[];
  t.push(p.ovr>=ta+3?'il serait titulaire tout de suite':p.ovr>=ta-1?'il peut entrer dans la rotation':'il ne ferait pas mieux que vos titulaires actuels');
  if(nd)t.push(nd.pr>=40?'c’est justement un poste où il manque du monde':nd.pr>=15?'le poste mérite un renfort':'vous êtes déjà bien fourni à ce poste');
  t.push(r>1.4?'le prix est nettement au-dessus de sa valeur':r>1.15?'le prix est un peu élevé':'le prix est raisonnable');
  if(p.age>=31)t.push('à son âge, il perdra vite de la valeur');else if(p.age<=21&&p.pot>=p.ovr+8)t.push('il a une vraie marge de progression');
  const ok=(p.ovr>=ta-1?1:0)+(nd&&nd.pr>=15?1:0)+(r<=1.25?1:0);return `<div class="react"><b>L’avis de votre adjoint :</b> ${t.join(', ')}. ${ok>=3?'Je fonce.':ok===2?'Ça peut se faire, sans surpayer.':'Je ne suis pas convaincu.'}</div>`};
{const _m=modal;modal=function(){_m();const M=S.modal;if(!M||M.type!=='tneg')return;const p=byId(S.market,M.pid),bd=$('ov').querySelector('.bd');if(p&&bd&&!bd.querySelector('.fiadv'))bd.insertAdjacentHTML('afterbegin',`<div class="fiadv">${fiAdvice(p)}</div>`)}}

// ========== Fiche des améliorations · lot 2 (Matchs) ==========
// Match en direct : penaltys, cartons rouges et suspensions, cumul de cartons jaunes, VAR, blessures en cours de match,
// but contre son camp, triplé, but au bout du temps additionnel, remontée, entraîneur expulsé, tirs cadrés.
let fiBestTaker=M=>{const L=M.xi.map(lvP).filter(p=>p&&p.pos!=='G');return L.sort((a,b)=>({A:3,M:2,D:0}[b.pos]+b.ovr/10)-({A:3,M:2,D:0}[a.pos]+a.ovr/10))[0]};
const fiSusp=(p,n,why)=>{p.inj=Math.max(p.inj||0,n*4);p.susp=n;news(`${p.n} est suspendu ${n} match${n>1?'s':''} (${why}).`)};
{const _t=lvTick;lvTick=function(){const M=lvM();if(!M||M.ph!=='play')return _t();if(!M.fi)M.fi={sh:[0,0],ot:[0,0],red:[0,0],vd:0,low:0,cs:0};const F=M.fi,c0=M.com[0],g0=[M.gf,M.ga];
  let g=_t();const m=M.min,c1=M.com[0];
  // tirs : chaque action commentée compte comme un tir, chaque but comme un tir cadré
  if(c1!==c0&&c1){if(g===1){F.sh[0]++;F.ot[0]++}else if(g===2){F.sh[1]++;F.ot[1]++}else if(/au-dessus|s’infiltre|Tête de|trouve le poteau !|Belle combinaison/.test(c1.t)){F.sh[0]++;if(/s’infiltre/.test(c1.t))F.ot[0]++}else if(/pousse :|Arrêt décisif|quelle frayeur|Contre rapide|Coup franc dangereux/.test(c1.t)){F.sh[1]++;if(/pousse :|Arrêt décisif/.test(c1.t))F.ot[1]++}
    // cumul des cartons jaunes
    const y=/^Carton jaune pour (.+)\.$/.exec(c1.t);if(y){const p=M.xi.map(lvP).find(p=>p&&p.n===y[1]);if(p){p.yc=(p.yc||0)+1;if(p.yc>=5){p.yc=0;M.fi.susp=(M.fi.susp||[]).concat(p.id)}}}}
  // VAR : un but peut être annulé
  if(g&&Math.random()<.045){if(g===1){M.gf--;M.sc.pop();M.goals.pop();F.vd++;lvSay(m,'VAR ! Après visionnage, l’arbitre annule le but pour une position de hors-jeu. Énorme frustration.','b')}else{M.ga--;M.goals.pop();lvSay(m,`VAR ! Le but de ${cname(M.opp)} est annulé pour une faute préalable. Le stade exulte !`,'g')}g=0}
  if(g)return g;
  // penaltys
  if(Math.random()<.0032){const us=Math.random()<M.pu,gk=(M.xi.map(lvP).find(p=>p&&p.pos==='G')||{n:'le gardien',ovr:60});
    if(us){const p=fiBestTaker(M);if(p){F.sh[0]++;if(Math.random()<cl(.74+(p.ovr-70)/200,.6,.88)){M.gf++;F.ot[0]++;M.sc.push(p.id);M.goals.push({us:1,m,n:p.n});lvSay(m,`Penalty pour ${cname(S.me)} ! ${p.n} s’élance… et transforme !`,'g');return 1}else lvSay(m,`Penalty pour ${cname(S.me)}… ${p.n} bute sur le gardien !`,'b')}}
    else{F.sh[1]++;if(Math.random()<cl(.78-(gk.ovr-70)/150,.62,.88)){M.ga++;F.ot[1]++;M.goals.push({us:0,m,n:pick(M.oppN)});lvSay(m,`Penalty pour ${cname(M.opp)}, transformé.`,'b');return 2}else{F.ot[1]++;gk.psv=(gk.psv||0)+1;S.team.mor=cl(S.team.mor+1,0,100);lvSay(m,`Penalty pour ${cname(M.opp)}… ARRÊTÉ par ${gk.n} ! Quel gardien !`,'g')}}}
  // cartons rouges
  if(Math.random()<.0011*(S.fiRefK||1)){const us=Math.random()<.5;if(us&&F.red[0]<2){const L=M.xi.map(lvP).filter(p=>p&&p.pos!=='G'),p=L.length?pick(L):null;if(p){F.red[0]++;M.xi=M.xi.filter(id=>id!==p.id);M.out.push(p.id);M.mf*=.82;M.ma*=1.18;(F.susp=F.susp||[]).push(p.id);F.rs=(F.rs||[]).concat(p.id);lvSay(m,`CARTON ROUGE pour ${p.n} ! ${cname(S.me)} va devoir finir à dix.`,'b')}}
    else if(!us&&F.red[1]<2){F.red[1]++;M.mf*=1.18;M.ma*=.82;lvSay(m,`Carton rouge pour ${pick(M.oppN)} : ${cname(M.opp)} réduit à dix !`,'g')}}
  // blessure en cours de match : remplacement forcé si possible
  if(Math.random()<.0016){const L=M.xi.map(lvP).filter(Boolean),p=L.length?pick(L):null;if(p){p.inj=Math.max(p.inj||0,RI(5,30));const bn=M.bench.map(lvP).filter(x=>x&&!M.xi.includes(x.id)&&!M.out.includes(x.id)&&(x.pos===p.pos||p.pos!=='G'));
    if(M.subs<3&&bn.length){const q=bn.sort((a,b)=>(b.pos===p.pos)-(a.pos===p.pos)||b.ovr-a.ovr)[0];M.xi=M.xi.map(id=>id===p.id?q.id:id);M.out.push(p.id);M.subs++;lvSay(m,`${p.n} se blesse et doit sortir. ${q.n} le remplace.`,'b')}
    else{M.xi=M.xi.filter(id=>id!==p.id);M.out.push(p.id);M.mf*=.88;M.ma*=1.12;lvSay(m,`${p.n} se blesse et plus aucun changement n’est possible : ${cname(S.me)} termine à dix.`,'b')}}}
  // but contre son camp
  if(Math.random()<.0009){M.gf++;F.sh[0]++;M.goals.push({us:1,m,n:'csc '+pick(M.oppN)});lvSay(m,`But contre son camp de ${pick(M.oppN)} ! Un cadeau pour ${cname(S.me)}.`,'g');return 1}
  // entraîneur expulsé en fin de match quand on perd
  if(m===80&&M.ga>M.gf&&!F.cs&&Math.random()<.04){F.cs=1;M.subs=3;lvSay(m,'Votre entraîneur conteste trop vivement : il est expulsé et file en tribune. Plus aucun changement possible.','b')}
  if(m===60)F.low=Math.max(F.low,M.ga-M.gf);
  return g}}
// messages spéciaux sur les buts (triplé, but tardif) et bilan à la fin
{const _s=lvSay;lvSay=function(m,t,k){_s(m,t,k);const M=lvM();if(!M||!M.fi||k!=='g'||!/^(BUT|BUUUT)|transforme !$/.test(t))return;const id=M.sc[M.sc.length-1],n=M.sc.filter(x=>x===id).length,p=lvP(id);
  if(p&&n===3&&!M.fi.hat){M.fi.hat=1;_s(m,`TRIPLÉ pour ${p.n} ! Il gardera le ballon du match.`,'g')}
  if(m>=88&&M.gf>=M.ga){_s(m,'Le stade explose : un but au bout du temps additionnel !','g');S.team.mor=cl(S.team.mor+2,0,100)}}}
{const _a=act;act=function(a,v,b){if(a==='lvend'){const M=lvM();if(M&&M.fi){const F=M.fi;F.low=Math.max(F.low,M.ga-M.gf);(F.susp||[]).forEach(id=>{const p=lvP(id);if(p)fiSusp(p,(F.rs||[]).includes(id)?RI(1,3):1,(F.rs||[]).includes(id)?'carton rouge':'cinq cartons jaunes')});
    if(F.low>=2&&M.gf>M.ga){S.team.mor=cl(S.team.mor+5,0,100);S.pop=cl(S.pop+1,5,100);news(`Remontée historique : mené de ${F.low} buts, ${cname(S.me)} renverse ${cname(M.opp)} (${M.gf}-${M.ga}) !`)}
    const sc=M.sc.reduce((o,id)=>(o[id]=(o[id]||0)+1,o),{});Object.entries(sc).forEach(([id,n])=>{if(n>=3){const p=lvP(+id);if(p){p.hat=(p.hat||0)+1;news(`${p.n} signe un ${n>=4?'quadruplé':'triplé'} contre ${cname(M.opp)}.`)}}})}}return _a(a,v,b)}}
// affichage : tirs et cartons dans la fenêtre du match
{const _m=modal;modal=function(){_m();const M=S.modal;if(!M||M.type!=='live'||!M.fi)return;const F=M.fi,bd=$('ov').querySelector('.bd');if(!bd||bd.querySelector('.fistat'))return;
  bd.insertAdjacentHTML('afterbegin',`<div class="fistat mut" style="display:flex;gap:14px;flex-wrap:wrap"><span>Tirs ${F.sh[0]} – ${F.sh[1]}</span><span>Cadrés ${F.ot[0]} – ${F.ot[1]}</span>${F.red[0]+F.red[1]?`<span>Rouges ${F.red[0]} – ${F.red[1]}</span>`:''}${F.vd?`<span>Buts refusés par la VAR : ${F.vd}</span>`:''}</div>`)}}

// ========== Fiche des améliorations · lot 3 (Effectif et entraînement) ==========
// Joueur et but du mois, objectifs individuels de saison, contrôle antidopage, retard, interview
// polémique, cours de langue, rechute, chouchou du public, joueur sifflé, jubilé, capitaine élu par
// le vestiaire, nutritionniste, nouveau poste, anniversaire, plan de développement, geste technique.
const fiSq=f=>S.squad.filter(p=>!p.loan&&f(p));
const fiMoN=()=>{const d=S.cal[S.day]&&S.cal[S.day].date;return d?+String(d).slice(5,7):0};
const dMo=m=>(/^[aeo]/.test(MOIS[m])?'d’':'de ')+MOIS[m];
const MOIS=['','janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
function fiSnap(){const o={};S.squad.forEach(p=>{const s=p.ss||ST0();o[p.id]=[s.mj,s.n,s.b]});return o}
function fiMonth(){const m=fiMoN();if(!m)return;const F=S.fiMo||(S.fiMo={m,snap:fiSnap()});if(F.m===m)return;
  const L=S.squad.map(p=>{const s=p.ss||ST0(),o=F.snap[p.id]||[0,0,0],mj=s.mj-o[0];return mj>0?{p,mj,avg:(s.n-o[1])/mj,b:s.b-o[2]}:null}).filter(x=>x&&x.mj>=2);
  if(L.length){const best=[...L].sort((a,b)=>b.avg-a.avg)[0];best.p.hap=cl((best.p.hap||65)+6,0,100);best.p.jdm=(best.p.jdm||0)+1;S.pop=cl(S.pop+.5,5,100);
    news(`Joueur du mois ${dMo(F.m)} : ${best.p.n} (note moyenne ${best.avg.toFixed(2)} sur ${best.mj} matchs).`);
    const sc=L.filter(x=>x.b>0);if(sc.length){const g=pick(sc),how=pick(['une reprise de volée','un ciseau acrobatique','une frappe de 30 mètres en pleine lucarne','un coup franc direct','une talonnade inspirée','un slalom dans toute la défense']);g.p.hap=cl((g.p.hap||65)+3,0,100);news(`But du mois ${dMo(F.m)} : ${g.p.n} avec ${how}.`)}}
  S.fiMo={m,snap:fiSnap()}}
// Objectifs individuels de saison
const OBJ={A:['b','buts',[8,12,16]],M:['pd','passes décisives',[4,6,8]],D:['cs','matchs sans encaisser',[6,9,12]],G:['cs','matchs sans encaisser',[8,11,14]]};
function fiObjAssign(){const T=teamAvg();S.squad.forEach(p=>delete p.obj);const L=fiSq(p=>p.ovr>=T-1).sort((a,b)=>b.ovr-a.ovr).slice(0,5);
  L.forEach(p=>{const o=OBJ[p.pos];if(!o)return;const lvl=p.ovr>=T+4?2:p.ovr>=T+1?1:0;p.obj={k:o[0],v:o[2][lvl],lab:`${o[2][lvl]} ${o[1]}`}});
  if(L.length)news(`Objectifs individuels fixés pour la saison : ${L.filter(p=>p.obj).map(p=>`${p.n} (${p.obj.lab})`).join(', ')}.`)}
function fiObjEval(){const ok=[],ko=[];S.squad.forEach(p=>{if(!p.obj)return;const v=(p.ss||ST0())[p.obj.k]||0;if(v>=p.obj.v){ok.push(p.n);p.hap=cl((p.hap||65)+10,0,100);p.prog=(p.prog||0)+.5}else{ko.push(p.n);p.hap=cl((p.hap||65)-5,0,100)}p.objPrev={...p.obj,r:v};delete p.obj});
  if(ok.length)news(`Objectifs individuels atteints : ${ok.join(', ')}. Primes versées et moral au beau fixe.`);if(ko.length)news(`Objectifs individuels manqués : ${ko.join(', ')}.`);
  if(ok.length)pay(ok.length*rnd(Math.max(20e3,ME().s*2e3)),'Divers')}
{const _w=weekClose;weekClose=function(){_w();try{fiMonth()}catch(e){}}}
{const _e=endSeason;endSeason=function(){try{fiObjEval()}catch(e){}_e()}}
{const _n=newSeason;newSeason=function(){_n();if(S.over||(S.modal&&S.modal.type==='fired'))return;S.fiMo=null;try{fiObjAssign()}catch(e){}}}
// Événements de vestiaire
const fiStar=()=>fiSq(p=>p.ovr>=teamAvg());
evF('fidop',1,()=>S.squad.length>14,()=>{const p=pick(fiSq(()=>1));return {t:'Contrôle antidopage positif',txt:`${p.n} a été contrôlé positif après le dernier match. Il jure avoir pris un médicament prescrit contre un rhume. La commission de discipline envisage une longue suspension.`,pid:p.id,o:[['Payer des avocats pour le défendre (150 000 €)',{cost:150e3,fx:'dopDef'}],['Accepter la sanction',{inj:56,pop:-2,mor:-3}]]}});
FX.dopDef=M=>{const p=byId(S.squad,M.pid);if(!p)return;if(Math.random()<.55)news(`Bonne nouvelle : ${p.n} est blanchi, la commission reconnaît une erreur de bonne foi.`);else{p.inj=Math.max(p.inj||0,28);news(`Malgré ses avocats, ${p.n} écope de 4 semaines de suspension.`)}};
evF('firtd',3,()=>S.squad.length>14,()=>{const p=pick(fiSq(p=>p.age<=27));return {t:'Retard à l’entraînement',txt:`${p.n} est arrivé avec une heure de retard à l’entraînement, pour la troisième fois ce mois-ci. Le staff attend votre décision.`,pid:p.id,o:[['Amende de 20 000 €',{cash:20e3,hap:-8,mor:2}],['Le mettre sur le banc au prochain match',{hap:-12,mor:3}],['Fermer les yeux',{mor:-3,hap:3}]]}});
evF('fiitw',2,()=>fiStar().length>0,()=>{const p=pick(fiStar());return {t:'Interview polémique',txt:`Dans une interview, ${p.n} critique ouvertement le jeu de l’équipe et laisse entendre qu’il mérite mieux. Les journalistes attendent votre réaction.`,pid:p.id,o:[['Le sanctionner publiquement',{hap:-12,mor:3,pop:1}],['Le recadrer en privé',{hap:-3,mor:1}],['Lui donner raison',{hap:8,mor:-5}]]}});
evF('filang',2,()=>S.squad.some(p=>!p.loan&&!p.lang&&p.age<=25),()=>{const p=pick(fiSq(p=>!p.lang&&p.age<=25));return {t:'Cours de langue',txt:`${p.n} a du mal à communiquer avec ses coéquipiers et se sent isolé. Le staff propose de lui payer des cours de langue intensifs.`,pid:p.id,o:[['Payer les cours (15 000 €)',{cost:15e3,hap:8,mor:1,fx:'lang'}],['Il apprendra sur le tas',{hap:-6}]]}});
FX.lang=M=>{const p=byId(S.squad,M.pid);if(p){p.lang=1;p.prog=(p.prog||0)+.3}};
evF('firech',3,()=>S.squad.some(p=>p.inj>3),()=>{const p=pick(S.squad.filter(p=>p.inj>3));return {t:'Rechute à l’entraînement',txt:`${p.n}, qui revenait de blessure, ressent à nouveau une douleur. Le médecin conseille du repos, le joueur veut forcer pour rejouer vite.`,pid:p.id,o:[['Repos prolongé (sécurité)',{fx:'rechRest',hap:-3}],['Le laisser forcer',{fx:'rechForce',hap:5}]]}});
FX.rechRest=M=>{const p=byId(S.squad,M.pid);if(p)p.inj+=10};
FX.rechForce=M=>{const p=byId(S.squad,M.pid);if(!p)return;if(Math.random()<.4){p.inj+=30;news(`Rechute grave pour ${p.n} : un mois d’absence de plus.`)}else{p.inj=Math.max(1,Math.round(p.inj/2));news(`${p.n} récupère plus vite que prévu.`)}};
evF('fichou',2,()=>S.squad.some(p=>!p.loan&&p.age<=23&&p.ovr>=teamAvg()-2),()=>{const p=pick(fiSq(p=>p.age<=23&&p.ovr>=teamAvg()-2));return {t:'Chouchou du public',txt:`Les supporters ont adopté ${p.n} : son nom est scandé à chaque match et son maillot s’arrache à la boutique.`,pid:p.id,o:[['Mettre son visage sur la campagne d’abonnement',{hap:10,pop:2,cashin:60e3}],['Le protéger de la pression',{hap:4,mor:2}]]}});
evF('fisif',2,()=>S.squad.some(p=>!p.loan&&(p.hap||65)<55),()=>{const p=pick(fiSq(p=>(p.hap||65)<55));return {t:'Joueur sifflé',txt:`${p.n} a été copieusement sifflé par son propre public lors du dernier match. Il est touché et son entourage parle d’un départ.`,pid:p.id,o:[['Le défendre publiquement',{hap:14,mood:-4}],['Le mettre au repos quelques matchs',{hap:-4,mor:1,inj:7}],['Laisser faire',{hap:-8}]]}});
evF('fijub',2,()=>S.squad.some(p=>!p.loan&&p.age>=33),()=>{const p=pick(fiSq(p=>p.age>=33));const g=rnd(Math.max(80e3,S.pop*6e3));return {t:'Jubilé',txt:`${p.n} (${p.age} ans) approche de la fin de sa carrière. Les anciens du club proposent d’organiser un match jubilé en son honneur.`,pid:p.id,o:[[`Organiser le jubilé (recette ≈ ${eur(g)})`,{cashin:g,pop:2,mood:5,hap:15,fr:-3}],['Pas cette saison',{hap:-6}]]}});
evF('ficapv',2,()=>S.squad.length>14,()=>{const v=VST(),L=fiSq(p=>p.id!==v.capt&&p.age>=24).sort((a,b)=>lead(b)-lead(a));if(!L.length)return null;const p=L[0],c=S.squad.find(x=>x.id===v.capt);return {t:'Le vestiaire vote pour son capitaine',txt:`Les joueurs ont organisé un vote secret : ${p.n} arrive en tête${c?`, devant le capitaine actuel ${c.n}`:''}. Ils vous demandent de respecter leur choix.`,pid:p.id,o:[['Donner le brassard à l’élu',{capt:1,mor:4,harm:5}],['Garder le capitaine actuel',{mor:-4,harm:-6,hap:-6}]]}});
evF('finut',2,()=>!S.fiNutri,()=>({t:'Nutritionniste',txt:'Le préparateur physique propose d’embaucher un nutritionniste à temps plein : menus personnalisés, suivi du poids et meilleure récupération.',o:[['L’embaucher (90 000 €)',{cost:90e3,fr:8,mor:2,fx:'nutri'}],['Pas pour l’instant',{}]]}));
FX.nutri=()=>{S.fiNutri=1;news('Le nutritionniste rejoint le staff : récupération améliorée pour tout l’effectif.')};
const PSW={D:'M',M:'A',A:'M'};
evF('fipos',2,()=>S.squad.some(p=>!p.loan&&p.age<=24&&PSW[p.pos]),()=>{const p=pick(fiSq(p=>p.age<=24&&PSW[p.pos]));return {t:'Nouveau poste ?',txt:`À l’entraînement, l’entraîneur a testé ${p.n} au poste de ${POSN[PSW[p.pos]].toLowerCase()} et il a impressionné. Faut-il le repositionner ?`,pid:p.id,np:PSW[p.pos],o:[[`Le repositionner (${POSN[PSW[p.pos]].toLowerCase()})`,{hap:6,fx:'pos'}],['Le garder à son poste',{}]]}});
FX.pos=M=>{const p=byId(S.squad,M.pid);if(p){p.pos=M.np;p.pot=Math.min(95,p.pot+1);delete p.num}};
evF('fiann',2,()=>S.squad.length>0,()=>{const p=pick(fiSq(()=>1));return {t:'Anniversaire',txt:`C’est l’anniversaire de ${p.n} ! Les joueurs proposent une petite fête au centre d’entraînement.`,pid:p.id,o:[['Offrir le gâteau et une soirée (8 000 €)',{cost:8e3,hap:6,mor:2}],['Juste un message du président',{hap:1}]]}});
evF('fipdv',2,()=>S.squad.some(p=>!p.loan&&p.age<=21&&p.pot-p.ovr>=8),()=>{const p=pick(fiSq(p=>p.age<=21&&p.pot-p.ovr>=8));return {t:'Plan de développement',txt:`Le directeur technique propose un plan de développement individuel pour ${p.n} (${p.age} ans, ${stars(p)}) : séances spécifiques, vidéo et suivi mental.`,pid:p.id,o:[['Financer le plan (60 000 €)',{cost:60e3,hap:6,fx:'pdv'}],['Pas besoin',{}]]}});
FX.pdv=M=>{const p=byId(S.squad,M.pid);if(p){p.prog=(p.prog||0)+1.5;grow(p,0);news(`${p.n} progresse grâce à son plan de développement.`)}};
evF('figes',2,()=>fiStar().length>0,()=>{const p=pick(fiSq(p=>p.pos!=='G'));const g=pick(['la roulette','le coup du sombrero','la frappe enveloppée','le tir en pivot','le contrôle orienté','la passe aveugle']);return {t:'Geste technique',txt:`${p.n} travaille ${g} après chaque séance. L’entraîneur voudrait qu’il reste concentré sur les bases.`,pid:p.id,g,o:[['Le laisser travailler son geste',{hap:6,fx:'geste'}],['Priorité aux bases',{hap:-3,mor:1}]]}});
FX.geste=M=>{const p=byId(S.squad,M.pid);if(!p)return;if(Math.random()<.5){p.ovr=Math.min(p.pot,p.ovr+1);news(`${p.n} maîtrise désormais ${M.g} et gagne en efficacité.`)}};
// Nutritionniste : meilleure récupération
{const _d=daily;daily=function(){_d.apply(this,arguments);if(S.fiNutri)S.team.fr=cl(S.team.fr+.6,0,100)}}
// ========== Fiche des améliorations · lot 4 (Finances, Interface, Cinématiques) ==========
// Finances : assurances des joueurs, droits à l'image, frais d'agents, impôt sur les bénéfices, valeur du club,
// classement des clubs les plus riches, écran géant, mascotte, hymne, fondation, club de supporters officiel.
{const _w=weekClose;weekClose=function(){try{const T=teamAvg(),sv=S.squad.reduce((a,p)=>a+pval(p),0);addW('dep','Assurances des joueurs',Math.round(sv*.0004));
  const im=S.squad.filter(p=>!p.loan&&p.ovr>=T+5).reduce((a,p)=>a+psal(p)*.15,0);if(im)addW('dep','Droits à l’image',Math.round(im));
  if(S.fiScreen)addW('rec','Publicité écran géant',Math.round(8e3+S.pop*250));if(S.fiSupp)addW('rec','Club de supporters officiel',Math.round(2e3+S.pop*60));
  if(S.fiFond)addW('dep','Fondation du club',6e3)}catch(e){}_w()}}
{const _c=ctSign;ctSign=function(p,M){const n=S.squad.length,fee=M&&M.fee||0;const r=_c.apply(this,arguments);try{if(S.squad.length>n&&fee>0){const f=rnd(fee*.05);cashOut('Frais d’agents',f);news(`Commission versée à l’agent de ${p.n} : ${eur(f)}.`)}}catch(e){}return r}}
// L'impôt sur les bénéfices est calculé une seule fois, par f6Tax (modules.js).
const fiVal=id=>{if(id===S.me)return Math.max(0,S.squad.reduce((a,p)=>a+pval(p),0)+S.money+totCap()*1200+S.pop*4e5);const c=S.clubs[id];return Math.round(2.5e6*Math.exp((c.s-50)/6.5)*(c.rich?1.6:1))};
function fiRich(){const C=ME(),L=[S.me,...allIds()].filter(i=>S.clubs[i].c===C.c).map(i=>({i,v:fiVal(i)})).sort((a,b)=>b.v-a.v),rk=L.findIndex(x=>x.i===S.me)+1;
  return `<div class="card"><div class="row"><h3>Valeur du club</h3><b>${eur(fiVal(S.me))}</b></div><div class="mut" style="margin:4px 0 8px">Effectif, trésorerie, stade et notoriété. ${ord(rk)} club le plus riche de ${esc(CO[C.c].n)}.</div>${L.slice(0,8).map((x,k)=>`<div class="row"${x.i===S.me?' style="font-weight:700"':''}><span>${k+1}. ${esc(cname(x.i))}</span><span>${eur(x.v)}</span></div>`).join('')}${rk>8?`<div class="row" style="font-weight:700"><span>${rk}. ${esc(cname(S.me))}</span><span>${eur(fiVal(S.me))}</span></div>`:''}</div>`}
{const _f=V.finances;V.finances=function(){const h=_f();const i=h.indexOf('<div class="grid"');if(i<0)return h+fiRich();const j=h.indexOf('>',i)+1;return h.slice(0,j)+fiRich()+h.slice(j)}}
evF('fiecr',2,()=>!S.fiScreen,()=>({t:'Écran géant',txt:'Un fabricant propose d’installer un écran géant au-dessus de la tribune principale : ralentis, animations et publicités à chaque match.',o:[['L’installer (1,2 M€)',{cost:1.2e6,pop:2,mood:5,fx:'ecran'}],['Trop cher pour l’instant',{}]]}));
FX.ecran=()=>{S.fiScreen=1;news('L’écran géant est installé : nouvelles recettes publicitaires chaque semaine.');cine({bg:'night',fr:[{ic:'📺',t:'L’écran géant s’allume',s:'Le stade découvre ses premiers ralentis.'}]})};
evF('fimasc',2,()=>!S.fiMasc,()=>({t:'Mascotte du club',txt:'Le service marketing propose de créer une mascotte officielle pour animer les matchs et la boutique.',o:[['Créer la mascotte (40 000 €)',{cost:40e3,pop:1.5,mood:3,fx:'masc'}],['Non merci',{}]]}));
FX.masc=()=>{S.fiMasc=pick(['Rocky le lion','Gaston le coq','Titan l’ours','Plume l’aigle','Max le loup']);news(`${S.fiMasc} devient la mascotte officielle du club. Les enfants l’adorent déjà.`)};
evF('fihym',2,()=>!S.fiHymn,()=>({t:'Hymne du club',txt:'Un chanteur local, supporter de toujours, propose d’écrire l’hymne officiel du club, joué à l’entrée des équipes.',o:[['Commander l’hymne (25 000 €)',{cost:25e3,mood:6,pop:1,fx:'hymn'}],['Garder l’ambiance actuelle',{}]]}));
FX.hymn=()=>{S.fiHymn=1;news('L’hymne officiel est dévoilé : tout le stade le chante déjà.')};
evF('fifond',2,()=>!S.fiFond,()=>({t:'Fondation du club',txt:'Plusieurs joueurs souhaitent créer une fondation : visites à l’hôpital, stages pour les enfants, aide aux associations du quartier.',o:[['Créer la fondation (200 000 € puis 6 000 €/sem.)',{cost:200e3,pop:3,mor:2,fx:'fond'}],['Pas maintenant',{}]]}));
FX.fond=()=>{S.fiFond=1;news('La fondation du club est lancée. Première action : visite des joueurs à l’hôpital pédiatrique.');cine({bg:'blue',fr:[{ic:'💙',t:'Visite à l’hôpital',s:'Les joueurs offrent maillots et sourires aux enfants.'}]})};
evF('fisupp',2,()=>!S.fiSupp&&S.pop>=30,()=>({t:'Club de supporters officiel',txt:'Les associations de supporters veulent se regrouper en un club officiel reconnu par la direction : cartes de membre, déplacements organisés, avantages en boutique.',o:[['Le reconnaître officiellement',{mood:8,pop:1,fx:'supp'}],['Garder ses distances',{mood:-4}]]}));
FX.supp=()=>{S.fiSupp=1;news('Le club de supporters officiel est né : les cotisations rapportent chaque semaine.')};
// ---------- Cinématiques ----------
const CQ=[];let cineRun=false,cineT=null;
const lsG=(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:v}catch(e){return d}},lsS=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const cineOff=()=>lsG('pdc-cine','1')==='0'||!!(typeof S!=='undefined'&&S&&S.cineM==='off');
function cineGh(sc){if(!sc||!sc.force&&(cineOff()||S&&S.cineM==='key'&&sc.bg!=='gold')||!sc.fr||!sc.fr.length)return;if(CQ.length>6)return;CQ.push(sc);if(!cineRun)cineNext()}
let cineRaf=0,cineCur=null;
function cineNext(){clearTimeout(cineT);cancelAnimationFrame(cineRaf);cineRaf=0;let el=document.getElementById('cinegh');const sc=cineCur=CQ.shift()||null;if(!sc){if(el)el.remove();cineRun=false;return}cineRun=true;
  if(!el){el=document.createElement('div');el.id='cinegh';el.setAttribute('role','dialog');el.setAttribute('aria-label','Cinématique');document.body.appendChild(el)}
  let i=0,last='';const show=()=>{clearTimeout(cineT);cancelAnimationFrame(cineRaf);cineRaf=0;const f=sc.fr[i];if(!f){cineNext();return}el.className='cine cb-'+(f.bg||sc.bg||'night');
    el.innerHTML=`${(f.conf||sc.conf)?`<div class="cn-conf">${Array.from({length:40},(_,k)=>`<i style="left:${Math.random()*100}%;animation-delay:${(Math.random()*1.6).toFixed(2)}s;background:hsl(${RI(0,360)},90%,60%)"></i>`).join('')}</div>`:''}
    <div class="cn-st"><div class="cn-ic">${f.ic||'⚽'}</div><div class="cn-t">${esc(f.t||'')}</div>${f.s?`<div class="cn-s">${esc(f.s)}</div>`:''}</div>
    <div class="cn-ft"><span class="cn-dots">${sc.fr.map((_,k)=>`<b class="${k===i?'on':''}"></b>`).join('')}</span><button class="cn-b" data-c="off">Désactiver les cinématiques</button><button class="cn-b" data-c="skip">Passer ›</button></div>`;
    if(f.snd||((f.conf||sc.conf)&&i===0))fiSnd(f.snd||'fanfare');last=g4Slide(el,f,sc,last);cineT=setTimeout(()=>{i++;show()},f.d||(last?4000:3400))};
  el.onclick=e=>{e.stopPropagation();e.preventDefault();const c=e.target.closest&&e.target.closest('[data-c]');if(c&&c.dataset.c==='off'){lsS('pdc-cine','0');if(typeof S!=='undefined'&&S)S.cineM='off';CQ.length=0;cineNext();toast('Cinématiques désactivées (bouton 🎬 en haut pour les réactiver).');fiTools();return}if(c&&c.dataset.c==='skip'){cineNext();return}i++;show()};
  show()}
// Signature d'une recrue
{const _s=signP;signP=function(p,fee){const r=_s.apply(this,arguments);try{if(S.squad.includes(p)&&p.ovr>=teamAvg()-1){const star=p.ovr>=teamAvg()+4,fr=[];
  fr.push({ic:'🩺',t:'Visite médicale',s:`${p.n} passe les derniers tests sous l’œil des caméras du club.`});
  fr.push({ic:'✍️',t:'Dans le bureau du président',s:`${p.n} et son agent paraphent le contrat${fee?` (${eur(fee)})`:''}. Poignée de main.`,snd:'click'});
  fr.push({ic:'👕',t:'Premier maillot',s:`${p.n} enfile le maillot de ${cname(S.me)}${p.num?` floqué du numéro ${p.num}`:''}.`});
  if(star){fr.push({ic:'🏟️',t:'Présentation aux supporters',s:`Des milliers de fans scandent son nom sur la pelouse.`,conf:1,snd:'crowd'});fr.push({ic:'🎤',t:'Conférence de presse',s:`« Je suis venu pour gagner des titres. »`})}
  fr.push({ic:'📱',t:'Officiel !',s:`#Bienvenue${p.n.split(' ').pop()} : l’annonce s’enflamme sur les réseaux du club.`});cine({bg:'office',fr})}}catch(e){}return r}}
// Moments repérés dans l'actualité du club
const CNEWS=[
 [/^Vous remportez la (.+) !|vous remportez (.+) !|vous remportez le trophée/i,(t)=>{const v=VST(),c=S.squad.find(p=>p.id===v.capt);return {bg:'gold',conf:1,fr:[{ic:'🏆',t:'Remise du trophée',s:t},{ic:'🙌',t:'Le capitaine soulève la coupe',s:`${c?c.n:'Le capitaine'} brandit le trophée sous une pluie de confettis.`,snd:'crowd'},{ic:'🚌',t:'Défilé dans la ville',s:'Le bus à impériale traverse une marée de supporters.'},{ic:'🏛️',t:'Au balcon de la mairie',s:'Les joueurs présentent le trophée à la foule.'}]}}],
 [/^Coup de dernière minute/,t=>({bg:'night',fr:[{ic:'⏰',t:'Dernier jour du mercato',s:'23 h 58. Les téléphones chauffent.'},{ic:'📠',t:'Dossier envoyé à la dernière seconde',s:t,snd:'click'}]})],
 [/quitte le club en légende/,t=>({bg:'blue',fr:[{ic:'👋',t:'Adieux d’une légende',s:t,snd:'crowd'},{ic:'🎽',t:'Tour d’honneur',s:'Tout le stade se lève pour une dernière ovation.'}]})],
 [/^Tifo géant/,t=>({bg:'night',fr:[{ic:'🎨',t:'Tifo géant',s:t,snd:'crowd'}]})],
 [/^Tirage Ligue des champions/,t=>({bg:'blue',fr:[{ic:'🎱',t:'Tirage au sort',s:t}]})],
 [/^(Ligue des champions|Ligue Europa|Ligue Conférence) : qualifié/,t=>({bg:'blue',fr:[{ic:'🌍',t:'Nuit européenne',s:t,snd:'crowd'}]})],
 [/reçoit le brassard de capitaine/,t=>({bg:'green',fr:[{ic:'©️',t:'Nouveau capitaine',s:t}]})],
 [/^Inauguration du nouveau stade/,t=>({bg:'gold',conf:1,fr:[{ic:'✂️',t:'Coupure du ruban',s:'Le président inaugure le nouveau stade.'},{ic:'🏟️',t:'Un nouveau chez-soi',s:t,snd:'crowd'},{ic:'🎆',t:'Feu d’artifice',s:'Le ciel s’illumine aux couleurs du club.'}]})],
 [/^Projet de nouveau stade .* terrain acheté/,t=>({bg:'green',fr:[{ic:'🧱',t:'Pose de la première pierre',s:t}]})],
 [/^Inauguration :/,t=>({bg:'green',fr:[{ic:'🏛️',t:'Inauguration',s:t}]})],
 [/nouveaux équipements du centre d’entraînement/,t=>({bg:'green',fr:[{ic:'🏋️',t:'Centre d’entraînement rénové',s:t}]})],
 [/^Nouvelle collection/,t=>({bg:'office',fr:[{ic:'👕',t:'Nouveau maillot dévoilé',s:'Les joueurs posent avec la tenue de la saison.'}]})],
 [/signe ailleurs, faute d’accord/,t=>({bg:'red',fr:[{ic:'📄',t:'Contrat déchiré',s:t}]})],
 [/^Remontée historique/,t=>({bg:'gold',conf:1,fr:[{ic:'🔥',t:'Remontée historique',s:t,snd:'crowd'}]})],
 [/^Record : .* victoires de suite/,t=>({bg:'gold',fr:[{ic:'📈',t:'Série record',s:t}]})],
 [/^Sanction/,t=>({bg:'red',fr:[{ic:'⚖️',t:'Sanction annoncée',s:t}]})],
 [/est limogé/,t=>({bg:'red',fr:[{ic:'📰',t:'Une de journal',s:t}]})],
 [/racheté par un milliardaire/,t=>({bg:'night',fr:[{ic:'💰',t:'Rachat d’un club',s:t}]})],
 [/^Les féminines .* montent/,t=>({bg:'gold',conf:1,fr:[{ic:'🎉',t:'Montée des féminines',s:t}]})],
 [/^Jubilé : organiser/,t=>({bg:'gold',fr:[{ic:'🎉',t:'Match jubilé',s:'Les anciens du club reviennent fouler la pelouse pour un dernier hommage.',snd:'crowd'}]})],
 [/^Contrôle antidopage positif/,t=>({bg:'red',fr:[{ic:'🗞️',t:'Les réseaux s’enflamment',s:'L’affaire fait la une de toutes les émissions de football.'}]})]];
const CSEEN=new WeakSet();let cineInit=false;
function fiCineScan(){if(!S||!S.news)return;if(!cineInit){S.news.forEach(n=>CSEEN.add(n));cineInit=true;return}const nw=S.news.filter(n=>!CSEEN.has(n));nw.forEach(n=>CSEEN.add(n));
  nw.reverse().forEach(n=>{for(const [re,mk] of CNEWS)if(re.test(n.t)){try{cine(mk(n.t))}catch(e){}break}})}
// Fin de saison : titre, montée, relégation, maintien, Europe, récompenses, gala et bilan
{const _e=endSeason;endSeason=function(){_e();try{const s=S.sum,C=ME(),fr=[],z=S.lg[lk(C.c,C.d)].length;if(!s)return;
  if(s.pos===1)fr.push({ic:'🏆',t:'Champions !',s:`${cname(S.me)} remporte ${s.league} !`,conf:1,bg:'gold',snd:'fanfare'});
  if(s.move==='up')fr.push({ic:'🚀',t:'Montée !',s:'Le club monte en division supérieure : la ville est en fête.',conf:1,bg:'gold',snd:'crowd'});
  else if(s.move==='down')fr.push({ic:'😢',t:'Relégation',s:'Les supporters en larmes applaudissent malgré tout leurs joueurs.',bg:'red'});
  else if(s.z&&s.pos>=z-3&&s.pos<=z)fr.push({ic:'😮‍💨',t:'Maintien arraché',s:'Le club se sauve au bout du suspense.',bg:'green'});
  if(s.cup)fr.push({ic:'🥇',t:'Doublé coupe',s:'La coupe nationale trône aussi dans la vitrine.',bg:'gold'});
  if(S.awards&&S.awards.ballon)fr.push({ic:'⭐',t:'Ballon d’or',s:`${S.awards.ballon} reçoit le Ballon d’or du championnat !`,bg:'gold',conf:1});
  else if(S.awards&&S.awards.best)fr.push({ic:'🥇',t:'Joueur de la saison',s:`${S.awards.best.n} (note moyenne ${S.awards.best.avg}).`,bg:'blue'});
  fr.push({ic:'🎩',t:'Gala de fin de saison',s:`${ord(s.pos)} place, ${s.pts} points en ${s.league}.`,bg:'night'});
  cine({bg:'night',fr})}catch(e){}}}
{const _n=newSeason;newSeason=function(){_n();try{if(S.over||(S.modal&&S.modal.type==='fired'))return;const v=VST(),c=S.squad.find(p=>p.id===v.capt);cine({bg:'office',fr:[{ic:'📸',t:'Photo officielle',s:`L’effectif ${seasonLbl()} pose autour de ${c?c.n:'son capitaine'}.`},{ic:'✈️',t:'Stage d’été',s:'Direction le stage de préparation, loin des regards.'}]})}catch(e){}}}
// Premier jour du président
{const _a=act;act=function(a,v,b){const r=_a(a,v,b);try{if(a==='create'&&S&&S.me!=null&&S.day<3){CQ.length=0;cine({bg:'office',fr:[{ic:'🚗',t:'Premier jour du président',s:`Vous arrivez devant le stade de ${cname(S.me)}.`},{ic:'🤝',t:'Rencontre avec le conseil',s:'Les administrateurs vous présentent les comptes et leurs attentes.'},{ic:'🏟️',t:'Une saison commence',s:'Les supporters attendent beaucoup de leur nouveau président.',snd:'crowd'}]})}
  if(a==='fcine'){const on=cineOff();lsS('pdc-cine',on?'1':'0');if(S){if(on&&S.cineM==='off')S.cineM='all';if(!on)S.cineM='off'}toast(cineOff()?'Cinématiques désactivées.':'Cinématiques activées.');fiTools()}
  if(a==='fsnd'){lsS('pdc-snd',lsG('pdc-snd','0')==='1'?'0':'1');if(lsG('pdc-snd','0')==='1')fiSnd('click');fiTools()}
  if(a==='ffont'){const z=cl(+lsG('pdc-zoom','1')+(+v),.8,1.3);lsS('pdc-zoom',z.toFixed(2));fiZoom();toast(`Taille du texte : ${Math.round(z*100)} %`)}}catch(e){}return r}}
// Grands matchs : tunnel, entrée des équipes, hymne
{const _l=lvStart;lvStart=function(f){const r=_l.apply(this,arguments);try{const eu=['ucl','uel','uecl','sc'].includes(f.comp),dby=S.ven&&S.ven.rival===f.opp;if(eu||dby){cine({bg:'night',fr:[{ic:'🚶',t:'Dans le tunnel',s:`Les joueurs de ${cname(S.me)} et de ${cname(f.opp)} se regardent en silence.`},{ic:'🏟️',t:'Entrée des équipes',s:dby?'Le derby ! Le stade gronde.':'Un soir de coupe d’Europe.',snd:'crowd'}].concat(eu?[{ic:'🎶',t:'L’hymne retentit',s:'Les étoiles tournent au rond central.'}]:S.fiHymn?[{ic:'🎶',t:'L’hymne du club',s:'Tout le stade chante d’une seule voix.'}]:[])})}}catch(e){}return r}}
// ---------- Sons ----------
let ACX=null;
function fiSnd(k){if(lsG('pdc-snd','0')!=='1')return;try{ACX=ACX||new (window.AudioContext||window.webkitAudioContext)();const c=ACX,t=c.currentTime,g=c.createGain();g.connect(c.destination);
  if(k==='crowd'||k==='groan'){const len=k==='crowd'?2.2:1.1,b=c.createBuffer(1,c.sampleRate*len,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.sin(Math.PI*i/d.length);const s=c.createBufferSource(),f=c.createBiquadFilter();s.buffer=b;f.type='bandpass';f.frequency.value=k==='crowd'?900:350;f.Q.value=.7;s.connect(f);f.connect(g);g.gain.value=k==='crowd'?.35:.2;s.start(t);return}
  const notes=k==='fanfare'?[523,659,784,1047]:k==='whistle'?[2200,2200]:[880];notes.forEach((fq,i)=>{const o=c.createOscillator(),gg=c.createGain();o.type=k==='whistle'?'sine':'triangle';o.frequency.value=fq;o.connect(gg);gg.connect(c.destination);const st=t+i*(k==='fanfare'?.14:.22);gg.gain.setValueAtTime(.0001,st);gg.gain.exponentialRampToValueAtTime(.18,st+.02);gg.gain.exponentialRampToValueAtTime(.0001,st+(k==='click'?.08:.2));o.start(st);o.stop(st+.25)})}catch(e){}}
{const _s=lvSay;lvSay=function(m,t,k){_s(m,t,k);try{if(k==='g'&&/^(BUT|BUUUT)|transforme !$/.test(t))fiSnd('crowd');else if(/^But de /.test(t))fiSnd('groan')}catch(e){}}}
// ---------- Interface : barre d'outils, taille du texte, raccourcis clavier, nouveautés ----------
function fiZoom(){try{document.body.style.zoom=lsG('pdc-zoom','1')}catch(e){}}
function fiTools(){const kp=document.getElementById('kpis');if(!kp)return;let d=document.getElementById('fitools');if(!d){d=document.createElement('div');d.id='fitools';kp.parentNode.insertBefore(d,kp)}
  d.innerHTML=`<button class="fit" data-a="fcine" title="Cinématiques ${cineOff()?'désactivées':'activées'}" aria-pressed="${!cineOff()}">${cineOff()?'🎬̸':'🎬'}</button><button class="fit" data-a="fsnd" title="Sons" aria-pressed="${lsG('pdc-snd','0')==='1'}">${lsG('pdc-snd','0')==='1'?'🔊':'🔇'}</button><button class="fit" data-a="ffont" data-v="-0.1" title="Texte plus petit">A−</button><button class="fit" data-a="ffont" data-v="0.1" title="Texte plus grand">A+</button>`}
{const _r=render;render=function(){_r.apply(this,arguments);try{if(!document.getElementById('fitools'))fiTools();fiCineScan()}catch(e){}}}
document.addEventListener('keydown',e=>{const tg=e.target,tn=tg&&tg.tagName;if(tn==='INPUT'||tn==='TEXTAREA'||tn==='SELECT'||(tg&&tg.isContentEditable)||e.ctrlKey||e.metaKey||e.altKey)return;
  const cn=document.getElementById('cinegh');if(cn){if(e.key==='Escape'){CQ.length=0;cineNext();e.preventDefault()}else if(e.key===' '||e.key==='Enter'){cn.click();e.preventDefault()}return}
  if(tg&&tg.id==='datebox')return;const ov=document.getElementById('ov'),open=ov&&ov.classList.contains('on');
  if(e.key==='Escape'&&open){const x=ov.querySelector('[data-a=mclose]');if(x){x.click();e.preventDefault()}return}
  if(open||tn==='BUTTON'||tn==='A')return;
  if(e.key===' '){const g=document.getElementById('gobtn');if(g){g.click();e.preventDefault()}}else if(e.key==='n'||e.key==='N'){const s=document.getElementById('skipbtn');if(s&&s.style.display!=='none'){s.click();e.preventDefault()}}});
(()=>{const st=document.createElement('style');st.textContent=`#fitools{display:flex;gap:4px;align-items:center;margin:0 8px 0 auto;flex-shrink:0}.fit{background:transparent;border:1px solid var(--line);color:var(--ink);border-radius:8px;padding:4px 7px;font-size:13px;cursor:pointer;line-height:1}.fit:hover{background:var(--panel)}
.cine{position:fixed;inset:0;z-index:9999;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;cursor:pointer;overflow:hidden;animation:cnIn .35s ease}
.cb-night{background:radial-gradient(circle at 50% 35%,#24324a,#06090f 70%)}.cb-gold{background:radial-gradient(circle at 50% 35%,#c99a1d,#3b2a05 75%)}.cb-red{background:radial-gradient(circle at 50% 35%,#8c2230,#1a0508 75%)}.cb-green{background:radial-gradient(circle at 50% 35%,#1f7a4a,#04140c 75%)}.cb-blue{background:radial-gradient(circle at 50% 35%,#1d4f9c,#050d1d 75%)}.cb-office{background:radial-gradient(circle at 50% 35%,#5a4330,#140d07 75%)}
.cn-st{text-align:center;max-width:640px;padding:0 24px}.cn-ic{font-size:96px;line-height:1.1;animation:cnPop .6s cubic-bezier(.2,1.6,.4,1)}.cn-t{font-size:30px;font-weight:900;margin-top:14px;letter-spacing:.5px;text-transform:uppercase;animation:cnUp .5s .15s both}.cn-s{font-size:17px;opacity:.9;margin-top:10px;animation:cnUp .5s .35s both}
.cn-ft{position:absolute;bottom:22px;left:0;right:0;display:flex;align-items:center;justify-content:center;gap:12px;flex-wrap:wrap}.cn-dots b{display:inline-block;width:8px;height:8px;border-radius:50%;background:rgba(255,255,255,.35);margin:0 3px}.cn-dots b.on{background:#fff}
.cn-b{background:rgba(255,255,255,.12);color:#fff;border:1px solid rgba(255,255,255,.3);border-radius:20px;padding:6px 14px;font-size:13px;cursor:pointer}
.cn-conf i{position:absolute;top:-12px;width:8px;height:14px;border-radius:2px;animation:cnFall 2.6s linear infinite}
@keyframes cnIn{from{opacity:0}to{opacity:1}}@keyframes cnPop{from{transform:scale(.2);opacity:0}to{transform:scale(1);opacity:1}}@keyframes cnUp{from{transform:translateY(16px);opacity:0}to{transform:none;opacity:1}}@keyframes cnFall{to{transform:translateY(110vh) rotate(540deg)}}
@media (prefers-reduced-motion:reduce){.cine,.cn-ic,.cn-t,.cn-s{animation:none}.cn-conf{display:none}}`;document.head.appendChild(st);fiZoom()})();
// Écran des nouveautés après la mise à jour
setTimeout(()=>{if(lsG('pdc-new','')==='lot-28'||cineOff())return;lsS('pdc-new','lot-28');if(S&&S.modal&&S.modal.type==='setup')return;cine({bg:'blue',fr:[{ic:'🎬',k4:'lineup',t:'Toutes les vidéos en 3D',s:'Buts, trophées, recrues, conférences : chaque scène est maintenant filmée aux couleurs de votre club.'},{ic:'🎞️',k4:'tv',t:'Vidéothèque',s:'Accueil › Vidéothèque : revoyez chaque vidéo et vos derniers grands moments.'},{ic:'🗺️',k4:'flight',t:'Carte de détection',s:'Mercato › Carte de détection : un clic sur un pays y envoie votre recruteur.'},{ic:'🏆',k4:'draw',t:'Arbre des coupes et glisser-déposer',s:'Suivez les coupes en tableau et placez vos joueurs en les glissant sur le terrain.'}]})},900);
// ========== Fiche des améliorations · lot 5 (règles de contrat et mercato) ==========
// Bonus titre ou qualification européenne, salaire évolutif, quotas de joueurs formés localement,
// limite de joueurs extra-communautaires, permis de travail en Angleterre, double nationalité,
// clause de non-concurrence entre rivaux, mercato automatique.
const EUSET=['France','Espagne','Allemagne','Italie','Portugal','Pays-Bas','Belgique','Croatie','Danemark','Pologne','Suède','Autriche','Grèce','Irlande','Roumanie','Tchéquie','Hongrie','Slovaquie','Slovénie','Finlande','Bulgarie','Luxembourg'];
const fiHome=()=>CO[ME().c].n;
const fiN2=p=>{natOf(p);if(p.nat2===undefined){const h=hsh(p.n+'n2');p.nat2=!EUSET.includes(p.nat)&&h%4===0?pick(['Portugal','Espagne','Italie','France','Belgique']):null}return p.nat2};
const fiEU=p=>EUSET.includes(natOf(p))||!!fiN2(p);
const fiHG=p=>!!(p.youth||p.hg||p.stag)||(natOf(p)===fiHome()&&p.age<=23&&!p.from);
const FILIM=4;
const fiNonEU=()=>S.squad.filter(p=>!p.loan&&!fiEU(p)).length;
function fiRuleBlock(p){const C=ME();if(CO[C.c].n==='Angleterre'){if(!fiEU(p)&&natOf(p)!=='Angleterre'&&natOf(p)!=='Écosse'){const need=lgMean(C.c,C.d)-3;if(p.ovr<need)return `Permis de travail refusé : ${p.n} (${natOf(p)}) n’a pas assez de sélections ni un niveau suffisant (note ${p.ovr}, minimum ${Math.round(need)}).`}return null}
  if(!fiEU(p)&&fiNonEU()>=FILIM)return `Limite atteinte : vous avez déjà ${FILIM} joueurs extra-communautaires. ${p.n} (${natOf(p)}) ne peut pas être inscrit. Vendez ou prêtez un joueur hors UE d’abord.`;return null}
{const _o=ctOpen;ctOpen=function(p,mode,fee){if(mode!=='ext'&&mode!=='opt'){const b=fiRuleBlock(p);if(b){toast(b);news(b);return}}_o(p,mode,fee);const M=S.modal;if(M&&M.type==='contract'){M.o.tb=0;M.o.inc=0}}}
{const _s=ctScore;ctScore=function(p,M){let s=_s(p,M);const o=M.o,d=M.d;if(o.tb)s+=o.tb/(d.w*48)*.5*(ME().s>=lgMean(ME().c,ME().d)?1:.5);if(o.inc)s+=o.inc*.012*(p.age<=26?1.2:.8);return s}}
{const _c=ctCost;ctCost=function(p,M){const c=_c(p,M),o=M.o;if(o.inc&&o.y>1){let extra=0;for(let k=1;k<o.y;k++)extra+=o.w*48*(Math.pow(1+o.inc/100,k)-1);c.total+=Math.round(extra)}return c}}
{const _s=ctSign;ctSign=function(p,M){const o=M.o;_s(p,M);p.tb=o.tb||0;p.inc=o.inc||0;if(o.tb||o.inc)news(`Clauses du contrat de ${p.n} :${o.tb?` bonus de ${eur(o.tb)} en cas de titre ou de qualification européenne`:''}${o.tb&&o.inc?',':''}${o.inc?` salaire en hausse de ${o.inc} % chaque saison`:''}.`)}}
// champs ajoutés à la fenêtre de contrat
{const _m=modal;modal=function(){_m.apply(this,arguments);try{const M=S.modal;if(!M||M.type!=='contract')return;const ov=$('ov'),lab=ov&&ov.querySelector('label[for="ct-rc"]');if(!lab||ov.querySelector('#ct-tb'))return;const p=ctPlayer(M);
  lab.insertAdjacentHTML('beforebegin',`<label for="ct-tb">Bonus titre ou qualification européenne (€)</label><input type="number" id="ct-tb" min="0" step="10000" value="${M.o.tb||0}" data-in="ct" data-v="tb" style="width:100%"><div class="mut">Versé seulement si le club est champion, gagne la coupe ou se qualifie pour l’Europe.</div>
  <label for="ct-inc">Hausse de salaire chaque saison (%)</label><select id="ct-inc" data-in="ct" data-v="inc">${[0,3,5,8,10].map(v=>`<option value="${v}" ${(M.o.inc||0)===v?'selected':''}>${v?'+'+v+' % par an':'Salaire fixe'}</option>`).join('')}</select><div class="mut">Un salaire qui augmente plaît aux jeunes joueurs.</div>
  ${p?`<div class="mut">Nationalité : ${esc(natOf(p))}${fiN2(p)?` (double nationalité ${esc(p.nat2)} : compte comme européen)`:''}${fiEU(p)?'':' · extra-communautaire'}.</div>`:''}`)}catch(e){}}}
// bonus titre et salaires évolutifs en fin de saison
{const _e=endSeason;endSeason=function(){_e();try{const s=S.sum;if(s&&(s.pos===1||s.cup||(s.eu&&s.eu.length))){const L=S.squad.filter(p=>p.tb>0);if(L.length){const t=L.reduce((a,p)=>a+p.tb,0);cashOut('Primes de résultats',t);news(`Bonus de résultats versés à ${L.length} joueur${L.length>1?'s':''} : ${eur(t)}.`)}}}catch(e){}}}
{const _n=newSeason;newSeason=function(){_n();try{if(S.over||(S.modal&&S.modal.type==='fired'))return;S.squad.forEach(p=>{if(p.inc>0&&!p.loan)p.w=Math.round(p.w*(1+p.inc/100)/50)*50})}catch(e){}}}
// quotas de joueurs formés localement : contrôle à la fermeture des fenêtres
function fiQuota(){const hg=S.squad.filter(p=>!p.loan&&fiHG(p)).length;if(hg<4){const f=rnd(50e3+ME().s*2e3);cashOut('Amendes de la ligue',f);S.pop=cl(S.pop-1,5,100);news(`Liste des joueurs : seulement ${hg} joueur${hg>1?'s':''} formé${hg>1?'s':''} localement (minimum 4). Amende de ${eur(f)}.`)}else news(`Liste des joueurs validée par la ligue : ${hg} joueurs formés localement, ${fiNonEU()} extra-communautaire${fiNonEU()>1?'s':''}.`)}
{const _w=weekClose;weekClose=function(){const o=winOpen();_w();try{if(S.fiWin===true&&!winOpen())fiQuota();S.fiWin=winOpen()}catch(e){}}}
// clause de non-concurrence : certains joueurs du rival ne peuvent pas venir chez vous
{const _t=tnegOpen;tnegOpen=function(p,amt){try{if(p&&S.ven&&p.club===S.ven.rival&&hsh(p.n+'ncc')%3===0){const m=`Transfert impossible : le contrat de ${p.n} contient une clause de non-concurrence qui interdit un départ chez ${cname(S.me)}, le grand rival.`;toast(m);news(m);return}}catch(e){}return _t.apply(this,arguments)}}
// mercato automatique
function fiAutoMerc(){if(!winOpen()){toast('Le mercato est fermé.');return}const log=[];const need=mzNeeds().filter(x=>x.pr>15).slice(0,2);let budget=Math.max(0,S.money*.45);
  need.forEach(n=>{const c=S.market.filter(p=>p.club!=null&&p.pos===n.pos&&!p.pre&&p.ovr>=n.avg+2&&(p.ask||pval(p))<=budget&&!fiRuleBlock(p)&&!(S.ven&&p.club===S.ven.rival)).sort((a,b)=>(b.ovr-b.age/3)-(a.ovr-a.age/3))[0];if(!c)return;const fee=c.ask||pval(c);
    S.market=S.market.filter(x=>x!==c);cashOut('Achats de joueurs',fee);c.ct=RI(2,4);c.w=wageFor(c);c.hap=75;signP(c,fee);budget-=fee;log.push(`${c.n} (${POSN[c.pos].toLowerCase()}, ${c.ovr}) pour ${eur(fee)}`)});
  const T=teamAvg(),surplus=S.squad.filter(p=>!p.loan&&!p.youth&&p.ovr<T-6&&p.age>=27).sort((a,b)=>a.ovr-b.ovr).slice(0,Math.max(0,S.squad.length-26)+1);
  surplus.forEach(p=>{const v=rnd(pval(p)*R(.8,1));fiOut(p,v,`${p.n} vendu ${eur(v)} (mercato automatique).`);log.push(`vente de ${p.n} (${eur(v)})`)});
  const m=log.length?`Mercato automatique : ${log.join(', ')}.`:'Mercato automatique : aucune opération intéressante dans votre budget.';news(m);toast(m)}
{const _a=act;act=function(a,v,b){if(a==='fiauto'){fiAutoMerc();render();return}return _a(a,v,b)}}
{const _v=V.mercato;V.mercato=function(){const h=_v.apply(this,arguments);try{const i=h.indexOf('</div>');const hg=S.squad.filter(p=>!p.loan&&fiHG(p)).length;const bar=`<div class="card tint" style="margin:0 0 12px;flex-direction:row;flex-wrap:wrap;align-items:center;gap:12px"><span>Formés localement : <b>${hg}</b> / 4 minimum</span><span>Extra-communautaires : <b>${fiNonEU()}</b> / ${CO[ME().c].n==='Angleterre'?'permis de travail':FILIM}</span><button class="sm" data-a="fiauto" ${winOpen()?'':'disabled'} title="Achète et vend automatiquement selon les besoins de l’effectif">Mercato automatique</button></div>`;return i<0?bar+h:h.slice(0,i+6)+bar+h.slice(i+6)}catch(e){return h}}}
// ========== Fiche des améliorations · lot 6 (Matchs) ==========
// Rapport sur l'adversaire, composition probable, forme des 5 derniers matchs, confrontations historiques,
// style adverse et contre-tactique de l'adjoint, tireur de penalty désigné, vice-capitaine, arbitre plus ou moins
// sévère, engagement dans les tacles, marquage individuel, automatismes, horaire et diffusion télé, résumés des
// anciens matchs, graphique de domination et xG, réaction des supporters, équipe type de la journée, match de
// charité, supporters interdits de déplacement, titre décidé à la dernière journée.
const STY=[['possession','garde le ballon et use ses adversaires','Bloc compact et contres rapides'],['contre','attend bas et contre très vite','Garder le ballon, ne pas trop s’exposer'],['pressing','presse haut et étouffe la relance','Jeu long pour sauter le pressing'],['physique','joue dur et cherche les duels','Faire circuler vite le ballon au sol'],['ailes','déborde et centre beaucoup','Défense resserrée, latéraux prudents']];
const fiSty=id=>STY[hsh(cname(id)+'sty')%STY.length];
const REFS=['M. Turpin','M. Letexier','M. Bastien','Mme Frappart','M. Millot','M. Brisard','M. Gaillouste','M. Dechepy'];
const fiRef=f=>{const k=hsh((f.opp||0)+':'+S.day+':'+S.year);return {n:REFS[k%REFS.length],k:[.7,1,1,1.3,1.6][(k>>>3)%5]}};
const fiKick=f=>{const k=hsh(S.day+':'+f.opp);const wd=S.cal[S.day]?S.cal[S.day].wd:0;const h=isEU(f)?21:[13,15,17,19,21][k%5];return {h,tv:h>=19?pick2(k,['Canal+','beIN Sports','Prime Video','DAZN']):h===13?'chaîne régionale':'beIN Sports 2'}};
const pick2=(k,L)=>L[(k>>>5)%L.length];
const fmt5=L=>Array.from(L||[]).slice(-5).map(r=>`<span class="tag ${r==='V'?'g':r==='D'?'r':''}" style="min-width:18px;text-align:center">${r}</span>`).join(' ')||'<span class="mut">—</span>';
function fiH2H(opp){const L=(S.fiH2H||{})[opp]||[];if(!L.length)return 'Première confrontation sous votre présidence.';const v=L.filter(x=>x.gf>x.ga).length,n=L.filter(x=>x.gf===x.ga).length,d=L.length-v-n;return `${L.length} match${L.length>1?'s':''} : ${v} V, ${n} N, ${d} D. Dernier : ${L[L.length-1].gf}-${L[L.length-1].ga} (${L[L.length-1].y}).`}
function fiVice(){const v=VST();return S.squad.filter(p=>!p.loan&&p.id!==v.capt).sort((a,b)=>lead(b)*3+b.age/4-(lead(a)*3+a.age/4))[0]}
function fiReport(){const nx=nextFix();if(!nx)return '';const f=nx.f,o=S.clubs[f.opp],P=power(),st=fiSty(f.opp),ref=fiRef(f),ko=fiKick(f),{sel}=xi();const diff=P.ov-o.s;
  const tk=S.fiPk&&sel.find(p=>p.id===S.fiPk)?S.fiPk:0,cands=sel.filter(p=>p.pos!=='G');const v=fiVice();
  return `<div class="card" style="margin-bottom:14px"><div class="row"><h3>Rapport d’avant-match · ${esc(cname(f.opp))}</h3><span class="mut">${nx.i===S.day?'aujourd’hui':'dans '+(nx.i-S.day)+' j'} · ${f.home?'domicile':'extérieur'} · coup d’envoi ${ko.h} h (${esc(ko.tv)})</span></div>
  <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px">
   <div><b>Niveau</b><div class="mut">Adversaire ${o.s.toFixed?o.s.toFixed(1):o.s} contre ${P.ov.toFixed(1)} pour vous : ${diff>3?'vous êtes favori':diff<-3?'match très difficile':'match équilibré'}.</div></div>
   <div><b>Style de jeu</b><div class="mut">Il ${st[1]}. L’adjoint conseille : ${st[2].toLowerCase()}.</div></div>
   <div><b>Composition probable</b><div class="mut">Joueur à surveiller : ${esc(oppScorer(f.opp))}.</div></div>
   <div><b>Forme (5 derniers)</b><div>Vous ${fmt5(ME().t.f)}</div><div>Eux ${fmt5(o.t&&o.t.f)}</div></div>
   <div><b>Confrontations</b><div class="mut">${fiH2H(f.opp)}</div></div>
   <div><b>Arbitre</b><div class="mut">${ref.n}, ${ref.k>1.2?'très sévère':ref.k<.9?'laisse jouer':'dans la moyenne'}.</div></div></div>
  <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;margin-top:8px">
   <label>Tireur de penalty<select data-in="fipk"><option value="0">Automatique</option>${cands.map(p=>`<option value="${p.id}" ${tk===p.id?'selected':''}>${esc(p.n)} (${p.ovr})</option>`).join('')}</select></label>
   <label>Engagement dans les duels<select data-in="fitk">${['Prudent (moins de cartons)','Normal','Appuyé (plus de duels gagnés, plus de cartons)'].map((n,i)=>`<option value="${i}" ${(S.fiTk??1)===i?'selected':''}>${n}</option>`).join('')}</select></label>
   <label>Marquage individuel<select data-in="fimk"><option value="0" ${S.fiMk?'':'selected'}>Aucun</option><option value="1" ${S.fiMk?'selected':''}>Sur ${esc(oppScorer(f.opp))}</option></select></label>
   <div class="mut">Capitaine : ${esc((S.squad.find(p=>p.id===VST().capt)||{n:'—'}).n)} · vice-capitaine : ${esc(v?v.n:'—')}</div></div></div>`}
document.addEventListener('change',e=>{const d=e.target.dataset;if(!d||!d.in)return;if(d.in==='fipk')S.fiPk=+e.target.value;else if(d.in==='fitk')S.fiTk=+e.target.value;else if(d.in==='fimk')S.fiMk=+e.target.value;else return;save()});
{const _c=V.calendrier;V.calendrier=function(){const h=_c.apply(this,arguments);try{const r=fiReport();if(!r)return h;const i=h.indexOf('</div>');return i<0?r+h:h.slice(0,i+6)+r+h.slice(i+6)}catch(e){return h}}}
// effets en match : tireur désigné, arbitre, engagement, marquage, automatismes
{const _b=fiBestTaker;fiBestTaker=function(M){const p=S.fiPk&&M.xi.includes(S.fiPk)?lvP(S.fiPk):null;return p||_b(M)}}
{const _l=lvStart;lvStart=function(f){const r=_l.apply(this,arguments);try{const M=lvM();if(M){const ref=fiRef(f),tk=S.fiTk??1;S.fiRefK=ref.k*[.6,1,1.6][tk];if(tk===2){M.mf*=1.03;M.ma*=.97}if(tk===0){M.mf*=.98}
  if(S.fiMk){M.ma*=.95;M.mf*=.98}const ids=M.xi.slice().sort().join(',');const prev=S.fiLastXI||'';const same=prev?M.xi.filter(id=>prev.split(',').includes(String(id))).length:0;S.fiAuto=same>=9?Math.min(5,(S.fiAuto||0)+1):same>=7?S.fiAuto||0:0;S.fiLastXI=ids;M.mf*=1+.012*S.fiAuto;
  lvSay(0,`Arbitre : ${ref.n}. Coup d’envoi à ${fiKick(f).h} h.${S.fiAuto>=3?' Les automatismes sont rodés : même ossature depuis plusieurs matchs.':''}`,'')}}catch(e){}return r}}
// graphique de domination et xG
{const _t=lvTick;lvTick=function(){const M=lvM();const g=_t.apply(this,arguments);try{if(M&&M.fi){const F=M.fi;F.dm=F.dm||[];if(F.dm.length<=M.min)F.dm[M.min]=(F.sh[0]-F.sh[1])+(M.gf-M.ga)*2;F.xg=[F.sh[0]*.07+F.ot[0]*.18,F.sh[1]*.07+F.ot[1]*.18]}}catch(e){}return g}}
{const _m=modal;modal=function(){_m.apply(this,arguments);try{const M=S.modal;if(!M||M.type!=='live'||!M.fi||!M.fi.dm)return;const bd=$('ov').querySelector('.bd');if(!bd||bd.querySelector('.fidom'))return;const D=Array.from(M.fi.dm,x=>+x||0),mx=Math.max(4,...D.map(Math.abs)),W=300,H=40;
  const pts=D.map((v,i)=>`${(i/95*W).toFixed(1)},${(H/2-v/mx*H/2).toFixed(1)}`).join(' ');const xg=M.fi.xg||[0,0];
  bd.insertAdjacentHTML('beforeend',`<div class="fidom mut" style="margin-top:6px"><div class="row"><span>Domination</span><span>xG ${xg[0].toFixed(2)} – ${xg[1].toFixed(2)}</span></div><svg viewBox="0 0 ${W} ${H}" width="100%" height="${H}" role="img" aria-label="Domination du match minute par minute"><line x1="0" y1="${H/2}" x2="${W}" y2="${H/2}" stroke="currentColor" stroke-opacity=".3"/><polyline points="${pts}" fill="none" stroke="var(--acc,#2a9d5c)" stroke-width="2"/></svg></div>`)}catch(e){}}}
// fin de match : confrontations, résumés, réaction des supporters, équipe type de la journée
{const _a=act;act=function(a,v,b){if(a==='lvend'){try{const M=lvM();if(M){const H=S.fiH2H||(S.fiH2H={});(H[M.opp]=H[M.opp]||[]).push({y:seasonLbl(),gf:M.gf,ga:M.ga});
  const R=S.fiRep||(S.fiRep=[]);R.unshift({d:fdate(S.cal[S.day].date,{day:'numeric',month:'short'}),opp:cname(M.opp),gf:M.gf,ga:M.ga,xg:M.fi&&M.fi.xg?M.fi.xg.map(x=>+x.toFixed(2)):null,k:M.com.filter(c=>c.k==='g'||c.k==='b').slice(0,8).reverse().map(c=>`${c.m}′ ${c.t}`)});S.fiRep=R.slice(0,10);
  const res=M.gf>M.ga?'V':M.gf<M.ga?'D':'N',mood=S.ven&&S.ven.ultra?S.ven.ultra.mood:60;
  const txt=res==='V'?pick(['Les supporters chantent longtemps après le coup de sifflet final.','Les tribunes réservent une ovation aux joueurs.']):res==='N'?pick(['Quelques sifflets se mêlent aux applaudissements.','Le public reste partagé.']):mood<45?'Bronca dans les tribunes : les supporters exigent des explications.':'Les supporters encouragent malgré la défaite.';
  if(res==='D'&&S.ven&&S.ven.ultra)S.ven.ultra.mood=cl(S.ven.ultra.mood-1.5,0,100);toast(txt)}}catch(e){}}return _a(a,v,b)}}
{const _r=rateMatch;rateMatch=function(lineup,m,M){_r.apply(this,arguments);try{if(m&&m.comp==='L'&&M.notes&&M.notes[0]&&M.notes[0].note>=7.6&&Math.random()<.7)news(`${M.notes[0].n} figure dans l’équipe type de la journée (note ${M.notes[0].note}).`)}catch(e){}}}
// résumés des derniers matchs dans le calendrier
{const _c=V.calendrier;V.calendrier=function(){let h=_c.apply(this,arguments);try{const R=S.fiRep||[];if(R.length)h+=`<div class="card" style="margin-top:14px"><h3>Résumés des derniers matchs</h3>${R.map(r=>`<details><summary><b>${esc(r.d)}</b> · ${esc(r.opp)} ${r.gf}-${r.ga}${r.xg?` <span class="mut">(xG ${r.xg[0]} – ${r.xg[1]})</span>`:''}</summary><ul class="mut" style="margin:4px 0 8px">${r.k.map(x=>`<li>${esc(x)}</li>`).join('')||'<li>Pas de temps fort.</li>'}</ul></details>`).join('')}</div>`}catch(e){}return h}}
// événements
evF('fichar',2,()=>!S.fiChar||S.fiChar<S.year,()=>({t:'Match de charité',txt:'Une association propose un match de charité contre une sélection d’anciennes gloires, au profit des hôpitaux de la région.',o:[['Accepter (fatigue légère)',{pop:3,fr:-6,mood:3,fx:'char'}],['Refuser poliment',{pop:-.5}]]}));
FX.char=()=>{S.fiChar=S.year;news('Match de charité disputé à guichets fermés : toute la recette est reversée aux hôpitaux.')};
evF('fiban',2,()=>S.ven&&S.ven.ultra&&S.ven.ultra.mood<50,()=>({t:'Supporters interdits de déplacement',txt:'Après des incidents, la préfecture interdit le déplacement de vos supporters pour le prochain match à l’extérieur. Les groupes de supporters demandent au club de protester.',o:[['Protester officiellement',{mood:5,pop:-.5}],['Appeler au calme',{mood:-4,pop:1}]]}));
evF('fitv',2,()=>true,()=>{const g=rnd(80e3+ME().s*3e3);return {t:'Horaire de la télévision',txt:`Le diffuseur veut déplacer votre prochain match à domicile au dimanche 13 h, un horaire peu apprécié des supporters. Il offre ${eur(g)} de compensation.`,o:[['Accepter',{cashin:g,mood:-4}],['Refuser',{mood:2}]]}});
// gardien blessé sans remplaçant
{const _s=lvSay;lvSay=function(m,t,k){if(/se blesse et plus aucun changement/.test(t)){const M=lvM();const gk=M&&M.xi.map(lvP).some(p=>p&&p.pos==='G');if(M&&!gk){t+=' Un joueur de champ enfile les gants du gardien !';M.ma*=1.15}}return _s(m,t,k)}}
// titre décidé à la dernière journée
{const _e=endSeason;endSeason=function(){_e();try{const s=S.sum,C=ME();if(s&&s.pos===1){const t=table(lk(C.c,C.d)),sec=S.clubs[t[1]];if(sec&&C.t.pts-sec.t.pts<=3){news(`Le titre s’est joué lors de la dernière journée, avec ${C.t.pts-sec.t.pts} point${C.t.pts-sec.t.pts>1?'s':''} d’avance sur ${cname(t[1])} !`);cine({bg:'gold',conf:1,fr:[{ic:'⏱️',t:'Suspense jusqu’au bout',s:'Le titre se décide lors de la dernière journée !',snd:'crowd'}]})}}}catch(e){}}}
// ========== Fiche des améliorations · lot 7 (Effectif) ==========
// Fiche joueur détaillée : attributs (vitesse, endurance, puissance, vision, mental en grand match, régularité),
// radar, comparaison avec la moyenne du poste, rôle préféré, pied fort, taille et poids, notes et étiquettes,
// favoris ; contrats qui arrivent à échéance ; mentor, mal du pays, famille, opération, rechute longue,
// retour progressif, psychologue, polémique sur les réseaux, fidélité au club, fin de carrière au club,
// ancien joueur devenu adjoint, primes de sélection, liste européenne limitée.
const ATT=[['vit','Vitesse',{A:2,M:0,D:-1,G:-4}],['end','Endurance',{A:0,M:2,D:1,G:-3}],['pui','Puissance',{A:1,M:0,D:2,G:0}],['vis','Vision du jeu',{A:0,M:3,D:-1,G:-2}],['grd','Mental en grand match',{A:0,M:0,D:0,G:0}],['reg','Régularité',{A:-1,M:1,D:1,G:2}]];
function fiAtt(p){if(!p.fat){const o={};ATT.forEach(([k,,b],i)=>{const h=hsh(p.n+k);o[k]=cl(Math.round(p.ovr/5.2+(b[p.pos]||0)+((h%9)-4)*.8),1,20)});const h=hsh(p.n+'body');o.pied=['droit','droit','droit','gauche','gauche','des deux pieds'][h%6];o.cm=(p.pos==='G'?185:p.pos==='D'?182:p.pos==='A'?180:176)+((h>>>3)%13)-6;o.kg=Math.round(o.cm-105+((h>>>7)%9)-4);
  o.role={G:['Gardien classique','Gardien libéro'],D:['Défenseur central stoppeur','Latéral offensif','Relanceur'],M:['Récupérateur','Meneur de jeu','Box-to-box','Milieu offensif'],A:['Avant-centre de surface','Ailier de débordement','Faux neuf','Renard des surfaces']}[p.pos][(h>>>11)%({G:2,D:3,M:4,A:4}[p.pos])];p.fat=o}
  const o=p.fat;ATT.forEach(([k,,b])=>{o[k]=cl(Math.round(p.ovr/5.2+(b[p.pos]||0)+((hsh(p.n+k)%9)-4)*.8),1,20)});return o}
function fiRadar(p){const a=fiAtt(p),L=S.squad.filter(x=>x.pos===p.pos&&x!==p),avg={};ATT.forEach(([k])=>{avg[k]=L.length?L.reduce((s,x)=>s+fiAtt(x)[k],0)/L.length:10});const R=70,c=90,n=ATT.length;
  const pt=(v,i)=>{const t=-Math.PI/2+i*2*Math.PI/n,r=v/20*R;return `${(c+r*Math.cos(t)).toFixed(1)},${(c+r*Math.sin(t)).toFixed(1)}`};
  const grid=[5,10,15,20].map(v=>`<polygon points="${ATT.map((_,i)=>pt(v,i)).join(' ')}" fill="none" stroke="currentColor" stroke-opacity=".15"/>`).join('');
  const lab=ATT.map(([,n],i)=>{const t=-Math.PI/2+i*2*Math.PI/ATT.length,x=c+(R+14)*Math.cos(t),y=c+(R+14)*Math.sin(t);return `<text x="${x.toFixed(0)}" y="${y.toFixed(0)}" font-size="9" text-anchor="middle" fill="currentColor">${n.split(' ')[0]}</text>`}).join('');
  return `<svg viewBox="-34 -6 248 192" width="250" height="194" role="img" aria-label="Radar des attributs de ${esc(p.n)}">${grid}<polygon points="${ATT.map(([k],i)=>pt(avg[k],i)).join(' ')}" fill="currentColor" fill-opacity=".08" stroke="currentColor" stroke-opacity=".4" stroke-dasharray="3 2"/><polygon points="${ATT.map(([k],i)=>pt(a[k],i)).join(' ')}" fill="#2a9d5c" fill-opacity=".35" stroke="#2a9d5c" stroke-width="2"/>${lab}</svg>`}
function fiCard(){const p=S.squad.find(x=>x.id===S.fiSel);const opts=[...S.squad].sort((a,b)=>PORD[a.pos]-PORD[b.pos]||b.ovr-a.ovr).map(x=>`<option value="${x.id}" ${x.id===S.fiSel?'selected':''}>${S.fiFav&&S.fiFav.includes(x.id)?'★ ':''}${x.pos} · ${esc(x.n)}</option>`).join('');
  let h=`<div class="card" style="margin-bottom:14px"><div class="row"><h3>Fiche joueur</h3><select data-in="fisel" aria-label="Choisir un joueur"><option value="0">Choisir un joueur…</option>${opts}</select></div>`;
  if(p){const a=fiAtt(p),ss=p.ss||{},car=p.car||{},tags=(S.fiTags||{})[p.id]||'',note=(S.fiNotes||{})[p.id]||'',fav=S.fiFav&&S.fiFav.includes(p.id);
   h+=`<div style="display:flex;gap:18px;flex-wrap:wrap;align-items:flex-start"><div>${fiRadar(p)}<div class="mut" style="font-size:12px">Vert : ${esc(p.n.split(' ').pop())} · pointillés : moyenne des ${POSN[p.pos].toLowerCase()}s du club</div></div>
   <div style="flex:1;min-width:220px">${ATT.map(([k,n])=>`<div class="row"><span>${n}</span><b>${a[k]} / 20</b></div>`).join('')}
   <div class="row"><span>Rôle préféré</span><b>${a.role}</b></div><div class="row"><span>Pied fort</span><b>${a.pied}</b></div><div class="row"><span>Taille, poids</span><b>${a.cm} cm, ${a.kg} kg</b></div>
   <div class="row"><span>Nationalité</span><b>${esc(natOf(p))}${p.nat2?' / '+esc(p.nat2):''}</b></div><div class="row"><span>Saison</span><b>${ss.mj||0} matchs, ${ss.b||0} buts, ${ss.pd||0} passes${ss.mj?', note '+(ss.n/ss.mj).toFixed(2):''}</b></div><div class="row"><span>Carrière au club</span><b>${car.mj||0} matchs, ${car.b||0} buts</b></div>${p.obj?`<div class="row"><span>Objectif de la saison</span><b>${esc(p.obj.lab)}</b></div>`:''}${p.jdm?`<div class="row"><span>Joueur du mois</span><b>${p.jdm} fois</b></div>`:''}</div>
   <div style="flex:1;min-width:220px"><label>Étiquettes (séparées par des virgules)<input data-in="fitag" value="${esc(tags)}" placeholder="à vendre, à surveiller…" style="width:100%"></label><label>Notes personnelles<textarea data-in="finote" rows="4" style="width:100%">${esc(note)}</textarea></label><button class="sm" data-a="fifav">${fav?'★ Retirer des favoris':'☆ Ajouter aux favoris'}</button></div></div>`}
  const end=S.squad.filter(x=>!x.loan&&x.ct===1);if(end.length)h+=`<div class="react" style="margin-top:10px">Contrats qui se terminent en juin : ${end.map(x=>esc(x.n)).join(', ')}. Prolongez-les ou ils partiront libres.</div>`;
  return h+'</div>'}
document.addEventListener('change',e=>{const d=e.target.dataset;if(!d||!d.in)return;if(d.in==='fisel'){S.fiSel=+e.target.value;render()}else if(d.in==='fitag'){(S.fiTags=S.fiTags||{})[S.fiSel]=e.target.value.slice(0,80);save()}else if(d.in==='finote'){(S.fiNotes=S.fiNotes||{})[S.fiSel]=e.target.value.slice(0,500);save()}});
{const _a=act;act=function(a,v,b){if(a==='fifav'){const F=S.fiFav=S.fiFav||[];const i=F.indexOf(S.fiSel);if(i>=0)F.splice(i,1);else F.push(S.fiSel);render();return}return _a(a,v,b)}}
{const _v=V.effectif;V.effectif=function(){const h=_v.apply(this,arguments);try{const i=h.indexOf('</div>');return h.slice(0,i+6)+fiCard()+h.slice(i+6)}catch(e){return h}}}
// mental en grand match
{const _l=lvStart;lvStart=function(f){const r=_l.apply(this,arguments);try{const M=lvM();if(M&&(isEU(f)||(S.ven&&S.ven.rival===f.opp)||f.comp==='CUP')){const L=M.xi.map(lvP).filter(Boolean),g=L.reduce((s,p)=>s+fiAtt(p).grd,0)/Math.max(1,L.length);M.mf*=1+(g-10)*.006}}catch(e){}return r}}
// blessures longues, opération, retour progressif
{const _w=weekClose;weekClose=function(){_w();try{S.squad.forEach(p=>{if(p.inj>=45)p.fiLong=1;if(p.fiLong&&!p.inj){p.fiLong=0;p.fiRet=2;if(Math.random()<.5&&p.ovr>45){p.ovr--;news(`${p.n} est de retour après une longue blessure, mais il a perdu un peu de son niveau (note ${p.ovr}). Reprise progressive.`)}else news(`${p.n} est de retour après une longue blessure. Reprise progressive pendant deux semaines.`)}else if(p.fiRet){p.fiRet--}});
  if(S.fiPsy)S.squad.forEach(p=>{if((p.hap||65)<55)p.hap=Math.min(100,(p.hap||65)+1.5)});if(S.fiPsy)addW('dep','Psychologue du sport',4500)}catch(e){}}}
// primes de sélection
{const _i=intlWeek;intlWeek=function(){const n0=S.news[0];_i();try{const t=S.news[0];if(t!==n0&&/^Trêve internationale : (\d+)/.test(t.t)){const n=+RegExp.$1,v=n*25e3;cashIn('Indemnités des sélections',v);t.t+=` La fédération verse ${eur(v)} d’indemnités au club.`}}catch(e){}}}
// liste européenne limitée à 25 joueurs
{const _n=newSeason;newSeason=function(){const old=S.squad.filter(p=>p.age>=33).map(p=>({id:p.id,n:p.n,l:lead(p)}));_n();try{if(S.over||(S.modal&&S.modal.type==='fired'))return;
  const ret=old.filter(o=>!S.squad.some(p=>p.id===o.id)).sort((a,b)=>b.l-a.l)[0];if(ret&&Math.random()<.5){const s=S.staff.adj;if(s){s.r=Math.min(99,s.r+3)}news(`${ret.n} a pris sa retraite et rejoint le staff comme entraîneur adjoint. Son expérience profite au groupe.`)}
  const eu=['ucl','uel','uecl'].some(k=>S.eu[k]&&S.eu[k].ids&&S.eu[k].ids.includes(S.me));if(eu&&S.squad.length>25){const out=[...S.squad].filter(p=>!p.loan).sort((a,b)=>a.ovr-b.ovr).slice(0,S.squad.length-25);out.forEach(p=>p.noEU=1);news(`Liste européenne : 25 joueurs maximum. Non inscrits : ${out.map(p=>p.n).join(', ')}.`)}else S.squad.forEach(p=>delete p.noEU);
  S.squad.forEach(p=>{p.sz=p.sz||0;if((p.sz===10||p.sz===8)&&!p.fiOCM){p.fiOCM=1;p.hap=Math.min(100,(p.hap||65)+10);news(`${p.n} entame sa ${p.sz+1}e saison au club : un vrai fidèle, adoré des supporters.`);S.pop=cl(S.pop+.5,5,100)}})}catch(e){}}}
// événements
const fiPair=()=>{for(const p of S.squad.filter(p=>!p.loan&&p.age>=30))for(const q of S.squad.filter(q=>!q.loan&&q.age<=20&&q.pos===p.pos&&!q.mentor))return [p,q];return null};
evF('fiment',2,()=>!!fiPair(),()=>{const [p,q]=fiPair();return {t:'Mentor',txt:`${p.n} (${p.age} ans) propose de prendre sous son aile ${q.n} (${q.age} ans), qui joue au même poste.`,pid:p.id,pid2:q.id,o:[['Accepter',{hap:5,hap2:8,fx:'ment'}],['Laisser le jeune se débrouiller',{}]]}});
FX.ment=M=>{const q=byId(S.squad,M.pid2);if(q){q.mentor=M.pid;q.prog=(q.prog||0)+1;grow(q,0)}};
evF('fihome',2,()=>S.squad.some(p=>!p.loan&&p.age<=24&&natOf(p)!==CO[ME().c].n),()=>{const p=pick(fiSq(p=>p.age<=24&&natOf(p)!==CO[ME().c].n));return {t:'Mal du pays',txt:`${p.n} (${natOf(p)}) a le mal du pays. Il dort mal et ses performances baissent.`,pid:p.id,o:[['Faire venir sa famille (20 000 €)',{cost:20e3,hap:12}],['Lui accorder trois jours chez lui',{hap:6,fr:-1,inj:3}],['Ne rien faire',{hap:-10}]]}});
evF('fifam',2,()=>S.squad.length>14,()=>{const p=pick(fiSq(p=>p.age>=24));return {t:'Heureux événement',txt:`${p.n} vient de devenir papa ! Il demande quelques jours pour profiter de sa famille.`,pid:p.id,o:[['Accorder un congé',{hap:10,inj:4,mor:1}],['Le garder pour le prochain match',{hap:-8}]]}});
evF('fiop',2,()=>S.squad.some(p=>p.inj>=20),()=>{const p=pick(S.squad.filter(p=>p.inj>=20));return {t:'Opération chirurgicale ?',txt:`Le médecin propose d’opérer ${p.n} (${p.inj} jours d’absence prévus). L’opération raccourcit la convalescence mais coûte cher, avec un petit risque.`,pid:p.id,o:[['Opérer (60 000 €)',{cost:60e3,fx:'opgo'}],['Soins classiques',{}]]}});
FX.opgo=M=>{const p=byId(S.squad,M.pid);if(!p)return;if(Math.random()<.85){p.inj=Math.max(1,Math.round(p.inj*.55));news(`Opération réussie pour ${p.n} : retour prévu dans ${p.inj} jours.`)}else{p.inj+=10;news(`Complications après l’opération de ${p.n} : 10 jours d’absence de plus.`)}};
evF('fipsy',1,()=>!S.fiPsy,()=>({t:'Psychologue du sport',txt:'Le staff propose d’embaucher un psychologue du sport pour accompagner les joueurs en manque de confiance.',o:[['L’embaucher (4 500 €/sem.)',{mor:2,fx:'psy'}],['Pas besoin',{}]]}));
FX.psy=()=>{S.fiPsy=1;news('Un psychologue du sport rejoint le staff : les joueurs en difficulté seront accompagnés.')};
evF('fisoc',2,()=>S.squad.length>14,()=>{const p=pick(fiSq(p=>p.age<=28));return {t:'Polémique sur les réseaux sociaux',txt:`Une vidéo de ${p.n} en soirée la veille d’un entraînement circule sur les réseaux sociaux. Les supporters s’agacent.`,pid:p.id,o:[['Amende et excuses publiques',{cash:30e3,hap:-8,pop:1}],['Le défendre : c’était un jour de repos',{hap:6,pop:-1.5}]]}});
evF('fifin',2,()=>S.squad.some(p=>!p.loan&&p.age>=32&&p.ct===1&&!p.fiFin),()=>{const p=pick(fiSq(p=>p.age>=32&&p.ct===1&&!p.fiFin));return {t:'Finir sa carrière au club',txt:`${p.n} (${p.age} ans) aimerait terminer sa carrière chez vous. Il accepte une prolongation d’un an avec un salaire réduit de 30 %.`,pid:p.id,o:[['Accepter',{hap:15,mor:2,fx:'fin'}],['Refuser',{hap:-10}]]}});
FX.fin=M=>{const p=byId(S.squad,M.pid);if(p){p.fiFin=1;p.ct+=1;p.w=Math.round(p.w*.7/50)*50;news(`${p.n} prolonge d’un an pour finir sa carrière au club.`)}};
// ========== Fiche des améliorations · lot 8 (Finances et interface) ==========
// Paramètres complets (cinématiques, sons, musique, taille du texte, vitesse, détail des matchs, daltoniens, police
// lisible, animations, thèmes à débloquer, plein écran, bac à sable), sauvegardes multiples avec aperçu, annuler la
// dernière journée, indicateur de sauvegarde, export CSV, tableaux triables, recherche et filtres, infobulles,
// avatars et drapeaux, tutoriel, aide contextuelle, astuces, notifications mises en avant, réseaux sociaux des fans,
// défis de la semaine, récompense de connexion, événements saisonniers, statistiques de la partie, crédits ;
// finances : comptes du mois, budget de la saison, image médiatique, plan sur cinq ans, agenda du président,
// communication, partenariats locaux, réunion du conseil, rencontre avec les supporters.
const FLAG={France:'🇫🇷',Angleterre:'🏴',Espagne:'🇪🇸',Allemagne:'🇩🇪',Italie:'🇮🇹','Pays-Bas':'🇳🇱',Portugal:'🇵🇹',Belgique:'🇧🇪',Brésil:'🇧🇷',Argentine:'🇦🇷',Croatie:'🇭🇷',Uruguay:'🇺🇾',Colombie:'🇨🇴','Sénégal':'🇸🇳',Maroc:'🇲🇦','Côte d’Ivoire':'🇨🇮',Mali:'🇲🇱','Algérie':'🇩🇿',Cameroun:'🇨🇲',Japon:'🇯🇵','Corée du Sud':'🇰🇷','États-Unis':'🇺🇸',Suisse:'🇨🇭',Danemark:'🇩🇰',Pologne:'🇵🇱',Serbie:'🇷🇸','Norvège':'🇳🇴','Suède':'🇸🇪',Ghana:'🇬🇭',Nigeria:'🇳🇬',Tunisie:'🇹🇳','Écosse':'🏴',Autriche:'🇦🇹',Ukraine:'🇺🇦',Mexique:'🇲🇽'};
const flag=n=>FLAG[n]||'🏳️';
function fiAvatar(p,sz){const h=hsh(p.n+'av'),sk=['#f1c9a5','#e0ac7e','#c68a5a','#8d5a3b','#5c3a24'][h%5],hr=['#1d1d1d','#3b2614','#7a4a1f','#c99a4b','#b33a1a','#dcdcdc'][(h>>>3)%6],sh=getComputedStyle(document.documentElement).getPropertyValue('--club').trim()||'#d4142f',st=(h>>>6)%3;sz=sz||64;
  return `<svg viewBox="0 0 64 64" width="${sz}" height="${sz}" role="img" aria-label="Avatar de ${esc(p.n)}"><circle cx="32" cy="32" r="31" fill="var(--panel)"/><path d="M10 62c2-12 11-17 22-17s20 5 22 17z" fill="${sh}"/><circle cx="32" cy="28" r="13" fill="${sk}"/>${st===0?`<path d="M19 26c0-9 6-13 13-13s13 4 13 13c-3-4-7-6-13-6s-10 2-13 6z" fill="${hr}"/>`:st===1?`<path d="M19 24c1-8 6-11 13-11s12 3 13 11c-4-2-8-3-13-3s-9 1-13 3z" fill="${hr}"/><path d="M22 36c3 5 17 5 20 0v4c-4 5-16 5-20 0z" fill="${hr}" opacity=".8"/>`:`<path d="M20 22c2-6 7-9 12-9s10 3 12 9z" fill="${hr}"/>`}<circle cx="27" cy="28" r="1.4" fill="#222"/><circle cx="37" cy="28" r="1.4" fill="#222"/><path d="M28 34q4 3 8 0" stroke="#222" stroke-width="1.2" fill="none"/></svg>`}
// avatar et drapeau dans la fiche joueur
{const _f=fiCard;fiCard=function(){let h=_f();try{const p=S.squad.find(x=>x.id===S.fiSel);if(p)h=h.replace('<div style="display:flex;gap:18px;flex-wrap:wrap;align-items:flex-start"><div>',`<div style="display:flex;gap:18px;flex-wrap:wrap;align-items:flex-start"><div><div style="display:flex;gap:10px;align-items:center">${fiAvatar(p,72)}<div><b style="font-size:18px">${esc(p.n)}</b><div class="mut">${flag(natOf(p))} ${esc(natOf(p))} · ${p.age} ans · ${POSN[p.pos]}</div></div></div>`)}catch(e){}return h}}
// ---------- Paramètres ----------
const PREF=k=>lsG('pdc-'+k,{cine:'1',snd:'0',mus:'0',zoom:'1',cb:'0',dys:'0',anim:'1',theme:'club',speed:'1',det:'1'}[k]);
const THEMES=[['club','Couleurs du club',()=>true],['ocean','Océan',()=>(S.car&&S.car.clubs||[]).length>0],['or','Or (un trophée gagné)',()=>(S.fiTro||0)>=1],['nuit','Nuit étoilée (trois trophées)',()=>(S.fiTro||0)>=3],['legende','Légende (cinq trophées)',()=>(S.fiTro||0)>=5]];
const THC={ocean:'#1f78c8',or:'#c9971d',nuit:'#7b5bd6',legende:'#1fa37a'};
function fiApplyPrefs(){const r=document.documentElement;r.classList.toggle('fi-cb',PREF('cb')==='1');r.classList.toggle('fi-dys',PREF('dys')==='1');r.classList.toggle('fi-noanim',PREF('anim')==='0');const t=PREF('theme');if(THC[t])r.style.setProperty('--acc',THC[t]);else r.style.removeProperty('--acc');fiZoom()}
function fiSettings(){let d=document.getElementById('fiset');if(!d){d=document.createElement('div');d.id='fiset';d.className='fiset';document.body.appendChild(d)}const on=k=>PREF(k)==='1';
  const sw=(k,lab,hint)=>`<label class="fisw"><input type="checkbox" data-fp="${k}" ${on(k)?'checked':''}> <span><b>${lab}</b>${hint?`<br><span class="mut">${hint}</span>`:''}</span></label>`;
  const slots=[1,2,3].map(i=>{let m=null;try{m=JSON.parse(localStorage.getItem('pdc-slot-'+i+'-meta')||'null')}catch(e){}return `<div class="row" style="gap:8px"><span>Emplacement ${i} · ${m?`<b>${esc(m.club)}</b> <span class="mut">${esc(m.saison)}, ${esc(m.date)} · sauvegardé le ${esc(m.at)}</span>`:'<span class="mut">vide</span>'}</span><span><button class="sm" data-fs="save:${i}">Sauvegarder</button> <button class="sm" data-fs="load:${i}" ${m?'':'disabled'}>Charger</button></span></div>`}).join('');
  const st=S?`Saison ${seasonLbl()} · jour ${S.day+1} · ${(S.fiRep||[]).length} résumés de match · ${S.squad.length} joueurs · trésorerie ${eur(S.money)} · trophées remportés : ${S.fiTro||0}`:'';
  d.innerHTML=`<div class="fisetp" role="dialog" aria-label="Paramètres"><div class="row"><h2 style="margin:0">Paramètres</h2><button class="sm" data-fs="close" aria-label="Fermer">✕</button></div>
  <h3>Affichage et son</h3>${sw('cine','Cinématiques','Signatures, trophées, grands matchs.')}${sw('snd','Sons','Bruits du stade et effets.')}${sw('mus','Musique d’ambiance','Douce boucle musicale pendant la partie.')}${sw('anim','Animations','Transitions et confettis.')}${sw('cb','Mode daltonien','Couleurs victoire / défaite adaptées, graphiques lisibles.')}${sw('dys','Police très lisible','Police plus grande et espacée.')}
  <div class="row"><span><b>Taille du texte</b></span><span><button class="sm" data-fs="zoom:-0.1">A−</button> ${Math.round(+PREF('zoom')*100)} % <button class="sm" data-fs="zoom:0.1">A+</button></span></div>
  <div class="row"><span><b>Thème</b></span><select data-fp2="theme">${THEMES.map(([k,n,ok])=>`<option value="${k}" ${PREF('theme')===k?'selected':''} ${S&&ok()?'':'disabled'}>${n}${S&&ok()?'':' (verrouillé)'}</option>`).join('')}</select></div>
  <div class="row"><span><b>Vitesse des matchs en direct</b></span><select data-fp2="speed">${[['0.5','Lente'],['1','Normale'],['2','Rapide'],['4','Très rapide']].map(([v,n])=>`<option value="${v}" ${PREF('speed')===v?'selected':''}>${n}</option>`).join('')}</select></div>
  <div class="row"><span><b>Détail des commentaires</b></span><select data-fp2="det">${[['1','Complet'],['0','Temps forts seulement']].map(([v,n])=>`<option value="${v}" ${PREF('det')===v?'selected':''}>${n}</option>`).join('')}</select></div>
  <button class="sm" data-fs="full">⛶ Plein écran</button> <button class="sm" data-fs="tuto">Revoir le tutoriel</button>
  <h3>Sauvegardes</h3>${slots}<div class="row" style="margin-top:6px"><span><button class="sm" data-fs="undo" ${fiSnap0?'':'disabled'}>↶ Annuler la dernière journée</button> <button class="sm" data-fs="csv">Exporter l’effectif (CSV)</button></span></div>
  <h3>Mode bac à sable</h3><div class="mut">Budget illimité pour tester librement. Les succès ne sont plus comptés.</div><button class="sm" data-fs="sandbox" ${S&&S.fiSandbox?'disabled':''}>${S&&S.fiSandbox?'Bac à sable actif':'Activer le bac à sable'}</button>
  <h3>Statistiques de la partie</h3><div class="mut">${st}</div>
  <h3>Crédits</h3><div class="mut">Président de Club · jeu et idées : ryan · développement assisté par Claude. Polices Barlow et Saira Condensed (licence OFL).</div></div>`;
  d.style.display='flex'}
let fiSnap0=null;
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-fs]');const box=document.getElementById('fiset');if(box&&e.target===box){box.style.display='none';return}if(!t)return;e.preventDefault();e.stopPropagation();const [k,v]=t.dataset.fs.split(':');
  if(k==='close'){box.style.display='none';return}
  if(k==='zoom'){const z=cl(+PREF('zoom')+(+v),.8,1.4);lsS('pdc-zoom',z.toFixed(2));fiApplyPrefs()}
  if(k==='full'){const el=document.documentElement;(document.fullscreenElement?document.exitFullscreen():el.requestFullscreen&&el.requestFullscreen()).catch&&0}
  if(k==='tuto'){box.style.display='none';fiTuto(true);return}
  if(k==='save'){try{localStorage.setItem('pdc-slot-'+v,JSON.stringify(S));localStorage.setItem('pdc-slot-'+v+'-meta',JSON.stringify({club:cname(S.me),saison:seasonLbl(),date:fdate(S.cal[S.day].date,{day:'numeric',month:'short'}),at:new Date().toLocaleString('fr-FR',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})}));toast('Partie sauvegardée dans l’emplacement '+v+'.')}catch(err){toast('Sauvegarde impossible : espace de stockage plein.')}}
  if(k==='load'){try{const d=JSON.parse(localStorage.getItem('pdc-slot-'+v));if(d){box.style.display='none';start(d);toast('Partie chargée.');return}}catch(err){toast('Emplacement illisible.')}}
  if(k==='undo'&&fiSnap0){box.style.display='none';const d=JSON.parse(fiSnap0);fiSnap0=null;start(d);toast('Dernière journée annulée.');return}
  if(k==='csv')fiCSV();
  if(k==='sandbox'&&S&&!S.fiSandbox){S.fiSandbox=1;S.money+=1e9;news('Mode bac à sable activé : budget illimité.');render()}
  fiSettings()},true);
document.addEventListener('change',e=>{const t=e.target;if(t.dataset&&t.dataset.fp){lsS('pdc-'+t.dataset.fp,t.checked?'1':'0');if(t.dataset.fp==='mus')fiMusic();fiApplyPrefs();fiTools()}else if(t.dataset&&t.dataset.fp2){lsS('pdc-'+t.dataset.fp2,t.value);fiApplyPrefs()}});
function fiCSV(){const rows=[['Poste','Joueur','Nationalité','Âge','Note','Potentiel','Contrat (ans)','Salaire/sem','Valeur','Matchs','Buts','Passes','Note moyenne']].concat(S.squad.map(p=>{const s=p.ss||{};return [p.pos,p.n,natOf(p),p.age,p.ovr,p.pot,p.loan?'prêt':p.ct,psal(p),p.loan?0:Math.round(pval(p)),s.mj||0,s.b||0,s.pd||0,s.mj?(s.n/s.mj).toFixed(2):'']}));
  const csv='﻿'+rows.map(r=>r.map(x=>`"${String(x).replace(/"/g,'""')}"`).join(';')).join('\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));a.download=`effectif-${cname(S.me).replace(/\W+/g,'-')}-${seasonLbl()}.csv`;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500);toast('Effectif exporté.')}
// barre d'outils : paramètres, aide, indicateur de sauvegarde
{const _t=fiTools;fiTools=function(){_t();const d=document.getElementById('fitools');if(!d||d.querySelector('[data-a=fiset]'))return;d.insertAdjacentHTML('beforeend',`<button class="fit" data-a="fihelp" title="Aide sur cette page">?</button><button class="fit" data-a="fiset" title="Paramètres">⚙</button><span id="fisave" class="mut" style="font-size:11px;min-width:14px" aria-live="polite"></span>`)}}
{const _a=act;act=function(a,v,b){if(a==='fiset'){fiSettings();return}if(a==='fihelp'){fiHelp();return}if((a==='go'||a==='skip')&&S&&!S.modal){try{fiSnap0=JSON.stringify(S)}catch(e){}}return _a(a,v,b)}}
{const _s=save;save=function(){_s();const el=document.getElementById('fisave');if(el){el.textContent='✓';el.title='Partie sauvegardée';clearTimeout(save._t);save._t=setTimeout(()=>{el.textContent=''},1200)}}}
// vitesse et détail des matchs en direct
{const _y=lvSay;lvSay=function(m,t,k){if(PREF('det')==='0'&&!k&&m>0&&!/^(Coup d’envoi|Mi-temps|Fin du match|Arbitre)/.test(t))return;return _y(m,t,k)}}
{const _l=lvStart;lvStart=function(f){const r=_l.apply(this,arguments);try{const M=lvM(),sp=+PREF('speed');if(M&&sp!==1&&M.spd!=null)M.spd=M.spd*sp}catch(e){}return r}}
// tableaux triables, recherche, filtres, infobulles, notifications
const TIPS={'Note':'Niveau actuel du joueur (sur 100).','Pot.':'Potentiel : niveau maximum que le joueur peut atteindre.','Valeur':'Valeur marchande estimée.','Contrat':'Années de contrat restantes.','Salaire / sem':'Salaire hebdomadaire versé par le club.','Âge':'Âge du joueur.','État':'Titulaire, remplaçant, blessé ou réserve.'};
function fiEnhance(){const v=document.getElementById('view');if(!v)return;v.querySelectorAll('table').forEach(tb=>{if(tb.dataset.fi)return;tb.dataset.fi=1;const ths=[...tb.querySelectorAll('thead th')];ths.forEach((th,i)=>{const t=th.textContent.trim();if(TIPS[t])th.title=TIPS[t];if(!t)return;th.style.cursor='pointer';th.setAttribute('aria-sort','none');th.addEventListener('click',()=>{const body=tb.tBodies[0];if(!body)return;const asc=th.dataset.s!=='a';ths.forEach(x=>{delete x.dataset.s;x.setAttribute('aria-sort','none')});th.dataset.s=asc?'a':'d';th.setAttribute('aria-sort',asc?'ascending':'descending');
    const val=r=>{const c=r.cells[i];if(!c)return '';const s=c.textContent.trim().replace(/\s/g,'');const n=parseFloat(s.replace(',','.').replace(/[^\d.\-]/g,''));const mul=/M€/.test(s)?1e6:/k€/.test(s)?1e3:1;return isNaN(n)?s.toLowerCase():n*mul};
    [...body.rows].sort((a,b)=>{const x=val(a),y=val(b);return (typeof x==='number'&&typeof y==='number'?x-y:String(x).localeCompare(String(y),'fr'))*(asc?1:-1)}).forEach(r=>body.appendChild(r))})});
   if(tb.tBodies[0]&&tb.tBodies[0].rows.length>=12&&!tb.previousElementSibling?.classList?.contains('fifilt')){const w=tb.closest('.scroll')||tb;const hasPos=!!tb.querySelector('.pos');w.insertAdjacentHTML('beforebegin',`<div class="fifilt" style="display:flex;gap:6px;flex-wrap:wrap;margin:6px 0"><input type="search" placeholder="Rechercher un nom…" aria-label="Rechercher dans le tableau" style="flex:1;min-width:160px">${hasPos?['Tous','G','D','M','A'].map(x=>`<button class="sm" data-pf="${x}">${x==='Tous'?'Tous':POSN[x]+'s'}</button>`).join(''):''}</div>`);const f=w.previousElementSibling;let pf='Tous';
    const ap=()=>{const q=f.querySelector('input').value.toLowerCase();[...tb.tBodies[0].rows].forEach(r=>{const okq=!q||r.textContent.toLowerCase().includes(q);const pe=r.querySelector('.pos');const okp=pf==='Tous'||!pe||pe.textContent.trim()===pf;r.style.display=okq&&okp?'':'none'})};
    f.querySelector('input').addEventListener('input',ap);f.querySelectorAll('[data-pf]').forEach(b=>b.addEventListener('click',ev=>{ev.preventDefault();ev.stopPropagation();pf=b.dataset.pf;ap()}))}});
  document.querySelectorAll('ul.news li').forEach(li=>{if(/!|record|remport|champion|limog|sanction|amende|blessé|suspendu|offre/i.test(li.textContent))li.classList.add('fi-imp')})}
{const _r=render;render=function(){_r.apply(this,arguments);try{fiEnhance();fiCheckDaily()}catch(e){}}}
// aide contextuelle et tutoriel
const HELP={calendrier:['📅','Calendrier et accueil','Avancez jour par jour avec « Continuer » (ou la touche Espace). Le rapport d’avant-match vous présente l’adversaire.'],effectif:['👥','Effectif','Choisissez un joueur dans la fiche pour voir ses attributs, ajouter des notes ou des étiquettes. Cliquez sur un en-tête pour trier.'],mercato:['💼','Mercato','Suivez des joueurs, faites des offres, ou lancez le mercato automatique. Attention aux quotas de joueurs formés localement.'],finances:['💶','Finances','Les comptes sont arrêtés chaque dimanche. La valeur du club et le plan sur cinq ans sont en haut.'],stade:['🏟️','Stade','Réglez le prix des places et agrandissez les tribunes pour augmenter les recettes.'],entrainement:['🏋️','Entraînement','Choisissez le type et l’intensité des séances. Plus c’est intense, plus le risque de blessure monte.']};
function fiHelp(){const h=HELP[tab]||['❓','Aide',`Page « ${tab} ». Utilisez le menu en haut pour naviguer ; les boutons ⚙ et ? sont toujours disponibles.`];cine({force:1,bg:'blue',fr:[{ic:h[0],t:h[1],s:h[2],d:6000}]})}
function fiTuto(force){if(!force&&lsG('pdc-tuto','')==='1')return;lsS('pdc-tuto','1');cine({force:1,bg:'blue',fr:[{ic:'👋',t:'Bienvenue, président',s:'Voici l’essentiel en 5 étapes. Touchez l’écran pour avancer.',d:5000},{ic:'▶️',t:'Avancer le temps',s:'« Continuer » (ou Espace) passe au jour suivant. « Prochain événement » saute jusqu’au prochain moment important.',d:6000},{ic:'👥',t:'Gérer l’effectif',s:'Menu Effectif : composition, entraînement, fiche détaillée de chaque joueur.',d:6000},{ic:'💼',t:'Recruter',s:'Menu Recrutement : offres, négociations, prêts, mercato automatique.',d:6000},{ic:'💶',t:'Tenir les comptes',s:'Menu Club : finances, stade, sponsors. Une trésorerie négative attire la commission de contrôle.',d:6000},{ic:'⚙',t:'Réglages',s:'Le bouton ⚙ en haut ouvre les paramètres et les sauvegardes. Le bouton ? explique la page affichée.',d:6000}]})}
{const _a=act;act=function(a,v,b){const r=_a(a,v,b);if(a==='create')setTimeout(()=>fiTuto(false),400);return r}}
// astuce au chargement et récompense de connexion
const ASTUCES=['Un joueur formé au club compte dans le quota de 4 joueurs formés localement.','Le bonus titre dans un contrat ne coûte rien si vous ne gagnez rien.','Un arbitre sévère distribue plus de cartons : pensez à l’engagement « prudent ».','Le psychologue du sport aide les joueurs malheureux à retrouver le moral.','Les automatismes se créent en gardant la même ossature plusieurs matchs.','Vous pouvez exporter votre effectif en CSV depuis ⚙ Paramètres.'];
function fiCheckDaily(){if(!S||S.fiSandbox)return;const d=new Date().toISOString().slice(0,10);if(lsG('pdc-login','')===d)return;const first=!lsG('pdc-login','');lsS('pdc-login',d);if(first)return;const g=rnd(30e3+ME().s*800);cashIn('Recettes exceptionnelles',g);toast(`Bon retour, président ! Prime de fidélité : ${eur(g)}. Astuce : ${pick(ASTUCES)}`)}
// réseaux sociaux des fans
function fiSocial(){const P=[];const r=(S.fiRep||[])[0];if(r){const v=r.gf>r.ga,n=r.gf===r.ga;P.push(v?[`@ultra_${cname(S.me).split(' ').pop().toLowerCase()}`,`${r.gf}-${r.ga} contre ${r.opp} !!! On y croit 🔥`]:n?['@supporter_du_dimanche',`Match nul contre ${r.opp}… peut mieux faire 😐`]:['@coupdegueule',`${r.gf}-${r.ga}… Président, il faut recruter ! 😤`])}
  const tr=S.news.find(x=>/signe/.test(x.t));if(tr)P.push(['@mercato_insider',tr.t.slice(0,110)+(tr.t.length>110?'…':'')]);const mood=S.ven&&S.ven.ultra?S.ven.ultra.mood:60;P.push(mood>65?['@virage_officiel','Ambiance de feu au stade cette saison 💪']:mood<40?['@virage_officiel','Les supporters attendent des réponses de la direction.']:['@virage_officiel','Tous derrière l’équipe ce week-end !']);
  return `<div class="card" style="margin-top:14px"><h3>Réseaux sociaux</h3>${P.map(([u,t])=>`<div style="padding:6px 0;border-bottom:1px solid var(--line)"><b>${esc(u)}</b> <span class="mut">· ${Math.round(S.pop*37+hsh(t)%400)} j’aime</span><div>${esc(t)}</div></div>`).join('')}</div>`}
// défi de la semaine
const DEFIS=[['win','Gagner le prochain match',150e3],['cs','Ne pas encaisser de but au prochain match',120e3],['g3','Marquer au moins 3 buts au prochain match',200e3],['nolose','Ne pas perdre le prochain match',80e3]];
{const _w=weekClose;weekClose=function(){_w();try{if(!S.fiDefi){const d=pick(DEFIS);S.fiDefi={k:d[0],t:d[1],g:d[2]};news(`Défi de la semaine : ${d[1]} (prime ${eur(d[2])}).`)}}catch(e){}}}
{const _a=act;act=function(a,v,b){if(a==='lvend'){try{const M=lvM(),D=S.fiDefi;if(M&&D){const ok=D.k==='win'?M.gf>M.ga:D.k==='cs'?M.ga===0:D.k==='g3'?M.gf>=3:M.gf>=M.ga;if(ok){cashIn('Recettes exceptionnelles',D.g);news(`Défi réussi : ${D.t}. Prime de ${eur(D.g)} !`)}else news(`Défi manqué : ${D.t}.`);S.fiDefi=null}}catch(e){}}return _a(a,v,b)}}
// trophées comptés pour les thèmes
{const _e=endSeason;endSeason=function(){_e();try{const s=S.sum;if(s){S.fiTro=(S.fiTro||0)+(s.pos===1?1:0)+(s.cup?1:0)+((s.euRes||[]).filter(x=>x.win).length)}}catch(e){}}}
// agenda du président, comptes du mois, réseaux sociaux dans l'accueil
function fiAgenda(){const L=[];const nx=nextFix();if(nx)L.push([nx.i,`Match contre ${cname(nx.f.opp)}`]);for(let i=S.day+1;i<Math.min(S.cal.length,S.day+45);i++){const it=S.cal[i];if(it.br&&(!S.cal[i-1].br||S.cal[i-1].br!==it.br))L.push([i,it.br]);if(i%28===0)L.push([i,'Réunion du conseil d’administration'])}
  if(S.fiDefi)L.push([S.day,`Défi : ${S.fiDefi.t}`]);return `<div class="card" style="margin-top:14px"><h3>Agenda du président</h3>${L.sort((a,b)=>a[0]-b[0]).slice(0,6).map(([i,t])=>`<div class="row"><span>${esc(t)}</span><span class="mut">${fdate(S.cal[i].date,{weekday:'short',day:'numeric',month:'short'})}</span></div>`).join('')}</div>`}
{const _c=V.calendrier;V.calendrier=function(){let h=_c.apply(this,arguments);try{h+=fiAgenda()+fiSocial()}catch(e){}return h}}
function fiMonthAcc(){const L=S.ledger.slice(0,4);if(!L.length)return '';const rec=L.reduce((a,l)=>a+Object.values(l.rec).reduce((x,y)=>x+y,0),0),dep=L.reduce((a,l)=>a+Object.values(l.dep).reduce((x,y)=>x+y,0),0);
  const C=ME(),img=cl(Math.round(S.pop*.6+(C.t.pj?(1-myRank()/S.lg[lk(C.c,C.d)].length)*30:15)+(S.fiFond?5:0)+(S.fiCom||0)),0,100);const P5=S.fiPlan5;
  return `<div class="card"><h3>Comptes des 4 dernières semaines</h3><div class="row"><span>Recettes</span><b>${eur(rec)}</b></div><div class="row"><span>Dépenses</span><b>${eur(dep)}</b></div><div class="row"><span>Résultat</span>${sg(rec-dep)}</div><div class="row"><span>Image dans les médias</span><b>${img} / 100</b></div>
  <div class="row"><span>Plan sur cinq ans</span><b>${P5?`${esc(P5.t)} (${S.year-P5.y0}/5 ans)`:'—'}</b></div></div>`}
{const _f=V.finances;V.finances=function(){const h=_f();try{const i=h.indexOf('<div class="grid"');if(i<0)return h;const j=h.indexOf('>',i)+1;return h.slice(0,j)+fiMonthAcc()+h.slice(j)}catch(e){return h}}}
// plan sur cinq ans
{const _n=newSeason;newSeason=function(){_n();try{if(S.over||(S.modal&&S.modal.type==='fired'))return;const C=ME();if(!S.fiPlan5){S.fiPlan5={y0:S.year,d0:C.d,t:C.d>0?'Monter en division supérieure':'Se qualifier pour une coupe d’Europe'};news(`Le conseil fixe un plan sur cinq ans : ${S.fiPlan5.t.toLowerCase()}.`)}else{const P=S.fiPlan5;const ok=P.d0>0?C.d<P.d0:(S.sum&&S.sum.eu&&S.sum.eu.length);if(ok){news(`Plan sur cinq ans atteint : ${P.t.toLowerCase()} ! Le conseil vous félicite.`);S.pop=cl(S.pop+3,5,100);S.fiPlan5=null}else if(S.year-P.y0>=5){news(`Plan sur cinq ans manqué : ${P.t.toLowerCase()}. La confiance du conseil baisse.`);try{BRD().conf=cl(BRD().conf-10,0,100)}catch(e){}S.fiPlan5=null}}}catch(e){}}}
// événements : communication, partenariats locaux, réunion du conseil, rencontre avec les supporters, événements saisonniers
evF('ficom',2,()=>true,()=>({t:'Campagne de communication',txt:'L’agence de communication propose une campagne (affiches, vidéos, réseaux sociaux) pour moderniser l’image du club.',o:[['Lancer la campagne (120 000 €)',{cost:120e3,pop:2.5,fx:'com'}],['Pas maintenant',{}]]}));
FX.com=()=>{S.fiCom=Math.min(15,(S.fiCom||0)+5);news('Nouvelle campagne de communication : l’image du club progresse.')};
evF('fiploc',2,()=>(S.fiLoc||0)<3,()=>{const n=pick(['la boulangerie Dupont','le garage du Centre','la brasserie locale','une chaîne de supermarchés régionale','une startup de la ville']);return {t:'Partenariat local',txt:`${n[0].toUpperCase()+n.slice(1)} propose un partenariat : panneaux au stade et offres pour les abonnés.`,o:[['Signer (revenu chaque semaine)',{pop:.5,fx:'ploc'}],['Refuser',{}]]}});
FX.ploc=()=>{S.fiLoc=(S.fiLoc||0)+1;news('Nouveau partenaire local signé.')};
{const _w=weekClose;weekClose=function(){try{if(S.fiLoc)addW('rec','Partenariats locaux',S.fiLoc*4e3)}catch(e){}_w()}}
evF('ficons',2,()=>true,()=>{const g=rnd(Math.max(2e6,S.money*.15));return {t:'Réunion du conseil d’administration',txt:`Lors de la réunion trimestrielle, les administrateurs discutent de la stratégie. Un actionnaire propose d’injecter ${eur(g)} si vous promettez des résultats rapides.`,o:[['Accepter l’argent et la pression',{cashin:g,fx:'pressure'}],['Défendre un projet à long terme',{mor:1}]]}});
FX.pressure=()=>{try{BRD().conf=cl(BRD().conf-6,0,100)}catch(e){}news('Le conseil attend désormais des résultats rapides.')};
evF('fimeet',2,()=>true,()=>({t:'Rencontre avec les supporters',txt:'Les associations de supporters vous invitent à une soirée questions-réponses. Les questions risquent d’être directes.',o:[['Y aller et répondre franchement',{mood:7,pop:1}],['Envoyer le directeur de la communication',{mood:-3}]]}));
const fiMo2=()=>{const d=S.cal[S.day]&&S.cal[S.day].date;return d?+String(d).slice(5,7):0};
evF('finoel',3,()=>fiMo2()===12,()=>({t:'Noël au club',txt:'Pour Noël, le club peut organiser une distribution de cadeaux dans les hôpitaux et lancer un maillot spécial des fêtes.',o:[['Tout faire (50 000 €)',{cost:50e3,pop:2,mood:4,cashin:90e3}],['Juste un message aux supporters',{}]]}));
evF('fihal',3,()=>fiMo2()===10,()=>({t:'Halloween',txt:'Les supporters proposent un tifo spécial Halloween et des déguisements en tribune pour le prochain match à domicile.',o:[['Accepter avec plaisir',{mood:5,pop:.5}],['Refuser : trop risqué',{mood:-2}]]}));
evF('finy',3,()=>fiMo2()===1,()=>({t:'Bonne année !',txt:'Les joueurs et le staff vous présentent leurs vœux. Une prime de nouvel an remonterait le moral.',o:[['Prime de 2 000 € par joueur',{cost:S.squad.length*2e3,mor:4}],['Simples vœux',{mor:1}]]}));
// musique d'ambiance
let MUS0=null;function fiMusic(){try{if(PREF('mus')!=='1'){if(MUS0){MUS0.stop();MUS0=null}return}if(MUS0)return;ACX=ACX||new (window.AudioContext||window.webkitAudioContext)();const c=ACX,g=c.createGain();g.gain.value=.035;g.connect(c.destination);const ch=[[220,277,330],[196,247,294],[175,220,262],[196,247,330]];let i=0,stop=false;
  const play=()=>{if(stop)return;const t=c.currentTime;ch[i%4].forEach(f=>{const o=c.createOscillator(),e=c.createGain();o.type='sine';o.frequency.value=f;o.connect(e);e.connect(g);e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(1,t+1.2);e.gain.linearRampToValueAtTime(0,t+3.9);o.start(t);o.stop(t+4)});i++;setTimeout(play,3800)};play();MUS0={stop:()=>{stop=true}}}catch(e){}}
document.addEventListener('click',()=>{if(PREF('mus')==='1'&&!MUS0)fiMusic()},{once:true});
// styles
(()=>{const st=document.createElement('style');st.textContent=`.fiset{position:fixed;inset:0;z-index:9998;background:rgba(0,0,0,.55);display:none;align-items:center;justify-content:center;padding:16px}.fisetp{background:var(--bg);color:var(--ink);border:1px solid var(--line);border-radius:14px;max-width:560px;width:100%;max-height:90vh;overflow:auto;padding:18px;display:flex;flex-direction:column;gap:8px}.fisetp h3{margin:10px 0 2px}.fisw{display:flex;gap:8px;align-items:flex-start;cursor:pointer}
#view{animation:fiFade .18s ease}@keyframes fiFade{from{opacity:.4;transform:translateY(4px)}to{opacity:1;transform:none}}.fi-noanim #view,.fi-noanim .cine,.fi-noanim .cn-ic,.fi-noanim .cn-t,.fi-noanim .cn-s{animation:none!important}.fi-noanim .cn-conf{display:none}
ul.news li.fi-imp{border-left:3px solid var(--acc);padding-left:8px;font-weight:600}
.fi-cb{--pos:light-dark(#1f5fbf,#5aa2ff);--neg:light-dark(#c25e00,#ffa24a)}.fi-cb .tag.g{background:#1f5fbf!important;color:#fff!important}.fi-cb .tag.r{background:#c25e00!important;color:#fff!important}
.fi-dys body,.fi-dys{font-family:Verdana,Tahoma,sans-serif;letter-spacing:.02em;word-spacing:.08em;line-height:1.6}
th[aria-sort=ascending]::after{content:' ▲';font-size:9px}th[aria-sort=descending]::after{content:' ▼';font-size:9px}`;document.head.appendChild(st);fiApplyPrefs()})();
// ---------- Lot 9 : cinématiques restantes ----------
let fiLvRes=0,fiSkipping=false,fiPre=null;
{const _s=lvSkip;lvSkip=function(){fiSkipping=true;try{return _s.apply(this,arguments)}finally{fiSkipping=false}}}
function cine(k,d){if(k&&typeof k==='object'){if(typeof CN!=='undefined'&&(CN.cur||CN.q.length))return g4Hold('trophy',k);return cineGh(k)}try{if(S&&cnMode()!=='off'){g4Hold(k);CQ.length=0;clearTimeout(cineT);cancelAnimationFrame(cineRaf);cineRaf=0;cineCur=null;const g=document.getElementById('cinegh');if(g)g.remove();cineRun=false}}catch(e){}if(!S||cnMode()==='off')return;if(cnMode()==='key'&&!['goal','trophy','promo','releg'].includes(k)){d&&d.onEnd&&d.onEnd();return}
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){d&&d.onEnd&&d.onEnd();return}CN.q.push({k,d:d||{}});if(!CN.cur)cnNext()}
{const _c=cine;cine=function(sc){if(sc&&fiPre&&sc.bg==='office'){sc.fr=fiPre.concat(sc.fr);fiPre=null}return _c.apply(this,arguments)}}
{const _n=cineNext;cineNext=function(){_n.apply(this,arguments);if(!cineRun&&fiLvRes){fiLvRes=0;try{const M=lvM();if(M&&M.ph==='play'&&M.pz===2){M.pz=0;lvRun();render()}}catch(e){}}}}
// Cinématique pendant un match en direct : met le match en pause le temps de la scène
function lvCine(key,sc,force){const M=lvM();if(!M||fiSkipping||cineOff()||M.sp>1)return;const C=M.fiC||(M.fiC={n:0});if(C[key]||(!force&&C.n>=5))return;C[key]=1;C.n++;
  sc.fr.forEach(f=>{f.d=f.d||2000});if(M.ph==='play'&&!M.pz){M.pz=2;clearInterval(LVT.h);LVT.h=null;fiLvRes=1}cine(sc)}
const CELEB=['fait le tour du poteau de corner avant une glissade à genoux','mime un coup de téléphone vers la tribune','embrasse l’écusson du maillot','enchaîne un salto arrière','danse avec ses coéquipiers','montre son numéro à la foule','fait le geste du silence au public adverse','salue le virage, poing levé'];
const fiBig=opp=>(S.clubs[opp]&&S.clubs[S.me])?S.clubs[opp].s-S.clubs[S.me].s>=4:false;
const fiDerby=opp=>S.ven&&S.ven.rival===opp;
const fiWinter=()=>{const m=+S.cal[S.day].date.slice(5,7);return m===12||m<=2};
// Avant-match : vol européen, échauffement, minute de silence, neige, coup d'envoi, débuts d'un jeune, retour de blessure, ancien joueur
{const _l=lvStart;lvStart=function(f){const r=_l.apply(this,arguments);try{const M=lvM();if(!M)return r;const fr=[],big=isEU(f)||fiDerby(f.opp)||f.comp==='CUP'||fiBig(f.opp),away=!f.home&&!f.neutral;M.fiEU=isEU(f);
  if(isEU(f)&&away)fr.push({ic:'✈️',t:'Vol pour '+cname(f.opp),s:'L’équipe embarque pour le déplacement européen, casques sur les oreilles.'});
  if(big){fr.push({ic:'🏃',t:'Échauffement',s:'Les joueurs s’échauffent pendant que le stade se remplit.'});if(fiDerby(f.opp))fr.push({ic:'🔥',t:'Ambiance de derby',s:`Fumigènes et chants : tout le monde attend ce match contre ${cname(f.opp)}.`,snd:'crowd'})}
  if(Math.random()<.04){fr.push({ic:'🕯️',t:'Minute de silence',s:'Le stade se tait pour rendre hommage à une figure du club disparue.',d:2800});M.fiSil=1}
  if(fiWinter()&&Math.random()<.12){fr.push({ic:'❄️',t:'Match sous la neige',s:'Pelouse blanche et ballon orange : il faudra s’adapter.'});M.mf*=.95;M.ma*=.95;lvSay(0,'La neige tombe sur le stade, les joueurs jouent avec un ballon orange.')}
  const L=M.xi.map(lvP).filter(Boolean);
  const kid=L.find(p=>p.age<=21&&!((p.car&&p.car.mj)||0)&&!((p.ss&&p.ss.mj)||0));if(kid)fr.push({ic:'🌱',t:'Débuts en professionnel',s:`${kid.n} (${kid.age} ans) entre sur la pelouse pour son premier match, très ému.`});
  const back=L.find(p=>p.fiRet);if(back)fr.push({ic:'💪',t:'Le retour',s:`${back.n} retrouve la pelouse après sa longue blessure, ovationné par le public.`,snd:'crowd'});
  const ex=(S.fiSold||[]).find(x=>x.c===f.opp);if(ex)fr.push({ic:'👏',t:'Retour d’un ancien',s:`${ex.n}, sous le maillot de ${cname(f.opp)}, est applaudi par ses anciens supporters.`});
  if(fr.length){fr.push({ic:'⚽',t:'Coup d’envoi',s:`${cname(f.h)} – ${cname(f.a)}. L’arbitre siffle, c’est parti !`,snd:'whistle'});lvCine('pre',{bg:fiWinter()&&M.mf<1?'blue':'night',fr},1)}
  if(Math.random()<.008)M.fiPow=RI(15,80)}catch(e){}return r}}
// Moments du match
{const _s=lvSay;lvSay=function(m,t,k){_s(m,t,k);try{const M=lvM();if(!M)return;
  if(M.fiPow&&m>=M.fiPow){M.fiPow=0;_s(m,'Coupure de courant ! Le stade plonge dans le noir, le match est interrompu un quart d’heure.','b');lvCine('pow',{bg:'night',fr:[{ic:'🔌',t:'Coupure de courant',s:'Le stade plonge dans le noir. Les supporters allument les flashs de leurs téléphones.'},{ic:'💡',t:'La lumière revient',s:'Après un quart d’heure, le match peut reprendre.'}]},1)}
  if(k==='g'&&/^(BUT|BUUUT)/.test(t)){const id=M.sc[M.sc.length-1],p=lvP(id),close=Math.abs(M.gf-M.ga)<=1;
    if(m>=88&&close)lvCine('late',{bg:'gold',conf:1,fr:[{ic:'⏱️',t:`${m}e minute…`,s:t},{ic:'💥',t:'Le stade explose !',s:'Ralenti sur la frappe, puis tout le stade saute de joie.',snd:'crowd'}]},1);
    else if(p&&p.age<=21&&!((p.car&&p.car.b)||0)&&((p.ss&&p.ss.b)||0)<=1&&M.sc.filter(x=>x===id).length===1)lvCine('kid'+id,{bg:'green',fr:[{ic:'🌟',t:'Premier but !',s:`${p.n} marque son premier but en professionnel et court vers sa famille en tribune.`,snd:'crowd'}]},1);
    else if(p&&p.ovr>=teamAvg()+3)lvCine('cel',{bg:'night',fr:[{ic:'🕺',t:'La célébration de '+p.n.split(' ').pop(),s:`${p.n} ${CELEB[hsh(p.n)%CELEB.length]}.`}]})}
  if(/^Arrêt décisif de/.test(t)&&Math.random()<.5)lvCine('sv',{bg:'blue',fr:[{ic:'🧤',t:'Arrêt décisif',s:'Le gardien plonge au ralenti et sort le ballon du bout des doigts.'}]});
  if(/^Penalty pour/.test(t))lvCine('pk'+m,{bg:'night',fr:[{ic:'🎯',t:'Penalty',s:'Gros plan sur le tireur et le gardien. Le stade retient son souffle.',d:1800},{ic:/transform|transformé/.test(t)?'⚽':'🧤',t:/ARRÊTÉ|bute/.test(t)?'Arrêté !':'Au fond !',s:t}]});
  if(/^CARTON ROUGE pour/.test(t))lvCine('red',{bg:'red',fr:[{ic:'🟥',t:'Carton rouge',s:t},{ic:'🚶',t:'Sortie sous les sifflets',s:'Le joueur quitte la pelouse, tête basse.'}]});
  if(/^VAR !/.test(t))lvCine('var'+m,{bg:'night',fr:[{ic:'📺',t:'VAR',s:'L’arbitre court vers l’écran. Tout le stade attend la décision…',d:2200},{ic:k==='g'?'✅':'❌',t:'Décision',s:t}]},1);
  if(/se blesse et doit sortir|se blesse et plus aucun/.test(t)&&Math.random()<.5)lvCine('inj',{bg:'red',fr:[{ic:'🚑',t:'Blessure',s:'Le joueur est soigné longuement puis sort sur civière, applaudi par tout le stade.'}]});
  if(k==='h'&&/^Mi-temps/.test(t)&&(Math.abs(M.gf-M.ga)<=1||fiDerby(M.opp)))lvCine('ht',{bg:'office',fr:[{ic:'🚿',t:'Mi-temps au vestiaire',s:`${t} Les joueurs reprennent leur souffle.`},{ic:'🗣️',t:'Discours du coach',s:'À vous de choisir le ton : calme ou colère, avec les boutons de causerie.'}]},1);
  if(k==='h'&&/^Coup de sifflet final/.test(t)){const w=M.gf>M.ga,l=M.gf<M.ga,fr=[{ic:'🏁',t:'Coup de sifflet final',s:t,snd:'whistle'}];
    if(w&&fiBig(M.opp))fr.push({ic:'😲',t:'Exploit !',s:`Les joueurs n’en reviennent pas : ${cname(M.opp)} est tombé.`,conf:1,snd:'crowd'});
    if(w&&fiDerby(M.opp))fr.push({ic:'🔥',t:'Le derby est à nous',s:'Fumigènes, chants et joie folle dans les tribunes.',conf:1,snd:'crowd'});
    if(w&&(fiDerby(M.opp)||fiBig(M.opp)||M.fiEU||M.gf-M.ga>=3))fr.push({ic:'🙌',t:'Tour d’honneur',s:'Les joueurs font le tour du terrain pour remercier les supporters.'});
    if(w&&S.ven&&S.ven.ultra&&S.ven.ultra.mood>=70&&(fiDerby(M.opp)||fiBig(M.opp)))fr.push({ic:'📣',t:'« Président ! Président ! »',s:'Tout le stade scande votre nom.'});
    if(l&&(fiDerby(M.opp)||M.ga-M.gf>=3||M.fiEU))fr.push({ic:'😞',t:'Défaite amère',s:'Les joueurs tombent à genoux. Les supporters applaudissent quand même.',bg:'red'});
    if(M.fiSil)fr.push({ic:'🕯️',t:'Hommage',s:'Les joueurs dédient le match à la mémoire du disparu.'});
    if(fr.length>1)lvCine('end',{bg:w?'gold':l?'red':'night',fr},1)}}catch(e){}}}
// Ancien joueur vendu : on retient son nouveau club
{const _a=acceptOffer;acceptOffer=function(oid){const o=S.offers.find(x=>x.id===oid),p=o&&S.squad.find(x=>x.id===o.pid);const r=_a.apply(this,arguments);try{if(p&&!S.squad.includes(p)&&(lead(p)>=1||(p.sz||0)>=3||p.ovr>=teamAvg())){(S.fiSold=S.fiSold||[]).unshift({n:p.n,c:o.club});S.fiSold=S.fiSold.slice(0,12)}}catch(e){}return r}}
// Arrivée d'une star à l'aéroport (avant la signature)
{const _s=signP;signP=function(p,fee){if(p&&p.ovr>=teamAvg()+4&&!S.squad.includes(p))fiPre=[{ic:'🛬',t:'Arrivée à l’aéroport',s:`${p.n} descend de l’avion, accueilli par des centaines de supporters en écharpe.`,snd:'crowd'}];try{return _s.apply(this,arguments)}finally{fiPre=null}}}
// Actualité : tirs au but, maillot retiré, rachat, rumeur, colère des supporters
CNEWS.push(
 [/aux tirs au but\)/,t=>t.includes(cname(S.me))?{bg:'night',fr:[{ic:'🤝',t:'Séance de tirs au but',s:'Bras dessus bras dessous au rond central, les joueurs regardent chaque tir.'},{ic:t.includes(cname(S.me)+' aux tirs')?'🎉':'💔',t:t.includes(cname(S.me)+' aux tirs')?'Qualifiés !':'Éliminés…',s:t}]}:null],
 [/^Cérémonie : le numéro/,t=>({bg:'gold',fr:[{ic:'🖼️',t:'Maillot retiré',s:t},{ic:'👏',t:'Ovation',s:'Le maillot encadré est dévoilé sous les applaudissements du stade.',snd:'crowd'}]})],
 [/entre au capital/,t=>({bg:'office',fr:[{ic:'🖋️',t:'Signature du rachat',s:t},{ic:'🎤',t:'Annonce aux médias',s:'Les caméras se pressent pour la conférence de presse.'}]})],
 [/^Rumeur \(/,t=>Math.random()<.3?{bg:'night',fr:[{ic:'📺',t:'Scoop télé',s:t.replace(/^Rumeur \([^)]*\) : /,'')}]}:null],
 [/^Les supporters manifestent leur colère/,t=>({bg:'red',fr:[{ic:'🪧',t:'Manifestation devant le stade',s:'Des supporters mécontents se rassemblent devant les grilles.'},{ic:'🏳️',t:'Banderole',s:t.replace(/^Les supporters manifestent leur colère : /,'')}]})],
 [/^Débat télé/,t=>({bg:'blue',fr:[{ic:'🎙️',t:'Plateau télé',s:t}]})],
 [/^Ultimatum des supporters/,t=>({bg:'red',fr:[{ic:'🏳️',t:'Ultimatum',s:t}]})],
 [/^Faillite évitée/,t=>({bg:'green',fr:[{ic:'🏦',t:'Le virement est arrivé',s:t},{ic:'😮‍💨',t:'Soulagement',s:'Tout le personnel du club respire enfin.'}]})],
 [/^Réunion tendue/,t=>({bg:'office',fr:[{ic:'🪑',t:'Réunion du conseil',s:t}]})],
 [/^Tribune agrandie|^Agrandissement du stade|places supplémentaires/,t=>({bg:'green',fr:[{ic:'🏟️',t:'Nouvelle tribune',s:t,snd:'crowd'}]})]);
// Hebdomadaire : faillite évitée, réunion tendue, ultimatum, débat télé
{const _w=weekClose;weekClose=function(){_w();try{if(S.money< -1e6)S.fiNeg=1;else if(S.fiNeg&&S.money>0){S.fiNeg=0;news('Faillite évitée : le dernier virement arrive juste à temps et les comptes repassent dans le vert.')}
  const B=BRD();if(B&&B.conf<35&&S.day-(S.fiTense||-99)>=56){S.fiTense=S.day;news(`Réunion tendue avec le conseil : les administrateurs vous regardent sévèrement (confiance ${Math.round(B.conf)} / 100).`)}
  const U=S.ven&&S.ven.ultra;if(U&&U.mood<20&&S.fiUlt!==S.year){S.fiUlt=S.year;news('Ultimatum des supporters : « Des résultats ou des changements avant la fin du mois ! »')}
  const r=(S.fiRep||[])[0];if(r&&r.d+r.opp!==S.fiTvD&&(Math.abs(r.gf-r.ga)>=3)&&Math.random()<.5){S.fiTvD=r.d+r.opp;news(`Débat télé : les consultants s’écharpent sur ${cname(S.me)} après le ${r.gf}-${r.ga} contre ${r.opp}.`)}}catch(e){}}}
// Fin de saison : accueil à l'aéroport après un titre
{const _e=endSeason;endSeason=function(){_e();try{const s=S.sum;if(s&&(s.pos===1||s.cup||(s.euRes||[]).some(x=>x.win)))cine({bg:'gold',fr:[{ic:'🛬',t:'Retour triomphal',s:'Des milliers de supporters attendent l’équipe à l’aéroport, fumigènes à la main.',snd:'crowd'}]})}catch(e){}}}
// Modales : président démis, joueur qui veut partir, agent, bagarre
{const _r=render;render=function(){_r.apply(this,arguments);try{const M=S&&S.modal;if(!M||M.fiC)return;
  if(M.type==='fired'){M.fiC=1;cine({bg:'red',fr:M.resign?[{ic:'🎤',t:'Démission',s:'Vous annoncez votre départ en conférence de presse.'}].concat(fiRetro()):[{ic:'📦',t:'Fin de mandat',s:'Vous rangez votre bureau et quittez le club.'}].concat(fiRetro())})}
  else if(M.type==='evt'){const t=M.t||'';M.fiC=1;
    if(/demande à partir/.test(t))cine({bg:'office',fr:[{ic:'🚪',t:'On frappe à la porte',s:`${t}. Il entre dans votre bureau, l’air décidé.`}]});
    else if(/^Un agent|L’agent/.test(t)&&Math.random()<.5)cine({bg:'office',fr:[{ic:'💼',t:'Un agent sans rendez-vous',s:'Il s’assoit en face de vous avec un dossier sous le bras.'}]});
    else if(/^Bagarre|^Dispute/.test(t))cine({bg:'red',fr:[{ic:'🥊',t:'Accrochage à l’entraînement',s:'Deux joueurs s’accrochent, les autres les séparent.'}]})}}catch(e){}}}
// Négociation tendue avec l'agent d'une star (une fois par mercato)
{const _o=ctOpen;ctOpen=function(p,mode){const r=_o.apply(this,arguments);try{if(p&&p.ovr>=teamAvg()+4&&(mode==='buy'||mode==='free')&&S.fiNegC!==S.wk){S.fiNegC=S.wk;cine({bg:'office',fr:[{ic:'🤝',t:'Face-à-face',s:`L’agent de ${p.n} vous fixe, les bras croisés. La négociation s’annonce tendue.`,d:2400}]})}}catch(e){}return r}}
// Événements avec scène : dispute et réconciliation, vestiaire rénové, nouveau logo, portes ouvertes
evF('fidisp',3,()=>S.squad.length>=14,()=>{const L=S.squad.filter(p=>!p.loan),a=pick(L),b=pick(L.filter(p=>p!==a));return b?{t:'Dispute à l’entraînement',txt:`${a.n} et ${b.n} se sont violemment accrochés pendant la séance. Le groupe est divisé.`,pid:a.id,pid2:b.id,o:[['Organiser une réconciliation devant le groupe',{mor:2,fx:'recon'}],['Sanctionner les deux joueurs',{hap:-6,hap2:-6,mor:1}],['Laisser couler',{mor:-2}]]}:null});
FX.recon=(M)=>{const a=S.squad.find(p=>p.id===M.pid),b=S.squad.find(p=>p.id===M.pid2);cine({bg:'green',fr:[{ic:'🤝',t:'Réconciliation',s:`${a?a.n:'Les deux joueurs'} et ${b?b.n:''} se serrent la main devant tout le vestiaire.`.replace(' et .','.')}]})};
evF('fivest',1,()=>!S.fiVest&&S.money>1e6,()=>({t:'Vestiaire vieillissant',txt:'Les joueurs se plaignent d’un vestiaire vétuste : douches froides, casiers abîmés. Une rénovation complète coûte 400 000 €.',o:[['Rénover le vestiaire (400 000 €)',{cost:4e5,mor:3,fx:'vest'}],['Plus tard',{mor:-1}]]}));
FX.vest=()=>{S.fiVest=1;news('Le vestiaire rénové est livré : casiers en bois, bain froid et grand écran.');cine({bg:'green',fr:[{ic:'🚿',t:'Vestiaire rénové',s:'Les joueurs découvrent leur nouveau vestiaire, impressionnés.'}]})};
evF('filogo',1,()=>!S.fiLogo&&S.day>60,()=>({t:'Nouveau logo ?',txt:'L’agence de communication propose un écusson modernisé pour relancer la marque du club. Les supporters attachés à l’ancien logo pourraient râler.',o:[['Dévoiler le nouveau logo (150 000 €)',{cost:15e4,pop:2,mood:-3,fx:'logo'}],['Garder l’écusson historique',{mood:3}]]}));
FX.logo=()=>{S.fiLogo=1;news('Le nouveau logo du club est dévoilé sur l’écran géant du stade.');cine({bg:'night',fr:[{ic:'🛡️',t:'Nouveau logo',s:'L’écusson modernisé apparaît sur l’écran géant du stade.',snd:'crowd'}]})};
evF('fipo',2,()=>{const m=+S.cal[S.day].date.slice(5,7);return (m===7||m===8)&&S.fiPO!==S.year},()=>({t:'Journée portes ouvertes',txt:'Le service marketing propose d’ouvrir le stade au public un après-midi : visite des vestiaires, séance d’autographes, mini-tournoi pour les enfants.',o:[['Organiser la journée (50 000 €)',{cost:5e4,pop:1,mood:4,fx:'po'}],['Pas cette année',{}]]}));
FX.po=()=>{S.fiPO=S.year;cine({bg:'green',fr:[{ic:'🎟️',t:'Portes ouvertes',s:'Les familles visitent le stade et rencontrent les joueurs.'},{ic:'✍️',t:'Séance d’autographes',s:'La file d’attente fait le tour de la tribune.'}]})};
// Rétrospective de carrière et palmarès complet
function fiRetro(){const C=S.car||{clubs:[]},H=(S.honours||[]).filter(h=>h.id===S.me),fr=[];
  fr.push({ic:'🎞️',t:'Rétrospective',s:`${C.pn?C.pn+', ':''}${C.clubs.length} club${C.clubs.length>1?'s':''} dirigé${C.clubs.length>1?'s':''} : ${C.clubs.map(c=>`${c.n} (${c.from}${c.to?'–'+c.to:''})`).join(', ')}.`});
  fr.push({ic:'🏆',t:'Palmarès',s:H.length?`${H.length} trophée${H.length>1?'s':''} : ${H.map(h=>h.y).join(', ')}.`:'Pas encore de trophée, mais une histoire à écrire.'});
  fr.push({ic:'📊',t:'En chiffres',s:`${(S.fiRep||[]).length?'Derniers matchs : '+(S.fiRep||[]).slice(0,5).map(r=>`${r.gf}-${r.ga}`).join(', ')+'. ':''}Trésorerie ${eur(S.money)}, popularité ${Math.round(S.pop)}/100.`});return fr}
{const _f=fiSettings;fiSettings=function(){_f.apply(this,arguments);try{const p=document.querySelector('#fiset .fisetp');if(p&&S&&!p.querySelector('[data-fs9]'))p.insertAdjacentHTML('beforeend',`<h3>Carrière</h3><button class="sm" data-fs9="retro">🎞️ Rétrospective de carrière</button> <button class="sm" data-fs9="resign">Démissionner</button><div class="mut" id="firesq"></div>`)}catch(e){}}}
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-fs9]');if(!t)return;e.preventDefault();e.stopPropagation();const k=t.dataset.fs9,box=document.getElementById('fiset');
  if(k==='retro'){if(box)box.style.display='none';if(cineOff()){toast('Activez les cinématiques pour voir la rétrospective.');return}cine({bg:'gold',fr:fiRetro()})}
  if(k==='resign'){if(t.dataset.ok!=='1'){t.dataset.ok='1';t.textContent='Confirmer la démission';const q=document.getElementById('firesq');if(q)q.textContent='Cliquez encore pour confirmer. Vous pourrez rebondir dans un autre club.';return}if(box)box.style.display='none';S.modal={type:'fired',resign:1};render()}},true);
{const _m=modal;modal=function(){_m.apply(this,arguments);try{const M=S.modal;if(M&&M.type==='fired'&&M.resign){const h=document.querySelector('#ov .hd h2');if(h)h.textContent='Vous démissionnez'}}catch(e){}}}
// Bureau du président qui évolue avec les trophées (accueil)
{const _a=V.accueil;V.accueil=function(){let h=_a.apply(this,arguments);try{const n=(S.honours||[]).filter(x=>x.id===S.me).length,lv=n>=6?3:n>=3?2:n>=1?1:0,N=['Bureau modeste','Bureau rénové','Bureau de prestige','Bureau de légende'],D=['Un bureau en bois, une plante et un téléphone.','Fauteuil en cuir et première vitrine.','Grande baie vitrée sur le stade et vitrine bien garnie.','Salon privé, écran géant et murs couverts de trophées.'];
  h+=`<div class="card fioff"><h3>${N[lv]}</h3><div class="mut">${D[lv]}</div><div class="fioffv" aria-label="${n} trophée(s)">${['🪴','🛋️','🖼️','🏙️'].slice(0,lv+1).join(' ')} ${'🏆'.repeat(Math.min(n,12))||'<span class="mut">Vitrine vide</span>'}</div></div>`}catch(e){}return h}}
// Lancement du jeu et création du club
function fiIntro(){try{if(sessionStorage.getItem('pdc-intro'))return;sessionStorage.setItem('pdc-intro','1')}catch(e){}cine({bg:'night',fr:[{ic:'🌙',t:'Président de Club',s:'Un stade dans la nuit. Les projecteurs s’allument un à un.',d:2200},{ic:'⚽',t:'À vous de jouer',s:'Construisez la légende de votre club.',d:2000}]})}
setTimeout(fiIntro,600);
{const _a=act;act=function(a,v,b){const r=_a.apply(this,arguments);if(a==='create'){try{cine({bg:'night',fr:[{ic:'🛡️',t:'Vos couleurs',s:'L’écusson et les couleurs du club s’affichent sur l’écran géant.',snd:'crowd'}]})}catch(e){}}return r}}
document.head.insertAdjacentHTML('beforeend','<style>.fioff .fioffv{font-size:26px;margin-top:6px;line-height:1.4}</style>');
// ---------- Lot 10 : liste 2 ----------
const fiSq2=f=>S.squad.filter(p=>!p.loan&&(!f||f(p)));
const fiTop11=L=>{const a=[...L].sort((x,y)=>y.ovr-x.ovr).slice(0,11);return a.length?a.reduce((s,p)=>s+p.ovr,0)/a.length:0};
const fiMk1=()=>{const k=S.market.length;mkMarket(1);return S.market.length>k?S.market[S.market.length-1]:null};
// Mercato
evF('fileak',3,()=>S.market.some(p=>p.fol&&p.ask),()=>{const p=pick(S.market.filter(p=>p.fol&&p.ask));return {t:'Fuite dans la presse',txt:`Votre intérêt pour ${p.n} s’étale en une des journaux sportifs. Son club fait monter les enchères et d’autres clubs se renseignent.`,o:[['Démentir (le prix monte un peu)',{fx:'leak1'}],['Assumer publiquement (le prix monte, les fans s’enthousiasment)',{mood:3,fx:'leak2'}]],pk:p.id}});
FX.leak1=M=>{const p=S.market.find(x=>x.id===M.pk);if(p&&p.ask)p.ask=rnd(p.ask*1.08)};FX.leak2=M=>{const p=S.market.find(x=>x.id===M.pk);if(p&&p.ask)p.ask=rnd(p.ask*1.15)};
evF('fifanj',2,()=>winOpen()&&S.market.some(p=>p.ask),()=>{const p=pick(S.market.filter(p=>p.ask));return {t:`${p.n} rêve de vous rejoindre`,txt:`${p.n} (${p.age} ans, note ${p.ovr}) a grandi en supportant ${cname(S.me)}. Il fait savoir qu’il baisserait ses exigences pour venir.`,o:[['Ouvrir la porte (prix réduit, ajouté aux suivis)',{fx:'fanj'}],['Pas intéressé',{}]],pk:p.id}});
FX.fanj=M=>{const p=S.market.find(x=>x.id===M.pk);if(p){p.ask=rnd(p.ask*.8);p.fol=1;p.fiFan=1;news(`${p.n} baisse ses exigences pour rejoindre le club : ${eur(p.ask)}.`)}};
evF('fi3cl',2,()=>winOpen()&&fiSq2(p=>p.ovr<teamAvg()-3).length>0,()=>{const p=pick(fiSq2(p=>p.ovr<teamAvg()-3)),c1=pick(Object.keys(S.clubs).filter(id=>+id!==S.me)),c2=pick(Object.keys(S.clubs).filter(id=>+id!==S.me&&id!==c1));const v=rnd(pval(p)*.9);return {t:'Transfert à trois clubs',txt:`${cname(+c1)} veut ${p.n} et propose un montage : ${cname(+c1)} vous verse ${eur(v)}, et ${cname(+c2)} vous cède un joueur à prix cassé dans la foulée.`,o:[['Accepter le montage',{fx:'tri'}],['Refuser',{}]],pid:p.id,v,c1:+c1}});
FX.tri=M=>{const p=S.squad.find(x=>x.id===M.pid);if(!p)return;S.squad=S.squad.filter(x=>x!==p);cashIn('Ventes de joueurs',M.v);const q=fiMk1();if(q){q.ask=rnd((q.ask||pval(q))*.6);q.fol=1}news(`Transfert à trois clubs : ${p.n} part à ${cname(M.c1)} (${eur(M.v)})${q?`, et ${q.n} vous est proposé à ${eur(q.ask)} (onglet Mercato)`:''}.`)};
{const _a=acceptOffer;acceptOffer=function(oid){const o=S.offers.find(x=>x.id===oid);const k=S.money;const r=_a.apply(this,arguments);try{if(o&&S.fiAR&&S.money>k){const c=rnd((S.money-k)*.05);cashOut('Clause anti-rival',c);news(`Clause anti-rival incluse : le joueur ne pourra pas être revendu à ${cname(S.ven.rival)} (manque à gagner ${eur(c)}).`)}}catch(e){}return r}}
evF('filie',2,()=>S.market.some(p=>p.fol&&p.ask),()=>{const p=pick(S.market.filter(p=>p.fol&&p.ask)),lie=Math.random()<.55;return {t:'Offre concurrente ?',txt:`L’agent de ${p.n} affirme qu’un autre club propose 20 % de plus. Votre recruteur (${S.staff.scout.r}/100) a des doutes.`,o:[['S’aligner (+20 %)',{fx:'lie1'}],['Appeler son bluff',{fx:lie?'lie2':'lie3'}]],pk:p.id}});
FX.lie1=M=>{const p=S.market.find(x=>x.id===M.pk);if(p)p.ask=rnd(p.ask*1.2)};
FX.lie2=M=>{const p=S.market.find(x=>x.id===M.pk);if(p){p.ask=rnd(p.ask*.95);news(`Bluff démasqué : l’agent de ${p.n} inventait l’offre. Le prix baisse.`)}};
FX.lie3=M=>{const p=S.market.find(x=>x.id===M.pk);if(p){S.market=S.market.filter(x=>x!==p);news(`L’offre était réelle : ${p.n} signe ailleurs.`)}};
const FIAGN=['Jorge Mendès','Mino Rocca','Pini Zahavo','Kia Jourabian','Rafaela Pimenta','Volker Struth','Fali Ramadani','Jonathan Barnett','Federico Pastorello','Gianluca Di Marco'];
const fiAgentOf=p=>FIAGN[hsh(p.n+'ag')%FIAGN.length];
function fiAgents(){const all=[...S.squad,...S.market],m={};all.forEach(p=>{const a=fiAgentOf(p);(m[a]=m[a]||{n:a,v:0,L:[]}).v+=pval(p);m[a].L.push(p.n)});return Object.values(m).sort((a,b)=>b.v-a.v).slice(0,6)}
const fiFails=()=>S.fiFail||(S.fiFail=[]);
{const _w=weekClose;weekClose=function(){const n0=S.news[0];_w();try{for(const n of S.news){if(n===n0)break;if(/signe ailleurs|refus|rompt les négociations|échou|décline/i.test(n.t)&&/offre|négoci|contrat|signe/i.test(n.t)){fiFails().unshift({d:fdate(S.cal[S.day].date,{day:'numeric',month:'short'}),t:n.t});S.fiFail=S.fiFail.slice(0,15)}}}catch(e){}}}
{const _v=V.mercato;V.mercato=function(){let h=_v.apply(this,arguments);try{const A=fiAgents(),F=fiFails();h+=`<div class="card"><h3>Coulisses du mercato</h3><div class="row"><span>Clause anti-rival sur vos ventes</span><button class="sm" data-a="fiar">${S.fiAR?'Activée (−5 % sur les ventes)':'Désactivée'}</button></div>${S.fiFanT?`<div class="mut">Les supporters réclament : <b>${esc((S.market.find(p=>p.id===S.fiFanT)||{}).n||'—')}</b></div>`:''}
  <details><summary><b>Agents les plus puissants</b></summary><table><thead><tr><th>Agent</th><th>Valeur gérée</th><th>Joueurs</th></tr></thead><tbody>${A.map(a=>`<tr><td>${esc(a.n)}</td><td>${eur(a.v)}</td><td class="mut">${esc(a.L.slice(0,3).join(', '))}${a.L.length>3?'…':''}</td></tr>`).join('')}</tbody></table></details>
  <details><summary><b>Négociations ratées</b> (${F.length})</summary>${F.length?F.map(f=>`<div class="mut">${esc(f.d)} · ${esc(f.t)}</div>`).join(''):'<div class="mut">Aucune pour l’instant.</div>'}</details></div>`}catch(e){}return h}}
{const _a=act;act=function(a,v,b){if(a==='fiar'){S.fiAR=!S.fiAR;render();return}const was=a==='hire'?(S.staff.coach||{}).n:null;const r=_a.apply(this,arguments);try{if(a==='hire'&&v&&v.startsWith('coach:')&&S.staff.coach&&S.staff.coach.n!==was&&Math.random()<.6){const q=fiMk1();if(q){q.fol=1;q.ask=rnd((q.ask||pval(q))*.85);news(`${q.n} a joué sous les ordres de ${S.staff.coach.n} et aimerait le suivre : ${eur(q.ask)} (Mercato).`)}}}catch(e){}return r}}
{const _w=weekClose;weekClose=function(){_w();try{const inj=S.squad.filter(p=>p.inj>=14).length;if(!winOpen()&&inj>=5&&S.fiEmerg!==S.year){S.fiEmerg=S.year;const q=fiMk1();if(q){S.market=S.market.filter(x=>x!==q);delete q.ask;q.ct=1;q.w=wageFor(q);signP(q,0);news(`Crise de blessures (${inj} absents) : la ligue vous accorde un joker médical. ${q.n} (note ${q.ovr}) signe jusqu’à la fin de la saison.`)}}}catch(e){}}}
evF('fibuy',2,()=>fiSq2(p=>(p.hap||65)<40&&p.rc>0).length>0,()=>{const p=pick(fiSq2(p=>(p.hap||65)<40&&p.rc>0));return {t:`${p.n} paie sa clause`,txt:`Malheureux au club, ${p.n} et ses conseillers déposent ${eur(p.rc)} pour lever sa clause libératoire.`,o:[['Le laisser partir',{fx:'buyo'}],['Tenter de le retenir (il sera furieux)',{hap:-12,mor:-1}]],pid:p.id}});
FX.buyo=M=>{const p=S.squad.find(x=>x.id===M.pid);if(p){S.squad=S.squad.filter(x=>x!==p);cashIn('Ventes de joueurs',p.rc);news(`${p.n} lève sa clause (${eur(p.rc)}) et quitte le club.`)}};
evF('fifant',2,()=>winOpen()&&!S.fiFanT&&S.market.some(p=>p.ovr>=teamAvg()+2),()=>{const p=pick(S.market.filter(p=>p.ovr>=teamAvg()+2));S.fiFanT=p.id;return {t:'Les supporters réclament un joueur',txt:`Sur les réseaux et en tribune, une seule demande : « ${p.n} ! ». Le signer ferait très plaisir aux supporters.`,o:[['Noté',{}]]}});
{const _s=signP;signP=function(p,fee){const r=_s.apply(this,arguments);try{if(p&&S.fiFanT===p.id){S.fiFanT=null;S.ven.ultra.mood=cl(S.ven.ultra.mood+10,0,100);S.pop=cl(S.pop+2,0,100);news(`Les supporters exultent : ${p.n}, leur coup de cœur, signe au club !`)}if(p&&p.fiFan){p.hap=cl((p.hap||65)+15,0,100)}}catch(e){}return r}}
{const _m=modal;modal=function(){_m.apply(this,arguments);try{const M=S.modal;if(!M)return;const ov=document.getElementById('ov');
  if(M.type==='contract'){const p=ctPlayer(M);const bd=ov.querySelector('.bd');if(p&&bd&&!bd.querySelector('.ficmp')){const a=fiTop11(fiSq2()),b=fiTop11([...fiSq2().filter(x=>x!==p),p]);bd.insertAdjacentHTML('afterbegin',`<div class="ficmp mut">Équipe type : <b>${a.toFixed(1)}</b> → <b style="color:${b>a?'var(--ok,#22c55e)':'inherit'}">${b.toFixed(1)}</b> avec ${esc(p.n)}${b>a?` (+${(b-a).toFixed(1)})`:' (pas titulaire)'}</div>`);
    if(M.mode!=='ext'&&M.mode!=='opt'){const lab=bd.querySelector('label[for="ct-rc"]');if(lab&&!bd.querySelector('#ct-lb'))lab.insertAdjacentHTML('beforebegin',`<label class="fisw"><input type="checkbox" id="ct-lb" ${M.o.lb?'checked':''} onchange="window.__fiLb&&window.__fiLb(this.checked)"> <span>Prime de fidélité en fin de contrat (6 mois de salaire) : le joueur est plus heureux et accepte plus facilement</span></label>`)}}}
  if(M.type==='live'&&M.fiAsk&&!ov.querySelector('.fiask')){const d=ov.querySelector('.dlg');const Q=M.fiAsk==='key'?['Moment clé du match : quelle consigne ?',[['all','Tout donner'],['manage','Gérer le score']]]:['Finale : votre discours dans le vestiaire',[['calm','Calme et confiant'],['fire','Enflammé']]];
    if(d)d.insertAdjacentHTML('afterbegin',`<div class="fiask"><b>${Q[0]}</b> ${Q[1].map(([k,n])=>`<button data-a="fiask" data-v="${k}">${n}</button>`).join(' ')}</div>`)}}catch(e){}}}
window.__fiLb=v=>{const M=S.modal;if(M&&M.type==='contract')M.o.lb=v?1:0};
{const _s=ctScore;ctScore=function(){let r=_s.apply(this,arguments);try{const M=S.modal;if(M&&M.type==='contract'&&typeof r==='number'){if(M.o.lb)r+=6;const p=ctPlayer(M);if(p&&p.fiFan)r+=10}}catch(e){}return r}}
{const _s=ctSign;ctSign=function(){const M=S.modal,p=M&&M.type==='contract'?ctPlayer(M):null,lb=M&&M.o&&M.o.lb;const r=_s.apply(this,arguments);try{if(p&&S.squad.includes(p)&&lb)p.lb=1}catch(e){}return r}}
{const _n=newSeason;newSeason=function(){const L=S.squad.filter(p=>p.lb&&p.ct<=1);_n();try{if(S.over||(S.modal&&S.modal.type==='fired'))return;L.forEach(p=>{if(S.squad.includes(p)){const v=Math.round(p.w*26);cashOut('Primes de fidélité',v);news(`${p.n} touche sa prime de fidélité (${eur(v)}).`)}delete p.lb})}catch(e){}}}
// Matchs
{const _a=act;act=function(a,v,b){const M=lvM();if(a==='fiask'&&M){if(v==='all'){M.mf*=1.12;M.ma*=1.1;lvSay(M.min,'Consigne : tout donner jusqu’au bout !')}if(v==='manage'){M.mf*=.9;M.ma*=.86;lvSay(M.min,'Consigne : gérer le score et fermer le jeu.')}if(v==='calm'){M.ma*=.95;lvSay(0,'Discours calme du président : « Jouez votre football. »')}if(v==='fire'){M.mf*=1.06;M.ma*=1.03;lvSay(0,'Discours enflammé du président : le vestiaire ressort en hurlant !')}M.fiAsk=null;M.pz=0;render();lvRun();return}
  if(a==='lvtac'&&M&&(S.fiTX||{})[v]>=1&&!M.fiTXu){M.fiTXu=1;M.mf*=1.02}
  if(a==='lvsub'&&M&&S.fiRule5&&M.subs>=3&&(M.fiX||0)<2){M.subs--;M.fiX=(M.fiX||0)+1}
  if(a==='lvend'&&M){try{fiAfterMatch(M)}catch(e){}}
  return _a.apply(this,arguments)}}
function fiAfterMatch(M){const f=S.fiCurF||{};if(f.comp==='FR'){S.fiTX=S.fiTX||{};S.fiTX[M.tac]=Math.min(3,(S.fiTX[M.tac]||0)+1)}
  const cards=M.com.filter(c=>/^Carton (jaune|rouge|ROUGE)|^CARTON ROUGE/.test(c.t)&&S.squad.some(p=>c.t.includes(p.n))).length;if(cards)S.fiKitty=(S.fiKitty||0)+cards*500;
  if(M.fi80){const pts=(a,b)=>a>b?3:a===b?1:0;S.fiLate=(S.fiLate||0)+pts(M.gf,M.ga)-pts(M.fi80[0],M.fi80[1])}
  const sc=[...new Set(M.sc)];if(sc.length>=2){const D=S.fiDuo||(S.fiDuo={});for(let i=0;i<sc.length;i++)for(let j=i+1;j<sc.length;j++){const a=lvP(sc[i]),b=lvP(sc[j]);if(!a||!b)continue;const k=[a.n,b.n].sort().join(' & ');D[k]=(D[k]||0)+1;if(D[k]===6){S.team.mor=cl(S.team.mor+3,0,100);news(`Duo de légende : la presse surnomme ${k} « les jumeaux du but ». Six matchs où ils marquent ensemble !`)}}}
  if(S.fiBet&&S.fiBet.opp===M.opp){const B=S.fiBet;S.fiBet=null;if(M.gf>M.ga){cashIn('Recettes exceptionnelles',B.amt);news(`Pari gagné : le président de ${cname(M.opp)} vous verse ${eur(B.amt)} pour une association caritative du club.`)}else if(M.gf<M.ga){cashOut('Divers',B.amt);news(`Pari perdu : vous versez ${eur(B.amt)} à ${cname(M.opp)}. Les réseaux s’en amusent.`)}else news('Match nul : le pari entre présidents est annulé.')}
  if(M.fiRefErr)news(`Polémique : l’erreur d’arbitrage contre ${cname(S.me)} fait la une. La ligue reconnaît « un mauvais jugement ».`);
  S.squad.forEach(p=>{if(p.fiPain!=null){if(Math.random()<.35){p.inj=p.fiPain+RI(7,20);news(`${p.n} a joué blessé et sa blessure s’aggrave (${Math.ceil(p.inj/7)} semaine(s)).`)}delete p.fiPain}});
  S.squad.forEach(p=>{delete p.fiBack})}
{const _l=lvStart;lvStart=function(f){S.fiCurF=f;const r=_l.apply(this,arguments);try{const M=lvM();if(!M)return r;const L=M.xi.map(lvP).filter(Boolean),big=isEU(f)||fiDerby(f.opp)||f.comp==='CUP'||fiBig(f.opp);
  const ag=L.reduce((s,p)=>s+p.age,0)/Math.max(1,L.length);if(big&&ag<23.5){M.mf*=.95;lvSay(0,'Équipe très jeune dans un match à enjeu : quelques jambes tremblent.')}
  if(!f.home&&!f.neutral&&S.clubs[f.opp].s>=S.clubs[S.me].s){const g=L.reduce((s,p)=>s+fiAtt(p).grd,0)/Math.max(1,L.length);if(g<11){M.mf*=.97;lvSay(0,`Les chants des supporters de ${cname(f.opp)} impressionnent vos joueurs les moins expérimentés.`)}}
  if(f.comp==='L'){const C=ME(),T=table(lk(C.c,C.d)),z=T.length,io=T.indexOf(f.opp),im=T.indexOf(S.me);if((S.clubs[S.me].t.pj||0)>=z&&io>=z-4&&im>=z-4){lvSay(0,'Match de la peur : deux équipes menacées de relégation, chaque ballon pèse une tonne.');M.ma*=1.03;M.mf*=1.03}}
  L.forEach(p=>{if(p.fiBack){M.mf*=1.01;lvSay(0,`${p.n} revient de suspension avec une rage de vaincre.`)}});
  if(S.fiRit)L.forEach(p=>{if(S.fiRit[p.id]===S.year)M.mf*=1.005});
  if(/finale/i.test(M.label||'')&&!M.fiSp){M.fiSp=1;M.fiAsk='speech';M.pz=1}}catch(e){}return r}}
{const _t=lvTick;lvTick=function(){const M=lvM();const g=_t.apply(this,arguments);try{if(M&&M.ph==='play'){if(M.min===80&&!M.fi80)M.fi80=[M.gf,M.ga];
  if(M.min===75&&!M.fiKA&&!fiSkipping&&Math.abs(M.gf-M.ga)<=1){M.fiKA=1;M.fiAsk='key';M.pz=1;lvSay(75,'Moment clé : à vous de donner la consigne.');setTimeout(render,0)}
  if(!M.fiRefErr&&Math.random()<.0007){M.fiRefErr=1;M.ga++;lvSay(M.min,`But de ${cname(M.opp)} accordé malgré une main évidente ! Erreur d’arbitrage, colère sur le banc.`,'b')}}}catch(e){}return g}}
{const _s=lvSay;lvSay=function(m,t,k){_s(m,t,k);try{const M=lvM();if(M&&k==='h'&&/^Mi-temps/.test(t)){const xi=M.xi.map(lvP).filter(p=>p&&p.pos!=='G').sort((a,b)=>a.ovr-b.ovr),bn=M.bench.map(lvP).filter(p=>p&&!M.xi.includes(p.id)&&p.pos!=='G').sort((a,b)=>b.ovr-a.ovr);const o=xi[0],i=bn.find(p=>o&&p.pos===o.pos)||bn[0];if(o&&i&&M.subs<3&&i.ovr>=o.ovr-1){lvSO=String(o.id);lvSI=String(i.id);_s(45,`Votre adjoint propose : ${i.n} à la place de ${o.n} (présélectionné, il suffit de valider le changement).`)}}}catch(e){}}}
{const _p=lvPick;lvPick=function(){const M=lvM();if(M&&S.fiKP&&M.xi.includes(S.fiKP)&&Math.random()<.22){const p=lvP(S.fiKP);if(p&&p.pos!=='G')return p}return _p.apply(this,arguments)}}
evF('fibet',3,()=>{const n=nextFix();return n&&n.i-S.day<=7&&fiDerby(n.f.opp)&&!S.fiBet},()=>{const n=nextFix();return {t:'Pari entre présidents',txt:`Le président de ${cname(n.f.opp)} vous lance un défi amical avant le derby : le perdant verse une somme à l’autre club.`,o:[['Parier 50 000 €',{fx:'bet50'}],['Parier 200 000 €',{fx:'bet200'}],['Décliner poliment',{}]],opp:n.f.opp}});
FX.bet50=M=>{S.fiBet={opp:M.opp,amt:5e4}};FX.bet200=M=>{S.fiBet={opp:M.opp,amt:2e5}};
evF('fitour',3,()=>{const m=+S.cal[S.day].date.slice(5,7);return m===7&&S.fiTour!==S.year},()=>{const g=rnd(1e5+S.pop*6e3);return {t:'Tournoi de présaison',txt:`Vous pouvez organiser un tournoi d’été au stade avec trois clubs invités. Recette estimée : ${eur(g)}, mais quelques jambes lourdes.`,o:[[`Organiser le tournoi (+${eur(g)})`,{cashin:g,fr:-5,pop:1,fx:'tour'}],['Pas cette année',{}]]}});
FX.tour=()=>{S.fiTour=S.year;cine({bg:'gold',fr:[{ic:'🏆',t:`Trophée ${cname(S.me)}`,s:'Trois clubs invités, un stade plein et une petite coupe à soulever.'}]})};
{const _w=wxDraw;wxDraw=function(){const W=S.fiWx;if(W&&W.d===S.day)return W.w;return _w.apply(this,arguments)}}
function fiForecast(){const n=nextFix();if(!n)return '';const W=S.fiWx;if(!W||W.d!==n.i){const d0=S.day;S.day=n.i;const w=wxDraw();S.day=d0;S.fiWx={d:n.i,w}}return wxTxt(S.fiWx.w)}
// Effectif
evF('fipc',2,()=>fiSq2(p=>p.age>=34&&lead(p)>=3&&!p.fiPC).length>0,()=>{const p=pick(fiSq2(p=>p.age>=34&&lead(p)>=3&&!p.fiPC));return {t:'Joueur-entraîneur ?',txt:`${p.n} (${p.age} ans) propose de devenir joueur-entraîneur : il continuerait à jouer tout en aidant le staff.`,o:[['Accepter (+10 % de salaire)',{fx:'pc'}],['Non merci',{hap:-4}]],pid:p.id}});
FX.pc=M=>{const p=S.squad.find(x=>x.id===M.pid);if(p){p.fiPC=1;p.w=Math.round(p.w*1.1);if(S.staff.adj)S.staff.adj.r=Math.min(99,S.staff.adj.r+2);news(`${p.n} devient joueur-entraîneur.`)}};
const RIT=['mange toujours des pâtes au thon avant un match','entre sur la pelouse du pied gauche','porte les mêmes protège-tibias depuis ses débuts','écoute la même chanson dans le bus','refuse de toucher le trophée avant une finale'];
evF('firit',2,()=>S.squad.length>0,()=>{const p=pick(fiSq2());return {t:'Joueur superstitieux',txt:`${p.n} ${RIT[hsh(p.n)%RIT.length]}. Le cuisinier et l’intendant demandent s’ils doivent respecter son rituel.`,o:[['Respecter le rituel',{hap:5,fx:'rit'}],['Pas de passe-droit',{hap:-5}]],pid:p.id}});
FX.rit=M=>{(S.fiRit=S.fiRit||{})[M.pid]=S.year};
evF('fiinfl',2,()=>fiSq2(p=>p.age<=26&&p.ovr>=teamAvg()).length>0,()=>{const p=pick(fiSq2(p=>p.age<=26&&p.ovr>=teamAvg()));const g=rnd(5e4+S.pop*2e3);return {t:'Joueur influenceur',txt:`${p.n} cumule des millions d’abonnés. Une marque veut un partenariat avec le club via son compte, mais ses publications font parfois polémique.`,o:[[`Accepter (+${eur(g)})`,{cashin:g,hap:5,fx:'infl'}],['Lui demander de lever le pied',{hap:-6,pop:.5}]],pid:p.id}});
FX.infl=()=>{if(Math.random()<.35){S.pop=cl(S.pop-1.5,0,100);news('Polémique : une story du joueur influenceur agace les supporters.')}};
evF('fietud',2,()=>S.acad&&S.acad.y.length>0,()=>{const p=pick(S.acad.y);return {t:'Le foot ou les études ?',txt:`${p.n} (${p.age} ans), au centre de formation, hésite à tout arrêter pour ses études. Ses parents attendent un geste du club.`,o:[['Financer ses études en parallèle (20 000 €)',{cost:2e4,fx:'etud1'}],['Le laisser choisir seul',{fx:'etud2'}]],yid:p.id}});
FX.etud1=M=>{const p=S.acad.y.find(x=>x.id===M.yid);if(p)news(`${p.n} reste au centre de formation et poursuivra ses études en parallèle.`)};
FX.etud2=M=>{const p=S.acad.y.find(x=>x.id===M.yid);if(p&&Math.random()<.5){S.acad.y=S.acad.y.filter(x=>x!==p);news(`${p.n} quitte le centre de formation pour se consacrer à ses études.`)}else if(p)news(`${p.n} choisit le football.`)};
evF('firetp',1,()=>fiSq2(p=>p.age<=22).length>0,()=>{const p=pick(fiSq2(p=>p.age<=22));return {t:'Grosse surprise à l’entraînement',txt:`${p.n} a pris une autre dimension : les entraîneurs n’en reviennent pas de sa progression.`,o:[['Génial',{hap:5,fx:'surp'}]],pid:p.id}});
FX.surp=M=>{const p=S.squad.find(x=>x.id===M.pid);if(p){const g=RI(2,4);p.ovr=Math.min(p.pot||99,p.ovr+g);news(`${p.n} progresse de ${g} points d’un coup.`)}};
evF('fihouse',2,()=>S.squad.length>0,()=>{const p=pick(fiSq2());return {t:'Une maison près du stade',txt:`${p.n} cherche une maison près du stade pour sa famille et demande l’aide du club.`,o:[['L’aider (30 000 €)',{cost:3e4,hap:12}],['Ce n’est pas notre rôle',{hap:-5}]],pid:p.id}});
evF('firiv',2,()=>{const L=fiSq2();return L.some(a=>L.some(b=>a!==b&&a.pos===b.pos&&Math.abs(a.ovr-b.ovr)<=2))},()=>{const L=fiSq2();const a=pick(L.filter(a=>L.some(b=>a!==b&&a.pos===b.pos&&Math.abs(a.ovr-b.ovr)<=2))),b=L.find(b=>b!==a&&b.pos===a.pos&&Math.abs(a.ovr-b.ovr)<=2);return {t:'Rivalité pour un poste',txt:`${a.n} et ${b.n} se disputent la même place. L’entraîneur peut en faire une saine émulation.`,o:[['Concurrence ouverte (les deux progressent)',{fx:'riv'}],['Désigner un titulaire',{hap2:-8}]],pid:a.id,pid2:b.id}});
FX.riv=M=>{[M.pid,M.pid2].forEach(id=>{const p=S.squad.find(x=>x.id===id);if(p&&p.ovr<(p.pot||99))p.ovr++})};
{const _n=newSeason;newSeason=function(){_n();try{if(S.over||(S.modal&&S.modal.type==='fired'))return;const R=fiSq2(p=>p.age>=31||p.fiLong).slice(0,4);if(R.length)news(`Bilan médical d’avant-saison : risque de blessure élevé pour ${R.map(p=>p.n).join(', ')}.`);R.forEach(p=>p.fiRisk=1);
  if(S.fiSat){fiSq2(p=>p.age<=21).forEach(p=>{if(p.ovr<(p.pot||99)&&Math.random()<.4)p.ovr++});}
  if(S.fiEcole){intake(1);news('L’école de foot partenaire vous envoie son meilleur jeune.')}
  if(Math.random()<.05){S.fiCrisis=S.year;news('Crise économique dans le pays : les recettes de tous les clubs vont baisser cette saison.')}
  S.fiPand=0;if(Math.random()<.03){S.fiPand=S.day+42;news('Pandémie : les matchs se joueront à huis clos pendant six semaines.')}
  if(!S.fiRule5&&Math.random()<.15){S.fiRule5=1;news('Nouvelle règle : cinq remplacements autorisés par match (dont deux supplémentaires en direct).')}
  if(Math.random()<.04){S.fiTVk=(S.fiTVk||1)*1.1;news('Réforme du championnat : la ligue redistribue les droits télé, +10 % pour tous les clubs.')}
  const v=VST(),pl=S.squad.filter(p=>!p.loan).sort((a,b)=>b.ovr-a.ovr).slice(0,3);cine({bg:'night',fr:[{ic:'🎤',t:'Présentation de l’effectif',s:'Le speaker appelle les joueurs un par un sous les projecteurs.'},{ic:'🔊',t:'« Et voici… »',s:pl.map(p=>`${p.num?'n° '+p.num+' ':''}${p.n}`).join(' · '),snd:'crowd'}]})}catch(e){}}}
{const _w=weekClose;weekClose=function(){_w();try{S.squad.forEach(p=>{if(p.susp)p.fiSusp0=1;else if(p.fiSusp0&&!p.inj){delete p.fiSusp0;p.fiBack=1}});
  if(S.fiDb)for(const k in S.fiDb){const st=S.squad.find(p=>p.id===+k),db=S.squad.find(p=>p.id===S.fiDb[k]);if(st&&db&&st.inj)db.hap=cl((db.hap||65)+1,0,100)}
  const L=S.ledger[0];if(L){const tot=Object.values(L.rec).reduce((a,b)=>a+b,0);if(S.fiCrisis===S.year&&tot>0)cashOut('Crise économique',rnd(tot*.08));
    if(S.fiPand&&S.day<=S.fiPand){const g=Object.entries(L.rec).filter(([k])=>/billet|guichet|abonn|match|loges|buvette/i.test(k)).reduce((a,[,v])=>a+v,0);if(g>0)cashOut('Huis clos (pandémie)',g)}
    if(S.fiTVk>1){const tv=Object.entries(L.rec).filter(([k])=>/télé|TV|diffusion/i.test(k)).reduce((a,[,v])=>a+v,0);if(tv>0)cashIn('Droits TV (réforme)',rnd(tv*(S.fiTVk-1)))}}
  if(S.fiEcole)cashOut('École de foot partenaire',8000)}catch(e){}}}
// Fin de saison : attaque, défense, cagnotte, joueur préféré, sponsor, mode saison unique, légende
{const _e=endSeason;endSeason=function(){let ba=null,bd=null;try{const C=ME(),L=S.lg[lk(C.c,C.d)];ba=L.reduce((a,b)=>S.clubs[b].t.bp>S.clubs[a].t.bp?b:a);bd=L.reduce((a,b)=>S.clubs[b].t.bc<S.clubs[a].t.bc?b:a)}catch(e){}
  _e();try{const s=S.sum;if(ba===S.me){news('Trophée de la meilleure attaque du championnat pour votre équipe !');S.pop=cl(S.pop+1,0,100)}if(bd===S.me){news('Trophée de la meilleure défense du championnat pour votre équipe !');S.pop=cl(S.pop+1,0,100)}
  if(S.fiKitty){news(`La cagnotte des amendes du vestiaire (${eur(S.fiKitty)}) finance une grande fête d’équipe.`);S.team.mor=cl(S.team.mor+3,0,100);S.fiKitty=0}
  const fav=fiSq2().sort((a,b)=>((b.ss&&b.ss.b)||0)*3+lead(b)*4+b.ovr-(((a.ss&&a.ss.b)||0)*3+lead(a)*4+a.ovr))[0];if(fav){fav.hap=cl((fav.hap||65)+10,0,100);news(`Vote des supporters : ${fav.n} est élu joueur préféré des fans.`)}
  if(s&&s.pos<=3){const C=ME(),v=rnd(3e5/(C.d+1));cashIn('Sponsors',v);news(`Bonus du sponsor pour le podium : ${eur(v)}.`)}
  if(s&&(s.pos===1||s.cup)){const y=fiSq2().find(p=>!(S.honours||[]).some(h=>h.id===S.me&&h.y<S.year)||p.age<=21);if(y)cine({bg:'gold',fr:[{ic:'🥲',t:'Larmes de joie',s:`${y.n} pleure de joie en soulevant son premier trophée.`}]})}
  if(S.fiOne&&!S.fiOneDone){S.fiOneDone=1;S.fiOneM=1}}catch(e){}}}
{const _n=newSeason;newSeason=function(){if(S.fiOneM){S.fiOneM=0;S.modal={type:'fione'};render();return}return _n.apply(this,arguments)}}
{const _m=modal;modal=function(){const M=S.modal;if(M&&M.type==='fione'){const ov=document.getElementById('ov'),H=(S.honours||[]).filter(h=>h.id===S.me),s=S.sum||{};ov.innerHTML=`<div class="dlg"><div class="hd"><h2>Fin de la partie : saison unique</h2><div class="mut">${esc(cname(S.me))} · ${seasonLbl()}</div></div><div class="bd"><p>Classement final : <b>${s.pos||'—'}e</b>${s.cup?' · coupe nationale remportée':''}. Trophées : <b>${H.length}</b>. Trésorerie : <b>${eur(S.money)}</b>.</p><button data-a="fiocont">Continuer quand même</button> <button data-a="reset">Nouvelle partie</button></div></div>`;ov.classList.add('on');return}return _m.apply(this,arguments)}}
{const _a=act;act=function(a,v,b){if(a==='fiocont'){S.modal=null;S.fiOne=0;newSeason();render();return}return _a.apply(this,arguments)}}
SCEN.legende={n:'Mode légende',d:'Prenez un club historique de première division : les supporters et le conseil exigent au moins deux trophées en cinq saisons.',sea:5,div:0};
{const _s=scenApply;scenApply=function(k){_s.apply(this,arguments);if(k==='legende'){S.pop=Math.max(S.pop,85);S.ven.ultra.mood=70;news('Club historique : le conseil attend des titres, et vite.')}}}
{const _s=scenSeason;scenSeason=function(){const X=S.scen;if(X&&X.k==='legende'&&!X.ok&&!X.fail){const Y=SCEN.legende,n=S.season-X.y0+1,t=(S.honours||[]).filter(h=>h.id===S.me&&h.y>=S.year-n).length;if(t>=2){X.ok=1;S.sum.ffp.push(`Scénario « ${Y.n} » réussi en ${n} saison(s) !`);news(`Scénario réussi : « ${Y.n} ».`)}else if(n>=Y.sea){X.fail=1;S.sum.ffp.push(`Scénario « ${Y.n} » échoué. La partie continue librement.`)}else S.sum.ffp.push(`Scénario « ${Y.n} » : saison ${n} sur ${Y.sea}, ${t} trophée(s).`);return}return _s.apply(this,arguments)}}
// Finances et événements
evF('ficrowd',2,()=>S.ven.ultra.mood>=60&&!S.fiCrowd,()=>{const g=rnd(S.pop*8e3);return {t:'Financement participatif',txt:`Les supporters lancent une cagnotte pour aider le club. Promesses de dons : ${eur(g)}.`,o:[['Accepter et financer la tribune',{cashin:g,mood:5,fx:'crowd'}],['Refuser poliment',{mood:-2}]]}});
FX.crowd=()=>{S.fiCrowd=1};
evF('fisocio',1,()=>!S.fiSoc&&BRD().sh.me>=10,()=>{const g=rnd(1e6+S.pop*2e4);return {t:'Actionnariat populaire',txt:`Une association de supporters veut racheter 5 % du club (${eur(g)}) et voter sur certaines décisions. Les candidats promettent aussi un nouveau stade.`,o:[['Accepter et promettre un stade agrandi',{cashin:g,mood:12,fx:'socio'}],['Refuser',{mood:-6}]]}});
FX.socio=()=>{S.fiSoc=1;try{BRD().sh.me=Math.max(0,BRD().sh.me-5)}catch(e){}S.fiProm={y:S.year+3,cap:fiCap()};news('Les socios entrent au capital. Promesse électorale : un stade agrandi d’ici trois saisons.')};
const fiCap=()=>{try{return totCap()}catch(e){return 0}};
{const _n=newSeason;newSeason=function(){_n();try{const P=S.fiProm;if(P&&S.year>=P.y){S.fiProm=null;if(fiCap()>P.cap){S.ven.ultra.mood=cl(S.ven.ultra.mood+10,0,100);news('Promesse tenue : le stade a bien été agrandi. Les socios applaudissent.')}else{S.ven.ultra.mood=cl(S.ven.ultra.mood-20,0,100);BRD().conf=cl(S.brd.conf-10,0,100);news('Promesse non tenue : pas de stade agrandi. Les socios sont furieux.')}}}catch(e){}}}
evF('fisppl',2,()=>S.pop<28,()=>({t:'Un sponsor menace de partir',txt:'L’image du club se dégrade. Un sponsor secondaire veut rompre son contrat.',o:[['Le laisser partir (−150 000 €)',{cost:15e4}],['Offrir une visibilité gratuite pour le garder',{pop:-.5}]]}));
evF('firetro',2,()=>S.fiRetroY!==S.year,()=>{const g=rnd(8e4+S.pop*3e3);return {t:'Maillot rétro',txt:`L’équipementier propose de rééditer un maillot historique en édition limitée. Ventes estimées : ${eur(g)}.`,o:[['Lancer l’édition limitée',{cashin:g,mood:3,fx:'retro'}],['Non',{}]]}});
FX.retro=()=>{S.fiRetroY=S.year};
evF('fiaudit',2,()=>true,()=>{const bad=Math.random()<.4,f=rnd(Math.max(5e4,S.money*.01));return {t:'Audit surprise',txt:'Des contrôleurs épluchent les comptes du club pendant une semaine.',o:[[bad?`Accepter le verdict (amende de ${eur(f)})`:'Accepter le verdict (aucune erreur)',bad?{cost:f}:{pop:.3}]]}});
evF('fisat',1,()=>!S.fiSat&&S.money>4e6,()=>({t:'Club satellite',txt:'Un petit club étranger est à vendre. Vous pourriez y envoyer vos jeunes pour qu’ils progressent.',o:[['Acheter le club (3 M€)',{cost:3e6,fx:'sat'}],['Non',{}]]}));
FX.sat=()=>{S.fiSat=1;news('Le club possède désormais un club satellite à l’étranger : les jeunes y progresseront plus vite.')};
evF('fiecole',2,()=>!S.fiEcole,()=>({t:'Partenariat avec une école de foot',txt:'Une école de foot de la région propose de vous signaler ses meilleurs éléments contre un soutien de 8 000 € par semaine.',o:[['Signer le partenariat',{fx:'ecole'}],['Non',{}]]}));
FX.ecole=()=>{S.fiEcole=1;intake(1)};
evF('fifete',2,()=>{const m=+S.cal[S.day].date.slice(5,7);return m===5&&S.fiFete!==S.year},()=>({t:'Fête annuelle du club',txt:'Concerts, matchs des anciens, stands : la fête du club peut rassembler toute la ville.',o:[['Organiser la fête (80 000 €)',{cost:8e4,cashin:12e4,pop:2,mood:4,fx:'fete'}],['Pas cette année',{}]]}));
FX.fete=()=>{S.fiFete=S.year;cine({bg:'gold',conf:1,fr:[{ic:'🎉',t:'Fête du club',s:'Toute la ville est au stade : concerts, anciens et feu d’artifice.'}]})};
evF('fiopen',2,()=>true,()=>({t:'Entraînement ouvert au public',txt:'Les supporters demandent un entraînement ouvert, avec séance d’autographes.',o:[['Ouvrir les portes',{mood:4,fr:-2,fx:'opent'}],['Huis clos',{mood:-2}]]}));
FX.opent=()=>cine({bg:'green',fr:[{ic:'✍️',t:'Entraînement ouvert',s:'Les enfants repartent avec des autographes plein les poches.'}]});
evF('filegv',1,()=>true,()=>({t:'Visite d’une légende',txt:'Une ancienne star du football mondial, de passage dans la région, propose de rendre visite aux jeunes du club.',o:[['L’accueillir',{mor:2,fx:'legv'}],['Décliner',{}]]}));
FX.legv=()=>{(S.acad&&S.acad.y||[]).forEach(p=>{if(p.ovr<(p.pot||99)&&Math.random()<.3)p.ovr++});cine({bg:'blue',fr:[{ic:'🌟',t:'Une légende au club',s:'Elle échange avec les jeunes du centre, qui boivent ses paroles.'}]})};
evF('fifilm',1,()=>true,()=>{const g=rnd(15e4+S.pop*2e3);return {t:'Tournage au stade',txt:`Une production de cinéma veut louer le stade trois jours pour un film. Cachet : ${eur(g)}.`,o:[['Accepter',{cashin:g,pop:1,fr:-2}],['Refuser',{}]]}});
evF('fistrk',1,()=>true,()=>({t:'Grève des joueurs',txt:'Le syndicat des joueurs menace de bloquer une journée de championnat pour protester contre le calendrier surchargé.',o:[['Soutenir les joueurs',{mor:3,fx:'strk1'}],['Soutenir la ligue',{mor:-3}]]}));
FX.strk1=()=>{try{BRD().conf=cl(S.brd.conf-3,0,100)}catch(e){}news('Accord trouvé in extremis : la journée est maintenue, mais le calendrier sera allégé.')};
evF('firivbk',1,()=>S.ven&&S.ven.rival!=null&&!S.fiRivBk,()=>({t:'Le rival au bord de la faillite',txt:`${cname(S.ven.rival)} est placé en redressement judiciaire. Une partie de ses supporters pourrait se tourner vers vous.`,o:[['Tendre la main à ses supporters',{pop:3,mood:-3,fx:'rivbk'}],['Rester discret',{fx:'rivbk'}]]}));
FX.rivbk=()=>{S.fiRivBk=1;const c=S.clubs[S.ven.rival];if(c)c.s=Math.max(30,c.s-4)};
evF('fimerge',1,()=>!S.fiMerge,()=>{const g=rnd(2e6+S.pop*3e4);return {t:'Proposition de fusion',txt:`Un club voisin propose de fusionner avec ${cname(S.me)} : ${eur(g)} d’apport et une base de supporters plus large, mais l’identité du club en souffrirait.`,o:[['Accepter la fusion',{cashin:g,pop:4,mood:-15,fx:'merge'}],['Refuser',{mood:5}]]}});
FX.merge=()=>{S.fiMerge=1};
evF('fimaire',1,()=>S.year%4===2&&S.fiMaire!==S.year,()=>({t:'Élection municipale',txt:'Un candidat à la mairie promet de financer le stade s’il est élu. Le soutenir publiquement est risqué.',o:[['Le soutenir',{fx:'maire'}],['Rester neutre',{}]]}));
FX.maire=()=>{S.fiMaire=S.year;if(Math.random()<.55){cashIn('Recettes exceptionnelles',2e6);news('Votre candidat est élu maire : la ville verse 2 M€ pour le stade.')}else{S.pop=cl(S.pop-2,0,100);news('Votre candidat est battu : la nouvelle mairie bloque vos projets pour un temps.')}};
evF('ficent',3,()=>S.found&&S.fiCent!==S.year&&(S.year-S.found)%25===0,()=>({t:`Les ${S.year-S.found} ans du club`,txt:`Le club fête ses ${S.year-S.found} ans cette saison${S.year-S.found===100?' : c’est le centenaire':''} ! Maillot collector, soirée de gala et exposition.`,o:[['Célébrer en grand (300 000 €)',{cost:3e5,cashin:5e5,pop:3,mood:6,fx:'cent'}],['Une simple cérémonie',{mood:1,fx:'cent0'}]]}));
FX.cent=()=>{S.fiCent=S.year;cine({bg:'gold',conf:1,fr:[{ic:S.year-S.found===100?'💯':'🎂',t:`${S.year-S.found} ans !`,s:'Maillot collector, gala et feu d’artifice pour l’anniversaire du club.'}]})};FX.cent0=()=>{S.fiCent=S.year};
// Interface
function fiSummary(){const L=(S.news||[]).slice(0,40).filter(n=>/BUT|victoire|signe|blesse|€|trophée|qualifi|limog|suspendu/i.test(n.t)).slice(0,3);return L.length?`<div class="card fisum"><h3>La semaine en trois lignes</h3>${L.map(n=>`<div>• ${esc(n.t)}</div>`).join('')}</div>`:''}
function fiProgress(){try{let tot=0,done=0;for(let i=0;i<S.cal.length;i++){const f=fixOf(i);if(f&&f.comp==='L'){tot++;if(i<S.day)done++}}if(!tot)return '';return `<div class="card"><div class="row"><b>Saison ${seasonLbl()}</b><span class="mut">${done} / ${tot} journées · ${tot-done} restantes</span></div><div class="fibar"><i style="width:${Math.round(done/tot*100)}%"></i></div></div>`}catch(e){return ''}}
function fiWall(){const H=(S.honours||[]).filter(h=>h.id===S.me);if(!H.length)return '';const n=k=>/^L/.test(k)?'Championnat':/^C/.test(k)?'Coupe':k==='sc'?'Supercoupe':/^T/.test(k)?'Coupe nationale':'Coupe d’Europe';return `<div class="card"><h3>Mur des trophées</h3><div class="fiwall">${H.map(h=>`<div class="fitro"><div>🏆</div><b>${n(h.k)}</b><span class="mut">${h.y}</span></div>`).join('')}</div></div>`}
function fiCongest(){let n=0;for(let i=S.day;i<Math.min(S.cal.length,S.day+8);i++){const f=fixOf(i);if(f&&f.comp!=='FR')n++}return n>=3?`<div class="card" style="border-left:4px solid #f59e0b"><b>⚠️ Série de matchs rapprochés</b> <span class="mut">${n} matchs dans les huit prochains jours : pensez à faire tourner.</span></div>`:''}
{const _a=V.accueil;V.accueil=function(){let h=_a.apply(this,arguments);try{h=fiProgress()+fiSummary()+h+fiWall()}catch(e){}return h}}
{const _c=V.calendrier;V.calendrier=function(){let h=_c.apply(this,arguments);try{const n=nextFix(),xi=fiSq2();h=fiCongest()+h+`<div class="card"><h3>Préparation</h3><div class="row"><span>Météo prévue au prochain match</span><b>${n?esc(fiForecast()):'—'}</b></div><div class="row"><span>Joueur décisif à servir en priorité</span><select data-in="fikp"><option value="">Aucun</option>${xi.filter(p=>p.pos!=='G').map(p=>`<option value="${p.id}" ${S.fiKP===p.id?'selected':''}>${esc(p.n)} (${p.ovr})</option>`).join('')}</select></div><div class="row"><span>Points gagnés ou perdus après la 80e minute</span><b>${(S.fiLate||0)>0?'+':''}${S.fiLate||0}</b></div>${S.fiKitty?`<div class="row"><span>Cagnotte des amendes du vestiaire</span><b>${eur(S.fiKitty)}</b></div>`:''}</div>`}catch(e){}return h}}
document.addEventListener('change',e=>{const d=e.target.dataset;if(!d)return;if(d.in==='fikp'){S.fiKP=+e.target.value||null;save()}if(d.in==='fidb'){(S.fiDb=S.fiDb||{})[d.v]=+e.target.value||null;save()}});
// Fiche joueur : carte à collectionner, doublure, jouer blessé ; vestiaire : messages du groupe
{const _f=fiCard;fiCard=function(){let h=_f.apply(this,arguments);try{const p=S.squad.find(x=>x.id===S.fiSel);if(!p||!h)return h;const r=p.ovr>=80?['Légendaire','#f59e0b']:p.ovr>=74?['Épique','#a855f7']:p.ovr>=66?['Rare','#3b82f6']:['Commune','#64748b'];
  const ct=p.ct>=2?['#22c55e','long']:p.ct===1?['#f59e0b','fin dans un an']:['#ef4444','fin proche'];const same=fiSq2(q=>q!==p&&q.pos===p.pos);
  const x=`<div class="firare" style="--rc:${r[1]}"><b>${r[0]}</b> · note ${p.ovr}</div><div class="row"><span>Contrat</span><b style="color:${ct[0]}">${p.ct} an(s) · ${ct[1]}</b></div>
  <div class="row"><span>Doublure attitrée</span><select data-in="fidb" data-v="${p.id}"><option value="">Aucune</option>${same.map(q=>`<option value="${q.id}" ${(S.fiDb||{})[p.id]===q.id?'selected':''}>${esc(q.n)} (${q.ovr})</option>`).join('')}</select></div>
  ${p.inj&&p.inj<=7&&p.fiPain==null?`<button class="sm" data-a="fipain" data-v="${p.id}">Faire jouer malgré la douleur (risque d’aggravation)</button>`:''}${p.fiPain!=null?'<div class="mut">Jouera malgré la douleur au prochain match.</div>':''}${p.fiRisk?'<div class="mut">⚠️ Signalé à risque au bilan médical.</div>':''}`;
  const i=h.lastIndexOf('</div>');return h.slice(0,i)+x+h.slice(i)}catch(e){return h}}}
{const _a=act;act=function(a,v,b){if(a==='fipain'){const p=S.squad.find(x=>x.id===+v);if(p&&p.inj&&p.inj<=7){p.fiPain=p.inj;p.inj=0;toast(`${p.n} est disponible pour le prochain match.`)}render();return}return _a.apply(this,arguments)}}
function fiChat(){const L=fiSq2(),T=S.team,m=[];if(!L.length)return '';const a=pick(L),b=pick(L),sad=L.filter(p=>(p.hap||65)<45);
  m.push(T.mor>=70?[a.n,'Quelle ambiance en ce moment 🔥 on lâche rien']:T.mor<45?[a.n,'Faut qu’on se parle entre nous… ça va pas du tout 😕']:[a.n,'Séance dure aujourd’hui, récup ce soir ?']);
  if(sad.length)m.push([sad[0].n,'Je joue pas assez… je sais pas combien de temps je vais tenir 😤']);
  m.push([b.n,(S.fiRep||[])[0]?((S.fiRep[0].gf>S.fiRep[0].ga)?'Bien joué les gars, on enchaîne 💪':'On relève la tête dès samedi 🙏'):'Quelqu’un a vu le nouveau coach physique ? 😅']);
  return `<div class="card fichat"><h3>💬 Groupe du vestiaire</h3>${m.map(([n,t])=>`<div><b>${esc(n.split(' ').pop())}</b> ${esc(t)}</div>`).join('')}<div class="mut">Ce que votre capitaine vous laisse lire de la conversation.</div></div>`}
{const _e=V.effectif;V.effectif=function(){let h=_e.apply(this,arguments);try{h+=fiChat()}catch(e){}return h}}
// Tableaux : code couleur des contrats
{const _r=render;render=function(){_r.apply(this,arguments);try{if(tab!=='effectif')return;document.querySelectorAll('#view table').forEach(tb=>{const ths=[...tb.querySelectorAll('thead th')];const i=ths.findIndex(t=>/^(Contrat|Fin|Ct)\b/i.test(t.textContent.trim()));if(i<0)return;tb.querySelectorAll('tbody tr').forEach(tr=>{const c=tr.children[i];if(!c)return;const n=parseInt(c.textContent);if(isNaN(n))return;c.style.color=n>=2?'#22c55e':n===1?'#f59e0b':'#ef4444';c.style.fontWeight='700'})})}catch(e){}}}
// Alertes personnalisables, mode une main, recherche globale, glossaire, mode présentation
const ALC=[['merc','Mercato',/transfert|offre|recrue|signe|mercato|clause/i],['fin','Finances',/€|trésorerie|budget/i],['match','Matchs',/match|but|score/i]];
{const _t=toast;toast=function(t){try{for(const [k,,re] of ALC)if(lsG('pdc-al-'+k,'1')==='0'&&re.test(t))return}catch(e){}return _t.apply(this,arguments)}}
const GLO=[['Bosman','Un joueur en fin de contrat peut partir librement, ou signer ailleurs six mois avant la fin.'],['xG','Buts attendus : la probabilité qu’une occasion finisse au fond, additionnée sur le match.'],['Soulte','Somme d’argent ajoutée dans un échange de joueurs.'],['Clause libératoire','Montant qui permet à un joueur de partir sans l’accord du club.'],['Homegrown','Joueur formé au club ou dans le pays, compté dans les quotas.'],['Fair-play financier','Règles qui limitent les pertes d’un club.'],['DNCG','Gendarme financier du football français.'],['Mercato','Période des transferts : l’été et janvier.'],['Prêt avec option','Prêt d’un joueur que le club peut acheter ensuite à un prix fixé.'],['Pressing','Presser haut l’adversaire pour récupérer vite le ballon.'],['Bloc bas','Défendre près de sa surface en laissant le ballon à l’adversaire.'],['Huis clos','Match joué sans public.']];
function fiOverlay(html){let d=document.getElementById('fiov2');if(!d){d=document.createElement('div');d.id='fiov2';d.className='fiset';document.body.appendChild(d);d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-x]'))d.style.display='none';const g=e.target.closest('[data-go]');if(g){d.style.display='none';const [t,id]=g.dataset.go.split(':');if(id){S.fiSel=+id}location.hash=t}})}d.innerHTML=`<div class="fisetp" role="dialog">${html}<p><button class="sm" data-x="1">Fermer</button></p></div>`;d.style.display='flex';return d}
function fiSearch(){const d=fiOverlay(`<h2 style="margin:0">Recherche</h2><input type="search" id="fisq" placeholder="Joueur, club, page…" style="width:100%;margin:8px 0"><div id="fisr" class="mut">Tapez au moins deux lettres.</div>`);const i=d.querySelector('#fisq');i.focus();i.oninput=()=>{const q=i.value.trim().toLowerCase(),o=d.querySelector('#fisr');if(q.length<2){o.textContent='Tapez au moins deux lettres.';return}const R=[];
  S.squad.filter(p=>p.n.toLowerCase().includes(q)).slice(0,6).forEach(p=>R.push(`<button class="sm" data-go="effectif:${p.id}">👕 ${esc(p.n)} · effectif</button>`));
  S.market.filter(p=>p.n.toLowerCase().includes(q)).slice(0,6).forEach(p=>R.push(`<button class="sm" data-go="mercato">🔎 ${esc(p.n)} · mercato</button>`));
  Object.keys(S.clubs).filter(id=>cname(+id).toLowerCase().includes(q)).slice(0,6).forEach(id=>R.push(`<button class="sm" data-go="championnats">🛡️ ${esc(cname(+id))}</button>`));
  TABS.filter(([k,n])=>n.toLowerCase().includes(q)).forEach(([k,n])=>R.push(`<button class="sm" data-go="${k}">📄 ${esc(n)}</button>`));
  o.innerHTML=R.length?R.join(' '):'Aucun résultat.'}}
function fiGloss(){fiOverlay(`<h2 style="margin:0">Glossaire du football</h2>${GLO.map(([k,v])=>`<p><b>${k}</b> : ${v}</p>`).join('')}`)}
function fiPresent(){const C=ME(),pl=fiSq2().sort((a,b)=>b.ovr-a.ovr).slice(0,5),H=(S.honours||[]).filter(h=>h.id===S.me);fiOverlay(`<div class="fipres"><div class="fipc">${esc(cname(S.me))}</div><div class="mut">${esc(CO[C.c].n)} · division ${C.d+1} · ${myRank()}e · ${seasonLbl()}</div><h3>🏆 ${H.length} trophée(s)</h3><h3>Les cadres</h3>${pl.map(p=>`<div>${esc(p.n)} · ${p.pos} · <b>${p.ovr}</b></div>`).join('')}<h3>Le club</h3><div>Popularité ${Math.round(S.pop)}/100 · trésorerie ${eur(S.money)}</div></div>`)}
{const _f=fiTools;fiTools=function(){_f.apply(this,arguments);try{const t=document.getElementById('fitools');if(t&&!t.querySelector('[data-fi10]'))t.insertAdjacentHTML('afterbegin','<button class="sm" data-fi10="search" title="Recherche" aria-label="Recherche">🔍</button>')}catch(e){}}}
{const _f=fiSettings;fiSettings=function(){_f.apply(this,arguments);try{const p=document.querySelector('#fiset .fisetp');if(p&&!p.querySelector('[data-fi10=gloss]'))p.insertAdjacentHTML('beforeend',`<h3>Alertes</h3>${ALC.map(([k,n])=>`<label class="fisw"><input type="checkbox" data-fial="${k}" ${lsG('pdc-al-'+k,'1')==='1'?'checked':''}> <span>Notifications ${n.toLowerCase()}</span></label>`).join('')}<label class="fisw"><input type="checkbox" data-fial="oh" ${lsG('pdc-oh','0')==='1'?'checked':''}> <span><b>Mode une main</b><br><span class="mut">Bouton « Continuer » en bas de l’écran sur mobile.</span></span></label><h3>Outils</h3><button class="sm" data-fi10="gloss">📖 Glossaire</button> <button class="sm" data-fi10="present">🖥️ Mode présentation</button>`)}catch(e){}}}
document.addEventListener('change',e=>{const k=e.target.dataset&&e.target.dataset.fial;if(!k)return;if(k==='oh'){lsS('pdc-oh',e.target.checked?'1':'0');document.body.classList.toggle('fi-oh',e.target.checked)}else lsS('pdc-al-'+k,e.target.checked?'1':'0')});
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-fi10]');if(!t)return;e.preventDefault();e.stopPropagation();const k=t.dataset.fi10;const box=document.getElementById('fiset');if(box)box.style.display='none';if(k==='search')fiSearch();if(k==='gloss')fiGloss();if(k==='present')fiPresent()},true);
document.body.classList.toggle('fi-oh',lsG('pdc-oh','0')==='1');
// Nouvelle partie : difficulté illustrée, saison unique, partie aléatoire
const DIFF=[['facile','Facile','Budget +50 %, conseil patient. Exemple : vous pouvez rater une saison sans être menacé.'],['normal','Normal','L’expérience prévue. Exemple : le conseil attend que vous teniez les objectifs.'],['difficile','Difficile','Budget −40 %, conseil exigeant. Exemple : deux mauvais mois et votre poste est en jeu.']];
{const _m=modal;modal=function(){_m.apply(this,arguments);try{const M=S&&S.modal;const ov=document.getElementById('ov');if(!(M&&M.type==='setup')&&!(ov&&ov.querySelector('#su-c')))return;const bd=ov.querySelector('.bd');if(!bd||bd.querySelector('.fidiff'))return;const dv=setup.fiDiff||'normal';
  const cb=bd.querySelector('[data-a=create]');(cb||bd).insertAdjacentHTML(cb?'beforebegin':'beforeend',`<div class="fidiff"><b>Difficulté</b><div class="fidg">${DIFF.map(([k,n,t])=>`<label class="fidc ${dv===k?'on':''}"><input type="radio" name="fidiff" value="${k}" ${dv===k?'checked':''}> <b>${n}</b><span class="mut">${t}</span></label>`).join('')}</div><label class="fisw"><input type="checkbox" id="fione" ${setup.fiOne?'checked':''}> <span><b>Saison unique</b> : une partie courte, avec un bilan à la fin de la première saison.</span></label><button class="sm" data-a="firand">🎲 Partie aléatoire</button></div>`);
  bd.querySelectorAll('input[name=fidiff]').forEach(r=>r.onchange=()=>{setup.fiDiff=r.value;bd.querySelectorAll('.fidc').forEach(x=>x.classList.toggle('on',x.contains(r)))});bd.querySelector('#fione').onchange=e=>{setup.fiOne=e.target.checked}}catch(e){}}}
{const _a=act;act=function(a,v,b){if(a==='firand'){setup.c=RI(0,CO.length-1);setup.d=RI(0,CO[setup.c].d.length-1);setup.n=pick(['Racing','Union','Sporting','Olympique','Stade','AS','FC'])+' '+pick(['Valmont','Port-Rouge','Saint-Aubin','Beaulieu','Montclair','Verneuil','Castelbrune']);setup.fiDiff=pick(['facile','normal','difficile']);setup.sc='';setup.rc='';setup.fiRand=1;return act('create')}
  const r=_a.apply(this,arguments);if(a==='create'){try{const d=setup.fiDiff||'normal';S.fiDiff=d;if(d==='facile')S.money=Math.round(S.money*1.5);if(d==='difficile'){S.money=Math.round(S.money*.6);try{BRD().conf=cl(S.brd.conf-10,0,100)}catch(e){}}if(setup.fiRand){S.money=Math.round(S.money*R(.6,1.6));setup.fiRand=0;news(`Partie aléatoire : ${cname(S.me)}, ${CO[ME().c].n}, division ${ME().d+1}, budget ${eur(S.money)}.`)}if(setup.fiOne)S.fiOne=1;render()}catch(e){}}return r}}
// Cinématiques de la liste 2 : coulisses d'un transfert, bus, réveil de la ville, vestiaire en fête, coup de fil du dernier jour, passation des clés
{const _s=signP;signP=function(p,fee){if(p&&p.ovr>=teamAvg()+4&&!S.squad.includes(p))fiPre=[{ic:'📞',t:'Coulisses du transfert',s:'Appels de nuit, réunions avec l’agent, avocats et médecins : le dossier avance.'}].concat(fiPre||[]);return _s.apply(this,arguments)}}
{const _l=lvStart;lvStart=function(f){const r=_l.apply(this,arguments);try{const M=lvM();if(M&&M.fiC&&M.fiC.pre===undefined&&(fiDerby(f.opp)||(f.home&&(isEU(f)||fiBig(f.opp))))){const fr=[];if(fiDerby(f.opp))fr.push({ic:'🌅',t:'Jour de derby',s:'Dès le matin, la ville est décorée et les rues se remplissent de maillots.'});if(f.home)fr.push({ic:'🚌',t:'Arrivée du bus',s:'Les supporters accueillent le bus de l’équipe sous les fumigènes.',snd:'crowd'});lvCine('pre2',{bg:'night',fr},1)}}catch(e){}return r}}
{const _s=lvSay;lvSay=function(m,t,k){_s(m,t,k);try{const M=lvM();if(M&&k==='h'&&/^Coup de sifflet final/.test(t)&&M.gf>M.ga&&fiBig(M.opp))lvCine('vest',{bg:'gold',fr:[{ic:'🍾',t:'Fête au vestiaire',s:'Musique à fond, danses et douche de boissons pour fêter l’exploit.'}]},1)}catch(e){}}}
{const _r=render;render=function(){_r.apply(this,arguments);try{const M=S&&S.modal;if(M&&M.type==='evt'&&!M.fiC2&&/Jour de clôture|dernier jour du mercato/i.test(M.t||'')){M.fiC2=1;cine({bg:'night',fr:[{ic:'📱',t:'23 h 57',s:'Le téléphone sonne : une dernière offre, complètement folle.'}]})}}catch(e){}}}
{const _a=act;act=function(a,v,b){const r=_a.apply(this,arguments);if(a==='create'){try{cine({bg:'office',fr:[{ic:'🔑',t:'Passation',s:'L’ancien président vous remet les clés du club et vous souhaite bonne chance.'}]})}catch(e){}}return r}}
document.head.insertAdjacentHTML('beforeend',`<style>.fibar{height:8px;background:rgba(127,127,127,.25);border-radius:4px;overflow:hidden;margin-top:6px}.fibar i{display:block;height:100%;background:var(--acc,var(--club,#22c55e))}
.fiwall{display:flex;flex-wrap:wrap;gap:8px}.fitro{display:flex;flex-direction:column;align-items:center;padding:8px 10px;border:1px solid rgba(127,127,127,.3);border-radius:8px;min-width:90px}.fitro div{font-size:28px}
.firare{margin:8px 0;padding:6px 10px;border-radius:8px;background:linear-gradient(135deg,var(--rc),transparent);border:1px solid var(--rc)}
.fiask{padding:10px;margin:0 0 8px;border:2px solid #f59e0b;border-radius:8px;display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.fidiff{margin:12px 0}.fidg{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:6px;margin:6px 0}.fidc{display:flex;flex-direction:column;gap:2px;padding:8px;border:1px solid rgba(127,127,127,.35);border-radius:8px;cursor:pointer}.fidc.on{border-color:var(--club,#e11d48);box-shadow:0 0 0 1px var(--club,#e11d48)}
.fichat div{margin:3px 0}.fipres{text-align:center}.fipc{font-size:32px;font-weight:800}
@media (max-width:700px){body.fi-oh [data-a=go]{position:fixed;right:12px;bottom:12px;z-index:50;padding:14px 18px;font-size:16px;box-shadow:0 6px 20px rgba(0,0,0,.4)}}</style>`);
// ---------- Lot 12 : derniers manques (matchs et interface) ----------
LVTAC.hj={n:'Piège du hors-jeu',f:.95,a:.82};
{const _t=lvTick;lvTick=function(){const M=lvM();const g=_t.apply(this,arguments);try{if(M&&M.ph==='play'&&M.tac==='hj'){if(Math.random()<.003){M.ga++;lvSay(M.min,'Le piège du hors-jeu échoue : l’attaquant part seul et marque.','b')}else if(Math.random()<.02)lvSay(M.min,'Hors-jeu ! Votre ligne défensive monte parfaitement.')}
  if(M&&M.ph==='play'){const H=M.fiH||(M.fiH=[[0,0,0],[0,0,0],[0,0,0]]);const b=M.ball||[.5,.5];const x=Math.min(2,Math.floor(b[0]*3)),y=Math.min(2,Math.floor(b[1]*3));H[y][x]++}}catch(e){}return g}}
// Passeurs décisifs et brassard qui change de bras
{const _s=lvSay;lvSay=function(m,t,k){_s(m,t,k);try{const M=lvM();if(!M)return;if(k==='g'&&/^(BUT|BUUUT)/.test(t)&&!/penalty|Penalty/.test(t)){const sc=M.sc[M.sc.length-1],L=M.xi.map(lvP).filter(p=>p&&p.id!==sc&&p.pos!=='G');if(L.length&&Math.random()<.75){const w={A:3,M:4,D:1},tot=L.reduce((a,p)=>a+(w[p.pos]||1),0);let r=Math.random()*tot,a=L[0];for(const p of L){r-=w[p.pos]||1;if(r<=0){a=p;break}}a.fiA=(a.fiA||0)+1;a.fiAs=(a.fiAs||0)+1;_s(m,`Passe décisive de ${a.n}.`)}}
  if(/remplace|doit sortir/.test(t)){const v=VST();const c=v&&v.capt;const p=lvP(c);if(p&&!M.xi.includes(c)&&!M.fiCap){M.fiCap=1;const L=M.xi.map(lvP).filter(Boolean).sort((a,b)=>lead(b)-lead(a));const vv=fiVice(),n=(vv&&M.xi.includes(vv.id))?vv:L[0];if(n)_s(m,`${p.n} sort : le brassard passe au bras de ${n.n}.`)}}}catch(e){}}}
{const _n=newSeason;newSeason=function(){_n();try{S.squad.forEach(p=>{p.fiAs=0})}catch(e){}}}
function fiAssists(){const L=S.squad.filter(p=>p.fiAs).sort((a,b)=>b.fiAs-a.fiAs).slice(0,5);return `<div class="card"><h3>Meilleurs passeurs du club</h3>${L.length?L.map((p,i)=>`<div class="row"><span>${i+1}. ${esc(p.n)}</span><b>${p.fiAs}</b></div>`).join(''):'<div class="mut">Pas encore de passe décisive cette saison.</div>'}</div>`}
{const _e=V.effectif;V.effectif=function(){let h=_e.apply(this,arguments);try{h+=fiAssists()}catch(e){}return h}}
// Carte de chaleur du match (fin du match en direct)
{const _m=modal;modal=function(){_m.apply(this,arguments);try{const M=S.modal;if(M&&M.type==='live'&&M.ph==='ft'&&M.fiH){const ov=document.getElementById('ov');if(ov.querySelector('.fiheat'))return;const H=M.fiH,mx=Math.max(1,...H.flat());const d=ov.querySelector('.dlg .bd')||ov.querySelector('.dlg');if(!d)return;
  d.insertAdjacentHTML('beforeend',`<div class="fiheat"><b>Carte de chaleur du ballon</b><svg viewBox="0 0 300 192" width="100%" style="max-width:360px;display:block;margin-top:4px;border-radius:6px;background:#2f7d3b">${H.map((row,y)=>row.map((v,x)=>`<rect x="${x*100}" y="${y*64}" width="100" height="64" fill="rgba(239,68,68,${(v/mx*.75).toFixed(2)})"/>`).join('')).join('')}<rect x="2" y="2" width="296" height="188" fill="none" stroke="#fff" stroke-opacity=".6"/><line x1="150" y1="2" x2="150" y2="190" stroke="#fff" stroke-opacity=".6"/><circle cx="150" cy="96" r="24" fill="none" stroke="#fff" stroke-opacity=".6"/></svg><span class="mut">Plus c’est rouge, plus le ballon a traîné dans la zone.</span></div>`)}}catch(e){}}}
// Stage d'entraînement à l'étranger
evF('ficamp',3,()=>{const m=+S.cal[S.day].date.slice(5,7);return m===7&&S.fiCamp!==S.year},()=>({t:'Stage à l’étranger',txt:'Le staff propose un stage de dix jours à l’étranger : cohésion, travail tactique et matchs amicaux contre des clubs locaux.',o:[['Partir en stage (180 000 €)',{cost:18e4,mor:4,fx:'camp'}],['Rester au centre d’entraînement',{}]]}));
FX.camp=()=>{S.fiCamp=S.year;try{S.team.tac=cl((S.team.tac||50)+8,0,100)}catch(e){}cine({bg:'blue',fr:[{ic:'🏕️',t:'Stage à l’étranger',s:'Soleil, double séance et soirées d’équipe : le groupe revient soudé.'}]})};
// Historique des actions récentes
const ACTN={hire:'Nouveau membre du staff',prom:'Jeune promu en équipe première',tlist:'Joueur placé sur la liste des transferts',unlist:'Joueur retiré de la liste des transferts',oacc:'Offre de transfert acceptée',oref:'Offre de transfert refusée',mref:'Nouvelle liste de recrutement',rel:'Jeune libéré du centre',lvtac:'Consigne tactique en match',lvsub:'Changement en match',fiar:'Clause anti-rival modifiée',fipain:'Joueur aligné malgré la douleur',newseason:'Nouvelle saison lancée'};
{const _a=act;act=function(a,v,b){const r=_a.apply(this,arguments);try{if(ACTN[a]&&S){const L=S.fiLog||(S.fiLog=[]);L.unshift({d:fdate(S.cal[S.day].date,{day:'numeric',month:'short'}),t:ACTN[a]});S.fiLog=L.slice(0,20)}}catch(e){}return r}}
// Comparaison des saisons
{const _e=endSeason;endSeason=function(){_e();try{const s=S.sum,C=ME();if(!s)return;const t=S.clubs[S.me].t;(S.fiSeas=S.fiSeas||[]).push({y:seasonLbl(),pos:s.pos,d:C.d+1,pts:s.pts,bp:t.bp,bc:t.bc,money:S.money,pop:Math.round(S.pop)});S.fiSeas=S.fiSeas.slice(-20)}catch(e){}}}
function fiSeasCmp(){const L=S.fiSeas||[];if(L.length<1)return '';return `<div class="card"><h3>Comparaison des saisons</h3><table><thead><tr><th>Saison</th><th>Div.</th><th>Rang</th><th>Points</th><th>Buts</th><th>Trésorerie</th><th>Popularité</th></tr></thead><tbody>${L.slice().reverse().map(x=>`<tr><td>${esc(x.y)}</td><td>D${x.d}</td><td>${x.pos}</td><td>${x.pts}</td><td>${x.bp}-${x.bc}</td><td>${eur(x.money)}</td><td>${x.pop}</td></tr>`).join('')}</tbody></table></div>`}
{const _f=V.finances;V.finances=function(){let h=_f.apply(this,arguments);try{h+=fiSeasCmp()}catch(e){}return h}}
// Fiche de la compétition (dans le calendrier)
function fiComp(){const C=ME(),key=lk(C.c,C.d),T=table(key),L=CO[C.c].d[C.d];const W=(S.honours||[]).filter(h=>h.k==='L'+key||h.k==='L'+C.c+'-'+C.d).slice(-5).reverse();return `<details class="card"><summary><b>Fiche de la compétition : ${esc(L[0])}</b></summary><div class="row"><span>Clubs</span><b>${T.length}</b></div><div class="row"><span>Leader</span><b>${esc(cname(T[0]))}</b></div><div class="row"><span>Votre rang</span><b>${myRank()}e</b></div><div class="row"><span>Départage à égalité de points</span><span class="mut">différence de buts, puis buts marqués</span></div>${W.length?`<div class="mut">Derniers champions : ${W.map(h=>`${h.y} ${esc(cname(h.id))}`).join(', ')}</div>`:''}</details>`}
{const _c=V.calendrier;V.calendrier=function(){let h=_c.apply(this,arguments);try{h+=fiComp()}catch(e){}return h}}
// Tableau de bord personnalisable (cartes de l'accueil)
const DASH=[['prog','Barre de progression de la saison','.fibar'],['sum','La semaine en trois lignes','.fisum'],['wall','Mur des trophées','.fiwall'],['off','Bureau du président','.fioff']];
{const _r=render;render=function(){_r.apply(this,arguments);try{if(tab!=='accueil')return;DASH.forEach(([k,,sel])=>{if(lsG('pdc-dash-'+k,'1')==='0'){const e=document.querySelector('#view '+sel);const c=e&&(e.classList.contains('card')?e:e.closest('.card'));if(c)c.style.display='none'}})}catch(e){}}}
// Menu pause (touche Échap) et dernières actions
function fiPause(){const L=(S&&S.fiLog)||[];fiOverlay(`<h2 style="margin:0">Pause</h2><p class="mut">La partie est en pause. Rien n’avance tant que vous ne cliquez pas sur « Continuer ».</p><p><button class="sm" data-x="1">▶ Reprendre</button> <button class="sm" data-pz="set">⚙ Paramètres</button> <button class="sm" data-pz="save">💾 Sauvegarder</button> <button class="sm" data-pz="help">? Aide</button></p><h3>Dernières actions</h3>${L.length?L.slice(0,10).map(x=>`<div class="mut">${esc(x.d)} · ${esc(x.t)}</div>`).join(''):'<div class="mut">Aucune action enregistrée.</div>'}<h3>Accueil</h3>${DASH.map(([k,n])=>`<label class="fisw"><input type="checkbox" data-dash="${k}" ${lsG('pdc-dash-'+k,'1')==='1'?'checked':''}> <span>Afficher : ${n}</span></label>`).join('')}`)}
document.addEventListener('keydown',e=>{if(e.key!=='Escape'||!S)return;const o=document.getElementById('fiov2'),st=document.getElementById('fiset');if(o&&o.style.display!=='none'){o.style.display='none';return}if(st&&st.style.display!=='none'){st.style.display='none';return}if(document.getElementById('cinegh'))return;if(S.modal)return;fiPause()});
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-pz]');if(!t)return;e.preventDefault();e.stopPropagation();const o=document.getElementById('fiov2');if(o)o.style.display='none';const k=t.dataset.pz;if(k==='set')act('fiset');if(k==='save'){save();toast('Partie sauvegardée.')}if(k==='help')act('fihelp')},true);
document.addEventListener('change',e=>{const k=e.target.dataset&&e.target.dataset.dash;if(!k)return;lsS('pdc-dash-'+k,e.target.checked?'1':'0');render()});
{const _f=fiTools;fiTools=function(){_f.apply(this,arguments);try{const t=document.getElementById('fitools');if(t&&!t.querySelector('[data-fipz]')){t.insertAdjacentHTML('beforeend','<button class="sm" data-fipz="1" title="Pause (Échap)" aria-label="Pause">⏸</button>');t.querySelector('[data-fipz]').addEventListener('click',e=>{e.preventDefault();e.stopPropagation();fiPause()})}}catch(e){}}}
// Fond d'écran du stade (paramètre)
{const _f=fiSettings;fiSettings=function(){_f.apply(this,arguments);try{const p=document.querySelector('#fiset .fisetp');if(p&&!p.querySelector('[data-fial=bg]'))p.insertAdjacentHTML('beforeend',`<label class="fisw"><input type="checkbox" data-fial="bg" ${lsG('pdc-bg','0')==='1'?'checked':''}> <span><b>Fond d’écran du stade</b><br><span class="mut">Silhouette du stade aux couleurs du club derrière les pages.</span></span></label>`)}catch(e){}}}
document.addEventListener('change',e=>{if(e.target.dataset&&e.target.dataset.fial==='bg'){lsS('pdc-bg',e.target.checked?'1':'0');document.body.classList.toggle('fi-bg',e.target.checked)}});
document.body.classList.toggle('fi-bg',lsG('pdc-bg','0')==='1');
document.head.insertAdjacentHTML('beforeend',`<style>body.fi-bg{background-image:linear-gradient(rgba(0,0,0,.55),rgba(0,0,0,.75)),url("data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 300"><path d="M0 300V170Q400 40 800 170V300Z" fill="#334155"/><path d="M60 300V190Q400 90 740 190V300Z" fill="#1e293b"/><rect x="120" y="230" width="560" height="70" fill="#166534"/><g fill="#fde68a"><circle cx="90" cy="70" r="10"/><circle cx="710" cy="70" r="10"/></g><path d="M90 70L60 300M710 70L740 300" stroke="#475569" stroke-width="6"/></svg>')}");background-size:cover;background-attachment:fixed;background-position:center bottom}.fiheat{margin-top:10px}</style>`);
// Partage d'un résumé de la partie (paramètres)
{const _f=fiSettings;fiSettings=function(){_f.apply(this,arguments);try{const p=document.querySelector('#fiset .fisetp');if(p&&!p.querySelector('[data-fishare]')){p.insertAdjacentHTML('beforeend','<h3>Partager</h3><button class="sm" data-fishare="1">📤 Partager un résumé de ma partie</button>');p.querySelector('[data-fishare]').addEventListener('click',e=>{e.preventDefault();e.stopPropagation();const C=ME(),H=(S.honours||[]).filter(h=>h.id===S.me).length,tx=`Président de Club : je dirige ${cname(S.me)} (${CO[C.c].n}, D${C.d+1}), ${myRank()}e en ${seasonLbl()}. ${H} trophée(s), trésorerie ${eur(S.money)}. Qui fait mieux ?`;if(navigator.share)navigator.share({title:'Président de Club',text:tx}).catch(()=>{});else if(navigator.clipboard)navigator.clipboard.writeText(tx).then(()=>toast('Résumé copié.'),()=>toast(tx));else toast(tx)})}}catch(e){}}}
// ===== Lot 13 : fiche de n'importe quel club (pros, réserve, jeunes : renseignements, liste de souhaits, offres) =====
function fiClRng(seed){let a=seed>>>0;return()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296}}
function fiClHash(s){let h=7;for(const ch of String(s))h=(h*31+ch.charCodeAt(0))>>>0;return h}
const FICLK={pro:'Équipe première',res:'Réserve',jeu:'Jeunes (U19)'};
// génère une équipe (une fois par saison, les joueurs vieillissent d'une saison à l'autre)
function fiClGen(id,k){const c=S.clubs[id];S.fiCS=S.fiCS||{};const key=k==='pro'?id:k+id;const P=k==='jeu'?['G','D','D','D','D','M','M','M','M','A','A','A','A','D','M','A']:['G','G','D','D','D','D','D','D','D','M','M','M','M','M','M','M','A','A','A','A','A','A'];
  const n=k==='pro'?22:k==='res'?18:16,amin=k==='pro'?18:k==='res'?17:15,amax=k==='pro'?34:k==='res'?22:18;
  if(!S.fiCS[key]||S.fiCS[key].y!==S.year){const g=fiClRng(fiClHash(c.n+k)+S.year*97),old=S.fiCS[key]&&S.fiCS[key].p||[];
    const pl=old.map(x=>({...x,age:x.age+1,ovr:Math.round(cl(x.age<24?x.ovr+g()*(k==='jeu'?7:4):x.age>30?x.ovr-g()*3:x.ovr+g()*2-1,28,95)),kn:0})).filter(x=>x.age<=amax);
    while(pl.length<n){const pos=P[pl.length%P.length],age=Math.round(amin+g()*(amax-amin));let ovr,pot;
      if(k==='jeu'){pot=Math.round(cl(c.s-4+(g()-.5)*30,42,96));ovr=Math.round(cl(pot*(.48+g()*.16)+(age-15)*2,28,66))}
      else if(k==='res'){ovr=Math.round(cl(c.s-12+(g()-.5)*14,32,85));pot=ovr+Math.round(g()*(age<20?18:10))}
      else{ovr=Math.round(cl(c.s+(g()-.6)*16,35,95));pot=age<22?ovr+Math.round(g()*18):age<26?ovr+Math.round(g()*6):ovr}
      pl.push({n:FN[Math.floor(g()*FN.length)]+' '+LN[Math.floor(g()*LN.length)],pos,age,ovr,pot})}
    pl.forEach(x=>x.pot=Math.max(x.ovr,x.pot));S.fiCS[key]={y:S.year,p:pl}}return S.fiCS[key].p}
function fiClList(id,k){k=k||'pro';const c=S.clubs[id];if(!c)return [];const mine=new Set([...S.squad,...S.acad.y].map(p=>p.n));let L=[];
  if(k==='pro'){const r=rosterOf(c.n);if(r.length>=11)L=r.map(x=>({n:x.n,pos:x.pos,age:rpAge(x),ovr:x.ovr,pot:Math.max(x.ovr,x.pot-(S.year-2026)),real:1}))}
  if(!L.length)L=fiClGen(id,k).map(x=>({...x}));
  L=L.filter(x=>!mine.has(x.n)&&!(S.fiClGone||[]).includes(x.n));
  if(k!=='jeu'){S.market.filter(p=>p.club===id&&(p.fiK||'pro')===k).forEach(p=>{const i=L.findIndex(x=>x.n===p.n);if(i>=0)L[i].m=p;else L.push({n:p.n,pos:p.pos,age:p.age,ovr:p.ovr,pot:p.pot,m:p})})}
  const ord={G:0,D:1,M:2,A:3};return L.sort((a,b)=>ord[a.pos]-ord[b.pos]||b.ovr-a.ovr)}
// pros et réserve : le joueur passe dans la liste du mercato (suivre, observer, offre)
function fiClTake(id,n,k){k=k||'pro';const x=fiClList(id,k).find(y=>y.n===n);if(!x)return null;if(x.m)return x.m;const c=S.clubs[id];
  const p=mkP(x.pos,x.ovr,x.age,x.pot);p.n=x.n;if(x.real)p.real=1;p.club=id;p.ct=RI(1,4);p.ask=rnd(pval(p)*R(1.05,1.35)*(c.d===0?1.1:1)*(isWinter()?R(1.1,1.25):1)*(k==='res'?.85:1));p.tries=0;
  if(k==='res'){p.fiK='res';p.fiDest='res';p.src='Repéré dans la réserve de '+c.n+' (rejoindra votre réserve)'}else p.src='Repéré dans l’effectif de '+c.n;scoutEst(p);mxP(p);S.market.push(p);return p}
{const _s=signP;signP=function(p,fee){const d=p.fiDest;_s(p,fee);if(d==='res'){delete p.fiDest;if(S.res&&S.res.on){p.res=1;news(`${p.n} rejoint votre équipe réserve.`)}}}}
// jeunes : suivis dans une liste à part, recrutés directement dans votre centre de formation
const fiJeuFee=(x,c)=>Math.round(Math.max(1e4,(x.pot-50)**2*420*(c.d===0?1.3:1))/1000)*1000;
const fiJeuCh=(x,c)=>cl(.45+(ME().s-c.s)*.025+S.pop*.003+.05*ytL('int')-(x.pot>=80?.15:0),.08,.92);
function fiJeu(id,n){return fiClList(id,'jeu').find(x=>x.n===n)}
function fiJeuSign(id,n){const c=S.clubs[id],x=fiJeu(id,n);if(!x)return;if(!winOpen()){toast('Uniquement pendant le mercato.');return}if(S.acad.y.length>=24){toast('Centre de formation complet : 24 jeunes au maximum.');return}
  const fee=fiJeuFee(x,c);if(S.money<fee){toast('Trésorerie insuffisante.');return}S.fiJN=S.fiJN||{};if(S.fiJN[x.n]===S.year){toast(`${x.n} a déjà refusé cette saison.`);return}
  if(Math.random()>fiJeuCh(x,c)){S.fiJN[x.n]=S.year;news(`${x.n} préfère rester à ${c.n} : il refuse votre centre de formation.`);toast('Refus du joueur.');return}
  pay(fee,'Achats de joueurs');const p=mkP(x.pos,x.ovr,x.age,x.pot);p.n=x.n;p.youth=true;p.hg=x.age<=16?1:0;p.ay=S.year;p.from=id;S.acad.y.push(p);
  S.fiClGone=S.fiClGone||[];S.fiClGone.push(x.n);S.fiJF=(S.fiJF||[]).filter(f=>f.n!==x.n);news(`${p.n} (${p.age} ans) quitte ${c.n} et rejoint votre centre de formation (indemnité de formation ${eur(fee)}).`)}
function fiJeuFol(id,n){S.fiJF=S.fiJF||[];const i=S.fiJF.findIndex(f=>f.n===n);if(i>=0){S.fiJF.splice(i,1);toast(`${n} retiré de votre liste de souhaits.`)}else{S.fiJF.push({n,id});toast(`${n} ajouté à votre liste de souhaits.`)}}
function fiJeuObs(id,n){const x=fiJeu(id,n);if(!x||x.kn)return;if(!pay(2000,'Recrutement (scouting)'))return;const g=fiClGen(id,'jeu').find(y=>y.n===n);if(g)g.kn=1;toast(`Rapport reçu sur ${n} : potentiel ${x.pot}.`)}
function fiClNote(x){if(x.m)return `<b>${x.m.ovr}</b>`;const err=Math.max(4,Math.round((100-S.staff.scout.r)/5)),off=fiClHash(x.n)%(err+1);return `${Math.max(25,x.ovr-off)}–${x.ovr-off+err}`}
function fiClPot(x,k){if(k==='jeu'){if(x.kn)return `<b>${x.pot}</b>`;const e=12,o=fiClHash(x.n+'p')%(e+1);return `${x.pot-o}–${x.pot-o+e}`}const p=x.m;if(p&&p.lo!=null)return p.kn>=3?String(p.pot):`${p.lo}–${p.hi}`;return '?'}
function fiClOpen(id,k){if(k)S.fiClK=k;k=S.fiClK=S.fiClK||'pro';S.fiClId=id;const c=S.clubs[id];if(!c)return;const L=fiClList(id,k),wo=winOpen(),full=S.squad.length>=65,mine=id===S.me,acad=S.acad.y.length>=24,fj=new Set((S.fiJF||[]).map(f=>f.n));
  const rows=L.map(x=>{const p=x.m,v=esc(x.n).replace(/"/g,'&quot;'),kn=p?(p.kn||0):0;let bt='';
    if(!mine&&k!=='jeu')bt=`<button class="sm" data-a="ficlobs" data-v="${v}" ${(p&&(p.kn>=3||p.obs))||S.money<5000?'disabled':''} title="Le recruteur va l’observer : sa note et son potentiel deviennent plus précis">${p&&p.obs?'Renseignements en cours':p&&p.kn>=3?'Bien connu':'Renseignements · 5 k€'}</button> <button class="sm" data-a="ficlfol" data-v="${v}">${p&&p.fol?'★ Retirer':'☆ Liste de souhaits'}</button> <button class="sm pri" data-a="ficlbid" data-v="${v}" ${!wo||S.ban||full?'disabled':''} title="${wo?'Ouvrir la négociation':'Uniquement pendant le mercato'}">Faire une offre</button>`;
    if(!mine&&k==='jeu'){const fee=fiJeuFee(x,c);bt=`<button class="sm" data-a="ficljobs" data-v="${v}" ${x.kn||S.money<2000?'disabled':''}>${x.kn?'Rapport reçu':'Renseignements · 2 k€'}</button> <button class="sm" data-a="ficljfol" data-v="${v}">${fj.has(x.n)?'★ Retirer':'☆ Liste de souhaits'}</button> <button class="sm pri" data-a="ficljsign" data-v="${v}" ${!wo||acad||S.money<fee?'disabled':''} title="${wo?'Chances d’accord : '+Math.round(fiJeuCh(x,c)*100)+' %':'Uniquement pendant le mercato'}">Recruter · ${eur(fee)}</button>`}
    return `<tr><td><span class="pos ${x.pos}">${x.pos}</span></td><td>${esc(x.n)}${(p&&p.fol)||fj.has(x.n)?' <span class="tag g">★ souhaité</span>':''}${p&&p.obs?' <span class="tag">observation en cours</span>':''}${kn?` <span class="mut">rapport ${kn}/3</span>`:''}</td><td class="n">${x.age}</td><td class="n">${fiClNote(x)}</td><td class="n">${fiClPot(x,k)}</td><td class="n">${k==='jeu'?eur(fiJeuFee(x,c)):p?eur(p.ask):'≈ '+eur(rnd(pval({...x,ct:2,inj:0})*1.2*(k==='res'?.85:1)))}</td><td style="white-space:nowrap">${bt}</td></tr>`}).join('');
  const note=k==='res'?(S.res&&S.res.on?'Un joueur acheté ici rejoint directement votre équipe réserve.':'Vous n’avez pas d’équipe réserve : un joueur acheté ici rejoindra l’équipe première.'):k==='jeu'?`Un jeune recruté ici rejoint votre centre de formation (${S.acad.y.length}/24 places). Le club formateur touche une indemnité de formation, et le jeune peut refuser.`:'Les joueurs de votre liste de souhaits se retrouvent dans Mercato › Joueurs suivis et y restent d’une semaine à l’autre.';
  fiOverlay(`<h2 style="margin:0 0 4px">${crestMini(id)} ${esc(c.n)}</h2><p class="mut" style="margin:0 0 8px">${esc(lgName(c.c,c.d))} · force ${c.s}${mine?' · votre club':''}</p>
  <p style="margin:0 0 8px">${Object.keys(FICLK).map(t=>`<button class="sm ${t===k?'pri':''}" data-a="ficltab" data-v="${t}">${FICLK[t]}</button>`).join(' ')} <button class="sm" data-a="s3d" data-v="${id}" data-stad="1">🏟️ Voir le stade</button></p>
  <p style="margin:0 0 8px">${wo?'<span class="tag g">Mercato ouvert : vous pouvez faire des offres</span>':'<span class="tag">Mercato fermé : renseignez-vous et préparez votre liste</span>'}${full&&k!=='jeu'?' <span class="tag r">Effectif complet (65)</span>':''}${acad&&k==='jeu'?' <span class="tag r">Centre de formation complet (24)</span>':''} <span class="mut">${L.length} joueurs</span></p>
  <div class="scroll" style="max-height:58vh"><table><thead><tr><th>Poste</th><th>Joueur</th><th class="n">Âge</th><th class="n">Note estimée</th><th class="n">Potentiel</th><th class="n">${k==='jeu'?'Indemnité':'Prix'}</th><th></th></tr></thead><tbody>${rows}</tbody></table></div>
  <p class="mut" style="font-size:.85em">${note}</p>`);const q=document.querySelector('#fiov2 .fisetp');if(q){q.style.width='min(1150px,97vw)';q.style.maxWidth='97vw'}}
// liste de souhaits des jeunes, dans l'onglet Formation
{const _f=V.formation;V.formation=function(){const h=_f.apply(this,arguments),F=(S.fiJF||[]).filter(f=>S.clubs[f.id]&&fiJeu(f.id,f.n));if(!F.length)return h;
  return h+`<div class="card" style="margin-top:14px"><h3>Jeunes suivis dans d’autres clubs</h3>${F.map(f=>{const x=fiJeu(f.id,f.n);return `<div class="row"><span><span class="pos ${x.pos}">${x.pos}</span> ${esc(x.n)} <span class="mut">${x.age} ans · ${esc(cname(f.id))} · potentiel ${fiClPot(x,'jeu')}</span></span><button class="sm" data-a="s3d" data-v="${f.id}" data-k="jeu">Voir le club</button></div>`}).join('')}</div>`}}
{const _a=act;act=function(a,v,b){const ds=b&&b.dataset||{};
  if(a==='s3d'&&!ds.stad&&S&&S.clubs[+v]&&+v!==S.me){fiClOpen(+v,ds.k||'pro');return}
  if(a==='s3d'&&ds.stad){const o=document.getElementById('fiov2');if(o)o.style.display='none';return _a(a,v,b)}
  const id=S&&S.fiClId,k=S&&S.fiClK||'pro';
  if(a==='ficltab'){fiClOpen(id,v);return}
  if(a==='ficljobs'||a==='ficljfol'||a==='ficljsign'){({ficljobs:fiJeuObs,ficljfol:fiJeuFol,ficljsign:fiJeuSign})[a](id,v);save();render();fiClOpen(id);return}
  if(a==='ficlobs'||a==='ficlfol'||a==='ficlbid'){const p=fiClTake(id,v,k);if(!p){fiClOpen(id);return}
    if(a==='ficlobs')mxObs(p.id);
    if(a==='ficlfol'){mxFol(p.id);toast(p.fol?`${p.n} ajouté à votre liste de souhaits.`:`${p.n} retiré de votre liste de souhaits.`)}
    if(a==='ficlbid'){const o=document.getElementById('fiov2');if(o)o.style.display='none';p.fol=1;bid(p.id,p.ask);save();render();return}
    save();render();fiClOpen(id);return}
  return _a(a,v,b)}}
