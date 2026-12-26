/* ==================== ENCORPEI GLOBAL STANDARD v27.0 (CLINICAL SUITE) ==================== */
(function () {
  var _ctx = {
    renderMain: function () {},
    openModal: function () {},
    closeModal: function () {},
    showToast: function () {},
    esc: function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (m) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]; }); }
  };

  function esc(s) { return _ctx.esc(s); }
  function clone(obj) { return JSON.parse(JSON.stringify(obj)); }
  function nowTime() {
    var d = new Date();
    return String(d.getDate()).padStart(2, "0") + "/" + String(d.getMonth() + 1).padStart(2, "0") + " " + String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
  }

  /* ==================== STATIC CLINICAL CATALOGS ==================== */
  var JOURNEY_CATALOG = [
    { id: "jrn-cardio", spec: "cardiologista", title: "Cardio MRPA 90 dias", weeks: 12, target: "PA < 130/80 e ApoB < 70", milestones: ["Sem 1: Parear H59 e manguito", "Sem 4: Média MRPA 7d validada", "Sem 8: Revisão lipídica e VO₂", "Sem 12: Relatório CV completo"] },
    { id: "jrn-endo", spec: "endocrinologista", title: "GLP-1 Muscle Defense", weeks: 12, target: "Perda de gordura preservando músculo", milestones: ["Sem 1: Meta proteica 1,8 g/kg", "Sem 4: Avaliar efeitos GI e dose", "Sem 8: DEXA intermediário", "Sem 12: Plano de manutenção"] },
    { id: "jrn-nutri", spec: "nutricionista", title: "Reeducação Alimentar 8 sem", weeks: 8, target: "Adesão >= 85% e saciedade", milestones: ["Sem 1: Anamnese e lista de compras", "Sem 3: Revisão de substituições", "Sem 6: Check-in cintura/RCQ", "Sem 8: Cardápio de autonomia"] },
    { id: "jrn-fisio", spec: "fisioterapeuta", title: "Retorno Sem Dor", weeks: 8, target: "EVA <= 1 e ADM >= 95%", milestones: ["Sem 1: Controle de dor e vídeo guia", "Sem 3: Estabilização ativa", "Sem 6: Escore DASH/KOOS", "Sem 8: Liberação p/ carga"] },
    { id: "jrn-personal", spec: "personal", title: "Mesociclo Hipertrofia", weeks: 8, target: "+10% força e ACWR 0,8 a 1,3", milestones: ["Sem 1: Base e técnica (RIR 2)", "Sem 4: Pico de volume", "Sem 5: Semana Deload", "Sem 8: Teste 1RM e nova ficha"] },
    { id: "jrn-nutrologo", spec: "nutrologo", title: "Longevidade Trimestral", weeks: 12, target: "PhenoAge -3 anos e alvos ótimos", milestones: ["Sem 1: Exames base e manipulados", "Sem 4: Ajuste sono/HRV", "Sem 8: Reavaliação clínica", "Sem 12: Coleta comparativa"] },
    { id: "jrn-geriatra", spec: "geriatra", title: "Cuidado 60+ Contínuo", weeks: 12, target: "Zero quedas e adesão >= 92%", milestones: ["Sem 1: AGA e revisão Beers", "Sem 4: Checagem vacinal", "Sem 8: Resumo família WhatsApp", "Sem 12: Reavaliação TUG"] },
    { id: "jrn-orto", spec: "ortopedista", title: "Pós-Op LCA 12 sem", weeks: 12, target: "Extensão 0°, flexão 135°", milestones: ["D7: Ferida limpa e edema baixo", "D15: Retirada de pontos", "D30: Marcha sem muleta", "D90: Retorno corrida leve"] },
    { id: "jrn-perf", spec: "performance", title: "Ciclo Prova-Alvo", weeks: 12, target: "Pico VO₂, Taper e mente blindada", milestones: ["Sem 1: Ergoespirometria VT1/VT2", "Sem 5: Bloco específico", "Sem 9: Check-in CSAI-2/PSQI", "Sem 11: Semana Taper e prova"] }
  ];

  var FISIO_VIDEO_LIBRARY = [
    { id: "vid-1", joint: "ombro", label: "Ombro", name: "Rotação Externa Elástico 90°", sets: "3x 15/lado", dur: "0:48", cat: "Fortalecimento", demo: "shoulder_rot", cue: "Cotovelo colado ao tronco, girar antebraço devagar sem elevar o trapézio." },
    { id: "vid-2", joint: "ombro", label: "Ombro", name: "Wall Slide Escapular", sets: "3x 12 reps", dur: "0:52", cat: "Mobilidade", demo: "wall_slide", cue: "Lombar neutra na parede, deslizar braços em W controlando a escápula." },
    { id: "vid-3", joint: "ombro", label: "Ombro", name: "Face Pull Isométrico", sets: "3x 15 reps", dur: "0:45", cat: "Estabilização", demo: "shoulder_rot", cue: "Segurar 2 segundos na abertura com polegares para trás." },
    { id: "vid-4", joint: "joelho", label: "Joelho", name: "Wall Sit Isométrico 45°", sets: "3x 35 seg", dur: "0:42", cat: "Fortalecimento", demo: "wall_sit", cue: "Joelhos alinhados ao segundo dedo do pé, peso nos calcanhares." },
    { id: "vid-5", joint: "joelho", label: "Joelho", name: "Extensão Terminal com Mini-Band", sets: "3x 15/lado", dur: "0:50", cat: "Fortalecimento", demo: "wall_sit", cue: "Ativar vasto medial nos últimos 20° de extensão." },
    { id: "vid-6", joint: "joelho", label: "Joelho", name: "Step-Down Excêntrico Degrau Baixo", sets: "3x 10/lado", dur: "0:58", cat: "Controle", demo: "wall_sit", cue: "Descer em 3 segundos impedindo o joelho de cair para dentro." },
    { id: "vid-7", joint: "quadril", label: "Quadril", name: "Ponte de Glúteo Unilateral", sets: "3x 12/lado", dur: "0:55", cat: "Estabilização", demo: "glute_bridge", cue: "Pelve nivelada por 2 segundos no topo sem hiperestender lombar." },
    { id: "vid-8", joint: "quadril", label: "Quadril", name: "Clamshell com Faixa Elástica", sets: "3x 15/lado", dur: "0:44", cat: "Fortalecimento", demo: "glute_bridge", cue: "Pés unidos, abrir joelho superior mantendo quadril parado." },
    { id: "vid-9", joint: "quadril", label: "Quadril", name: "Mobilidade 90/90 Dinâmica", sets: "2x 10/lado", dur: "1:05", cat: "Mobilidade", demo: "glute_bridge", cue: "Trocar o lado com tronco alto e respiração nasal." },
    { id: "vid-10", joint: "coluna", label: "Coluna", name: "Bird-Dog Anti-Rotação", sets: "3x 10/lado", dur: "0:56", cat: "Estabilização", demo: "glute_bridge", cue: "Alinhar braço e perna opostos sem arquear a lombar." },
    { id: "vid-11", joint: "coluna", label: "Coluna", name: "Cat-Cow Respiratório", sets: "2x 12 ciclos", dur: "0:48", cat: "Mobilidade", demo: "wall_slide", cue: "Mobilizar vértebra por vértebra no ritmo da expiração." },
    { id: "vid-12", joint: "tornozelo", label: "Tornozelo", name: "Dorsiflexão Ativa na Parede", sets: "3x 12/lado", dur: "0:40", cat: "Mobilidade", demo: "wall_sit", cue: "Calcanhar firme no chão avançando o joelho sobre o pé." }
  ];

  var POST_OP_PROTOCOLS = {
    lca: {
      name: "Reconstrução de LCA (Joelho)",
      milestones: [
        { code: "D7", label: "Semana 1", desc: "Controle edema, extensão 0° e marcha c/ muleta.", done: true },
        { code: "D15", label: "Semana 2", desc: "Retirada de pontos, cicatriz seca, flexão 90°.", done: true },
        { code: "D30", label: "Mês 1", desc: "Marcha sem muleta, flexão 120°, isometria forte.", active: true, done: false },
        { code: "D60", label: "Mês 2", desc: "Bike sem carga, agachamento parcial simétrico.", done: false },
        { code: "D90", label: "Mês 3", desc: "Força >= 80% contralateral e início trote leve.", done: false }
      ]
    },
    manguito: {
      name: "Reparo de Manguito Rotador (Ombro)",
      milestones: [
        { code: "D7", label: "Semana 1", desc: "Tipoia, crioterapia e controle álgico.", done: true },
        { code: "D15", label: "Semana 2", desc: "Pontos retirados e exercícios pendulares.", done: true },
        { code: "D30", label: "Mês 1", desc: "ADM passiva progressiva até 120°.", active: true, done: false },
        { code: "D60", label: "Mês 2", desc: "Início ADM ativa assistida sem peso.", done: false },
        { code: "D90", label: "Mês 3", desc: "Fortalecimento leve com faixa elástica.", done: false }
      ]
    },
    quadril: {
      name: "Prótese Total de Quadril",
      milestones: [
        { code: "D7", label: "Semana 1", desc: "Deambulação assistida precoce e profilaxia TVP.", done: true },
        { code: "D15", label: "Semana 2", desc: "Ferida limpa, retirada de pontos, flexão < 90°.", done: true },
        { code: "D30", label: "Mês 1", desc: "Bengala contralateral e equilíbrio unipodal.", active: true, done: false },
        { code: "D60", label: "Mês 2", desc: "Marcha livre e escadas com corrimão.", done: false },
        { code: "D90", label: "Mês 3", desc: "Retorno às atividades de baixo impacto.", done: false }
      ]
    },
    coluna: {
      name: "Microdiscectomia / Artrodese Lombar",
      milestones: [
        { code: "D7", label: "Semana 1", desc: "Caminhadas curtas diárias, evitar flexão/torção.", done: true },
        { code: "D15", label: "Semana 2", desc: "Revisão cirúrgica e retirada de curativo.", done: true },
        { code: "D30", label: "Mês 1", desc: "Ativação leve de core e ergonomia sentada.", active: true, done: false },
        { code: "D60", label: "Mês 2", desc: "Progressão de caminhada e estabilização.", done: false },
        { code: "D90", label: "Mês 3", desc: "Musculação guiada com proteção lombar.", done: false }
      ]
    }
  };

  var RX_TEMPLATES = {
    cardiologista: { title: "Pedido de Exames Cardiológicos", items: ["Holter 24 horas digital", "MAPA 24 horas (correlação com MRPA)", "Ecocardiograma Transtorácico com Doppler", "Perfil Lipídico + ApoB + Lp(a) + PCR-us"] },
    endocrinologista: { title: "Pedido Metabólico & Preservação Muscular", items: ["Hemoglobina Glicada (HbA1c), Glicemia e Insulina basal", "AST, ALT, GGT e Hemograma (cálculo FIB-4)", "TSH, T4 Livre, Vitamina D 25-OH e Ferritina", "Densitometria Corporal Total (DEXA)"] },
    nutricionista: { title: "Solicitação de Exames (Escopo CRN)", items: ["Vitamina B12, Ácido Fólico e Ferritina", "25-OH Vitamina D e Zinco sérico", "Glicemia de Jejum e Perfil Lipídico"] },
    fisioterapeuta: { title: "Relatório de Reabilitação (CREFITO)", items: ["Sessões realizadas e aderência remota ao protocolo", "Evolução de dor EVA e amplitude articular (ADM)", "Recomendação de progressão funcional para academia"] },
    personal: { title: "Relatório de Periodização & Cargas", items: ["Evolução 1RM nos principais exercícios", "Balanço de volume semanal e ACWR", "Feedback de prontidão e recuperação"] },
    nutrologo: { title: "Fórmula Magistral / Suplementação", items: ["Creatina Monohidratada 5 g/dia (pós-treino)", "Ômega-3 EPA 1200 mg + DHA 800 mg (almoço)", "Magnésio Bisglicinato 300 mg + L-Teanina 200 mg (noite)", "Vitamina D3 2000 UI + K2 MK-7 90 mcg (almoço)"] },
    geriatra: { title: "Revisão Clínica 60+ & Vacinação", items: ["Avaliação Geriátrica Ampla (AGA) semestral", "Revisão de critérios de Beers e conciliação medicamentosa", "Atualização vacinal: Influenza, Pneumo 20, Herpes-Zóster"] },
    ortopedista: { title: "Pedido de Imagem & Diretriz Pós-Op", items: ["Ressonância Magnética articular de controle", "Radiografia AP + Perfil comparativa", "Liberação gradual para Fisioterapia fase seguinte"] },
    performance: { title: "Bateria de Alta Performance", items: ["Teste de Ergoespirometria (VO₂ max, VT1 e VT2)", "DEXA Corporal Total (assimetria de membros)", "Ferritina, Vitamina D, Testosterona, Cortisol e PCR-us"] }
  };

  /* ==================== DEFAULT CLINICAL DATA BUILDER ==================== */
  function buildDefaultClinical(patientName) {
    return {
      mrpa7d: [
        { day: "Seg", amSys: 124, amDia: 79, pmSys: 121, pmDia: 77 },
        { day: "Ter", amSys: 122, amDia: 78, pmSys: 119, pmDia: 76 },
        { day: "Qua", amSys: 125, amDia: 80, pmSys: 122, pmDia: 78 },
        { day: "Qui", amSys: 121, amDia: 77, pmSys: 119, pmDia: 75 },
        { day: "Sex", amSys: 123, amDia: 78, pmSys: 120, pmDia: 77 },
        { day: "Sáb", amSys: 120, amDia: 76, pmSys: 118, pmDia: 75 },
        { day: "Dom", amSys: 122, amDia: 78, pmSys: 120, pmDia: 76 }
      ],
      preventRisk: { smoker: false, diabetes: false, treatedBp: true, scorePct: 4.8 },
      ecgQueue: [
        { id: "ecg-1", date: "07/12 07:32", bpm: 58, status: "Ritmo sinusal", reviewed: true },
        { id: "ecg-2", date: "05/12 22:10", bpm: 54, status: "Sinusal noturno (0 FA)", reviewed: false }
      ],
      glp1Weeks: [
        { wk: "S1", dose: 0.25, gi: 1, weight: 88.8 },
        { wk: "S2", dose: 0.25, gi: 1, weight: 87.9 },
        { wk: "S4", dose: 0.5, gi: 2, weight: 86.2 },
        { wk: "S6", dose: 0.5, gi: 2, weight: 84.9 },
        { wk: "S8", dose: 0.5, gi: 1, weight: 83.6 },
        { wk: "S10", dose: 0.5, gi: 1, weight: 82.4 }
      ],
      cgmTir: { low: 2, tight: 71, target: 21, high: 6, gmi: 5.4, cv: 19, source: "FreeStyle Libre 2 Plus (demo)" },
      fib4Inputs: { ast: 21, alt: 24, platelets: 245 },
      glp1MaintenanceNote: "Manter dose mínima eficaz por 8 semanas antes do desmame gradual, preservando musculação 4x/sem e proteína >= 1,8 g/kg.",
      mealPlan: {
        cafe: { time: "07:30", main: "3 ovos mexidos + 2 fatias pão integral + mamão", kcal: 460, protein: 34, swaps: ["Iogurte grego 200g + whey + aveia", "Tapioca 60g + queijo cottage + frango desfiado", "Omelete 2 ovos + 100g claras + abacate"] },
        almoco: { time: "12:45", main: "160g frango grelhado + 130g arroz integral + feijão + brócolis", kcal: 620, protein: 56, swaps: ["160g patinho moído + batata-doce 160g", "170g tilápia assada + quinoa cozida", "150g lombo suíno magro + arroz + legumes"] },
        lanche: { time: "16:30", main: "Iogurte proteico + frutas vermelhas + 25g castanhas", kcal: 290, protein: 24, swaps: ["1 dose whey + banana + pasta amendoim", "2 ovos cozidos + maçã", "Sanduíche integral + atum natural"] },
        jantar: { time: "20:00", main: "150g salmão grelhado + 150g batata-doce + aspargos", kcal: 540, protein: 38, swaps: ["160g frango desfiado + purê abóbora", "Omelete 3 ovos + salada verde + azeite", "150g filé de peixe branco + legumes assados"] }
      },
      anamnese: { allergies: "Nenhuma relatada", intolerances: "Lactose leve em excesso", aversions: "Coentro, fígado", hungerPeak: "Final da tarde (17h a 19h)", goalNote: "Manter energia no treino e proteger massa magra." },
      shoppingChecks: {},
      mealHistory7d: [
        { day: "06/12", cafe: "Ovos + mamão", almoco: "Frango + arroz + feijão", lanche: "Iogurte + frutas", jantar: "Salmão + legumes", kcal: 2140 },
        { day: "05/12", cafe: "Whey + aveia", almoco: "Patinho + batata-doce", lanche: "Castanhas + maçã", jantar: "Tilápia + salada", kcal: 1980 },
        { day: "04/12", cafe: "Omelete + café", almoco: "Frango + quinoa", lanche: "Iogurte proteico", jantar: "Carne magra + abóbora", kcal: 2110 }
      ],
      evaHistory8w: [
        { label: "S1", value: 6 }, { label: "S2", value: 5 }, { label: "S3", value: 5 }, { label: "S4", value: 4 },
        { label: "S5", value: 3 }, { label: "S6", value: 3 }, { label: "S7", value: 2 }, { label: "S8", value: 2 }
      ],
      orthoScores: { dash: 18, koos: 82, oswestry: 10 },
      postExerciseCheckin: { lastScore: 2, lastDate: "Hoje 08:25", note: "Sem fisgada após ponte unilateral." },
      mesocycle: { name: "Hipertrofia Limpa · Bloco 2", totalWeeks: 8, currentWeek: 4, deloadWeek: 5, expiresInDays: 14, rpeAvg: 8.1, fatigue: "Baixa" },
      weeklyCheckins: [
        { wk: "Sem 4", rpe: 8.1, fatigue: "Baixa", adherence: "94%", note: "PR no Supino Inclinado (30 kg/lado)." },
        { wk: "Sem 3", rpe: 7.8, fatigue: "Moderada", adherence: "90%", note: "Sono ótimo, ombro confortável." }
      ],
      selected1rmExId: "supino-inc-h",
      supplementsSchedule: [
        { id: "cs-s1", slot: "Manhã", name: "Creatina Monohidratada 5 g", purpose: "Força e preservação muscular", active: true },
        { id: "cs-s2", slot: "Almoço", name: "Ômega-3 EPA/DHA 2 g", purpose: "Controle triglicerídeos e inflamação", active: true },
        { id: "cs-s3", slot: "Almoço", name: "Vitamina D3 2000 UI + K2", purpose: "Imunidade e saúde óssea", active: true },
        { id: "cs-s4", slot: "Pré-Treino", name: "Beta-Alanina 3,2 g (opcional)", purpose: "Resistência muscular", active: false },
        { id: "cs-s5", slot: "Noite", name: "Magnésio Bisglicinato 300 mg", purpose: "Qualidade do sono e HRV", active: true }
      ],
      longevityCycles: [
        { period: "Dez/25", bioDelta: -1.2, summary: "Base inicial: LDL 146, HbA1c 6,2%, HOMA 4,3." },
        { period: "Jun/26", bioDelta: -2.4, summary: "Ajuste metabólico e força: HbA1c 5,9%, Vit D 26." },
        { period: "Dez/26", bioDelta: -3.8, summary: "Exames ótimos: HbA1c 5,3%, PCR 0,8, DEXA +1,7 kg músculo." }
      ],
      aga: { morse: 15, tugSec: 8.8, moca: 28, cfs: 2, sarcF: 1 },
      vaccines60: [
        { id: "vac-inf", name: "Influenza (Anual)", status: "Em dia", date: "Abr/2026" },
        { id: "vac-pneu", name: "Pneumocócica 20-valente", status: "Em dia", date: "Set/2025" },
        { id: "vac-hz", name: "Herpes-Zóster (2 doses)", status: "Pendente", date: "Agendar dose 2" },
        { id: "vac-dtpa", name: "dTpa (Reforço 10 anos)", status: "Em dia", date: "2024" }
      ],
      postOp: { protocolKey: "lca", surgeryDate: "08/11/2026", stitchesRemoved: true, braceStatus: "Sem muleta em casa", activeMilestone: "D30" },
      woundCheck: { date: "Hoje", red: false, heat: false, discharge: false, fever: false, note: "Cicatriz limpa, seca e sem edema aumentado." },
      imagingGallery: [
        { id: "img-1", date: "20/10/2026", title: "RM Joelho Direito (3.0 Tesla)", lab: "Fleury", status: "Laudo anexado", url: "https://encorpei-saude.vercel.app/#pacs-demo" },
        { id: "img-2", date: "10/11/2026", title: "Raio-X AP/Perfil Controle", lab: "Einstein", status: "Alinhamento normal", url: "https://encorpei-saude.vercel.app/#pacs-demo" }
      ],
      ergospirometry: {
        date: "22/11/2026",
        vo2Max: 52.8,
        vt1Hr: 144,
        vt2Hr: 168,
        maxHr: 186,
        vt1Pace: "4:55/km",
        vt2Pace: "4:12/km",
        vo2Watts: 345
      },
      seasonDexa: [
        { phase: "Pré-Temp", date: "Mar/26", fatPct: 16.4, muscleKg: 36.8, asymPct: 3.1 },
        { phase: "Pico", date: "Ago/26", fatPct: 12.9, muscleKg: 37.9, asymPct: 1.8 },
        { phase: "Atual", date: "Dez/26", fatPct: 13.6, muscleKg: 38.2, asymPct: 1.4 }
      ],
      targetRaces: [
        { id: "race-1", name: "Meia Maratona de SP", date: "24/01/2027", daysLeft: 29, taperStartDays: 10, goal: "Sub 1h32" },
        { id: "race-2", name: "Triathlon Olímpico Santos", date: "18/04/2027", daysLeft: 113, taperStartDays: 14, goal: "Top 15 categoria" }
      ],
      psychVault: { unlocked: false, csaiCog: 14, csaiSom: 12, csaiConf: 31, lastSession: "04/12/2026", privateNote: "Foco respiratório 4-7-8 antes de largada; excelente regulação emocional sob fadiga." },
      psychiatryVault: { unlocked: false, psqi: 4, burnoutScore: 19, lastSession: "28/11/2026", privateNote: "Sono reparador sem necessidade de farmacoterapia; manter higiene de luz à noite." },
      openWearables: [
        { id: "h59", name: "Pulseira H59", kind: "BLE Direto", connected: true, note: "FC, HRV, sono e ECG" },
        { id: "apple", name: "Apple Health", kind: "iOS", connected: false, note: "Passos, sono e treinos" },
        { id: "garmin", name: "Garmin Connect", kind: "Cloud OAuth", connected: false, note: "Corrida, VO₂ e watts" },
        { id: "oura", name: "Oura Ring", kind: "Cloud OAuth", connected: false, note: "Temperatura e sono" },
        { id: "whoop", name: "WHOOP", kind: "Cloud OAuth", connected: false, note: "Strain e recuperação" },
        { id: "strava", name: "Strava", kind: "Cloud OAuth", connected: false, note: "Provas e volume GPS" },
        { id: "libre", name: "FreeStyle Libre", kind: "CGM", connected: false, note: "Glicose contínua TIR" },
        { id: "dexcom", name: "Dexcom", kind: "CGM", connected: false, note: "Tempo no alvo 24h" }
      ],
      activeJourneyId: null,
      journeyWeek: 1,
      soapNotes: [
        { id: "soap-1", date: "06/12/2026", author: "Dr. Ricardo Mendes", spec: "cardiologista", s: "Sem precordialgia ou palpitações no treino.", o: "PA 122x78, FC 58, HRV 64 ms, LDL 92, ApoB 78.", a: "Boa resposta terapêutica, LDL ainda acima do alvo (< 70).", p: "Manter Rosuvastatina 10 mg, MRPA 3x/sem, reavaliar em 90d." }
      ],
      prescriptions: [
        { id: "rx-1", date: "06/12/2026", spec: "cardiologista", title: "Pedido de Exames Cardiológicos", items: ["Perfil Lipídico + ApoB", "PCR-us", "Ecocardiograma anual"], signed: "Pronto p/ assinatura Memed ICP-Brasil" }
      ],
      labChat: [
        { role: "ai", text: "Olá, " + patientName.split(" ")[0] + "! Analisei seus exames atuais, composição corporal e wearable. Pergunte sobre qualquer marcador (ex.: LDL, glicemia, vitamina D, idade biológica ou resumo para sua consulta)." }
      ],
      biomarkerNotes: {
        ldl: "Caiu de 146 para 92 mg/dL (-37%). Excelente direção; manter rotina até atingir alvo < 70 mg/dL.",
        hba1c: "Saiu de 6,2% para 5,3%: remissão da faixa pré-diabética.",
        pcr: "Inflamação sistêmica muito baixa (0,8 mg/L), ótimo sinal de recuperação."
      }
    };
  }

  function buildPatientVariant(base, cfg) {
    var pt = clone(base);
    pt.id = cfg.id;
    pt.name = cfg.name;
    pt.initials = cfg.name.split(" ").map(function (w) { return w[0]; }).slice(0, 2).join("").toUpperCase();
    pt.age = cfg.age;
    pt.weightCurrentKg = cfg.weight;
    pt.weightStartKg = cfg.weightStart || Number((cfg.weight + 4.5).toFixed(1));
    pt.weightGoalKg = cfg.weightGoal || Number((cfg.weight - 3.5).toFixed(1));
    pt.trainingHrMax = cfg.hrMax || 158;
    pt.wearable.restingHr = cfg.rhr;
    pt.wearable.hrvMs = cfg.hrv;
    pt.wearable.spo2 = cfg.spo2 || 97;
    pt.wearable.vo2max = cfg.vo2 || pt.wearable.vo2max;
    pt.wearable.sleepHours = cfg.sleep || "7h 12m";
    pt.wearable.battery = cfg.battery != null ? cfg.battery : 78;
    pt.wearable.syncState = cfg.syncState || "atualizada";
    pt.wearable.lastConfirmedSync = cfg.lastSync || "Hoje 08:15";
    pt.wearable.deviceAdvertisedName = cfg.deviceName || "Pulseira H59";
    if (cfg.bp) {
      pt.wearable.bpReadings = [
        { id: "bp-v1", date: "Hoje 07:20", sys: cfg.bp[0], dia: cfg.bp[1], source: "Manguito Omron", validationStatus: "validated" },
        { id: "bp-v2", date: "Ontem 20:05", sys: cfg.bp[0] - 2, dia: cfg.bp[1] - 1, source: "Manguito Omron", validationStatus: "validated" }
      ];
    }
    if (cfg.labs) {
      pt.labs.biomarkers.forEach(function (b) {
        if (typeof cfg.labs[b.id] === "number") {
          var h = b.history;
          h[h.length - 1] = { date: h[h.length - 1].date, value: cfg.labs[b.id] };
        }
      });
    }
    if (cfg.painEva != null) { pt.workouts.painEva = cfg.painEva; pt.workouts.painArea = cfg.painArea || pt.workouts.painArea; }
    if (cfg.physioTitle && pt.physiotherapy) {
      if (pt.physiotherapy.treatmentPlan) pt.physiotherapy.treatmentPlan.title = cfg.physioTitle;
      if (cfg.clearanceStatus) pt.physiotherapy.clearanceStatus = cfg.clearanceStatus;
      if (cfg.loadRestriction) pt.physiotherapy.loadRestriction = cfg.loadRestriction;
    }
    if (cfg.glp1) {
      pt.endocrinology.glp1Drug = cfg.glp1.drug;
      pt.endocrinology.glp1Dose = cfg.glp1.dose;
      pt.endocrinology.glp1Week = cfg.glp1.week;
    }
    if (cfg.meds) pt.medsAndSupps = cfg.meds;
    if (cfg.mealsToday) pt.nutrition.mealsToday = cfg.mealsToday;
    if (cfg.muscleDelta) {
      var la = pt.bodyAssessments[pt.bodyAssessments.length - 1];
      if (la) {
        la.skeletalMuscleKg = Number((la.skeletalMuscleKg + cfg.muscleDelta).toFixed(1));
        la.bodyFatPct = cfg.bodyFatPct != null ? cfg.bodyFatPct : la.bodyFatPct;
        la.weight = cfg.weight;
      }
    }
    pt.weightHistory = [
      { date: "Set", value: Number((cfg.weight + 3.2).toFixed(1)) },
      { date: "Out", value: Number((cfg.weight + 2.1).toFixed(1)) },
      { date: "Nov", value: Number((cfg.weight + 0.9).toFixed(1)) },
      { date: "Dez", value: cfg.weight }
    ];
    pt.clinical = buildDefaultClinical(cfg.name);
    if (cfg.mrpa7d) pt.clinical.mrpa7d = cfg.mrpa7d;
    if (cfg.glp1Weeks) pt.clinical.glp1Weeks = cfg.glp1Weeks;
    if (cfg.cgmTir) pt.clinical.cgmTir = cfg.cgmTir;
    if (cfg.evaHistory8w) pt.clinical.evaHistory8w = cfg.evaHistory8w;
    if (cfg.orthoScores) pt.clinical.orthoScores = cfg.orthoScores;
    if (cfg.aga) pt.clinical.aga = cfg.aga;
    if (cfg.ergo) pt.clinical.ergospirometry = cfg.ergo;
    if (cfg.activeJourneyId) pt.clinical.activeJourneyId = cfg.activeJourneyId;
    if (cfg.customNote) pt.clinical.soapNotes[0].a = cfg.customNote;
    if (cfg.seasonDexa) pt.clinical.seasonDexa = cfg.seasonDexa;
    if (cfg.targetRaces) pt.clinical.targetRaces = cfg.targetRaces;
    if (cfg.psychVault) Object.assign(pt.clinical.psychVault, cfg.psychVault);
    if (cfg.psychiatryVault) Object.assign(pt.clinical.psychiatryVault, cfg.psychiatryVault);
    pt.clinical.labChat = [{ role: "ai", text: "Olá! Este é o resumo inteligente de " + cfg.name + ". Pergunte sobre exames, riscos, evolução ou próximos passos." }];
    return pt;
  }

  /* ==================== SAFE HYDRATION & MULTI-PATIENT SYNC ==================== */
  function ensureClinicalState(state) {
    if (!state) return;
    if (!Array.isArray(state.auditLog)) {
      state.auditLog = [
        { time: "07/12 09:10", actor: "Dr. Ricardo Mendes", spec: "Cardiologia", patient: "Carlos Eduardo Ferreira", action: "Revisou ECG e MRPA 7d" },
        { time: "07/12 08:42", actor: "Dra. Camila Duarte", spec: "Endocrinologia", patient: "Mariana Silva Teles", action: "Ativou alerta Muscle Defense" },
        { time: "06/12 18:15", actor: "Rafael Lima", spec: "Fisioterapia", patient: "Fernando Rocha Lima", action: "Atualizou ADM de joelho (112°)" }
      ];
    }
    if (!state.clinicOps) {
      state.clinicOps = {
        commercialTier: "full_wl",
        h59Fleet: [
          { serial: "H59-BR-001", patientId: "pac-carlos", patientName: "Carlos Eduardo", battery: 84, status: "Pareada", lastSync: "há 4 min" },
          { serial: "H59-BR-002", patientId: "pac-roberto", patientName: "Roberto Alves", battery: 61, status: "Pareada", lastSync: "há 2h" },
          { serial: "H59-BR-003", patientId: "pac-patricia", patientName: "Patrícia Monteiro", battery: 92, status: "Pareada", lastSync: "há 18 min" },
          { serial: "H59-BR-004", patientId: "pac-eduardo", patientName: "Eduardo Martins", battery: 14, status: "Sem sync 5d", lastSync: "há 5 dias" },
          { serial: "H59-BR-005", patientId: "pac-thiago", patientName: "Thiago Barros", battery: 78, status: "Pareada", lastSync: "há 12 min" },
          { serial: "H59-BR-006", patientId: "", patientName: "Estoque piloto", battery: 100, status: "Disponível", lastSync: "Pronta p/ envio" }
        ],
        appointments: [
          { id: "ap-1", date: "Hoje 15:00", patientId: "pac-roberto", patientName: "Roberto Alves Nogueira", type: "Teleconsulta Cardio", status: "Confirmada" },
          { id: "ap-2", date: "Hoje 16:30", patientId: "pac-mariana", patientName: "Mariana Silva Teles", type: "Retorno GLP-1", status: "Briefing enviado" },
          { id: "ap-3", date: "Amanhã 09:00", patientId: "pac-fernando", patientName: "Fernando Rocha Lima", type: "Reavaliação LCA D30", status: "Confirmada" },
          { id: "ap-4", date: "Amanhã 11:00", patientId: "pac-thiago", patientName: "Thiago Barros Costa", type: "Revisão VO₂ & Taper", status: "Confirmada" }
        ]
      };
    }
    if (!state.patient.clinical) {
      state.patient.clinical = buildDefaultClinical(state.patient.name || "Carlos Eduardo");
    }
    if (!state.ui.activePatientRecordId) {
      state.ui.activePatientRecordId = "pac-carlos";
    }
    if (!state.patientStore || typeof state.patientStore !== "object") {
      var base = clone(state.patient);
      state.patientStore = {
        "pac-carlos": base,
        "pac-roberto": buildPatientVariant(base, {
          id: "pac-roberto", name: "Roberto Alves Nogueira", age: 61, weight: 88.4, weightGoal: 82.0,
          rhr: 76, hrv: 31, spo2: 95, vo2: 31.4, sleep: "5h 48m", battery: 61, bp: [146, 92], hrMax: 138,
          labs: { ldl: 134, apob: 112, pcr: 2.9, hba1c: 5.9, glicemia: 102 },
          activeJourneyId: "jrn-cardio",
          customNote: "MRPA elevada (146x92) e 6 medicações em uso (revisar Critérios de Beers e adesão 64%).",
          mrpa7d: [
            { day: "Seg", amSys: 148, amDia: 92, pmSys: 144, pmDia: 90 },
            { day: "Ter", amSys: 145, amDia: 91, pmSys: 142, pmDia: 89 },
            { day: "Qua", amSys: 150, amDia: 94, pmSys: 146, pmDia: 92 },
            { day: "Qui", amSys: 146, amDia: 92, pmSys: 143, pmDia: 90 },
            { day: "Sex", amSys: 144, amDia: 90, pmSys: 141, pmDia: 88 },
            { day: "Sáb", amSys: 147, amDia: 93, pmSys: 145, pmDia: 91 },
            { day: "Dom", amSys: 146, amDia: 92, pmSys: 144, pmDia: 90 }
          ],
          aga: { morse: 55, tugSec: 13.4, moca: 24, cfs: 4, sarcF: 4 },
          meds: [
            { id: "rm1", name: "Losartana 50 mg", kind: "medicamento", schedule: "Manhã", taken: true, adherence30d: 68, stockLeft: 9, unit: "comp." },
            { id: "rm2", name: "Anlodipino 5 mg", kind: "medicamento", schedule: "Noite", taken: false, adherence30d: 62, stockLeft: 5, unit: "comp." },
            { id: "rm3", name: "Zolpidem 10 mg (Alerta Beers)", kind: "medicamento", schedule: "Noite", taken: true, adherence30d: 88, stockLeft: 12, unit: "comp." },
            { id: "rm4", name: "Amitriptilina 25 mg (Alerta Beers)", kind: "medicamento", schedule: "Noite", taken: true, adherence30d: 75, stockLeft: 14, unit: "comp." },
            { id: "rm5", name: "Atorvastatina 20 mg", kind: "medicamento", schedule: "Noite", taken: false, adherence30d: 58, stockLeft: 4, unit: "comp." },
            { id: "rm6", name: "AAS 100 mg", kind: "medicamento", schedule: "Almoço", taken: true, adherence30d: 72, stockLeft: 20, unit: "comp." }
          ]
        }),
        "pac-mariana": buildPatientVariant(base, {
          id: "pac-mariana", name: "Mariana Silva Teles", age: 42, weight: 71.2, weightStart: 79.8, weightGoal: 64.0,
          rhr: 68, hrv: 42, spo2: 98, vo2: 36.2, sleep: "6h 35m", deviceName: "Apple Health",
          labs: { hba1c: 5.5, glicemia: 88, insulina: 9.8, ferritina: 42, vitd: 34 },
          glp1: { drug: "Tirzepatida", dose: "5,0 mg", week: 6 },
          muscleDelta: -2.9, bodyFatPct: 29.4, activeJourneyId: "jrn-endo",
          customNote: "ALERTA MUSCLE DEFENSE: perda de 1,4 kg massa magra com proteína em 58% da meta e náusea grau 3.",
          mealsToday: [
            { id: "mm1", slot: "cafe", time: "08:15", title: "Café preto e 1 torrada", kcal: 120, protein: 4, carbs: 18, fat: 3, fiber: 2, sodium: 180, source: "Foto IA", photo: "assets/meal-breakfast.jpg", fallbackType: "omelete" },
            { id: "mm2", slot: "almoco", time: "13:30", title: "Salada verde com frango (porção pequena)", kcal: 340, protein: 32, carbs: 14, fat: 14, fiber: 5, sodium: 320, source: "Foto IA", photo: "assets/meal-chicken.jpg", fallbackType: "chicken" }
          ],
          glp1Weeks: [
            { wk: "S1", dose: 2.5, gi: 1, weight: 79.8 },
            { wk: "S2", dose: 2.5, gi: 2, weight: 78.1 },
            { wk: "S3", dose: 2.5, gi: 2, weight: 76.5 },
            { wk: "S4", dose: 5.0, gi: 4, weight: 74.4 },
            { wk: "S5", dose: 5.0, gi: 3, weight: 72.8 },
            { wk: "S6", dose: 5.0, gi: 3, weight: 71.2 }
          ],
          cgmTir: { low: 4, tight: 58, target: 23, high: 15, gmi: 5.7, cv: 28, source: "Dexcom G7 (demo)" }
        }),
        "pac-eduardo": buildPatientVariant(base, {
          id: "pac-eduardo", name: "Eduardo Martins Costa", age: 57, weight: 92.0, weightGoal: 84.0,
          rhr: 71, hrv: 39, battery: 14, syncState: "atrasada", lastSync: "há 5 dias",
          labs: { ldl: 122, apob: 98, hba1c: 5.8 },
          activeJourneyId: "jrn-cardio",
          customNote: "Silêncio operacional: Pulseira H59-BR-004 sem sincronização há 5 dias e bateria em 14%."
        }),
        "pac-fernando": buildPatientVariant(base, {
          id: "pac-fernando", name: "Fernando Rocha Lima", age: 33, weight: 79.5, weightGoal: 78.0,
          rhr: 54, hrv: 66, vo2: 49.0, painEva: 6, painArea: "Joelho esquerdo (pós-op LCA D30)",
          physioTitle: "Pós-Op LCA · Joelho Esquerdo (D30)",
          clearanceStatus: "Restrição de impacto / carga unilateral no joelho E",
          loadRestriction: "Evitar saltos, pivô e agachamento profundo > 90° até reavaliação com Ortopedia e Fisio.",
          activeJourneyId: "jrn-orto", deviceName: "Garmin Connect",
          evaHistory8w: [
            { label: "S1", value: 8 }, { label: "S2", value: 7 }, { label: "S3", value: 6 }, { label: "S4", value: 6 },
            { label: "S5", value: 5 }, { label: "S6", value: 5 }, { label: "S7", value: 5 }, { label: "S8", value: 6 }
          ],
          orthoScores: { dash: 6, koos: 64, oswestry: 4 },
          customNote: "Pós-op LCA D30: aumento de dor EVA 6/10 após progressão precoce unilateral. Reavaliar carga com Fisio."
        }),
        "pac-patricia": buildPatientVariant(base, {
          id: "pac-patricia", name: "Patrícia Monteiro", age: 49, weight: 65.8, weightStart: 74.2, weightGoal: 63.0,
          rhr: 61, hrv: 68, vo2: 41.2, sleep: "7h 50m", battery: 92,
          labs: { hba1c: 5.2, glicemia: 81, insulina: 5.4, ldl: 78, apob: 66, pcr: 0.5, vitd: 58 },
          glp1: { drug: "Semaglutida", dose: "0,5 mg", week: 14 },
          muscleDelta: 1.4, bodyFatPct: 22.1, activeJourneyId: "jrn-nutrologo",
          customNote: "Caso modelo: HbA1c 5,2%, +0,6 kg de massa muscular em GLP-1 e PhenoAge -4,2 anos."
        }),
        "pac-thiago": buildPatientVariant(base, {
          id: "pac-thiago", name: "Thiago Barros Costa", age: 29, weight: 73.4, weightGoal: 72.5,
          rhr: 47, hrv: 78, vo2: 61.2, sleep: "8h 05m", battery: 78, deviceName: "WHOOP + H59",
          labs: { ferritina: 118, vitd: 60, testo: 720, pcr: 0.4, apob: 62 },
          activeJourneyId: "jrn-perf",
          customNote: "Preparação Maratona Sub-3h: VO₂ max 61,2, VT1 154 bpm, VT2 174 bpm. Iniciando polimento em 18 dias.",
          ergo: { date: "02/12/2026", vo2Max: 61.2, vt1Hr: 154, vt2Hr: 174, maxHr: 192, vt1Pace: "4:18/km", vt2Pace: "3:44/km", vo2Watts: 398 },
          seasonDexa: [
            { phase: "Pré-Temp", date: "Mar/26", fatPct: 12.1, muscleKg: 35.8, asymPct: 2.2 },
            { phase: "Pico", date: "Ago/26", fatPct: 9.8, muscleKg: 36.6, asymPct: 1.1 },
            { phase: "Atual", date: "Dez/26", fatPct: 10.2, muscleKg: 36.9, asymPct: 0.9 }
          ],
          targetRaces: [
            { id: "tr-1", name: "Maratona de São Paulo", date: "23/01/2027", daysLeft: 28, taperStartDays: 14, goal: "Sub 2h58" },
            { id: "tr-2", name: "Meia do Rio", date: "14/06/2027", daysLeft: 170, taperStartDays: 10, goal: "1h22" }
          ],
          psychVault: { unlocked: false, csaiCog: 11, csaiSom: 10, csaiConf: 34, lastSession: "06/12/2026", privateNote: "Confiança pré-prova elevada; estratégia de pacing mental por blocos de 7 km consolidada." },
          psychiatryVault: { unlocked: false, psqi: 3, burnoutScore: 12, lastSession: "01/12/2026", privateNote: "Excelente qualidade de sono profundo e estabilidade de humor." }
        })
      };
    }
    // Mark all portfolio items as live synced so switching works seamlessly
    (state.portfolio || []).forEach(function (pt) {
      if (state.patientStore[pt.id]) pt.isLiveSynced = true;
    });
  }

  function ensureSelectedPatientLoaded(state) {
    ensureClinicalState(state);
    var targetId = state.ui.proSelectedPatientId || "pac-carlos";
    if (!state.patientStore[targetId]) targetId = "pac-carlos";
    if (state.ui.activePatientRecordId !== targetId) {
      switchActivePatient(state, targetId, true);
    }
  }

  function switchActivePatient(state, patientId, silent) {
    ensureClinicalState(state);
    var targetId = state.patientStore[patientId] ? patientId : "pac-carlos";
    var curId = state.ui.activePatientRecordId || "pac-carlos";
    if (state.patient && curId) {
      state.patientStore[curId] = clone(state.patient);
    }
    state.patient = clone(state.patientStore[targetId]);
    if (!state.patient.clinical) state.patient.clinical = buildDefaultClinical(state.patient.name);
    state.ui.activePatientRecordId = targetId;
    state.ui.proSelectedPatientId = targetId;
    var spec = state.ui.proSpecialty || "cardiologista";
    var spLabel = (state.specialties[spec] && state.specialties[spec].label) || spec;
    var actor = (state.specialties[spec] && state.specialties[spec].doctorName) || "Profissional";
    if (!silent) {
      state.auditLog.unshift({
        time: nowTime(),
        actor: actor,
        spec: spLabel,
        patient: state.patient.name,
        action: "Abriu prontuário vivo (RBAC)"
      });
      state.auditLog = state.auditLog.slice(0, 30);
    }
  }

  /* ==================== CALCULATORS (SYSTEM SCORES, PHENOAGE, FIB-4, PREVENT, 1RM) ==================== */
  function latestBio(p, id, fallback) {
    var m = (p.labs.biomarkers || []).find(function (b) { return b.id === id; });
    return m && m.history && m.history.length ? Number(m.history[m.history.length - 1].value) : fallback;
  }

  function computeBodySystemScores(state) {
    var p = state.patient;
    var Data = window.EncorpeiData;
    var totals = Data.computeNutritionTotals(state);
    var lastA = p.bodyAssessments[p.bodyAssessments.length - 1] || { bodyFatPct: 18.4, almIndex: 8.6, bmdTotal: 1.24 };
    var bp = p.wearable.bpReadings && p.wearable.bpReadings[0] ? p.wearable.bpReadings[0] : { sys: 122, dia: 78 };
    var ldl = latestBio(p, "ldl", 92), hba1c = latestBio(p, "hba1c", 5.3), pcr = latestBio(p, "pcr", 0.8), vitd = latestBio(p, "vitd", 52);
    var clamp = function (v) { return Math.max(35, Math.min(99, Math.round(v))); };
    var status = function (v) { return v >= 80 ? "is-ok" : (v >= 62 ? "is-warn" : "is-alert"); };

    var cardio = clamp(92 - Math.max(0, bp.sys - 120) * 1.1 - Math.max(0, ldl - 70) * 0.28);
    var metab = clamp(96 - Math.max(0, hba1c - 5.1) * 28);
    var muscle = clamp(76 + (lastA.almIndex >= 8.2 ? 12 : -10) + (lastA.bmdTotal >= 1.2 ? 6 : 0));
    var sleep = clamp(50 + Math.min(48, (p.wearable.hrvMs || 55) * 0.65));
    var nutri = clamp(45 + Math.min(50, (totals.protein / Math.max(1, p.nutrition.targets.protein)) * 50));
    var mind = clamp(58 + ((p.wellbeing.todayMood || 4) + (p.wellbeing.todayEnergy || 4)) * 4 - (p.wellbeing.todayStress || 2) * 3);
    var mob = clamp(98 - (p.workouts.painEva || 0) * 6.5);
    var inflam = clamp(95 - Math.max(0, pcr - 0.6) * 12 + (vitd >= 45 ? 3 : -6));

    var list = [
      { id: "cardio", name: "Coração", score: cardio, note: "PA " + bp.sys + "x" + bp.dia + " · LDL " + ldl },
      { id: "metab", name: "Metabolismo", score: metab, note: "HbA1c " + hba1c + "%" },
      { id: "muscle", name: "Músculo & Ossos", score: muscle, note: "ALM " + lastA.almIndex + " · DMO " + lastA.bmdTotal },
      { id: "sleep", name: "Sono & HRV", score: sleep, note: "HRV " + p.wearable.hrvMs + " ms · " + p.wearable.sleepHours },
      { id: "nutri", name: "Nutrição", score: nutri, note: Math.round(totals.protein) + "/" + p.nutrition.targets.protein + "g prot." },
      { id: "mind", name: "Mente & Estresse", score: mind, note: "Humor " + p.wellbeing.todayMood + "/5 · Estresse " + p.wellbeing.todayStress + "/5" },
      { id: "mob", name: "Mobilidade & Dor", score: mob, note: "EVA " + p.workouts.painEva + "/10" },
      { id: "inflam", name: "Inflamação", score: inflam, note: "PCR " + pcr + " · Vit D " + vitd }
    ].map(function (it) { it.cls = status(it.score); return it; });

    var overall = Math.round(list.reduce(function (a, b) { return a + b.score; }, 0) / list.length);
    return { overall: overall, list: list };
  }

  function computePhenoAgeEstimate(p) {
    var hba1c = latestBio(p, "hba1c", 5.3);
    var gli = latestBio(p, "glicemia", 84);
    var pcr = latestBio(p, "pcr", 0.8);
    var ldl = latestBio(p, "ldl", 92);
    var apob = latestBio(p, "apob", 78);
    var hdl = latestBio(p, "hdl", 56);
    var trig = latestBio(p, "trig", 94);
    var vitd = latestBio(p, "vitd", 52);
    var hrv = p.wearable.hrvMs || 60;
    var items = [
      { label: "HbA1c", val: hba1c + "%", impact: hba1c <= 5.4 ? -0.9 : (hba1c <= 5.7 ? 0.2 : 1.1) },
      { label: "Glicemia", val: gli + " mg/dL", impact: gli <= 88 ? -0.5 : 0.6 },
      { label: "PCR-us", val: pcr + " mg/L", impact: pcr <= 1.0 ? -0.8 : 0.9 },
      { label: "ApoB", val: apob + " mg/dL", impact: apob <= 75 ? -0.7 : 0.7 },
      { label: "LDL", val: ldl + " mg/dL", impact: ldl <= 80 ? -0.4 : 0.5 },
      { label: "HDL", val: hdl + " mg/dL", impact: hdl >= 55 ? -0.5 : 0.4 },
      { label: "Triglicerídeos", val: trig + " mg/dL", impact: trig <= 100 ? -0.4 : 0.5 },
      { label: "Vitamina D", val: vitd + " ng/mL", impact: vitd >= 45 ? -0.3 : 0.4 },
      { label: "HRV Noturna", val: hrv + " ms", impact: hrv >= 60 ? -1.0 : (hrv >= 42 ? 0.0 : 1.2) }
    ];
    var delta = Number(items.reduce(function (s, i) { return s + i.impact; }, 0).toFixed(1));
    return { age: Number((p.age + delta).toFixed(1)), delta: delta, items: items };
  }

  function computeFib4(age, ast, alt, platelets) {
    if (!alt || !platelets || alt <= 0 || platelets <= 0) return { score: 0, label: "Dados incompletos", cls: "status-neutral" };
    var score = Number(((age * ast) / (platelets * Math.sqrt(alt))).toFixed(2));
    if (score < 1.3) return { score: score, label: "Baixo risco de fibrose (< 1,30)", cls: "status-ok" };
    if (score <= 2.67) return { score: score, label: "Risco indeterminado (1,30 a 2,67)", cls: "status-warn" };
    return { score: score, label: "Alto risco (investigar elastografia)", cls: "status-alert" };
  }

  function compute1rmSeries(exId, seed) {
    var baseMap = { "supino-inc-h": 30, "supino-reto-b": 86, "hack-45": 120, "legpress45": 220, "agachamento": 110, "remada-cavalinho": 58, "puxada-frente": 68, "hip-thrust": 130, "desenv-halt": 24, "stiff-rdl": 95 };
    var hash = 0;
    for (var i = 0; i < String(exId).length; i++) hash += String(exId).charCodeAt(i);
    var curLoad = baseMap[exId] || (32 + (hash % 48));
    var reps = 8;
    var cur1rm = Number((curLoad * (1 + reps / 30)).toFixed(1));
    return {
      currentLoad: curLoad,
      estimated1rm: cur1rm,
      history: [
        { label: "S1", value: Number((cur1rm * 0.86).toFixed(1)) },
        { label: "S3", value: Number((cur1rm * 0.90).toFixed(1)) },
        { label: "S5", value: Number((cur1rm * 0.93).toFixed(1)) },
        { label: "S7", value: Number((cur1rm * 0.97).toFixed(1)) },
        { label: "Atual", value: cur1rm }
      ]
    };
  }

  function buildLabAiAnswer(state, question) {
    var p = state.patient;
    var q = String(question || "").toLowerCase();
    var idx = window.EncorpeiData.computeClinicalIndices(p);
    var ldl = latestBio(p, "ldl", 92), apob = latestBio(p, "apob", 78), hba1c = latestBio(p, "hba1c", 5.3), gli = latestBio(p, "glicemia", 84), vitd = latestBio(p, "vitd", 52), pcr = latestBio(p, "pcr", 0.8), ferr = latestBio(p, "ferritina", 142);
    if (q.indexOf("ldl") !== -1 || q.indexOf("apob") !== -1 || q.indexOf("colesterol") !== -1 || q.indexOf("cora") !== -1) {
      return "Seu **LDL está em " + ldl + " mg/dL** e **ApoB em " + apob + " mg/dL**. Ambos refletem risco aterogênico; confirme com seu Cardiologista se a meta permanece < 70 mg/dL e mantenha fibras solúveis, ômega-3 e treino aeróbio Z2.";
    }
    if (q.indexOf("glic") !== -1 || q.indexOf("hba1c") !== -1 || q.indexOf("insul") !== -1 || q.indexOf("metab") !== -1) {
      return "Seu **perfil metabólico** mostra Glicemia **" + gli + " mg/dL**, HbA1c **" + hba1c + "%** e **HOMA-IR " + idx.homaIr + "** (" + idx.homaStatus + "). " + (hba1c <= 5.4 ? "Sensibilidade à insulina em faixa ótima." : "Vale revisar carboidratos simples e consistência de treino.");
    }
    if (q.indexOf("vit") !== -1 || q.indexOf("ferrit") !== -1 || q.indexOf("inflam") !== -1 || q.indexOf("pcr") !== -1) {
      return "Sua **Vitamina D está em " + vitd + " ng/mL**, **Ferritina em " + ferr + " ng/mL** e **PCR-us em " + pcr + " mg/L**. " + (pcr <= 1.0 ? "Inflamação baixa (excelente recuperação)." : "PCR elevada merece revisão de sono, infecção recente ou carga de treino.");
    }
    if (q.indexOf("consulta") !== -1 || q.indexOf("pergunt") !== -1 || q.indexOf("resumo") !== -1) {
      var out = p.labs.biomarkers.filter(function (b) { return !window.EncorpeiData.evaluateBiomarker(b).inDoctorRange; }).map(function (b) { return b.name; });
      return "Resumo para levar à consulta: **Idade biológica estimada " + idx.bioAge + " anos** (" + idx.bioDelta + "a), **HOMA-IR " + idx.homaIr + "**, **TG/HDL " + idx.tgHdl + "**. Pontos fora da meta médica rigorosa: **" + (out.length ? out.join(", ") : "nenhum marcador fora do alvo!") + "**.";
    }
    return "Analisei seus 12 marcadores: **HOMA-IR " + idx.homaIr + "**, **HbA1c " + hba1c + "%**, **LDL " + ldl + " mg/dL**, **PCR-us " + pcr + " mg/L** e **HRV " + p.wearable.hrvMs + " ms**. Tente perguntar sobre *LDL/ApoB*, *glicemia/HOMA-IR*, *vitamina D/inflamação* ou *resumo para consulta*. (Apoio educativo, decisão exclusiva do médico · CFM 2.454/2026).";
  }

  /* ==================== SHARED PATIENT RENDERERS ==================== */
  function renderPatientJourneyStrip(state) {
    ensureClinicalState(state);
    var c = state.patient.clinical;
    if (!c.activeJourneyId) return "";
    var j = JOURNEY_CATALOG.find(function (x) { return x.id === c.activeJourneyId; });
    if (!j) return "";
    var wk = Math.min(j.weeks, Math.max(1, c.journeyWeek || 1));
    var pct = Math.round((wk / j.weeks) * 100);
    return (
      '<div class="cs-journey-strip">' +
        '<div>' +
          '<div class="cs-kicker">JORNADA ATIVA · PRACTICE STANDARD</div>' +
          '<strong style="font-size:0.95rem;">' + esc(j.title) + ' · Semana ' + wk + '/' + j.weeks + '</strong>' +
          '<div class="cs-sub">Meta: ' + esc(j.target) + '</div>' +
        '</div>' +
        '<div class="cs-journey-prog">' +
          '<div style="display:flex;justify-content:space-between;font-size:11.5px;margin-bottom:4px;"><span>Progresso</span><strong class="text-gold tabular">' + pct + '%</strong></div>' +
          '<div class="progress-track"><div class="progress-fill is-ok" style="width:' + pct + '%;"></div></div>' +
        '</div>' +
        '<button type="button" class="btn btn-secondary btn-sm" data-cs-action="advance-journey-week">Avançar semana +1</button>' +
      '</div>'
    );
  }

  function renderBodySystemScores(state) {
    ensureClinicalState(state);
    var data = computeBodySystemScores(state);
    return (
      renderPatientJourneyStrip(state) +
      '<section class="cs-section">' +
        '<div class="cs-section-head">' +
          '<div><div class="cs-kicker">PADRÃO SUPERPOWER &amp; FUNCTION HEALTH</div><h2 class="cs-title">Scores por Sistema Corporal (8 Sistemas)</h2><p class="cs-sub">Calculados ao vivo com seus exames, wearable, composição DEXA, nutrição e dor.</p></div>' +
          '<span class="cs-badge-us">Vitalidade Geral: ' + data.overall + '/100</span>' +
        '</div>' +
        '<div class="cs-systems-grid">' +
          data.list.map(function (sys) {
            return (
              '<div class="cs-sys-card">' +
                '<div class="cs-sys-top"><span class="cs-sys-name">' + esc(sys.name) + '</span><span class="cs-sys-score ' + sys.cls + ' tabular">' + sys.score + '</span></div>' +
                '<div class="cs-sys-bar"><span class="' + sys.cls + '" style="width:' + sys.score + '%;"></span></div>' +
                '<div class="cs-sys-note">' + esc(sys.note) + '</div>' +
              '</div>'
            );
          }).join("") +
        '</div>' +
      '</section>'
    );
  }

  function renderLabAiChatAndNotes(state) {
    ensureClinicalState(state);
    var p = state.patient, c = p.clinical;
    var selId = state.ui.selectedBiomarkerId || "ldl";
    var selBm = p.labs.biomarkers.find(function (b) { return b.id === selId; }) || p.labs.biomarkers[0];
    var docNote = (c.biomarkerNotes && c.biomarkerNotes[selBm.id]) || "Acompanhar tendência na próxima coleta semestral junto ao seu médico.";
    var compareRows = p.labs.biomarkers.slice(0, 6).map(function (b) {
      var first = b.history[0].value, curr = b.history[b.history.length - 1].value;
      var diffPct = first ? Math.round(((curr - first) / first) * 100) : 0;
      var cls = (b.betterDirection === "lower" ? diffPct <= 0 : diffPct >= 0) ? "delta-up" : "delta-warn";
      return '<tr><td><strong>' + esc(b.name) + '</strong></td><td class="section-meta">' + first + ' ' + esc(b.unit) + '</td><td class="tabular"><strong>' + curr + ' ' + esc(b.unit) + '</strong></td><td class="' + cls + ' tabular">' + (diffPct > 0 ? "+" : "") + diffPct + '%</td></tr>';
    }).join("");

    return (
      '<section class="cs-section">' +
        '<div class="cs-section-head">' +
          '<div><div class="cs-kicker">PADRÃO FUNCTION HEALTH</div><h2 class="cs-title">Nota Clínica do Biomarcador &amp; Chat IA Privado dos Seus Exames</h2><p class="cs-sub">Nota atual para <strong>' + esc(selBm.name) + '</strong>: ' + esc(docNote) + '</p></div>' +
          '<span class="cs-badge-us">CFM 2.454/2026</span>' +
        '</div>' +
        '<div class="cs-grid-2">' +
          '<div class="cs-chat-box">' +
            '<div class="cs-chat-prompts">' +
              '<button type="button" class="cs-prompt-chip" data-cs-action="lab-chat-prompt" data-q="Como está meu LDL e ApoB?">LDL e ApoB</button>' +
              '<button type="button" class="cs-prompt-chip" data-cs-action="lab-chat-prompt" data-q="Explique minha glicemia e HOMA-IR">Glicemia e HOMA-IR</button>' +
              '<button type="button" class="cs-prompt-chip" data-cs-action="lab-chat-prompt" data-q="Vitamina D e inflamação (PCR)?">Vit D e PCR</button>' +
              '<button type="button" class="cs-prompt-chip" data-cs-action="lab-chat-prompt" data-q="Faça um resumo para minha consulta">Resumo p/ consulta</button>' +
            '</div>' +
            '<div class="cs-chat-messages" id="cs-lab-chat-log">' +
              (c.labChat || []).map(function (msg) {
                var body = esc(msg.text).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\*(.+?)\*/g, "<em>$1</em>");
                return '<div class="cs-chat-bubble ' + (msg.role === "user" ? "is-user" : "is-ai") + '">' + body + '</div>';
              }).join("") +
            '</div>' +
            '<form class="cs-chat-form" id="cs-lab-chat-form">' +
              '<input type="text" name="q" class="input" placeholder="Pergunte sobre seus exames reais..." required>' +
              '<button type="submit" class="btn btn-primary btn-sm">Perguntar IA</button>' +
            '</form>' +
          '</div>' +
          '<div>' +
            '<div style="font-size:0.84rem;font-weight:700;margin-bottom:8px;">Comparativo Semestral (Coleta Inicial → Atual)</div>' +
            '<div class="table-wrap"><table class="data-table"><thead><tr><th>Marcador</th><th>Inicial</th><th>Atual</th><th>Delta</th></tr></thead><tbody>' + compareRows + '</tbody></table></div>' +
          '</div>' +
        '</div>' +
      '</section>'
    );
  }

  function renderPatientMealPlanAndShop(state) {
    ensureClinicalState(state);
    var c = state.patient.clinical, mp = c.mealPlan || {};
    var slotLabels = { cafe: "Café da manhã", almoco: "Almoço", lanche: "Lanche", jantar: "Jantar" };
    var shopItems = [
      { aisle: "Proteínas", items: ["Peito de frango (1,2 kg)", "Filé de salmão (600 g)", "Ovos caipiras (2 dúzias)", "Iogurte proteico (6 un.)"] },
      { aisle: "Carboidratos & Fibras", items: ["Arroz integral / Quinoa", "Batata-doce (1 kg)", "Pão integral artesanal", "Aveia em flocos"] },
      { aisle: "Hortifruti & Gorduras", items: ["Brócolis e aspargos", "Mamão e frutas vermelhas", "Castanhas mix (200 g)", "Azeite extra virgem"] }
    ];
    return (
      '<section class="cs-section">' +
        '<div class="cs-section-head">' +
          '<div><div class="cs-kicker">SINCRONIZADO COM SUA NUTRICIONISTA</div><h2 class="cs-title">Cardápio Estruturado com Substituições &amp; Lista de Compras</h2><p class="cs-sub">Sem improvisar na semana: cada refeição já traz opções equivalentes e lista pronta de mercado.</p></div>' +
          '<button type="button" class="btn btn-secondary btn-sm" data-cs-action="copy-shopping-list">Copiar lista p/ WhatsApp</button>' +
        '</div>' +
        '<div class="cs-meal-plan-grid">' +
          Object.keys(slotLabels).map(function (sk) {
            var m = mp[sk];
            if (!m) return "";
            return (
              '<div class="cs-plan-card">' +
                '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;"><strong>' + esc(slotLabels[sk]) + ' · ' + esc(m.time) + '</strong><span class="status-cell status-ok tabular">' + m.kcal + ' kcal · ' + m.protein + 'g P</span></div>' +
                '<div style="font-size:0.83rem;color:var(--text-primary);">' + esc(m.main) + '</div>' +
                '<div class="section-meta" style="margin-top:2px;">Substituições equivalentes:</div>' +
                '<div class="cs-swap-chips">' + (m.swaps || []).map(function (sw) { return '<span class="cs-swap-chip">⇄ ' + esc(sw) + '</span>'; }).join("") + '</div>' +
              '</div>'
            );
          }).join("") +
        '</div>' +
        '<div class="divider"></div>' +
        '<div style="font-size:0.84rem;font-weight:700;margin-bottom:8px;">Lista de Compras Semanal Automática</div>' +
        '<div class="cs-grid-3">' +
          shopItems.map(function (grp) {
            return '<div class="cs-shop-aisle"><strong style="font-size:0.8rem;color:var(--accent);display:block;margin-bottom:6px;">' + esc(grp.aisle) + '</strong>' +
              grp.items.map(function (it) {
                var chk = !!(c.shoppingChecks && c.shoppingChecks[it]);
                return '<label class="check-row" style="font-size:0.78rem;padding:3px 0;"><input type="checkbox" class="check-box" data-cs-toggle="shop-item" data-item="' + esc(it) + '" ' + (chk ? "checked" : "") + '><span class="' + (chk ? "is-done-text" : "") + '">' + esc(it) + '</span></label>';
              }).join("") +
            '</div>';
          }).join("") +
        '</div>' +
      '</section>'
    );
  }

  function renderPatientPhysioEnhancement(state) {
    ensureClinicalState(state);
    var c = state.patient.clinical, Charts = window.EncorpeiCharts;
    var ck = c.postExerciseCheckin || { lastScore: 2, lastDate: "Hoje", note: "" };
    return (
      '<section class="cs-section">' +
        '<div class="cs-section-head">' +
          '<div><div class="cs-kicker">PADRÃO HINGE &amp; SWORD HEALTH</div><h2 class="cs-title">Histórico de Dor EVA (8 Semanas) &amp; Check-in Pós-Exercício</h2><p class="cs-sub">Registre rapidamente como seu corpo reagiu logo após a sessão para sua equipe ajustar cargas.</p></div>' +
          '<span class="status-cell ' + (ck.lastScore >= 5 ? "status-alert" : "status-ok") + '">Último check-in: EVA ' + ck.lastScore + '/10</span>' +
        '</div>' +
        '<div class="cs-grid-2">' +
          '<div>' + Charts.renderPremiumLineChart(c.evaHistory8w, { height: 158, unit: "/10", color: "warn", ariaLabel: "Dor EVA semanal" }) + '</div>' +
          '<form id="cs-post-ex-checkin-form" style="display:flex;flex-direction:column;gap:9px;">' +
            '<div class="field-group"><label class="field-label">Como ficou a dor imediatamente após o exercício hoje? (0 = zero · 10 = forte)</label><input type="range" name="eva" min="0" max="10" value="' + ck.lastScore + '" style="width:100%;accent-color:var(--accent);"></div>' +
            '<div class="field-group"><label class="field-label">Observação rápida (vai direto para seu fisioterapeuta)</label><input type="text" name="note" class="input" value="' + esc(ck.note) + '" placeholder="Ex.: leve desconforto no final da série"></div>' +
            '<button type="submit" class="btn btn-primary btn-sm">Registrar check-in pós-exercício</button>' +
          '</form>' +
        '</div>' +
      '</section>'
    );
  }

  function renderPatientTrainingEnhancement(state) {
    ensureClinicalState(state);
    var c = state.patient.clinical, Data = window.EncorpeiData, Charts = window.EncorpeiCharts;
    var meso = c.mesocycle;
    var exId = c.selected1rmExId || "supino-inc-h";
    var exObj = Data.EXERCISE_LIBRARY.find(function (x) { return x.id === exId; }) || Data.EXERCISE_LIBRARY[0];
    var ser = compute1rmSeries(exId);
    return (
      '<section class="cs-section">' +
        '<div class="cs-section-head">' +
          '<div><div class="cs-kicker">MESOCICLO &amp; PROGRESSÃO 1RM</div><h2 class="cs-title">' + esc(meso.name) + ' · Semana ' + meso.currentWeek + '/' + meso.totalWeeks + '</h2><p class="cs-sub">Deload programado na Semana ' + meso.deloadWeek + ' · Ficha renova em ' + meso.expiresInDays + ' dias · Consulte o 1RM estimado de todos os 70 aparelhos.</p></div>' +
          '<select class="select select-compact" id="cs-1rm-select" style="max-width:260px;">' +
            Data.EXERCISE_LIBRARY.map(function (it) { return '<option value="' + it.id + '" ' + (it.id === exId ? "selected" : "") + '>[' + esc(it.muscle) + '] ' + esc(it.name) + '</option>'; }).join("") +
          '</select>' +
        '</div>' +
        '<div class="cs-grid-2">' +
          '<div>' + Charts.renderPremiumLineChart(ser.history, { height: 152, unit: "kg", ariaLabel: "1RM estimado" }) + '</div>' +
          '<div style="display:flex;flex-direction:column;gap:8px;justify-content:center;">' +
            '<div class="cs-grid-2"><div class="cs-kpi-pill"><span>Aparelho</span><strong>' + esc(exObj.equipment) + '</strong></div><div class="cs-kpi-pill"><span>1RM estimado (Epley)</span><strong class="text-gold tabular">' + ser.estimated1rm + ' kg</strong></div></div>' +
            '<div class="cs-kpi-pill"><span>Cadência &amp; Descanso recomendado</span><strong>' + esc(exObj.tempo) + ' · ' + exObj.defaultRest + 's · ' + esc(exObj.defaultReps) + ' reps</strong></div>' +
          '</div>' +
        '</div>' +
      '</section>'
    );
  }

  function renderOpenWearableHub(state) {
    ensureClinicalState(state);
    var list = state.patient.clinical.openWearables || [];
    return (
      '<section class="cs-section">' +
        '<div class="cs-section-head">' +
          '<div><div class="cs-kicker">PADRÃO HEADS UP HEALTH &amp; CADENCE</div><h2 class="cs-title">Hub Aberto de Wearables &amp; CGMs</h2><p class="cs-sub">Conecte sua Pulseira H59 ou outros sensores em nuvem (OAuth pronto para ativação em produção).</p></div>' +
          '<span class="cs-badge-us">' + list.filter(function (x) { return x.connected; }).length + ' conectado(s)</span>' +
        '</div>' +
        '<div class="cs-hub-grid">' +
          list.map(function (w) {
            return (
              '<div class="cs-hub-card ' + (w.connected ? "is-connected" : "") + '">' +
                '<div><strong style="font-size:0.84rem;">' + esc(w.name) + '</strong><div class="section-meta">' + esc(w.kind) + ' · ' + esc(w.note) + '</div></div>' +
                '<button type="button" class="btn ' + (w.connected ? "btn-subtle" : "btn-secondary") + ' btn-sm" data-cs-action="toggle-wearable-hub" data-id="' + w.id + '">' + (w.connected ? "Conectado ✓" : "Conectar") + '</button>' +
              '</div>'
            );
          }).join("") +
        '</div>' +
      '</section>'
    );
  }

  /* ==================== PRO SHARED RENDERERS ==================== */
  function renderWhoopUniteSquadBoard(state) {
    ensureClinicalState(state);
    var greens = [], yellows = [], reds = [];
    (state.portfolio || []).forEach(function (pt) {
      if (pt.status === "critico" || pt.status === "sem_dados") reds.push(pt);
      else if (pt.status === "atencao") yellows.push(pt);
      else greens.push(pt);
    });
    function renderCards(list, cls) {
      if (!list.length) return '<div class="section-meta">Nenhum paciente nesta faixa.</div>';
      return list.map(function (pt) {
        return '<button type="button" class="cs-squad-card ' + cls + '" data-action="open-patient-record" data-id="' + pt.id + '"><div style="min-width:0;"><strong style="display:block;font-size:0.82rem;">' + esc(pt.name) + '</strong><span class="section-meta">' + esc(pt.wearableSummary) + '</span></div><strong class="tabular" style="font-size:0.88rem;">' + (pt.status === "sem_dados" ? "5d!" : pt.readiness) + '</strong></button>';
      }).join("");
    }
    return (
      '<section class="cs-section">' +
        '<div class="cs-section-head">' +
          '<div><div class="cs-kicker">PADRÃO WHOOP UNITE · TRIAGEM MATINAL</div><h2 class="cs-title">Painel de Prontidão do Elenco (7 Pacientes Vivos)</h2><p class="cs-sub">Clique em qualquer paciente para abrir seu prontuário individual completo, gráficos e condutas.</p></div>' +
          '<span class="cs-badge-us">' + reds.length + ' prioridade · ' + yellows.length + ' moderar · ' + greens.length + ' pronto</span>' +
        '</div>' +
        '<div class="cs-squad-grid">' +
          '<div class="cs-squad-lane"><div class="cs-squad-lane-head"><span class="delta-alert">● Vermelho · Prioridade</span><span>' + reds.length + '</span></div>' + renderCards(reds, "is-red") + '</div>' +
          '<div class="cs-squad-lane"><div class="cs-squad-lane-head"><span class="delta-warn">● Amarelo · Moderar</span><span>' + yellows.length + '</span></div>' + renderCards(yellows, "is-yellow") + '</div>' +
          '<div class="cs-squad-lane"><div class="cs-squad-lane-head"><span class="delta-up">● Verde · Pronto</span><span>' + greens.length + '</span></div>' + renderCards(greens, "is-green") + '</div>' +
        '</div>' +
      '</section>'
    );
  }

  function renderHaloPreVisitCopilot(state, spec) {
    ensureClinicalState(state);
    var p = state.patient;
    var bp = (p.wearable.bpReadings && p.wearable.bpReadings[0]) || { sys: 122, dia: 78 };
    var up = [], warn = [], next = [];

    if (spec === "personal" || spec === "fisioterapeuta" || spec === "ortopedista") {
      up.push("Adesão às sessões ativa e histórico de progressão atualizado");
      up.push("Prontidão/recuperação atual em " + (p.wearable.hrvMs || 60) + " ms (HRV)");
      if ((p.workouts.painEva || 0) >= 4) warn.push("Dor articular EVA " + p.workouts.painEva + "/10 pede proteção de carga");
      else warn.push("Manter monitoração preventiva de assimetria e dor");
      next.push(spec === "ortopedista" ? "Revisar marco pós-op e ferida operatória" : (spec === "fisioterapeuta" ? "Atualizar escore DASH/KOOS e vídeo guia" : "Definir progressão da semana / Deload"));
    } else {
      var ldl = latestBio(p, "ldl", 92), hba1c = latestBio(p, "hba1c", 5.3);
      up.push("HbA1c em " + hba1c + "% e composição DEXA integrada");
      up.push("MRPA validada: " + bp.sys + "x" + bp.dia + " mmHg · FC " + p.wearable.restingHr + " bpm");
      if (bp.sys >= 135) warn.push("MRPA acima do alvo (< 130/80 mmHg)");
      if (ldl > 80) warn.push("LDL em " + ldl + " mg/dL (revisar meta individual)");
      if (p.wearable.syncState === "atrasada") warn.push("Pulseira sem sincronização recente (bateria " + p.wearable.battery + "%)");
      if (!warn.length) warn.push("Sem alertas críticos nos últimos 30 dias");
      next.push("Registrar evolução SOAP e confirmar próxima jornada 8 a 12 sem");
    }

    return (
      '<div class="cs-halo-card">' +
        '<div class="cs-section-head" style="margin-bottom:0;">' +
          '<div><div class="cs-kicker">COPILOTO IA PRÉ-CONSULTA ("HALO" · HEADS UP HEALTH)</div><strong style="font-size:0.95rem;color:var(--text-primary);">Resumo 30 dias · ' + esc(p.name) + '</strong></div>' +
          '<div class="cs-action-row">' +
            '<button type="button" class="btn btn-secondary btn-sm" data-cs-action="open-soap-modal">+ Evolução SOAP</button>' +
            '<button type="button" class="btn btn-secondary btn-sm" data-cs-action="open-rx-modal">Receita / Pedido PDF</button>' +
            '<button type="button" class="btn btn-primary btn-sm" data-cs-action="open-journey-picker">Ativar Jornada</button>' +
          '</div>' +
        '</div>' +
        '<div class="cs-halo-grid">' +
          '<div class="cs-halo-col is-up"><strong>✓ Melhorou / Estável</strong><ul>' + up.map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") + '</ul></div>' +
          '<div class="cs-halo-col is-warn"><strong>⚠ Atenção / Mudou</strong><ul>' + warn.map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") + '</ul></div>' +
          '<div class="cs-halo-col is-info"><strong>→ Próxima Conduta</strong><ul>' + next.map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") + '</ul></div>' +
        '</div>' +
      '</div>'
    );
  }

  function renderSoapAndRxHistory(state, spec) {
    ensureClinicalState(state);
    var c = state.patient.clinical;
    var notes = c.soapNotes || [];
    var rxs = c.prescriptions || [];
    return (
      '<section class="cs-section cs-section-compact">' +
        '<div class="cs-section-head">' +
          '<div><div class="cs-kicker">PRONTUÁRIO ESTRUTURADO &amp; DOCUMENTOS</div><h2 class="cs-title">Evoluções SOAP (' + notes.length + ') &amp; Pedidos / Receitas (' + rxs.length + ')</h2><p class="cs-sub">Conector pronto para assinatura digital ICP-Brasil (Memed / Vidaas) quando credenciado em produção.</p></div>' +
          '<div class="cs-action-row"><button type="button" class="btn btn-secondary btn-sm" data-cs-action="open-soap-modal">+ Nova SOAP</button><button type="button" class="btn btn-primary btn-sm" data-cs-action="open-rx-modal">Emitir PDF</button></div>' +
        '</div>' +
        '<div class="cs-grid-2">' +
          '<div class="list-stack">' + notes.slice(0, 2).map(function (n) {
            return '<div class="list-row" style="flex-direction:column;align-items:flex-start;gap:4px;"><div style="width:100%;display:flex;justify-content:space-between;"><strong>' + esc(n.author) + '</strong><span class="section-meta">' + esc(n.date) + '</span></div><div class="section-meta"><strong>A:</strong> ' + esc(n.a) + '</div><div class="section-meta"><strong>P:</strong> ' + esc(n.p) + '</div></div>';
          }).join("") + '</div>' +
          '<div class="list-stack">' + rxs.slice(0, 2).map(function (r) {
            return '<div class="list-row"><div><strong>' + esc(r.title) + '</strong><div class="section-meta">' + esc(r.date) + ' · ' + esc((r.items || []).slice(0, 2).join(" · ")) + '</div></div><button type="button" class="btn btn-subtle btn-sm" data-cs-action="preview-rx" data-id="' + r.id + '">Ver PDF</button></div>';
          }).join("") + '</div>' +
        '</div>' +
      '</section>'
    );
  }

  function renderAutomatedJourneysPro(state) {
    ensureClinicalState(state);
    var activeId = state.patient.clinical.activeJourneyId;
    return (
      '<section class="cs-section">' +
        '<div class="cs-section-head">' +
          '<div><div class="cs-kicker">PADRÃO HEALTHIE &amp; PRACTICE BETTER</div><h2 class="cs-title">Jornadas Automatizadas (8 a 12 Semanas)</h2><p class="cs-sub">Ative um programa guiado com marcos semanais para <strong>' + esc(state.patient.name) + '</strong>. Ele reflete instantaneamente no App do Paciente.</p></div>' +
          '<span class="cs-badge-us">9 jornadas prontas</span>' +
        '</div>' +
        '<div class="cs-grid-3">' +
          JOURNEY_CATALOG.map(function (j) {
            var isAct = activeId === j.id;
            return (
              '<div class="cs-plan-card" style="' + (isAct ? "border-color:var(--ok);background:var(--ok-soft);" : "") + '">' +
                '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;"><strong>' + esc(j.title) + '</strong><span class="status-cell status-info">' + j.weeks + ' sem</span></div>' +
                '<div class="section-meta">' + esc(j.target) + '</div>' +
                '<ul style="margin:4px 0 6px;padding-left:16px;font-size:0.75rem;color:var(--text-secondary);">' + j.milestones.map(function (m) { return '<li>' + esc(m) + '</li>'; }).join("") + '</ul>' +
                '<button type="button" class="btn ' + (isAct ? "btn-subtle" : "btn-primary") + ' btn-sm" data-cs-action="activate-journey" data-id="' + j.id + '">' + (isAct ? "Ativa no paciente ✓" : "Ativar jornada") + '</button>' +
              '</div>'
            );
          }).join("") +
        '</div>' +
      '</section>'
    );
  }

  function renderClinicOpsSuite(state) {
    ensureClinicalState(state);
    var ops = state.clinicOps;
    var tiers = [
      { id: "pro", name: "Pro Individual", price: "R$ 290/mês", desc: "1 profissional · até 60 pacientes · marca Encorpei Saúde." },
      { id: "semi_wl", name: "Semi White-Label", price: "R$ 690/mês", desc: "Sua logo e cores com selo Tecnologia Encorpei." },
      { id: "full_wl", name: "Full White-Label", price: "R$ 1.290/mês", desc: "Domínio próprio, sem selo Encorpei e até 250 pacientes." },
      { id: "enterprise", name: "Enterprise / Clubes", price: "Sob consulta", desc: "Multi-unidade, API dedicada, RLS isolado e SSO." }
    ];
    return (
      '<section class="cs-section">' +
        '<div class="cs-section-head">' +
          '<div><div class="cs-kicker">OPERAÇÃO B2B, FROTA H59 &amp; COMPLIANCE</div><h2 class="cs-title">Agenda, Teleconsulta &amp; Frota Piloto Pulseira H59 (6 Unidades)</h2><p class="cs-sub">Modelo Cadence: rastreamento de serial, bateria e alerta proativo para pacientes sem sincronização.</p></div>' +
          '<button type="button" class="btn btn-secondary btn-sm" data-cs-action="open-bind-h59">+ Vincular serial H59</button>' +
        '</div>' +
        '<div class="cs-grid-2">' +
          '<div>' +
            '<div style="font-size:0.84rem;font-weight:700;margin-bottom:8px;">Agenda &amp; Teleconsulta</div>' +
            '<div class="list-stack">' + ops.appointments.map(function (ap) {
              return '<div class="list-row"><div><strong>' + esc(ap.date) + ' · ' + esc(ap.patientName) + '</strong><div class="section-meta">' + esc(ap.type) + ' · ' + esc(ap.status) + '</div></div><div class="cs-action-row"><button type="button" class="btn btn-subtle btn-sm" data-cs-action="send-previsit" data-id="' + ap.id + '">Briefing</button><button type="button" class="btn btn-primary btn-sm" data-cs-action="open-teleconsulta" data-id="' + ap.id + '">Abrir Sala</button></div></div>';
            }).join("") + '</div>' +
          '</div>' +
          '<div>' +
            '<div style="font-size:0.84rem;font-weight:700;margin-bottom:8px;">Frota Piloto H59 (6 Pulseiras)</div>' +
            '<div class="table-wrap"><table class="data-table"><thead><tr><th>Serial</th><th>Paciente</th><th>Bateria</th><th>Status</th></tr></thead><tbody>' +
              ops.h59Fleet.map(function (u) {
                var cls = u.status.indexOf("Sem sync") !== -1 ? "status-alert" : (u.status === "Pareada" ? "status-ok" : "status-info");
                return '<tr><td class="tabular"><strong>' + esc(u.serial) + '</strong></td><td>' + esc(u.patientName) + '</td><td class="tabular">' + u.battery + '%</td><td><span class="status-cell ' + cls + '">' + esc(u.status) + '</span></td></tr>';
              }).join("") +
            '</tbody></table></div>' +
          '</div>' +
        '</div>' +
      '</section>' +
      '<section class="cs-section">' +
        '<div class="cs-section-head"><div><div class="cs-kicker">ESCADA COMERCIAL (INSPIRADA EM HEALTHIE / PRACTICE BETTER)</div><h2 class="cs-title">Planos B2B2C e White-Label</h2><p class="cs-sub">Gateway Stripe / Asaas pronto para credenciamento quando iniciar cobrança recorrente real.</p></div></div>' +
        '<div class="cs-tier-grid">' +
          tiers.map(function (t) {
            var act = ops.commercialTier === t.id;
            return '<div class="cs-tier-card ' + (act ? "is-active" : "") + '"><div><strong>' + esc(t.name) + '</strong><div class="cs-tier-price">' + esc(t.price) + '</div><p class="cs-sub">' + esc(t.desc) + '</p></div><button type="button" class="btn ' + (act ? "btn-primary" : "btn-secondary") + ' btn-sm" data-cs-action="select-tier" data-tier="' + t.id + '">' + (act ? "Plano selecionado ✓" : "Selecionar") + '</button></div>';
          }).join("") +
        '</div>' +
      '</section>' +
      '<section class="cs-section">' +
        '<div class="cs-section-head"><div><div class="cs-kicker">LGPD · ART. 11 &amp; RASTREABILIDADE</div><h2 class="cs-title">Trilha de Auditoria de Acessos (' + state.auditLog.length + ')</h2><p class="cs-sub">Todo acesso e troca de prontuário fica registrado com profissional, especialidade e horário.</p></div></div>' +
        '<div class="table-wrap"><table class="data-table"><thead><tr><th>Data/Hora</th><th>Profissional</th><th>Especialidade</th><th>Paciente</th><th>Ação</th></tr></thead><tbody>' +
          state.auditLog.slice(0, 8).map(function (lg) {
            return '<tr><td class="tabular section-meta">' + esc(lg.time) + '</td><td><strong>' + esc(lg.actor) + '</strong></td><td>' + esc(lg.spec) + '</td><td>' + esc(lg.patient) + '</td><td>' + esc(lg.action) + '</td></tr>';
          }).join("") +
        '</tbody></table></div>' +
      '</section>'
    );
  }

  /* ==================== SPECIALTY ENHANCEMENTS (ALL 9 PANELS!) ==================== */
  function renderSpecialtyTabEnhancement(state, spec, tab) {
    ensureClinicalState(state);
    var p = state.patient, c = p.clinical, Charts = window.EncorpeiCharts, Data = window.EncorpeiData;
    var extra = "";

    /* 1. CARDIOLOGISTA */
    if (spec === "cardiologista" && tab === "cardio_ecg") {
      var prevScore = c.preventRisk.scorePct;
      extra =
        '<section class="cs-section">' +
          '<div class="cs-section-head"><div><div class="cs-kicker">CARDIOLOGIA · PADRÃO CADENCE &amp; MRPA</div><h2 class="cs-title">Curva MRPA 7 Dias (Manhã vs Noite) &amp; Risco CV (PREVENT)</h2></div><span class="cs-badge-us">Risco 10a estimado: ' + prevScore + '%</span></div>' +
          '<div class="cs-grid-2">' +
            '<div>' + Charts.renderMrpaDualChart(c.mrpa7d) + '</div>' +
            '<div style="display:flex;flex-direction:column;gap:9px;">' +
              '<div class="cs-kpi-pill"><span>Calculadora PREVENT / SCORE2 (10 anos)</span><strong class="text-gold">' + prevScore + '% · ' + (prevScore < 5 ? "Risco Baixo" : (prevScore < 10 ? "Risco Intermediário" : "Alto Risco")) + '</strong></div>' +
              '<div class="cs-action-row">' +
                '<label class="check-row" style="font-size:0.78rem;"><input type="checkbox" class="check-box" data-cs-toggle="prev-smoke" ' + (c.preventRisk.smoker ? "checked" : "") + '><span>Tabagismo</span></label>' +
                '<label class="check-row" style="font-size:0.78rem;"><input type="checkbox" class="check-box" data-cs-toggle="prev-dm" ' + (c.preventRisk.diabetes ? "checked" : "") + '><span>Diabetes</span></label>' +
              '</div>' +
              '<div class="list-stack">' + (c.ecgQueue || []).map(function (eq) {
                return '<div class="list-row"><div><strong>ECG ' + esc(eq.date) + '</strong><div class="section-meta">' + eq.bpm + ' bpm · ' + esc(eq.status) + '</div></div><button type="button" class="btn ' + (eq.reviewed ? "btn-subtle" : "btn-primary") + ' btn-sm" data-cs-action="sign-ecg" data-id="' + eq.id + '">' + (eq.reviewed ? "Laudado ✓" : "Assinar laudo") + '</button></div>';
              }).join("") + '</div>' +
              '<button type="button" class="btn btn-secondary btn-sm" data-cs-action="quick-rx-cardio">Pedir Holter + MAPA + Eco</button>' +
            '</div>' +
          '</div>' +
        '</section>';
    }

    /* 2. ENDOCRINOLOGISTA */
    if (spec === "endocrinologista" && (tab === "visao360" || tab === "meds_cardio")) {
      var totals = Data.computeNutritionTotals(state);
      var protPerKg = Number((totals.protein / Math.max(1, p.weightCurrentKg)).toFixed(2));
      var muscleRisk = protPerKg < 1.2 || (p.name.indexOf("Mariana") !== -1 && protPerKg < 1.4);
      extra =
        '<section class="cs-section">' +
          '<div class="cs-section-head"><div><div class="cs-kicker">ENDOCRINOLOGIA · PADRÃO NOOM MED</div><h2 class="cs-title">Escudo Muscular (Muscle Defense) &amp; Curva GLP-1 x Efeitos GI</h2></div><span class="status-cell ' + (muscleRisk ? "status-alert" : "status-ok") + '">' + (muscleRisk ? "⚠ Risco sarcopenia" : "Músculo protegido") + '</span></div>' +
          '<div class="cs-muscle-shield ' + (muscleRisk ? "is-alert" : "is-ok") + '" style="margin-bottom:12px;">' +
            '<div><strong>Proteína atual: ' + protPerKg + ' g/kg (' + Math.round(totals.protein) + ' g/dia)</strong><div class="cs-sub">' + (muscleRisk ? "Abaixo do piso protetor de 1,4 g/kg durante uso de GLP-1." : "Acima do piso protetor para preservar massa magra.") + '</div></div>' +
            '<button type="button" class="btn btn-primary btn-sm" data-cs-action="apply-muscle-defense">Aplicar Escudo Anti-Sarcopenia</button>' +
          '</div>' +
          '<div class="cs-grid-2">' +
            '<div>' + Charts.renderGlp1TitrationChart(c.glp1Weeks) + '</div>' +
            '<form id="cs-glp1-week-form" style="display:flex;flex-direction:column;gap:8px;">' +
              '<strong style="font-size:0.86rem;">Registrar nova semana de titulação</strong>' +
              '<div class="cs-grid-3"><div class="field-group"><label class="field-label">Semana</label><input type="text" name="wk" class="input" value="S12" required></div><div class="field-group"><label class="field-label">Dose (mg)</label><input type="number" step="0.25" name="dose" class="input" value="0.5" required></div><div class="field-group"><label class="field-label">GI (0 a 5)</label><input type="number" min="0" max="5" name="gi" class="input" value="1" required></div></div>' +
              '<button type="submit" class="btn btn-secondary btn-sm">Adicionar semana na curva</button>' +
              '<div class="surface-tint" style="font-size:0.78rem;"><strong>Protocolo de desmame pós-GLP-1:</strong> ' + esc(c.glp1MaintenanceNote) + '</div>' +
            '</form>' +
          '</div>' +
        '</section>';
    }
    if (spec === "endocrinologista" && tab === "exames") {
      var f4 = computeFib4(p.age, c.fib4Inputs.ast, c.fib4Inputs.alt, c.fib4Inputs.platelets);
      extra =
        '<section class="cs-section">' +
          '<div class="cs-section-head"><div><div class="cs-kicker">CGM &amp; TRIAGEM HEPÁTICA</div><h2 class="cs-title">Tempo no Alvo (TIR 70 a 180) &amp; Calculadora FIB-4</h2></div><span class="status-cell ' + f4.cls + '">FIB-4: ' + f4.score + '</span></div>' +
          '<div class="cs-grid-2">' +
            '<div>' + Charts.renderCgmTirBar(c.cgmTir) + '<div class="section-meta" style="margin-top:6px;">Origem: ' + esc(c.cgmTir.source) + '</div></div>' +
            '<form id="cs-fib4-form" style="display:flex;flex-direction:column;gap:8px;">' +
              '<div class="cs-grid-3"><div class="field-group"><label class="field-label">AST</label><input type="number" name="ast" class="input" value="' + c.fib4Inputs.ast + '"></div><div class="field-group"><label class="field-label">ALT</label><input type="number" name="alt" class="input" value="' + c.fib4Inputs.alt + '"></div><div class="field-group"><label class="field-label">Plaquetas</label><input type="number" name="platelets" class="input" value="' + c.fib4Inputs.platelets + '"></div></div>' +
              '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;"><span class="section-meta">' + esc(f4.label) + '</span><button type="submit" class="btn btn-secondary btn-sm">Recalcular FIB-4</button></div>' +
            '</form>' +
          '</div>' +
        '</section>';
    }

    /* 3. NUTRICIONISTA */
    if (spec === "nutricionista" && (tab === "nutricao" || tab === "visao360")) {
      extra =
        renderPatientMealPlanAndShop(state) +
        '<section class="cs-section cs-section-compact">' +
          '<div class="cs-section-head"><div><div class="cs-kicker">ANAMNESE &amp; HISTÓRICO 7 DIAS</div><h2 class="cs-title">Preferências Alimentares &amp; Diário Recente</h2></div><button type="button" class="btn btn-secondary btn-sm" data-cs-action="open-add-swap">+ Adicionar substituição</button></div>' +
          '<div class="cs-grid-2">' +
            '<div class="list-stack"><div class="list-row"><span>Alergias</span><strong>' + esc(c.anamnese.allergies) + '</strong></div><div class="list-row"><span>Intolerâncias</span><strong>' + esc(c.anamnese.intolerances) + '</strong></div><div class="list-row"><span>Aversões</span><strong>' + esc(c.anamnese.aversions) + '</strong></div><div class="list-row"><span>Pico de fome</span><strong>' + esc(c.anamnese.hungerPeak) + '</strong></div></div>' +
            '<div class="list-stack">' + (c.mealHistory7d || []).map(function (d) { return '<div class="list-row"><div><strong>' + esc(d.day) + '</strong><div class="section-meta">' + esc(d.cafe + " · " + d.almoco + " · " + d.jantar) + '</div></div><strong class="text-gold tabular">' + d.kcal + ' kcal</strong></div>'; }).join("") + '</div>' +
          '</div>' +
        '</section>';
    }

    /* 4. FISIOTERAPEUTA */
    if (spec === "fisioterapeuta" && tab === "visao360") {
      var jf = state.ui.csVideoJoint || "todos";
      var vids = jf === "todos" ? FISIO_VIDEO_LIBRARY : FISIO_VIDEO_LIBRARY.filter(function (v) { return v.joint === jf; });
      extra =
        '<section class="cs-section">' +
          '<div class="cs-section-head"><div><div class="cs-kicker">BIBLIOTECA CLÍNICA NATIVA (12 VÍDEOS)</div><h2 class="cs-title">Prescrever Exercício com Vídeo em 1 Clique</h2></div>' +
            '<div class="segmented">' + ["todos", "ombro", "joelho", "quadril", "coluna"].map(function (j) { return '<button type="button" class="segmented-btn ' + (jf === j ? "is-active" : "") + '" data-cs-action="filter-fisio-lib" data-joint="' + j + '">' + (j === "todos" ? "Todos" : j.charAt(0).toUpperCase() + j.slice(1)) + '</button>'; }).join("") + '</div>' +
          '</div>' +
          '<div class="cs-video-grid">' +
            vids.slice(0, 6).map(function (v) {
              return '<div class="cs-video-card"><div><div style="display:flex;justify-content:space-between;gap:4px;"><span class="cs-kicker">' + esc(v.label) + ' · ' + esc(v.dur) + '</span><span class="status-cell status-neutral">' + esc(v.cat) + '</span></div><strong style="font-size:0.86rem;">' + esc(v.name) + '</strong><p class="cs-sub">' + esc(v.cue) + '</p></div><button type="button" class="btn btn-primary btn-sm" data-cs-action="prescribe-video" data-id="' + v.id + '">Prescrever (+1 clique)</button></div>';
            }).join("") +
          '</div>' +
        '</section>';
    }
    if (spec === "fisioterapeuta" && tab === "fisio_adm") {
      extra =
        '<section class="cs-section">' +
          '<div class="cs-section-head"><div><div class="cs-kicker">EVOLUÇÃO CLÍNICA VALIDADA</div><h2 class="cs-title">Curva Histórica EVA (8 sem) &amp; Questionários DASH / KOOS / Oswestry</h2></div></div>' +
          '<div class="cs-grid-2">' +
            '<div>' + Charts.renderPremiumLineChart(c.evaHistory8w, { height: 162, unit: "/10", color: "warn" }) + '</div>' +
            '<form id="cs-ortho-scores-form" style="display:flex;flex-direction:column;gap:9px;">' +
              '<div class="cs-grid-3"><div class="field-group"><label class="field-label">DASH (Ombro)</label><input type="number" name="dash" class="input" value="' + c.orthoScores.dash + '"></div><div class="field-group"><label class="field-label">KOOS (Joelho)</label><input type="number" name="koos" class="input" value="' + c.orthoScores.koos + '"></div><div class="field-group"><label class="field-label">Oswestry (%)</label><input type="number" name="oswestry" class="input" value="' + c.orthoScores.oswestry + '"></div></div>' +
              '<button type="submit" class="btn btn-primary btn-sm">Atualizar escores funcionais</button>' +
              '<div class="surface-tint" style="font-size:0.78rem;">Check-in pós-exercício mais recente: <strong>EVA ' + c.postExerciseCheckin.lastScore + '/10</strong> (' + esc(c.postExerciseCheckin.note) + ')</div>' +
            '</form>' +
          '</div>' +
        '</section>';
    }

    /* 5. PERSONAL TRAINER */
    if (spec === "personal" && (tab === "perf_cargas" || tab === "visao360")) {
      extra =
        renderPatientTrainingEnhancement(state) +
        '<section class="cs-section cs-section-compact">' +
          '<div class="cs-section-head"><div><div class="cs-kicker">PERIODIZAÇÃO &amp; RETENÇÃO</div><h2 class="cs-title">Check-ins Semanais (RPE / Fadiga) &amp; Renovação de Ficha</h2></div><button type="button" class="btn btn-primary btn-sm" data-cs-action="renew-mesocycle">Renovar ficha (+8 sem)</button></div>' +
          '<div class="list-stack">' + (c.weeklyCheckins || []).map(function (ck) { return '<div class="list-row"><div><strong>' + esc(ck.wk) + '</strong> · RPE ' + ck.rpe + ' · Fadiga ' + esc(ck.fatigue) + '<div class="section-meta">' + esc(ck.note) + '</div></div><span class="status-cell status-ok">' + esc(ck.adherence) + '</span></div>'; }).join("") + '</div>' +
        '</section>';
    }

    /* 6. NUTRÓLOGO / LONGEVIDADE */
    if (spec === "nutrologo" && tab === "visao360") {
      var ph = computePhenoAgeEstimate(p);
      var radAxes = [
        { label: "Metabólico", value: 88 },
        { label: "Cardio", value: latestBio(p, "ldl", 92) < 80 ? 90 : 76 },
        { label: "Músculo", value: 86 },
        { label: "Sono/HRV", value: Math.min(96, 40 + (p.wearable.hrvMs || 55)) },
        { label: "Inflam.", value: latestBio(p, "pcr", 0.8) <= 1.0 ? 92 : 68 }
      ];
      extra =
        '<section class="cs-section">' +
          '<div class="cs-section-head"><div><div class="cs-kicker">LONGEVIDADE · PHENOAGE &amp; 5 PILARES</div><h2 class="cs-title">Radar de Longevidade &amp; Idade Biológica Transparente</h2></div><span class="cs-badge-us">PhenoAge: ' + ph.age + ' anos (' + (ph.delta > 0 ? "+" : "") + ph.delta + 'a)</span></div>' +
          '<div class="cs-grid-2">' +
            '<div>' + Charts.renderRadarChart(radAxes) + '</div>' +
            '<div class="list-stack">' + ph.items.map(function (it) { return '<div class="list-row" style="padding:5px 0;"><span>' + esc(it.label) + ' <span class="section-meta">(' + esc(it.val) + ')</span></span><strong class="tabular ' + (it.impact <= 0 ? "delta-up" : "delta-warn") + '">' + (it.impact > 0 ? "+" : "") + it.impact + 'a</strong></div>'; }).join("") + '</div>' +
          '</div>' +
          '<div class="divider"></div><div class="cs-grid-3">' + c.longevityCycles.map(function (cy) { return '<div class="cs-kpi-pill"><span>Ciclo ' + esc(cy.period) + '</span><strong class="delta-up">' + cy.bioDelta + ' anos</strong><div class="section-meta" style="margin-top:3px;">' + esc(cy.summary) + '</div></div>'; }).join("") + '</div>' +
        '</section>';
    }
    if (spec === "nutrologo" && tab === "meds_cardio") {
      var hasStatin = p.medsAndSupps.some(function (m) { return m.name.toLowerCase().indexOf("statin") !== -1; });
      extra =
        '<section class="cs-section">' +
          '<div class="cs-section-head"><div><div class="cs-kicker">MANIPULADOS &amp; SUPLEMENTAÇÃO</div><h2 class="cs-title">Protocolo por Horário &amp; Scanner de Interações</h2></div><button type="button" class="btn btn-primary btn-sm" data-cs-action="open-rx-modal">Gerar PDF da Fórmula</button></div>' +
          (hasStatin ? '<div class="cs-muscle-shield is-ok" style="margin-bottom:10px;"><div><strong>Scanner de interação:</strong> Uso de estatina detectado. Sugestão clínica: avaliar adição de CoQ10 (100 mg/dia) para conforto muscular.</div></div>' : '') +
          '<div class="list-stack">' + c.supplementsSchedule.map(function (sp) {
            return '<div class="list-row"><div><strong>' + esc(sp.slot) + ' · ' + esc(sp.name) + '</strong><div class="section-meta">' + esc(sp.purpose) + '</div></div><span class="status-cell ' + (sp.active ? "status-ok" : "status-neutral") + '">' + (sp.active ? "Ativo" : "Opcional") + '</span></div>';
          }).join("") + '</div>' +
        '</section>';
    }

    /* 7. GERIATRA 60+ */
    if (spec === "geriatra" && (tab === "visao360" || tab === "fisio_adm")) {
      var aga = c.aga;
      var highFall = aga.morse >= 45 || aga.tugSec >= 12;
      extra =
        '<section class="cs-section">' +
          '<div class="cs-section-head"><div><div class="cs-kicker">AVALIAÇÃO GERIÁTRICA AMPLA (AGA)</div><h2 class="cs-title">Risco de Queda, Cognição, Vacinas &amp; Resumo Família</h2></div><span class="status-cell ' + (highFall ? "status-alert" : "status-ok") + '">' + (highFall ? "Alto risco de queda" : "Risco controlado") + '</span></div>' +
          (p.wearable.syncState === "atrasada" ? '<div class="cs-muscle-shield is-alert" style="margin-bottom:10px;"><div><strong>Alerta Proativo 24h:</strong> Pulseira sem sincronizar há mais de 24h. Enviar checagem ao cuidador familiar.</div><button type="button" class="btn btn-primary btn-sm" data-cs-action="copy-family-whatsapp">Avisar família</button></div>' : '') +
          '<div class="cs-grid-2">' +
            '<form id="cs-aga-form" style="display:flex;flex-direction:column;gap:8px;">' +
              '<div class="cs-grid-3"><div class="field-group"><label class="field-label">Morse</label><input type="number" name="morse" class="input" value="' + aga.morse + '"></div><div class="field-group"><label class="field-label">TUG (s)</label><input type="number" step="0.1" name="tugSec" class="input" value="' + aga.tugSec + '"></div><div class="field-group"><label class="field-label">MoCA /30</label><input type="number" name="moca" class="input" value="' + aga.moca + '"></div></div>' +
              '<div class="cs-grid-2"><div class="field-group"><label class="field-label">Fragilidade CFS (1 a 9)</label><input type="number" min="1" max="9" name="cfs" class="input" value="' + aga.cfs + '"></div><div class="field-group"><label class="field-label">SARC-F</label><input type="number" min="0" max="10" name="sarcF" class="input" value="' + aga.sarcF + '"></div></div>' +
              '<div class="cs-action-row"><button type="submit" class="btn btn-primary btn-sm">Salvar AGA</button><button type="button" class="btn btn-secondary btn-sm" data-cs-action="copy-family-whatsapp">Copiar resumo WhatsApp p/ Família</button></div>' +
            '</form>' +
            '<div class="list-stack">' + c.vaccines60.map(function (vc) {
              return '<div class="list-row"><div><strong>' + esc(vc.name) + '</strong><div class="section-meta">' + esc(vc.date) + '</div></div><button type="button" class="btn ' + (vc.status === "Em dia" ? "btn-subtle" : "btn-secondary") + ' btn-sm" data-cs-action="toggle-vac" data-id="' + vc.id + '">' + esc(vc.status) + '</button></div>';
            }).join("") + '</div>' +
          '</div>' +
        '</section>';
    }
    if (spec === "geriatra" && tab === "meds_cardio") {
      var medsOnly = p.medsAndSupps.filter(function (m) { return m.kind === "medicamento"; });
      var beersHits = medsOnly.filter(function (m) { var nm = m.name.toLowerCase(); return nm.indexOf("zolpidem") !== -1 || nm.indexOf("amitriptilina") !== -1 || nm.indexOf("beers") !== -1; });
      extra =
        '<section class="cs-section">' +
          '<div class="cs-section-head"><div><div class="cs-kicker">CONCILIAÇÃO &amp; CRITÉRIOS DE BEERS</div><h2 class="cs-title">Polifarmácia (' + medsOnly.length + ' medicamentos ativos)</h2></div><span class="status-cell ' + (beersHits.length ? "status-alert" : "status-ok") + '">' + (beersHits.length ? beersHits.length + " alerta(s) Beers" : "Sem alertas Beers") + '</span></div>' +
          (beersHits.length ? '<div class="cs-muscle-shield is-alert"><div><strong>Potencialmente inapropriados (Beers 60+):</strong> ' + beersHits.map(function (x) { return esc(x.name); }).join(", ") + '. Risco aumentado de queda e sedação noturna.</div></div>' : '<div class="cs-muscle-shield is-ok"><div>Nenhum fármaco de alto risco pelos Critérios de Beers detectado na lista atual.</div></div>') +
        '</section>';
    }

    /* 8. ORTOPEDISTA */
    if (spec === "ortopedista" && (tab === "visao360" || tab === "fisio_adm")) {
      var protoKey = c.postOp.protocolKey || "lca";
      var proto = POST_OP_PROTOCOLS[protoKey] || POST_OP_PROTOCOLS.lca;
      var wc = c.woundCheck;
      var infRisk = wc.red || wc.heat || wc.discharge || wc.fever;
      extra =
        '<section class="cs-section">' +
          '<div class="cs-section-head"><div><div class="cs-kicker">PROTOCOLOS PÓS-OPERATÓRIOS (D7 A D90)</div><h2 class="cs-title">' + esc(proto.name) + '</h2></div>' +
            '<select class="select select-compact" id="cs-postop-select">' + Object.keys(POST_OP_PROTOCOLS).map(function (k) { return '<option value="' + k + '" ' + (k === protoKey ? "selected" : "") + '>' + esc(POST_OP_PROTOCOLS[k].name) + '</option>'; }).join("") + '</select>' +
          '</div>' +
          '<div class="cs-milestone-rail">' + proto.milestones.map(function (ms) {
            return '<div class="cs-milestone-step ' + (ms.done ? "is-done" : (ms.code === c.postOp.activeMilestone ? "is-active" : "")) + '" data-cs-action="set-postop-ms" data-code="' + ms.code + '"><strong>' + esc(ms.code) + ' · ' + esc(ms.label) + '</strong><span>' + esc(ms.desc) + '</span></div>';
          }).join("") + '</div>' +
          '<div class="cs-muscle-shield ' + (infRisk ? "is-alert" : "is-ok") + '">' +
            '<div><strong>Triagem de Ferida Operatória:</strong> ' + (infRisk ? "Sinal de alerta marcado! Avaliar infecção e antibiótico." : "Cicatriz sem sinais de infecção.") + '</div>' +
            '<div class="cs-action-row">' +
              ["red:Rubor", "heat:Calor", "discharge:Secreção", "fever:Febre"].map(function (pair) {
                var sp = pair.split(":");
                return '<label class="check-row" style="font-size:0.76rem;"><input type="checkbox" class="check-box" data-cs-toggle="wound-' + sp[0] + '" ' + (wc[sp[0]] ? "checked" : "") + '><span>' + sp[1] + '</span></label>';
              }).join("") +
            '</div>' +
          '</div>' +
        '</section>';
    }
    if (spec === "ortopedista" && tab === "exames") {
      extra =
        '<section class="cs-section">' +
          '<div class="cs-section-head"><div><div class="cs-kicker">IMAGEM &amp; PACS / DICOM</div><h2 class="cs-title">Galeria de Laudos &amp; Links de Ressonância / Raio-X</h2></div></div>' +
          '<div class="list-stack">' + c.imagingGallery.map(function (im) {
            return '<div class="list-row"><div><strong>' + esc(im.title) + '</strong><div class="section-meta">' + esc(im.lab) + ' · ' + esc(im.date) + ' · ' + esc(im.status) + '</div></div><span class="status-cell status-info">DICOM/PACS pronto</span></div>';
          }).join("") + '</div>' +
        '</section>';
    }

    /* 9. ENCORPEI PERFORMANCE (CORPO + MENTE) */
    if (spec === "performance" && tab === "visao360") {
      var perfAxes = [
        { label: "VO₂ / Motor", value: Math.min(99, Math.round((c.ergospirometry.vo2Max / 62) * 95)) },
        { label: "Força / DEXA", value: 90 },
        { label: "Sono / HRV", value: Math.min(98, 36 + (p.wearable.hrvMs || 60)) },
        { label: "Foco", value: Math.min(97, c.psychVault.csaiConf * 2.7) },
        { label: "Recupera", value: 92 - (p.workouts.painEva || 0) * 4 }
      ];
      extra =
        '<section class="cs-section">' +
          '<div class="cs-section-head"><div><div class="cs-kicker">ENCORPEI PERFORMANCE · CORPO + MENTE</div><h2 class="cs-title">Radar Integrado, Provas-Alvo (Taper) &amp; DEXA de Temporada</h2></div><span class="cs-badge-us">VO₂ max ' + c.ergospirometry.vo2Max + '</span></div>' +
          '<div class="cs-grid-2">' +
            '<div>' + Charts.renderRadarChart(perfAxes, { color: "#F26430" }) + '</div>' +
            '<div style="display:flex;flex-direction:column;gap:8px;">' +
              '<strong style="font-size:0.84rem;">Provas-Alvo &amp; Contagem Regressiva</strong>' +
              c.targetRaces.map(function (r) {
                return '<div class="cs-kpi-pill"><span>' + esc(r.date) + ' · Taper em ' + r.taperStartDays + 'd antes</span><strong>' + esc(r.name) + ' · <span class="text-gold">' + r.daysLeft + ' dias</span> (' + esc(r.goal) + ')</strong></div>';
              }).join("") +
              '<strong style="font-size:0.84rem;margin-top:4px;">Comparativo DEXA de Temporada</strong>' +
              '<div class="cs-grid-3">' + c.seasonDexa.map(function (dx) { return '<div class="cs-kpi-pill"><span>' + esc(dx.phase) + '</span><strong>' + dx.fatPct + '% · ' + dx.muscleKg + 'kg</strong><div class="section-meta">Assim. ' + dx.asymPct + '%</div></div>'; }).join("") + '</div>' +
            '</div>' +
          '</div>' +
        '</section>';
    }
    if (spec === "performance" && tab === "cardio_ecg") {
      var er = c.ergospirometry;
      extra =
        '<section class="cs-section">' +
          '<div class="cs-section-head"><div><div class="cs-kicker">FISIOLOGIA DE LABORATÓRIO</div><h2 class="cs-title">Ergoespirometria (VO₂ / VCO₂ / VT1 / VT2) &amp; Zonas</h2></div><span class="cs-badge-us">VO₂ max: ' + er.vo2Max + ' mL/kg/min</span></div>' +
          '<div class="cs-grid-2">' +
            '<div>' + Charts.renderErgospirometryChart(er) + '</div>' +
            '<div class="list-stack">' +
              '<div class="list-row"><strong>Z1 a Z2 (Base Aeróbia)</strong><span class="tabular">&lt; ' + er.vt1Hr + ' bpm · ' + esc(er.vt1Pace) + '</span></div>' +
              '<div class="list-row"><strong>Z3 (Tempo / Limiar 1)</strong><span class="tabular">' + er.vt1Hr + ' a ' + er.vt2Hr + ' bpm</span></div>' +
              '<div class="list-row"><strong>Z4 (Limiar Anaeróbio VT2)</strong><span class="tabular text-gold">' + er.vt2Hr + ' bpm · ' + esc(er.vt2Pace) + '</span></div>' +
              '<div class="list-row"><strong>Z5 (Potência VO₂ Max)</strong><span class="tabular delta-alert">' + er.vt2Hr + ' a ' + er.maxHr + ' bpm · ' + er.vo2Watts + 'W</span></div>' +
            '</div>' +
          '</div>' +
        '</section>';
    }
    if (spec === "performance" && tab === "equipe") {
      var pv = c.psychVault, ps = c.psychiatryVault;
      extra =
        '<section class="cs-section">' +
          '<div class="cs-section-head"><div><div class="cs-kicker">COFRES SIGILOSOS · LGPD / CFP / CFM</div><h2 class="cs-title">Sub-Painéis Isolados: Psicólogo Esportivo &amp; Psiquiatra / Sono</h2><p class="cs-sub">Conteúdo clínico protegido por sigilo profissional. Apenas o profissional habilitado destrava as notas.</p></div></div>' +
          '<div class="cs-grid-2">' +
            '<div class="cs-vault-card ' + (pv.unlocked ? "is-unlocked" : "") + '">' +
              '<div style="display:flex;justify-content:space-between;align-items:center;"><strong>Psicólogo Esportivo (CFP)</strong><button type="button" class="btn btn-secondary btn-sm" data-cs-action="toggle-vault" data-vault="psych">' + (pv.unlocked ? "Bloquear cofre" : "Abrir cofre CFP") + '</button></div>' +
              '<div class="cs-grid-3"><div class="cs-kpi-pill"><span>CSAI-2 Cog</span><strong>' + pv.csaiCog + '</strong></div><div class="cs-kpi-pill"><span>CSAI-2 Som</span><strong>' + pv.csaiSom + '</strong></div><div class="cs-kpi-pill"><span>Confiança</span><strong class="delta-up">' + pv.csaiConf + '</strong></div></div>' +
              (pv.unlocked ? '<div class="surface-tint" style="font-size:0.8rem;"><strong>Nota sigilosa (' + esc(pv.lastSession) + '):</strong> ' + esc(pv.privateNote) + '</div>' : '<div class="section-meta">🔒 Notas de psicoterapia criptografadas e ocultas para comissão técnica e demais médicos.</div>') +
            '</div>' +
            '<div class="cs-vault-card ' + (ps.unlocked ? "is-unlocked" : "") + '">' +
              '<div style="display:flex;justify-content:space-between;align-items:center;"><strong>Psiquiatra &amp; Sono (CFM)</strong><button type="button" class="btn btn-secondary btn-sm" data-cs-action="toggle-vault" data-vault="psychiatry">' + (ps.unlocked ? "Bloquear cofre" : "Abrir cofre CFM") + '</button></div>' +
              '<div class="cs-grid-2"><div class="cs-kpi-pill"><span>PSQI Sono</span><strong class="delta-up">' + ps.psqi + '/21</strong></div><div class="cs-kpi-pill"><span>Burnout</span><strong>' + ps.burnoutScore + '/100</strong></div></div>' +
              (ps.unlocked ? '<div class="surface-tint" style="font-size:0.8rem;"><strong>Nota sigilosa (' + esc(ps.lastSession) + '):</strong> ' + esc(ps.privateNote) + '</div>' : '<div class="section-meta">🔒 Prontuário psiquiátrico e eventual farmacoterapia restritos ao médico psiquiatra.</div>') +
            '</div>' +
          '</div>' +
        '</section>';
    }

    if (tab === "visao360") {
      extra += renderSoapAndRxHistory(state, spec);
    }
    return extra;
  }

  /* ==================== MODALS ==================== */
  function openSoapModal() {
    var s = window.EncorpeiData.state, p = s.patient, spec = s.ui.proSpecialty || "cardiologista";
    var bp = (p.wearable.bpReadings && p.wearable.bpReadings[0]) || { sys: 122, dia: 78 };
    _ctx.openModal("Nova Evolução Clínica (SOAP) · " + p.name,
      '<form id="cs-soap-form" style="display:flex;flex-direction:column;gap:10px;">' +
        '<div class="cs-soap-grid">' +
          '<div class="field-group"><label class="field-label">S (Subjetivo)</label><textarea name="s" class="textarea" rows="3" placeholder="Queixas, sono, disposição, sintomas..." required>Boa tolerância à rotina atual, sem sinais de alarme.</textarea></div>' +
          '<div class="field-group"><label class="field-label">O (Objetivo pré-preenchido)</label><textarea name="o" class="textarea" rows="3" required>PA ' + bp.sys + 'x' + bp.dia + ' · FC ' + p.wearable.restingHr + ' bpm · HRV ' + p.wearable.hrvMs + ' ms · Peso ' + p.weightCurrentKg.toFixed(1) + ' kg · EVA ' + p.workouts.painEva + '/10.</textarea></div>' +
          '<div class="field-group"><label class="field-label">A (Avaliação)</label><textarea name="a" class="textarea" rows="3" placeholder="Impressão clínica atual..." required>Evolução positiva com pontos específicos para ajuste na janela atual.</textarea></div>' +
          '<div class="field-group"><label class="field-label">P (Plano)</label><textarea name="p" class="textarea" rows="3" placeholder="Conduta, exames e retorno..." required>Manter acompanhamento, atualizar metas e revisar em 30 dias.</textarea></div>' +
        '</div>' +
        '<div class="modal-actions"><button type="button" class="btn btn-subtle" data-action="close-modal">Cancelar</button><button type="submit" class="btn btn-primary">Salvar SOAP no prontuário</button></div>' +
      '</form>'
    );
  }

  function openRxModal(existingRx) {
    var s = window.EncorpeiData.state, p = s.patient, spec = s.ui.proSpecialty || "cardiologista";
    var sp = s.specialties[spec] || s.specialties.cardiologista;
    var tpl = existingRx || RX_TEMPLATES[spec] || RX_TEMPLATES.cardiologista;
    _ctx.openModal(existingRx ? "Prévia de Documento Clínico (PDF)" : "Emitir Receita / Pedido Digital",
      '<div class="cs-rx-preview">' +
        '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;border-bottom:1px solid #E2DDD2;padding-bottom:10px;margin-bottom:12px;">' +
          '<div><h3>' + esc(tpl.title) + '</h3><div style="font-size:0.78rem;color:#556272;">' + esc(sp.doctorName) + ' · ' + esc(sp.doctorReg) + '</div></div>' +
          '<div style="text-align:right;font-size:0.78rem;color:#556272;"><strong>' + esc(p.name) + '</strong><br>' + esc(nowTime()) + '</div>' +
        '</div>' +
        '<ol style="margin:0 0 14px;padding-left:18px;">' + (tpl.items || []).map(function (it) { return '<li style="margin-bottom:6px;">' + esc(it) + '</li>'; }).join("") + '</ol>' +
        '<div style="font-size:0.74rem;color:#6E7781;border-top:1px dashed #D3CCC0;padding-top:8px;">Conector pronto para assinatura digital ICP-Brasil (Memed / Vidaas) em ambiente de produção.</div>' +
      '</div>' +
      '<div class="modal-actions" style="margin-top:12px;">' +
        '<button type="button" class="btn btn-subtle" data-action="close-modal">Fechar</button>' +
        (!existingRx ? '<button type="button" class="btn btn-secondary" data-cs-action="save-rx-record">Salvar no prontuário</button>' : '') +
        '<button type="button" class="btn btn-primary" data-action="print-monthly-report">Imprimir / Salvar PDF</button>' +
      '</div>'
    );
  }

  /* ==================== GLOBAL EVENT DELEGATION ==================== */
  var _bound = false;
  function init(ctx) {
    if (ctx) _ctx = ctx;
    if (_bound) return;
    _bound = true;

    document.addEventListener("click", function (e) {
      var el = e.target.closest ? e.target.closest("[data-cs-action]") : null;
      if (!el) return;
      var s = window.EncorpeiData.state;
      ensureClinicalState(s);
      var c = s.patient.clinical;
      var act = el.getAttribute("data-cs-action");

      if (act === "lab-chat-prompt") {
        var q = el.getAttribute("data-q") || "";
        c.labChat.push({ role: "user", text: q });
        c.labChat.push({ role: "ai", text: buildLabAiAnswer(s, q) });
        window.EncorpeiData.save(); _ctx.renderMain();
      } else if (act === "advance-journey-week") {
        c.journeyWeek = (c.journeyWeek || 1) + 1;
        window.EncorpeiData.save(); _ctx.renderMain();
        _ctx.showToast("Semana da jornada avançada!");
      } else if (act === "activate-journey") {
        c.activeJourneyId = el.getAttribute("data-id");
        c.journeyWeek = 1;
        window.EncorpeiData.save(); _ctx.renderMain();
        _ctx.showToast("Jornada ativada para " + s.patient.name + "!");
      } else if (act === "open-journey-picker") {
        s.ui.proPage = "protocolos"; window.EncorpeiData.save(); _ctx.renderMain();
      } else if (act === "open-soap-modal") {
        openSoapModal();
      } else if (act === "open-rx-modal") {
        openRxModal(null);
      } else if (act === "save-rx-record") {
        var spKey = s.ui.proSpecialty || "cardiologista";
        var tpl = RX_TEMPLATES[spKey] || RX_TEMPLATES.cardiologista;
        c.prescriptions.unshift({ id: "rx-" + Date.now(), date: nowTime(), spec: spKey, title: tpl.title, items: tpl.items.slice(), signed: "Salvo · pronto p/ ICP-Brasil" });
        window.EncorpeiData.save(); _ctx.closeModal(); _ctx.renderMain();
        _ctx.showToast("Documento salvo no prontuário!");
      } else if (act === "preview-rx") {
        var rxObj = (c.prescriptions || []).find(function (x) { return x.id === el.getAttribute("data-id"); });
        if (rxObj) openRxModal(rxObj);
      } else if (act === "toggle-wearable-hub") {
        var item = (c.openWearables || []).find(function (w) { return w.id === el.getAttribute("data-id"); });
        if (item) {
          item.connected = !item.connected;
          window.EncorpeiData.save(); _ctx.renderMain();
          _ctx.showToast(item.connected ? (item.name + " conectado (demo)!") : (item.name + " desconectado."));
        }
      } else if (act === "copy-shopping-list") {
        var txt = "Lista Semanal Encorpei Saúde:\n- Frango, salmão, ovos, iogurte proteico\n- Arroz integral, batata-doce, pão integral, aveia\n- Brócolis, aspargos, mamão, castanhas, azeite";
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).catch(function () {});
        _ctx.showToast("Lista de compras copiada para o WhatsApp!");
      } else if (act === "sign-ecg") {
        var eq = (c.ecgQueue || []).find(function (x) { return x.id === el.getAttribute("data-id"); });
        if (eq) { eq.reviewed = true; window.EncorpeiData.save(); _ctx.renderMain(); _ctx.showToast("Tira ECG marcada como laudada."); }
      } else if (act === "quick-rx-cardio") {
        var tplC = RX_TEMPLATES.cardiologista;
        c.prescriptions.unshift({ id: "rx-" + Date.now(), date: nowTime(), spec: "cardiologista", title: tplC.title, items: tplC.items.slice(), signed: "Pronto p/ ICP-Brasil" });
        window.EncorpeiData.save(); openRxModal(c.prescriptions[0]);
      } else if (act === "apply-muscle-defense") {
        var targetProt = Math.round(s.patient.weightCurrentKg * 1.8);
        s.patient.nutrition.targets.protein = Math.max(s.patient.nutrition.targets.protein, targetProt);
        window.EncorpeiData.save(); _ctx.renderMain();
        _ctx.showToast("Escudo Muscular aplicado: meta proteica elevada para " + s.patient.nutrition.targets.protein + " g/dia!");
      } else if (act === "open-add-swap") {
        _ctx.openModal("Adicionar substituição ao cardápio",
          '<form id="cs-swap-form" style="display:flex;flex-direction:column;gap:10px;">' +
            '<div class="field-group"><label class="field-label">Refeição</label><select name="slot" class="select"><option value="cafe">Café da manhã</option><option value="almoco">Almoço</option><option value="lanche">Lanche</option><option value="jantar">Jantar</option></select></div>' +
            '<div class="field-group"><label class="field-label">Nova opção equivalente</label><input type="text" name="text" class="input" placeholder="Ex.: Crepioca com 2 ovos + cottage" required></div>' +
            '<div class="modal-actions"><button type="button" class="btn btn-subtle" data-action="close-modal">Cancelar</button><button type="submit" class="btn btn-primary">Publicar no App</button></div>' +
          '</form>'
        );
      } else if (act === "filter-fisio-lib") {
        s.ui.csVideoJoint = el.getAttribute("data-joint") || "todos";
        window.EncorpeiData.save(); _ctx.renderMain();
      } else if (act === "prescribe-video") {
        var v = FISIO_VIDEO_LIBRARY.find(function (x) { return x.id === el.getAttribute("data-id"); });
        if (v) {
          s.patient.physiotherapy.homeExercises.unshift({
            id: "phys-" + Date.now(), name: v.name, joint: v.joint, jointLabel: v.label,
            category: v.cat, location: "Clínica + Casa", sets: v.sets, duration: "6 min",
            frequency: "Diário", prescribedBy: "Rafael Lima (Biblioteca)", videoDuration: v.dur,
            videoUrl: "", demoType: v.demo, cue: v.cue, howToSteps: [v.cue], doneToday: false, doneAt: "", painReported: false
          });
          window.EncorpeiData.save(); _ctx.renderMain();
          _ctx.showToast(v.name + " prescrito ao App do Paciente!");
        }
      } else if (act === "renew-mesocycle") {
        c.mesocycle.currentWeek = 1; c.mesocycle.expiresInDays = 56;
        window.EncorpeiData.save(); _ctx.renderMain();
        _ctx.showToast("Ficha renovada por +8 semanas!");
      } else if (act === "toggle-vac") {
        var vc = (c.vaccines60 || []).find(function (x) { return x.id === el.getAttribute("data-id"); });
        if (vc) { vc.status = vc.status === "Em dia" ? "Pendente" : "Em dia"; window.EncorpeiData.save(); _ctx.renderMain(); }
      } else if (act === "copy-family-whatsapp") {
        var msgFam = "Olá! Resumo semanal de " + s.patient.name + " (Encorpei 60+): sinais vitais estáveis, FC " + s.patient.wearable.restingHr + " bpm, SpO2 " + s.patient.wearable.spo2 + "% e adesão ativa aos remédios. Qualquer dúvida, fale com nossa clínica.";
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(msgFam).catch(function () {});
        _ctx.showToast("Resumo semanal para a família copiado!");
      } else if (act === "set-postop-ms") {
        c.postOp.activeMilestone = el.getAttribute("data-code");
        window.EncorpeiData.save(); _ctx.renderMain();
      } else if (act === "toggle-vault") {
        var vk = el.getAttribute("data-vault");
        if (vk === "psych") c.psychVault.unlocked = !c.psychVault.unlocked;
        else c.psychiatryVault.unlocked = !c.psychiatryVault.unlocked;
        window.EncorpeiData.save(); _ctx.renderMain();
      } else if (act === "send-previsit") {
        var ap = (s.clinicOps.appointments || []).find(function (x) { return x.id === el.getAttribute("data-id"); });
        if (ap) { ap.status = "Briefing enviado"; window.EncorpeiData.save(); _ctx.renderMain(); _ctx.showToast("Briefing pré-consulta enviado!"); }
      } else if (act === "open-teleconsulta") {
        var ap2 = (s.clinicOps.appointments || []).find(function (x) { return x.id === el.getAttribute("data-id"); });
        _ctx.openModal("Sala de Teleconsulta", '<div class="surface-tint" style="margin-bottom:10px;"><strong>' + esc(ap2 ? ap2.patientName : s.patient.name) + '</strong><div class="section-meta">' + esc(ap2 ? ap2.type : "Consulta online") + ' · Pronto para integrar vídeo seguro (Daily / Jitsi / Memed)</div></div><div class="modal-actions"><button type="button" class="btn btn-primary" data-action="close-modal">Fechar sala demo</button></div>');
      } else if (act === "open-bind-h59") {
        _ctx.openModal("Vincular unidade Pulseira H59",
          '<form id="cs-bind-h59-form" style="display:flex;flex-direction:column;gap:10px;">' +
            '<div class="field-group"><label class="field-label">Número de série</label><input type="text" name="serial" class="input" value="H59-BR-006" required></div>' +
            '<div class="field-group"><label class="field-label">Paciente</label><select name="patientId" class="select">' + s.portfolio.map(function (pt) { return '<option value="' + pt.id + '">' + esc(pt.name) + '</option>'; }).join("") + '</select></div>' +
            '<div class="modal-actions"><button type="button" class="btn btn-subtle" data-action="close-modal">Cancelar</button><button type="submit" class="btn btn-primary">Vincular unidade</button></div>' +
          '</form>'
        );
      } else if (act === "select-tier") {
        s.clinicOps.commercialTier = el.getAttribute("data-tier");
        window.EncorpeiData.save(); _ctx.renderMain();
        _ctx.showToast("Plano comercial atualizado!");
      }
    });

    document.addEventListener("change", function (e) {
      var s = window.EncorpeiData.state;
      ensureClinicalState(s);
      var c = s.patient.clinical;
      var t = e.target;
      if (t.id === "cs-1rm-select") { c.selected1rmExId = t.value; window.EncorpeiData.save(); _ctx.renderMain(); return; }
      if (t.id === "cs-postop-select") { c.postOp.protocolKey = t.value; window.EncorpeiData.save(); _ctx.renderMain(); return; }
      var tg = t.getAttribute("data-cs-toggle");
      if (tg === "shop-item") {
        c.shoppingChecks[t.getAttribute("data-item")] = t.checked;
        window.EncorpeiData.save(); _ctx.renderMain();
      } else if (tg === "prev-smoke") {
        c.preventRisk.smoker = t.checked;
        c.preventRisk.scorePct = Number((4.8 + (c.preventRisk.smoker ? 4.2 : 0) + (c.preventRisk.diabetes ? 3.5 : 0)).toFixed(1));
        window.EncorpeiData.save(); _ctx.renderMain();
      } else if (tg === "prev-dm") {
        c.preventRisk.diabetes = t.checked;
        c.preventRisk.scorePct = Number((4.8 + (c.preventRisk.smoker ? 4.2 : 0) + (c.preventRisk.diabetes ? 3.5 : 0)).toFixed(1));
        window.EncorpeiData.save(); _ctx.renderMain();
      } else if (tg && tg.indexOf("wound-") === 0) {
        c.woundCheck[tg.replace("wound-", "")] = t.checked;
        window.EncorpeiData.save(); _ctx.renderMain();
      }
    });

    document.addEventListener("submit", function (e) {
      var s = window.EncorpeiData.state, f = e.target;
      if (!f || !f.id || f.id.indexOf("cs-") !== 0) return;
      e.preventDefault();
      ensureClinicalState(s);
      var c = s.patient.clinical;
      if (f.id === "cs-lab-chat-form") {
        var q = (f.q.value || "").trim();
        if (!q) return;
        c.labChat.push({ role: "user", text: q });
        c.labChat.push({ role: "ai", text: buildLabAiAnswer(s, q) });
        window.EncorpeiData.save(); _ctx.renderMain();
      } else if (f.id === "cs-post-ex-checkin-form") {
        var evVal = Number(f.eva.value) || 0;
        c.postExerciseCheckin = { lastScore: evVal, lastDate: nowTime(), note: (f.note.value || "").trim() };
        s.patient.workouts.painEva = evVal;
        c.evaHistory8w[c.evaHistory8w.length - 1] = { label: "Hoje", value: evVal };
        window.EncorpeiData.save(); _ctx.renderMain();
        _ctx.showToast("Check-in pós-exercício (EVA " + evVal + "/10) salvo e enviado ao Fisio!");
      } else if (f.id === "cs-soap-form") {
        var spec = s.ui.proSpecialty || "cardiologista";
        c.soapNotes.unshift({ id: "soap-" + Date.now(), date: nowTime(), author: s.specialties[spec].doctorName, spec: spec, s: f.s.value.trim(), o: f.o.value.trim(), a: f.a.value.trim(), p: f.p.value.trim() });
        window.EncorpeiData.save(); _ctx.closeModal(); _ctx.renderMain();
        _ctx.showToast("Evolução SOAP salva no prontuário!");
      } else if (f.id === "cs-glp1-week-form") {
        c.glp1Weeks.push({ wk: f.wk.value.trim(), dose: Number(f.dose.value) || 0.5, gi: Number(f.gi.value) || 0, weight: s.patient.weightCurrentKg });
        window.EncorpeiData.save(); _ctx.renderMain();
        _ctx.showToast("Semana adicionada à curva GLP-1!");
      } else if (f.id === "cs-fib4-form") {
        c.fib4Inputs = { ast: Number(f.ast.value) || 20, alt: Number(f.alt.value) || 20, platelets: Number(f.platelets.value) || 220 };
        window.EncorpeiData.save(); _ctx.renderMain();
        _ctx.showToast("FIB-4 recalculado!");
      } else if (f.id === "cs-swap-form") {
        var sl = f.slot.value;
        if (c.mealPlan[sl]) c.mealPlan[sl].swaps.push(f.text.value.trim());
        window.EncorpeiData.save(); _ctx.closeModal(); _ctx.renderMain();
        _ctx.showToast("Substituição publicada no cardápio!");
      } else if (f.id === "cs-ortho-scores-form") {
        c.orthoScores = { dash: Number(f.dash.value) || 0, koos: Number(f.koos.value) || 0, oswestry: Number(f.oswestry.value) || 0 };
        window.EncorpeiData.save(); _ctx.renderMain();
        _ctx.showToast("Escores DASH/KOOS/Oswestry atualizados!");
      } else if (f.id === "cs-aga-form") {
        c.aga = { morse: Number(f.morse.value) || 0, tugSec: Number(f.tugSec.value) || 0, moca: Number(f.moca.value) || 0, cfs: Number(f.cfs.value) || 1, sarcF: Number(f.sarcF.value) || 0 };
        window.EncorpeiData.save(); _ctx.renderMain();
        _ctx.showToast("Avaliação Geriátrica Ampla (AGA) salva!");
      } else if (f.id === "cs-bind-h59-form") {
        var ptObj = s.portfolio.find(function (x) { return x.id === f.patientId.value; });
        var unit = s.clinicOps.h59Fleet.find(function (u) { return u.serial === f.serial.value.trim(); });
        if (unit && ptObj) { unit.patientId = ptObj.id; unit.patientName = ptObj.name; unit.status = "Pareada"; unit.lastSync = "Agora"; }
        window.EncorpeiData.save(); _ctx.closeModal(); _ctx.renderMain();
        _ctx.showToast("Unidade " + f.serial.value.trim() + " vinculada a " + (ptObj ? ptObj.name : "") + "!");
      }
    });
  }

  window.EncorpeiClinical = {
    init: init,
    ensureClinicalState: ensureClinicalState,
    ensureSelectedPatientLoaded: ensureSelectedPatientLoaded,
    switchActivePatient: switchActivePatient,
    renderBodySystemScores: renderBodySystemScores,
    renderLabAiChatAndNotes: renderLabAiChatAndNotes,
    renderPatientMealPlanAndShop: renderPatientMealPlanAndShop,
    renderPatientPhysioEnhancement: renderPatientPhysioEnhancement,
    renderPatientTrainingEnhancement: renderPatientTrainingEnhancement,
    renderOpenWearableHub: renderOpenWearableHub,
    renderWhoopUniteSquadBoard: renderWhoopUniteSquadBoard,
    renderHaloPreVisitCopilot: renderHaloPreVisitCopilot,
    renderAutomatedJourneysPro: renderAutomatedJourneysPro,
    renderClinicOpsSuite: renderClinicOpsSuite,
    renderSpecialtyTabEnhancement: renderSpecialtyTabEnhancement
  };
})();
