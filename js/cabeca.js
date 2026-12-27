// CABEÇA INTEIRA: peças novas, fichas e camadas para dissecar
for(const n of ['pele','mimica','calote','dura','facecr','mandib','dentes','cervic','discos','larin','ombro']){GR='cab';MALHAS.push({n,g:'cab'})}
GR='cab';t('VIIr',1,'50,-24,-71 59,-17,-68 66,-10,-67');
for(const q of ['70.5,-8,-62 70.0,12,-42 56.0,34,-22 58.0,44,2', '70.3,-8,-64 69.5,14,-52 62.5,32,-46 59.8,46,-44', '70.0,-8,-66 69.0,14,-66 61.0,34,-70 48.0,54,-74', '69.8,-8,-68 66.5,8,-84 49.0,28,-104 39.5,46,-109 32.5,60,-108', '69.3,-9,-70 64.5,-4,-92 33.8,6,-116 10.0,14,-134'])t('VIIr',.8,'66,-10,-67 '+q);
t('afacial',1.3,'34,-10,-101 42,1,-105 50.5,8,-104 54.0,14,-102 52.8,26,-94 49.5,42,-82 50.3,54,-70 49.0,62,-56 42.8,66,-52');
t('atempsup',1.2,'64,-14,-64 69.8,-14,-52 76.3,-13,-34 81.3,-10,-12 79.0,-4,8');t('atempsup',.9,'79.0,-4,8 73.8,14,24 64.3,34,34 51.0,48,44');t('atempsup',.9,'79.0,-4,8 77.5,-18,26 69.5,-32,48 58.0,-40,62');
t('vje',1.7,'63.0,-14,-88 46.8,-10,-108 39.0,-4,-128 37,0,-147');
t('amening',.9,'60,-4,-34 69,-2,-24 67.5,6,-6 66.5,12,18 61.3,6,44 48,0,62');t('amening',.8,'69,-2,-24 72.8,-16,-4 68.3,-40,12 59.8,-62,28');
GR='plcs';t('occmenor',.9,'43.2,-34.1,-112.1 47.5,-40.2,-88.9 52,-46.5,-66 60.1,-58,-48 63.9,-67.8,-20.1');t('auricmag',1.1,'43.2,-34.1,-112.1 49.6,-28.3,-101.1 58.9,-21.5,-88.8 64.5,-15.4,-77.6 66.7,-17.5,-57.8');
t('transcol',.9,'43.3,-34.2,-114.1 47.5,-27.2,-116.1 45.7,-7.1,-114.3 40,7,-118 30,21,-122');t('transcol',.7,'40,7,-118 33,15,-140.1 23.5,21,-153.9');
t('supraclav',1,'43.4,-34.2,-116.1 47.3,-22.2,-140.3 45.4,1.5,-166.2 40.4,23.5,-184.6 39.6,34,-205.4');t('supraclav',1,'43.4,-34.2,-116.1 52.5,-34.6,-146.6 66,-17,-174 82.5,8.6,-184.2 85.6,19.4,-205.3');t('supraclav',1,'43.4,-34.2,-116.1 58.8,-45.2,-145.5 91.8,-43.3,-168.4 131.4,-38.9,-181.1 159.6,-33.6,-182');
GR='plcp';for(const q of ['20,-42,-89 30,-37,-95 38,-34,-104 43.2,-34.1,-112.1','20,-41,-103 32,-37,-107 43.2,-34.1,-112.1','20,-42,-117 32,-37,-116 43.4,-34.2,-116'])t('plcerv',1.3,q);
t('frenico',1.2,'32,-37,-116 30,-28,-126 28.5,-14,-148 27,-2,-170 19,10,-198');t('frenico',.8,'32,-37,-107 31,-32,-116 30,-28,-126');t('frenico',.8,'20,-44,-131 26,-31,-133 29,-20,-139');
t('ansacerv',.8,'32,-4,-92 31,4,-112 28,8,-134 18,18,-141');t('ansacerv',.8,'30,-37,-95 35,-22,-106 36,-2,-124 28,8,-134');
GR='cabo';bo('iris',[32,63.6,-30],[6.2,4.4,6.2]);
{const m='#b8584c',o='#e3d6b8',V='Músculo da mímica, inervado pelo **VII**.';
e('VIIr','Ramos do facial na face','#e8c62f','T12 T00','O **VII** sai do foramen estilomastoideu, entra na **parótida** e divide-se em 5 ramos: temporais, zigomáticos, bucais, marginal da mandíbula e cervical.|!Lesão aqui (parótida, cirurgia): paralisia **periférica**, de toda a hemiface do mesmo lado ou só do ramo atingido.');
e('iris','Córnea e íris','#8a6a48','T14','Parte da frente do globo ocular. No separador **Olho** está o globo por dentro.');
e('pele','Pele','#d6a284','T12 T01','Sensibilidade da face: **V**, com três territórios (V1, V2 e V3).|Por baixo, no pescoço, fica o tecido subcutâneo com o **platisma** e as veias jugulares externa e anterior.');
e('frontalm','Músculo frontal','#bd5f50','T00','Grupo do epicrânio. '+V);
e('aponev','Aponevrose epicraniana','#e6d9c6','T00','Liga os músculos frontal e occipital, por cima da calote.~');
e('occipm','Músculo occipital','#b35549','T00','Grupo do epicrânio. '+V);
e('orbolho','Orbicular do olho','#c56a58','T00','Porções **orbitária** e **palpebral**; fecha o olho. Inervado pelo **VII**.|Opõe-se ao elevador da pálpebra superior, que é do **III**.');
e('nasalm','Músculo nasal','#b85a55','T00','Grupo nasal. '+V);
e('levlab','Levantador do lábio superior','#c4654f','T00','Puxa a boca para cima: dá o sorriso. '+V);
e('zigom','Músculos zigomáticos','#cb7058','T00','Puxam a boca para cima: dão o sorriso. Inervados pelo **VII**.');
e('orboca','Orbicular da boca','#c05a56','T00','Região oral. '+V);
e('depang','Depressor do ângulo da boca','#ad5047','T00','Puxa a boca para baixo: dá a tristeza. '+V);
e('mentm','Músculo mentoniano','#bb6258','T00','Região oral. '+V);
e('bucin','Bucinador','#a64a45','T00 T17','Músculo da bochecha. É da mímica (**VII**), apesar de ajudar na mastigação.|Origem nos processos alveolares da maxila e da mandíbula; atrás liga-se ao constritor superior pela rafe pterigomandibular.');
e('platism','Platisma','#c97f6c','T01','No tecido subcutâneo do pescoço (fáscia cervical superficial). A **jugular externa** passa por baixo.');
e('temporalm','Músculo temporal','#ad4a40','T00','Origem: fossa e fáscia temporal. Inserção: **processo coronoide** e margem anterior do ramo.|**V3** (nn. temporais profundos). Elevação e retração.');
e('mastig','Músculo masséter','#b9574b','T00 T12','Origem: arco zigomático. Inserção: face **lateral** do ramo, ângulo e corpo da mandíbula.|**V3** (n. massetérico). Elevação.');
e('ptmed','Pterigoideu medial','#a8504e','T00','Origem: fossa pterigoideia e tuberosidade da maxila. Inserção: face **medial** do ramo e ângulo.|**V3**. Elevação.');
e('ptlat','Pterigoideu lateral','#c06a5a','T00','Inserção na fóvea pterigoideia (colo) e na cápsula e disco da **ATM**: é o único que se prende na ATM.|**V3**. Puxa a mandíbula para a frente (**protrusão**).');
e('nuca','Músculos profundos da nuca','#9c4a44','T01','Ficam no espaço perivertebral, dentro da camada profunda da fáscia cervical.~');
e('infrah','Músculos infra-hioideus','#b65d50','T01','Abaixo do hioide. Envolvidos pela camada superficial da fáscia cervical profunda.|O esterno-hioideu é o limite da frente do triângulo carotídeo.');
e('digast','Digástrico','#c26e58','T01','Dois ventres. Entre eles fica o **triângulo submandibular**.|O ventre posterior é o limite de cima do triângulo carotídeo.');
e('milohi','Milo-hioideu','#a95348','T17 T01','Prende-se na linha milo-hioideia da mandíbula. Separa os espaços **submandibular** e **sublingual**.');
e('afacial','Artéria facial','#cf2f35','T02','Ramo anterior da carótida externa. Dá as labiais e termina na **angular**, que comunica com a oftálmica.|Pulso: bordo inferior da mandíbula, **à frente do masséter**.');
e('atempsup','Artéria temporal superficial','#d63d3a','T02','Ramo terminal da carótida externa, com a maxilar. Começa dentro da parótida, atrás do colo da mandíbula.|Pulso: **à frente da orelha**.');
e('vje','Veia jugular externa','#3a62ad','T01','Superficial, por baixo do **platisma**. Recebe a retromandibular, a auricular posterior e a occipital; drena para a **subclávia**.');
e('ofront','Frontal',o,'T01','Escama e parte orbitária e nasal. Neurocrânio. Por dentro: crista frontal, onde se prende a **foice**.|Foramen ou incisura supraorbitária: nervo e vasos supraorbitários.');
e('opariet','Parietal','#dccdaa','T01','Par, unido pela sutura **sagital**. Por fora: linhas temporais. Por dentro: sulco da **artéria meníngea média**.');
e('oocc','Occipital','#d5c5a0','T01','Porções basilar, escama e 2 massas laterais (côndilos, para o **atlas**).|Tem o **foramen magno**.');
e('otemp','Temporal','#cdbb94','T01','Neurocrânio: escama e rochedo.|**Ptério**: onde se encontram frontal, parietal, temporal e esfenoide.');
e('omax','Maxila','#e8dcc2','T01 T14','Viscerocrânio. Forma o pavimento da órbita; tem o **foramen infraorbitário**.|Os processos palatinos são os 2/3 anteriores do palato duro.');
e('ozig','Zigomático','#d8c79f','T01 T14','Viscerocrânio. Pavimento e bordo lateral da órbita.');
e('onasal','Ossos nasais','#e2d2ad','T01 T16','Viscerocrânio, um de cada lado.');
e('oesf','Esfenoide','#c9b58c','T01','Neurocrânio. Asas grandes e pequenas, corpo com a sela turca.');
e('mandib','Mandíbula','#ddcfae','T01 T00','O único osso do crânio com articulação móvel, a **ATM**.|Face interna: linha milo-hioideia, fossas sublingual e submandibular.');
e('dentes','Dentes','#f3eee0','T17','**32** permanentes, 8 em cada quadrante.');
e('cervic','Vértebras cervicais','#d9caa6','T02 T01','As **artérias vertebrais** sobem nos forâmenes transversos de C6 a C1 e passam no sulco do atlas.');
e('discos','Discos intervertebrais','#a9bfc2','T01','Entre os corpos das vértebras, a partir de C2.~');
e('hioide','Hioide','#e0d2b0','T17 T01','Em U: corpo, 2 cornos maiores e 2 menores.|Divide o pescoço em **supra-hioideu** e **infra-hioideu**.');
e('ctiroid','Cartilagem tiroideia','#a8c6c9','T17','Cartilagem da **laringe**, que fica entre C3 e C6.');
e('ccrico','Cartilagem cricoide','#8fb4ba','T17','Em **C6**. O único anel completo da via aérea, mais alto atrás.');
e('traqueia','Traqueia','#b5d0d0','T17','Continua a laringe, para baixo.');
e('occmenor','Occipital menor (pequeno occipital)','#e9c84a','T00','**C2**. Sobe pelo bordo posterior do **esternocleidomastoideu**. Pele atrás da orelha.');
e('auricmag','Grande auricular','#f0d05a','T00','**C2-C3**. Cruza por cima do **esternocleidomastoideu** até à orelha e à pele sobre a **parótida** e o ângulo da mandíbula.');
e('transcol','Transverso do pescoço','#e2bd3e','T01','**C2-C3**. Contorna o bordo posterior do esternocleidomastoideu e vai para a frente: pele da região anterior do pescoço.~');
e('supraclav','Supraclaviculares','#d9ae34','T01','**C3-C4**. Três ramos (medial, intermédio e lateral) que descem até à pele sobre a clavícula e o ombro.~');
e('plcerv','Plexo cervical (raízes C2 a C4)','#dcb23a','T01','Ramos anteriores de **C1 a C4**, por baixo do esternocleidomastoideu. Os ramos da pele saem todos a meio do **bordo posterior** deste músculo.|Ramos fundos: **ansa cervical** e **nervo frénico**.~');
e('frenico','Nervo frénico','#e08a2c','T01','**C3, C4 e C5**, sobretudo C4. Desce à frente do **escaleno anterior** até ao **diafragma**.|!Lesão: o hemidiafragma do mesmo lado fica parado e subido.~');
e('ansacerv','Ansa cervical','#c9962e','T01','**C1 a C3**. A raiz superior desce encostada ao **XII**. Dá os músculos infra-hioideus, exceto o tiro-hioideu (C1, pelo XII).~');
e('escal','Escalenos','#a5524a','T01','Anterior, médio e posterior, dos processos transversos às duas primeiras costelas. No espaço perivertebral.|O **frénico** passa à frente do anterior. O **plexo braquial** passa entre o anterior e o médio.~');
e('levesc','Elevador da escápula','#b2604f','T01','De C1-C4 ao ângulo superior da escápula. Fica no pavimento do triângulo posterior.~');
e('esplen','Esplénio da cabeça','#a24d45','T01','Por baixo do trapézio e do esternocleidomastoideu. Roda a cabeça para o **mesmo** lado.~');
e('deltoid','Deltoide','#b85a4c','T01','Forma o contorno do ombro. É do nervo **axilar**, não do XI.~');
e('omoh','Omo-hioideu','#bd6a54','T01','Infra-hioideu com dois ventres. O ventre superior é um limite do **triângulo carotídeo**; o inferior cruza o triângulo posterior.~');
e('clavic','Clavícula','#dccdaa','T01','Limite de baixo do pescoço. Aqui prendem-se o **esternocleidomastoideu** (medial) e o **trapézio** (lateral).');
e('escap','Escápula','#d3c39d','T01','O **trapézio** prende-se no acrómio e na espinha. Com o XI lesado, o ombro descai.~');
e('manub','Manúbrio do esterno','#d9caa6','T01','Aqui se prende a cabeça esternal do **esternocleidomastoideu**.~');
e('costel','Primeira costela','#cfbf98','T01','Recebe os escalenos anterior e médio.~');
e('umero','Úmero','#d8c8a2','T01','A cabeça articula com a escápula.~');
e('dura','Dura-máter','#d9b3a4','T03','Camada **periosteal**, presa ao osso, e camada **meníngea**, que forma as reflexões (foice e tenda).|!Entre o osso e a dura: hematoma **epidural**. Entre a dura e a aracnoide: hematoma **subdural**.')}
// camadas, de fora para dentro: [nome, peças, texto, câmara]
const CAMD=[
['Pele',['pele'],'A cabeça inteira, por fora. Carrega em **Retirar** para tirar a primeira camada.',[.75,.9,.12]],
['Mímica, parótida e facial',['mimica','parotida','VIIr','afacial','atempsup','vje'],'Músculos da mímica, todos do **VII**. O facial sai do foramen estilomastoideu, atravessa a **parótida** e abre-se nos 5 ramos.',[.85,.75,.1]],
['Mastigadores, pescoço e ombro',['mastiga','plcs'],'Os quatro mastigadores são do **V3**. O **esternocleidomastoideu** e o **trapézio** são do **XI**. A amarelo, os ramos do **plexo cervical** para a pele. Para ver os pterigoideus, retira o masséter e depois a mandíbula.',[1,.45,.02]],
['Calote',['calote'],'Vai da glabela à protuberância occipital externa. O corte é o da autópsia. Vê as suturas **coronal**, **sagital** e **lambdoide**.',[.8,.5,.6]],
['Dura-máter',['dura','amening'],'Entre o osso e a dura corre a **artéria meníngea média**. É aqui que se forma o hematoma epidural.',[.9,.35,.45]],
['Córtex e veias',['cortex','insula','sss','trolard','labbe','vcms'],'Os dois hemisférios com as veias superficiais, que drenam para o **seio sagital superior**.',[.85,.45,.5]],
['Substância branca',['branca'],'O que fica quando se tira o córtex.',[.85,.45,.5]],
['Foice, corpo caloso e cápsula',['foice','caloso','capsula','septo','claustro'],'A **foice** separa os hemisférios. Por baixo, o **corpo caloso** liga-os. A **cápsula interna** passa entre os núcleos.',[.9,.45,.45]],
['Núcleos, límbico e ventrículos',['base','limbico','ventr','talamo','hipot','epit'],'Núcleos da base, tálamo, hipocampo, fórnix e ventrículos.',[.9,.4,.45]],
['Tenda e cerebelo',['tenda','cerebelo'],'A **tenda** separa o cerebelo do lobo occipital.',[.6,-.8,.45]],
['Ossos da face e vértebras',['facecr','mandib','dentes','cervic','discos','larin','ombro'],'Viscerocrânio, resto do neurocrânio, vértebras cervicais, hioide e laringe.',[.8,.85,.2]],
['Base, tronco, nervos e vasos',['cranio','tronco','medula','lingua','lingpost','olho','iris','rs','ri','rm','rl','os','oi','eps','gllac','glsub','I','II','quiasma','trato','III','IV','Vg','V1','V2','V3','VI','VII','VIII','IX','petm','X','recor','XI','XII','gpet','corda','ggcil','ggpt','ggsub','ggot','gggen','plcp','arterias','ssi','sreto','torcula','strans','ssig','vji','scav','spets','speti','galeno','vci','vbasal'],'O que fica no fim: base do crânio, tronco, **12 pares cranianos**, olhos, língua, artérias e seios venosos.',[.8,.7,.35]]];
CENA.T00[0]='dis:2';CENA.T00[1]='dis:10';CENA.T00[2]='dis:1';CENA.T01[0]='dis:2';CENA.T01[4]='dis:3';CENA.T01[5]='dis:10';CENA.T01[6]='dis:10';CENA.T03[0]='dis:4';CENA.T17[0]='dis:10';CENA.T17[1]='dis:10';CENA.T17[5]='dis:10';
// CARA: cor da pele, íris, sobrancelhas e pestanas
// cor da pele: fator por ponto (x para fora, y para a frente, z para cima, em mm)
const corPele=(()=>{const g=(d,s)=>Math.exp(-d*d/(s*s)),H=Math.hypot,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ss=(a,b,v)=>{v=cl((v-a)/(b-a));return v*v*(3-2*v)};
const linha=(P,x)=>{if(x<=P[0][0])return P[0][1];for(let i=1;i<P.length;i++)if(x<=P[i][0]){const a=P[i-1],b=P[i],t=(x-a[0])/(b[0]-a[0]);return a[1]+(b[1]-a[1])*t*t*(3-2*t)}return P[P.length-1][1]};
const cima=[[0,-79],[4.5,-77.4],[10,-79],[17,-82.4],[23.5,-86]],baixo=[[0,-94.6],[8,-94],[14,-91.6],[19,-88.6],[23.5,-86.4]];
return (x,y,z)=>{x=Math.abs(x);let c=[1,1,1];const m=(k,q)=>{for(let e=0;e<3;e++)c[e]*=1+(q[e]-1)*k};
 const f=ss(20,55,y);
 m(.5*f*g(H((x-40)/19,(z+58)/15),1),[1.03,.86,.84]);                    // bochechas
 m(.5*f*ss(82,97,y)*g(H(x/13,(z+62)/11),1),[1.02,.84,.82]);              // ponta do nariz
 m(.5*ss(76,84,x)*g((z+40)/34,1),[1.05,.82,.78]);                       // orelha
 m(.4*f*g(H((x-31)/17,(z+31)/11),1),[.93,.80,.80]);                      // pálpebras
 m(.35*f*g(H((x-27)/9,(z+42)/4),1),[.86,.80,.86]);                       // olheira
 m(.3*f*g(H(x/16,(z+113)/10),1),[1.02,.90,.88]);
  m(.9*ss(-73.5,-71,z)*g(H((x-6.2)/3,(y-86.4)/4.6,(z+67.4)/4.4),1),[.30,.20,.19]);
 if(y>60&&x<25){const a=linha(cima,x),b=linha(baixo,x),k=ss(-.6,.5,a-z)*ss(-.6,.5,z-b);m(k*.72,[.95,.62,.62]);m(k*g(z+85.6+.004*x*x*.5,.7),[.6,.46,.46])}
 // barba e cabelo rapados: sombra leve
 const Yb=linha([[-75,-16],[-50,-6],[-28,6],[-6,17],[8,30],[26,43],[45,46],[70,30]],z),zl=60-.011*x*x,f1=y-Yb,f2=zl-z,qk=Math.max(12-Math.abs(f1-f2),0)/12,cara=Math.min(f1,f2)-qk*qk*3;
 m(.55*ss(5,-6,cara)*ss(-84,-66,z)*ss(30,39,H(y+29,z+38)),[.70,.69,.72]);
 const bar=ss(-60,-78,z)*ss(-134,-116,z)*ss(2,22,y);m(.30*bar,[.84,.86,.90]);
 return c}})();
