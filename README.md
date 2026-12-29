# NeuroAnatomy 3

Versão 2.0

Modelo 3D interativo para estudar neuroanatomia no navegador, em português de Portugal: cabeça para dissecar por camadas, vias da medula, tronco cerebral, pares cranianos, fibras brancas, encéfalo, via ótica, olho, ouvido, nariz, faringe, laringe, cavidade oral, pescoço, fossa pterigopalatina, músculos mastigadores e ATM. Tem RM e TAC simuladas, artérias e AVC, percurso do LCR, reflexos passo a passo, casos clínicos, exame dos pares cranianos, quiz com revisão espaçada e simulação de exame. Na aba Anki crias cartões a partir do modelo, exportas para o Anki ou revês na própria página. A página abre num menu inicial. O separador Hoje mostra o que fazer hoje e o teu progresso.

As formas são esquemáticas e geradas por código. Servem para perceber posições e percursos, não para medir nem para uso clínico.

## Pôr no GitHub Pages

1. Cria um repositório no GitHub.
2. Em **Add file > Upload files**, arrasta tudo o que está dentro desta pasta (não a pasta em si) e carrega em **Commit changes**.
3. Em **Settings > Pages**, escolhe **Deploy from a branch**, o ramo **main** e a pasta **/ (root)**, e carrega em **Save**.
4. Passado um ou dois minutos, o site fica em `https://<utilizador>.github.io/<repositório>/`.

O ficheiro `.nojekyll` está escondido no Finder (Cmd+Shift+. mostra-o). O site funciona mesmo que não o envies.

## Ver no computador

Abrir o `index.html` com dois cliques não chega, porque o navegador não deixa ler os dados. Dentro da pasta, corre:

```bash
python3 -m http.server 8000
```

e abre http://localhost:8000.

## Sem internet

Depois da primeira visita completa, a página abre sem internet no mesmo navegador (`sw.js`). As notas e os resultados ficam só nesse navegador. Em Definições podes guardar uma cópia e abri-la noutro aparelho.

## Telemóveis mais fracos

Em **Definições > Modelo 3D** há um modo leve, com menos detalhe e sem efeitos. Em **Automático**, a página escolhe-o sozinha se o aparelho tiver pouca memória ou se tiver andado devagar.

## Modo realista

Em **Definições > Modelo 3D > Realista** o modelo abre com o máximo de detalhe: malhas com até quatro vezes mais triângulos e relevo verdadeiro (osso, fibras musculares, pele, córtex), mais vasos, sombras das duas luzes, texturas maiores e desfoque de lente. A imagem completa-se em poucos segundos quando paras de mexer; enquanto rodas, fica mais leve. Precisa de um bom computador. Se a placa gráfica não aguentar, a página volta sozinha ao automático. O código próprio deste modo está em `js/realista.js`.

## Ligações diretas

O endereço muda com o que estás a ver, por exemplo `#vias:per:cel` ou `#pares:par:6`. Em **Partilhar > Copiar ligação para esta vista**, a ligação guarda também a posição da câmara.

## Ficheiros

| Caminho | O que é |
|---|---|
| `index.html`, `css/estilo.css` | página e aspeto |
| `js/app.js` | a aplicação: vistas, painéis, treino |
| `js/efeitos.js` | materiais, luz e efeitos |
| `js/materia.js`, `aspeto.js` | tecidos, texturas e relevo fino |
| `js/realista.js` | modo realista |
| `js/dados1.js` a `dados3.js`, `cabeca.js` | fichas das estruturas |
| `js/formas.js`, `ouvido.js`, `nariz.js`, `laringe.js`, `boca.js`, `pescoco.js`, `pterigopalatina.js`, `mastigacao.js` | ouvido, nariz, faringe, laringe, cavidade oral, pescoço, fossa pterigopalatina e mastigação com a ATM, e os ajudantes que os desenham |
| `js/nariz-fichas.js`, `laringe-fichas.js`, `boca-fichas.js`, `pescoco-fichas.js`, `pterigopalatina-fichas.js`, `mastigacao-fichas.js` | fichas do nariz, da faringe, da laringe, da boca, do pescoço, da fossa pterigopalatina e da mastigação |
| `js/latim.js` | nomes em latim da Terminologia Anatomica |
| `js/vias.js`, `tronco.js` | vias, lesões e cortes do tronco |
| `js/geo.js`, `geo2.js` | nervos, vasos, núcleos e vistas |
| `dados/malhas.bin`, `malhas2.bin`, `js/malha.js` | formas 3D comprimidas e o código que as lê |
| `dados/paginas.json` | textos da matéria, uma entrada por página, com código permanente |
| `js/curriculo.js` | cadeiras, anos e aulas: que páginas e estruturas usa cada uma |
| `js/perguntas.js` | perguntas de texto do treino |
| `js/ids.js` | códigos antigos e o código permanente de cada um |
| `js/memoria.js` | revisão espaçada, páginas lidas, migração e cópias |
| `js/fontes.js` | referências, com DOI e PubMed, e a página do livro que descreve cada estrutura |
| `js/casos.js` | casos clínicos do córtex, do diencéfalo e do cerebelo |
| `js/biblioteca.js` | vistas 3D guardadas e respostas trocadas |
| `js/estudo.js` | páginas da Biblioteca e a revisão do Treino |
| `testes.html` | testes dos dados: abre a página e lê o resultado |
| `sw.js`, `manifest.webmanifest` | uso sem internet e instalação |

