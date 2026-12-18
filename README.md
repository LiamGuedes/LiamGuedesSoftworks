# LiamGuedes · liamguedes.com

> Sou Willian Cunha, engenheiro iOS sênior com nove anos de produção em apps usados por milhões de pessoas. Este repositório é o meu site de portfólio e de serviços freelance, e também uma amostra de como eu trabalho: decisões pequenas, bem justificadas, e nada que o produto não precise.

**Português e inglês · uma página · HTML, CSS e JavaScript puros · zero dependências de build**

---

## Resumo

| | |
|---|---|
| **O que é** | Uma página bilíngue que apresenta meus serviços (apps mobile, web, IA e acessibilidade), os apps em que trabalhei, meu projeto em destaque e minha experiência. |
| **Stack** | HTML semântico, CSS com custom properties e JavaScript vanilla. Sem framework, bundler ou `node_modules`. |
| **Peso** | Cerca de 67 KB de código sem compressão, mais cerca de 50 KB de imagens em WebP. |
| **Design** | Um design system próprio, em camadas: fundações, tema, componentes e efeitos. |
| **Tema** | Grafite Oliva: cinzas frios e um único destaque oliva, com modo escuro e claro. |
| **Acessibilidade** | Todos os pares de texto passam no WCAG 2.1 AA, todo o movimento respeita "reduzir movimento", alvos de toque têm 44 px e a navegação funciona inteira pelo teclado. |
| **Hospedagem** | GitHub Pages com domínio próprio. |

---

## Por que sem framework

É uma página só, com conteúdo que muda pouco. React, Next ou um gerador de site estático trariam build, dependências para manter e JavaScript que o visitante pagaria para baixar, sem resolver nenhum problema real aqui. Escolhi a plataforma: HTML que já chega pronto do servidor, CSS moderno para quase todo o visual e JavaScript só onde há interação de verdade.

Na prática, isso significa:
- nada para atualizar no ano que vem, porque não existe `package.json`;
- primeira pintura rápida, porque o conteúdo está no HTML e não depende de hidratação;
- um deploy que é só um push.

Tenho experiência com React, Flutter e React Native, e uso quando o projeto pede. Aqui, não pedia.

---

## Design system

Organizei o visual como faria num app grande: um design system em camadas, em que cada camada só conhece a anterior.

```
design-system/
├── foundations.css        tipografia, espaço, raios, sombras, movimento, layout
├── themes/
│   ├── grafite.css         paleta base e tokens semânticos de cor
│   └── grafite-oliva.css   destaque oliva + modo claro
├── brand/                  logo em SVG (um caminho, cor por token) e favicon
├── components.css          botão, link, header, seletor de idioma, tags, rodapé
├── effects.css / .js       vidro, borda que brilha, 3D nos cards
├── pixel-waves.js          a animação do hero
├── nav-island.css / .js    navbar em pílula que vira uma ilha ao rolar
├── wa-fab.css / .js        botão flutuante do WhatsApp
├── smooth-scroll.js        scroll com inércia (Lenis, em vendor/)
├── liquid-glass.css / .js  vidro com refração, brilho na borda e toque elástico
├── service-rail.css / .js   os nove serviços em cards que correm sozinhos
├── work-steps.css / .js    etapas de "Como trabalho", uma por vez
├── site-footer.css        rodapé em quatro colunas sobre a água do hero, em oliva
├── service-content.js      textos dos serviços (PT e EN)
└── vendor/                 Lenis 1.3.31, licença MIT
components/
└── service-modal/          janela com animação, usada nos apps em que trabalhei (HTML, CSS e JS próprios)
```

**Por que tokens semânticos.** Os componentes nunca usam uma cor direto. Eles usam `--color-accent`, `--color-text-muted` ou `--color-surface`. É a mesma ideia de um asset catalog com cores nomeadas no iOS. Para chegar nesta paleta, eu testei mais de dez variações (rubi, creme, neon, aurora e nove cores de destaque), e cada troca foi só um arquivo de tema, sem mexer em nenhum componente.

**Por que modo claro e escuro com um atributo.** O modo claro é só um bloco `:root[data-mode="light"]` que redefine os mesmos tokens. Os componentes não sabem em qual modo estão, e é por isso que os dois modos ficam consistentes sem duplicar estilos.

**Por que o logo é uma máscara.** Vetorizei o monograma LG num único caminho SVG e uso ele como `mask-image`, pintado por um token. Assim o mesmo arquivo serve para o modo escuro (oliva) e o claro (oliva escuro, para manter contraste sobre o branco) sem ter duas versões do logo. O favicon faz o mesmo com `prefers-color-scheme`.

**Por que raios pequenos.** A escala de raios vai de 4 a 14 px, com 8 px para botões e controles. Cantos grandes e cápsulas deixam a interface com cara de brinquedo, e eu queria algo mais sóbrio e profissional. As maquetes de iPhone e os ícones dos apps mantêm o formato real, porque ali o raio é do objeto, não do sistema.

