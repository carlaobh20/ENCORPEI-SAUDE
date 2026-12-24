---
description: Diretrizes oficiais de arquitetura, design system premium, acessibilidade e stack do projeto Encorpei Saúde no Antigravity.
---

# Encorpei Saúde · Diretrizes de Design Premium & Arquitetura

Este arquivo define os padrões visuais, arquiteturais e de qualidade obrigatórios para qualquer alteração neste repositório (`encorpei-saude-v2`).

## 1. Identidade Visual & Contraste (Modo Claro e Modo Escuro)

- **Emblema oficial:** Coroa Vital 360° (`assets/logos/logo-09.jpg`) + wordmark `Encorpei Saúde` com gradiente Champagne Gold → Azul Gelo (`--saude-grad`).
- **Paleta Dark (Midnight Navy):**
  - Fundo base: `#0B121B` (`--bg-canvas`) · Superfícies: `#111C29` / `#132030`
  - Acento primário: Ouro Champagne `#E6C478` (`--accent`) · Secundário: Azul Gelo `#A7C7DC` (`--ice`)
  - Texto primário: `#F5F8FC` · Secundário: `#B2C3D4`
- **Paleta Light (Porcelain Editorial):**
  - Fundo base: `#EFF3F7` / `#F4F6F9` · Superfícies elevadas: `#FFFFFF`
  - Acento primário: Ouro Escovado `#AD822D` / `#9E7322` · Secundário: Azul Clínico `#2F6489`
  - Texto primário: `#0E1824` · Secundário: `#3B4F63`
- **Regras absolutas de contraste (WCAG AA/AAA):**
  - Nunca colocar blocos/cards pretos ou escuros soltos dentro do Modo Claro (especialmente em seções de médico ou hardware).
  - Nunca cobrir pessoas ou monitores com véus brancos leitosos (> 85% opacidade) sobre a foto inteira; use espaço negativo limpo na lateral do texto ou degrade direcional suave que chega a `0%` de opacidade sobre o sujeito.
  - Garantir contraste mínimo `>= 4.5:1` para texto normal e `>= 3:1` para títulos grandes e ícones funcionais.

## 2. Layout Premium: Full-Bleed Editorial & Bento Grid

- **Landing Page (`portal.js` / `portal.css`):**
  - Priorizar seções **full-bleed de ponta a ponta (`width: 100%`)** com fotografia cinematográfica (espaço negativo à esquerda para tipografia e sujeito nítido à direita), evitando cards quadrados isolados no centro da tela.
  - Zero badges, pills ou selos decorativos flutuando sobre rostos ou fotos editoriais.
- **Aplicativo (`app.js` / `styles.css`):**
  - Usar **Bento Grid assimétrico e calmo** (1 métrica-estrela por dobra, máximo 3 cartões de ação diária por bloco, sem sopa de caixinhas técnicas).
  - Preservar **espaçamento generoso** (`gap: 12px–28px`, padding interno confortável, respiro vertical entre blocos) e zero overflow horizontal (`scrollWidth <= innerWidth`) em Desktop (`1440px`), Mobile (`390px`), Simulador Mobile (`.phone-chassis`) e Celular da Landing (`.phone-chassis-scope`).
- **Bordas sutis e elevação:**
  - Bordas sempre discretas (`1px solid var(--border)` e `1px solid var(--border-gold)` apenas em superfícies hero ou estados ativos/hover).
  - Sombras suaves e difusas (`--shadow-card`, `--shadow-elevated`), sem sombras pesadas ou neon artificial.

## 3. Tipografia & Números

- **Máximo 2 famílias tipográficas:** `Plus Jakarta Sans` (títulos, display, métricas) e `Inter` (corpo, listas, rótulos).
- **Escala fluida e hierarquia nítida:** usar `clamp()` em títulos editoriais, `letter-spacing: -0.025em` a `-0.042em` em headlines grandes e `line-height` compacto (`0.96–1.15`).
- **Alinhamento numérico obrigatório:** aplicar `.tabular` (`font-variant-numeric: tabular-nums`) em todos os batimentos (`bpm`), HRV, calorias, proteína, cargas (`kg`), datas e percentuais.
- **Português do Brasil (`pt-BR`)** natural e claro; evitar travessões (`—`) em textos de interface.

## 4. Micro-interações, Hover & Movimento Vivo

- **Estados de hover e foco explícitos:** todo botão, card clicável e aba deve ter resposta tátil clara (`transform: translateY(-1px)` ou `translateX(2px)`, mudança de `border-color` para `--border-gold`, elevação suave e `:focus-visible` acessível).
- **Performance GPU:** nunca usar `transition: all`; declarar propriedades explícitas (`transform`, `opacity`, `border-color`, `background-color`, `box-shadow`).
- **Acessibilidade de movimento:** toda animação (carrossel Hero, ECG 60fps, barras de pulso, scroll reveals) deve respeitar `@media (prefers-reduced-motion: reduce)`.

## 5. Ícones, Fotografia & Mídia

- **Ícones:** seguir estritamente a geometria **Lucide** (`viewBox="0 0 24 24"`, `fill="none"`, `stroke="currentColor"`, `stroke-width="1.9"`, `stroke-linecap="round"`, `stroke-linejoin="round"`). Nunca usar emojis como ícones de interface.
- **Fotografia:** usar imagens otimizadas (`.jpg` comprimido `q85`, largura máxima `1600px` para full-bleed e `1320px` para cards), com versões separadas para Modo Claro e Modo Escuro sempre que a iluminação da cena interagir com o fundo.
- **Vídeo / Motion:** quando houver geração ou edição de vídeo de campanha, usar assets leves (`mp4` otimizado ou Remotion em workspace dedicado separado do bundle estático).

## 6. Compatibilidade de Stack & Guardrails do Repositório

- **Stack atual (`encorpei-saude-v2`):** aplicação estática **Vanilla HTML + CSS + JavaScript (zero-build)** publicada diretamente na Vercel.
  - Preservar 100% da arquitetura zero-build atual, arquivos `index.html`, `styles.css`, `portal.css`, `app.js`, `portal.js`, `data.js`, `charts.js`, `wearable-h59.js` e `supabase-client.js`.
  - **Compatível diretamente hoje:** CSS Design Tokens, Bento Grid CSS, SVG Lucide inline, Canvas 60fps e (opcionalmente, se aprovado) **GSAP** standalone.
  - **Reservado para futura migração React/Next.js ou projetos Vite/React:** `Tailwind CSS` com build step, `shadcn/ui`, `Magic UI`, `Aceternity UI`, `Motion` (Framer Motion) e `Remotion`. Não introduzir `package.json` ou bundler neste repositório sem autorização explícita.
- **Segurança & Clínica (LGPD / CFM):**
  - Manter privacidade RBAC por especialidade (médico vê apenas a carteira e escopos autorizados).
  - Sinais de alarme clínico nunca entram em fila de chat: sempre oferecer triagem imediata e encaminhamento direto ao **SAMU 192**.
  - Nunca gravar chaves/segredos reais no repositório; solicitar autorização antes de criar credenciais, alterar `mcp_config.json` ou publicar em produção.
