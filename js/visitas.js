// VISITAS GUIADAS: uma por aula. Um endereço (com ":" ou de um separador) muda a vista; os nomes a seguir são estruturas.
// "vias:per:dcml#1" abre no passo 2. O texto vem das fichas e dos passos da app, que já estão conferidos com as aulas.
const VISITAS={
T00:'dis:1 frontalm orbolho orboca bucin VIIr mst temporalm mastig mLtm mst:f ptlat ptmed mst:i mCor mCon mFma mst:n mNma mNtp mNbu mNat mst:a mAai mst:c mFmn mTub mDis mCsu mCin mst:o mDis img:z,14,tc img:z,14,t1 img:z,14,t2',
T01:'dis:2 ecm digast milohi pes:l pEsh omoh pes:t pTca pTsm pTsn pTpo pes:v pAcc vji pAts pGjd pes:c pFsp pFme pFpr pBca pEvi pEca pEcp pes:x pSmf pSpf pSmt pSpa pSbu pes:k pSsm pSsl pes:s pFal pErf pEda pEse ppt:p qFos qFpm qFoi qCpt qCpa ppt:n qNcp qNio ppt:a qApd dis:3 ofront opariet otemp enc:for ffos fred foval fesp fjug fmag',
T02:'enc:art aci vert acoa clin:avc:acaD clin:avc:acmD clin:avc:acpD clin:avc:corD clin:avc:picaD clin:avc:espD enc:vei sss scav',
T03:'enc:men dura foice tenda enc:hem hepid hsubd clin:lcr:0 clin:lcr:1 clin:lcr:3 clin:lcr:5 clin:lcr:6 clin:lcr:7 clin:lcr:aqu',
T04:'enc:giros pre pos gfiop gfitri smg ang gts para cun fus enc:sulcos sCen sLat sCal enc:func ba22',
T06:'enc:limb cing unco hipcab dentgy fxpilar mamilar nant amigdala septo',
T07:'enc:base caudcab putamen gpi subtal snc enc:talamo nvpl nvpm cgl cgm hipotalamo adenohip',
T08:'fib:com cccorpo comant compost fib:proj coroa fib:cap cibraant cijoelho cibrapos fib:ass arque fls uncin fibu',
T09:'enc:cb vermis floculo amigcb enc:cbn dentado fastig enc:cbv pci pcm pcs drt cpc',
T10:'tc:cor:0 tc:cor:1 tc:cor:2 tc:cor:3 tc:cor:4 tc:cor:5 tc:cor:6 tc:cor:7 tc:les:wall',
T11:'vias:per:dcml#0 vias:per:dcml#1 vias:per:dcml#2 vias:per:sttl#0 vias:per:sttl#1 vias:per:scp#0 vias:per:cel#0 vias:per:cel#1 vias:per:cel#2 vias:per:cel#3 vias:les:hemi',
T12:'pares:par:0 I pares:par:1 II pares:par:2 III pares:par:3 IV pares:par:4 Vg pares:par:5 VI pares:par:6 VII pares:par:7 VIII pares:par:8 IX pares:par:9 X pares:par:10 XI pares:par:11 XII',
T14:'olho oCorn oIris oCili oLent oReti oFove oDisc otica:0 otica:1 otica:2 otica:3 otica:4 otica:5',
T15:'ouv aMemb aMart aBigo aEstr aCocl aNcoc aUtri aAci enc:aud colinf cgm ba4142',
T16:'enc:olf I subcal unco enc:for fcriv nas:l fCin fCme fCsu nas:d fHia fRec nas:s fSep fVom fKie nas:x fSmx fSfr fSes',
T17:'dis:10 dentes hioide ctiroid ccrico dis:11 lingua lingpost XII IX X boc:l bSte bPci boc:b bFre bPsl boc:m bGgl bHgl bPgm boc:g glsub bDsm bDpa boc:d bMol nas:p fNas fAde fTor fTpa fLar nas:m fKsu fKme fKin fEsf fTen lar:f gMth gLct lar:t gAri gCap lar:c gPve gVen gVoc lar:a gRim lar:h gVoc'};
// textos das paragens que não têm ficha própria
const VTXT={'img:z,14,tc':['TC','A TC mede a densidade. O **osso é branco**, o LCR é escuro. É rápida e mostra bem o sangue recente, que aparece branco.'],'img:z,14,t1':['RM em T1','Na T1 o **LCR é escuro** e a substância branca é mais clara do que a cinzenta. É a melhor para ver a anatomia.'],'img:z,14,t2':['RM em T2','Na T2 o **LCR é branco** e a substância branca fica mais escura do que a cinzenta. Mostra bem o edema.']};
