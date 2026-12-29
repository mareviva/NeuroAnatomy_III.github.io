// ÁRVORE ANATÓMICA. Só arruma o que já existe: cada código é uma ficha de ENT.
// [chave, nome, conteúdo, endereço da vista]. O conteúdo é uma lista de códigos ou de ramos.
const ARVORE=[
['snc','Sistema nervoso central',[
 ['encef','Encéfalo',[
  ['telen','Telencéfalo',[
   ['lfront','Lobo frontal','gfs gfm gfiop gfitri gfiorb pre reto orb paraf','enc:lobos'],
   ['lpar','Lobo parietal','pos lps smg ang precu parap','enc:lobos'],
   ['ltemp','Lobo temporal','gts gtm gti polo fus','enc:lobos'],
   ['locc','Lobo occipital','cun ling occ','enc:lobos'],
   ['lins','Ínsula e giro subcentral','insant inspos subc','enc:lobos'],
   ['llimb','Lobo límbico','cing subcal istmo para unco','enc:medial'],
   ['sulcos','Sulcos e fissuras','sCen sLat sPre sPos sFsu sFin sIpa sTsu sTin sCin sMar sPac sSub sPoc sCal sCca sOtt sCol sHip sOlf sIns','enc:sulcos'],
   ['areas','Áreas funcionais','ba4 ba6 ba8 pfc broca ba312 ba7 ba39 ba40 ba4142 ba22 ffa ba17 ba1819','enc:func'],
   ['gbase','Núcleos da base','caudcab caudcorpo caudcauda putamen gpe gpi accumbens claustro cortest estpal ansalent fasclent fasctal talcor nigroest gpnst nstgpi','enc:base'],
   ['limb','Hipocampo, amígdala e fórnix','amigdala hipcab hipcorpo hipcauda dentgy fimbria fxpilar fxcorpo fxcoluna septo indus estterm mamtal mesolim','enc:limb'],
   ['fib','Substância branca',[
    ['fassoc','Associação','arque fls fli ffo uncin cingf fibu','fib:ass'],
    ['fcom','Comissuras','ccrostro ccjoelho cccorpo ccistmo ccesplenio fmenor fmaior comant compost comhab comhip','fib:com'],
    ['fproj','Projeção e cápsulas','coroa cibraant cijoelho cibrapos ciretro capex capextr cest cesms cesmi cnuc frontop tempop rtant rtsup radd meyer radaud','fib:proj'],
    ['fout','Outras','branca lamterm crcc','enc:sb']]]]],
  ['dien','Diencéfalo',[
   ['tal','Tálamo','nant ndm nva nvl nvpl nvpm nld npulv ncm cgl cgm adint','enc:talamo'],
   ['hipot','Hipotálamo e hipófise','hipotalamo mamilar infund adenohip neurohip','enc:talamo'],
   ['epit','Epitálamo e subtálamo','pineal habenula estmed subtal','enc:talamo']]],
  ['tronco','Tronco cerebral',[
   ['mesen','Mesencéfalo','mes crus colsup colinf rubro snc snr vta pag nIII nEW nCC nIV nVmes','tc:cor:1'],
   ['ponte','Ponte','ponte pcm npont nVsp nVm nVI nVIIm nSs nCoc nVest olsup trapez locus pprf v4chao fpt','tc:cor:3'],
   ['bulbo','Bulbo raquidiano','bulbo piram oliva tgrac tcune nSi nXII nDX nVesp nSol nAmb nXI ngrac ncune narq olcb decpir decsen','tc:cor:5'],
   ['longit','Ao longo do tronco','fr rafe flm lmed lesp llat tegc veu','enc:tri']]],
  ['cereb','Cerebelo',[
   ['cbsup','Córtex e lóbulos','vermis culmen quadr simples semisup semiinf biventre amigcb floculo nodulo','enc:cb'],
   ['cbnuc','Núcleos profundos','dentado embol globoso fastig cbranca','enc:cbn'],
   ['cbped','Pedúnculos e ligações','pcs pci dpcs cpc drt ecpost fasves','enc:cbv']]]]],
 ['medula','Medula espinhal',[
  ['medest','Medula','medula fgrac fcune canal','vias:mapa'],
  ['asc','Vias ascendentes','@a','vias:per:dcml'],
  ['desc','Vias descendentes','@d','vias:per:cel']]],
 ['lcr','Ventrículos e LCR',[
  ['ventr','Ventrículos','vlant vlcorpo vlatrio vlpost vlinf monro v3 aqued v4 luschka magendie plexo','enc:ventr'],
  ['cist','Cisternas','cisquad cissupra cisinter cisponte cismagna cisapc cisverm cisamb','enc:ventr']]],
 ['menin','Meninges','dura foice tenda','enc:men']]],
['snp','Sistema nervoso periférico',[
 ['pares','Pares cranianos','@p','pares:par:2'],
 ['ggl','Gânglios','ggcil ggpt ggsub ggot','pares:psi'],
 ['plex','Plexo cervical','plcerv supraclav transcol auricmag occmenor frenico ansacerv','dis:2']]],
['sens','Sistemas sensoriais',[
 ['votica','Via ótica','olho iris II quiasma trato cgl radd meyer ba17 reflx','otica'],
 ['globo','Olho','@o','olho'],
 ['ouvido','Ouvido','@u','ouv'],
 ['vaud','Via auditiva','VIII nCoc trapez olsup llat colinf cgm radaud','enc:aud']]],
['vasc','Vascularização',[
 ['art','Artérias do encéfalo','aci aoft acoroid aca acoa acm lentic acop acp basilar acs aica alab vert pica aespa aespp ace','enc:art'],
 ['vei','Seios e veias','sss ssi sreto torcula strans ssig scav spets speti galeno vci vbasal trolard labbe vcms socc vji','enc:vei'],
 ['hem','Hemorragias','amening hepid hsubd vponte','enc:hem']]],
['cab','Cabeça e pescoço',[
 ['mim','Músculos da mímica','frontalm aponev occipm orbolho nasalm levlab zigom orboca depang mentm bucin platism','dis:1'],
 ['mast','Mastigadores','temporalm mastig ptmed ptlat','dis:2'],
 ['pesc','Pescoço e ombro','ecm trapezio nuca infrah digast milohi omoh escal levesc esplen deltoid','dis:2'],
 ['pesm','Outros músculos do pescoço','pEsh pEst pTih pStl pLco','pes'],
 ['pest','Triângulos do pescoço','pTca pTsm pTsn pTmu pTpo','pes:t'],
 ['pesf','Fáscias e espaços do pescoço','pFsp pFme pFpr pFal pBca pEvi pEca pErf pEda pEpv pEan pEcp pEse','pes:c'],
 ['pesv','Vasos, nervos e gânglios do pescoço','pAcc pAts pFas pOcc pAup pSub pVja pPbr pSim pGjd pGjo pGsn','pes:v'],
 ['nariz','Nariz e seios perinasais','fSep fLpe fVom fAla fCsu fCme fCin fMsu fMme fMin fRec fBul fUnc fHia fNlc fSmx fSfr fSes fEan fEpo fVes fMuc fOlf fFes fInc fCoa fNea fNnp fAea fAep fAsp fApm fAls fKie','nas'],
 ['faringe','Palato e faringe','fPdu fPmo fUvu fNas fOro fLar fRos fTor fOst fPsf fAde fTtu fTpa fTli fPgl fPfa fEpi fRet fEso','nas:p'],
 ['mfar','Músculos do palato e da faringe','fKsu fKme fKin fRaf fFfb fTfa fEsf fSpf fPfm fTen fElv fHam fRpm fLsh fStl','nas:m'],
 ['boca','Língua e boca','lingua lingpost bApx bSte bCeg bPci bPfu bPfi bPfo bFre bPfb bVlp bPsl bPrs bNli bAli','boc'],
 ['mlin','Músculos da língua','bGgl bHgl bEgl bPgm bGhi bLsu bLin bTrv bVer','boc:m'],
 ['dent','Dentes e gengiva','dentes bInc bCan bPre bMol bEsm bDen bPol bCem bGen','boc:d'],
 ['laringe','Laringe e traqueia','ctiroid ccrico traqueia gAri gCor gCun gMth gLct gCon gQua gLvo gVoc gPve gVen gRim gPae gPir gNli gNle','lar'],
 ['mlar','Músculos da laringe','gCrt gCap gCal gAtr gAob gTia','lar:m'],
 ['ocul','Músculos do olho','rs ri rm rl os oi eps','dis:11'],
 ['glan','Glândulas','parotida glsub bGsl bDpa bDsm gllac pTir pPar','boc:g'],
 ['oss','Ossos','ofront opariet oocc otemp cranio omax ozig onasal oesf mandib cervic discos hioide clavic escap manub costel umero','dis:10'],
 ['fora','Forâmenes da base','fcriv fotico ffos fred foval fesp fcai fjug fhip fmag festil','enc:for'],
 ['vcab','Vasos da face','afacial atempsup vje','dis:1'],
 ['pele','Pele','pele','dis:0']]]];
