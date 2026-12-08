# Plano Mestre — Encorpei Saúde v2

> **Documento histórico de visão e demonstração.** Algumas integrações,
> capacidades clínicas, custos, preços, prazos e alegações regulatórias abaixo
> são hipóteses ou simulações e não estão comprovados no produto. Para o estado
> real da implementação e os bloqueios atuais, consulte [PLANO-EXECUTOR.md](PLANO-EXECUTOR.md)
> e o README. Não utilizar os dados de demonstração para atendimento.

**Ecossistema B2B2C de Acompanhamento Contínuo de Saúde, Performance e Longevidade**  
*App do Paciente (PF) + Painel Saúde Multidisciplinar (Profissionais e Clínicas) + Hardware Pulseira H59 + IA Assistiva*

> [!IMPORTANT]
> Este plano consolida pesquisa de mercado (Brasil e EUA), arquitetura de produto página por página, engenharia escalável, compliance regulatório brasileiro (LGPD, ANVISA e Resolução CFM nº 2.454/2026) e modelagem comercial B2B2C replicando a tese vencedora do **Encorpei Finance** (Pessoa Física + Painel do Assessor) para o mercado de saúde.

---

## 1. Pesquisa de Mercado e Posicionamento Estratégico

O mercado de saúde digital no Brasil e no exterior é profundamente **fragmentado por especialidade**. Hoje, um paciente que faz acompanhamento sério com cardiologista, endocrinologista, nutricionista, fisioterapeuta e personal trainer precisa usar de 4 a 5 aplicativos desconectados — e nenhum profissional enxerga o que o outro está fazendo.

### Benchmark Comparativo (Brasil e Global)

| Plataforma | Origem / Foco | Wearables (FC, HRV, Sono) | Foto do Prato (IA) | Treinos + Progressão de Carga | Exames OCR + Alvo do Médico | Care Team Multidisciplinar | Modelo Comercial |
|---|---|---|---|---|---|---|---|
| **Heads Up Health** | EUA · Medicina funcional | Sim (amplo) | Não | Não | Parcial | Parcial | B2B SaaS (US\$) |
| **Function Health** | EUA · Biomarcadores B2C | Limitado | Não | Não | Sim (EUA labs) | Não | B2C assinatura |
| **CoachCare / BodySite** | EUA · RPM / Clínicas | Balança / PA / básico | Parcial | Básico | Não | Parcial | B2B Enterprise |
| **WebDiet** | Brasil · Nutricionistas | Não | Parcial | Não | IA leitura básica | Não | B2B SaaS |
| **Dietbox** | Brasil · Nutricionistas | Não | Não | Não | Registro manual | Não | B2B SaaS |
| **MFIT Personal** | Brasil · Personal Trainer | Não | Não | Sim (prescrição) | Não | Não | B2B (`R$ 39,90/mês`) |
| **Hevy Coach** | Global · Musculação | Básico | Não | Excelente (cargas/PR) | Não | Não | B2B (`US$ 25–160/mês`) |
| **Afya iClinic / Prontmed** | Brasil · Prontuário Médico | Não | Não | Não | Não (anexo estático) | Não | B2B (`R$ 99–299/mês`) |
| **Encorpei Saúde v2** | **Brasil · Ecossistema Integrado** | **Sim (H59 + Apple/Google + Cloud)** | **Sim (IA + TACO/TBCA)** | **Sim (+kg, +%, 1RM + Fisio EVA)** | **Sim (OCR + Histórico + Alvo Médico)** | **Sim (5 especialidades + RBAC)** | **B2B2C + Kit H59 + B2C** |

### O Oceano Azul do Encorpei Saúde

1. **Médicos (Cardio, Endo, Nutrólogos)** têm prontuários burocráticos (iClinic/Prontmed), mas ficam **cegos nos 89 dias entre uma consulta e outra** — não sabem se o paciente tomou a medicação, se dormiu bem, se bateu proteína ou se a pressão subiu em casa.
2. **Nutricionistas** sofrem com abandono de diário alimentar manual e falta de contexto de treino e exames hormonais/metabólicos.
3. **Personal Trainers e Fisioterapeutas** registram treinos e dores, mas não têm acesso rápido às faixas de frequência cardíaca liberadas pelo cardiologista nem à evolução de composição corporal/exames do endocrinologista.
4. **Pacientes** cansam de preencher 5 apps diferentes e querem um **único painel claro da sua evolução**, conectado à sua pulseira e à sua equipe de saúde.

```mermaid
flowchart LR
    P["Paciente (App PF)"] -->|"Dados diarios, fotos, exames e pulseira"| CORE["Encorpei Saude Core (Supabase RLS + IA Assistiva)"]
    H59["Pulseira H59 / Apple Health / Health Connect / Garmin"] -->|"FC, HRV, Sono, Passos, SpO2"| CORE
    CORE -->|"Visao RBAC Cardio"| CARDIO["Cardiologista (MRPA, FC, LDL, ApoB)"]
    CORE -->|"Visao RBAC Endo"| ENDO["Endocrinologista (GLP-1, HbA1c, Massa Magra)"]
    CORE -->|"Visao RBAC Nutri"| NUTRI["Nutricionista (Pratos IA, Macros, Hidratacao)"]
    CORE -->|"Visao RBAC Fisio"| FISIO["Fisioterapeuta (Dor EVA, Reabilitacao, ADM)"]
    CORE -->|"Visao RBAC Personal"| PERSONAL["Personal Trainer (Cargas, PRs, Zona FC Cardio)"]
```

---

## 2. Os 7 Diferenciais Gigantescos (Fosso Competitivo)

