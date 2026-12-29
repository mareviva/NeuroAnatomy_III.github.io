// OUTROS NOMES das estruturas, para a pesquisa, a árvore e as fichas. Uma linha por estrutura, separados por ponto e vírgula.
// Só entram nomes que as aulas ou as fichas já usam (testes.html confirma). Um nome novo precisa de uma fonte.
// ~ = serve para procurar mas não é o mesmo que a estrutura (o nome de um conjunto, de uma parte ou de uma função). Não aparece na ficha.
const SIN={
bApx:'ponta da língua',gVoc:'corda vocal; corda vocal verdadeira',gPve:'corda vocal falsa',gCon:'membrana cricovocal',gRim:'~glote',gLct:'~cricotirotomia',gTia:'~músculo vocal',
fKie:'plexo de Little; ~epistaxe',fTpa:'~anel de Waldeyer',fAde:'~anel de Waldeyer',fTli:'~anel de Waldeyer',fTtu:'~anel de Waldeyer',fEan:'~lamela basal',fEpo:'~células de Onodi',fKin:'~triângulo de Killian',
gfiop:'BA44; ~giro frontal inferior; ~área de Broca',gfitri:'BA45; ~giro frontal inferior; ~área de Broca',gfiorb:'~giro frontal inferior',
orb:'~órbito-frontal; ~orbitofrontal',pre:'~córtex motor',pos:'~córtex somatossensitivo',gts:'~BA22',subcal:'~área septal; ~giro subcaloso',insant:'~giros curtos',
inspos:'~giros longos',ba4:'córtex motor; área motora primária',ba312:'área somatossensitiva primária',ba6:'~SMA; ~área motora suplementar; ~área pré-motora',
pfc:'~dorsolateral',broca:'~BA45',ba22:'área de Wernicke',ba4142:'giro de Heschl; área auditiva primária',ba17:'córtex visual primário; ~córtex calcarino',
colsup:'~placa quadrigeminal; ~tectum',colinf:'~placa quadrigeminal; ~tectum',crus:'~pedúnculo cerebral',ponte:'~metencéfalo',pcm:'PCM',bulbo:'~mielencéfalo',
oliva:'~núcleo olivar inferior; ~oliva inferior',piram:'~pirâmides',medula:'~cauda equina; ~cone medular',snc:'SNc',snr:'SNr',pag:'PAG',vta:'VTA',flm:'FLM',
lesp:'~anterolateral',olsup:'oliva superior',cest:'~via piramidal',v4chao:'~fossa romboide',vermis:'~paleocerebelo',floculo:'~lobo floculonodular; ~arquicerebelo',
nodulo:'~lobo floculonodular; ~arquicerebelo',embol:'~núcleo interposto',globoso:'~núcleo interposto',pcs:'PCS',pci:'PCI',caudcab:'~estriado; ~neoestriado',
caudcorpo:'~estriado',caudcauda:'~estriado',putamen:'~núcleo lentiforme; ~lenticular; ~estriado; ~neoestriado',gpe:'GPe; ~núcleo lentiforme',gpi:'GPi; ~núcleo lentiforme',
accumbens:'~estriado ventral',subtal:'NST',nant:'núcleo anterior do tálamo',ndm:'núcleo dorsomedial',ncm:'~núcleos intralaminares',cgl:'CGL; NGL',cgm:'CGM',
adint:'massa intermédia',hipotalamo:'~núcleo supraquiasmático; ~túber cinéreo',mamilar:'~corpos mamilares',adenohip:'~pars distalis',
hipcab:'~corno de Ámon; ~formação hipocâmpica',hipcorpo:'~corno de Ámon; ~formação hipocâmpica',fxpilar:'~crura',fxcoluna:'colunas do fórnix',
compost:'comissura epitalâmica',ciretro:'~retrolenticular',arque:'feixe arqueado',fibu:'fibras em U',vlatrio:'trígono colateral',vlinf:'corno temporal',
monro:'foramen de Monro',v4:'~fossa romboide',plexo:'plexos coroideus',cisinter:'~fossa interpeduncular',cisapc:'~ângulo ponto-cerebeloso',aci:'ACI; ~sifão carotídeo',
aca:'ACA',acoa:'ACoA',acm:'ACM',acop:'ACoP',acp:'ACP',acs:'ACS; SCA',ace:'ACE',sss:'SSS',vji:'VJI',galeno:'veia de Galeno',nVIIm:'~núcleo do facial',
nSol:'núcleo solitário',I:'~bulbo olfativo; ~trato olfativo',Vg:'~gânglio trigeminal; ~gânglio de Gasser',
VIII:'~nervo vestibular; ~nervo coclear',recor:'laríngeo inferior',
eps:'elevador da pálpebra superior',ffos:'FOS',fcai:'CAI; meato acústico interno',ecm:'ECM',oDisc:'ponto cego',aAuri:'pavilhão auricular',aMeat:'CAE',aMemb:'~tímpano',
aMart:'~ossículos',aBigo:'~ossículos',aEstr:'~ossículos',aCavi:'~ouvido médio',aAci:'ACI',aMast:'~antro mastoideu',aNtim:'~plexo timpânico',aMacu:'~otólitos',
aCai:'CAI; canal auditivo interno',aCorti:'~órgão espiral',aVji:'VJI',indus:'~estrias longitudinais',cnuc:'córtico-nucleares; corticonucleares',estpal:'~estriato-palidal',
nigroest:'~nigro-estriada',cpc:'~córtico-ponto-cerebeloso',reflx:'~reflexo à luz; ~reflexo pupilar',npont:'~núcleos da ponte',vje:'VJE',cervic:'~atlas',
dura:'paquimeninge'};
const SINL={};for(const i in SIN)SINL[i]=SIN[i].split(';').map(x=>x.trim());
// "nervo vago" encontra X · Vago
for(const i in ENT){const m=/^(?:[IVX]+|V[123]) · ([^(]+)/.exec(ENT[i].n);if(m)(SINL[i]=SINL[i]||[]).push('~nervo '+m[1].trim().toLowerCase())}
// os nomes em latim também entram na pesquisa
if(window.LATIM)for(const i in LATIM.T)if(ENT[i])for(const q of LATIM.de(i))(SINL[i]=SINL[i]||[]).push('~'+q[1]);
const SINS=i=>(SINL[i]||[]).map(x=>x.replace('~','')),SINF=i=>(SINL[i]||[]).filter(x=>x[0]!='~');
