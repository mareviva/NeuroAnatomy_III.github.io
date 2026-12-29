// CURRÍCULO: que cadeira, de que ano, usa que páginas e que estruturas. A anatomia (dados*.js, paginas.json) não sabe nada disto.
// Para juntar uma cadeira: acrescenta um bloco a CADEIRAS. Pode usar estruturas e páginas que já existem, só pelo código, sem as copiar.
// O código da aula é permanente e não se repete entre cadeiras (na segunda cadeira usa um prefixo, por exemplo 'FIS-T01').
// estruturas = as que são dadas aqui · tambem = as que voltam a aparecer · modelo e perguntas = temas do treino
const CADEIRAS=[
{id:'anat3',n:'Anatomia III',ano:2,semestre:1,aulas:[
 {id:'T00',n:'Mímica, mastigadores e ATM',
  nota:'O 3D tem os músculos da mímica, os mastigadores e a ATM, com a boca fechada e aberta.',
  modelo:'dis mst',
  paginas:'musculos-mastigadores-todos-pelo articulacao-temporomandibular musculos-mimica-nao-vai conceitos-gerais-imagem-tc',
  estruturas:'mastig frontalm aponev occipm orbolho nasalm levlab zigom orboca depang mentm bucin temporalm ptmed ptlat occmenor auricmag mAtm mDis mCsu mCin mZbi mCap mFmn mTub mLtm mLem mLst mCon mCor mFma mFme mNma mNtp mNbu mNat mAai mAma mAtp mAbu mAup',
  tambem:'VIIr mandib'},
 {id:'T01',n:'Osteologia, espaços e fáscias',
  nota:'O 3D tem o crânio, a mandíbula, os forâmenes e o pescoço, com as fáscias e os espaços, e a fossa pterigopalatina.',
  modelo:'dis for pes ppt',
  paginas:'pescoco-triangulos-limites-fascia espacos-pescoco-supra-hioideu espacos-infra-hioideus-retrofaringeo arteria-carotida-externa-ramos ossos-cranio-organizacao-suturas temporal-esfenoide-etmoide maxila-mandibula-restantes-ossos base-cranio-fossas-foramenes',
  estruturas:'cranio fcriv fotico ffos fred foval fesp fcai fjug fhip fmag festil platism nuca infrah digast vje ofront opariet oocc otemp omax ozig onasal oesf mandib discos transcol supraclav plcerv frenico ansacerv escal levesc esplen deltoid omoh clavic escap manub costel umero pEsh pEst pTih pStl pLco pTca pTsm pTsn pTmu pTpo pFsp pFme pFpr pFal pBca pEvi pEca pErf pEda pEpv pEan pEcp pEse pAcc pAts pFas pOcc pAup pSub pVja pTir pPar pPbr pSim pGjd pGjo pGsn pSmf pSpf pSmt pSpa pSbu pSsm pSsl pVrm pPlp pAmx pNai qFos qFpm qFoi qCpt qCpv qCpa qPal qNio qNzi qNas qNcp qNpp qNpa qNpm qAio qAas qApd qAcp',
  tambem:'ace pele milohi cervic hioide'},
 {id:'T02',n:'Vascularização',
  modelo:'art vei',
  paginas:'aorta-cerebro-carotidas-vertebrais oftalmica-coroideia-anterior-aca sistema-vertebrobasilar-acp poligono-willis-composicao-aneurismas territorios-arteriais-zonas-fronteira carotida-externa-vascularizacao-medula drenagem-venosa-veias-superficiais',
  estruturas:'aci aoft acoroid aca acoa acm lentic acop acp basilar acs aica alab vert pica aespa aespp ace amening sss ssi sreto torcula strans ssig vji scav spets speti galeno vci vbasal trolard labbe vcms afacial atempsup cervic',
  tambem:'oArte socc'},
 {id:'T03',n:'Meninges e sistema ventricular',
  modelo:'ventr',
  paginas:'meninges-dura-mater reflexoes-dura-inervacao-vascularizacao espaco-subaracnoideu-cisternas hematomas-herniacoes ventriculos-laterais-ventriculo plexos-coroideus-lcr-barreiras',
  estruturas:'vlant vlcorpo vlatrio vlpost vlinf v3 monro aqued v4 luschka magendie plexo foice tenda cisquad cissupra cisinter cisponte cismagna cisapc cisamb cisverm hepid hsubd vponte socc dura',
  tambem:'amigcb amening sss fesp lamterm'},
 {id:'T04',n:'Cérebro: configuração externa e áreas',
  modelo:'giros func sulcos',
  paginas:'cerebro-desenvolvimento-lobos-classificacoes face-supero-lateral-sulcos lobos-temporal-parietal-insula face-medial-cingulo-lobulo face-inferior-basal-orbitaria reconhecer-giros-sulcos-rm cortex-motor-somatossensitivo linguagem-audicao-visao funcoes-superiores-quadro-resumo',
  estruturas:'gfs gfm gfiop gfitri gfiorb reto orb pre pos subc paraf parap lps smg ang precu gts gtm gti polo fus para unco ling cun occ cing istmo hilo insant inspos ba4 ba312 ba6 ba8 pfc broca ba22 ba4142 ba17 ba1819 ba39 ba40 ba7 ffa assoc sCen sLat sPre sPos sFsu sFin sIpa sTsu sTin sCin sMar sPac sSub sPoc sCal sCca sOtt sCol sHip sOlf sIns',
  tambem:'arque'},
 {id:'T06',n:'Sistema límbico',
  modelo:'limb',
  paginas:'sistema-limbico-compoe circuito-papez-funcoes-sistema formacao-hipocampica-hipocampo-giro fornix-corpos-mamilares-conexoes amigdala-complexo-amigdaloide cortex-limbico-prosencefalo-basal',
  estruturas:'subcal hipcab hipcorpo hipcauda dentgy amigdala fimbria fxpilar fxcorpo fxcoluna mamtal',
  tambem:'para unco cing insant accumbens nant ndm mamilar habenula uncin cingf comhip indus mesolim estterm'},
 {id:'T07',n:'Gânglios da base e diencéfalo',
  modelo:'base talamo',
  paginas:'ganglios-base-componentes-relacoes vias-ganglios-base-direta diencefalo-talamo-partes-posicao nucleos-talamo-entra-vai subtalamo-hipotalamo hipofise-eixo-hipotalamo-hipofise epitalamo-quadro-resumo',
  estruturas:'caudcab caudcorpo caudcauda putamen gpe gpi accumbens claustro subtal nant ndm nva nvl nvpl nvpm nld npulv ncm cgl cgm adint hipotalamo mamilar adenohip neurohip infund pineal habenula cortest estpal gpnst nstgpi ansalent fasclent fasctal talcor nigroest mesolim estterm estmed',
  tambem:'rubro snc snr mamtal quiasma capex'},
 {id:'T08',n:'Substância branca',
  modelo:'sb',
  perguntas:'fibt',
  paginas:'substancia-branca-tipos-fibras comissuras-anterior-posterior-habenular fibras-projecao-coroa-radiada fibras-associacao-curtas-u',
  estruturas:'septo ccrostro ccjoelho cccorpo ccistmo ccesplenio comant compost comhab cibraant cijoelho cibrapos ciretro coroa arque fls fli ffo uncin cingf fibu fmenor fmaior branca crcc comhip indus lamterm rtant rtsup frontop cnuc cesms cesmi capex capextr',
  tambem:'claustro fxpilar fxcorpo radd meyer radaud'},
 {id:'T09',n:'Cerebelo',
  modelo:'cb',
  paginas:'cerebelo-posicao-lobos-fissuras faces-cerebelo-amigdalas-angulo pedunculos-nucleos-profundos-cortex arqui-paleo-neocerebelo-entradas vias-aferentes-regra-ipsilateralidade lesoes-cerebelo-esta-lesao',
  estruturas:'vermis culmen quadr simples semisup semiinf biventre amigcb floculo nodulo dentado embol globoso fastig pcs pci cbranca cpc drt olcb ecpost fasves',
  tambem:'pcm oliva dpcs nvl cisapc'},
 {id:'T10',n:'Tronco cerebral',
  modelo:'tr nuc',
  perguntas:'tct',
  paginas:'tronco-cerebral-organizacao-mapa face-anterior-ventral-saem faces-posterior-lateral-fossa mesencefalo-nivel-coliculos-superiores nucleo-rubro-substancia-negra mesencefalo-nivel-coliculos-inferiores ponte-rostral-nivel-emergencia ponte-caudal-coliculo-facial medula-oblonga-nivel-nucleo duas-grandes-decussacoes-medula sindrome-medular-lateral-wallenberg formacao-reticular quadro-resumo-corte',
  estruturas:'mes colsup colinf crus ponte pcm bulbo oliva piram tgrac tcune rubro snc snr pag vta locus fr rafe flm lmed lesp llat trapez olsup cest dpcs v4chao tempop tegc fpt decpir decsen npont veu canal ngrac ncune narq fgrac fcune Vn',
  tambem:'pcs pci aqued v4 pica nVesp frontop cnuc nigroest olcb reflx'},
 {id:'T11',n:'Medula espinhal e vias',
  perguntas:'vias les',
  paginas:'vias-ascendentes-descendentes-organizacao passa-trato-medula cordoes-posteriores-lemnisco-medial sistema-anterolateral-tratos-espinho tratos-espinho-cerebelosos outras-vias-ascendentes vias-descendentes-piramidais-vs via-piramidal-tratos-cortico tratos-reticulo-espinhal-tecto tratos-rubro-espinhal-vestibulo quadro-resumo-cruza-passa lesoes-medulares-juntar',
  estruturas:'medula',
  tambem:'piram tgrac tcune lmed lesp cest nvpl cibrapos aespa aespp cesms cesmi ecpost decpir decsen ngrac ncune fgrac fcune'},
 {id:'T12',n:'Pares cranianos (T12 e T13)',
  modelo:'nuc for',
  perguntas:'ptxt',
  paginas:'pares-cranianos movimentos-oculares-musculos-anel iii-nervo-oculomotor iv-troclear-vi-abducente olhar-conjugado-flm-pprf viii-nervo-vestibulo-coclear v-nervo-trigemeo-nucleos v-nervo-trigemeo-trajeto vii-nervo-facial-componentes vii-nervo-facial-trajeto ganglios-parassimpaticos-cabeca ix-nervo-glossofaringeo x-nervo-vago xi-acessorio-xii-hipoglosso quadro-resumo-nucleo-saida',
  estruturas:'pprf nIII nEW nCC nIV nVmes nVsp nVm nVesp nVI nVIIm nSs nSi nVest nCoc nXII nDX nSol nAmb nXI I II III IV Vg V1 V2 V3 VI VII gpet corda VIII IX petm X recor XI XII ggcil ggpt ggsub ggot gggen rs ri rm rl os oi eps parotida glsub lingua lingpost ecm trapezio VIIr pele',
  tambem:'flm olsup v4chao nvpm scav gllac cranio ffos fred foval fcai fjug fhip fmag festil mastig aNfac Vn'},
 {id:'T14',n:'Sistema visual',
  modelo:'olho',
  paginas:'globo-ocular-compartimentos-humor tunica-fibrosa-uvea-musculos retina-vascularizacao-globo-ocular nervo-otico-quiasma-trato radiacao-otica-cortex-visual defeitos-campo-visual-esta orbita-paredes-fissuras-aparelho',
  estruturas:'quiasma trato radd meyer olho gllac oEscl oCorn oLimb oCoro oCili oIris oLent oZonu oCant oVitr oReti oFove oDisc oNerv oArte oVort reflx iris',
  tambem:'ba17 cgl aoft II fotico omax ozig'},
 {id:'T15',n:'Auditivo e vestibular',
  modelo:'ouv',
  paginas:'osso-temporal-ouvido-externo membrana-timpanica-cavidade-timpanica paredes-cavidade-timpanica ossiculos-vascularizacao-inervacao-ouvido labirintos-coclea-orgao-corti via-auditiva-cortex-reflexo aparelho-vestibular-vias-vestibulares',
  estruturas:'radaud aAuri aMeat aMemb aFlac aMart aBigo aEstr aCavi aTuba aOval aRedo aVest aUtri aSacu aCsa aCsp aCsl aCocl aNcoc aNves aNfac aCord aTens aEsta aAci aMast aRoch aCone aLige aProm aNtim aMacu aCris aDcoc aGves aCai aLaby aCapo aLami aLimb aRves aRtim aReis aBasi aTect aCint aCext aCorti aEstv aLigs aGesp aDend aVji',
  tambem:'ba4142 colinf llat trapez olsup cgm alab nVest nCoc VII corda VIII'},
 {id:'T16',n:'Olfativo e cavidades nasais',
  modelo:'nas',
  paginas:'via-olfativa-mucosa-cortex cavidades-nasais-organizacao-ossos paredes-vascularizacao-inervacao nariz-externo-seios-perinasais',
  estruturas:'fSep fLpe fVom fAla fCsu fCme fCin fMsu fMme fMin fRec fBul fUnc fHia fNlc fSmx fSfr fSes fEan fEpo fVes fMuc fOlf fFes fInc fCoa fNea fNnp fAea fAep fAsp fApm fAls fKie',
  tambem:'subcal I fcriv onasal fPdu'},
 {id:'T17',n:'Cavidade oral e faringe',
  modelo:'nas lar boc',
  paginas:'cavidade-oral-organizacao-esqueleto dentes-bochechas-vestibulo lingua-configuracao-musculos-inervacao palato-glandulas-salivares faringe-divisoes-anel-waldeyer laringe-posicao-cartilagens',
  estruturas:'milohi dentes hioide ctiroid ccrico traqueia fPdu fPmo fUvu fNas fOro fLar fRos fTor fOst fPsf fAde fTtu fTpa fTli fPgl fPfa fEpi fRet fEso fKsu fKme fKin fRaf fFfb fTfa fEsf fSpf fPfm fTen fElv fHam fRpm fLsh fStl gAri gCor gCun gMth gLct gCon gQua gLvo gVoc gPve gVen gRim gPae gPir gNli gNle gCrt gCap gCal gAtr gAob gTia bApx bSte bCeg bPci bPfu bPfi bPfo bFre bPfb bVlp bPsl bPrs bGgl bHgl bEgl bPgm bGhi bLsu bLin bTrv bVer bNli bAli bInc bCan bPre bMol bEsm bDen bPol bCem bGen bGsl bDpa bDsm',
  tambem:'lingua lingpost bucin aTuba fCoa'}
]}];
const CUR=(()=>{const L=s=>s?s.split(' '):[],CHC='na3.cadeira',T=window.MEMT||window.localStorage;let at=null;
const cad=()=>CADEIRAS.find(c=>c.id==at)||CADEIRAS[0],aula=a=>{for(const c of CADEIRAS)for(const x of c.aulas)if(x.id==a)return {...x,cadeira:c}},aulas=()=>cad().aulas;
// 'a' em cada ficha é calculado aqui: primeiro a aula principal, depois as outras, de todas as cadeiras
function liga(){const P={},O={};for(const c of [cad(),...CADEIRAS.filter(c=>c!=cad())])for(const x of c.aulas){for(const i of L(x.estruturas))(P[i]=P[i]||[]).push(x.id);for(const i of L(x.tambem))(O[i]=O[i]||[]).push(x.id)}for(const i in ENT)ENT[i].a=[...new Set([...(P[i]||[]),...(O[i]||[])])].join(' ')}
function poe(id){if(!CADEIRAS.some(c=>c.id==id))return false;at=id;try{T.setItem(CHC,id)}catch(e){}liga();return true}
// junta as páginas às aulas da cadeira escolhida
const monta=pag=>aulas().map(x=>({a:x.id,n:x.n,p:L(x.paginas).filter(i=>pag[i]).map(i=>({...pag[i],id:i}))}));
// erros de quem edita: códigos repetidos ou que não existem
function erros(pag){const E=[],cs=new Set(),as=new Set();for(const c of CADEIRAS){if(cs.has(c.id))E.push('cadeira repetida: '+c.id);cs.add(c.id);for(const x of c.aulas){if(as.has(x.id))E.push('aula repetida: '+x.id);as.add(x.id);if(!/^[\w-]+$/.test(x.id))E.push('código de aula inválido: '+x.id);for(const i of [...L(x.estruturas),...L(x.tambem)])if(!ENT[i])E.push(x.id+': não existe a estrutura '+i);if(pag)for(const i of L(x.paginas))if(!pag[i])E.push(x.id+': não existe a página '+i)}}return E}
const nomes=()=>{const o={};for(const x of aulas())o[x.id]=x.n;return o};
try{at=T.getItem(CHC)}catch(e){}liga();
return {cad,aula,aulas,nomes,poe,liga,monta,erros,L}})();
