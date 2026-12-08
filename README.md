# Encorpei Saúde v7.3 — Plataforma B2B2C de Saúde, Longevidade e Acompanhamento Clínico

Plataforma integrada **Paciente + Profissionais de Saúde** (Cardiologista, Endocrinologista, Nutricionista, Fisioterapeuta e Personal Trainer), com telemetria contínua da **Pulseira H9/H59**, scanner de pratos por foto (IA + TACO/TBCA), ficha semanal completa de treinos, composição corporal com DEXA IA, exames longitudinais no alvo do médico e **Painel Saúde** com controle de acesso por especialidade (**RBAC LGPD**).

---

## Principais Recursos (v7.3)

- **Landing Page Viva & Login Duplo Premium:** osciloscópio fisiológico de **ECG Derivação I** em varredura real de monitor cardíaco (`25 mm/s · 10 mm/mV`), simulador fisiológico da Pulseira H9/H59 (`Sono Profundo`, `Treino Zona 4`, `Almoço IA`, `Alerta Clínico`), alternância automática de fotografia entre **Modo Escuro** e **Modo Claro**, e contas isoladas (**Área do Paciente** × **Painel Saúde**).
- **Design Dourado Champagne Clean:** paleta dourado champagne claro com sombreamento dourado multicamada nos cards, botão único de tema com ícone **Sol / Lua**, Modo Escuro Obsidian e Modo Claro Marfim, 100% responsivo em Desktop, Mobile real (`390×844`) e simulador de iPhone integrado.
- **Pulseira H9/H59, ECG ao Vivo & BLE/CSV:** driver Web Bluetooth (`wearable-h59.js`, protocolo Colmi UART `6e40fff0` + GATT `0x180D`), importador de CSV com prévia e deduplicação, osciloscópio ECG fisiológico ao vivo (modelo gaussiano de McSharry com adaptação QT de Bazett e HRV real), Zonas Z1–Z5, HRV, SpO₂, sono e MRPA validado vs. estimativa óptica.
- **Nutrição & Foto do Prato (IA):** leitura de foto do prato com ajuste de gramatura (TACO/TBCA), lista de refeições um a um com miniatura e **Somatória Consolidada do Dia**.
- **Treinos, Programação Semanal & Mapa da Semana:** quadro semanal aberto em largura total (`Segunda` a `Domingo`, identificando claramente `Treino A`, `Treino B`, `Cardio + Core`, `Treino C`, `Treino D`, `Cardio Z2` e `Sem treino`), ficha completa aberta sem caixa presa, cronômetro automático de descanso, PRs, volume semanal, ACWR, dor EVA e alternância em 1 clique para **Mapa completo da semana**.
- **Corpo, Meta & DEXA IA:** curva de jornada até a meta de peso com projeção de data, composição corporal (Massa Muscular vs. Gordura), RCE, idade biológica estimada e leitura IA de Densitometria Óssea (DEXA).
- **Exames, Rotina, Bem-Estar & LGPD:** alvos personalizados pelo médico (somente leitura para o paciente com solicitação de revisão), check-in `"Como estou agora?"` com triagem de 6 sinais de alarme (192 sempre fora de fila), modo **Cuidador / Familiar** somente leitura revogável, **Resumo do Mês (PDF)**, fluxo de alertas em 4 estágios e **Notas Privadas do Profissional**.

---

## Estrutura do Projeto

```text
.
├── index.html                                  # Entrada principal (zero build)
├── styles.css                                  # Design system Dourado Champagne (Escuro/Claro)
├── portal.css                                  # Estilos da Landing Page e Login Duplo
├── data.js                                     # Estado inicial, RBAC de 5 especialidades e modelos de treino
├── charts.js                                   # Gráficos SVG premium e motor fisiológico de ECG 25 mm/s
├── wearable-h59.js                             # Driver Web Bluetooth H9/H59 + importador CSV com deduplicação
├── supabase-client.js                          # Ponte de configuração Supabase (domtibkesnchgmyrecxy)
├── portal.js                                   # Landing Page viva, Login Duplo e motor de partículas/ECG
├── app.js                                      # Área do Paciente (8 telas) e Painel Saúde (6 telas)
├── vercel.json                                 # Headers de segurança e cache para deploy instantâneo na Vercel
├── .env.example                                # Variáveis Supabase (sem segredos reais)
├── assets/                                     # Fotografias editoriais Dark/Light e pratos
├── docs/PLANO-MESTRE.md                        # Plano mestre executivo, clínico, regulatório e comercial
└── supabase/migrations/
    └── 001_encorpei_saude_schema.sql           # Schema Postgres completo com RLS e RBAC LGPD
```

---

## Como Rodar Localmente

```bash
python3 -m http.server 8765
```

Abra `http://localhost:8765` no navegador.

---

## Deploy na Vercel

1. Acesse [vercel.com/new](https://vercel.com/new) e importe o repositório **`carlaobh20/ENCORPEI-SAUDE`**.
2. Como o projeto é estático com `vercel.json` pronto, não exige comando de build (`Framework Preset: Other`).
3. Opcionalmente, cadastre em **Settings → Environment Variables**:
   - `NEXT_PUBLIC_SUPABASE_URL=https://domtibkesnchgmyrecxy.supabase.co`
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=<sua sb_publishable_...>`
4. Clique em **Deploy**.

---

## Ativação do Banco no Supabase (`domtibkesnchgmyrecxy`)

1. Abra o **SQL Editor** em `https://supabase.com/dashboard/project/domtibkesnchgmyrecxy/sql/new`.
2. Cole e execute o arquivo [`supabase/migrations/001_encorpei_saude_schema.sql`](supabase/migrations/001_encorpei_saude_schema.sql).
   - Cria todas as **15 tabelas** do ecossistema Encorpei Saúde com **RLS habilitado em 100% das tabelas**, políticas LGPD granulares por especialidade e índices de performance.
3. No menu **Project Settings → API Keys**, copie a **Publishable Key (`sb_publishable_...`)** (nunca use a `service_role` no frontend).
