# DESIGN_SYSTEM.md — Direção de Arte e Identidade Visual

> Documento interno de direção de arte (não exposto na interface pública).
> **Marca:** Adilson Lopes — Advogado Previdenciário (`OAB/RJ 205.789`)
> **Origem da Identidade:** Derivada exclusivamente da paleta, atmosfera e geometria da peça de referência enviada (`@adv.adilsonlopes`), **sem extrair/recortar a imagem nem criar/inserir fotos**.

---

## 1. Conceito Visual e Personalidade da Marca
- **Conceito:** *Monografia Previdenciária* — autoridade institucional clássica combinada com clareza editorial contemporânea.
- **Personalidade:** Sóbrio, acolhedor, técnico, transparente e confiável (evita frieza corporativa excessiva e evita sensacionalismo jurídico).
- **Diretriz Anti-Estética de IA:**
  - Zero fotos/imagens raster, zero emojis na UI, zero gradientes roxo/azul/neon, zero esferas luminosas, zero glassmorphism decorativo e zero repetição mecânica de "3 cards idênticos".
  - Ritmo alternado entre **Azul-Marinho Profundo (`#071426` / `#0C1E38`)** e **Papel Marfim Editorial (`#F5F1E8` / `#EDE6D8`)**, estruturado por **linhas divisórias arquitetônicas (`hairlines` de 1px)** e **cantos retos/discretos (`0px–2px`)**.

---

## 2. Paleta de Cores (Tokens Semânticos & Contraste WCAG AA)

| Token | Hex / Valor | Aplicação | Contraste Verificado |
| :--- | :--- | :--- | :--- |
| `--navy-950` | `#050E1B` | Rodapé institucional e superfícies de ancoragem | Base escura |
| `--navy-900` | `#071426` | Hero, Dossiê de Atuação e Triagem de Contato | Base principal (extraída da referência) |
| `--navy-850` | `#0C1E38` | Seção Escritório e superfícies elevadas sobre escuro | Sutil elevação tonal |
| `--ivory-50` | `#F5F1E8` | Seções claras (BPC/LOAS, Como Funciona, FAQ) | Base clara editorial |
| `--ivory-100` | `#EDE6D8` | Painéis sutis e blocos de destaque sobre claro | Elevação editorial |
| `--gold-400` | `#C9A45C` | Dourado arquitetônico (acentos, filetes, selo SVG, CTA sobre escuro) | ~7,2:1 sobre `#071426` (AA/AAA) |
| `--gold-300` | `#DFC180` | Estado hover/realce sobre escuro | ~9,8:1 sobre `#071426` (AAA) |
| `--gold-700` | `#7A5B1F` | Dourado escurecido para labels/links sobre marfim | ~5,5:1 sobre `#F5F1E8` (AA) |
| `--ink-on-dark` | `#F7F4EE` | Títulos e texto principal sobre `#071426` | ~16,4:1 (AAA) |
| `--ink-muted-dark` | `#C8D1DE` | Subtítulos e parágrafos secundários sobre `#071426` | ~11,7:1 (AAA) |
| `--ink-on-light` | `#0B1728` | Títulos e texto principal sobre `#F5F1E8` | ~15,9:1 (AAA) |
| `--ink-muted-light` | `#3F4E63` | Parágrafos secundários e labels sobre `#F5F1E8` | ~7,3:1 (AAA) |
| `--hairline-dark` | `rgba(201, 164, 92, 0.28)` | Divisórias 1px e molduras sobre marinho | Estrutural |
| `--hairline-light` | `rgba(11, 23, 40, 0.15)` | Divisórias 1px sobre marfim | Estrutural |

---

## 3. Tipografia (`next/font/google`)

| Papel | Família | Pesos | Uso |
| :--- | :--- | :--- | :--- |
| Display / Editorial | `Cormorant Garamond` | `500`, `600`, `700` (+ italic) | H1 do Hero, títulos de seção, citações técnicas, numerais de índice (`01..04`) |
| UI / Leitura | `Plus Jakarta Sans` | `400`, `500`, `600` | Corpo de texto, listas, botões, menus, FAQ e formulários/triagem |
| Metadados Jurídicos | `IBM Plex Mono` | `400`, `500` | Registro `OAB/RJ 205.789`, rótulos de seção em caixa alta, CEP, coordenadas de capítulo |

### Escala Tipográfica Fluida
- **H1 (Hero):** `clamp(2.4rem, 4.6vw, 4.4rem)`, `line-height: 1.04`, `tracking: -0.02em`
- **H2 (Seções):** `clamp(2rem, 3.2vw, 3.1rem)`, `line-height: 1.08`, `tracking: -0.015em`
- **H3 (Painéis / Dossiês):** `clamp(1.35rem, 2vw, 1.75rem)`, `line-height: 1.2`
- **Corpo:** `1rem` (`16px`) a `1.0625rem` (`17px`), `line-height: 1.65`, largura máxima `62ch` para conforto de leitura do público previdenciário
- **Metadados Mono:** `0.75rem` (`12px`), `letter-spacing: 0.14em`, caixa alta

---

## 4. Sistema de Espaçamento, Grid e Bordas
- **Container máximo:** `1280px` (`max-w-7xl`) com padding horizontal fluido (`px-5 sm:px-8 lg:px-12`).
- **Grid:** 12 colunas no desktop (`gap-8 lg:gap-12`), colapso adaptado com composição própria no tablet (`768px–1024px`) e mobile (`320px–430px`).
- **Ritmo vertical de seções:** `py-20 sm:py-24 lg:py-32` (amplo respiro negativo).
- **Raios de borda:** `0px` em painéis/seções e `2px` em botões/inputs interativos (sobriedade arquitetônica; proibido `rounded-full` em botões primários — exceção apenas para o selo circular da Balança SVG).
- **Elevação:** Sem sombras artificiais pesadas; hierarquia via contraste de plano (`#071426` ↔ `#F5F1E8`) e `hairline 1px`.

---

## 5. Iconografia e Identidade Vetorial Autoral
- **Monograma (`MonogramMark`):** SVG minimalista combinando as iniciais `AL` e eixo vertical da balança em traço dourado fino (`1.25px`).
- **Selo Institucional (`JusticeSealSvg`):** Emblema circular com anéis concêntricos, marcações graduais discretas e Balança da Justiça estilizada — eco direto do selo dourado presente na identidade visual enviada, redesenhado de forma 100% vetorial e leve.
- **Ícones de UI:** `lucide-react` com `strokeWidth={1.5}` (traço fino compatível com a elegância editorial).

---

## 6. Botões, Interações e Animações
- **Motor único:** `gsap` + `ScrollTrigger` (via `gsap.matchMedia()`).
- **Botão Principal (`.btn-editorial-primary`):** Fundo sólido `#C9A45C` com texto `#071426` (contraste ~7,2:1), preenchimento hover direcional suave em `#DFC180` e seta com deslocamento lateral (`4px`). Altura mínima `48px` (alvo tátil WCAG).
- **Botão Secundário (`.btn-editorial-outline`):** Transparente com borda `1px` dourada (sobre escuro) ou marinho (sobre claro) e preenchimento direcional limpo em CSS puro.
- **Movimento reduzido:** `@media (prefers-reduced-motion: reduce)` desativa todas as animações e exibe todo o conteúdo imediatamente com `opacity: 1`.
- **Acessibilidade:** `focus-visible` com contorno `2px` de alto contraste, `aria-expanded` / `aria-controls` no FAQ e menu mobile, `role="tablist"` / `role="tab"` / `role="tabpanel"` com setas no Dossiê de Atuação.
