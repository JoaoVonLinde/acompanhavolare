# Design System Volare

Referência para as próximas etapas do Diário Terapêutico Digital. Consulte os exemplos interativos em `/design-system` e mantenha os padrões deste documento ao criar novas interfaces.

## Identidade e paleta

A assinatura tipográfica provisória é implementada por `VolareBrand`. Use-a em azul sobre superfície clara ou em branco sobre o fundo primário. A página de login demonstra a aplicação da assinatura em azul.

| Cor              | Token      | Hex       | Uso                                  |
| ---------------- | ---------- | --------- | ------------------------------------ |
| Volare Off-white | `offwhite` | `#F7F6F2` | Fundo padrão                         |
| Volare Navy      | `navy`     | `#1A3755` | Marca e ação principal               |
| Volare Sage      | `sage`     | `#8FC3A6` | Destaque em superfícies e gráficos   |
| Volare Sand      | `sand`     | `#DAD6CD` | Divisórias e contornos de superfície |
| White            | `white`    | `#FFFFFF` | Superfície e texto sobre navy        |

As variações incluem `navy-deep`, `navy-soft`, `sage-deep`, `sage-soft`, `sand-deep` e `sand-soft`. Branco e off-white formam a escala de superfícies claras.

### Tokens semânticos

| Família           | Tokens e orientação                                                                                                                     |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| Estrutura         | `background` e `foreground` para a página. `surface` e `surface-secondary` separam grupos.                                              |
| Ações             | `primary` com `primary-foreground`. `secondary` com `secondary-foreground`.                                                             |
| Ênfase            | `accent` com `accent-foreground`. `muted` com `muted-foreground`.                                                                       |
| Limites           | `border` para divisões, `input` para contornos de campos e `ring` para foco.                                                            |
| Feedback          | `success`, `warning`, `error` e `information` com suas superfícies de mesmo nome e sufixo `-surface`. `destructive` referencia `error`. |
| Indisponibilidade | `disabled` com `disabled-foreground` e o atributo desabilitado do controle.                                                             |
| Navegação         | `sidebar` e a família de texto, destaque, borda e foco `sidebar-*`.                                                                     |
| shadcn/ui         | `card` e `popover` seguem `surface` e têm seus pares de texto.                                                                          |

Os valores oficiais ficam em `src/app/globals.css`. O bloco `@theme inline` os expõe em utilitários Tailwind 4 como `bg-surface` e `text-success`. Use a cor semântica adequada ao contexto. Escreva o significado dos estados e preserve um foco visível em cada controle.

## Tipografia

Fraunces e Plus Jakarta Sans são fontes variáveis hospedadas no projeto e configuradas com `next/font/local`. Os arquivos de licença OFL acompanham as fontes em `src/app/fonts`.

| Papel                | Classe ou padrão                     | Tamanho / peso / entrelinha                |
| -------------------- | ------------------------------------ | ------------------------------------------ |
| Título institucional | `font-heading text-display`          | 40–88 px / 500 / 1 / tracking −0,045 em    |
| Título editorial     | `font-heading text-editorial`        | 30–44 px / 500 / 1,12 / tracking −0,035 em |
| Título de interface  | `text-xl leading-snug font-semibold` | 20 px / 600 / 1,375                        |
| Corpo                | `text-base leading-relaxed`          | 16 px / 400 / 1,625                        |
| Controles e tabelas  | `text-sm`                            | 14 px / 400 a 600 / 1,43                   |
| Metadados            | `text-xs`                            | 12 px / 500 a 700 / 1,33                   |

Use números tabulares em datas, paginação e indicadores. Mantenha a hierarquia semântica de títulos.

## Espaçamentos, bordas e sombras

A unidade Tailwind é 4 px. Use 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80 e 96 px. Use 12 a 24 px dentro das superfícies e pelo menos 32 px entre grupos editoriais.