1. **Prontuário Vivo Multidisciplinar com Efeito Viral (Care Team Hub):**  
   Um único paciente autoriza simultaneamente Cardiologista, Endocrinologista, Nutricionista, Fisioterapeuta e Personal Trainer. O sistema sincroniza regras cruzadas automaticamente: o cardiologista define `FC máxima de treino = 158 bpm` e esse limite aparece no treino do personal; o endocrinologista inicia protocolo GLP-1 e nutricionista/personal recebem foco automático em meta proteica e preservação de massa magra. **Motor de aquisição orgânica:** 1 profissional traz 50–100 pacientes; cada paciente convida seus outros 2–3 profissionais para dentro da plataforma.
2. **Exames Longitudinais com Métrica Alvo do Médico:**  
   O paciente sobe o PDF ou foto do exame (Fleury, Dasa, Sabin, Pardini ou qualquer laboratório). A IA extrai e normaliza os biomarcadores, confronta automaticamente contra exames de 6/12 meses atrás (*Melhorou / Piorou / Estável*) e **classifica seguindo a faixa alvo configurada pelo médico daquele paciente** (ex.: padrão de laboratório diz `LDL < 130 mg/dL`, mas o cardiologista configura `Alvo Dr. Ricardo < 70 mg/dL`). O paciente visualiza ambos claramente e entende por que ainda precisa evoluir.
3. **Modo GLP-1 / Emagrecimento Clínico & Proteção Muscular:**  
   Um dos mercados médicos de maior crescimento no Brasil (Semaglutida, Tirzepatida). O maior risco clínico é a sarcopenia (perda de massa magra junto com gordura). O Encorpei Saúde une em uma única visão: dia/dose da aplicação, registro de efeitos colaterais (náusea/constipação), meta mínima de proteína (`g/kg`), progressão de carga na musculação e taxa de massa magra vs. gordura nas avaliações profissionais.
4. **Motor de Progressão de Carga Real + Reabilitação Integrada:**  
   Vai muito além de "marcar treino feito". Rastreia série a série (`kg`, `reps`, `RPE`), calcula `1RM` estimado (Epley), tonelagem semanal e exibe de forma cristalina **quanto aumentou de carga e em quanto tempo** (ex.: `Supino Inclinado +6 kg por lado / +25% em 8 semanas`). Para Fisioterapia, integra escala visual analógica de dor (`EVA 0–10`) com alerta automático se dor ≥ 4.
5. **Scanner de Prato por Foto Ancorado na Tabela Brasileira (TACO / TBCA):**  
   A principal fraqueza de apps de foto de prato é o erro de 20% a 35% por porções e óleos ocultos. Nossa pipeline identifica os alimentos brasileiros reais (arroz integral, feijão carioca, frango grelhado, mandioca, tapioca), vincula à tabela nutricional TACO/TBCA e oferece **ajuste rápido de gramatura e colher de azeite em 1 toque** antes de confirmar, mostrando imediatamente o saldo *Consumido × Necessário*.
6. **Mesa de Triagem Semáforo estilo Assessoria + Briefing IA em 30 Segundos:**  
   Replicando a experiência de mesa de assessoria do Encorpei Finance, o profissional abre o **Painel Saúde** pela manhã e vê imediatamente a carteira priorizada em **Crítico / Atenção / No Alvo** (queda de HRV, adesão medicamentosa abaixo da meta, exame novo fora do alvo médico, perda de massa magra ou dor EVA elevada). Antes da consulta, gera um **Briefing Pré-Consulta IA** em 1 clique, economizando 15 minutos por atendimento.
7. **Hardware (Pulseira H59) + White-Label para Clínicas:**  
   Transforma o software de "despesa de consultório" em **nova linha de receita recorrente**. Clínicas vendem programas de acompanhamento de 90 ou 180 dias entregando o app com sua marca (co-branding) + Pulseira H59 em kit ou comodato.

---

## 3. Arquitetura de Produto — Página por Página

### A. App do Paciente (8 Páginas Principais + Modo Emergência)

| Página | Propósito Central | Principais Componentes e Ações |
|---|---|---|
| **1. Hoje (Visão Geral)** | Painel diário de 30 segundos para engajamento recorrente | Índice de Prontidão (0–100), resumo Pulseira H59, hidratação (`+250 ml` / `+500 ml`), checklist de medicamentos e suplementos, check-in rápido de humor/energia, Parecer da IA Assistiva e atalhos para treino/prato. |
| **2. Pulseira e Biometria** | Central de leitura automática e saúde cardiovascular | Status da Pulseira H59 (bateria, sync BLE), conectores Apple Health / Health Connect / Garmin / Oura / Whoop, curva de FC 24h, tendência de HRV (14 dias), estágios do sono e separação rígida entre **MRPA Validado (manguito)** vs **Estimativa Óptica H59**. |
| **3. Nutrição e Foto do Prato** | Registro alimentar sem fricção + suplementação | Scanner de prato por foto/câmera com ajuste de porção em gramas (TACO/TBCA), balanço *Consumido × Meta* (kcal, proteína, carbo, gordura, fibra, sódio), histórico de refeições e suplementos do dia. |
| **4. Treinos e Cargas** | Execução da semana e progressão de performance | Grade semanal (Seg–Dom), faixa de FC liberada pelo cardiologista, treino ativo com edição de peso/reps/RPE e detecção de Recorde Pessoal (PR), gráfico de progressão (`+kg`, `+%`, tempo, 1RM estimado) e registro de dor articular EVA (0–10) para fisioterapia. |
| **5. Corpo e Avaliações** | Evolução física vinculada às avaliações clínicas | Peso atual × meta de peso, histórico de pesagens, comparador longitudinal das avaliações profissionais (`% gordura`, `massa magra`, `gordura visceral`, circunferências) e gráfico combinado. |
| **6. Exames e Histórico** | Prontuário laboratorial inteligente do paciente | Upload PDF/foto com leitura OCR IA, comparador *Há 6 meses × Atual* com delta e tendência (*Melhorou / Piorou / Estável*), exibição dupla *Padrão Lab × Alvo do Médico* e gráfico histórico com faixa verde no alvo médico. |
| **7. Medicamentos e Rotina** | Adesão terapêutica e controle de estoque | Lista por período (Manhã, Almoço, Pré-treino, Noite, Semanal), adesão 30 dias (%), alerta de estoque baixo para renovação de receita, diário de efeitos colaterais (GLP-1 / cardio) e cadastro rápido. |
| **8. Bem-Estar, IA e Equipe** | Saúde emocional, documentos e governança LGPD | Diário de humor, energia e estresse (14 dias × HRV), upload de laudos/relatórios com resumo IA, gestão da Equipe de Saúde com permissões granulares toggleáveis e revogação em 1 clique. |