// CAMADAS do atlas: [chave, nome, o que lhe pertence, o que se acrescenta quando se liga]. Cada peça fica na primeira onde couber.
const CAMADAS=[
['pele','Pele',['pele']],
['art','Artérias',['arterias','afacial','atempsup','amening']],
['vei','Veias e seios',['veias','vje']],
['ner','Nervos e gânglios',['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII','gg','plcs','plcp']],
['olho','Olho e órbita',['orbita','cabo']],
['musc','Músculos e glândulas',['mimica','mastiga','gland']],
['osso','Ossos e cartilagens',['calote','facecr','mandib','dentes','cervic','discos','larin','ombro','cranio','foram']],
['men','Meninges',['dura','foice','tenda']],
['cor','Córtex cerebral',['cortex','insula','sulcos'],['cortex','insula']],
['sb','Substância branca',['branca']],
['fib','Feixes e cápsulas',['caloso','comiss','assoc','capsula','coroa','cest','rtal','desc','somat','capext','radiacao','radaud','vestig','lamt']],
['nuc','Núcleos da base e sistema límbico',['base','claustro','limbico']],
['dien','Tálamo e hipotálamo',['talamo','hipot','epit']],
['lig','Vias dos núcleos e do cerebelo',['gbc','estr','cbv','refl']],
['lcr','Ventrículos e cisternas',['ventr','plexo','cist'],['ventr','plexo']],
['cb','Cerebelo',['cerebelo','cbranca','cbnuc','pedcb'],['cerebelo']],
['tr','Tronco e medula',['tronco','medula']],
['trn','Núcleos e feixes do tronco',['trint','nuc']],
['hem','Hemorragias',['hema']]];
