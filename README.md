# NeuroAnatomy 3

Versão 1.0

Modelo 3D interativo para estudar neuroanatomia no navegador, em português de Portugal: cabeça para dissecar por camadas, vias da medula, tronco cerebral, pares cranianos, fibras brancas, encéfalo, via ótica, olho e ouvido. Tem RM e TAC simuladas, artérias e AVC, percurso do LCR, reflexos passo a passo, casos clínicos, exame dos pares cranianos, quiz com revisão espaçada e simulação de exame. Na aba Anki crias cartões a partir do modelo, exportas para o Anki ou revês na própria página. A página abre num menu inicial. O separador Hoje mostra o que fazer hoje e o teu progresso.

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
| `js/vias.js`, `tronco.js` | vias, lesões e cortes do tronco |
| `js/geo.js`, `geo2.js` | nervos, vasos, núcleos e vistas |
| `dados/malhas.bin`, `malhas2.bin`, `js/malha.js` | formas 3D comprimidas e o código que as lê |
| `dados/aulas.json` | textos da matéria |
| `sw.js`, `manifest.webmanifest` | uso sem internet e instalação |

Se mudares ficheiros, muda também o nome em `CACHE`, no `sw.js`, para apagar as cópias antigas.

## Bibliotecas

[three.js](https://threejs.org) r128 (licença MIT), carregada de cdnjs e jsDelivr, e o tipo de letra Figtree, do Google Fonts.