### B. Painel Saúde — Profissional (6 Páginas com 5 Lentes de Especialidade)

| Página | Propósito Central | Principais Componentes e Ações |
|---|---|---|
| **1. Mesa de Controle** | Triagem matinal da carteira (estilo assessoria) | 4 KPIs dinâmicos por especialidade (Cardio, Endo, Nutri, Fisio, Personal), fila priorizada **Crítico / Atenção / No Alvo** com motivo clínico objetivo e feed recente da carteira. |
| **2. Carteira de Pacientes** | Gestão e aquisição de pacientes vinculados | Busca, filtros por risco e programa, indicadores de prontidão/pulseira/adesão/exames, acesso rápido ao Prontuário 360° e modal **+ Convidar Paciente** com escopo LGPD e opção de Kit Pulseira H59. |
| **3. Prontuário Vivo 360°** | Cockpit completo de consulta e acompanhamento | Briefing Pré-Consulta IA com validação humana (CFM 2.454/2026), edição em tempo real dos **Alvos Personalizados de Exames**, ajuste da **Zona de FC de Treino**, galeria de pratos, evolução de cargas/corpo e **Mural Multidisciplinar** compartilhado. |
| **4. Alertas e Regras** | Automação clínica sem fadiga de alertas | Alertas acionáveis (*Enviar orientação*, *Marcar revisado*) e configuração de gatilhos clínicos (queda de HRV, baixa adesão, proteína mínima GLP-1, dor EVA ≥ 5). |
| **5. Protocolos e Padrões** | Escala clínica com templates da própria clínica | Conjuntos pré-configurados de metas laboratoriais (*Alto Risco Cardio*, *Protocolo GLP-1*, *Longevidade & Performance*, *Reabilitação*) aplicáveis em 1 clique ao paciente. |
| **6. Clínica e White-Label** | Expansão comercial e monetização da clínica | Co-branding em tempo real (nome e cor da clínica), controle de licenças/assentos, gestão de distribuição da Pulseira H59 e resumo de receita recorrente dos programas da clínica. |

---

## 4. Arquitetura Técnica Escalável (Pronta para o GitHub)

### Stack Recomendada (Alinhada ao Ecossistema Encorpei)

- **Frontend Web & PWA (Fase 1):** Next.js (App Router) + TypeScript + Tailwind CSS + Design System próprio (tokens de precisão clínica). Dois shells de autenticação estritamente segregados: `/app/*` (Paciente) e `/pro/*` (Profissional com MFA/AAL2 obrigatório).
- **Mobile Nativo Wrapper / App (Fase 2):** Expo / React Native compartilhando camada de domínio TypeScript para habilitar leitura em background nativa do **Apple HealthKit (iOS)**, **Google Health Connect (Android)** e **BLE nativo** (iOS não suporta Web Bluetooth).
- **Backend, Banco e Segurança:** Supabase (PostgreSQL região `sa-east-1` São Paulo):
  - `ENABLE + FORCE ROW LEVEL SECURITY` em 100% das tabelas.
  - Autenticação segregada Paciente × Profissional (contas mutuamente exclusivas, igual ao padrão já validado no Encorpei Finance/Cardio).
  - Storage privado com URLs assinadas de curta duração para fotos de pratos, PDFs de exames e relatórios.
  - Tabela `audit_logs` *append-only* (protegida por trigger contra `UPDATE`/`DELETE`) registrando todo acesso clínico a dados sensíveis.

### Estratégia de Integração com Wearables em 3 Camadas

```mermaid
flowchart TD
    DEV1["Camada 1: Pulseira H59 (BLE GATT + SDK Fabricante)"] --> NORM["Normalizador Biometrico Encorpei"]
    DEV2["Camada 2: Apple HealthKit (iOS) e Health Connect (Android) — Custo R$ 0"] --> NORM
    DEV3["Camada 3: Agregador Cloud (Junction/Vital ou Terra API) — Garmin, Oura, Whoop, Polar, Fitbit"] --> NORM
    NORM -->|"FC, HRV, Sono, Passos, SpO2"| DB["wearable_metrics (Postgres)"]
    NORM -->|"Pressao optica -> validation_status = estimated"| BP["bp_readings (Nunca entra em media MRPA)"]
```

| Camada | Dispositivos Cobertos | Custo de API | Quando Ativar |
|---|---|---|---|
| **Camada 1 — Pulseira H59** | Pulseira própria/parceira H59 (BLE GATT + decodificador SDK fabricante + fallback importação) | R\$ 0 recorrente | **Fase 1 (MVP)** |
| **Camada 2 — Nativa OS** | Apple Watch, Galaxy Watch, Mi Band, Amazfit, Huawei (via sincronização no Apple Health / Health Connect) | R\$ 0 por usuário | **Fase 2 (App Expo/RN)** |
| **Camada 3 — Agregador Cloud** | Garmin, Oura Ring, Whoop, Polar, Fitbit, Withings via **Junction/Vital** (~`US$ 300/mês` launch, até ~500 usuários) ou **Terra API** (~`US$ 399–499/mês`) | Escalável por tier | **Fase 3 (Tração B2B)** |