// sobrancelhas e pestanas: fios finos, com a raiz na pele. P = vértices da malha em mm (x>0)
function pelosCara(P){const V=[];for(let i=0;i<P.length;i+=3)if(P[i]>5&&P[i]<58&&P[i+1]>45&&P[i+2]>-24&&P[i+2]<4)V.push(P[i],P[i+1],P[i+2]);
 let sem=7;const al=()=>{sem=(sem*16807)%2147483647;return sem/2147483647};const pos=[],idx=[],nor=[];
 const sup=(x,z)=>{let m=1e9,k=-1;for(let i=0;i<V.length;i+=3){const d=(V[i]-x)**2+(V[i+2]-z)**2;if(d<m){m=d;k=i}}return [V[k],V[k+1],V[k+2]]};
 const fio=(p,d,c,l,r)=>{const n=pos.length/3,S=5,q=[...p];for(let i=0;i<=S;i++){const t=i/S,w=r*(1-t*.85);const D=d.map((v,e)=>v+c[e]*t),L=Math.hypot(...D);for(let e=0;e<3;e++)D[e]/=L;const A=[D[1],-D[0],0],al2=Math.hypot(...A)||1;for(let e=0;e<3;e++)A[e]/=al2;const B=[D[1]*A[2]-D[2]*A[1],D[2]*A[0]-D[0]*A[2],D[0]*A[1]-D[1]*A[0]];
  for(let k=0;k<3;k++){const a=k*2.0944,N=[0,1,2].map(e=>A[e]*Math.cos(a)+B[e]*Math.sin(a));pos.push(...q.map((v,e)=>v+N[e]*w));nor.push(...N)}
  if(i<S)for(let k=0;k<3;k++){const a=n+i*3+k,b=n+i*3+(k+1)%3;idx.push(a,b,a+3,b,b+3,a+3)}for(let e=0;e<3;e++)q[e]+=D[e]*l/S}};
 const eixoS=[[9,-13.5],[18,-10.4],[29,-7.2],[39,-6.6],[50,-13]],zs=x=>{for(let i=1;i<eixoS.length;i++)if(x<=eixoS[i][0]){const a=eixoS[i-1],b=eixoS[i],p=eixoS[i-2]||a,n=eixoS[i+1]||b,t=(x-a[0])/(b[0]-a[0]),m0=(b[1]-p[1])/(b[0]-p[0]||1)*(b[0]-a[0]),m1=(n[1]-a[1])/(n[0]-a[0])*(b[0]-a[0]);return (2*t**3-3*t*t+1)*a[1]+(t**3-2*t*t+t)*m0+(3*t*t-2*t**3)*b[1]+(t**3-t*t)*m1}return -13};
 for(let i=0;i<520;i++){const t=al(),x=9+41*t,h=(t<.12?1.6+t*14:3.9*(1-.72*Math.max(0,(t-.35)/.65))),v=(al()+al()-1)*h*(1-.25*t),p=sup(x,zs(x)+v);p[1]-=.25;const ab=.95-1.05*Math.min(1,t*1.7)-(v>0?.55*Math.min(1,t*2):-.35);fio(p,[.62+.5*t,.34-.55*t,ab],[.35,-.5*t-.12,-.35],3.4+2*al(),.1)}
 const pal=(u,s)=>{const t=u/14.2,c=1-t*t;return s?-30.6+.9*t+4.3*Math.pow(c,.8)*(1+.12*t):-30.6+.9*t-4.4*Math.pow(c,.9)};
 for(let i=0;i<78;i++){const u=-11.6+24.6*(i+al()*.8)/78,x=32.3+u,z=pal(u,1)+.35,dx=x-32,dz=z+30,y=55+Math.sqrt(Math.max(1,13.4**2-dx*dx-dz*dz));fio([x,y,z],[u*.035,1,-.15],[u*.03,-.35,1.5],4.6+2.2*Math.sin((i/78)*2.6)+al(),.1)}
 for(let i=0;i<44;i++){const u=-9+21*(i+al())/44,x=32.3+u,z=pal(u,0)-.3,dx=x-32,dz=z+30,y=55+Math.sqrt(Math.max(1,13.3**2-dx*dx-dz*dz));fio([x,y,z],[u*.03,1,-.45],[u*.03,-.2,-.35],2.4+al()*1.2,.075)}
 return {pos,nor,idx}}
