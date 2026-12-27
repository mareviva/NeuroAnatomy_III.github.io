// Geometria desenhada na página (mm, x = lateral, y = anterior, z = cima). Cada peça é espelhada, exceto com m:0.
// 'S y,z' = ponto sobre a face lateral do córtex
const TUBOS=[],BOLAS=[],MALHAS=[];let GR='';
const pt=s=>s.trim().split(/\s+/).map(q=>q[0]=='S'?q.slice(1).split(',').map(Number):q.split(',').map(Number));
const t=(id,r,s,o={})=>TUBOS.push({id,r,p:pt(s),g:GR,...o});
const bo=(id,c,r,o={})=>BOLAS.push({id,c,r:typeof r=='number'?[r,r,r]:r,g:GR,...o});
const ma=(n,o={})=>MALHAS.push({n,g:GR,...o});

GR='cortex';ma('cortex');GR='insula';ma('insula');GR='branca';ma('branca');
GR='tronco';ma('tronco');GR='medula';ma('medula');
GR='cerebelo';ma('cerebelo');GR='cbranca';ma('cbranca');
GR='cbnuc';ma('dentado');bo('embol',[10.5,-55,-33],[1.8,4,2]);bo('globoso',[7.2,-57,-33.5],[1.5,2.2,1.6]);bo('fastig',[3.4,-55,-31],[2,2.5,1.8]);
GR='pedcb';t('pcs',2.2,'15,-54,-34 10,-50,-29 7,-42,-21 4.5,-34,-14');t('pci',2.4,'7.5,-47,-61 9,-45,-51 12,-46,-42 16,-54,-37');
GR='talamo';ma('talamo');ma('cgl');ma('cgm');bo('adint',[0,-13,6],[3,3,2.6],{m:0});
GR='hipot';ma('hipotalamo');ma('mamilar');ma('hipofise');GR='epit';ma('pineal');ma('habenula');
GR='base';ma('caudado');ma('putamen');ma('gpe');ma('gpi');ma('accumbens');ma('subtal');ma('negra');ma('rubro');GR='claustro';ma('claustro');
GR='limbico';ma('amigdala');ma('hipocampo');ma('dentgy');ma('fornix');t('mamtal',.8,'3,-10,-14 5,-9,-4 7,-6,8');ma('septo');
GR='caloso';ma('caloso');
GR='capsula';ma('capsula');
GR='ventr';ma('vlat');ma('v3');ma('aqued');ma('v4');
GR='plexo';t('plexo',1.2,'9,-4,16 13,-22,19 22,-38,14 30,-34,-2 32,-22,-12');t('plexo',.9,'1,0,10 1,-20,11');t('plexo',.9,'3,-49.5,-44 9,-45,-45 15,-41,-46');
GR='cist';bo('cisquad',[0,-45,-8],[8,4,6],{m:0});bo('cissupra',[0,4,-20],[12,7,4],{m:0});bo('cisinter',[0,-15,-18],[5,4,4],{m:0});bo('cisponte',[0,-9,-32],[10,3,11],{m:0});bo('cismagna',[0,-60,-69],[12,9,6],{m:0});bo('cisapc',[23,-31,-42],[7,5,6]);t('cisamb',2.5,'13,-20,-13 17,-30,-10 11,-42,-7');bo('cisverm',[0,-60,-8],[6,11,3],{m:0});
GR='foice';ma('foice');GR='tenda';ma('tenda');GR='cranio';ma('cranio');
// ---- núcleos e tratos dentro do tronco
GR='trint';t('pag',3,'0,-32,-4 0,-36,-17',{m:0,op:.35});bo('vta',[2.6,-18.5,-15],[2,2,3]);bo('locus',[4,-38.3,-25],[1,1,3]);t('fr',2.4,'5,-30,-9 5.5,-34,-30 5,-40,-54',{op:.3});t('rafe',1,'0,-28,-15 0,-35,-34 0,-40,-56',{m:0});
t('flm',.6,'1.2,-31,-8 1.2,-37.5,-22 1.3,-40.2,-38 1.2,-43,-52 1.2,-42.5,-66');bo('pprf',[4.2,-36.3,-37],[1.8,1.5,2.8]);t('lmed',1,'2,-43,-61 1.8,-38,-52 4,-31.5,-40 7,-31,-30 10,-26,-12 17,-20,2');t('lesp',.9,'7,-41,-67 8,-38,-52 10.5,-33,-36 12.5,-29,-14 19,-21,2');t('llat',.8,'9,-33,-37 11,-35,-24 6.5,-37.5,-13');t('trapez',.8,'-9,-32,-38 0,-31,-38.5 9,-32,-38',{m:0});bo('olsup',[8.6,-32.5,-38.5],[1.4,1.4,2.4]);bo('dpcs',[0,-27.5,-13],[4,2.3,2.3],{m:0});bo('v4chao',[2.6,-42.3,-38],[1.9,1.1,2.6]);
GR='cest';t('cest',1.1,'36,-13,58 27,-11,34 22,-12,12 17,-13,-2 12,-15,-9 8.5,-20,-20 7,-19,-32 4.5,-26,-44 3.6,-31,-52 2.2,-37,-64 -.6,-41,-70 -4.5,-46,-78 -4.6,-52,-110 -4.2,-48,-145');
GR='nuc';bo('nIII',[1.5,-29.5,-8],[1.2,1.2,3.5]);bo('nEW',[1,-31.6,-6.5],[.7,.9,2]);bo('nCC',[0,-31,-12],[1,1,1.2],{m:0});bo('nIV',[1.5,-32.8,-14.8],[1.1,1.1,1.4]);t('nVmes',.7,'4.5,-34,-6 6.5,-38.5,-28');bo('nVsp',[9.8,-35,-31],[1.6,1.6,3]);bo('nVm',[7,-34.5,-31],[1.5,1.5,2.6]);t('nVesp',1.1,'9.8,-36,-35 7.8,-41,-50 5.5,-46,-64 4.3,-51.5,-90');bo('nVI',[2.6,-39.4,-38],[1.3,1.2,2]);bo('nVIIm',[6,-35,-40.5],[1.4,1.4,2.6]);bo('nSs',[4.6,-38,-42],[.9,.9,1.6]);bo('nSi',[4.6,-40,-47],[.9,.9,1.3]);bo('nVest',[7.6,-41,-43],[2,1.2,5.5]);bo('nCoc',[11.5,-42,-46],[1.6,1.4,2]);bo('nXII',[1.6,-43,-53],[1,1,4.5]);bo('nDX',[3.6,-43.5,-52.5],[1,1,4.3]);t('nSol',.8,'5.4,-41.5,-45 5,-43.5,-58');t('nAmb',.8,'6.2,-37.5,-46 5.5,-40.5,-60');t('nXI',.8,'3,-41.5,-70 3.2,-47,-104');
// ---- nervos
GR='I';bo('I',[5.5,42,-23.5],[2.4,7,1.8]);t('I',1,'6,36,-23 9,17,-18 12,8,-14 20,3,-18');t('I',.8,'12,8,-14 5,11,-12');for(const k of [36,39,42,45,48])t('I',.4,`5.5,${k},-24 ${4+(k%2)*2},${k},-33`);
GR='II';t('II',1.8,'29,41,-30 20,29,-27 13,20,-24 6,8,-17 0,4.5,-16');bo('quiasma',[0,5,-16],[6,3.6,1.7],{m:0});t('trato',1.6,'4,3.5,-15.5 11,-8,-13 17,-18,-10 22,-24,-6');
GR='radiacao';for(const k of [-2,0,2]){t('radd',.8,`24,-26,-4 30,${-34+k},${5+k} 30,-54,${14+k} 20,-76,${14+k} 8,-88,${9+k}`);t('meyer',.8,`24,-25,-5 32,${-14+k},-10 ${39+k/2},${-18+k},-12 40,-36,${-9+k} 30,-60,${-5+k} 11,-84,${-3+k}`)}
GR='III';t('III',1.1,'1.6,-29,-9 2.6,-22,-12 3,-17,-14 6,-10,-20 11,0,-26 14.5,12,-26.5 18,20,-26.5');t('III',.8,'18,20,-26.5 24,32,-21 31,44,-18');t('III',.8,'18,20,-26.5 23,30,-33 27,38,-39 31,46,-41');
GR='IV';t('IV',.8,'1.5,-33,-15 1.8,-38,-15.5 -2,-42.4,-16.5 -9,-39,-18 -15,-29,-20 -17,-18,-23 -16.5,-2,-27 -18,20,-25 -24,34,-16 -27,46,-17.5');
GR='V';t('Vg',2,'10,-33,-31 15,-25,-32 19,-14,-30.5');bo('Vg',[22,-8,-30],[3.5,4.2,2.6]);t('V1',1.1,'21,-5,-29 17,8,-28 18.5,20,-26 26,36,-14.5 30,57,-13 29,66,-2');t('V1',.6,'18.5,20,-28 20,34,-23 16,52,-24 14,62,-32');t('V2',1.3,'23,-4,-32 20.5,10,-34 20,20,-40 28,36,-44 32,60,-45 28,66,-54');t('V3',1.5,'24,-7,-33 26,-6,-42 28,-4,-54 36,8,-76 30,34,-92 18,50,-96');t('V3',.9,'28,-4,-52 26,10,-78 14,24,-84');t('V3',.8,'29,-6,-50 40,-18,-54 56,-16,-46 62,-14,-26');t('V3',.8,'28,-4,-50 42,6,-56 50,8,-62');
GR='VI';t('VI',.9,'2.6,-39,-38 3.5,-32,-42 4,-27,-46 6,-14,-42 9,-9,-34 12,4,-29 18,20,-29 30,32,-30 42,44,-30');
GR='VII';t('VII',1.1,'6,-35,-40 3.4,-39,-41 2.3,-41.6,-38.5 5,-39.8,-36 9,-34,-41 12,-31,-45 22,-30,-41.5 31,-26,-40 36,-22,-40 40,-29,-42 43,-34,-48 42,-34,-66 50,-24,-71');for(const q of ['58,-6,-46 56,30,-8','56,4,-54 48,48,-24','54,10,-62 36,54,-60','50,8,-82 30,48,-90','44,-10,-92 36,6,-112'])t('VII',.7,'50,-24,-71 '+q);bo('gggen',[36,-22,-40],1.8);t('gpet',.7,'36,-22,-40 28,-12,-40.5 18,-2,-43 18,14,-43 20,22,-42');t('corda',.7,'43,-34,-58 42,-26,-50 36,-15,-53 31,0,-63 26,10,-79 18,18,-87');
GR='VIII';t('VIII',1.3,'11.5,-40,-46 14.5,-33,-45 22,-32,-43 31,-31,-42.5');
GR='IX';t('IX',1,'6,-38,-48 10.5,-38,-49 18,-39,-54 24,-38,-58 28,-30,-72 24,-8,-87 13,6,-86');t('petm',.6,'25,-36,-62 33,-28,-50 30,-16,-41 26,-6,-40 27,-3,-47 42,-16,-56 50,-20,-66');
GR='X';t('X',1.4,'4,-42,-53 10,-39,-53 18,-41,-57 24,-40,-60 28,-34,-80 24,-30,-112 20,-26,-150');t('X',.7,'27,-33,-84 16,-10,-104 8,0,-108');t('recor',.7,'20,-26,-149 14,-20,-152 9,-14,-130 8,-8,-114');
GR='XI';t('XI',1.1,'4,-47,-102 7,-46,-82 10,-44,-68 18,-41.5,-60 25,-39.5,-60 32,-36,-78 38,-34,-96 45,-45,-112 53,-58,-131 67.5,-67.3,-150 88,-69.7,-174.6 112,-64.5,-190.4');GR='XIm';ma('mastiga');
GR='XII';t('XII',1.1,'1.6,-43,-53 4,-37,-54 5.5,-32,-54 16,-41,-64 24,-36,-75 28,-16,-93 20,6,-96 9,20,-90');
GR='gg';bo('ggcil',[25,36,-31],1.9);bo('ggpt',[20,22,-42],2.3);bo('ggsub',[18,20,-88],2.2);bo('ggot',[27,-3,-47],2.1);
GR='orbita';bo('olho',[32,55,-30],[12,12,12]);t('rs',1.5,'20,24,-26 27,38,-17.5 31,49,-18.5');t('ri',1.5,'20,24,-28 27,38,-41 31,49,-41.5');t('rm',1.5,'19,24,-27 19,38,-29 21,50,-30');t('rl',1.5,'21,24,-27 37,38,-30 43.5,49,-30');t('os',1.2,'18,25,-25 16,40,-18 16,52,-17 24,53,-17 32,50,-18');t('oi',1.2,'20,60,-41 30,54,-43 41,47,-38');t('eps',1.1,'20,25,-24 27,42,-13 31,60,-17');
GR='gland';bo('gllac',[43,50,-17],[4,5,3]);ma('parotida');bo('glsub',[24,6,-93],[6,9,6]);ma('lingua');bo('lingpost',[0,8,-84],[15,10,11.4],{m:0});
GR='foram';const fo=(id,c,r,n='z')=>bo(id,c,r,{anel:n});fo('fcriv',[5,42,-26],5);fo('fotico',[13,20,-24],2.8,'y');fo('ffos',[18,20,-27.5],4.6,'y');fo('fred',[20.4,10,-34],2.4,'y');fo('foval',[26,-6,-42],3.2);fo('fesp',[32,-11,-43],2);fo('fcai',[22,-31,-42.5],3.2,'x');fo('fjug',[24,-39.5,-58],5);fo('fhip',[16,-41,-64],2.6,'x');fo('fmag',[0,-47,-70],15,'z');fo('festil',[42,-34,-66],2.4);
// ---- artérias
GR='arterias';t('aci',2,'22,-24,-116 23,-26,-82 22,-24,-58 20,-19,-47 12,-8,-42 9,-7,-34 8,3,-30 9,9,-26 11,5,-20 13,2,-15');t('aoft',.7,'10,8,-23 13,20,-25.5 22,34,-26 30,42,-28');t('acoroid',.7,'12,1,-17 16,-8,-17 22,-16,-17 28,-24,-13');t('acop',.9,'12,-1,-17 11,-9,-17 9,-18,-16');
t('aca',1.2,'13,2,-15 8,6,-13 1.6,10,-11 1,20,-10 1,33,-2 1,35.5,12 1,29,27 1,4,33 1,-20,32.5 1,-35,28');t('aca',.8,'1,34,4 1,43,18 1,37,35 1,14,48 1,-10,52');t('acoa',1,'-2.4,9.6,-11.4 0,10,-11.6 2.4,9.6,-11.4',{m:0});
t('acm',1.4,'13,2,-15 22,4,-14 33,5,-14 42,4,-11');t('acm',1,'42,4,-11 S14,-8 S2,0 S-14,6 S-30,13 S-38,19');for(const q of ['S14,-8 S30,8 S40,24','S8,-3 S14,24 S16,46','S-2,2 S-6,30 S-10,50','S-14,6 S-26,34 S-34,54','S-30,13 S-50,34 S-62,46','S-36,17 S-54,14 S-70,18','S-14,6 S-24,-8 S-36,-16','S2,0 S-6,-16 S-16,-26'])t('acm',.7,q);for(const k of [17,20,23,26])t('lentic',.4,`${k},3.5,-14 ${k+1},1,-6 ${k+1.5},-1,9`);
t('acp',1.3,'0,-13.5,-17 6,-14.5,-16 11.5,-19,-15 17,-28,-12 16,-38,-7 11,-50,-2 6,-66,1 3,-82,6');t('acp',.8,'9,-55,0 4,-68,14 3,-76,28');t('acp',.8,'17,-32,-13 28,-44,-25 34,-60,-19');
t('basilar',1.7,'0,-28,-48 0,-15.5,-41 0,-11.5,-31 0,-12,-22 0,-13.5,-17',{m:0});t('acs',.9,'0,-13.5,-19.5 8,-15,-20 17,-25,-21 17,-38,-19 20,-54,-17 27,-66,-18');t('aica',.9,'0,-13,-35 10,-14,-38 19.5,-26,-45 25,-37,-51 32,-48,-55');t('alab',.5,'15,-22,-42 20,-29,-43.5 31,-31,-41');t('vert',1.6,'16,-44,-150 18,-46,-100 25,-52,-84 13,-53,-75 7,-39,-67 4,-30,-57 0,-28,-48');t('pica',.9,'6.5,-34,-60 12,-38,-59 12,-46,-60 6,-54,-62.5 9,-67,-58 18,-76,-52');t('aespa',.7,'4.5,-31.5,-58 0,-34.5,-65 ',{});t('aespa',.8,'0,-34.5,-65 0,-39,-75 0,-43.4,-110 0,-40,-150',{m:0});t('aespp',.6,'9,-41,-62 4,-51,-68 3,-55.8,-110 3,-51.6,-150');
t('ace',1.5,'22,-24,-116 29,-19,-96 34,-17,-80 47,-17,-62 56,-15,-40 66,-12,-10 69,-10,18');t('ace',1,'48,-17,-60 40,0,-56 28,18,-50');t('amening',.8,'37,-7,-57 32,-11,-43 42,-5,-38 58,-2,-24 S6,-2 S13,18 S8,40');t('amening',.7,'58,-2,-24 S-14,-4 S-40,12 S-60,26');
// ---- veias
GR='veias';t('sss',2.2,'0,68,-6 0,73,16 0,63,48 0,30,71 0,-16,79 0,-60,68 0,-92,42 0,-107,6 0,-106,-14',{m:0});t('ssi',1,'0,38,14 0,22,31 0,-4,38 0,-30,33 0,-46,9',{m:0});t('sreto',1.7,'0,-47,6 0,-80,-9 0,-105,-16',{m:0});bo('torcula',[0,-106,-16],3.4,{m:0});t('strans',2,'0,-106,-16 24,-99,-19 48,-75,-24 57,-48,-30 54,-38,-35');t('ssig',2,'54,-38,-35 48,-42,-46 36,-48,-56 24,-41,-58');t('vji',2.4,'24,-41,-58 29,-32,-75 30,-26,-116');t('scav',3.6,'10,10,-27 13,0,-30 12,-10,-34',{op:.4});t('spets',1,'14,-12,-33 32,-30,-31 53,-40,-33');t('speti',1,'10,-12,-38 18,-28,-50 23,-40,-57');t('galeno',1.6,'0,-37,3 0,-42,2 0,-47,5',{m:0});t('vci',.8,'1.3,2,13 1.3,-14,14 1.3,-30,9 .4,-37,3');t('vbasal',.9,'16,2,-16 15,-14,-16 18,-27,-11 11,-39,-1 0,-41,2');t('trolard',1,'S-14,6 S-24,36 S-30,60 6,-34,78');t('labbe',1,'S-20,4 S-36,-8 54,-50,-24 50,-62,-22');t('vcms',1.2,'S-34,16 S-10,4 S14,-8 36,20,-22 14,8,-28');

