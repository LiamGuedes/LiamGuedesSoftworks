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
<script src="design-system/effects.js" defer></script>
<script src="design-system/pixel-waves.js" defer></script>
```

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