> [!CAUTION]
> **Regra Clínica Inviolável de Hardware:** Qualquer estimativa de pressão arterial proveniente de sensor óptico de pulseira entra no banco obrigatoriamente com `validation_status = 'estimated'`, aparece rotulada na interface como estimativa de referência e é **bloqueada em código** de entrar na média de MRPA ou disparar alertas clínicos.

### Pipeline de IA Multimodal e Controle de Custos

1. **Scanner de Prato por Foto:**
   - Upload da foto (redimensionada no cliente para `1024px`) -> API de visão multimodal (**Gemini 2.5 Flash** com resposta estruturada em JSON) -> mapeamento automático para a tabela brasileira **TACO / TBCA** -> apresentação ao paciente com sliders de ajuste de gramatura e azeite -> confirmação grava em `meals` e `meal_items`.
   - **Custo unitário estimado:** `R$ 0,01` a `R$ 0,03` por foto analisada (mesmo com 4 fotos/dia = ~`R$ 1,80/paciente/mês`).
2. **OCR Estruturado de Exames Laboratoriais:**
   - Upload de PDF/foto -> extração de texto (PDF nativo) ou visão multimodal (foto/PDF escaneado) -> normalização para catálogo interno de biomarcadores (compatível com LOINC/TUSS) + conversão automática de unidades -> gravação com flag `verified_by_clinician` e cruzamento imediato com `clinician_biomarker_targets`.
3. **Motor de Parecer Diário, Humor e Briefing Pré-Consulta (Zero-PII):**
   - Antes de chamar qualquer LLM corporativa com contrato de não-treinamento (Vertex AI / Enterprise API), a camada de servidor **remove nome completo, CPF, e-mail, telefone e endereço**, enviando apenas identificador pseudonimizado (`PAC-4821`), faixa etária, sexo biológico e séries numéricas/resumos clínicos.

### Modelo Conceitual de Dados (Principais Tabelas Postgres)

- **Identidade e Vínculo:** `organizations`, `clinicians` (CRM/CRN/CREF/CREFITO, especialidade, MFA), `patients`, `care_links` (profissional ↔ paciente com escopo granular JSON, validade e `revoked_at`).
- **Biometria e Exames:** `wearable_connections`, `wearable_metrics` (série temporal particionável), `bp_readings` (`source`: `cuff_mrpa` vs `wearable_estimated`), `lab_uploads`, `lab_results`, `clinician_biomarker_targets` (sobrescrita individual por médico e templates da clínica).
- **Rotina e Performance:** `meals`, `meal_items`, `nutrition_targets`, `workout_plans`, `workout_sessions`, `workout_sets` (peso, reps, RPE, 1RM calculado, PR flag), `physio_pain_logs` (EVA), `body_assessments`.
- **Adesão, Humor e IA:** `medications_supplements`, `adherence_logs`, `side_effect_logs`, `hydration_logs`, `wellbeing_checkins`, `clinical_documents`, `ai_insights` (com `clinician_validated_at`, `clinician_id` e `model_version`), `care_team_notes`, `audit_logs`.

---

## 5. Compliance Regulatório Brasil (Diferencial de Venda B2B)

Vender software de saúde para cardiologistas e endocrinologistas exige segurança jurídica real. Em vez de tratar regulação como entrave, o Encorpei Saúde usa o compliance como **argumento de fechamento comercial**:

| Marco Regulatório | Exigência Legal | Como o Encorpei Saúde Implementa |
|---|---|---|
| **LGPD (Lei 13.709/2018 — Art. 5º e 11)** | Dados de saúde são dados pessoais sensíveis; exige base legal específica, segurança robusta e transparência. | Consentimento específico e granular por profissional (o paciente escolhe quais módulos compartilhar e revoga em 1 clique), criptografia em trânsito/repouso, banco em São Paulo (`sa-east-1`), guarda digital estruturada (20 anos para prontuário) e `audit_logs` imutáveis. |
| **ANVISA (RDC nº 657/2022 e RDC nº 751/2022)** | Softwares que diagnosticam, prescrevem conduta ou monitoram sinais críticos de forma autônoma são regulados como SaMD (Dispositivo Médico). | Fronteira de produto rigorosa: o app **organiza, compara, educa e alerta para revisão profissional**, jamais prescreve doses ou fecha diagnóstico autônomo. Sinais de alarme graves (dor torácica em repouso, síncope) desviam imediatamente para tela de **Emergência 192**. Pressão óptica de pulseira é marcada como estimativa. |
| **Resolução CFM nº 2.454/2026** *(vigente desde 26/08/2026)* | Marco regulatório de IA na Medicina: decisão final sempre humana, registro no prontuário, ciência do paciente e vedação de PII em modelos abertos. | Toda saída de IA exibe rótulo explícito de **IA Assistiva**, exige validação humana pelo médico (`Validar e registrar no prontuário`), informa claramente o paciente no termo e nas telas, e utiliza pipeline **Zero-PII** exclusivamente via APIs corporativas com garantia contratual de não-treinamento. |

---

## 6. Modelo de Negócios Rentável, Precificação e Unit Economics

### Arquitetura de Planos (B2B2C + Hardware + B2C)