GR='radaud';for(const k of [-1.5,0,1.5])t('radaud',.7,`17,-28,${-5+k/2} 27,-26,${-3+k/2} 36,-24,${2+k} 46,-22,${6+k}`);

// PARES CRANIANOS
const PAR=[
{r:'I',n:'Olfativo',tipo:'ASE',cor:'I',ids:['I'],nuc:[],em:'bulbo olfativo (prolongamento do telencéfalo)',fo:['fcriv'],gg:[],al:[],sem:'**Anosmia**. Na RM coronal procuram-se os bulbos e o sulco olfativo.'},
{r:'II',n:'Ótico',tipo:'ASE',cor:'II',ids:['II','quiasma','trato'],nuc:['cgl'],em:'diencéfalo (trato do SNC)',fo:['fotico'],gg:[],al:['olho'],sem:'Cegueira **de um olho**; é o aferente do reflexo fotomotor (eferente: III).'},
{r:'III',n:'Oculomotor',tipo:'ESG + EVG',cor:'III',ids:['III'],nuc:['nIII','nEW','nCC'],em:'fossa interpeduncular, entre a ACP e a ACS',fo:['ffos'],gg:['ggcil'],al:['rs','ri','rm','oi','eps','olho'],sem:'**Ptose, olho para baixo e para fora, midríase**, diplopia. Compressão clássica: aneurisma da comunicante posterior.'},
{r:'IV',n:'Troclear',tipo:'ESG',cor:'IV',ids:['IV'],nuc:['nIV'],em:'face **posterior**, abaixo do colículo inferior; o único que cruza',fo:['ffos'],gg:[],al:['os'],sem:'Hipertropia, cabeça inclinada para o lado oposto, diplopia a **descer escadas**.'},
{r:'V',n:'Trigémeo',tipo:'EVE + ASG',cor:'V',ids:['Vg','V1','V2','V3'],nuc:['nVmes','nVsp','nVm','nVesp'],em:'face ântero-lateral da ponte',fo:['ffos','fred','foval'],gg:[],al:['mastig'],sem:'Anestesia da **hemiface**, reflexo corneano diminuído; nevralgia.'},
{r:'VI',n:'Abducente',tipo:'ESG',cor:'VI',ids:['VI'],nuc:['nVI'],em:'sulco bulbo-pontino, o mais medial',fo:['ffos'],gg:[],al:['rl'],sem:'Olho desviado **medialmente**, diplopia horizontal; sinal de hipertensão intracraniana.'},
{r:'VII',n:'Facial',tipo:'EVE + EVG + AVE + ASG',cor:'VII',ids:['VII','gpet','corda'],nuc:['nVIIm','nSs','nSol'],em:'sulco bulbo-pontino, entre o VI e o VIII',fo:['fcai','festil'],gg:['gggen','ggpt','ggsub'],al:['gllac','glsub','lingua'],sem:'**Central**: metade inferior contralateral. **Periférica**: hemiface ipsilateral toda.'},
{r:'VIII',n:'Vestíbulo-coclear',tipo:'ASE',cor:'VIII',ids:['VIII'],nuc:['nVest','nCoc'],em:'sulco bulbo-pontino, o mais lateral',fo:['fcai'],gg:[],al:[],sem:'Surdez neurossensorial, vertigem, nistagmo.~'},
{r:'IX',n:'Glossofaríngeo',tipo:'todos',cor:'IX',ids:['IX','petm'],nuc:['nAmb','nSi','nSol','nVesp'],em:'atrás da oliva, o mais superior dos três',fo:['fjug','foval'],gg:['ggot'],al:['parotida','lingpost'],sem:'Reflexo do vómito e gosto do 1/3 posterior diminuídos.~'},
{r:'X',n:'Vago',tipo:'todos',cor:'X',ids:['X','recor'],nuc:['nAmb','nDX','nSol','nVesp'],em:'atrás da oliva, abaixo do IX',fo:['fjug'],gg:[],al:[],sem:'Rouquidão, disfagia; úvula desvia para o lado **são**.~'},
{r:'XI',n:'Acessório',tipo:'ESG + EVE',cor:'XI',ids:['XI'],nuc:['nXI','nAmb'],em:'raiz espinhal (C1 a C5) e raiz craniana atrás da oliva',fo:['fmag','fjug'],gg:[],al:['ecm','trapezio'],sem:'Ombro descaído; dificuldade em rodar a cabeça para o lado **oposto**.'},
{r:'XII',n:'Hipoglosso',tipo:'ESG',cor:'XII',ids:['XII'],nuc:['nXII'],em:'sulco pré-olivar, entre a pirâmide e a oliva',fo:['fhip'],gg:[],al:['lingua'],sem:'A língua desvia para o **lado da lesão** (periférica).'},
];
const FACIAL=[['1','Canal auditivo interno',[20,-30.5,-42],'Parésia facial periférica **+ surdez e vertigem** (VIII ao lado).'],['2','Gânglio geniculado',[36,-22,-40],'Parésia + **olho seco** (grande petroso) + gosto diminuído + salivação diminuída.'],['3','Abaixo do geniculado',[41,-30,-43],'Parésia, **lacrimação normal**, gosto e salivação diminuídos, **hiperacusia** (estapédio).'],['4','Ao nível da corda do tímpano',[43,-34,-55],'Parésia, gosto e salivação diminuídos. Já sem hiperacusia.'],['5','Foramen estilomastoideu',[42,-34,-66],'**Só parésia motora**. Quanto mais periférica a lesão, menos sinais.']];
const PSI=[['ggcil','III','nEW','III','olho','miose e acomodação'],['ggpt','VII','nSs','gpet','gllac','lágrimas'],['ggsub','VII','nSs','corda','glsub','saliva submandibular e sublingual'],['ggot','IX','nSi','petm','parotida','saliva da parótida']];
// VIA ÓTICA: campos [olho esq, olho dir]; quadrantes TE (sup esq) TD BE BD, m = mácula
const OTI=[
['1','Nervo ótico direito',[13,20,-24],[[],['TE','TD','BE','BD','m']],'Cegueira do **olho direito**. Defeito de um só olho = lesão **antes** do quiasma.'],
['2','Quiasma',[0,5,-16],[['TE','BE'],['TD','BD']],'**Hemianópsia bitemporal**: fibras nasais que cruzam. Tumor da hipófise.'],
['3','Trato ótico direito',[11,-8,-13],[['TE','BE','m2'],['TE','BE','m2']],'**Hemianópsia homónima esquerda** completa.'],
['4','Ansa de Meyer direita (temporal)',[39,-18,-12],[['TE'],['TE']],'**Quadrantópsia homónima superior esquerda**. Clássico: lobectomia temporal.'],
['5','Feixe dorsal direito (parietal)',[30,-52,14],[['BE'],['BE']],'**Quadrantópsia homónima inferior esquerda**.'],
['6','Córtex occipital direito',[8,-80,4],[['TE','BE','sm'],['TE','BE','sm']],'**Hemianópsia homónima esquerda com poupança macular**. Artéria cerebral posterior.'],
['7','Polo occipital direito',[10,-98,4],[['mE'],['mE']],'**Escotoma central homónimo esquerdo**: a fóvea está no polo.'],
];
// VISTAS do encéfalo: s = mostrar grupos ou ids; f = fantasma; c = coloração do córtex; k = câmara (posição relativa, em mm: x lateral, y anterior, z cima)
const COM=['tronco','cerebelo'];
const VIS=[
['corte','Cortes (axial, coronal, sagital)',{s:['cortex','insula','branca','cerebelo','cbranca','tronco','caloso','capsula','talamo','hipot','base','claustro','limbico','ventr'],c:'nat',k:[.9,.5,.8],corte:'z',x:'Escolhe o plano e arrasta. É como percorrer uma RM. Toca na superfície do corte para saber que estrutura é.'}],
['lobos','Lobos e giros',{s:['cortex','insula',...COM],c:'lobo',k:[1,.25,.25],x:'Azul frontal, laranja parietal, verde temporal, rosa occipital, lilás límbico. Toca num giro para ver a ficha; usa **Cortar** ou **Esconder** para chegar à ínsula e à face medial.'}],
['giros','Giros um a um',{s:['cortex','insula',...COM],c:'giro',k:[1,.25,.25],x:'Cada giro com a sua cor.'}],
['medial','Face medial',{s:['cortex','caloso','talamo','hipot','epit','fornix','septo',...COM],c:'giro',k:[-1,0,.05],um:'D',x:'Hemisfério direito visto de dentro. Sulcos parieto-occipital e calcarino separam o pré-cúneo, o cúneo e o giro lingual.'}],
['func','Áreas funcionais (Brodmann)',{s:['cortex','insula',...COM],c:'func',k:[-1,.2,.25],x:'Broca e Wernicke só aparecem no hemisfério **esquerdo** (o dominante na maioria). A FFA aparece no direito.'}],
['terr','Territórios arteriais',{s:['cortex','insula','arterias',...COM],c:'art',k:[1,.3,.3],x:'Rosa **ACA** (medial), vermelho **ACM** (lateral), laranja **ACP** (occipital e base).'}],
['base','Núcleos da base',{s:['base','claustro','talamo','capsula'],f:['cortex','tronco'],k:[.9,.8,.4],x:'De lateral para medial: ínsula, cápsula **extrema**, claustro, cápsula **externa**, putâmen, GPe, GPi, cápsula **interna**, tálamo.'}],
['talamo','Tálamo e hipotálamo',{s:['talamo','hipot','epit','quiasma','II','trato'],f:['cortex','tronco','ventr'],k:[.8,.5,.6],x:'Núcleos com cores diferentes. O geniculado **lateral** é da visão, o **medial** da audição.'}],
['limb','Sistema límbico',{s:['limbico','mamilar','talamo','cing','accumbens'],f:['cortex','tronco'],k:[1,.35,.25],x:'**Papez**: hipocampo → fórnix → corpo mamilar → feixe mamilotalâmico → núcleo anterior → cíngulo → para-hipocampal → hipocampo.'}],
['sb','Substância branca',{s:['assoc','comiss','capsula','coroa','cest','radiacao'],f:['cortex','tronco','medula'],k:[1,.35,.35],x:'**Associação** (mesmo hemisfério), **comissurais** (entre os dois) e **projeção** (cápsula interna e coroa radiada).'}],
['aud','Via auditiva',{s:['VIII','nCoc','trapez','olsup','llat','colinf','cgm','radaud'],f:['cortex','tronco'],k:[.7,-.8,.35],x:'Gânglio espiral → núcleos cocleares → corpo trapezoide e **oliva superior** → **lemnisco lateral** → **colículo inferior** → **geniculado medial** → cápsula interna (sublenticular) → **Heschl** (BA 41, 42).'}],
['olf','Via olfativa',{s:['I','amigdala','unco','fcriv'],f:['cortex','cranio'],k:[.8,.7,-.4],x:'Mucosa → filetes pela **lâmina crivosa** → bulbo → trato → estria **lateral** (córtex olfativo, unco) e **medial** (área subcalosa). Não passa pelo tálamo.'}],
['ventr','Ventrículos e LCR',{s:['ventr','plexo','cist'],f:['cortex','cerebelo','tronco'],k:[1,.4,.3],x:'Laterais → Monro → 3.º → aqueduto → 4.º → Luschka e Magendie → cisternas → granulações aracnoideias.'}],
['cb','Cerebelo',{s:['cerebelo','tronco'],k:[.5,-1,.35],x:'Verde **arqui**, laranja **páleo**, azul **neo**. Fissura primária: lobo anterior e posterior. Fissura horizontal: semilunares.',c:'giro'}],
['cbn','Núcleos do cerebelo',{s:['cbnuc','pedcb','rubro','talamo','dpcs'],f:['cerebelo','tronco'],k:[.4,-1,.5],x:'De lateral para medial: **D**entado, **E**mboliforme, **G**loboso, **F**astigial.'}],
['tr','Tronco por fora',{um:'D',s:['tronco','medula','III','IV','V','VI','VII','VIII','IX','X','XI','XII'],k:[.25,1,.05],x:'Nervos só do lado direito, para não tapar. Roda para ver a face posterior: colículos, IV par, fossa romboide, tubérculos grácil e cuneiforme.'}],
['tri','Tronco por dentro',{s:['trint','nuc','cest','rubro','negra'],f:['tronco','medula'],k:[.6,-1,.25],x:'Núcleos dos pares: **azul** motor, **amarelo** sensitivo, **verde** parassimpático. Motores mediais, sensitivos laterais.'}],
['art','Artérias',{s:['arterias','tronco'],f:['cortex','cerebelo'],k:[.3,1,-.45],x:'O **polígono de Willis** fica na base, à volta do quiasma: ACoA, ACA, ACI, ACoP, ACP.'}],
['vei','Seios e veias',{s:['veias','tenda'],f:['cortex','cerebelo','foice'],k:[1,-.5,.4],x:'Sagital inferior + Galeno → **reto** → tórcula → transverso → sigmoide → jugular interna.'}],
['men','Meninges e base do crânio',{s:['foice','tenda','cranio','amening'],f:['cerebelo','tronco'],k:[.7,-.3,.8],x:'Foice e tenda são duplicações da dura-máter. O mesencéfalo passa na **incisura tentorial**.'}],
['for','Forâmenes da base',{s:['cranio','foram'],k:[.02,-.25,1],x:'Vista de cima. Toca num anel para ver o que passa.'}],
];
