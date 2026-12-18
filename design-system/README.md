# LiamGuedes Design System

O site consome tudo daqui. Abra `index.html` nesta pasta para ver a documentação viva com os modos claro e escuro.

## Ordem de carregamento

```html
<link rel="stylesheet" href="design-system/foundations.css">
<link rel="stylesheet" href="design-system/themes/grafite.css">
<link rel="stylesheet" href="design-system/themes/grafite-oliva.css">
<link rel="stylesheet" href="design-system/components.css">
<link rel="stylesheet" href="css/site.css">           <!-- layout da página -->
<link rel="stylesheet" href="design-system/effects.css">
<link rel="stylesheet" href="css/site-theme.css">     <!-- ajustes da página -->
<link rel="stylesheet" href="design-system/nav-island.css">
<link rel="stylesheet" href="design-system/wa-fab.css">
<link rel="stylesheet" href="design-system/liquid-glass.css">
<link rel="stylesheet" href="design-system/service-rail.css">
<link rel="stylesheet" href="design-system/work-steps.css">
<link rel="stylesheet" href="design-system/vendor/lenis.css">
<script src="design-system/effects.js" defer></script>
<script src="design-system/pixel-waves.js" defer></script>
<script src="design-system/nav-island.js" defer></script>
<script src="design-system/wa-fab.js" defer></script>
<script src="design-system/liquid-glass.js" defer></script>
<script src="design-system/service-content.js" defer></script>
<script src="design-system/service-rail.js" defer></script>
<script src="design-system/work-steps.js" defer></script>
<script src="design-system/vendor/lenis.min.js" defer></script>
<script src="design-system/smooth-scroll.js" defer></script>
```

## Marca (`brand/`)

- `logo.svg`: o monograma LG, um único caminho vetorial em `currentColor`.
- `favicon.svg`: o mesmo desenho, oliva escuro em sistemas claros e oliva em sistemas escuros.
- Uso no HTML: `<i aria-hidden="true">` dentro de `.logo`, ou qualquer elemento com `.logo-mark`. A cor vem de `--color-accent-strong` e pode ser trocada com `--logo-color`.
- Derivados em `img/`: `apple-touch-icon.png` (180 px) e `og-image.png` (1200 × 630).

## Fundações (`foundations.css`)

- **Tipografia:** `--font-sans`, `--font-display` (Bricolage Grotesque, em `fonts/`), `--text-xs` a `--text-xl`, `--text-display-sm`, `--text-display-lg`, pesos, entrelinha e tracking.
- **Espaço:** `--space-1` (4px) a `--space-8` (64px), além de `--space-section`.
- **Raios:** `--radius-xs` (4px), `--radius-sm` (6px), `--radius-md` (8px), `--radius-lg` (12px), `--radius-xl` (14px) e `--radius-control` (8px, botões e controles).
- **Sombras:** `--shadow-1`, `--shadow-2`, `--shadow-3` e `--shadow-float`.
- **Movimento:** `--ease-out`, `--duration-fast`, `--duration-base` e `--duration-slow`.
- **Layout e acessibilidade:** `--layout-max`, `--layout-gutter` e `--touch-target` (44px).
- **Estilos base:** reset, foco visível, `.wrap`, `.sr` e `.skip`.

## Temas (`themes/`)

Cada tema define só tokens de cor semânticos. Por isso dá para trocar a paleta sem tocar nos componentes.

| Token | Uso |
|---|---|
| `--color-bg`, `--color-surface`, `--color-surface-alt`, `--color-surface-highlight` | Fundos de página, cards, seções alternadas e destaque |
| `--color-text`, `--color-text-secondary`, `--color-text-muted`, `--color-text-faint` | Texto principal, secundário, apoio e inativo |
| `--color-border`, `--color-control`, `--color-control-hover` | Bordas e controles |
| `--color-accent`, `--color-accent-strong`, `--color-accent-soft`, `--color-on-accent` | Cor da marca, hover, fundo suave e texto sobre a cor da marca |
| `--color-bg-inverse`, `--color-surface-inverse`, `--color-text-inverse`, `--color-text-inverse-muted`, `--color-accent-on-dark` | Seções escuras |