| Plano / Linha de Receita | Público-Alvo | Preço Sugerido | O que Inclui |
|---|---|---|---|
| **Pro Autônomo 30** | Personal Trainer, Fisioterapeuta, Nutricionista | `R$ 149/mês` | Até 30 pacientes ativos, Painel Saúde da especialidade, treinos/progressão, scanner de prato, avaliações e alertas. |
| **Pro Autônomo 80** | Personal, Fisio ou Nutri em escala | `R$ 249/mês` | Até 80 pacientes ativos + Care Team compartilhado + relatórios PDF com logo do profissional. |
| **Médico Especialista** | Cardiologista, Endocrinologista, Nutrólogo | `R$ 349/mês` | Até 60 pacientes ativos, OCR ilimitado de exames, **Alvos Personalizados do Médico**, Modo GLP-1, Briefing Pré-Consulta IA e MFA/CFM compliance. |
| **Médico Elite 150** | Consultórios de alto volume / Longevidade | `R$ 549/mês` | Até 150 pacientes ativos + templates de protocolos + secretaria administrativa (sem custo extra) + integração wearables cloud. |
| **Clínica Multidisciplinar White-Label** | Clínicas com 2+ especialidades | `R$ 1.290/mês` | Até 5 profissionais + 250 pacientes + **Co-Branding / White-Label** (logo, cores, domínio) + Care Team integrado (`+ R$ 4,50/paciente extra`). |
| **Kit Hardware Pulseira H59** | Clínicas e Médicos (Venda B2B ou Comodato) | Margem `R$ 80–150/unid.` | Lote de Pulseiras H59 personalizadas para a clínica embutir em programas de acompanhamento de 90/180 dias. |
| **Encorpei Saúde Pessoa Física (B2C)** | Usuários sem médico vinculado | `R$ 39,90/mês` | App completo para uso pessoal + diretório para encontrar um profissional parceiro Encorpei (gera leads quentes para assinantes B2B). |

### Unit Economics e Projeção de Escala (Conservadora)

- **Custo variável médio por paciente ativo/mês:**
  - Fase 1–2 (Supabase + Storage + IA Pratos/Exames/Briefing + Pulseira H59 + HealthKit/Health Connect): **`R$ 2,10` a `R$ 3,40 / paciente / mês**.
  - Com 40 pacientes ativos por profissional em média: custo direto ~`R$ 110/mês` contra ticket médio ponderado (ARPU B2B) de **`R$ 320/mês`** -> **Margem Bruta SaaS ~66% a 82%** (subindo acima de **84%** com planos anuais e clínicas).
- **Projeção de MRR / ARR (somente assinaturas B2B, sem contar margem de hardware H59 nem B2C):**

| Marco Comercial | Profissionais / Clínicas Ativos | Pacientes na Base | MRR Estimado | ARR Estimado |
|---|---|---|---|---|
| **Validação (Mês 4)** | 25 profissionais | ~900 pacientes | `R$ 7.500` | `R$ 90.000` |
| **Tração Inicial (Mês 9)** | 100 profissionais / clínicas | ~4.200 pacientes | `R$ 34.000` | `R$ 408.000` |
| **Escala Regional (Mês 18)** | 500 profissionais / clínicas | ~22.000 pacientes | `R$ 175.000` | `R$ 2.100.000` |
| **Liderança Nacional (Mês 30)** | 2.000 profissionais / clínicas | ~95.000 pacientes | `R$ 720.000` | `R$ 8.640.000` |

> [!TIP]
> **Alavanca de Retenção (Churn Negativo):** Quando um médico entrega o app com a Pulseira H59 em um programa trimestral de acompanhamento, o custo do software (`R$ 349/mês`) se paga com **1 único paciente retido** (consultas particulares de cardio/endo custam `R$ 500–1.200`). Isso reduz drasticamente o churn B2B.

---

## 7. Roadmap de Execução (16 Semanas — do GitHub à Escala Comercial)

```mermaid
flowchart LR
    F0["Fase 0 (Sem 1-2): Validacao Comercial com Prototipo HTML + 10 Medicos Piloto"] --> F1["Fase 1 (Sem 3-6): Repo GitHub, Supabase RLS, Auth Segregado e Core Paciente + Painel"]
    F1 --> F2["Fase 2 (Sem 7-10): OCR de Exames + Alvos Medicos + Scanner Prato TACO + Progressao de Carga"]
    F2 --> F3["Fase 3 (Sem 11-13): Integracao Pulseira H59 (BLE/SDK) + Briefing IA CFM + Care Team"]
    F3 --> F4["Fase 4 (Sem 14-16): Piloto Real, App Expo (HealthKit/Health Connect) e Lancamento Comercial"]