A documentação viva fica em [`design-system/index.html`](design-system/index.html): as amostras de cor são lidas dos tokens do tema ativo, então a documentação nunca fica desatualizada.

---

## A paleta: Grafite Oliva

| Papel | Cor |
|---|---|
| Fundo escuro | `#17191E` e `#1F2228` |
| Superfícies e cinzas | `#6B6F77`, `#BFC2C7` e `#E7E8EA` |
| Texto | `#FFFFFF` no escuro e `#1F2228` no claro |
| Destaque | Oliva `#A4AD5E` |

Escolhi uma base neutra para o conteúdo e os apps aparecerem mais do que a moldura, e **um único destaque**, usado com parcimônia em botões, links, bordas e brilhos. O oliva foi a cor que melhor conversou com os cinzas frios sem competir com os ícones coloridos dos apps.

Cada par de texto e fundo foi verificado no contraste. Onde o oliva puro não alcança 4,5:1 (texto sobre branco, por exemplo), o tema usa um tom mais escuro da mesma cor, como `#697046` e `#3F4327`, em vez de abrir mão da acessibilidade.

---

## O hero animado

O hero é um campo de alguns milhares de círculos desenhados em `<canvas>`, que se curvam em ondas ao redor do título e se afastam do cursor.

As escolhas de performance:
- **Sprites em vez de `arc()`.** Cada cor da paleta vira um círculo pré-renderizado num canvas fora da tela, e cada ponto é desenhado com `drawImage`, que custa bem menos que montar um caminho por ponto.
- **Pausa quando ninguém vê.** Um `IntersectionObserver` para o loop quando o hero sai da tela, e o `visibilitychange` para quando a aba fica em segundo plano.
- **Entrada do hero sem esperar o JavaScript.** O título e o subtítulo só se movem na entrada (sem fade), e o resto aparece com fade por animação CSS. Um fade no maior texto da tela adia o LCP até ele terminar. Com isso o LCP foi de 3,8 s para 1,3 s no mobile do Lighthouse.
- **Qualidade adaptativa.** Se o desenho do campo de pontos passa de 7 ms por quadro em média, ele reduz a quantidade de pontos (até 1,9 vez menos). Aparelhos com 4 núcleos ou menos já começam com menos pontos. No meu teste, o hero no modo claro foi de 25 para 60 quadros por segundo.
- **Limites:** cerca de 40 quadros por segundo e densidade de pixel limitada a 2x, para telas Retina não multiplicarem o custo à toa.
- **As cores vêm do tema.** O script lê o token `--wave-colors`, então trocar de modo recolore as ondas sem tocar no JavaScript.
- **Centro calmo:** a energia das ondas cai perto do título, e uma camada suave por trás mantém o texto legível.

Com "reduzir movimento" ativo, o hero desenha um único quadro parado.

---

## Efeitos

Quis uma interface com profundidade, inspirada na sensação de material da Apple, sem virar um parque de diversões.

- **Botões de vidro:** fundo oliva translúcido com `backdrop-filter`, borda fina, um brilho de 1 px no topo e um reflexo que atravessa o botão no hover.
- **Borda que brilha:** um `conic-gradient` com o ângulo registrado via `@property`, o que permite animar o ângulo só com CSS, sem JavaScript.
- **3D nos cards:** a inclinação segue o ponteiro, com profundidade por `translateZ`. Só liga com mouse ou trackpad (`pointer: fine`), nunca no toque, onde atrapalharia a rolagem.
- **Todos os cards inclinam.** Serviços, números, experiência, formação, projetos, "Como trabalho", contato e os ícones dos apps usam `fx-tilt`. Os chips da faixa de stack também. O card de "Como trabalho" fica por baixo do texto, então ele segue o ponteiro por posição (`data-fx-zone`) e o texto da etapa gira junto (`data-fx-with`). No carrossel de projetos a inclinação para enquanto você arrasta.
- **Brilho sem corte.** Faixas que rolam na horizontal cortam tudo que passa da borda, inclusive a sombra. Por isso o carrossel e a faixa de serviços têm uma folga vertical grande, compensada por margem negativa, para o brilho esmaecer por inteiro.
- **Tipografia.** Títulos e números grandes usam Bricolage Grotesque, e o texto usa a pilha do sistema com Inter de reserva. As duas ficam hospedadas em `fonts/` (só o subconjunto latino, que cobre o PT-BR), sem pedir nada ao Google Fonts, que bloqueava a primeira pintura. Pareei uma fonte de personalidade com uma neutra, para o título ter cara própria sem cansar na leitura. Os títulos usam `text-wrap: balance`, o que evita palavra sozinha na última linha.
- **Scroll:** a história fixa com o iPhone e o navegador, as palavras que acendem e a contagem dos números são variáveis CSS atualizadas dentro de um único `requestAnimationFrame` por rolagem.