- **Grafite:** `#FFFFFF`, `#E7E8EA`, `#BFC2C7`, `#6B6F77` e `#1F2228` (fundo escuro `#17191E`).
- **Oliva (destaque):** `#A4AD5E`, com `#E3E7C4` para texto de botão no escuro e `#697046` / `#3F4327` no claro.
- **Modo claro:** `<html data-mode="light">` troca os tokens para fundo branco e texto grafite.

## Efeitos

- `.fx-btn`: botão de vidro oliva com brilho e reflexo no hover.
- `.fx-neon`: luz que corre pela borda dos cards.
- `.fx-tilt` (com `effects.js`): inclinação 3D seguindo o mouse. Com `data-fx-zone`, o card segue o ponteiro por posição, para cards que ficam por baixo de outro conteúdo. `.is-active` acende a borda como o hover.
- `.fx-tilt` sob `.rv`: a regra `.js .rv.in.fx-tilt.is-active` (effects.css) mantém a inclinação em cards que também entram na rolagem.
- `.fx-glass`, `.fx-glow-text`, `.fx-ambient`: vidro, título em degradê e brilho de fundo.
- `canvas.fx-waves` (com `pixel-waves.js`): ondas de círculos; as cores vêm do token `--wave-colors`.

Todos os pares de texto e fundo passam no WCAG AA (contraste de 4,5:1 ou mais).

## Componentes (`components.css`)

| Classe | Componente |
|---|---|
| `h2`, `.sub` | Título de seção e subtítulo |
| `.eyebrow` | Linha curta acima do título |
| `.pill`, `.pill.sm` | Botão principal |
| `.lnk` | Link com seta |
| `.ctas` | Grupo de ações |
| `header .bar`, `.logo`, `nav`, `.tools` | Cabeçalho |
| `.lang` | Seletor de idioma (`aria-pressed`) |
| `.seg` + `.seg-thumb` | Alternância entre visões (`aria-selected` ou `aria-pressed`; `--at` é o índice, `--seg-n` a quantidade) |
| `.nav2` | Controles anterior e próximo de carrossel |
| `.tag` | Etiqueta |
| `footer` | Rodapé |
| `.rv`, `.h-in` | Animações de entrada (desligadas com "reduzir movimento") |

## Navbar em ilha (`nav-island.css` / `.js`)

No topo, a navegação é uma pílula de vidro flutuante. Depois da primeira tela, ela encolhe para uma ilha preta, como a Dynamic Island do iPhone, com o logo e o nome da seção em que você está. A largura da ilha acompanha o texto, então ela muda de tamanho a cada seção. Passar o mouse, focar pelo teclado ou tocar abre a navegação completa de novo. No celular, ela abre como um cartão com os links. Esc fecha, a seção atual recebe `aria-current` e, com movimento reduzido, as molas são desligadas.

```html
<header class="nav-island"><div class="ni-shell">
  <div class="wrap bar">…logo, nav, ferramentas…</div>
  <button type="button" class="ni-compact" aria-expanded="false" aria-label="Abrir navegação">
    <span class="logo-mark" aria-hidden="true"></span><span class="ni-label" aria-hidden="true"></span><span class="ni-dot" aria-hidden="true"></span>
  </button>
</div></header>
```

## Botão flutuante do WhatsApp (`wa-fab.css` / `.js`)

Um botão de vidro oliva fixo no canto inferior direito, com o ícone do WhatsApp em SVG (Simple Icons, CC0) e a cor por token. Ao passar o mouse ou focar pelo teclado, o texto "Conversar no WhatsApp" desliza para fora. A mensagem já vem preenchida e acompanha o idioma da página. Ele respeita a área segura do iPhone e entra com uma mola depois que a página carrega. O rodapé ganha um espaço extra para que o botão nunca cubra a última linha.

## Scroll suave (`smooth-scroll.js`)

Uso o Lenis (MIT, em `vendor/`) para dar inércia à rolagem com mouse e trackpad. No toque, o scroll continua sendo o nativo do iOS e do Android, porque nada é mais fluido que ele. Teclado, barra de rolagem e busca na página seguem nativos. Links internos deslizam até a seção e depois movem o foco para ela, para quem navega por teclado ou leitor de tela. Com movimento reduzido o Lenis nem é carregado.

## Onda no hero (`pixel-waves.js`)