```

### Checklist Prático por Fase

- **Fase 0 — Validação Comercial Imediata (Semanas 1–2):**
  - Apresentar o **protótipo HTML interativo** criado nesta entrega para 10 profissionais-âncora (2 cardiologistas, 2 endocrinologistas, 2 nutricionistas, 2 fisioterapeutas e 2 personal trainers).
  - Validar precificação, pré-vender 5–10 acessos fundadores com desconto vitalício e confirmar o contrato/SDK do fornecedor da **Pulseira H59**.
- **Fase 1 — Fundação no GitHub e Banco Seguro (Semanas 3–6):**
  - Criar repositório privado `encorpei-saude` no GitHub (Next.js + TypeScript + Supabase `sa-east-1`).
  - Aplicar migrations com `ENABLE + FORCE RLS`, contas segregadas PF × Profissional, MFA/AAL2, fluxo de convite nominal com escopo LGPD e `audit_logs` imutáveis.
  - Subir telas core do App do Paciente e Mesa de Controle do Profissional na Vercel.
- **Fase 2 — Motores Diferenciadores de Alto Valor (Semanas 7–10):**
  - Implementar pipeline de **OCR de Exames + Alvos Personalizados do Médico** (comparador longitudinal).
  - Implementar **Scanner de Prato IA** ancorado na base brasileira TACO/TBCA com ajuste de porção.
  - Implementar **Motor de Treinos & Progressão de Carga** (+kg, +%, 1RM) + escala EVA de fisioterapia + avaliações corporais.
- **Fase 3 — Hardware H59, IA Assistiva e Care Team (Semanas 11–13):**
  - Integrar **Pulseira H59** (BLE + decodificador proprietário SDK + regra `estimated` para pressão).
  - Ativar **Briefing Pré-Consulta IA** (Zero-PII + validação humana CFM 2.454/2026) e **Mural Multidisciplinar**.
  - Implementar cobrança recorrente (Stripe/Asaas/Pagar.me) e co-branding White-Label.
- **Fase 4 — Escala Mobile e Go-To-Market (Semanas 14–16):**
  - Empacotar wrapper **Expo / React Native** para coleta automática em background via **Apple HealthKit** e **Google Health Connect**.
  - Conectar agregador cloud (**Junction/Vital** ou **Terra API**) para clientes com Garmin/Oura/Whoop.
  - Abrir funil comercial com demonstrações gravadas, kits Pulseira H59 e programa de indicação entre especialidades (Care Team viral).

---

## 8. Matriz RBAC por Especialidade (Privacidade Clínica LGPD), Métricas Derivadas e Duplo Tema (v4.0)

Para transformar o **Painel Saúde** em uma ferramenta verdadeiramente especialista — onde cada profissional enxerga **apenas o que compete ao seu conselho de classe (CRM, CRN, CREFITO, CREF)** e em estrita conformidade com o princípio de necessidade da **LGPD (Lei 13.709/2018, Art. 6º, III)** — o sistema implementa isolamento dinâmico de interface, indicadores, exames e ações por especialidade.

### 8.1 Matriz de Visibilidade e Permissões por Especialidade

| Especialidade | Abas e Visão Principal | Indicadores e Ações Liberadas | Bloqueado por LGPD / Escopo |
| :--- | :--- | :--- | :--- |
| **Cardiologista (CRM)** | Visão Cardiológica, ECG/Arritmia/MRPA, Exames Cardiovasculares, Medicações, Mural Clínico | Traçado ECG Derivação I, monitor de FA/Arritmias 30d, TIR MRPA (`< 130/80 mmHg`), prescrição de **Teto de FC de treino**, edição de alvos de `LDL`, `ApoB`, `HDL`, `Triglicerídeos`, `PCR-us`, `HbA1c` e `Glicemia`. | Ficha de exercícios detalhada de academia e diário fotográfico de pratos (vê apenas síntese clínica). |
| **Endocrinologista (CRM)** | Visão Endo & GLP-1, Exames Hormonais/Metabólicos, Corpo & DEXA, Rotina/GLP-1, Mural Clínico | Cálculo de **HOMA-IR** e razão **TG/HDL**, editor ao vivo do protocolo **GLP-1 / Tirzepatida** (dose, titulação, efeitos adversos, proteção de massa magra), edição de alvos de `Glicemia`, `HbA1c`, `Insulina`, `TSH`, `Testosterona`, `Vitamina D`, `LDL` e `TG`. | Traçado de ECG/arritmias cardíacas e prescrição analítica de séries/máquinas. |
| **Nutricionista (CRN)** | Visão Nutricional, Pratos & Consolidado, Corpo & DEXA, Exames Nutricionais (leitura), Mural Clínico | Editor ao vivo de **metas diárias** (Kcal, Proteína, Carboidratos, Gorduras, Fibras e Água) sincronizado em tempo real com o App do Paciente, revisão de fotos de pratos IA, evolução de massa magra/gordura visceral e exames metabólicos em modo leitura. | Traçado de ECG/arritmias, diagnóstico cardiológico e alteração de prescrição medicamentosa. |
| **Fisioterapeuta (CREFITO)** | Visão Reabilitação, ADM & Testes Funcionais, Treino Reab, Corpo, Mural Clínico | Medição de **Amplitude de Movimento (ADM/ROM)** em graus, testes funcionais ortopédicos, escala de dor EVA e **editor ao vivo de Liberação Articular** (sincronizado instantaneamente com o Personal Trainer e o Paciente). | Traçado de ECG/arritmias, exames de sangue completos e histórico de medicações. |
| **Personal Trainer (CREF)** | Visão Performance, Prescrever Treino (70 aparelhos), Progressão & Volume, Corpo & Meta, Mural Clínico | **ACWR** (Razão Carga Aguda:Crônica), HRV e sono de prontidão, construtor de treinos com **70 máquinas/exercícios** + 3 templates semanais (`ABCDE`, `GLP-1`, `Cardio & Reab`), progressão de cargas e leitura do **Teto de FC** (Cardio) e da **Liberação Articular** (Fisio). | **ECG/arritmias cardíacas, exames laboratoriais de sangue e medicações controladas** (exibe faixa explícita de proteção LGPD). |

> [!IMPORTANT]
> **Sincronização Multidisciplinar Sem Vazamento de Dados:** Quando o **Cardiologista** ajusta o teto de FC máxima para `158 bpm` ou a **Fisioterapeuta** limita a flexão de joelho a `90°`, apenas o **parâmetro seguro de conduta** aparece no painel do **Personal Trainer** — sem expor o laudo de ECG, arritmias ou exames laboratoriais. Da mesma forma, quando a **Nutricionista** atualiza a meta de proteína de `160 g` para `175 g`, o anel consolidado no **App do Paciente** reflete a nova meta imediatamente.

### 8.2 Novas Métricas Derivadas e Analíticas de Longevidade

| Métrica | Fórmula / Fonte | Meta Clínica Padrão | Onde Aparece |
| :--- | :--- | :--- | :--- |
| **Idade Biológica Estimada** | Modelo composto (VO2max, HRV, PCR-us, HbA1c, RCE, sono) vs. idade cronológica | Menor que a idade cronológica (`34,2 vs 38 anos · -3,8a`) | App do Paciente (Hoje) e Painel Médico |
| **Índice HOMA-IR** | `(Glicemia jejum × Insulina jejum) / 405` | `< 2,0` (sensibilidade insulínica ótima) | Exames (Paciente) + Endo & Nutri |
| **Razão TG / HDL** | `Triglicerídeos / HDL` | `< 2,0` (baixo risco aterogênico) | Exames (Paciente) + Cardio & Endo |
| **RCE (Cintura / Estatura)** | `Circunferência abdominal (cm) / Altura (cm)` | `< 0,50` (risco cardiometabólico baixo) | Corpo & Avaliações (Paciente e Painel) |
| **TIR MRPA (%)** | Percentual de aferições validadas em manguito `< 130/80 mmHg` em 30 dias | `≥ 85%` no alvo | Pulseira & Biometria + Cardiologista |
| **ECG Derivação I & Monitor FA** | Traçado sintético/wearable Derivação I + contagem de alertas de ritmo irregular em 30d | Ritmo sinusal regular (`0 episódios FA`) | Paciente + **Apenas Cardiologista** |
| **ACWR (Carga Aguda : Crônica)** | Carga de treino últimos 7 dias / média semanal dos últimos 28 dias | `0,80 a 1,30` (zona ótima anti-lesão) | Treinos (Paciente) + Personal & Fisio |

### 8.3 Arquitetura Visual Duplo Tema (v4.0)

- **Modo Escuro (Obsidiana Futurista & Ouro Metálico):** Fundo `#07080B` com micro-grade arquitetural dourada (`44px`), gradiente metálico champanhe-ouro (`#F6E2AE → #D9B46B → #9E7531`), filete luminoso superior nos cartões de telemetria e linhas diagonais sutis nos painéis hero — mantendo a densidade compacta de **tela única no desktop (`1440×900`)**.
- **Modo Claro (Porcelana Arquitetural & Bronze Dourado):** Alternável em 1 clique no topo (`Escuro` / `Claro`), com superfícies `#F5F4F0` / `#FFFFFF`, ouro bronzeado de alto contraste (`#A07428` / `#C89F52`) e paleta SVG dinâmica (`themePalette()`) que recalcula eixos, grades, gradientes de área, traçado de ECG e anéis de progresso automaticamente.