Todos os efeitos ficam estáticos com `prefers-reduced-motion`.

---

## Acessibilidade

Acessibilidade é parte do meu trabalho no iOS, com VoiceOver, Dynamic Type e WCAG, e aqui segui o mesmo padrão:

- contraste AA verificado em todos os pares de texto, nos dois modos;
- HTML semântico com landmarks, títulos em ordem e um link "pular para o conteúdo";
- foco visível em todos os controles e navegação completa pelo teclado, incluindo a fileira de serviços;
- alvos de toque de no mínimo 44 px, como pede a Apple;
- ilustrações decorativas com `aria-hidden` e textos alternativos onde a imagem tem significado;
- nenhuma informação transmitida só por cor ou só por movimento.

---

## A ordem das seções

A página conta uma história em ordem, e cada seção termina preparando a próxima:

1. **Hero**: a promessa, apps que as pessoas gostam de usar.
2. **Serviços**: o que eu faço, em cards que correm devagar e param ao passar o mouse.
3. **Apps em que trabalhei**: para quem eu já fiz, com milhões de usuários.
4. **Experiência**: os números e a trajetória por trás desses apps.
5. **Projeto em destaque**: trabalho entregue de verdade, com o Atelier Mareh.
6. **Como trabalho**: uma alternância entre Consultor e Colaborador, com as etapas passando uma por uma.
7. **Contato**: o convite para conversar.

Os links da navbar seguem essa ordem. Não existe mais uma seção separada só com uma frase nem uma galeria que repete os serviços.

## Bilíngue sem biblioteca

O português fica direto no HTML, com `data-i18n` em cada texto traduzível. Assim, quem chega sem JavaScript, e também os buscadores, recebem a página completa. O inglês fica num objeto em `i18n.js`, e um seletor PT/EN troca os textos e o `lang` do documento na hora. O link do WhatsApp já abre com uma mensagem no idioma escolhido.

---

## Estrutura

```
index.html              a página
i18n.js                 traduções e troca de idioma
css/site.css            layout das seções e ilustrações (só tokens)
css/site-theme.css      ajustes da página para o tema e o modo claro/escuro
design-system/          fundações, temas, componentes e efeitos
img/                    ícones dos apps em que trabalhei (WebP)
CNAME · robots.txt · sitemap.xml · .nojekyll
```

---

## Sobre os apps citados

Os ícones de Itaú, iti, Itaú Empresas, Domino's e Porto aparecem porque trabalhei nesses apps como engenheiro. As marcas pertencem aos seus donos, e o site não contém nenhuma informação confidencial desses projetos.

---

**Willian Cunha · LiamGuedes**
[liamguedes.com](https://liamguedes.com) · [LinkedIn](https://www.linkedin.com/in/liamguedes) · [GitHub](https://github.com/LiamGuedes) · liam.guedes.cunha@gmail.com

## Formação e tecnologias

A seção `#formacao` lista Fatec, FIA (duas pós, cada uma em um card), EBAC e o certificado de inglês da EF (B2, conforme o certificado). Logo abaixo, a faixa de tecnologias passa continuamente (`.stackband`, CSS puro; pausa com o mouse e fica estática com movimento reduzido). O botão do WhatsApp fica fixo no canto inferior direito (`.wa-fab.lq` precisa de `position:fixed`, porque o `.lq` do liquid-glass define `relative`).

A seção de projetos agora é um carrossel (ver `design-system/README.md`). A navbar ganhou o item "Formação".

## Camada v2: o que ela acrescenta

Os arquivos `css/v2.css` e `design-system/v2.js` carregam por último e guardam tudo o que é desta camada, para ficar fácil de achar e de remover.

- **Modo claro próprio.** Fundo linho esverdeado, tinta verde-escura e ondas em olive, no lugar do escuro invertido.
- **Ícones de duas camadas.** Cada ícone de serviço ganha uma camada de cor deslocada atrás do traço.
- **Progresso na navbar.** Uma linha fina em olive que cresce com a rolagem.
- **Estados nos modais.** Indicador enquanto carrega, aviso com "Tentar de novo" se a janela não abrir, e a inicial do nome no lugar de uma imagem que falhou.
- **Tema lembrado.** O tema escolhido fica em `localStorage` (`lg.mode`), como o idioma já ficava.
- **Easter egg.** Cinco cliques rápidos no logo soltam confete.
- **iOS Interview Challenges** é um projeto de educação e fica no carrossel de Projetos.
- **3D sob o reveal.** Cards que também entram com `.rv` tinham a inclinação cancelada por `.rv.in { transform: none }`. A regra `.js .rv.in.fx-tilt.is-active` em `effects.css` devolve a inclinação.