Clicar no fundo do hero ou em um dos botões dele joga uma pedra na água: uma onda sai do ponto do clique e empurra os pontos, que acendem enquanto ela passa e somem aos poucos. Pelo teclado, Enter ou espaço num botão do hero soltam a onda a partir do centro do botão. Qualquer parte da página pode pedir uma onda com `document.dispatchEvent(new CustomEvent('lg:ripple', { detail: { x, y } }))`. Passar o mouse, ou arrastar o dedo, deixa um rastro de ondas pequenas, como encostar na água. O campo tem cerca de 11 mil pontos, e tudo que depende só da posição de cada ponto é calculado uma vez, quando a tela muda de tamanho. Assim, cada quadro só calcula o que se move. Com movimento reduzido, não há onda.

## Modo claro e escuro (`.mode-btn`)

Um botão redondo na navbar, com uma lua no modo escuro e um sol no claro. Os ícones trocam com um giro curto, e o rótulo para leitores de tela diz a ação ("Ativar modo claro") no idioma da página. No modo claro, a ilha da navbar mantém o vidro claro em vez de ficar preta.

## Chamada de disponibilidade (`.avail`)

Um link discreto acima do título do hero, com um ponto oliva pulsando, que leva até o contato. Ao passar o mouse, ele ganha o mesmo brilho dos botões.

## Liquid glass (`liquid-glass.css` / `.js`)

Basta adicionar a classe `.lq` a um controle. Ele ganha um corpo de vidro fosco, um brilho interno no topo, uma borda que acende onde o ponteiro está e um toque elástico ao pressionar. Uso nos botões principais, no botão do WhatsApp, na navbar e no botão de sol e lua.

No Chrome e no Edge, o fundo também é refratado nas bordas por uma lente em SVG: um mapa de deslocamento gerado em canvas, no formato de squircle, aplicado com `backdrop-filter: url(#lq-lens)`. Safari e Firefox não aceitam `url()` nesse filtro, então mostram a versão fosca, que continua bonita. O texto mantém as cores dos botões, então o contraste AA não muda. Quem pede menos transparência no sistema recebe superfícies sólidas, e com movimento reduzido o toque elástico é desligado.

### Botões em cápsula e vidro verde

Os botões usam `--radius-button` (cápsula, no estilo da Apple), enquanto cartões e superfícies continuam na escala de raios pequenos. O vidro do `.lq` tem um leve tom oliva por cima da cor de cada controle, com a borda e o brilho também puxando para o verde, e foi ajustado separadamente para o modo claro e o escuro. O texto dos botões mantém contraste AA nos dois.

### Abertura da página

A página sempre abre no topo, no hero: a restauração de rolagem do navegador está desligada, um `#âncora` no endereço é ignorado ao carregar e o scroll suave também começa do zero.


## Serviços em cards (`service-rail.css` / `.js`)

Cada um dos nove serviços tem o seu card, com ícone, título, texto e tags. Os cards correm devagar da direita para a esquerda, sem fim. A fileira para quando o mouse passa por cima, quando o foco do teclado entra nela e quando o dedo toca. Com movimento reduzido, a fileira não corre sozinha e dá para arrastar ou rolar.

A fileira tem duas cópias dos cards. O ponto de recomeço é medido pela distância entre a primeira cópia e a segunda, então não há salto, e as duas cópias têm o mesmo efeito de hover e inclinação.

Os cards usam o mesmo efeito dos outros cards da página: a borda `fx-neon` e a inclinação 3D `fx-tilt` com reflexo (`effects.css`). Quem recebe o ponteiro é uma caixa externa que não se mexe, e só o card dentro dela gira, então não pisca. No toque, nada inclina.

Os textos, em português e em inglês, ficam em `design-system/service-content.js`. Para mudar um serviço, é só editar esse arquivo.

```html
<section class="rail" id="servicos" aria-labelledby="h-rail">
  <div class="wrap head"><div><h2 id="h-rail">…</h2><p class="sub">…</p></div></div>
  <div class="rl" data-rail role="region"><ul class="rl-track"></ul></div>
</section>
```

## Componente: janela com animação (`components/service-modal/`)