---

## 9. Arquitetura de Entrada: Landing Page "CEO da Sua Saúde", Login Dual e Isolamento das Duas Plataformas (v5.0)

Para refletir o posicionamento real de produto B2B2C desde o primeiro segundo de contato, a v5.0 separa completamente o **site público**, o **portal de autenticação** e as **duas plataformas privadas** (App do Paciente e Painel Saúde), mantendo integração contínua entre Desktop e Celular nos temas Escuro e Claro.

### 9.1 Mapa de Rotas e Fluxo de Autenticação

```mermaid
flowchart LR
  LP["Landing Page Pública\n(CEO da Sua Saúde)"] -->|"Entrar / Acessar conta"| LOGIN["Portal de Login Dual\n(Paciente × Profissional)"]
  LP -->|"Rodapé"| PLAN["Mapa Executivo\n& Simulador MRR"]
  LOGIN -->|"Acesso do Paciente\n(ou Convite LGPD)"| APP["Plataforma 1: App do Paciente\n(Desktop + Celular · 8 módulos)"]
  LOGIN -->|"Acesso do Profissional\n(Especialidade + MFA AAL2)"| PRO["Plataforma 2: Painel Saúde\n(Desktop + Celular · RBAC 5 especialidades)"]
  APP -->|"Sair"| LOGIN
  PRO -->|"Sair"| LOGIN
```

### 9.2 Estrutura das Novas Camadas

- **Landing Page Pública Viva (`route: "landing"`, v6.0):**
  - **Hero cinematográfico com telemetria viva em `<canvas>` (`y = 0`):** osciloscópio de ECG Derivação I varrendo em tempo real com partículas reativas ao mouse, vitrine escultural da **Pulseira H9/H59** e **4 cards reais vivos** (BPM sincronizado ao batimento, scanner de prato com feixe dourado animado, idade biológica/meta e médico conectado).
  - **Faixa cinética contínua + Simulador Fisiológico H9/H59:** permite alternar em tempo real entre `Sono Profundo (51 bpm)`, `Treino Zona 4 (152 bpm)`, `Almoço IA (66 bpm)` e `Alerta Clínico (76 bpm)`, acelerando ou desacelerando o ECG ao vivo e atualizando simultaneamente os cards do Paciente e do Médico.
  - **Cenas reais de uso (Paciente + Médico):** fotografia editorial de pessoa com a pulseira segurando o celular (com tela interativa clicável para alternar abas e registrar água na própria Landing Page) e médico cardiologista analisando painel panorâmico + simulador interativo de privacidade **RBAC LGPD** das 5 especialidades.
- **Portal de Login Dual Premium (`route: "login"`):**
  - Composição arquitetural em duas colunas no desktop (painel visual dinâmico que se adapta ao perfil e especialidade escolhidos + cofre de autenticação) e formato enxuto otimizado para toque no celular (`390×844`).
  - **Acesso do Paciente:** e-mail/CPF, senha com visualização alternável, opção de abrir direto no modo Celular e modal de **primeiro acesso por código de convite médico (LGPD)**.
  - **Acesso do Profissional:** seletor de especialidade e conta clínica (`CRM`, `CRN`, `CREFITO`, `CREF`), campo de **código MFA AAL2 (6 dígitos)**, senha clínica, opção de modo Celular e modal de credenciamento de clínica.