Se mudares ficheiros, muda também o nome em `CACHE`, no `sw.js`, para apagar as cópias antigas.

## Regras dos dados

- **Códigos.** Cada estrutura, pergunta e página tem um código permanente. Podes mudar o texto, o nome e a ordem à vontade, mas não o código. Se um código tiver mesmo de mudar, junta uma linha em `js/ids.js` (`'antigo':'novo'`) e o histórico passa sozinho. Se a resposta certa de uma pergunta mudar de sentido, dá-lhe um código novo.
- **Juntar uma cadeira.** Acrescenta um bloco a `CADEIRAS`, em `js/curriculo.js`, com o ano, as aulas e os códigos das páginas e estruturas. Pode usar as que já existem, sem as copiar. O código da aula não se pode repetir entre cadeiras.
- **Juntar conteúdo.** Páginas novas em `dados/paginas.json`, estruturas novas em `js/dados*.js`. Junta os códigos a `ferramentas/ids-publicados.json` quando publicares.
- **Mudar a forma dos dados guardados.** Em `js/memoria.js`, sobe `V` e junta um passo a `MIGRA`. A cópia antes da migração é automática.
- **Outros nomes.** Estão em `js/sinonimos.js`. Só entram nomes que as aulas ou as fichas já usam, ou que tenham uma fonte. Os que começam por `~` servem para procurar, mas não aparecem na ficha como sinónimo.
- **Nomes em latim.** Estão em `js/latim.js`, com o número de cada termo na [Terminologia Anatomica, 2.ª edição](https://libraries.dal.ca/Fipat/ta2.html). Só entra um nome depois de o confirmares no documento oficial. Sem termo equivalente, a ficha fica sem latim.
- **Camadas.** Cada peça do modelo pertence a uma camada de `CAMADAS`, em `js/arvore.js`.
- **Melhor corte na RM e TAC.** É calculado a partir da posição da estrutura no modelo. As do ouvido têm uma tabela própria, `IPO`, em `js/app.js`.
- **Perguntas na RM e TAC.** A lista está em `PERG.IMG`, em `js/perguntas.js`: código da estrutura, eixo, posição do corte em mm e um `o` no fim para a janela de osso. Só entram estruturas que se distinguem bem no corte simulado. Confirma sempre a marca na imagem antes de juntar uma.
- **Vistas guardadas.** Ficam em `na3.vistas`, com a ligação, a câmara e o que está isolado, escondido ou transparente. Uma cópia com vistas mal formadas é recusada.
- **Fontes.** Estão em `FON`, em `js/fontes.js`. Só entra uma referência depois de a abrires no PubMed, ou no livro, e de confirmares autores, ano, páginas e DOI. `FPAG` diz em que página do livro está cada estrutura. Uma estrutura sem página aparece na ficha como "Ainda sem fonte". Não apagues esse aviso sem teres a fonte.
- **Casos do córtex, do diencéfalo e do cerebelo.** Estão em `CASOS_R`, em `js/casos.js`. Cada sinal leva a estrutura, o lado e a fonte. A primeira opção é a certa e cada opção errada diz porquê. O código `k` nunca muda. Depois de juntares um caso, abre `testes.html` e vê a lesão no modelo.
- **Revisão adaptativa.** Está em `MEM.plano`, em `js/memoria.js`: primeiro o que foi errado, depois o que está quase a esquecer e, no fim, perguntas novas dos temas com piores resultados.
- **Depois de qualquer mudança**, abre `testes.html`. Têm de passar todos.

A revisão usa o [FSRS-6](https://github.com/open-spaced-repetition/py-fsrs) (licença MIT), com os parâmetros de origem, 90 % de probabilidade de lembrar e um máximo de 3 anos entre revisões. Cada resposta fica registada, por isso o algoritmo pode mudar sem se perder o histórico.

## Bibliotecas

[three.js](https://threejs.org) r128 (licença MIT), carregada de cdnjs e jsDelivr, e o tipo de letra Figtree, do Google Fonts.
