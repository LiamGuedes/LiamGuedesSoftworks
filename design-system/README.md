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
<link rel="stylesheet" href="design-system/vendor/lenis.css">
<script src="design-system/effects.js" defer></script>
<script src="design-system/pixel-waves.js" defer></script>
<script src="design-system/nav-island.js" defer></script>
<script src="design-system/wa-fab.js" defer></script>
<script src="design-system/liquid-glass.js" defer></script>
<script src="design-system/vendor/lenis.min.js" defer></script>
<script src="design-system/smooth-scroll.js" defer></script>
```

## Marca (`brand/`)

- `logo.svg`: o monograma LG, um único caminho vetorial em `currentColor`.
- `favicon.svg`: o mesmo desenho, oliva escuro em sistemas claros e oliva em sistemas escuros.
- Uso no HTML: `<i aria-hidden="true">` dentro de `.logo`, ou qualquer elemento com `.logo-mark`. A cor vem de `--color-accent-strong` e pode ser trocada com `--logo-color`.
- Derivados em `img/`: `apple-touch-icon.png` (180 px) e `og-image.png` (1200 × 630).

## Fundações (`foundations.css`)

- **Tipografia:** `--font-sans`, `--text-xs` a `--text-xl`, `--text-display-sm`, `--text-display-lg`, pesos, entrelinha e tracking.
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
- `.fx-tilt` (com `effects.js`): inclinação 3D seguindo o mouse.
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

Uso o Lenis (MIT, em `vendor/`) para dar inércia à rolagem com mouse e trackpad. No toque, o scroll continua sendo o nativo do iOS e do Android, porque nada é mais fluido que ele. Teclado, barra de rolagem e busca na página seguem nativos. Links internos deslizam até a seção e depois movem o foco para ela, para quem navega por teclado ou leitor de tela. A galeria horizontal de serviços fica de fora, e com movimento reduzido o Lenis nem é carregado.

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