- **Isolamento Real das Duas Plataformas (`route: "patient"` e `route: "pro"`):**
  - Após login como **Paciente**, o topo exibe exclusivamente a identidade da **Área do Paciente** (sem nenhuma aba do Painel Saúde), com alternância `Desktop / Celular`, emergência `192` e `Sair`.
  - Após login como **Profissional**, o topo exibe exclusivamente a identidade do **Painel Saúde** já autenticada na especialidade escolhida no login (sem nenhuma aba do App do Paciente), agora também equipada com **simulador `Desktop / Celular`**, cards responsivos de carteira/exames e menu móvel (`Mais`) com troca de especialidade e logout seguro.

---

## 10. Extração Cirúrgica de `Encorpei-Saude-Ultimaversao` (v7.0 — O Que Aproveitar, Simplificar e Descartar)

Auditoria técnica e clínica completa do repositório anterior (`https://github.com/carlaobh20/Encorpei-Saude-Ultimaversao.git`) aplicada ao Encorpei Saúde v2 sob a diretriz de **máximo valor clínico com interface simplificada para paciente e médico**.

### 10.1 O que já foi integrado de forma simplificada na v7.0

| Melhoria Extraída | Origem no Repositório Anterior | Como Entrou Simplificada no Nosso Sistema |
| :--- | :--- | :--- |
| **Driver Real BLE da Pulseira H59 + Importação CSV** | `src/lib/wearable/h59Protocol.ts`, `bleClient.ts`, `importer.ts` | Portado para `wearable-h59.js` com o canal real Colmi UART (`6e40fff0-...`) + GATT `0x180D`, classificação humana de erros (iPhone/Chrome) e importador CSV com prévia, deduplicação e etiqueta `Estimativa` (nunca altera média MRPA). |
| **Botão "Como estou agora?" (Triagem + Espelho + 192)** | `src/lib/clinical/comoEstou.ts`, `ENGAJAMENTO-CARDIO.md §3.2` | Ação em 1 clique no topo de `Hoje` (sem página extra na sidebar): 6 sinais de alarme vão direto para o 192; sem alarme, exibe o espelho dos próprios números sem dar diagnóstico e grava check-in no prontuário. |
| **Reciprocidade Contextual + Rótulos Honestos** | `ENGAJAMENTO-CARDIO.md §3.1`, `RESPOSTA-AUDITORIA.md` | Registrar MRPA ou peso responde com `% de medidas no alvo (n=X)` e distância da meta; adesão rotulada como `autorrelatada` e estado de sincronização explícito na pulseira. |
| **Modo Cuidador / Familiar (LGPD)** | `CuidadorHomePage.tsx`, `useCuidadores.ts` | Bloco compacto dentro de `Bem-Estar, IA e Equipe` com convite por código de 8 caracteres, 3 permissões granulares, prévia somente leitura e revogação em 1 clique. |
| **Resumo do Mês para Consulta (PDF)** | `MeuMesPage.tsx`, `ProRelatoriosPage.tsx` | Botão `Resumo do Mês (PDF)` em `Hoje` e no `Prontuário Vivo 360°`, gerando folha pronta para impressão/PDF com `n=` e origem de cada indicador. |
| **Fluxo de 4 Estágios de Alertas + "Sem dados" + Nota Privada** | `RESPOSTA-AUDITORIA.md`, `AnotacoesDoMedico.tsx` | Alertas avançam de `Aberto` -> `Em avaliação` -> `Contato feito` -> `Resolvido` (separando risco clínico de atraso operacional); carteira destaca `Sem dados` sem confundir silêncio com estabilidade; prontuário separa orientação pública de anotação clínica privada. |
| **Alvos do Médico (leitura) vs. Metas Pessoais** | `RESPOSTA-AUDITORIA.md` (Etapa 2) | Paciente vê quem definiu cada alvo laboratorial e pode clicar em `Solicitar revisão ao médico` sem jamais alterar limiares clínicos. |

### 10.2 Ativos de Backend Prontos para Reaproveitar no Repositório GitHub / Supabase

Quando subirmos o banco real em produção, devemos importar diretamente do repositório antigo os seguintes blocos já verificados contra PostgreSQL 16:
- **Hardening de RLS (`supabase/migrations/20260912000000_seguranca.sql`):**
  - `owns_professional_profile()` (`SECURITY DEFINER`) para eliminar recursão infinita de RLS no portal médico.
  - Gatilhos `proteger_campos_administrativos` e `nascer_pendente` (impedem auto-aprovação e alteração de `max_patients` pelo próprio médico).
  - RPCs `claim_invite()` e `aceitar_convite_cuidador()` com código de 8 caracteres e expiração de 30 dias (bloqueiam sequestro de convite via `UPDATE` direto).
  - Gatilho `mensagem_imutavel` (sem política de `DELETE` em mensagens clínicas), `log_audit_event()` derivando autor de `auth.uid()`, e `REVOKE ALL` em funções privilegiadas internas.
- **Edge Functions LGPD (`supabase/functions/exportar-meus-dados` e `excluir-minha-conta`):**
  - Exportação via service-role com manifesto de contagens e falhas explícitas; exclusão exige `{"confirmacao":"EXCLUIR"}`, remove Storage + tabelas + `auth.users` e retém legalmente `audit_logs` e `data_requests` (LGPD Art. 16, I).

### 10.3 O que Foi Propositalmente Descartado (Anti-Inchaço)

- **Fragmentação em 23 telas do paciente e 13 do médico:** mantemos nosso cockpit de tela única (8 módulos do paciente e 6 do médico) para evitar abandono por fadiga de navegação.
- **Resíduos legados de obstetrícia ("Encorpei Mamãe"):** ícones, textos de pré-natal e emojis removidos da origem.
- **Escores clínicos não homologados (ex.: HAS-BLED com campos fixos) e gamificação infantil:** substituídos por índices transparentes e conquistas/métricas adultas baseadas em dados reais.

