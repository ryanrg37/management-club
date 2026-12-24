// Équilibre économique : réglages issus de simulations de 20 saisons sur 12 parties.
// 1. Les petits clubs ont des charges fixes proches de celles des grands : la ville et la ligue en couvrent une partie.
const EQ_D=[1,.6,.4]; // part des charges fixes que le club paie seul, par division
const eqPart=()=>{const C=ME();return cl((EQ_D[C.d]||.4)*(.6+.5*cstr(C.c)),.25,1)};
const EQ_RICHE=[12e6,7e6,3e6]; // au-delà de cette trésorerie, plus d'aide
function eqAide(){const C=ME(),fix=Object.values(S.staff).reduce((a,s)=>a+(s&&s.sal||0),0)*1.25+upkeep()+tcUpkeep()+(ACOST[S.acad.lv]||0)+(S.ven.own==='muni'?totCap()*.9:0);
  return Math.round(fix*(1-eqPart())*cl(1.5-S.money/(EQ_RICHE[C.d]||3e6),0,1))}
{const _w=weekClose;weekClose=function(){const v=eqAide();if(v>0)addW('rec','Subventions (ville et ligue)',v);return _w.apply(this,arguments)}}
// 2. Un club ne peut plus s'enfoncer sans fin dans la dette : au-delà d'un an de recettes environ, il est repris.
let eqRev=0;
{const _e=endSeason;endSeason=function(){eqRev=Object.entries(S.fy.rev||{}).filter(([k])=>!NOTREV.includes(k)&&k!=='Plan de continuation').reduce((a,[,v])=>a+v,0);return _e.apply(this,arguments)}}
function eqDette(){return Math.max(0,-S.money)+(S.ven.loans||[]).filter(L=>L.pass).reduce((a,L)=>a+L.bal,0)}
{const _n=newSeason;newSeason=function(){const r=_n.apply(this,arguments);if(!S||S.over||(S.modal&&S.modal.type==='fired'))return r;
  const D=eqDette();if(S.money<0&&D>Math.max(3e6,eqRev*.8))eqReprise(D);return r}}
function eqReprise(D){const B=BRD(),F=F6(),cash=Math.round(Math.max(5e5,eqRev*.12)/1e4)*1e4,cut=S.squad.filter(p=>!p.loan&&p.w>wageFor(p)*.85);
  S.ven.loans=(S.ven.loans||[]).filter(L=>!L.pass);cashIn('Reprise du club',cash-S.money);cut.forEach(p=>{p.w=Math.round(wageFor(p)*.85/50)*50});
  F.adm=null;F.neg=0;S.ban=false;if(S.dncg)S.dncg.neg=0;const half=Math.round(B.sh.me*5)/10;B.sh.me=Math.round((B.sh.me-half)*10)/10;B.sh.pet=Math.round((B.sh.pet+half)*10)/10;B.conf=Math.max(B.conf,45);S.pop=cl(S.pop-8,5,100);
  news(`Reprise du club : des investisseurs locaux effacent ${eur(D)} de dettes. Votre part du capital passe à ${B.sh.me} %.`);
  S.modal={type:'evt',t:'Le club est repris',txt:`Avec ${eur(D)} de dettes, le club ne pouvait plus payer. Des investisseurs locaux effacent le passif et remettent ${eur(cash)} en caisse. En échange, vous perdez la moitié de vos parts${cut.length?`, ${cut.length} joueur${cut.length>1?'s acceptent':' accepte'} une baisse de salaire`:''} et les supporters sont inquiets. Le conseil vous laisse une nouvelle chance.`,o:[['Repartir sur des bases saines',{}]]}}
// 3. Un champion qui enchaîne les titres pousse ses rivaux à investir : le championnat reste disputé.
{const _n=newSeason;newSeason=function(){const won=S.sum&&S.sum.pos===1&&S.sum.move==null;const r=_n.apply(this,arguments);if(!S||S.over)return r;
  S.eqT=won?(S.eqT||0)+1:0;
  if(S.eqT>=2&&setup.fiDiff!=='facile'){const C=ME(),L=S.lg[lk(C.c,C.d)].filter(i=>i!==S.me).sort((a,b)=>S.clubs[b].s-S.clubs[a].s).slice(0,4),up=Math.min(2.5,.8*(S.eqT-1));
    L.forEach(i=>{const b=S.clubs[i];b.s0=Math.min(91,Math.max(b.s0||b.s,b.s)+up);b.s=Math.min(91,Math.round(b.s+up))});
    news(`${S.eqT} titres de suite : ${L.slice(0,3).map(cname).join(', ')} ont investi cet été pour vous détrôner.`)}
  return r}}
// 4. L'argent ne s'entasse plus sans limite : les actionnaires récupèrent une partie de l'excédent, et le marché fait payer les clubs riches plus cher.
const EQ_RES=[25e6,8e6,3e6];
const eqReserve=rev=>Math.max(EQ_RES[ME().d]||3e6,(rev||0)*.6); // trésorerie que le conseil laisse au club
const eqTaux=()=>setup.fiDiff==='facile'?.25:.5;
function eqDivid(){const F=F6(),B=BRD(),ex=S.money-eqReserve(eqRev);if(ex<1e6||F.adm)return;
  const tot=Math.round(ex*eqTaux()/1e4)*1e4,mine=Math.round(tot*B.sh.me/100);cashOut('Dividende exceptionnel',tot);F.perso+=mine;if(F.last)F.last.dep['Dividende exceptionnel']=tot;
  news(`Trésorerie excédentaire : l’assemblée des actionnaires vote un dividende exceptionnel de ${eur(tot)}, dont ${eur(mine)} pour vous. Pour garder cet argent au club, investissez-le avant la fin de la saison.`)}
{const _e=endSeason;endSeason=function(){const r=_e.apply(this,arguments);S.eqR=Math.round(eqRev);eqDivid();return r}}
const eqRiche=()=>S.eqR?cl((S.money/S.eqR-.5)/1.5,0,1):0; // 0 : trésorerie normale, 1 : deux ans de recettes d'avance
{const _m=mkMarket;mkMarket=function(){const k=new Set(S.market.map(p=>p.id)),r=_m.apply(this,arguments),f=1+.25*eqRiche();if(f>1.01)S.market.forEach(p=>{if(p.ask>0&&!k.has(p.id))p.ask=rnd(p.ask*f)});return r}}
{const _d=ctDemand;ctDemand=function(){const d=_d.apply(this,arguments),f=1+.2*eqRiche();if(f>1.01&&d&&d.w)d.w=Math.round(d.w*f/50)*50;return d}}