| Elemento                                               | Raio                                |
| ------------------------------------------------------ | ----------------------------------- |
| Detalhes e badges                                      | 4 a 6 px                            |
| Botões e campos                                        | 6 a 8 px                            |
| Cards e agrupamentos                                   | 8 a 12 px                           |
| Modais                                                 | 12 px                               |
| Avatares, controles deslizantes e trilhas de progresso | Circular quando adequado ao formato |

Use `shadow-raised` em cards em destaque, `shadow-float` em menus, tooltips e popovers e `shadow-overlay` em modais e painéis. As bordas e superfícies são a principal indicação de hierarquia.

## Componentes

| Grupo               | Componentes                                                                    |
| ------------------- | ------------------------------------------------------------------------------ |
| Ações e formulários | Button, Input, Textarea, Label, Select, Checkbox, RadioGroup, Switch, Calendar |
| Conteúdo e status   | Card, Badge, Avatar e AvatarGroup, Table, Separator, Skeleton, Progress        |
| Navegação           | Breadcrumb, Tabs, Accordion, Pagination, Sidebar                               |
| Overlays e feedback | Dialog, AlertDialog, Sheet, DropdownMenu, Popover, Tooltip, Sonner             |

Os wrappers em `src/components/ui` preservam os contratos do shadcn/ui e do Base UI instalado. Use a prop `render` para compor elementos interativos como links e gatilhos sem aninhar controles. Rotule ícones isolados, campos, diálogos e regiões roláveis. O erro de campo deve ser texto associado via `aria-describedby`, com `aria-invalid` no controle.

Em `src/components/shared`, use `PageHeader` e `SectionHeader` para hierarquia editorial, `EmptyState`, `ErrorState` e `LoadingState` para retorno ao usuário, `StatusBadge` para estado, `SearchInput` para busca, `IconButton` para ações com ícone, `InfoCard` para resumo, `FormField` para rótulo, ajuda e erro e `VolareBrand` para a assinatura. Reutilize `AvatarGroup` diretamente de `src/components/ui/avatar.tsx`.

## Iconografia

Use Lucide com traço de 1,75 a 2 px. As dimensões são 14 px para detalhes, 16 px para ações secundárias, 18 px em botões, 20 px em navegação, 24 px para destaque e 32 px ou mais em estados especiais. Marque ícones acompanhados de texto equivalente como decorativos.

## Animações

| Uso            | Duração    |
| -------------- | ---------- |
| Hover          | 120 ms     |
| Clique         | 100 ms     |
| Microinteração | 150 ms     |
| Componente     | 200 ms     |
| Entrada        | 300 ms     |
| Especial       | Até 450 ms |

Use `FadeIn`, `SlideIn`, `ScaleIn`, `Reveal`, `StaggerContainer` com `StaggerItem` e `AnimatedPresence` com `ContentTransition`, em `src/components/animations`. Os exemplos usam opacidade e transformações curtas com a curva `(0.22, 1, 0.36, 1)`. As transições em CSS e Motion respeitam `prefers-reduced-motion`. Anime conteúdo auxiliar sem adiar acesso à informação essencial.

## Responsividade

| Largura de referência | Padrão                                                     |
| --------------------- | ---------------------------------------------------------- |
| 320 px                | Uma coluna, margens de 16 px e componentes compactos       |
| 375 px                | Margens de 20 px                                           |
| 390 px                | Margens de 24 px                                           |
| 768 px                | Margens de 32 px e agrupamentos em colunas quando couberem |
| 1024 px               | Índice lateral fixado durante a leitura do catálogo        |
| 1280 px               | Margens de 48 px e mais colunas nos exemplos               |
| 1440 px               | Largura máxima de 1440 px                                  |
| 1920 px               | Container centralizado na mesma largura máxima             |

Use `volare-container`, grades com `minmax(0,1fr)` e quebra de linha em grupos de ações. Mantenha áreas de toque de 40 a 44 px para ações usuais. Contenha rolagem horizontal de tabelas na região correspondente.
