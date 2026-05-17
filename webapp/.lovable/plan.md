## Objetivo

No mobile (`< lg`, ou seja `< 1024px`), transformar a home em um layout vertical que reproduz a imagem de referência:

- Topo: ícone de configurações (esquerda), título "AETHER" (centro), sino com indicador (direita).
- Tabs abaixo: `FEED` · `ARQ. REC.` · `ANÁLISES` com indicador na aba ativa.
- Conteúdo: mostra apenas a seção da aba selecionada, ocupando toda a tela, com scroll interno.
- Rodapé fixo: barra de navegação com 5 ícones (Home, Conexões, "+" central destacado, Pastas, IA).
- Desktop (`lg+`) permanece exatamente como está hoje.

## Mudanças

### 1. `src/components/aether/MobileShell.tsx` (novo)
Componente que só renderiza no mobile. Estrutura:
- `header` compacto com botão Settings (esquerda, glass), `AETHER` espaçado centralizado com a linha de glow embaixo, botão Bell com dot pulsante (direita).
- Barra de `tabs` com 3 opções controladas por `useState<'feed'|'files'|'analytics'>`. Aba ativa em branco com underline gradiente cyan; inativas em `text-[#BBFFFF]/55`.
- Área de conteúdo `flex-1 overflow-y-auto` que renderiza:
  - `feed` → `<InsightsFeed />`
  - `files` → `<RecentFiles />` (variante grid 2 colunas no mobile)
  - `analytics` → `<AnalyticsCard />`
- `BottomNav` fixo: 5 ícones com `Home`, `Share2`, botão central `Plus` em círculo com borda neon, `FolderOpen`, `Bot`. Item ativo (Home) com cor `#00FFFF` e leve glow + barrinha embaixo.

### 2. `src/routes/index.tsx`
- Substituir o layout atual por:
  - `hidden lg:flex` envolvendo o layout desktop atual (sem mudar nada dele).
  - `lg:hidden` renderizando `<MobileShell />` com `h-screen overflow-hidden flex flex-col`.

### 3. `src/components/aether/InsightsFeed.tsx`
- Sem mudanças estruturais. Apenas garantir que funciona dentro de um container `flex-1 min-h-0` (já funciona). Remover o título "INSIGHTS" interno quando renderizado dentro do MobileShell? **Não**: manter como está; o título do mobile vem das tabs. Para isso, aceitar prop opcional `hideHeader?: boolean` e ocultar o header interno quando true.

### 4. `src/components/aether/RecentFiles.tsx`
- Aceitar prop `dense?: boolean`. Quando true (usado no mobile): grid `grid-cols-2`, sem o "Ver todos" no header (mover para a tab), sem a barra decorativa final.

### 5. `src/components/aether/AnalyticsCard.tsx`
- Funciona em mobile sem mudanças; ajustar `grid-cols-3` para `grid-cols-3` mantido (cabe), reduzir paddings se necessário via classes responsivas (`p-4 lg:p-5`).

## Detalhes visuais do mobile (referência)

- Fundo preto puro com glow azul radial no topo (já vem do body).
- Tabs: container com `border-b border-[#00AAFF]/15`, cada tab `flex-1 text-center py-3 text-[11px] tracking-[0.25em] uppercase`. Underline ativo: `h-[2px] w-10 mx-auto bg-gradient-to-r from-[#0044FF] to-[#00FFFF] shadow-[0_0_8px_#00FFFF]`.
- Bottom nav: `fixed bottom-0 inset-x-0` com `glass-panel` topo arredondado, altura ~72px, 5 colunas. Botão central `Plus` em círculo 44px com borda neon dupla. Safe-area inset bottom respeitado.
- Header AETHER: fonte `Space Grotesk` light, tracking `0.5em`, tamanho `text-[26px]`, com a linha gradient cyan logo abaixo (sem search bar no mobile — a busca aparece só no desktop).

## Resultado

- Desktop: nada muda.
- Mobile (< 1024px): tela única com header + tabs + conteúdo scrollável + bottom nav, espelhando a imagem enviada.