Guardei a janela que cresce a partir de um elemento e volta para ele ao fechar. A página usa essa janela na seção "Apps em que trabalhei": cada app abre uma janela com o que eu fiz. Cada modal lista os fluxos em que trabalhei e os números, sem botão de WhatsApp. Os textos (PT e EN) ficam em `design-system/apps-content.js` e o clique é ligado em `design-system/apps-modal.js`. Na Experiência, cada empresa tem o logo e as bolinhas dos apps (`.bub`). O HTML, o CSS e o JS são separados, e `LGModal.open({ from, art, data })` abre a janela a partir de qualquer elemento. O `service-modal.js` carrega o HTML com `fetch`, então precisa de http(s). O arquivo `service-modal.html` mostra uma amostra quando aberto por um servidor.

## Rolagem fluida

O Lenis cuida da rolagem em toda a página, inclusive sobre a fileira de serviços. Antes eu tinha deixado a fileira fora do Lenis, e isso fazia o scroll vertical brigar com a rolagem suave sempre que o mouse estava sobre ela. As bordas neon só giram enquanto o card está com o mouse ou o foco em cima, e a inclinação 3D só cria camadas durante o toque do mouse. Assim uma página com vinte cards continua leve para rolar.

## Vidro neutro e emendas entre seções

O liquid glass agora é transparente, no estilo da Apple, com brilho nas bordas. O verde fica só nos elementos em que você clica (`a.lq` e `button.lq`) e no indicador de seleção. As seções com fundo próprio entram e saem em degradê, e as camadas do hero somem aos poucos no fim, então nenhuma seção começa numa linha marcada.

## Efeitos novos

- `design-system/scroll-in.js`: elementos com `[data-slide]` entram da esquerda aos poucos, conforme a rolagem (usa a propriedade `translate`, então não briga com a inclinação 3D). Usado nos cards da Experiência.
- As modais dos apps mostram resumo, os fluxos como tags, os números e a bandeira do país (`apps-content.js`, campo `c`).
- A faixa de tecnologias usa ícones SVG inline (cor do tema, via `fill`). Faltam ícones para SwiftUI, Objective-C, XCTest e React Native.

## Carrossel de projetos (`#projetos`)

`design-system/projects-carousel.js` + estilos `.pj-*` em `css/site.css`. É uma trilha com `scroll-snap` nativo (toque, trackpad e teclado) com arrastar com o mouse, botões, pontos e setas do teclado. Cada slide cresce e clareia conforme chega à frente (`--a`) e se desloca um pouco (`--o`). No primeiro slide, a moldura de navegador alterna prints reais do Atelier Mareh (`img/mareh-*.webp`). O segundo slide é "Em breve / O seu projeto" e leva ao contato. Para adicionar um projeto, copie um `li.pj-slide`, e acrescente um `.pj-dot` e o texto em `i18n.js`. Com movimento reduzido, não há escala, paralaxe nem troca automática de prints. As cores usam os tokens do tema, então funcionam no modo claro e no escuro.

## Como trabalho (`work-steps.css` / `.js`)

O `.seg` alterna entre Consultor e Colaborador, e cada lado tem a sua linha do tempo. As etapas passam uma por uma: a linha depois da etapa atual é o relógio (6 s), e quando ela enche a próxima etapa abre. Só roda com a seção na tela, espera enquanto o mouse está sobre as etapas ou os detalhes e para na última. Escolher uma etapa, ou usar anterior e próximo, pausa. O botão de reproduzir continua.

Todos os detalhes ocupam a mesma célula do grid, então a página não pula quando a etapa muda. No celular, os números ficam em linha e os detalhes embaixo. Com movimento reduzido, nada roda sozinho. Sem JavaScript, todas as etapas aparecem em lista.

Os textos em português ficam em `index.html` e os em inglês em `i18n.js`: `p1` a `p7` para Consultor e `k1` a `k6` para Colaborador (`t` título, `p` texto, `c` e `d` os detalhes). Ao adicionar uma etapa, atualize `--i` no `li` e `--n` no `.ws-stage`.

## Rodapé do site (`site-footer.css`)

O `.ft` tem quatro colunas (marca, links rápidos, contato e redes sociais) e a assinatura, sobre a mesma água do hero, só em oliva. Quem desenha é o `pixel-waves.js`: o atributo `data-fit` no canvas ajusta as ondas a uma caixa larga e baixa e deixa o meio calmo para o texto. As cores saem de `--wave-colors`, redefinido no próprio `.ft` para o modo escuro e o claro. O mouse e o clique mexem na água, como no hero.

Os textos em português ficam em `index.html` e os em inglês em `i18n.js` (chaves `ft…` e `foot`).
