(function () {
  var STORAGE_KEY = "encorpei_saude_v7_1_state";

  var SPECIALTY_PATIENT_PACKS = {
    cardiologista: {
      key: "cardiologista",
      slug: "cardiologia",
      path: "/cardiologia",
      label: "Cardiologia",
      shortLabel: "Cardio",
      proTitle: "Cardiologista",
      hasWearable: true,
      accent: "#3AD195",
      hover: "#5CE3AC",
      soft: "rgba(58, 209, 149, 0.14)",
      badge: "COM PULSEIRA BIOMÉTRICA H59 · ECG & MRPA",
      heroTitle: "Seu consultório de Cardiologia conectado 24h ao coração do paciente.",
      heroSub: "Telemonitoramento com pulseira biométrica H59 opcional, ECG de derivação única, pressão MRPA validada, sono e exames lipídicos. Tudo em um app limpo só de coração.",
      heroImgDark: "assets/doctor-fullbleed-dark.jpg",
      heroImgLight: "assets/doctor-fullbleed-light.jpg",
      heroSecondaryDark: "assets/pulseira-fullbleed-dark.jpg",
      heroSecondaryLight: "assets/pulseira-fullbleed-light.jpg",
      marquee: ["ECG Derivação I", "MRPA Validada", "HRV & Recuperação", "Pulseira H59 Opcional", "LDL & ApoB no alvo", "Alertas de arritmia", "Teto de FC no treino"],
      focusedPages: ["hoje", "pulseira", "exames", "remedios", "bemestar"],
      dockTabs: ["hoje", "pulseira", "exames", "remedios", "bemestar"],
      patientTabLabels: { hoje: "Início", pulseira: "Coração", exames: "Exames", remedios: "Remédios", bemestar: "Médico" },
      features: [
        "Ritmo cardíaco, HRV, SpO₂ e sono via Pulseira H59 (Android) ou CSV/Apple Health",
        "Pressão arterial (MRPA) separada da estimativa óptica conforme diretrizes",
        "Alvos médicos de LDL, ApoB, PCR-us e limite de FC para treinos seguros",
        "Orientação médica direta no app e triagem de sinais de alarme 192"
      ],
      homeKicker: "ACOMPANHAMENTO CARDIOLÓGICO · COM PULSEIRA H59",
      homeHeadline: "Coração, Pressão & Ritmo",
      homeSubtitle: "Painel focado do seu cardiologista: ECG, MRPA, sono, exames e medicações."
    },
    endocrinologista: {
      key: "endocrinologista",
      slug: "endocrino",
      path: "/endocrino",
      label: "Endocrinologia",
      shortLabel: "Endócrino",
      proTitle: "Endocrinologista",
      hasWearable: false,
      accent: "#5BA4E6",
      hover: "#7FB9EE",
      soft: "rgba(91, 164, 230, 0.15)",
      badge: "100% NO CELULAR · SEM PULSEIRA · WHITE-LABEL",
      heroTitle: "Metabolismo, GLP-1 e jejum guiado na palma da mão do seu paciente.",
      heroSub: "Acompanhe perda de peso com proteção muscular, fases do jejum (0h a 48h), proteína diária, glicemia, HOMA-IR e evolução DEXA. Sem exigir compra de pulseira.",
      heroImgDark: "assets/app-fasting-dark.jpg",
      heroImgLight: "assets/app-fasting-light.jpg",
      heroSecondaryDark: "assets/app-hero-horizon-dark.jpg",
      heroSecondaryLight: "assets/app-hero-horizon-light.jpg",
      marquee: ["Protocolo GLP-1", "Jejum 16h · 24h · 36h · 48h", "HOMA-IR & HbA1c", "Proteção de Massa Magra", "Meta Proteica Diária", "Sem exigir pulseira", "Exames & Leitura IA"],
      focusedPages: ["hoje", "jejum", "nutricao", "corpo", "exames", "remedios", "bemestar"],
      dockTabs: ["hoje", "jejum", "nutricao", "corpo"],
      patientTabLabels: { hoje: "Início", jejum: "Jejum", nutricao: "Nutrição", corpo: "Corpo" },
      features: [
        "Cronômetro de jejum ao vivo com explicação fisiológica fase por fase (0h → 48h)",
        "Acompanhamento de dose e semana do protocolo GLP-1 com alerta de proteína",
        "Peso, gordura visceral, massa magra DEXA e exames metabólicos com leitura IA",
        "Funciona 100% no celular do paciente, sem necessidade de hardware extra"
      ],
      homeKicker: "ENDOCRINOLOGIA & METABOLOGIA · 100% CELULAR",
      homeHeadline: "Metabolismo, Jejum & GLP-1",
      homeSubtitle: "Painel focado do seu endocrinologista: jejum, peso, proteína, exames e protocolo."
    },
    nutricionista: {
      key: "nutricionista",
      slug: "nutricao",
      path: "/nutricao",
      label: "Nutrição",
      shortLabel: "Nutrição",
      proTitle: "Nutricionista",
      hasWearable: false,
      accent: "#E6C478",
      hover: "#F2D794",
      soft: "rgba(230, 196, 120, 0.15)",
      badge: "100% NO CELULAR · SEM PULSEIRA · WHITE-LABEL",
      heroTitle: "Cardápio real, foto do prato por IA e adesão diária no seu consultório.",
      heroSub: "Seu paciente fotografa Café, Almoço, Lanche e Jantar. A IA estima calorias e macros, atualiza o gráfico de 7 dias e sincroniza direto com o seu painel nutricional.",
      heroImgDark: "assets/meal-salmon-dark.jpg",
      heroImgLight: "assets/meal-salmon.jpg",
      heroSecondaryDark: "assets/meal-bowl.jpg",
      heroSecondaryLight: "assets/meal-bowl-light.jpg",
      marquee: ["Foto do Prato com IA", "Gráfico 7 Dias de Calorias", "Metas de Proteína ao Vivo", "Hidratação Calibrada", "4 Refeições Visuais", "Sem exigir pulseira", "Exames & Composição"],
      focusedPages: ["hoje", "nutricao", "corpo", "exames", "remedios", "bemestar"],
      dockTabs: ["hoje", "nutricao", "corpo", "exames", "bemestar"],
      patientTabLabels: { hoje: "Início", nutricao: "Pratos", corpo: "Corpo", exames: "Exames", bemestar: "Nutri" },
      features: [
        "Scanner visual de refeições (Café, Almoço, Lanche e Jantar) com macros por IA",
        "Gráfico diário de 7 dias comparando consumo real com a meta prescrita",
        "Editor ao vivo de calorias, proteína, carbo, gordura, fibras e água",
        "100% no celular do paciente, sem fricção e sem depender de pulseira"
      ],
      homeKicker: "NUTRIÇÃO CLÍNICA & PRECISÃO · 100% CELULAR",
      homeHeadline: "Pratos IA, Macros & Água",
      homeSubtitle: "Painel focado da sua nutricionista: refeições, calorias 7d, água e evolução."
    },
    fisioterapeuta: {
      key: "fisioterapeuta",
      slug: "fisioterapia",
      path: "/fisioterapia",
      label: "Fisioterapia",
      shortLabel: "Fisio",
      proTitle: "Fisioterapeuta",
      hasWearable: false,
      accent: "#D98A63",
      hover: "#EA9F7A",
      soft: "rgba(217, 138, 99, 0.15)",
      badge: "100% NO CELULAR · SEM PULSEIRA · WHITE-LABEL",
      heroTitle: "Reabilitação clínica com vídeos guiados e acompanhamento real fora da clínica.",
      heroSub: "Plano de tratamento editável por você e pelo paciente, exercícios com vídeo demonstrativo, cadência respiratória, escala de dor EVA e evolução de amplitude (ADM).",
      heroImgDark: "assets/app-physio-dark.jpg",
      heroImgLight: "assets/app-physio-light.jpg",
      heroSecondaryDark: "assets/hero-beach.jpg",
      heroSecondaryLight: "assets/hero-beach-light.jpg",
      marquee: ["Plano de Tratamento 6/12", "Vídeos Demonstrativos", "Cadência Respiratória", "Escala de Dor EVA", "Amplitude Articular (ADM)", "Sem exigir pulseira", "Acompanhamento Remoto"],
      focusedPages: ["hoje", "fisioterapia", "corpo", "bemestar"],
      dockTabs: ["hoje", "fisioterapia", "corpo", "bemestar"],
      patientTabLabels: { hoje: "Início", fisioterapia: "Tratam.", corpo: "Dor/Corpo", bemestar: "Fisio" },
      features: [
        "Plano clínico completo: diagnóstico, fase, modalidade e progresso de sessões",
        "Exercícios em casa com link de vídeo ou animação biomecânica guiada",
        "Check-in diário de execução e alerta imediato se o paciente relatar dor",
        "App super limpo (4 abas) sem distrações de dieta, jejum ou academia"
      ],
      homeKicker: "FISIOTERAPIA & REABILITAÇÃO · 100% CELULAR",
      homeHeadline: "Tratamento, Vídeos & Dor",
      homeSubtitle: "Painel focado do seu fisioterapeuta: sessões, exercícios guiados, ADM e EVA."
    },
    personal: {
      key: "personal",
      slug: "personal",
      path: "/personal",
      label: "Personal Trainer",
      shortLabel: "Personal",
      proTitle: "Personal Trainer",
      hasWearable: false,
      accent: "#8DA4FF",
      hover: "#A9BCFF",
      soft: "rgba(141, 164, 255, 0.15)",
      badge: "100% NO CELULAR · SEM PULSEIRA · WHITE-LABEL",
      heroTitle: "Treinos de alto nível com 70 aparelhos, cargas e evolução muscular real.",
      heroSub: "Monte fichas semanais em segundos, acompanhe séries, descanso, recordes pessoais (PRs), volume por grupo muscular e restrições da fisioterapia em um app com a sua marca.",
      heroImgDark: "assets/hero-gym.jpg",
      heroImgLight: "assets/hero-gym-light.jpg",
      heroSecondaryDark: "assets/hero-basketball.jpg",
      heroSecondaryLight: "assets/hero-basketball-light.jpg",
      marquee: ["70 Aparelhos de Academia", "Cronômetro de Descanso", "Progressão de Cargas", "Volume Muscular Semanal", "ACWR & Recordes (PR)", "Sem exigir pulseira", "White-Label do Personal"],
      focusedPages: ["hoje", "treinos", "corpo", "nutricao", "bemestar"],
      dockTabs: ["hoje", "treinos", "corpo", "nutricao", "bemestar"],
      patientTabLabels: { hoje: "Início", treinos: "Treino", corpo: "Músculos", nutricao: "Dieta", bemestar: "Coach" },
      features: [
        "Montador profissional com 70 aparelhos e publicação instantânea no app do aluno",
        "Registro de séries, cargas, RPE, drop-set e cronômetro de descanso integrado",
        "Mapa muscular segmentar e gráfico semanal de estímulo por grupo",
        "Sigilo LGPD preservado: o personal vê treino e metas, sem exames médicos privados"
      ],
      homeKicker: "TREINAMENTO & PERFORMANCE · 100% CELULAR",
      homeHeadline: "Treino, Cargas & Músculos",
      homeSubtitle: "Painel focado do seu personal: ficha do dia, evolução de cargas e mapa muscular."
    },
    nutrologo: {
      key: "nutrologo",
      slug: "longevidade",
      path: "/longevidade",
      label: "Nutrologia & Longevidade",
      shortLabel: "Longevidade",
      proTitle: "Nutrólogo / Longevidade",
      hasWearable: true,
      accent: "#C99A4E",
      hover: "#DFB772",
      soft: "rgba(201, 154, 78, 0.16)",
      badge: "EXAMES IA · DEXA · PULSEIRA H59 OPCIONAL · WHITE-LABEL",
      heroTitle: "Longevidade preventiva, exames ótimos e composição DEXA com a marca da sua clínica.",
      heroSub: "Reúna biomarcadores preventivos com IA, densitometria DEXA, suplementação personalizada e recuperação via Pulseira H59 opcional em um app de alto padrão.",
      heroImgDark: "assets/spec-long-hero-1.jpg",
      heroImgLight: "assets/spec-long-hero-1.jpg",
      heroSecondaryDark: "assets/spec-long-sig.jpg",
      heroSecondaryLight: "assets/spec-long-sig.jpg",
      marqueeItems: ["Alvos Preventivos Ótimos", "Idade Biológica & ApoB", "DEXA & Massa Magra", "Suplementação Sob Medida", "Pulseira H59 Opcional", "HRV & Sono Profundo", "White-Label Premium"],
      focusedPages: ["hoje", "exames", "corpo", "remedios", "pulseira"],
      dockTabs: ["hoje", "exames", "corpo", "remedios", "pulseira"],
      patientTabLabels: { hoje: "Início", exames: "Exames IA", corpo: "DEXA", remedios: "Protocolo", pulseira: "Recuperação" },
      features: [
        "Painel de biomarcadores preventivos com metas ótimas (ApoB, Vit D, Testo, PCR-us, HOMA-IR)",
        "Acompanhamento de composição DEXA, gordura visceral e proteção de massa magra",
        "Protocolo diário de suplementos e ativos com lembretes e adesão 30 dias",
        "Pulseira H59 opcional para cruzar HRV, sono profundo e recuperação ao plano médico"
      ],
      homeKicker: "NUTROLOGIA & LONGEVIDADE · COM PULSEIRA H59 OPCIONAL",
      homeHeadline: "Longevidade, DEXA & Alvos Ótimos",
      homeSubtitle: "Painel focado do seu nutrólogo: exames IA, composição, suplementação e recuperação."
    },
    geriatra: {
      key: "geriatra",
      slug: "geriatria",
      path: "/geriatria",
      label: "Geriatria 60+",
      shortLabel: "Sênior",
      proTitle: "Geriatra",
      hasWearable: true,
      accent: "#45B5AA",
      hover: "#68CEC4",
      soft: "rgba(69, 181, 170, 0.15)",
      badge: "COM PULSEIRA H59 · MODO CUIDADOR 60+ · WHITE-LABEL",
      heroTitle: "Cuidado 60+ contínuo com sinais vitais, remédios e tranquilidade para toda a família.",
      heroSub: "Acompanhe batimentos, SpO₂, pressão MRPA, sono, adesão a medicamentos e mobilidade leve com Pulseira H59 e acesso somente leitura para o familiar autorizado.",
      heroImgDark: "assets/spec-geria-hero-1.jpg",
      heroImgLight: "assets/spec-geria-hero-1.jpg",
      heroSecondaryDark: "assets/spec-geria-sig.jpg",
      heroSecondaryLight: "assets/spec-geria-sig.jpg",
      marqueeItems: ["Pulseira H59 no Pulso", "Modo Cuidador Familiar", "Lembrete de Remédios", "MRPA & SpO₂ 24h", "Mobilidade Leve 60+", "Alerta 192 em 1 Toque", "White-Label da Clínica"],
      focusedPages: ["hoje", "remedios", "pulseira", "fisioterapia", "bemestar"],
      dockTabs: ["hoje", "remedios", "pulseira", "fisioterapia", "bemestar"],
      patientTabLabels: { hoje: "Início", remedios: "Remédios", pulseira: "Sinais", fisioterapia: "Mobilidade", bemestar: "Cuidador" },
      features: [
        "Monitoramento contínuo via Pulseira H59 opcional: FC, SpO₂, sono e rotina diária",
        "Controle simples de horários de remédios, estoque e adesão autorrelatada",
        "Exercícios guiados leves para força funcional, equilíbrio e prevenção de quedas",
        "Modo Cuidador Familiar (somente leitura) revogável pelo paciente conforme LGPD"
      ],
      homeKicker: "GERIATRIA & CUIDADO 60+ · PULSEIRA H59 & CUIDADOR",
      homeHeadline: "Vitalidade, Remédios & Sinais 60+",
      homeSubtitle: "Painel focado do seu geriatra: medicações, sinais vitais, mobilidade e família."
    },
    ortopedista: {
      key: "ortopedista",
      slug: "ortopedia",
      path: "/ortopedia",
      label: "Ortopedia",
      shortLabel: "Ortopedia",
      proTitle: "Ortopedista",
      hasWearable: false,
      accent: "#7894B8",
      hover: "#97B1D1",
      soft: "rgba(120, 148, 184, 0.16)",
      badge: "100% NO CELULAR · SEM PULSEIRA · PÓS-OP & DOR",
      heroTitle: "Pós-operatório, controle de dor e retorno ao esporte conectados fora do consultório.",
      heroSub: "Acompanhe evolução da dor (EVA), amplitude articular (ADM), laudos de imagem e exercícios guiados integrados ao fisioterapeuta parceiro. 100% no celular.",
      heroImgDark: "assets/spec-orto-hero-1.jpg",
      heroImgLight: "assets/spec-orto-hero-1.jpg",
      heroSecondaryDark: "assets/spec-orto-sig.jpg",
      heroSecondaryLight: "assets/spec-orto-sig.jpg",
      marqueeItems: ["Pós-Op Estruturado", "Escala de Dor EVA", "Amplitude Articular (ADM)", "Laudos & Ressonância IA", "Sincronia c/ Fisioterapia", "100% no Celular", "Retorno Seguro ao Esporte"],
      focusedPages: ["hoje", "fisioterapia", "corpo", "exames"],
      dockTabs: ["hoje", "fisioterapia", "corpo", "exames"],
      patientTabLabels: { hoje: "Início", fisioterapia: "Pós-Op", corpo: "Dor/ADM", exames: "Laudos" },
      features: [
        "Linha do tempo pós-operatória (Pré-Op → Pós-Op → Retorno) com metas de movimento",
        "Check-in de dor articular (EVA 0-10) com alerta rápido em caso de piora",
        "Histórico visual de amplitude articular (ADM) e exercícios integrados à Fisioterapia",
        "Upload de laudos e exames ortopédicos, 100% no celular e sem exigir pulseira"
      ],
      homeKicker: "ORTOPEDIA & REABILITAÇÃO · 100% CELULAR",
      homeHeadline: "Pós-Op, Dor EVA & Retorno",
      homeSubtitle: "Painel focado do seu ortopedista: protocolo articular, ADM, dor e laudos."
    },
    performance: {
      key: "performance",
      slug: "performance",
      path: "/performance",
      label: "Performance",
      shortLabel: "Performance",
      proTitle: "Performance",
      hasWearable: true,
      accent: "#F26430",
      hover: "#FF8254",
      soft: "rgba(242, 100, 48, 0.16)",
      badge: "ALTA PERFORMANCE · CORPO, MENTE & EQUIPE INTEGRADA · PULSEIRA H59",
      heroTitle: "Vá além do seu limite. Busque a melhor performance da sua vida.",
      heroSub: "Conecte Médico do Esporte, Cardiologista, Nutricionista, Fisioterapeuta, Personal, Psicólogo e Psiquiatra em torno de um só objetivo: a sua evolução máxima.",
      heroImgDark: "assets/spec-perf-vo2-hero.jpg",
      heroImgLight: "assets/spec-perf-vo2-hero.jpg",
      heroSecondaryDark: "assets/spec-perf-sig.jpg",
      heroSecondaryLight: "assets/spec-perf-sig.jpg",
      marqueeItems: ["Corpo + Mente Integrados", "Pulseira H59 · HRV & VO₂", "Psicólogo & Psiquiatra", "ACWR & Recordes (PR)", "Nutrição de Combustível", "Fisioterapia Preventiva", "White-Label para Centros & Clubes"],
      focusedPages: ["hoje", "pulseira", "treinos", "nutricao", "corpo", "exames", "fisioterapia", "bemestar"],
      dockTabs: ["hoje", "pulseira", "treinos", "nutricao", "bemestar"],
      patientTabLabels: { hoje: "Início", pulseira: "Prontidão", treinos: "Treino", nutricao: "Combustível", bemestar: "Mente/Equipe" },
      features: [
        "Sala de guerra multidisciplinar com 6 frentes: Médico, Nutri, Personal, Fisio, Psicólogo e Psiquiatra",
        "Pulseira H59 integrada cruzando HRV, sono profundo, prontidão e carga aguda/crônica (ACWR)",
        "Blindagem mental com foco, sono e manejo de pressão, preservando o sigilo das sessões clínicas (LGPD)",
        "White-Label completo para centros de performance, assessorias esportivas e clubes"
      ],
      homeKicker: "ENCORPEI PERFORMANCE · CORPO, MENTE & PULSEIRA H59",
      homeHeadline: "Prontidão, Carga & Mente",
      homeSubtitle: "Hub de alta performance unindo sua equipe esportiva, biológica e mental em um só lugar."
    }
  };

  var FUTURE_PROFESSIONS = [
    { label: "Psiquiatria & Psicologia Clínica (Avulso)", desc: "Check-in diário de humor, sono, HRV, estresse e adesão terapêutica." },
    { label: "Ginecologia & Saúde da Mulher", desc: "Climatério, menopausa, exames hormonais, massa óssea (DEXA) e suplementação." },
    { label: "Estética Avançada & Pós-Operatório", desc: "Protocolos corporais, medidas, hidratação, proteína e evolução White-Label." },
    { label: "Clubes, Assessorias & Empresas", desc: "Gestão de dezenas de atletas ou executivos com painel consolidado e marca própria." }
  ];

  var ALL_PATIENT_PAGES = ["hoje", "visao360", "nutricao", "jejum", "fisioterapia", "treinos", "corpo", "exames", "remedios", "pulseira", "bemestar"];

  function resolveVerticalFromUrl() {
    try {
      var pathname = String(window.location.pathname || "/").toLowerCase().replace(/\/+$/, "");
      var params = new URLSearchParams(window.location.search || "");
      var q = String(params.get("para") || params.get("especialidade") || params.get("vertical") || "").toLowerCase().trim();
      var candidates = [q, pathname.replace(/^\/+/, "")];
      var mapSlug = {
        cardiologia: "cardiologista", cardiologista: "cardiologista", cardio: "cardiologista",
        endocrino: "endocrinologista", endocrinologia: "endocrinologista", endocrinologista: "endocrinologista",
        nutricao: "nutricionista", nutricionista: "nutricionista", nutri: "nutricionista",
        fisioterapia: "fisioterapeuta", fisioterapeuta: "fisioterapeuta", fisio: "fisioterapeuta",
        personal: "personal", "personal-trainer": "personal", academia: "personal", treino: "personal",
        longevidade: "nutrologo", nutrologia: "nutrologo", nutrologo: "nutrologo", esporte: "nutrologo", "medicina-do-esporte": "nutrologo",
        geriatria: "geriatra", geriatra: "geriatra", senior: "geriatra", idosos: "geriatra", "60mais": "geriatra",
        ortopedia: "ortopedista", ortopedista: "ortopedista", dor: "ortopedista", joelho: "ortopedista", coluna: "ortopedista",
        performance: "performance", performace: "performance", atleta: "performance", atletas: "performance", "alta-performance": "performance",
        b2c: "b2c", encorpei: "b2c", completo: "b2c"
      };
      for (var i = 0; i < candidates.length; i++) {
        if (candidates[i] && mapSlug[candidates[i]]) return mapSlug[candidates[i]];
      }
    } catch (e) {}
    return "";
  }

  function getPatientExperienceConfig(state) {
    var ui = (state && state.ui) || {};
    var clinic = (state && state.clinic) || {};
    var origin = ui.patientOrigin === "b2b" ? "b2b" : "b2c";
    var spec = (ui.patientSpecialty && SPECIALTY_PATIENT_PACKS[ui.patientSpecialty])
      ? ui.patientSpecialty
      : (clinic.primarySpecialty && SPECIALTY_PATIENT_PACKS[clinic.primarySpecialty] ? clinic.primarySpecialty : "cardiologista");
    var pack = SPECIALTY_PATIENT_PACKS[spec];
    var scope = origin === "b2c" ? "completo" : (clinic.patientAppScope === "completo" ? "completo" : "focado");
    var isFocused = origin === "b2b" && scope === "focado";
    var hasWearable = origin === "b2c" || Boolean(pack && pack.hasWearable);
    var allowedPages = isFocused
      ? pack.focusedPages.slice()
      : ALL_PATIENT_PAGES.filter(function (pg) { return hasWearable || pg !== "pulseira"; });
    return {
      origin: origin,
      scope: scope,
      isFocused: isFocused,
      specialty: spec,
      pack: pack,
      allowedPages: allowedPages,
      hasWearable: hasWearable,
      scopeLabel: origin === "b2c"
        ? "Encorpei Saúde · B2C Completo (360º)"
        : (isFocused ? pack.label + " · Modo Focado" : pack.label + " · Modo Completo (360º)")
    };
  }

  var WHITE_LABEL_PRESETS = [
    {
      id: "encorpei_b2c",
      mode: "b2c",
      label: "Encorpei Saúde (B2C)",
      desc: "Venda direta ao consumidor · Marca própria",
      whiteLabelEnabled: false,
      brandName: "Encorpei Saúde",
      tagline: "Seja o CEO da sua própria saúde",
      slug: "encorpei",
      domain: "encorpei-saude.vercel.app",
      inviteCode: "ENCORPEI-360",
      accent: "#E8CF96",
      hover: "#F5E2B4",
      soft: "rgba(232, 207, 150, 0.14)",
      showPoweredBy: false
    },
    {
      id: "cardiovida",
      mode: "wl",
      label: "Instituto CardioVida",
      desc: "Cardiologia · White-Label",
      whiteLabelEnabled: true,
      brandName: "Instituto CardioVida",
      tagline: "Cardiologia Preventiva & Longevidade 360º",
      slug: "cardiovida",
      domain: "app.institutocardiovida.com.br",
      inviteCode: "CARDIOVIDA-2026",
      accent: "#22A978",
      hover: "#3AD195",
      soft: "rgba(58, 209, 149, 0.15)",
      showPoweredBy: true
    },
    {
      id: "lumina_endo",
      mode: "wl",
      label: "Clínica Lumina",
      desc: "Endocrinologia & Metabologia · White-Label Puro",
      whiteLabelEnabled: true,
      brandName: "Clínica Lumina",
      tagline: "Metabolismo, Jejum & Composição Corporal",
      slug: "lumina",
      domain: "saude.clinicalumina.com.br",
      inviteCode: "LUMINA-2026",
      accent: "#4A90D9",
      hover: "#70ADEB",
      soft: "rgba(74, 144, 217, 0.16)",
      showPoweredBy: false
    },
    {
      id: "move_fisio",
      mode: "wl",
      label: "Studio Move",
      desc: "Fisioterapia & Esporte · White-Label",
      whiteLabelEnabled: true,
      brandName: "Studio Move",
      tagline: "Reabilitação Clínica & Performance",
      slug: "studiomove",
      domain: "app.studiomove.com.br",
      inviteCode: "MOVE-2026",
      accent: "#C97A55",
      hover: "#DE9572",
      soft: "rgba(201, 122, 85, 0.15)",
      showPoweredBy: true
    }
  ];

  function buildBrandInitials(name) {
    var clean = String(name || "MC")
      .replace(/^(cl[ií]nica|instituto|centro|studio|espa[çc]o|grupo|dr\.?|dra\.?)\s+/i, "")
      .trim();
    var parts = (clean || String(name || "MC")).split(/\s+/).filter(Boolean);
    if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
    var single = parts[0] || "MC";
    var caps = single.match(/[A-ZÀ-Ú]/g);
    if (caps && caps.length >= 2) return (caps[0] + caps[1]).toUpperCase();
    return single.slice(0, 2).toUpperCase();
  }

  function sanitizeBrandSlug(val) {
    return String(val || "")
      .toLowerCase()
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 32) || "minha-clinica";
  }

  function buildDefaultClinic() {
    return {
      whiteLabelEnabled: false,
      primarySpecialty: "cardiologista",
      patientAppScope: "focado",
      name: "Encorpei Saúde",
      clinicDisplayName: "Instituto Encorpei Longevidade",
      customBrandName: "Instituto CardioVida",
      customTagline: "Cardiologia Preventiva & Longevidade 360º",
      customLogoDataUrl: "",
      customSlug: "cardiovida",
      customDomain: "app.institutocardiovida.com.br",
      inviteCode: "CARDIOVIDA-2026",
      showPoweredBy: true,
      wlAccent: "#22A978",
      wlAccentHover: "#3AD195",
      wlAccentSoft: "rgba(58, 209, 149, 0.15)",
      accent: "#E8CF96",
      accentHover: "#F5E2B4",
      accentSoft: "rgba(232, 207, 150, 0.14)",
      planName: "Clínica Multidisciplinar White-Label",
      seatsUsed: 68,
      seatsLimit: 250,
      h59Allocated: 54,
      h59Stock: 26,
      monthlyProgramRevenue: 48600
    };
  }

  function getActiveBrand(state) {
    var c = (state && state.clinic) || buildDefaultClinic();
    if (!c.whiteLabelEnabled) {
      return {
        isWhiteLabel: false,
        name: "Encorpei Saúde",
        tagline: "Seja o CEO da sua própria saúde",
        logoDataUrl: "",
        initials: "ES",
        slug: "encorpei",
        domain: "encorpei-saude.vercel.app",
        inviteCode: "ENCORPEI-360",
        accent: "#E8CF96",
        accentHover: "#F5E2B4",
        accentSoft: "rgba(232, 207, 150, 0.14)",
        showPoweredBy: false,
        poweredByText: ""
      };
    }
    var nm = String(c.customBrandName || "Minha Clínica").trim() || "Minha Clínica";
    var sl = sanitizeBrandSlug(c.customSlug || nm);
    return {
      isWhiteLabel: true,
      name: nm,
      tagline: String(c.customTagline || "Medicina de Longevidade").trim(),
      logoDataUrl: c.customLogoDataUrl || "",
      initials: buildBrandInitials(nm),
      slug: sl,
      domain: c.customDomain || ("app." + sl + ".com.br"),
      inviteCode: String(c.inviteCode || "CLINICA-2026").trim(),
      accent: c.wlAccent || "#22A978",
      accentHover: c.wlAccentHover || "#3AD195",
      accentSoft: c.wlAccentSoft || "rgba(58, 209, 149, 0.15)",
      showPoweredBy: !!c.showPoweredBy,
      poweredByText: c.showPoweredBy ? "Tecnologia Encorpei Saúde" : ""
    };
  }

  var FASTING_PROTOCOLS = [
    { hours: 16, code: "16h", label: "16h · Metabólico", risk: "baixo", requiresDoctor: false, badge: "Diário", summary: "Queda da insulina basal, maior foco e flexibilidade metabólica na rotina diária." },
    { hours: 24, code: "24h", label: "24h · Autofagia", risk: "moderado", requiresDoctor: false, badge: "Intermediário", summary: "Depleção de glicogênio hepático, cetose leve e ativação inicial de autofagia celular." },
    { hours: 36, code: "36h", label: "36h · Reset Insulínico", risk: "alto", requiresDoctor: true, badge: "Supervisão Endócrino", summary: "Redução marcante da resistência insulínica (HOMA-IR) e autofagia sustentada. Recomendado acompanhamento médico." },
    { hours: 48, code: "48h", label: "48h · Prolongado", risk: "medico", requiresDoctor: true, badge: "Acompanhamento Obrigatório", summary: "Renovação metabólica profunda e cetose avançada. Requer supervisão de endocrinologista, eletrólitos e protocolo de realimentação." }
  ];

  var FASTING_PHASES = [
    {
      id: "digestao", minH: 0, maxH: 4, badge: "0h – 4h",
      title: "0–4h · Digestão & Absorção", shortTitle: "Digestão",
      desc: "Glicose sendo absorvida da última refeição; insulina em pico armazenando glicogênio muscular e hepático.",
      bodyHappening: "Seu sistema digestivo está processando os nutrientes recentes. A insulina sobe para direcionar glicose aos músculos e ao fígado, repondo energia imediata.",
      imgDark: "assets/meal-salmon-dark.jpg", imgLight: "assets/meal-salmon.jpg",
      insulinPct: 85, fatBurnPct: 10, autophagyPct: 5, ketosisPct: 0
    },
    {
      id: "glicogenio", minH: 4, maxH: 12, badge: "4h – 12h",
      title: "4–12h · Queda da Glicemia & Glicogênio", shortTitle: "Glicogênio",
      desc: "Glicose sanguínea normaliza; fígado libera glicogênio armazenado e a insulina cai de forma constante.",
      bodyHappening: "A insulina começa a cair com consistência. O corpo passa a usar o glicogênio guardado no fígado, preparando o terreno para destravar a queima de gordura.",
      imgDark: "assets/app-hydration-dark.jpg", imgLight: "assets/app-hydration-light.jpg",
      insulinPct: 45, fatBurnPct: 35, autophagyPct: 15, ketosisPct: 10
    },
    {
      id: "lipolise", minH: 12, maxH: 18, badge: "12h – 18h",
      title: "12–18h · Queima de Gordura (Lipólise)", shortTitle: "Lipólise",
      desc: "Insulina baixa libera ácidos graxos; corpo inicia transição para flexibilidade metabólica e elevação de GH.",
      bodyHappening: "Com a insulina em nível baixo, o tecido adiposo libera ácidos graxos como combustível limpo. O hormônio do crescimento (GH) ajuda a preservar sua massa muscular.",
      imgDark: "assets/app-fasting-dark.jpg", imgLight: "assets/app-fasting-light.jpg",
      insulinPct: 20, fatBurnPct: 72, autophagyPct: 35, ketosisPct: 35
    },
    {
      id: "cetose", minH: 18, maxH: 24, badge: "18h – 24h",
      title: "18–24h · Cetose Leve & Autofagia Inicial", shortTitle: "Cetose & Autofagia",
      desc: "Glicogênio hepático reduzido, corpos cetônicos alimentam o cérebro e reciclagem celular se inicia.",
      bodyHappening: "O fígado acelera a produção de corpos cetônicos (clareza mental e foco estável) enquanto suas células iniciam a autofagia, reciclando proteínas desgastadas.",
      imgDark: "assets/hero-runner-diagonal.jpg", imgLight: "assets/hero-runner-diagonal-light.jpg",
      insulinPct: 12, fatBurnPct: 88, autophagyPct: 62, ketosisPct: 65
    },
    {
      id: "autofagia", minH: 24, maxH: 36, badge: "24h – 36h",
      title: "24–36h · Autofagia Profunda & Reset Insulínico", shortTitle: "Reset Insulínico",
      desc: "Reciclagem celular acelerada, queda expressiva de inflamação (PCR-us) e melhora do HOMA-IR. Eletrólitos obrigatórios.",
      bodyHappening: "A autofagia entra em ritmo intenso, reduzindo marcadores inflamatórios e melhorando a sensibilidade à insulina. Reposição de água, sódio e magnésio é essencial.",
      imgDark: "assets/app-hero-horizon-dark.jpg", imgLight: "assets/app-hero-horizon-light.jpg",
      insulinPct: 8, fatBurnPct: 95, autophagyPct: 86, ketosisPct: 85
    },
    {
      id: "prolongado", minH: 36, maxH: 48, badge: "36h – 48h",
      title: "36–48h · Renovação Celular (Supervisão Médica)", shortTitle: "Renovação 48h",
      desc: "Estado cetogênico profundo e renovação imunometabólica. Obrigatório acompanhamento endocrinológico e quebra segura.",
      bodyHappening: "Cetose avançada com renovação imunometabólica profunda. Protocolo exclusivo para acompanhamento com Endocrinologista, checagem de sintomas e realimentação gradual.",
      imgDark: "assets/doctor-fullbleed-dark.jpg", imgLight: "assets/doctor-fullbleed-light.jpg",
      insulinPct: 5, fatBurnPct: 98, autophagyPct: 98, ketosisPct: 96
    }
  ];

  var FASTING_SCIENCE = {
    benefits: [
      "Melhora da sensibilidade à insulina e redução do HOMA-IR e glicemia de jejum.",
      "Ativação de autofagia celular e redução de marcadores inflamatórios (PCR-us).",
      "Mobilização de gordura visceral mantendo massa magra quando combinado à proteína adequada na janela alimentar.",
      "Dados estruturados (duração, sintomas, glicemia e eletrólitos) entregues direto ao Endocrinologista."
    ],
    risks: [
      "Risco de hipoglicemia se você usa insulina, sulfonilureias ou análogos de GLP-1 sem ajuste médico prévio.",
      "Queda de pressão, câimbras e dor de cabeça por falta de água e eletrólitos (sódio, magnésio e potássio).",
      "Contraindicado sem liberação em gestantes, lactantes, menores de 18 anos, baixo peso ou histórico de transtorno alimentar.",
      "Sinais de interrupção imediata: tontura forte, tremor, sudorese fria, confusão mental ou palpitação — quebre o jejum e acione seu médico."
    ],
    refeeding: [
      "1º passo (0–20 min): Água com eletrólitos ou caldo leve de legumes/ossos para despertar o trato gastrointestinal.",
      "2º passo (20–45 min): Proteína magra de fácil digestão (ovos, peixe ou iogurte proteico) + fibras suaves.",
      "3º passo: Evite picos de açúcar simples ou refeições muito gordurosas na primeira hora após 24h, 36h ou 48h."
    ]
  };

  function buildDefaultFasting() {
    return {
      active: true,
      paused: false,
      protocolHours: 24,
      startedAtMs: Date.now() - Math.round(14.4 * 3600 * 1000),
      accumulatedMs: 0,
      medicalSupportStatus: "disponivel",
      medicalDoctor: "Dra. Camila Duarte (Endocrinologista)",
      medicalNote: "Em uso de Semaglutida 0,5 mg: para protocolos de 36h ou 48h, solicite acompanhamento endocrinológico na plataforma.",
      electrolytes: [
        { id: "el1", label: "Água pura (>= 2,5 L)", done: true },
        { id: "el2", label: "Sódio / Sal marinho (pitada em água)", done: true },
        { id: "el3", label: "Magnésio (300 mg)", done: false },
        { id: "el4", label: "Café ou chá sem calorias", done: true }
      ],
      history: [
        { date: "05/12", protocol: "24h", completedHours: 24.2, feeling: "Excelente · clareza mental", supervised: true },
        { date: "01/12", protocol: "16h", completedHours: 16.5, feeling: "Estável · treino mantido", supervised: false },
        { date: "26/11", protocol: "36h", completedHours: 36.0, feeling: "Supervisionado Dra. Camila · glicemia 78 mg/dL", supervised: true }
      ]
    };
  }

  function buildDefaultPhysioHome() {
    return {
      treatmentPlan: {
        title: "Reabilitação de Ombro Direito + Prevenção Patelar",
        diagnosis: "Tendinopatia leve do supraespinal (Ombro D) e fortalecimento de estabilização do Joelho E",
        phase: "Fase 2 · Mobilidade e Fortalecimento Progressivo",
        modality: "Híbrido (Clínica + Exercícios em Casa)",
        sessionsDone: 6,
        sessionsTotal: 12,
        nextSession: "Sex, 16:00 · Rafael Lima (CREFITO-3)",
        techniques: ["Terapia manual", "Fortalecimento excêntrico", "Mobilidade escapular", "Controle motor"],
        patientNote: "Menos desconforto ao levantar o braço acima de 90° após 2 semanas de protocolo."
      },
      remoteMonitoring: {
        active: true,
        doctorName: "Rafael Lima (Fisio) & Dr. Ricardo Mendes",
        weeklyDays: [
          { day: "Seg", done: true }, { day: "Ter", done: true }, { day: "Qua", done: true },
          { day: "Qui", done: true }, { day: "Sex", done: false }, { day: "Sáb", done: false }, { day: "Dom", done: false }
        ],
        lastDoctorCheck: "Ontem às 18:40 · Evolução aprovada à distância"
      },
      homeExercises: [
        {
          id: "phys-1", name: "Rotação externa de ombro com elástico", joint: "ombro", jointLabel: "Ombro",
          category: "Fortalecimento", location: "Clínica + Casa", sets: "3x 15 reps", duration: "6 min",
          frequency: "Diário", prescribedBy: "Rafael Lima (Fisio)", videoDuration: "0:45", videoUrl: "", demoType: "shoulder_rot",
          cue: "Cotovelo colado ao tronco em 90°, abrir devagar sem elevar o ombro.",
          howToSteps: [
            "Prenda o elástico na altura do cotovelo e mantenha o braço dobrado a 90° colado à costela.",
            "Inspire e gire o antebraço para fora em 2 segundos, sem encolher os ombros.",
            "Segure 2 segundos no ponto final e retorne lentamente em 3 segundos."
          ],
          doneToday: true, doneAt: "Hoje às 08:12", painReported: false
        },
        {
          id: "phys-2", name: "Wall Slides (mobilidade escapular na parede)", joint: "ombro", jointLabel: "Ombro",
          category: "Mobilidade", location: "Em casa", sets: "3x 12 reps", duration: "5 min",
          frequency: "Diário", prescribedBy: "Rafael Lima (Fisio)", videoDuration: "0:50", videoUrl: "", demoType: "wall_slide",
          cue: "Costas e lombar apoiadas na parede; subir braços mantendo controle sem dor.",
          howToSteps: [
            "Apoie quadril, costas e antebraços na parede em formato de W com pés a 15 cm da parede.",
            "Deslize os braços para cima sem descolar a lombar nem sentir fisgada no ombro.",
            "Retorne devagar encaixando as escápulas para baixo e para trás."
          ],
          doneToday: false, doneAt: "", painReported: false
        },
        {
          id: "phys-3", name: "Ponte de glúteo unilateral (estabilidade pélvica)", joint: "quadril", jointLabel: "Quadril",
          category: "Estabilização", location: "Clínica + Casa", sets: "3x 12/lado", duration: "7 min",
          frequency: "4x/semana", prescribedBy: "Rafael Lima (Fisio)", videoDuration: "0:55", videoUrl: "", demoType: "glute_bridge",
          cue: "Pelve nivelada sem cair para o lado; segurar 2 segundos no topo.",
          howToSteps: [
            "Deite-se de barriga para cima com um joelho flexionado e a outra perna estendida alinhada.",
            "Ative o abdômen e eleve o quadril empurrando o calcanhar apoiado contra o solo.",
            "Mantenha a pelve reta por 2 segundos no topo e desça em 3 segundos."
          ],
          doneToday: true, doneAt: "Hoje às 08:20", painReported: false
        },
        {
          id: "phys-4", name: "Isometria de quadríceps na parede (Wall Sit 45°)", joint: "joelho", jointLabel: "Joelho",
          category: "Fortalecimento", location: "Em casa", sets: "3x 35 seg", duration: "5 min",
          frequency: "5x/semana", prescribedBy: "Rafael Lima (Fisio)", videoDuration: "0:40", videoUrl: "", demoType: "wall_sit",
          cue: "Joelhos alinhados aos pés sem ultrapassar a ponta; interromper se EVA >= 4.",
          howToSteps: [
            "Apoie as costas na parede e deslize até cerca de 45° de flexão dos joelhos.",
            "Distribua o peso igualmente nos dois calcanhares mantendo o tronco firme.",
            "Sustente a posição respirando de forma calma; interrompa imediatamente se dor >= 4/10."
          ],
          doneToday: false, doneAt: "", painReported: false
        }
      ]
    };
  }

  var VISION360_GOALS = [
    { id: "perder_peso", label: "Perder peso", short: "Perder peso", desc: "Déficit calórico seguro preservando massa magra e energia.", badge: "Redução de peso", targetDelta: -4.4, proteinPerKg: 1.9 },
    { id: "ganhar_massa", label: "Ganhar massa magra", short: "Massa magra", desc: "Hipertrofia estruturada, proteína alta e progressão de cargas.", badge: "Hipertrofia limpa", targetDelta: 2.5, proteinPerKg: 2.1 },
    { id: "secar", label: "Secar / Definição", short: "Secar", desc: "Redução de gordura visceral e subcutânea mantendo tônus.", badge: "Definição corporal", targetDelta: -4.4, proteinPerKg: 2.0 },
    { id: "ganhar_peso", label: "Ganhar peso", short: "Ganhar peso", desc: "Ganho estruturado de peso saudável e densidade muscular.", badge: "Superávit guiado", targetDelta: 4.0, proteinPerKg: 2.0 },
    { id: "fisioterapia", label: "Fisioterapia", short: "Fisioterapia", desc: "Reabilitação articular progressiva, mobilidade e proteção de carga.", badge: "Reabilitação ativa", targetDelta: 0, proteinPerKg: 1.8 }
  ];

  var VISION360_PAIN_ZONES = [
    { id: "ombro", label: "Dor no ombro", short: "Ombro", x: 164, y: 112, guidance: "Proteção de ombro ativa: evitar abdução > 90° com carga máxima; priorizar Face Pull e rotação externa." },
    { id: "quadril", label: "Dor no quadril", short: "Quadril", x: 147, y: 222, guidance: "Proteção de quadril ativa: incluir mobilidade pélvica, ativação de glúteo médio e controle de profundidade no agachamento." },
    { id: "joelho", label: "Dor no joelho", short: "Joelho", x: 145, y: 316, guidance: "Proteção de joelho ativa: reduzir impacto pliométrico e priorizar fortalecimento controlado de quadríceps e posteriores." }
  ];

  function buildDefaultVision360() {
    return {
      bodyModel: "masculino",
      primaryGoal: "secar",
      painZones: ["ombro"],
      painEva: 2,
      cards: {
        meta: true,
        composicao: true,
        nutricao: true,
        hidratacao: true,
        treino: true,
        fisioterapia: false,
        jejum: false,
        exames: false,
        remedios: false,
        biometria: false
      }
    };
  }

  function buildDefaultDailyCalories() {
    return [
      { day: "Seg", date: "01/12", kcal: 2080, protein: 164 },
      { day: "Ter", date: "02/12", kcal: 1940, protein: 158 },
      { day: "Qua", date: "03/12", kcal: 2290, protein: 152 },
      { day: "Qui", date: "04/12", kcal: 2110, protein: 166 },
      { day: "Sex", date: "05/12", kcal: 1780, protein: 148 },
      { day: "Sáb", date: "06/12", kcal: 2340, protein: 144 }
    ];
  }

  function buildDefaultMuscleMap() {
    return {
      trunkKg: 17.6,
      legsKg: 12.8,
      armsKg: 4.9,
      symmetryPct: 98,
      leanTotalKg: 67.2,
      muscleGoalKg: 40.0
    };
  }

  function buildDefaultUploadedLabs() {
    return [
      {
        id: "lab-f1",
        name: "Painel_Cardiometabolico_Fleury_Dez2026.pdf",
        date: "05/12/2026",
        lab: "Fleury Diagnósticos",
        markersCount: 12,
        status: "Lido pela IA",
        summary: "Melhora expressiva em Glicemia (84 mg/dL), HbA1c (5,3%), HOMA-IR (1,49) e PCR-us (0,8 mg/L). LDL (92) e ApoB (78) caíram mais de 25%, mas seguem acima da meta rigorosa (< 70).",
        fileType: "application/pdf",
        dataUrl: null
      },
      {
        id: "lab-f2",
        name: "Checkup_Hormonal_Vitaminas_Jun2026.pdf",
        date: "14/06/2026",
        lab: "Einstein Medicina Diagnóstica",
        markersCount: 8,
        status: "Lido pela IA",
        summary: "Vitamina D (26) e Testosterona (390) estavam baixas na coleta anterior e ambas entraram no alvo ideal após ajuste de suplementação e treino.",
        fileType: "application/pdf",
        dataUrl: null
      }
    ];
  }

  var ALARM_SIGNS = [
    { id: "dor_peito", question: "Dor, aperto ou peso no peito agora", help: "Pode irradiar para o braço, pescoço, queixo ou costas." },
    { id: "falta_ar", question: "Falta de ar súbita ou que não passa em repouso", help: "" },
    { id: "desmaio", question: "Desmaiou ou sentiu que ia desmaiar agora", help: "" },
    { id: "avc", question: "Boca torta, fala enrolada ou fraqueza em um lado do corpo", help: "Mesmo que tenha durado poucos minutos." },
    { id: "suor_frio", question: "Suor frio junto com enjoo ou mal-estar forte", help: "" },
    { id: "palpitacao", question: "Coração disparado ou descompassado com tontura ou falta de ar", help: "" }
  ];

  var PHYSIO_SIM_MODES = {
    sono: {
      label: "Sono Profundo",
      time: "03:14",
      bpm: 51,
      hrv: 78,
      spo2: 98,
      kcal: 62,
      sensorColor: "#3AD195",
      status: "Recuperação máxima · Fase Profunda + REM",
      patientCard: "Pulseira H9/H59 captando 1h 48m de sono profundo, FC mínima 51 bpm e HRV em alta (+14 ms).",
      doctorCard: "Painel Saúde (Cardio): ritmo sinusal noturno estável, 0 episódios de FA e eficiência de sono em 92%."
    },
    treino: {
      label: "Treino Zona 4",
      time: "18:22",
      bpm: 152,
      hrv: 48,
      spo2: 97,
      kcal: 540,
      sensorColor: "#E8CF96",
      status: "Força + Hipertrofia · Teto Cardio <= 158 bpm",
      patientCard: "Supino Inclinado 34 kg (PR +25%), ACWR 1,08 (zona ótima) e descanso automático de 90s ativo.",
      doctorCard: "Personal + Cardio sincronizados: teto cardíaco de 158 bpm respeitado e liberação da Fisioterapia ativa."
    },
    almoco: {
      label: "Almoço IA",
      time: "12:40",
      bpm: 66,
      hrv: 64,
      spo2: 98,
      kcal: 1355,
      sensorColor: "#5BA8DF",
      status: "Scanner TACO/TBCA · Proteína em foco",
      patientCard: "Foto do prato lida pela IA: 46g de proteína somadas ao dia (114/160g) com glicemia estável em 84 mg/dL.",
      doctorCard: "Nutricionista + Endo: aderência proteica preservando +1,7 kg de massa magra no DEXA durante protocolo GLP-1."
    },
    alerta: {
      label: "Alerta Clínico",
      time: "08:15",
      bpm: 76,
      hrv: 31,
      spo2: 97,
      kcal: 190,
      sensorColor: "#F06565",
      status: "Triagem Inteligente · MRPA 146x92 mmHg",
      patientCard: "Aferição validada em manguito acima da meta. Paciente orientado a repetir em repouso (emergência 192 sempre fora de fila).",
      doctorCard: "Mesa de Controle (Cardio): paciente sobe ao topo do semáforo em tempo real com Briefing IA pronto para validação CFM."
    }
  };

  var DEMO_ACCOUNTS = {
    patient: {
      name: "Carlos Eduardo Ferreira",
      email: "teste@teste.com.br",
      pass: "123456"
    },
    pro: {
      cardiologista: { name: "Dr. Ricardo Mendes", email: "teste@teste.com.br", pass: "123456", reg: "CRM-SP 142.819", mfa: "482 910" },
      endocrinologista: { name: "Dra. Camila Duarte", email: "teste@teste.com.br", pass: "123456", reg: "CRM-SP 168.402", mfa: "731 504" },
      nutricionista: { name: "Marina Costa", email: "teste@teste.com.br", pass: "123456", reg: "CRN-3 54.120", mfa: "294 618" },
      fisioterapeuta: { name: "Rafael Lima", email: "teste@teste.com.br", pass: "123456", reg: "CREFITO-3 219.440-F", mfa: "815 390" },
      personal: { name: "Lucas Prado", email: "teste@teste.com.br", pass: "123456", reg: "CREF 098.211-G/SP", mfa: "604 127" },
      nutrologo: { name: "Dra. Helena Vasconcelos", email: "teste@teste.com.br", pass: "123456", reg: "CRM-SP 184.510", mfa: "518 249" },
      geriatra: { name: "Dr. Antônio Nogueira", email: "teste@teste.com.br", pass: "123456", reg: "CRM-SP 112.904", mfa: "392 805" },
      ortopedista: { name: "Dr. Gustavo Peixoto", email: "teste@teste.com.br", pass: "123456", reg: "CRM-SP 159.332", mfa: "647 193" },
      performance: { name: "Dr. Marcelo Bittencourt", email: "teste@teste.com.br", pass: "123456", reg: "CRM-SP 176.290", mfa: "914 382" }
    }
  };

  var SPECIALTY_RBAC = {
    cardiologista: {
      ctaLabel: "Revisar ECG e MRPA",
      ctaTab: "cardio_ecg",
      allowedTabs: [
        { id: "visao360", label: "Visão Cardio e IA" },
        { id: "cardio_ecg", label: "ECG, Arritmia e MRPA" },
        { id: "exames", label: "Exames Cardio (Alvos)" },
        { id: "meds_cardio", label: "Medicação e Adesão" },
        { id: "equipe", label: "Equipe Multidisciplinar" }
      ],
      allowedBiomarkers: ["ldl", "apob", "hdl", "trig", "pcr", "glicemia", "hba1c"],
      canEditLabTargets: true,
      hiddenByLgpd: ["Diário detalhado de receitas e fotos de pratos", "Séries individuais de aparelhos de academia"],
      focusSummary: "Foco clínico em risco cardiovascular, arritmias/ECG, MRPA validado, ApoB/LDL, PCR-us, VO2 max e prescrição do teto seguro de FC."
    },
    endocrinologista: {
      ctaLabel: "Abrir Cockpit GLP-1",
      ctaTab: "visao360",
      allowedTabs: [
        { id: "visao360", label: "Visão Endo e GLP-1" },
        { id: "exames", label: "Exames Hormonais (Alvos)" },
        { id: "corpo", label: "Corpo, Meta e DEXA" },
        { id: "meds_cardio", label: "GLP-1 e Rotina" },
        { id: "equipe", label: "Equipe Multidisciplinar" }
      ],
      allowedBiomarkers: ["glicemia", "hba1c", "insulina", "vitd", "testo", "ferritina", "tsh", "trig", "hdl"],
      canEditLabTargets: true,
      hiddenByLgpd: ["Traçado ECG detalhado e eventos de arritmia", "Séries e prescrição de aparelhos de academia"],
      focusSummary: "Foco clínico em protocolo GLP-1, resistência insulínica (HOMA-IR), painel hormonal/tireoide, preservação de massa magra e densitometria DEXA."
    },
    nutricionista: {
      ctaLabel: "Ajustar Metas de Macros",
      ctaTab: "visao360",
      allowedTabs: [
        { id: "visao360", label: "Visão Nutri e Metas" },
        { id: "nutricao", label: "Pratos IA e Somatória" },
        { id: "corpo", label: "Corpo, Meta e DEXA" },
        { id: "exames", label: "Exames Nutricionais" },
        { id: "equipe", label: "Equipe Multidisciplinar" }
      ],
      allowedBiomarkers: ["glicemia", "insulina", "trig", "hdl", "vitd", "ferritina"],
      canEditLabTargets: false,
      hiddenByLgpd: ["ECG e monitoramento de arritmias cardíacas", "Prescrição e ajuste de medicamentos médicos"],
      focusSummary: "Foco em aderência alimentar por foto (TACO/TBCA), definição ao vivo de metas de calorias/proteína/água, suplementação e composição corporal."
    },
    fisioterapeuta: {
      ctaLabel: "Avaliar ADM e Dor EVA",
      ctaTab: "fisio_adm",
      allowedTabs: [
        { id: "visao360", label: "Visão Fisio e Dor" },
        { id: "fisio_adm", label: "ADM e Testes Funcionais" },
        { id: "prescrever", label: "Prescrever Reab / Treino" },
        { id: "equipe", label: "Equipe Multidisciplinar" }
      ],
      allowedBiomarkers: [],
      canEditLabTargets: false,
      hiddenByLgpd: ["ECG e arritmias cardíacas", "Exames de sangue laboratoriais", "Medicamentos e diário alimentar"],
      focusSummary: "Foco em dor articular (EVA 0-10), amplitude de movimento (ADM), testes funcionais, liberação articular para carga e exercícios terapêuticos."
    },
    personal: {
      ctaLabel: "Prescrever Treino (70 ap.)",
      ctaTab: "prescrever",
      allowedTabs: [
        { id: "visao360", label: "Visão Performance" },
        { id: "prescrever", label: "Prescrever Treino (70 ap.)" },
        { id: "perf_cargas", label: "Evolução, Cargas e ACWR" },
        { id: "corpo", label: "Corpo e Meta" },
        { id: "equipe", label: "Equipe Multidisciplinar" }
      ],
      allowedBiomarkers: [],
      canEditLabTargets: false,
      hiddenByLgpd: ["ECG e arritmias cardíacas", "Exames laboratoriais de sangue", "Prescrição e histórico de medicamentos"],
      focusSummary: "Foco em periodização de 70 aparelhos, progressão de carga/1RM, ACWR (prevenção de lesão), recuperação HRV/sono, teto de FC do Cardio e liberação da Fisio."
    },
    nutrologo: {
      ctaLabel: "Abrir Biomarcadores Ótimos",
      ctaTab: "exames",
      allowedTabs: [
        { id: "visao360", label: "Visão Longevidade" },
        { id: "exames", label: "Exames Ótimos (Alvos)" },
        { id: "corpo", label: "Corpo, Meta e DEXA" },
        { id: "nutricao", label: "Nutrição e Proteína" },
        { id: "meds_cardio", label: "Suplementos e Ativos" },
        { id: "equipe", label: "Equipe Multidisciplinar" }
      ],
      allowedBiomarkers: ["apob", "ldl", "hdl", "trig", "pcr", "glicemia", "hba1c", "insulina", "vitd", "testo", "ferritina", "tsh"],
      canEditLabTargets: true,
      hiddenByLgpd: ["Traçado ECG detalhado de arritmia", "Séries individuais de aparelhos de academia"],
      focusSummary: "Foco em medicina preventiva de longevidade, biomarcadores em faixas ótimas, composição DEXA, suplementação personalizada e recuperação via HRV/sono."
    },
    geriatra: {
      ctaLabel: "Revisar Sinais & Remédios",
      ctaTab: "meds_cardio",
      allowedTabs: [
        { id: "visao360", label: "Visão 60+ e Cuidador" },
        { id: "cardio_ecg", label: "Sinais, SpO₂ e MRPA" },
        { id: "meds_cardio", label: "Remédios e Adesão" },
        { id: "exames", label: "Exames Sênior" },
        { id: "fisio_adm", label: "Mobilidade e Quedas" },
        { id: "equipe", label: "Equipe e Família" }
      ],
      allowedBiomarkers: ["glicemia", "hba1c", "vitd", "ferritina", "tsh", "ldl", "hdl", "pcr"],
      canEditLabTargets: true,
      hiddenByLgpd: ["Séries pesadas de hipertrofia", "Protocolos estéticos de jejum extremo"],
      focusSummary: "Foco em autonomia e vitalidade 60+, controle de medicações, MRPA/SpO₂ pela Pulseira H59, prevenção de quedas e tranquilidade para o cuidador familiar."
    },
    ortopedista: {
      ctaLabel: "Revisar ADM & Pós-Op",
      ctaTab: "fisio_adm",
      allowedTabs: [
        { id: "visao360", label: "Visão Pós-Op e Dor" },
        { id: "fisio_adm", label: "ADM e Testes Funcionais" },
        { id: "exames", label: "Exames e Laudos" },
        { id: "prescrever", label: "Plano Pós-Op / Reab" },
        { id: "equipe", label: "Equipe (Fisio/Personal)" }
      ],
      allowedBiomarkers: ["vitd", "pcr", "ferritina"],
      canEditLabTargets: false,
      hiddenByLgpd: ["ECG e monitoramento de arritmias cardíacas", "Diário alimentar e metas de calorias", "Protocolos metabólicos GLP-1"],
      focusSummary: "Foco em evolução pós-operatória, escala de dor EVA, ganho de amplitude articular (ADM), laudos e liberação segura para Fisioterapia e Personal."
    },
    performance: {
      ctaLabel: "Abrir Sala de Performance",
      ctaTab: "perf_cargas",
      allowedTabs: [
        { id: "visao360", label: "Sala Corpo & Mente" },
        { id: "perf_cargas", label: "Cargas, ACWR & Prontidão" },
        { id: "cardio_ecg", label: "HRV, Sono & Zonas FC" },
        { id: "nutricao", label: "Combustível & Macros" },
        { id: "fisio_adm", label: "Prevenção & ADM" },
        { id: "exames", label: "Exames Performance" },
        { id: "equipe", label: "Equipe Corpo + Mente" }
      ],
      allowedBiomarkers: ["ferritina", "vitd", "testo", "pcr", "glicemia", "hba1c", "apob", "hdl"],
      canEditLabTargets: true,
      hiddenByLgpd: ["Anotações clínicas sigilosas de psicoterapia ou psiquiatria (exclusivas do profissional da mente)", "Histórico médico pessoal fora do escopo esportivo autorizado"],
      focusSummary: "Hub multidisciplinar de alta performance unindo Médico do Esporte, Cardio, Nutrição, Fisioterapia, Personal, Psicólogo e Psiquiatra em torno da evolução do atleta."
    }
  };

  // 70 real gym exercises & machines categorized by muscle + equipment
  var EXERCISE_LIBRARY = [
    // Peito (10)
    { id: "supino-inc-h", name: "Supino Inclinado com Halteres", muscle: "Peito", equipment: "Halteres + Banco 30°", defaultReps: "8-10", defaultRest: 120, tempo: "3-1-1-0" },
    { id: "supino-reto-b", name: "Supino Reto com Barra", muscle: "Peito", equipment: "Barra Olímpica", defaultReps: "6-8", defaultRest: 150, tempo: "3-1-1-0" },
    { id: "supino-hammer", name: "Supino Reto Articulado (Hammer)", muscle: "Peito", equipment: "Máquina Articulada", defaultReps: "8-10", defaultRest: 120, tempo: "2-1-1-0" },
    { id: "supino-inc-maq", name: "Supino Inclinado Máquina Articulada", muscle: "Peito", equipment: "Máquina Articulada", defaultReps: "10-12", defaultRest: 90, tempo: "2-1-1-0" },
    { id: "supino-smith", name: "Supino Inclinado no Smith", muscle: "Peito", equipment: "Smith Machine", defaultReps: "8-10", defaultRest: 120, tempo: "3-1-1-0" },
    { id: "peck-deck", name: "Peck Deck (Voador Máquina)", muscle: "Peito", equipment: "Máquina Peck Deck", defaultReps: "12-15", defaultRest: 75, tempo: "2-1-2-0" },
    { id: "crossover-alto", name: "Crossover Polia Alta", muscle: "Peito", equipment: "Polia / Cross", defaultReps: "12-15", defaultRest: 75, tempo: "2-1-2-0" },
    { id: "crucifixo-cabo", name: "Crucifixo Polia Média", muscle: "Peito", equipment: "Polia / Cross", defaultReps: "12-15", defaultRest: 75, tempo: "2-1-2-0" },
    { id: "crucifixo-h", name: "Crucifixo Halteres Banco 30°", muscle: "Peito", equipment: "Halteres", defaultReps: "10-12", defaultRest: 90, tempo: "3-1-1-0" },
    { id: "paralelas", name: "Mergulho nas Paralelas / Graviton", muscle: "Peito", equipment: "Paralelas / Graviton", defaultReps: "8-12", defaultRest: 90, tempo: "2-1-1-0" },

    // Costas (10)
    { id: "puxada-frente", name: "Puxada Frontal Aberta Pronada", muscle: "Costas", equipment: "Polia Alta", defaultReps: "8-10", defaultRest: 120, tempo: "2-1-2-0" },
    { id: "puxada-triangulo", name: "Puxada Neutra com Triângulo", muscle: "Costas", equipment: "Polia Alta", defaultReps: "10-12", defaultRest: 90, tempo: "2-1-2-0" },
    { id: "puxada-hammer", name: "Puxada Articulada Unilateral (Hammer)", muscle: "Costas", equipment: "Máquina Articulada", defaultReps: "10-12", defaultRest: 90, tempo: "2-1-2-0" },
    { id: "remada-curvada", name: "Remada Curvada com Barra", muscle: "Costas", equipment: "Barra Olímpica", defaultReps: "8-10", defaultRest: 120, tempo: "2-1-1-0" },
    { id: "remada-cavalinho", name: "Remada Cavalinho (Barra T)", muscle: "Costas", equipment: "Aparelho Cavalinho", defaultReps: "8-10", defaultRest: 120, tempo: "2-1-1-0" },
    { id: "remada-baixa", name: "Remada Baixa Triângulo", muscle: "Costas", equipment: "Polia Baixa", defaultReps: "10-12", defaultRest: 90, tempo: "2-1-2-0" },
    { id: "remada-maq", name: "Remada Máquina Apoio Peito", muscle: "Costas", equipment: "Máquina Articulada", defaultReps: "10-12", defaultRest: 90, tempo: "2-1-2-0" },
    { id: "remada-serrote", name: "Remada Unilateral Serrote", muscle: "Costas", equipment: "Halteres", defaultReps: "10-12", defaultRest: 75, tempo: "2-1-1-0" },
    { id: "pulldown", name: "Pulldown Corda Braço Estendido", muscle: "Costas", equipment: "Polia Alta", defaultReps: "12-15", defaultRest: 75, tempo: "2-1-2-0" },
    { id: "barra-fixa", name: "Barra Fixa / Graviton Assistido", muscle: "Costas", equipment: "Graviton / Barra", defaultReps: "8-10", defaultRest: 120, tempo: "2-1-2-0" },

    // Pernas e Glúteo (18)
    { id: "agachamento", name: "Agachamento Livre Barra", muscle: "Pernas", equipment: "Rack + Barra", defaultReps: "6-8", defaultRest: 150, tempo: "3-1-1-0" },
    { id: "hack-45", name: "Agachamento Hack Machine 45°", muscle: "Pernas", equipment: "Máquina Hack 45°", defaultReps: "8-10", defaultRest: 120, tempo: "3-1-1-0" },
    { id: "pendulum", name: "Agachamento Pendular (Pendulum Squat)", muscle: "Pernas", equipment: "Máquina Pendulum", defaultReps: "8-10", defaultRest: 120, tempo: "3-1-1-0" },
    { id: "agach-smith", name: "Agachamento Guiado no Smith", muscle: "Pernas", equipment: "Smith Machine", defaultReps: "10-12", defaultRest: 120, tempo: "3-1-1-0" },
    { id: "legpress45", name: "Leg Press 45 graus", muscle: "Pernas", equipment: "Máquina Leg Press 45°", defaultReps: "10-12", defaultRest: 120, tempo: "3-1-1-0" },
    { id: "leg-horiz", name: "Leg Press Horizontal Máquina", muscle: "Pernas", equipment: "Máquina Leg Horizontal", defaultReps: "12-15", defaultRest: 90, tempo: "2-1-1-0" },
    { id: "cadeira-ext", name: "Cadeira Extensora", muscle: "Pernas", equipment: "Máquina Extensora", defaultReps: "12-15", defaultRest: 75, tempo: "2-1-2-0" },
    { id: "stiff-rdl", name: "Levantamento Terra Romeno (RDL)", muscle: "Pernas", equipment: "Barra Olímpica", defaultReps: "8-10", defaultRest: 120, tempo: "3-1-1-0" },
    { id: "stiff-h", name: "Stiff com Halteres", muscle: "Pernas", equipment: "Halteres", defaultReps: "10-12", defaultRest: 90, tempo: "3-1-1-0" },
    { id: "mesa-flex", name: "Mesa Flexora Deitado", muscle: "Pernas", equipment: "Máquina Mesa Flexora", defaultReps: "10-12", defaultRest: 75, tempo: "2-1-2-0" },
    { id: "cadeira-flex", name: "Cadeira Flexora Sentado", muscle: "Pernas", equipment: "Máquina Cadeira Flexora", defaultReps: "10-12", defaultRest: 75, tempo: "2-1-2-0" },
    { id: "flexora-pe", name: "Flexora em Pé Unilateral", muscle: "Pernas", equipment: "Máquina Flexora Vertical", defaultReps: "12-14", defaultRest: 60, tempo: "2-1-2-0" },
    { id: "hip-thrust", name: "Elevação Pélvica Máquina (Hip Thrust)", muscle: "Pernas", equipment: "Máquina Hip Thrust", defaultReps: "8-12", defaultRest: 120, tempo: "2-2-1-0" },
    { id: "abdutora", name: "Cadeira Abdutora", muscle: "Pernas", equipment: "Máquina Abdutora", defaultReps: "15-18", defaultRest: 60, tempo: "2-1-2-0" },
    { id: "adutora", name: "Cadeira Adutora", muscle: "Pernas", equipment: "Máquina Adutora", defaultReps: "12-15", defaultRest: 60, tempo: "2-1-2-0" },
    { id: "bulgaro", name: "Agachamento Búlgaro Halteres", muscle: "Pernas", equipment: "Halteres + Banco", defaultReps: "8-10", defaultRest: 90, tempo: "2-1-1-0" },
    { id: "panturrilha-pe", name: "Panturrilha em Pé Máquina", muscle: "Pernas", equipment: "Máquina Panturrilha", defaultReps: "12-15", defaultRest: 60, tempo: "2-2-1-1" },
    { id: "panturrilha-sent", name: "Panturrilha Sentado (Sóleo)", muscle: "Pernas", equipment: "Máquina Gêmeos Sentado", defaultReps: "15-18", defaultRest: 60, tempo: "2-2-1-1" },

    // Ombros e Trapézio (9)
    { id: "desenv-maq", name: "Desenvolvimento Máquina Articulada", muscle: "Ombros", equipment: "Máquina Articulada", defaultReps: "8-10", defaultRest: 120, tempo: "2-1-1-0" },
    { id: "desenv-halt", name: "Desenvolvimento Halteres Sentado", muscle: "Ombros", equipment: "Halteres", defaultReps: "8-10", defaultRest: 120, tempo: "2-1-1-0" },
    { id: "desenv-smith", name: "Desenvolvimento Militar Smith", muscle: "Ombros", equipment: "Smith Machine", defaultReps: "8-10", defaultRest: 120, tempo: "2-1-1-0" },
    { id: "elev-lat-h", name: "Elevação Lateral Halteres", muscle: "Ombros", equipment: "Halteres", defaultReps: "12-15", defaultRest: 60, tempo: "2-0-2-0" },
    { id: "elev-lat-polia", name: "Elevação Lateral Polia Baixa", muscle: "Ombros", equipment: "Polia Baixa", defaultReps: "12-15", defaultRest: 60, tempo: "2-0-2-0" },
    { id: "elev-lat-maq", name: "Elevação Lateral Máquina", muscle: "Ombros", equipment: "Máquina Deltoide", defaultReps: "12-15", defaultRest: 60, tempo: "2-1-2-0" },
    { id: "crucifixo-inv", name: "Crucifixo Invertido (Peck Deck Inv.)", muscle: "Ombros", equipment: "Máquina Peck Deck", defaultReps: "12-15", defaultRest: 60, tempo: "2-1-2-0" },
    { id: "facepull", name: "Face Pull Polia Alta (Manguito)", muscle: "Ombros", equipment: "Polia Alta + Corda", defaultReps: "15-18", defaultRest: 60, tempo: "2-1-2-1" },
    { id: "encolhimento", name: "Encolhimento Trapézio Máquina / Smith", muscle: "Ombros", equipment: "Smith / Máquina", defaultReps: "12-15", defaultRest: 60, tempo: "2-2-1-0" },

    // Braços (10)
    { id: "rosca-direta", name: "Rosca Direta Barra W", muscle: "Braços", equipment: "Barra W", defaultReps: "8-10", defaultRest: 90, tempo: "2-1-2-0" },
    { id: "rosca-scott-maq", name: "Rosca Scott Máquina", muscle: "Braços", equipment: "Máquina Scott", defaultReps: "10-12", defaultRest: 75, tempo: "2-1-2-0" },
    { id: "rosca-incl", name: "Rosca Alternada Banco Inclinado", muscle: "Braços", equipment: "Halteres + Banco 45°", defaultReps: "10-12", defaultRest: 75, tempo: "2-1-2-0" },
    { id: "rosca-martelo", name: "Rosca Martelo Halteres", muscle: "Braços", equipment: "Halteres", defaultReps: "10-12", defaultRest: 75, tempo: "2-1-1-0" },
    { id: "rosca-cabo", name: "Rosca Bíceps Polia Baixa Barra Reta", muscle: "Braços", equipment: "Polia Baixa", defaultReps: "12-15", defaultRest: 60, tempo: "2-1-2-0" },
    { id: "triceps-corda", name: "Tríceps Pulley Corda", muscle: "Braços", equipment: "Polia Alta", defaultReps: "10-12", defaultRest: 75, tempo: "2-1-2-0" },
    { id: "triceps-v", name: "Tríceps Pulley Barra V", muscle: "Braços", equipment: "Polia Alta", defaultReps: "10-12", defaultRest: 75, tempo: "2-1-1-0" },
    { id: "triceps-frances", name: "Tríceps Francês Polia Baixa", muscle: "Braços", equipment: "Polia Baixa", defaultReps: "10-12", defaultRest: 75, tempo: "2-1-2-0" },
    { id: "triceps-testa", name: "Tríceps Testa Barra W", muscle: "Braços", equipment: "Barra W + Banco", defaultReps: "8-10", defaultRest: 90, tempo: "3-1-1-0" },
    { id: "dip-machine", name: "Tríceps Máquina Articulada (Dip)", muscle: "Braços", equipment: "Máquina Dip", defaultReps: "10-12", defaultRest: 75, tempo: "2-1-1-0" },

    // Core (6)
    { id: "ab-maq", name: "Abdominal Crunch Máquina", muscle: "Core", equipment: "Máquina Abdominal", defaultReps: "12-15", defaultRest: 60, tempo: "2-1-2-0" },
    { id: "ab-polia", name: "Abdominal Polia Alta (Cabo)", muscle: "Core", equipment: "Polia Alta + Corda", defaultReps: "12-15", defaultRest: 60, tempo: "2-1-2-0" },
    { id: "ab-infra", name: "Elevação de Pernas Paralela", muscle: "Core", equipment: "Cadeira Paralela", defaultReps: "12-15", defaultRest: 60, tempo: "2-1-2-0" },
    { id: "prancha", name: "Prancha Isométrica (seg)", muscle: "Core", equipment: "Peso Corporal", defaultReps: "60s", defaultRest: 60, tempo: "Iso" },
    { id: "pallof", name: "Pallof Press Anti-Rotação", muscle: "Core", equipment: "Polia Média", defaultReps: "12/lado", defaultRest: 45, tempo: "2-2-2-0" },
    { id: "cadeira-romana", name: "Hiperextensão Lombar Cadeira Romana", muscle: "Core", equipment: "Cadeira Romana", defaultReps: "12-15", defaultRest: 60, tempo: "2-1-2-0" },

    // Cardio e Fisioterapia (7)
    { id: "esteira-z2", name: "Esteira Inclinada Zona 2 (min)", muscle: "Cardio / Reab", equipment: "Esteira Ergométrica", defaultReps: "35 min", defaultRest: 0, tempo: "120-135 bpm" },
    { id: "bike-z2", name: "Bicicleta Ergométrica Zona 2 (min)", muscle: "Cardio / Reab", equipment: "Bike Ergométrica", defaultReps: "30 min", defaultRest: 0, tempo: "118-132 bpm" },
    { id: "eliptico", name: "Elíptico / Transport Baixo Impacto", muscle: "Cardio / Reab", equipment: "Aparelho Elíptico", defaultReps: "25 min", defaultRest: 0, tempo: "120-135 bpm" },
    { id: "remo-erg", name: "Remo Ergométrico Concept2", muscle: "Cardio / Reab", equipment: "Remo Concept2", defaultReps: "15 min", defaultRest: 0, tempo: "Ritmo médio" },
    { id: "escada", name: "Simulador de Escada (StairMaster)", muscle: "Cardio / Reab", equipment: "Escada StairMaster", defaultReps: "20 min", defaultRest: 0, tempo: "130-145 bpm" },
    { id: "rot-ext", name: "Rotação Externa Manguito (Fisio)", muscle: "Cardio / Reab", equipment: "Polia / Elástico", defaultReps: "15/lado", defaultRest: 45, tempo: "2-2-2-0" },
    { id: "mob-toracica", name: "Mobilidade Torácica, Quadril e Joelho", muscle: "Cardio / Reab", equipment: "Solo / Bola", defaultReps: "10 min", defaultRest: 30, tempo: "Fluxo livre" }
  ];

  function mkEx(id, name, muscle, equipment, repRange, restSec, tempo, notes, prevBestKg, sets) {
    return { id: id, name: name, muscle: muscle, equipment: equipment, repRange: repRange, restSec: restSec, tempo: tempo, notes: notes, prevBestKg: prevBestKg, sets: sets };
  }

  function buildTemplateABCDE() {
    return {
      seg: {
        key: "seg", dayShort: "Seg", dayFull: "Segunda", splitCode: "Treino A", shortFocus: "Peito, Ombro e Tríceps", isRest: false,
        title: "Treino A: Peito, Ombro Anterior e Tríceps", focus: "Hipertrofia e progressão de força",
        prescribedBy: "Lucas Prado (Personal) · Limite FC <= 158 bpm", status: "today", durationEst: "62 min",
        exercises: [
          mkEx("supino", "Supino Inclinado com Halteres (por lado)", "Peito", "Halteres + Banco 30°", "8-10", 120, "3-1-1-0", "Escápulas retraídas, controle excêntrico.", 28, [
            { type: "W", prev: "18 kg x 12", kg: 18, reps: 12, rpe: 6.0, done: true },
            { type: "N", prev: "28 kg x 10", kg: 28, reps: 10, rpe: 8.0, done: true },
            { type: "N", prev: "28 kg x 9", kg: 30, reps: 10, rpe: 8.5, done: true },
            { type: "N", prev: "28 kg x 8", kg: 30, reps: 9, rpe: 9.0, done: false }
          ]),
          mkEx("sup-hammer", "Supino Reto Articulado (Hammer)", "Peito", "Máquina Articulada", "8-10", 120, "2-1-1-0", "Cotovelos em 45° para preservar ombro direito.", 70, [
            { type: "N", prev: "68 kg x 10", kg: 70, reps: 10, rpe: 8.0, done: true },
            { type: "N", prev: "70 kg x 9", kg: 72, reps: 9, rpe: 8.5, done: false },
            { type: "N", prev: "70 kg x 8", kg: 72, reps: 8, rpe: 9.0, done: false }
          ]),
          mkEx("peck-deck", "Peck Deck (Voador Máquina)", "Peito", "Máquina Peck Deck", "12-15", 75, "2-1-2-0", "Pausa de 1s na contração máxima.", 55, [
            { type: "N", prev: "50 kg x 14", kg: 55, reps: 14, rpe: 8.0, done: false },
            { type: "N", prev: "55 kg x 13", kg: 55, reps: 13, rpe: 8.5, done: false },
            { type: "D", prev: "40 kg x 15", kg: 40, reps: 15, rpe: 9.5, done: false }
          ]),
          mkEx("cross-alto", "Crossover Polia Alta (por lado)", "Peito", "Polia / Cross", "12-15", 75, "2-1-2-0", "Ênfase em porção inferior do peitoral.", 17.5, [
            { type: "N", prev: "15 kg x 15", kg: 17.5, reps: 14, rpe: 8.0, done: false },
            { type: "N", prev: "17.5 kg x 13", kg: 17.5, reps: 13, rpe: 8.5, done: false }
          ]),
          mkEx("desenv-maq", "Desenvolvimento Máquina Articulada", "Ombros", "Máquina Articulada", "8-10", 90, "2-1-1-0", "Pegada neutra para maior conforto articular.", 48, [
            { type: "N", prev: "46 kg x 10", kg: 48, reps: 10, rpe: 8.0, done: false },
            { type: "N", prev: "48 kg x 9", kg: 50, reps: 9, rpe: 8.5, done: false },
            { type: "N", prev: "48 kg x 8", kg: 50, reps: 8, rpe: 9.0, done: false }
          ]),
          mkEx("triceps-corda", "Tríceps Pulley Corda", "Braços", "Polia Alta", "10-12", 75, "2-1-2-0", "Abrir corda ao final mantendo cotovelos fixos.", 30, [
            { type: "N", prev: "28 kg x 12", kg: 30, reps: 12, rpe: 8.0, done: false },
            { type: "N", prev: "30 kg x 11", kg: 32, reps: 11, rpe: 8.5, done: false },
            { type: "N", prev: "30 kg x 10", kg: 32, reps: 10, rpe: 9.0, done: false }
          ]),
          mkEx("dip-maq", "Tríceps Máquina Articulada (Dip)", "Braços", "Máquina Dip", "10-12", 75, "2-1-1-0", "Tronco ereto para foco em tríceps.", 65, [
            { type: "N", prev: "60 kg x 12", kg: 65, reps: 12, rpe: 8.0, done: false },
            { type: "F", prev: "65 kg x 10", kg: 65, reps: 11, rpe: 9.5, done: false }
          ])
        ]
      },
      ter: {
        key: "ter", dayShort: "Ter", dayFull: "Terça", splitCode: "Treino B", shortFocus: "Costas e Bíceps", isRest: false,
        title: "Treino B: Costas, Posterior de Ombro e Bíceps", focus: "Espessura dorsal e estabilidade escapular",
        prescribedBy: "Lucas Prado (Personal)", status: "done", durationEst: "60 min",
        exercises: [
          mkEx("puxada", "Puxada Frontal Aberta Pronada", "Costas", "Polia Alta", "8-10", 120, "2-1-2-0", "Trazer cotovelos em direção ao quadril.", 66, [
            { type: "W", prev: "42 kg x 12", kg: 42, reps: 12, rpe: 6.0, done: true },
            { type: "N", prev: "64 kg x 10", kg: 66, reps: 10, rpe: 8.0, done: true },
            { type: "N", prev: "66 kg x 9", kg: 68, reps: 9, rpe: 8.5, done: true },
            { type: "N", prev: "66 kg x 8", kg: 68, reps: 8, rpe: 9.0, done: true }
          ]),
          mkEx("remada-cav", "Remada Cavalinho (Barra T)", "Costas", "Aparelho Cavalinho", "8-10", 120, "2-1-1-0", "Peito firme, puxar fechando escápulas.", 55, [
            { type: "N", prev: "52 kg x 10", kg: 55, reps: 10, rpe: 8.0, done: true },
            { type: "N", prev: "55 kg x 9", kg: 57.5, reps: 9, rpe: 8.5, done: true },
            { type: "N", prev: "55 kg x 8", kg: 57.5, reps: 8, rpe: 9.0, done: true }
          ]),
          mkEx("remada-maq", "Remada Máquina Apoio Peito", "Costas", "Máquina Articulada", "10-12", 90, "2-1-2-0", "Apoio esternal reduz carga lombar.", 60, [
            { type: "N", prev: "58 kg x 12", kg: 60, reps: 12, rpe: 8.0, done: true },
            { type: "N", prev: "60 kg x 11", kg: 62, reps: 11, rpe: 8.5, done: true },
            { type: "N", prev: "60 kg x 10", kg: 62, reps: 10, rpe: 9.0, done: true }
          ]),
          mkEx("pulldown", "Pulldown Corda Braço Estendido", "Costas", "Polia Alta", "12-15", 75, "2-1-2-0", "Isolamento limpo de grande dorsal.", 26, [
            { type: "N", prev: "24 kg x 14", kg: 26, reps: 14, rpe: 8.0, done: true },
            { type: "N", prev: "26 kg x 13", kg: 26, reps: 13, rpe: 8.5, done: true }
          ]),
          mkEx("facepull", "Face Pull Polia Alta (Manguito)", "Ombros", "Polia Alta + Corda", "15-18", 60, "2-1-2-1", "Prescrição conjunta Fisioterapia Rafael Lima.", 20, [
            { type: "N", prev: "18 kg x 16", kg: 20, reps: 16, rpe: 7.5, done: true },
            { type: "N", prev: "20 kg x 15", kg: 20, reps: 16, rpe: 8.0, done: true },
            { type: "N", prev: "20 kg x 15", kg: 20, reps: 15, rpe: 8.0, done: true }
          ]),
          mkEx("scott-maq", "Rosca Scott Máquina", "Braços", "Máquina Scott", "10-12", 75, "2-1-2-0", "Extensão controlada sem hiperestender cotovelo.", 34, [
            { type: "N", prev: "32 kg x 11", kg: 34, reps: 11, rpe: 8.0, done: true },
            { type: "N", prev: "34 kg x 10", kg: 36, reps: 10, rpe: 8.5, done: true },
            { type: "N", prev: "34 kg x 9", kg: 36, reps: 9, rpe: 9.0, done: true }
          ]),
          mkEx("martelo", "Rosca Martelo Halteres (por lado)", "Braços", "Halteres", "10-12", 75, "2-1-1-0", "Foco em braquial e antebraço.", 14, [
            { type: "N", prev: "14 kg x 12", kg: 16, reps: 10, rpe: 8.5, done: true },
            { type: "D", prev: "10 kg x 14", kg: 10, reps: 15, rpe: 9.0, done: true }
          ])
        ]
      },
      qua: {
        key: "qua", dayShort: "Qua", dayFull: "Quarta", splitCode: "Cardio + Core", shortFocus: "Zona 2 e Reabilitação", isRest: false,
        title: "Cardio Zona 2, Core em Aparelhos e Reab", focus: "Capacidade aeróbica e estabilidade lombar/ombro",
        prescribedBy: "Dr. Ricardo (Cardio) + Rafael Lima (Fisio)", status: "done", durationEst: "50 min",
        exercises: [
          mkEx("esteira-z2", "Esteira Inclinada Zona 2 (min)", "Cardio / Reab", "Esteira Ergométrica", "30 min", 0, "120-135 bpm", "Manter FC em Zona 2 na Pulseira H59.", 30, [{ type: "N", prev: "30 min", kg: 30, reps: 1, rpe: 6.5, done: true }]),
          mkEx("ab-maq", "Abdominal Crunch Máquina", "Core", "Máquina Abdominal", "12-15", 60, "2-1-2-0", "Expirar forte na flexão do tronco.", 45, [
            { type: "N", prev: "40 kg x 15", kg: 45, reps: 15, rpe: 8.0, done: true },
            { type: "N", prev: "45 kg x 14", kg: 45, reps: 14, rpe: 8.5, done: true },
            { type: "N", prev: "45 kg x 13", kg: 45, reps: 13, rpe: 8.5, done: true }
          ]),
          mkEx("pallof", "Pallof Press Anti-Rotação", "Core", "Polia Média", "12/lado", 45, "2-2-2-0", "Manter pelve neutra sem girar o tronco.", 12.5, [
            { type: "N", prev: "10 kg x 12", kg: 12.5, reps: 12, rpe: 7.5, done: true },
            { type: "N", prev: "12.5 kg x 12", kg: 12.5, reps: 12, rpe: 8.0, done: true }
          ]),
          mkEx("rot-ext", "Rotação Externa Manguito (Fisio)", "Cardio / Reab", "Polia / Elástico", "15/lado", 45, "2-2-2-0", "Prevenção de impacto no ombro direito.", 5, [
            { type: "N", prev: "5 kg x 15", kg: 5, reps: 15, rpe: 7.0, done: true },
            { type: "N", prev: "5 kg x 15", kg: 5, reps: 15, rpe: 7.0, done: true }
          ]),
          mkEx("cadeira-rom", "Hiperextensão Lombar Cadeira Romana", "Core", "Cadeira Romana", "12-15", 60, "2-1-2-0", "Subir até alinhar coluna sem hiperestender.", 10, [
            { type: "N", prev: "10 kg x 15", kg: 10, reps: 15, rpe: 7.5, done: true },
            { type: "N", prev: "10 kg x 15", kg: 10, reps: 15, rpe: 8.0, done: true }
          ])
        ]
      },
      qui: {
        key: "qui", dayShort: "Qui", dayFull: "Quinta", splitCode: "Treino C", shortFocus: "Pernas e Glúteo", isRest: false,
        title: "Treino C: Quadríceps, Posterior, Glúteo e Panturrilha", focus: "Força de membros inferiores em máquinas e pesos livres",
        prescribedBy: "Lucas Prado (Personal)", status: "done", durationEst: "68 min",
        exercises: [
          mkEx("hack-45", "Agachamento Hack Machine 45°", "Pernas", "Máquina Hack 45°", "8-10", 120, "3-1-1-0", "Pés firmes na plataforma, amplitude completa sem tirar lombar.", 110, [
            { type: "W", prev: "60 kg x 12", kg: 60, reps: 12, rpe: 6.0, done: true },
            { type: "N", prev: "100 kg x 10", kg: 110, reps: 10, rpe: 8.0, done: true },
            { type: "N", prev: "110 kg x 9", kg: 120, reps: 9, rpe: 8.5, done: true },
            { type: "N", prev: "110 kg x 8", kg: 120, reps: 8, rpe: 9.0, done: true }
          ]),
          mkEx("legpress", "Leg Press 45 graus", "Pernas", "Máquina Leg Press 45°", "10-12", 120, "3-1-1-0", "Não descolar sacro do encosto.", 210, [
            { type: "N", prev: "200 kg x 12", kg: 210, reps: 12, rpe: 8.0, done: true },
            { type: "N", prev: "210 kg x 11", kg: 220, reps: 11, rpe: 8.5, done: true },
            { type: "N", prev: "210 kg x 10", kg: 220, reps: 10, rpe: 9.0, done: true }
          ]),
          mkEx("cadeira-ext", "Cadeira Extensora", "Pernas", "Máquina Extensora", "12-15", 75, "2-1-2-0", "Pausa de 1s no topo.", 65, [
            { type: "N", prev: "60 kg x 14", kg: 65, reps: 14, rpe: 8.5, done: true },
            { type: "N", prev: "65 kg x 13", kg: 65, reps: 13, rpe: 9.0, done: true },
            { type: "D", prev: "45 kg x 15", kg: 45, reps: 16, rpe: 9.5, done: true }
          ]),
          mkEx("cadeira-flex", "Cadeira Flexora Sentado", "Pernas", "Máquina Cadeira Flexora", "10-12", 75, "2-1-2-0", "Travar coxa firme no apoio.", 58, [
            { type: "N", prev: "55 kg x 12", kg: 58, reps: 12, rpe: 8.0, done: true },
            { type: "N", prev: "58 kg x 11", kg: 60, reps: 11, rpe: 8.5, done: true },
            { type: "N", prev: "58 kg x 10", kg: 60, reps: 10, rpe: 9.0, done: true }
          ]),
          mkEx("hip-thrust", "Elevação Pélvica Máquina (Hip Thrust)", "Pernas", "Máquina Hip Thrust", "10-12", 120, "2-2-1-0", "Contração máxima de glúteos no topo por 2s.", 120, [
            { type: "N", prev: "110 kg x 12", kg: 120, reps: 12, rpe: 8.0, done: true },
            { type: "N", prev: "120 kg x 11", kg: 130, reps: 10, rpe: 8.5, done: true },
            { type: "N", prev: "120 kg x 10", kg: 130, reps: 10, rpe: 9.0, done: true }
          ]),
          mkEx("abdutora", "Cadeira Abdutora", "Pernas", "Máquina Abdutora", "15-18", 60, "2-1-2-0", "Estabilidade de quadril e glúteo médio.", 65, [
            { type: "N", prev: "60 kg x 16", kg: 65, reps: 16, rpe: 8.0, done: true },
            { type: "N", prev: "65 kg x 15", kg: 65, reps: 15, rpe: 8.5, done: true }
          ]),
          mkEx("pant-pe", "Panturrilha em Pé Máquina", "Pernas", "Máquina Panturrilha", "12-15", 60, "2-2-1-1", "Pausa de 2s no alongamento embaixo.", 90, [
            { type: "N", prev: "85 kg x 15", kg: 90, reps: 15, rpe: 8.0, done: true },
            { type: "N", prev: "90 kg x 14", kg: 95, reps: 14, rpe: 8.5, done: true },
            { type: "N", prev: "90 kg x 13", kg: 95, reps: 13, rpe: 9.0, done: true }
          ])
        ]
      },
      sex: {
        key: "sex", dayShort: "Sex", dayFull: "Sexta", splitCode: "Treino D", shortFocus: "Ombros e Braços", isRest: false,
        title: "Treino D: Ombros, Trapézio e Superiores Complementar", focus: "Simetria de deltoides, braços e condicionamento",
        prescribedBy: "Lucas Prado (Personal)", status: "planned", durationEst: "55 min",
        exercises: [
          mkEx("elev-lat-maq", "Elevação Lateral Máquina", "Ombros", "Máquina Deltoide", "12-15", 60, "2-1-2-0", "Cotovelos levemente à frente do tronco.", 32, [
            { type: "N", prev: "30 kg x 14", kg: 32, reps: 14, rpe: 8.0, done: false },
            { type: "N", prev: "32 kg x 13", kg: 32, reps: 13, rpe: 8.5, done: false },
            { type: "D", prev: "22 kg x 16", kg: 22, reps: 16, rpe: 9.5, done: false }
          ]),
          mkEx("elev-lat-polia", "Elevação Lateral Polia Baixa (unilateral)", "Ombros", "Polia Baixa", "12-15", 60, "2-0-2-0", "Tensão constante em todo arco.", 10, [
            { type: "N", prev: "10 kg x 14", kg: 10, reps: 14, rpe: 8.0, done: false },
            { type: "N", prev: "10 kg x 13", kg: 10, reps: 13, rpe: 8.5, done: false }
          ]),
          mkEx("cruc-inv", "Crucifixo Invertido (Peck Deck Inv.)", "Ombros", "Máquina Peck Deck", "12-15", 60, "2-1-2-0", "Foco em deltoide posterior.", 38, [
            { type: "N", prev: "36 kg x 14", kg: 38, reps: 14, rpe: 8.0, done: false },
            { type: "N", prev: "38 kg x 13", kg: 38, reps: 13, rpe: 8.5, done: false },
            { type: "N", prev: "38 kg x 12", kg: 40, reps: 12, rpe: 9.0, done: false }
          ]),
          mkEx("encolh", "Encolhimento Trapézio Smith", "Ombros", "Smith Machine", "12-15", 60, "2-2-1-0", "Segurar 2s no pico.", 70, [
            { type: "N", prev: "65 kg x 15", kg: 70, reps: 14, rpe: 8.0, done: false },
            { type: "N", prev: "70 kg x 13", kg: 70, reps: 13, rpe: 8.5, done: false }
          ]),
          mkEx("rosca-cabo", "Rosca Bíceps Polia Baixa", "Braços", "Polia Baixa", "12-15", 60, "2-1-2-0", "Cotovelos colados ao tronco.", 28, [
            { type: "N", prev: "26 kg x 14", kg: 28, reps: 13, rpe: 8.0, done: false },
            { type: "N", prev: "28 kg x 12", kg: 28, reps: 12, rpe: 8.5, done: false }
          ]),
          mkEx("triceps-fr", "Tríceps Francês Polia Baixa", "Braços", "Polia Baixa", "10-12", 75, "2-1-2-0", "Alongamento máximo da cabeça longa.", 24, [
            { type: "N", prev: "22 kg x 12", kg: 24, reps: 12, rpe: 8.0, done: false },
            { type: "N", prev: "24 kg x 11", kg: 24, reps: 11, rpe: 8.5, done: false }
          ])
        ]
      },
      sab: {
        key: "sab", dayShort: "Sáb", dayFull: "Sábado", splitCode: "Cardio Z2", shortFocus: "Escada e Bike", isRest: false,
        title: "Aeróbio Escada / Bike + Mobilidade", focus: "Condicionamento cardiovascular Zona 2",
        prescribedBy: "Dr. Ricardo (Cardio)", status: "planned", durationEst: "40 min",
        exercises: [
          mkEx("escada", "Simulador de Escada (StairMaster)", "Cardio / Reab", "Escada StairMaster", "20 min", 0, "130-145 bpm", "Respeitar teto de 158 bpm na Pulseira H59.", 20, [{ type: "N", prev: "20 min", kg: 20, reps: 1, rpe: 7.0, done: false }]),
          mkEx("bike-z2", "Bicicleta Ergométrica Zona 2 (min)", "Cardio / Reab", "Bike Ergométrica", "20 min", 0, "118-130 bpm", "Soltura e recuperação ativa.", 20, [{ type: "N", prev: "20 min", kg: 20, reps: 1, rpe: 6.0, done: false }])
        ]
      },
      dom: {
        key: "dom", dayShort: "Dom", dayFull: "Domingo", splitCode: "Sem treino", shortFocus: "Descanso e recuperação", isRest: true,
        title: "Descanso Total e Recuperação", focus: "Sono, hidratação e aplicação semanal",
        prescribedBy: "Equipe Encorpei", status: "rest", durationEst: "Livre", exercises: []
      }
    };
  }

  function buildTemplateGLP1() {
    var base = buildTemplateABCDE();
    base.seg.splitCode = "Upper A"; base.seg.shortFocus = "Peito, Costas e Ombros";
    base.seg.title = "Upper A (GLP-1 Proteção Muscular): Peito, Costas e Ombros";
    base.seg.exercises = base.seg.exercises.slice(0, 3).concat(base.ter.exercises.slice(0, 3));
    base.ter.splitCode = "Lower A"; base.ter.shortFocus = "Pernas e Glúteo";
    base.ter.title = "Lower A (GLP-1): Hack 45°, Leg Press, Flexora e Hip Thrust";
    base.ter.exercises = base.qui.exercises.slice(0, 5);
    base.qua.splitCode = "Cardio Z2"; base.qua.shortFocus = "Esteira e Core";
    base.qua.title = "Cardio Zona 2 (Esteira / Elíptico) + Core";
    base.qui.splitCode = "Upper B"; base.qui.shortFocus = "Articuladas e Polias";
    base.qui.title = "Upper B (GLP-1): Máquinas Articuladas e Polias";
    base.qui.exercises = base.sex.exercises.slice(0, 5);
    base.sex.splitCode = "Lower B"; base.sex.shortFocus = "Posterior e Panturrilha";
    base.sex.title = "Lower B (GLP-1): Extensora, Mesa Flexora, Abdutora e Panturrilha";
    base.sex.exercises = base.qui.exercises.slice(0, 4);
    base.sab.splitCode = "Sem treino"; base.sab.shortFocus = "Caminhada leve"; base.sab.isRest = true; base.sab.exercises = [];
    return base;
  }

  function buildTemplateCardioReab() {
    var base = buildTemplateABCDE();
    base.seg.splitCode = "Força A"; base.seg.shortFocus = "Superiores guiados";
    base.seg.title = "Força Controlada A (Máquinas Guiadas · FC <= 145 bpm)";
    base.seg.exercises = [base.seg.exercises[1], base.seg.exercises[2], base.ter.exercises[2], base.ter.exercises[4], base.qua.exercises[1]];
    base.ter.splitCode = "Cardio Z2"; base.ter.shortFocus = "Bike e Esteira";
    base.ter.title = "Aeróbio Monitorado Zona 2 (Bike + Esteira)";
    base.ter.exercises = [base.qua.exercises[0], base.sab.exercises[1]];
    base.qui.splitCode = "Força B"; base.qui.shortFocus = "Inferiores baixo impacto";
    base.qui.title = "Força Controlada B (Membros Inferiores Baixo Impacto)";
    base.qui.exercises = [base.qui.exercises[1], base.qui.exercises[2], base.qui.exercises[3], base.qui.exercises[5], base.qui.exercises[6]];
    base.sex.splitCode = "Sem treino"; base.sex.shortFocus = "Recuperação ativa"; base.sex.isRest = true; base.sex.exercises = [];
    return base;
  }

  var WORKOUT_TEMPLATES = {
    abcde: { id: "abcde", label: "Hipertrofia Completa ABCDE (34 aparelhos/sem)", build: buildTemplateABCDE },
    glp1: { id: "glp1", label: "Protocolo GLP-1 Proteção Muscular (Upper/Lower 4x)", build: buildTemplateGLP1 },
    cardio_reab: { id: "cardio_reab", label: "Cardio Seguro & Reabilitação Articular (3x Força + 3x Z2)", build: buildTemplateCardioReab }
  };

  function buildInitialState() {
    return {
      auth: {
        isAuthenticated: false,
        role: null,
        displayName: "",
        email: "",
        reg: "",
        mfaVerified: false
      },
      ui: {
        theme: "dark",
        route: "landing",
        landingVertical: "b2c",
        landingPreviewRole: "patient",
        landingModuleTab: "biometria",
        landingPhysioMode: "treino",
        landingPhoneTab: "hoje",
        landingWaterMl: 2150,
        landingSpecialty: "cardiologista",
        landingClosingRole: "patient",
        loginRole: "patient",
        loginSpecialty: "cardiologista",
        loginStartMobile: false,
        loginShowPassword: false,
        workspace: "patient",
        patientPage: "hoje",
        proPage: "mesa",
        proSpecialty: "cardiologista",
        proSelectedPatientId: "pac-carlos",
        proRecordTab: "visao360",
        proBuilderDayKey: "seg",
        builderMuscleFilter: "Todos",
        builderSearch: "",
        mobileSim: false,
        selectedBiomarkerId: "ldl",
        labFilter: "todos",
        selectedExerciseId: "supino",
        expandedExerciseIdx: 0,
        workoutViewMode: "dia",
        workoutExpandAll: true,
        workoutCollapsedMap: {},
        workoutSideTab: "prog",
        progressionMetric: "kg",
        bodyCompView: "barras",
        bodyTableTab: "comp",
        activeMealPresetId: "salmon",
        customMealImage: null,
        customMealName: null,
        proSearch: "",
        proStatusFilter: "todos",
        mrrPros: 120,
        mrrClinics: 12,
        wlPreviewReturnPro: false,
        patientOrigin: "b2c",
        patientSpecialty: "cardiologista"
      },
      clinic: buildDefaultClinic(),
      patient: {
        id: "pac-carlos",
        name: "Carlos Eduardo Ferreira",
        initials: "CF",
        age: 38,
        heightCm: 178,
        program: "Metabolismo e Performance",
        trainingHrMax: 158,
        trainingHrPrescriber: "Dr. Ricardo Mendes (Cardiologista)",
        weightGoalKg: 78.0,
        weightCurrentKg: 82.4,
        weightStartKg: 89.2,
        usesMedications: true,
        fasting: buildDefaultFasting(),
        vision360: buildDefaultVision360(),
        cardiology: {
          rhythmStatus: "Ritmo Sinusal Normal",
          afibEpisodes30d: 0,
          irregularAlerts30d: 0,
          ectopicsNote: "Sem arritmias sustentadas nos últimos 30 dias",
          tirMrpaPct: 88,
          qtcMs: 412,
          lastEcgDate: "Hoje, 07:18 (Pulseira H59)"
        },
        endocrinology: {
          glp1Drug: "Semaglutida",
          glp1Dose: "0,5 mg/semana",
          glp1Day: "Domingo",
          glp1Week: 10,
          proteinMinPerKg: 1.8
        },
        physiotherapy: Object.assign({
          clearanceStatus: "Liberado com proteção de ombro direito",
          loadRestriction: "Evitar desenvolvimento atrás da nuca e abdução > 90° em carga máxima; manter Face Pull e Rotação Externa.",
          romMetrics: [
            { joint: "Ombro D · Flexão", current: 168, target: 180, unit: "°" },
            { joint: "Ombro D · Rotação Externa", current: 78, target: 90, unit: "°" },
            { joint: "Joelho E · Flexão", current: 136, target: 140, unit: "°" },
            { joint: "Tornozelo · Dorsiflexão", current: 38, target: 40, unit: "°" }
          ],
          functionalTests: [
            { name: "Sentar e Levantar (30s)", value: "21 reps", status: "Ótimo" },
            { name: "Caminhada de 6 minutos", value: "640 m", status: "Excelente" },
            { name: "Assimetria Quadríceps D/E", value: "4%", status: "Seguro (< 10%)" }
          ]
        }, buildDefaultPhysioHome()),
        performance: {
          acwr: 1.08,
          acwrZone: "Zona Ótima (0,8 a 1,3)",
          acuteLoad: 4820,
          chronicLoad: 4460,
          correlationInsight: "Nos dias com sono >= 7h e proteína >= 150 g, sua tonelagem média foi +14% maior e a HRV subiu +7 ms."
        },
        weightHistory: [
          { date: "15/08", value: 89.2 },
          { date: "01/09", value: 87.9 },
          { date: "15/09", value: 86.8 },
          { date: "15/10", value: 85.6 },
          { date: "05/11", value: 84.1 },
          { date: "20/11", value: 83.2 },
          { date: "07/12", value: 82.4 }
        ],
        wearable: {
          deviceName: "Pulseira H59",
          deviceAdvertisedName: "Pulseira H59 (BLE)",
          syncState: "atualizada",
          lastConfirmedSync: "Hoje às 19:12",
          bleDiagnostics: "Canal Colmi 6e40fff0 · GATT bateria 82% · PA óptica marcada como estimativa",
          connected: true,
          battery: 82,
          lastSync: "há 4 min",
          restingHr: 58,
          avgHr24h: 68,
          minHr24h: 53,
          maxHr24h: 142,
          hrr1Min: 36,
          hrvMs: 64,
          hrvDelta: "+6 ms vs. 14d",
          spo2: 98,
          spo2Min: 96,
          respiratoryRate: 13.8,
          skinTempDelta: "+0,1 °C",
          stressScore: 28,
          stressLabel: "Baixo",
          sleepHours: "7h 24m",
          sleepScore: 86,
          sleepEfficiency: 92,
          sleepLatencyMin: 11,
          sleepDebtLabel: "-12 min",
          steps: 8420,
          stepsGoal: 10000,
          distanceKm: 6.4,
          activeKcal: 540,
          totalKcal: 2490,
          activeMinutes: 68,
          vo2max: 44,
          hrZones: [
            { zone: "Z1 Leve", bpm: "95-114", min: 38, color: "#6D7688" },
            { zone: "Z2 Aeróbio", bpm: "115-133", min: 26, color: "#3AD195" },
            { zone: "Z3 Tempo", bpm: "134-148", min: 14, color: "#5BA8DF" },
            { zone: "Z4 Limiar", bpm: "149-158", min: 6, color: "#E8CF96" },
            { zone: "Z5 Máx", bpm: ">158", min: 0, color: "#F06565" }
          ],
          sleepStages: { deep: 108, deepLabel: "1h 48m", rem: 112, remLabel: "1h 52m", light: 224, lightLabel: "3h 44m", awake: 18, awakeLabel: "18m" },
          hr24h: [
            { label: "00h", value: 56, sub: "Sono profundo" },
            { label: "02h", value: 54, sub: "Sono profundo" },
            { label: "04h", value: 53, sub: "Mínima noturna" },
            { label: "06h", value: 58, sub: "Despertar" },
            { label: "08h", value: 74, sub: "Manhã" },
            { label: "10h", value: 68, sub: "Trabalho" },
            { label: "12h", value: 76, sub: "Almoço" },
            { label: "14h", value: 71, sub: "Tarde" },
            { label: "16h", value: 69, sub: "Pré-treino" },
            { label: "18h", value: 142, sub: "Pico no treino" },
            { label: "20h", value: 78, sub: "Recuperação" },
            { label: "22h", value: 62, sub: "Repouso" }
          ],
          hrv14d: [
            { label: "24/11", value: 56 }, { label: "26/11", value: 58 }, { label: "28/11", value: 54 }, { label: "30/11", value: 60 },
            { label: "02/12", value: 59 }, { label: "04/12", value: 62 }, { label: "06/12", value: 61 }, { label: "07/12", value: 64 }
          ],
          connectors: [
            { id: "h59", name: "Pulseira H59 (BLE)", status: "Conectada", synced: true, note: "FC, HRV, sono, SpO2, FR, temp. e passos" },
            { id: "apple", name: "Apple HealthKit", status: "App iOS", synced: false, note: "Sincronização nativa sem custo por usuário" },
            { id: "google", name: "Google Health Connect", status: "App Android", synced: false, note: "Galaxy Watch, Mi Band e Amazfit" },
            { id: "garmin", name: "Garmin / Oura / Whoop", status: "Cloud OAuth", synced: false, note: "Via Junction ou Terra API" }
          ],
          bpReadings: [
            { id: "bp1", date: "07/12 07:15", sys: 122, dia: 78, source: "Manguito Omron", validationStatus: "validated" },
            { id: "bp2", date: "06/12 19:40", sys: 124, dia: 79, source: "Manguito Omron", validationStatus: "validated" },
            { id: "bp3", date: "05/12 07:20", sys: 120, dia: 76, source: "Manguito Omron", validationStatus: "validated" },
            { id: "bp4", date: "07/12 14:10", sys: 126, dia: 81, source: "Pulseira H59 (óptico)", validationStatus: "estimated" }
          ]
        },
        hydration: {
          currentMl: 2150,
          goalMl: 2800,
          logs: [{ time: "07:10", ml: 400 }, { time: "10:00", ml: 500 }, { time: "12:30", ml: 500 }, { time: "15:20", ml: 750 }]
        },
        medsAndSupps: [
          { id: "m1", name: "Losartana 50 mg", kind: "medicamento", schedule: "Manhã (07:30)", taken: true, adherence30d: 97, stockLeft: 14, unit: "comp." },
          { id: "m2", name: "Rosuvastatina 10 mg", kind: "medicamento", schedule: "Noite (21:30)", taken: false, adherence30d: 93, stockLeft: 6, unit: "comp." },
          { id: "m3", name: "Semaglutida 0,5 mg", kind: "medicamento", schedule: "Semanal (Dom)", taken: true, adherence30d: 100, stockLeft: 2, unit: "doses" },
          { id: "s1", name: "Creatina Monohidratada 5 g", kind: "suplemento", schedule: "Pós-treino", taken: true, adherence30d: 95, stockLeft: 32, unit: "doses" },
          { id: "s2", name: "Ômega-3 EPA/DHA 2 g", kind: "suplemento", schedule: "Almoço", taken: true, adherence30d: 90, stockLeft: 24, unit: "cáps." },
          { id: "s3", name: "Vitamina D3 2000 UI", kind: "suplemento", schedule: "Almoço", taken: false, adherence30d: 88, stockLeft: 40, unit: "cáps." },
          { id: "s4", name: "Magnésio Dimalato 300 mg", kind: "suplemento", schedule: "Noite (22:00)", taken: false, adherence30d: 84, stockLeft: 18, unit: "cáps." }
        ],
        sideEffects: [
          { date: "06/12", note: "Náusea leve após aplicação semanal de Semaglutida, resolvida com hidratação" }
        ],
        nutrition: {
          targets: { kcal: 2150, protein: 160, carbs: 210, fat: 65, fiber: 30, sodium: 2000 },
          dailyCalorieHistory: buildDefaultDailyCalories(),
          mealsToday: [
            { id: "meal-1", slot: "cafe", time: "07:45", title: "Ovos mexidos, pão integral e mamão", kcal: 460, protein: 34, carbs: 44, fat: 15, fiber: 6, sodium: 420, source: "Foto IA + TACO", photo: "assets/meal-breakfast.jpg", fallbackType: "omelete" },
            { id: "meal-2", slot: "lanche", time: "10:40", title: "Iogurte proteico com frutas e aveia", kcal: 280, protein: 24, carbs: 32, fat: 6, fiber: 5, sodium: 130, source: "Foto IA + TACO", photo: "assets/meal-bowl.jpg", fallbackType: "omelete" },
            { id: "meal-3", slot: "almoco", time: "13:10", title: "Frango grelhado, arroz integral, feijão e brócolis", kcal: 615, protein: 56, carbs: 58, fat: 16, fiber: 10, sodium: 540, source: "Foto IA + TACO", photo: "assets/meal-chicken.jpg", fallbackType: "chicken" }
          ],
          presets: {
            breakfast: {
              id: "breakfast", defaultSlot: "cafe", label: "Café", title: "Ovos cremosos, abacate e pão integral", image: "assets/meal-breakfast.jpg", fallbackType: "omelete",
              items: [
                { name: "Ovos mexidos (3 un.)", grams: 150, kcalPer100: 143, pPer100: 13.0, cPer100: 1.1, fPer100: 9.5, fibPer100: 0, sodPer100: 140 },
                { name: "Abacate fresco", grams: 60, kcalPer100: 160, pPer100: 2.0, cPer100: 8.5, fPer100: 14.7, fibPer100: 6.7, sodPer100: 7 },
                { name: "Pão integral artesanal", grams: 60, kcalPer100: 253, pPer100: 9.4, cPer100: 49.0, fPer100: 3.2, fibPer100: 6.9, sodPer100: 410 }
              ]
            },
            chicken: {
              id: "chicken", defaultSlot: "almoco", label: "Almoço Frango", title: "Frango grelhado, arroz integral, feijão e brócolis", image: "assets/meal-chicken.jpg", fallbackType: "chicken",
              items: [
                { name: "Peito de frango grelhado", grams: 160, kcalPer100: 159, pPer100: 32.0, cPer100: 0, fPer100: 2.5, fibPer100: 0, sodPer100: 74 },
                { name: "Arroz integral cozido", grams: 130, kcalPer100: 124, pPer100: 2.6, cPer100: 25.8, fPer100: 1.0, fibPer100: 2.7, sodPer100: 4 },
                { name: "Feijão carioca cozido", grams: 80, kcalPer100: 76, pPer100: 4.8, cPer100: 13.6, fPer100: 0.5, fibPer100: 8.5, sodPer100: 2 },
                { name: "Brócolis no vapor", grams: 90, kcalPer100: 25, pPer100: 2.1, cPer100: 4.4, fPer100: 0.5, fibPer100: 3.4, sodPer100: 18 },
                { name: "Azeite extra virgem", grams: 10, kcalPer100: 884, pPer100: 0, cPer100: 0, fPer100: 100, fibPer100: 0, sodPer100: 0 }
              ]
            },
            bowl: {
              id: "bowl", defaultSlot: "lanche", label: "Lanche Bowl", title: "Iogurte grego com mirtilos, chia e castanhas", image: "assets/meal-bowl.jpg", fallbackType: "omelete",
              items: [
                { name: "Iogurte grego natural proteico", grams: 180, kcalPer100: 72, pPer100: 10.5, cPer100: 4.0, fPer100: 1.5, fibPer100: 0, sodPer100: 45 },
                { name: "Mirtilos e banana", grams: 90, kcalPer100: 75, pPer100: 1.0, cPer100: 18.0, fPer100: 0.3, fibPer100: 2.6, sodPer100: 2 },
                { name: "Aveia e castanhas", grams: 35, kcalPer100: 480, pPer100: 15.0, cPer100: 42.0, fPer100: 26.0, fibPer100: 8.0, sodPer100: 8 }
              ]
            },
            salmon: {
              id: "salmon", defaultSlot: "jantar", label: "Jantar Salmão", title: "Salmão grelhado, batata-doce e aspargos", image: "assets/meal-salmon.jpg", fallbackType: "salmon",
              items: [
                { name: "Filé de salmão grelhado", grams: 150, kcalPer100: 208, pPer100: 22.1, cPer100: 0, fPer100: 13.0, fibPer100: 0, sodPer100: 60 },
                { name: "Batata-doce assada", grams: 150, kcalPer100: 86, pPer100: 1.6, cPer100: 20.1, fPer100: 0.1, fibPer100: 3.0, sodPer100: 36 },
                { name: "Aspargos grelhados", grams: 80, kcalPer100: 22, pPer100: 2.4, cPer100: 4.1, fPer100: 0.2, fibPer100: 2.0, sodPer100: 14 },
                { name: "Salada verde e tomate", grams: 90, kcalPer100: 18, pPer100: 1.1, cPer100: 3.4, fPer100: 0.2, fibPer100: 1.5, sodPer100: 12 },
                { name: "Azeite extra virgem", grams: 8, kcalPer100: 884, pPer100: 0, cPer100: 0, fPer100: 100, fibPer100: 0, sodPer100: 0 }
              ]
            }
          }
        },
        workouts: {
          activeTemplateId: "abcde",
          planName: "Hipertrofia Completa ABCDE (34 aparelhos/sem)",
          selectedDayKey: "seg",
          painEva: 2,
          painArea: "Ombro direito (sem limitação funcional)",
          days: buildTemplateABCDE(),
          sessionLogs: [
            { date: "05/12", title: "Treino C: Pernas (Hack 45°, Leg, Hip Thrust)", duration: "63 min", volumeKg: 14280, prs: 2 },
            { date: "03/12", title: "Treino B: Costas e Bíceps (Cavalinho, Scott)", duration: "58 min", volumeKg: 9860, prs: 1 }
          ],
          progressions: {
            supino: { name: "Supino Inclinado Halteres", unit: "kg", period: "8 sem.", history: [{ label: "S1", value: 24, vol: 960 }, { label: "S3", value: 26, vol: 1040 }, { label: "S5", value: 26, vol: 1120 }, { label: "S7", value: 28, vol: 1180 }, { label: "S8", value: 30, vol: 1290 }] },
            hack: { name: "Agachamento Hack 45°", unit: "kg", period: "8 sem.", history: [{ label: "S1", value: 90, vol: 2700 }, { label: "S3", value: 100, vol: 3000 }, { label: "S5", value: 105, vol: 3150 }, { label: "S7", value: 110, vol: 3300 }, { label: "S8", value: 120, vol: 3600 }] },
            legpress: { name: "Leg Press 45 graus", unit: "kg", period: "8 sem.", history: [{ label: "S1", value: 180, vol: 6480 }, { label: "S3", value: 190, vol: 6840 }, { label: "S5", value: 200, vol: 7200 }, { label: "S7", value: 210, vol: 7560 }, { label: "S8", value: 220, vol: 7920 }] },
            hipthrust: { name: "Hip Thrust Máquina", unit: "kg", period: "8 sem.", history: [{ label: "S1", value: 90, vol: 2970 }, { label: "S3", value: 100, vol: 3300 }, { label: "S5", value: 110, vol: 3630 }, { label: "S7", value: 120, vol: 3960 }, { label: "S8", value: 130, vol: 4290 }] },
            cavalinho: { name: "Remada Cavalinho (Barra T)", unit: "kg", period: "8 sem.", history: [{ label: "S1", value: 45, vol: 1350 }, { label: "S3", value: 48, vol: 1440 }, { label: "S5", value: 52, vol: 1560 }, { label: "S7", value: 55, vol: 1650 }, { label: "S8", value: 57.5, vol: 1725 }] }
          }
        },
        muscleMap: buildDefaultMuscleMap(),
        bodyAssessments: [
          { date: "15/08/2026", evaluator: "Marina Costa (Nutri)", method: "InBody 770", weight: 89.2, bodyFatPct: 24.8, fatMassKg: 22.1, leanMassTotalKg: 67.1, skeletalMuscleKg: 36.1, almIndex: 8.1, visceralFat: 11, vatCm2: 112, agRatio: 1.12, bmdTotal: 1.21, tScoreLumbar: 0.6, bmrKcal: 1860, waistCm: 96.0, abdomenCm: 99.0, hipCm: 103.5, chestCm: 105.0, armCm: 35.5, thighCm: 57.0, calfCm: 38.0 },
          { date: "15/10/2026", evaluator: "Marina Costa (Nutri)", method: "InBody 770", weight: 85.6, bodyFatPct: 21.2, fatMassKg: 18.1, leanMassTotalKg: 67.5, skeletalMuscleKg: 37.0, almIndex: 8.4, visceralFat: 9, vatCm2: 88, agRatio: 1.01, bmdTotal: 1.22, tScoreLumbar: 0.7, bmrKcal: 1895, waistCm: 92.0, abdomenCm: 94.0, hipCm: 101.0, chestCm: 104.5, armCm: 36.2, thighCm: 57.8, calfCm: 38.2 },
          { date: "05/12/2026", evaluator: "Dra. Camila (Endo)", method: "Densitometria DEXA", weight: 82.4, bodyFatPct: 18.4, fatMassKg: 15.2, leanMassTotalKg: 67.2, skeletalMuscleKg: 37.8, almIndex: 8.6, visceralFat: 7, vatCm2: 68, agRatio: 0.94, bmdTotal: 1.24, tScoreLumbar: 0.8, bmrKcal: 1930, waistCm: 88.0, abdomenCm: 90.0, hipCm: 99.0, chestCm: 104.0, armCm: 37.0, thighCm: 58.5, calfCm: 38.5 }
        ],
        labs: {
          hasSimulatedNewExam: false,
          uploadedFiles: buildDefaultUploadedLabs(),
          biomarkers: [
            { id: "glicemia", name: "Glicemia de Jejum", unit: "mg/dL", betterDirection: "lower", labMin: 70, labMax: 99, doctorMin: 75, doctorMax: 88, doctorOwner: "Dra. Camila (Endo)", history: [{ date: "Dez/25", value: 104 }, { date: "Mar/26", value: 101 }, { date: "Jun/26", value: 98 }, { date: "Dez/26", value: 84 }] },
            { id: "hba1c", name: "Hemoglobina Glicada (HbA1c)", unit: "%", betterDirection: "lower", labMin: 4.0, labMax: 5.6, doctorMin: 4.5, doctorMax: 5.4, doctorOwner: "Dra. Camila (Endo)", history: [{ date: "Dez/25", value: 6.2 }, { date: "Mar/26", value: 6.0 }, { date: "Jun/26", value: 5.9 }, { date: "Dez/26", value: 5.3 }] },
            { id: "insulina", name: "Insulina Basal", unit: "uU/mL", betterDirection: "lower", labMin: 2.6, labMax: 24.9, doctorMin: 3.0, doctorMax: 8.0, doctorOwner: "Dra. Camila (Endo)", history: [{ date: "Dez/25", value: 16.8 }, { date: "Mar/26", value: 15.1 }, { date: "Jun/26", value: 13.4 }, { date: "Dez/26", value: 7.2 }] },
            { id: "ldl", name: "Colesterol LDL", unit: "mg/dL", betterDirection: "lower", labMin: 0, labMax: 130, doctorMin: 0, doctorMax: 70, doctorOwner: "Dr. Ricardo (Cardio)", history: [{ date: "Dez/25", value: 146 }, { date: "Mar/26", value: 138 }, { date: "Jun/26", value: 128 }, { date: "Dez/26", value: 92 }] },
            { id: "apob", name: "Apolipoproteína B (ApoB)", unit: "mg/dL", betterDirection: "lower", labMin: 0, labMax: 100, doctorMin: 0, doctorMax: 70, doctorOwner: "Dr. Ricardo (Cardio)", history: [{ date: "Dez/25", value: 118 }, { date: "Mar/26", value: 110 }, { date: "Jun/26", value: 104 }, { date: "Dez/26", value: 78 }] },
            { id: "hdl", name: "Colesterol HDL", unit: "mg/dL", betterDirection: "higher", labMin: 40, labMax: 120, doctorMin: 55, doctorMax: 120, doctorOwner: "Dr. Ricardo (Cardio)", history: [{ date: "Dez/25", value: 41 }, { date: "Mar/26", value: 42 }, { date: "Jun/26", value: 44 }, { date: "Dez/26", value: 56 }] },
            { id: "trig", name: "Triglicerídeos", unit: "mg/dL", betterDirection: "lower", labMin: 0, labMax: 150, doctorMin: 0, doctorMax: 100, doctorOwner: "Dr. Ricardo (Cardio)", history: [{ date: "Dez/25", value: 188 }, { date: "Mar/26", value: 176 }, { date: "Jun/26", value: 162 }, { date: "Dez/26", value: 94 }] },
            { id: "pcr", name: "PCR Ultrassensível", unit: "mg/L", betterDirection: "lower", labMin: 0, labMax: 3.0, doctorMin: 0, doctorMax: 1.0, doctorOwner: "Dr. Ricardo (Cardio)", history: [{ date: "Dez/25", value: 3.1 }, { date: "Mar/26", value: 2.8 }, { date: "Jun/26", value: 2.4 }, { date: "Dez/26", value: 0.8 }] },
            { id: "vitd", name: "Vitamina D (25-OH)", unit: "ng/mL", betterDirection: "range", labMin: 20, labMax: 60, doctorMin: 45, doctorMax: 65, doctorOwner: "Dra. Camila (Endo)", history: [{ date: "Dez/25", value: 21 }, { date: "Mar/26", value: 24 }, { date: "Jun/26", value: 26 }, { date: "Dez/26", value: 52 }] },
            { id: "testo", name: "Testosterona Total", unit: "ng/dL", betterDirection: "range", labMin: 240, labMax: 816, doctorMin: 500, doctorMax: 800, doctorOwner: "Dra. Camila (Endo)", history: [{ date: "Dez/25", value: 360 }, { date: "Mar/26", value: 375 }, { date: "Jun/26", value: 390 }, { date: "Dez/26", value: 585 }] },
            { id: "ferritina", name: "Ferritina", unit: "ng/mL", betterDirection: "range", labMin: 30, labMax: 400, doctorMin: 70, doctorMax: 180, doctorOwner: "Dra. Camila (Endo)", history: [{ date: "Dez/25", value: 248 }, { date: "Mar/26", value: 230 }, { date: "Jun/26", value: 215 }, { date: "Dez/26", value: 142 }] },
            { id: "tsh", name: "TSH Ultrassensível", unit: "mUI/L", betterDirection: "range", labMin: 0.4, labMax: 4.5, doctorMin: 0.8, doctorMax: 2.5, doctorOwner: "Dra. Camila (Endo)", history: [{ date: "Dez/25", value: 3.7 }, { date: "Mar/26", value: 3.5 }, { date: "Jun/26", value: 3.4 }, { date: "Dez/26", value: 2.1 }] }
          ]
        },
        wellbeing: {
          todayMood: 4, todayEnergy: 4, todayStress: 2,
          todayNote: "Dormi bem e treinei com disposição.",
          history: [
            { label: "01/12", mood: 3 }, { label: "02/12", mood: 4 }, { label: "03/12", mood: 4 },
            { label: "04/12", mood: 3 }, { label: "05/12", mood: 4 }, { label: "06/12", mood: 4 }, { label: "07/12", mood: 4 }
          ],
          documents: [
            { id: "doc1", date: "05/12/2026", title: "Densitometria Corporal Total DEXA (Fleury)", kind: "Densitometria", aiSummary: "Queda de 2,9 kg de gordura com +0,8 kg de massa muscular esquelética, VAT 68 cm² e T-Score +0,8." },
            { id: "doc2", date: "18/11/2026", title: "Ecocardiograma Transtorácico (Fleury)", kind: "Cardiologia", aiSummary: "Fração de ejeção 64%, cavidades normais e ausência de alterações valvares." },
            { id: "doc3", date: "10/11/2026", title: "Relatório Consulta Endocrinológica", kind: "Relatório", aiSummary: "Manter Semaglutida 0,5 mg/sem, proteína >= 1,8 g/kg e musculação 4-5x/sem." }
          ]
        },
        careTeam: [
          { id: "ct1", name: "Dr. Ricardo Mendes", role: "Cardiologista", reg: "CRM-SP 142.819", scopes: { exames: true, wearables: true, nutricao: false, treinos: true, humor: true } },
          { id: "ct2", name: "Dra. Camila Duarte", role: "Endocrinologista", reg: "CRM-SP 168.402", scopes: { exames: true, wearables: true, nutricao: true, treinos: true, humor: true } },
          { id: "ct3", name: "Marina Costa", role: "Nutricionista", reg: "CRN-3 54.120", scopes: { exames: true, wearables: false, nutricao: true, treinos: true, humor: true } },
          { id: "ct4", name: "Lucas Prado", role: "Personal Trainer", reg: "CREF 098.211-G/SP", scopes: { exames: false, wearables: true, nutricao: true, treinos: true, humor: false } },
          { id: "ct5", name: "Rafael Lima", role: "Fisioterapeuta", reg: "CREFITO-3 219.440-F", scopes: { exames: false, wearables: true, nutricao: false, treinos: true, humor: true } }
        ],
        careTeamNotes: [
          { id: "n1", date: "06/12 16:20", author: "Dr. Ricardo Mendes (Cardio)", text: "Zona de FC liberada até 158 bpm. Reavaliar LDL/ApoB em 90 dias." },
          { id: "n2", date: "05/12 11:40", author: "Dra. Camila Duarte (Endo)", text: "HbA1c 5,3% e DEXA confirmou preservação muscular. Manter proteína >= 155 g/dia." },
          { id: "n3", date: "04/12 18:05", author: "Lucas Prado (Personal)", text: "Ficha ABCDE completa com 34 aparelhos na semana (Hammer, Hack 45°, Hip Thrust, Polias)." }
        ],
        clinicianOrientations: [
          { id: "o1", date: "06/12 17:00", author: "Dr. Ricardo Mendes (Cardiologista)", text: "Continue registrando MRPA 3x/semana pela manhã. Excelente evolução no sono e hidratação." }
        ],
        clinicianPrivateNotes: [
          { id: "pn1", date: "06/12", author: "Dr. Ricardo Mendes", text: "Boa adesão à rosuvastatina. Reavaliar ApoB/LDL em 90 dias antes de considerar associação com ezetimiba." }
        ],
        comoEstouLogs: [],
        caregivers: [
          { id: "cg1", name: "Ana Paula Ferreira", relation: "Esposa", status: "ativo", inviteCode: "ENC8K4M2", scopes: { remedios: true, pressao: true, resumo: true } }
        ],
        targetReviewRequests: [],
        aiBriefingValidatedAt: null
      },
      portfolio: [
        { id: "pac-carlos", isLiveSynced: true, name: "Carlos Eduardo Ferreira", age: 38, program: "Metabolismo e Performance", status: "atencao", readiness: 84, wearableSummary: "H59 · FC 58 · HRV 64 ms", adherencePct: 91, labFlag: "LDL 92 (alvo < 70)", lastActive: "há 4 min", triageReason: "LDL (92) e ApoB (78) melhoraram, mas seguem acima do alvo individual (< 70 mg/dL)." },
        { id: "pac-roberto", isLiveSynced: false, name: "Roberto Alves Nogueira", age: 61, program: "Cardio Preventivo", status: "critico", readiness: 56, wearableSummary: "H59 · FC 76 · HRV 31 ms", adherencePct: 64, labFlag: "MRPA 146x92", lastActive: "há 2h", triageReason: "MRPA validada subiu para 146x92 mmHg (5 dias) + adesão autorrelatada 64%." },
        { id: "pac-mariana", isLiveSynced: false, name: "Mariana Silva Teles", age: 42, program: "Protocolo GLP-1", status: "critico", readiness: 63, wearableSummary: "Apple Health · HRV 42", adherencePct: 78, labFlag: "Músculo -1,4 kg", lastActive: "há 35 min", triageReason: "Tirzepatida 5 mg: perdeu 1,4 kg de massa magra com proteína em 58% da meta." },
        { id: "pac-eduardo", isLiveSynced: false, name: "Eduardo Martins Costa", age: 57, program: "Cardio Preventivo", status: "sem_dados", readiness: 0, wearableSummary: "Sem sincronização há 5d", adherencePct: 0, labFlag: "Sem medidas (5d)", lastActive: "há 5 dias", triageReason: "Sem novos registros há 5 dias (silêncio operacional não equivale a estabilidade)." },
        { id: "pac-fernando", isLiveSynced: false, name: "Fernando Rocha Lima", age: 33, program: "Reabilitação LCA", status: "atencao", readiness: 74, wearableSummary: "Garmin · FC 54", adherencePct: 88, labFlag: "Dor EVA 6", lastActive: "há 1h", triageReason: "Dor EVA 6/10 em joelho esquerdo após carga no unilateral." },
        { id: "pac-patricia", isLiveSynced: false, name: "Patrícia Monteiro", age: 49, program: "Protocolo GLP-1", status: "ok", readiness: 89, wearableSummary: "H59 · FC 61", adherencePct: 95, labFlag: "HbA1c 5,2%", lastActive: "há 18 min", triageReason: "Todos os biomarcadores no alvo e +0,6 kg de massa magra." },
        { id: "pac-thiago", isLiveSynced: false, name: "Thiago Barros Costa", age: 29, program: "Performance", status: "ok", readiness: 92, wearableSummary: "Whoop · HRV 78", adherencePct: 94, labFlag: "PR +14%", lastActive: "há 12 min", triageReason: "Progressão sólida em Hack 45°, Supino e Remada Cavalinho." }
      ],
      alerts: [
        { id: "al1", patientId: "pac-roberto", patientName: "Roberto Alves Nogueira", severity: "critico", category: "clinico", stage: "aberto", owner: "Dr. Ricardo Mendes", specialty: "Cardiologia", title: "MRPA 146x92 mmHg (5d) + adesão 64%", time: "Hoje 08:15", reviewed: false },
        { id: "al2", patientId: "pac-mariana", patientName: "Mariana Silva Teles", severity: "critico", category: "clinico", stage: "em_avaliacao", owner: "Dra. Camila Duarte", specialty: "Endo / Nutri", title: "Perda muscular GLP-1: proteína em 58%", time: "Hoje 09:40", reviewed: false },
        { id: "al5", patientId: "pac-eduardo", patientName: "Eduardo Martins Costa", severity: "atencao", category: "operacional", stage: "aberto", owner: "Equipe Clínica", specialty: "Acompanhamento", title: "Sem sincronização da pulseira ou MRPA há 5 dias", time: "Hoje 07:00", reviewed: false },
        { id: "al3", patientId: "pac-carlos", patientName: "Carlos Eduardo Ferreira", severity: "atencao", category: "clinico", stage: "aberto", owner: "Dr. Ricardo Mendes", specialty: "Cardiologia", title: "LDL 92 mg/dL acima do alvo médico (< 70)", time: "Ontem 18:10", reviewed: false },
        { id: "al4", patientId: "pac-fernando", patientName: "Fernando Rocha Lima", severity: "atencao", category: "clinico", stage: "contato_feito", owner: "Rafael Lima", specialty: "Fisio / Personal", title: "Dor articular EVA 6/10 após treino", time: "Ontem 20:05", reviewed: false }
      ],
      alertRules: [
        { id: "r1", label: "Queda de HRV acima de 18% por 3 dias", enabled: true },
        { id: "r2", label: "Adesão medicamentosa abaixo de 75% (7 dias)", enabled: true },
        { id: "r3", label: "Proteína < 1,4 g/kg em pacientes no Modo GLP-1", enabled: true },
        { id: "r4", label: "Dor articular EVA >= 5 no treino ou reabilitação", enabled: true },
        { id: "r5", label: "Biomarcador fora do alvo individual do médico", enabled: true }
      ],
      protocols: [
        { id: "proto-cardio", name: "Alto Risco Cardiovascular (Dr. Ricardo)", description: "Redução agressiva de ApoB/LDL e PCR-us.", targets: { ldl: { min: 0, max: 70 }, apob: { min: 0, max: 70 }, pcr: { min: 0, max: 1.0 }, trig: { min: 0, max: 100 }, hdl: { min: 55, max: 120 } } },
        { id: "proto-glp1", name: "GLP-1 e Resistência Insulínica", description: "Controle estrito de glicemia, insulina e HbA1c.", targets: { glicemia: { min: 75, max: 88 }, hba1c: { min: 4.5, max: 5.4 }, insulina: { min: 3.0, max: 8.0 }, vitd: { min: 45, max: 65 }, ferritina: { min: 70, max: 180 } } },
        { id: "proto-longevidade", name: "Longevidade e Performance", description: "Faixas ótimas preventivas para pacientes ativos.", targets: { ldl: { min: 0, max: 100 }, apob: { min: 0, max: 80 }, glicemia: { min: 72, max: 90 }, vitd: { min: 50, max: 70 }, testo: { min: 520, max: 820 } } }
      ],
      specialties: {
        cardiologista: { label: "Cardiologista", doctorName: "Dr. Ricardo Mendes", doctorReg: "CRM-SP 142.819", kpis: [{ label: "Pacientes monitorados", value: "68", foot: "54 com Pulseira H59" }, { label: "Alertas cardio", value: "2", foot: "1 MRPA · 1 LDL" }, { label: "Adesão remédios", value: "88%", foot: "+4% vs. mês ant." }, { label: "Exames p/ validar", value: "7", foot: "OCR com seus alvos" }] },
        endocrinologista: { label: "Endocrinologista", doctorName: "Dra. Camila Duarte", doctorReg: "CRM-SP 168.402", kpis: [{ label: "Pacientes GLP-1", value: "34", foot: "De 68 ativos" }, { label: "Risco sarcopenia", value: "1", foot: "Proteína < 65%" }, { label: "HbA1c no alvo", value: "84%", foot: "Alvo < 5,4%" }, { label: "DEXA / Exames", value: "9", foot: "Leitura IA pronta" }] },
        nutricionista: { label: "Nutricionista", doctorName: "Marina Costa", doctorReg: "CRN-3 54.120", kpis: [{ label: "Pratos IA (7d)", value: "412", foot: "Tabela TACO/TBCA" }, { label: "Meta proteica", value: "86%", foot: "Média da carteira" }, { label: "Hidratação alvo", value: "79%", foot: "Meta ml/kg" }, { label: "DEXA / InBody", value: "11", foot: "Na semana" }] },
        fisioterapeuta: { label: "Fisioterapeuta", doctorName: "Rafael Lima", doctorReg: "CREFITO-3 219.440-F", kpis: [{ label: "Em reabilitação", value: "28", foot: "Protocolos ativos" }, { label: "Dor EVA >= 5", value: "1", foot: "Joelho E (Fernando)" }, { label: "Adesão mobilidade", value: "91%", foot: "Séries concluídas" }, { label: "Liberados carga", value: "6", foot: "Alinhados Personal" }] },
        personal: { label: "Personal Trainer", doctorName: "Lucas Prado", doctorReg: "CREF 098.211-G/SP", kpis: [{ label: "Fichas ativas", value: "52", foot: "70 aparelhos na base" }, { label: "PRs batidos (30d)", value: "38", foot: "Progressão +14%" }, { label: "Zonas FC Cardio", value: "19", foot: "Sincronizadas" }, { label: "Alertas dor/HRV", value: "2", foot: "1 EVA · 1 fadiga" }] },
        nutrologo: { label: "Nutrólogo / Longevidade", doctorName: "Dra. Helena Vasconcelos", doctorReg: "CRM-SP 184.510", kpis: [{ label: "Programas ativos", value: "44", foot: "Ciclo trimestral/semestral" }, { label: "Pulseira H59 ativa", value: "31", foot: "Sono & HRV integrados" }, { label: "Alvos ótimos", value: "82%", foot: "ApoB, Vit D e Testo" }, { label: "Laudos DEXA (30d)", value: "14", foot: "Massa magra protegida" }] },
        geriatra: { label: "Geriatra", doctorName: "Dr. Antônio Nogueira", doctorReg: "CRM-SP 112.904", kpis: [{ label: "Pacientes 60+", value: "58", foot: "46 com Pulseira H59" }, { label: "Modo Cuidador ativo", value: "41", foot: "Familiares autorizados" }, { label: "Adesão remédios", value: "92%", foot: "+6% nos últimos 30d" }, { label: "Risco queda / EVA", value: "2", foot: "Acompanhamento ativo" }] },
        ortopedista: { label: "Ortopedista", doctorName: "Dr. Gustavo Peixoto", doctorReg: "CRM-SP 159.332", kpis: [{ label: "Em pós-operatório", value: "23", foot: "Joelho, ombro e coluna" }, { label: "Dor EVA >= 5", value: "1", foot: "Alerta p/ revisão rápida" }, { label: "Ganho de ADM", value: "89%", foot: "Sincronizado c/ Fisio" }, { label: "Liberados ao esporte", value: "9", foot: "No último trimestre" }] },
        performance: { label: "Performance", doctorName: "Dr. Marcelo Bittencourt", doctorReg: "CRM-SP 176.290", kpis: [{ label: "Atletas & Executivos", value: "36", foot: "Corpo + Mente integrados" }, { label: "Prontidão média", value: "86/100", foot: "Pulseira H59 ativa" }, { label: "Equipe Corpo+Mente", value: "6 áreas", foot: "Inclui Psico & Psiq" }, { label: "Alertas ACWR / Sono", value: "2", foot: "1 sobrecarga · 1 recuperação" }] }
      }
    };
  }

  function hydrateClinicAndQuery(state) {
    var defC = buildDefaultClinic();
    if (!state.clinic) state.clinic = defC;
    var c = state.clinic;
    if (typeof c.whiteLabelEnabled !== "boolean") {
      if (c.name && c.name !== "Encorpei Saúde") {
        c.whiteLabelEnabled = true;
        c.customBrandName = c.name;
      } else {
        c.whiteLabelEnabled = false;
      }
    }
    if (!c.customBrandName) c.customBrandName = defC.customBrandName;
    if (!c.customTagline) c.customTagline = defC.customTagline;
    if (typeof c.customLogoDataUrl !== "string") c.customLogoDataUrl = "";
    if (!c.customSlug) c.customSlug = sanitizeBrandSlug(c.customBrandName);
    if (!c.customDomain) c.customDomain = "app." + c.customSlug + ".com.br";
    if (!c.inviteCode) c.inviteCode = defC.inviteCode;
    if (typeof c.showPoweredBy !== "boolean") c.showPoweredBy = true;
    if (!c.wlAccent) c.wlAccent = defC.wlAccent;
    if (!c.wlAccentHover) c.wlAccentHover = defC.wlAccentHover;
    if (!c.wlAccentSoft) c.wlAccentSoft = defC.wlAccentSoft;
    if (typeof state.ui.wlPreviewReturnPro !== "boolean") state.ui.wlPreviewReturnPro = false;
    if (!c.primarySpecialty || !SPECIALTY_PATIENT_PACKS[c.primarySpecialty]) c.primarySpecialty = "cardiologista";
    if (c.patientAppScope !== "focado" && c.patientAppScope !== "completo") c.patientAppScope = "focado";
    if (state.ui.patientOrigin !== "b2c" && state.ui.patientOrigin !== "b2b") state.ui.patientOrigin = "b2c";
    if (!state.ui.patientSpecialty || !SPECIALTY_PATIENT_PACKS[state.ui.patientSpecialty]) state.ui.patientSpecialty = c.primarySpecialty;
    if (!state.ui.landingVertical) state.ui.landingVertical = "b2c";

    var urlVertical = resolveVerticalFromUrl();
    if (urlVertical) {
      state.ui.landingVertical = urlVertical;
      if (urlVertical !== "b2c" && SPECIALTY_PATIENT_PACKS[urlVertical]) {
        state.ui.route = "landing";
        state.ui.proSpecialty = urlVertical;
        state.ui.loginSpecialty = urlVertical;
      }
    }

    try {
      var params = new URLSearchParams(window.location.search || "");
      var clinicParam = params.get("clinic") || params.get("wl") || "";
      var modeParam = params.get("mode") || "";
      if (modeParam.toLowerCase() === "b2c" || clinicParam.toLowerCase() === "b2c" || clinicParam.toLowerCase() === "encorpei") {
        c.whiteLabelEnabled = false;
        c.name = "Encorpei Saúde";
        if (!state.auth.isAuthenticated) state.ui.route = "login";
      } else if (clinicParam) {
        var norm = sanitizeBrandSlug(clinicParam);
        var preset = WHITE_LABEL_PRESETS.find(function (p) { return p.mode === "wl" && (p.slug === norm || p.id === norm); });
        if (preset) {
          c.whiteLabelEnabled = true;
          c.customBrandName = preset.brandName;
          c.customTagline = preset.tagline;
          c.customSlug = preset.slug;
          c.customDomain = preset.domain;
          c.inviteCode = preset.inviteCode;
          c.wlAccent = preset.accent;
          c.wlAccentHover = preset.hover;
          c.wlAccentSoft = preset.soft;
          c.showPoweredBy = preset.showPoweredBy;
          c.name = preset.brandName;
        } else {
          var nice = clinicParam.replace(/[-_]+/g, " ").replace(/\b\w/g, function (ch) { return ch.toUpperCase(); }).trim();
          c.whiteLabelEnabled = true;
          c.customBrandName = nice;
          c.customSlug = norm;
          c.customDomain = "app." + norm + ".com.br";
          c.name = nice;
        }
        if (!state.auth.isAuthenticated) state.ui.route = "login";
      }
    } catch (err) {}
    return state;
  }

  function loadState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return hydrateClinicAndQuery(buildInitialState());
      var parsed = JSON.parse(raw);
      if (!parsed || !parsed.auth || !parsed.ui || !parsed.ui.route || !parsed.patient || !parsed.patient.workouts || !parsed.patient.workouts.days) return hydrateClinicAndQuery(buildInitialState());
      if (!parsed.patient.vision360 || !parsed.patient.vision360.cards || !Object.prototype.hasOwnProperty.call(parsed.patient.vision360.cards, "hidratacao")) {
        var oldV = parsed.patient.vision360 || {};
        var defV = buildDefaultVision360();
        defV.bodyModel = oldV.bodyModel || defV.bodyModel;
        defV.primaryGoal = oldV.primaryGoal || defV.primaryGoal;
        defV.painZones = Array.isArray(oldV.painZones) ? oldV.painZones : defV.painZones;
        defV.painEva = typeof oldV.painEva === "number" ? oldV.painEva : defV.painEva;
        parsed.patient.vision360 = defV;
      }
      if (!parsed.patient.fasting) parsed.patient.fasting = buildDefaultFasting();
      if (typeof parsed.patient.fasting.paused !== "boolean") parsed.patient.fasting.paused = false;
      if (typeof parsed.patient.fasting.accumulatedMs !== "number") parsed.patient.fasting.accumulatedMs = 0;
      if (typeof parsed.patient.usesMedications !== "boolean") parsed.patient.usesMedications = true;
      var phDef = buildDefaultPhysioHome();
      if (!parsed.patient.physiotherapy.homeExercises) {
        parsed.patient.physiotherapy.homeExercises = phDef.homeExercises;
        parsed.patient.physiotherapy.remoteMonitoring = phDef.remoteMonitoring;
      } else {
        parsed.patient.physiotherapy.homeExercises.forEach(function (ex, idx) {
          var fallbackEx = phDef.homeExercises[idx] || phDef.homeExercises[0];
          if (!ex.category) ex.category = fallbackEx.category;
          if (!ex.location) ex.location = fallbackEx.location;
          if (!ex.demoType) ex.demoType = fallbackEx.demoType;
          if (!ex.videoDuration) ex.videoDuration = fallbackEx.videoDuration;
          if (!Array.isArray(ex.howToSteps)) ex.howToSteps = fallbackEx.howToSteps;
        });
      }
      if (!parsed.patient.physiotherapy.treatmentPlan) parsed.patient.physiotherapy.treatmentPlan = phDef.treatmentPlan;
      if (!parsed.patient.nutrition.dailyCalorieHistory) parsed.patient.nutrition.dailyCalorieHistory = buildDefaultDailyCalories();
      if (!parsed.patient.nutrition.presets.breakfast || !parsed.patient.nutrition.presets.bowl) {
        var freshNutri = buildInitialState().patient.nutrition;
        parsed.patient.nutrition.presets = freshNutri.presets;
      }
      (parsed.patient.nutrition.mealsToday || []).forEach(function (m) {
        if (!m.slot) {
          var tl = String(m.title || "").toLowerCase();
          if (tl.indexOf("café") !== -1 || tl.indexOf("ovo") !== -1) m.slot = "cafe";
          else if (tl.indexOf("lanche") !== -1 || tl.indexOf("iogurte") !== -1) m.slot = "lanche";
          else if (tl.indexOf("jantar") !== -1 || tl.indexOf("salmão") !== -1) m.slot = "jantar";
          else m.slot = "almoco";
        }
      });
      if (!parsed.patient.muscleMap) parsed.patient.muscleMap = buildDefaultMuscleMap();
      if (!parsed.patient.labs.uploadedFiles) parsed.patient.labs.uploadedFiles = buildDefaultUploadedLabs();
      var freshSpecialties = buildInitialState().specialties;
      if (!parsed.specialties || typeof parsed.specialties !== "object") parsed.specialties = freshSpecialties;
      Object.keys(freshSpecialties).forEach(function (sk) {
        if (!parsed.specialties[sk]) parsed.specialties[sk] = freshSpecialties[sk];
      });
      return hydrateClinicAndQuery(parsed);
    } catch (e) { return hydrateClinicAndQuery(buildInitialState()); }
  }

  function saveState(state) { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {} }

  function evaluateBiomarker(marker) {
    var hist = marker.history, curr = hist[hist.length - 1], prev = hist.length > 1 ? hist[hist.length - 2] : curr;
    var val = curr.value, prevVal = prev.value, delta = val - prevVal, pct = prevVal !== 0 ? (delta / prevVal) * 100 : 0;
    var inDoctorRange = val >= marker.doctorMin && val <= marker.doctorMax;
    var inLabRange = val >= marker.labMin && val <= marker.labMax;
    var trend = "Estável";
    if (Math.abs(pct) >= 2.5) {
      if (marker.betterDirection === "lower") trend = delta < 0 ? "Melhorou" : "Piorou";
      else if (marker.betterDirection === "higher") trend = delta > 0 ? "Melhorou" : "Piorou";
      else { var mid = (marker.doctorMin + marker.doctorMax) / 2; trend = Math.abs(val - mid) < Math.abs(prevVal - mid) ? "Melhorou" : "Piorou"; }
    }
    return { current: curr, previous: prev, delta: delta, pct: pct, trend: trend, inDoctorRange: inDoctorRange, inLabRange: inLabRange, statusCode: inDoctorRange ? "ok" : (inLabRange ? "warn" : "alert"), statusLabel: inDoctorRange ? "No alvo" : (inLabRange ? "Acima alvo médico" : "Atenção") };
  }

  function computeNutritionTotals(state) {
    return state.patient.nutrition.mealsToday.reduce(function (acc, m) {
      acc.kcal += m.kcal; acc.protein += m.protein; acc.carbs += m.carbs; acc.fat += m.fat; acc.fiber += m.fiber; acc.sodium += m.sodium; return acc;
    }, { kcal: 0, protein: 0, carbs: 0, fat: 0, fiber: 0, sodium: 0 });
  }

  function computePresetMacros(preset) {
    return preset.items.reduce(function (acc, item) {
      var f = (Number(item.grams) || 0) / 100;
      acc.kcal += item.kcalPer100 * f; acc.protein += item.pPer100 * f; acc.carbs += item.cPer100 * f; acc.fat += item.fPer100 * f; acc.fiber += item.fibPer100 * f; acc.sodium += item.sodPer100 * f; return acc;
    }, { kcal: 0, protein: 0, carbs: 0, fat: 0, fiber: 0, sodium: 0 });
  }

  function computeReadinessScore(state) {
    var p = state.patient;
    var hydroRatio = Math.min(1, p.hydration.currentMl / p.hydration.goalMl);
    var medRatio = p.medsAndSupps.filter(function (m) { return m.taken; }).length / p.medsAndSupps.length;
    var moodFactor = (p.wellbeing.todayMood + p.wellbeing.todayEnergy + (6 - p.wellbeing.todayStress)) / 15;
    return Math.max(45, Math.min(98, Math.round(52 + hydroRatio * 14 + medRatio * 14 + moodFactor * 16)));
  }

  function computeDayStats(dayObj) {
    var totalSets = 0, doneSets = 0, volumeKg = 0, prs = 0;
    (dayObj.exercises || []).forEach(function (ex) {
      var maxDone = 0;
      ex.sets.forEach(function (st) {
        totalSets += 1;
        if (st.done) { doneSets += 1; volumeKg += (Number(st.kg) || 0) * (Number(st.reps) || 0); if ((Number(st.kg) || 0) > maxDone) maxDone = Number(st.kg) || 0; }
      });
      if (maxDone > (ex.prevBestKg || 0) && ex.prevBestKg > 0) prs += 1;
    });
    return { totalSets: totalSets, doneSets: doneSets, volumeKg: Math.round(volumeKg), prs: prs };
  }

  function computeWeeklyMuscleVolume(workouts) {
    var map = { Peito: 0, Costas: 0, Pernas: 0, Ombros: 0, Braços: 0, Core: 0 };
    Object.keys(workouts.days).forEach(function (dk) {
      (workouts.days[dk].exercises || []).forEach(function (ex) {
        if (map[ex.muscle] === undefined) return;
        ex.sets.forEach(function (st) { if (st.type !== "W") map[ex.muscle] += 1; });
      });
    });
    return map;
  }

  function computeWeightGoalProjection(patient) {
    var curr = Number(patient.weightCurrentKg), goal = Number(patient.weightGoalKg), start = Number(patient.weightStartKg);
    var hist = patient.weightHistory, refIdx = Math.max(0, hist.length - 3);
    var recentDrop = Math.max(0.8, hist[refIdx].value - curr);
    var monthlyRate = Number((recentDrop * 1.05).toFixed(1));
    var weeklyRate = Number((monthlyRate / 4.33).toFixed(2));
    var remaining = Number((curr - goal).toFixed(1));
    var progressPct = Math.max(0, Math.min(100, Math.round(((start - curr) / Math.max(0.1, start - goal)) * 100)));
    if (remaining <= 0) {
      return { remainingKg: 0, progressPct: 100, monthlyRate: monthlyRate, weeklyRate: weeklyRate, monthlyRateLabel: "-" + monthlyRate.toFixed(1) + " kg/mês", etaText: "Meta atingida!", etaDateLabel: "Concluída", statusText: "Meta alcançada", points: [] };
    }
    var monthsNeeded = remaining / monthlyRate;
    var weeksNeeded = Math.max(1, Math.round(monthsNeeded * 4.33));
    var wholeMonths = Math.floor(weeksNeeded / 4.33);
    var extraWeeks = Math.max(0, Math.round(weeksNeeded - wholeMonths * 4.33));
    var etaText = wholeMonths > 0 ? wholeMonths + (wholeMonths === 1 ? " mês" : " meses") + (extraWeeks > 0 ? " e " + extraWeeks + " sem." : "") : weeksNeeded + " semanas";
    var monthNames = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"];
    var baseMonthIdx = 11;
    var midMonths = Math.max(1, Math.round(monthsNeeded / 2));
    var endMonths = Math.max(1, Math.ceil(monthsNeeded));
    var midLabel = monthNames[(baseMonthIdx + midMonths) % 12] + "/" + String(26 + Math.floor((baseMonthIdx + midMonths) / 12));
    var endLabel = monthNames[(baseMonthIdx + endMonths) % 12] + "/" + String(26 + Math.floor((baseMonthIdx + endMonths) / 12));
    var midVal = Number(Math.max(goal, curr - remaining * 0.52).toFixed(1));
    var points = monthsNeeded <= 1.3 ? [{ label: endLabel, value: goal }] : [{ label: midLabel, value: midVal }, { label: endLabel, value: goal }];
    return {
      remainingKg: remaining, progressPct: progressPct, monthlyRate: monthlyRate, weeklyRate: weeklyRate,
      monthlyRateLabel: "-" + monthlyRate.toFixed(1) + " kg/mês", etaText: "~" + weeksNeeded + " sem. (" + etaText + ")", etaDateLabel: endLabel,
      statusText: remaining <= 2.5 ? "Muito perto da meta" : (remaining <= 5.5 ? "Reta final da meta" : "Em progressão"), points: points
    };
  }

  function formatRange(min, max, unit) {
    if (min === 0) return "< " + max + " " + unit;
    if (max >= 120 && unit === "mg/dL" && min >= 40) return "> " + min + " " + unit;
    return min + " a " + max + " " + unit;
  }

  var DEXA_SAMPLE = {
    date: "07/12/2026", evaluator: "Fleury Diagnósticos (Leitura IA DEXA)", method: "Densitometria DEXA",
    weight: 81.9, bodyFatPct: 17.6, fatMassKg: 14.4, leanMassTotalKg: 67.5, skeletalMuscleKg: 38.2,
    almIndex: 8.8, visceralFat: 6, vatCm2: 61, agRatio: 0.90, bmdTotal: 1.25, tScoreLumbar: 0.9, bmrKcal: 1950,
    waistCm: 87.0, abdomenCm: 88.8, hipCm: 98.5, chestCm: 104.2, armCm: 37.3, thighCm: 58.8, calfCm: 38.6
  };

  function computeClinicalIndices(patient) {
    function latest(id) {
      var m = patient.labs.biomarkers.find(function (b) { return b.id === id; });
      return m ? m.history[m.history.length - 1].value : 0;
    }
    var gli = latest("glicemia"), ins = latest("insulina"), trig = latest("trig"), hdl = latest("hdl"), hba1c = latest("hba1c"), pcr = latest("pcr");
    var lastA = patient.bodyAssessments[patient.bodyAssessments.length - 1];
    var homaIr = Number(((gli * ins) / 405).toFixed(2));
    var tgHdl = hdl > 0 ? Number((trig / hdl).toFixed(2)) : 0;
    var rce = Number((lastA.waistCm / patient.heightCm).toFixed(2));
    var hM = patient.heightCm / 100;
    var bmi = Number((patient.weightCurrentKg / (hM * hM)).toFixed(1));

    // Transparent biological age delta estimate from VO2, HRV, HbA1c, PCR, body fat
    var delta = 0;
    if (patient.wearable.vo2max >= 42) delta -= 1.6;
    if (patient.wearable.hrvMs >= 60) delta -= 1.1;
    if (hba1c <= 5.4) delta -= 0.7;
    if (pcr <= 1.0) delta -= 0.6;
    if (lastA.bodyFatPct <= 19) delta -= 0.4;
    if (latest("ldl") > 90) delta += 0.6;
    var bioAge = Number((patient.age + delta).toFixed(1));

    return {
      homaIr: homaIr,
      homaStatus: homaIr < 2.0 ? "Ótimo (< 2,0)" : (homaIr <= 2.7 ? "Atenção" : "Resistência"),
      homaCode: homaIr < 2.0 ? "ok" : (homaIr <= 2.7 ? "warn" : "alert"),
      tgHdl: tgHdl,
      tgHdlStatus: tgHdl < 2.0 ? "Ótimo (< 2,0)" : (tgHdl <= 3.0 ? "Atenção" : "Elevado"),
      tgHdlCode: tgHdl < 2.0 ? "ok" : (tgHdl <= 3.0 ? "warn" : "alert"),
      rce: rce,
      rceStatus: rce < 0.50 ? "No alvo (< 0,50)" : "Acima do alvo",
      rceCode: rce < 0.50 ? "ok" : "warn",
      bmi: bmi,
      bioAge: bioAge,
      bioDelta: Number((bioAge - patient.age).toFixed(1))
    };
  }

  function computeVision360Stats(state) {
    var p = state.patient;
    if (!p.vision360 || !p.vision360.cards || !Object.prototype.hasOwnProperty.call(p.vision360.cards, "hidratacao")) {
      p.vision360 = buildDefaultVision360();
    }
    var v = p.vision360;
    var order = ["meta", "composicao", "nutricao", "hidratacao", "treino", "fisioterapia", "jejum", "exames", "remedios", "biometria"];
    var completed = 0;
    var nextPending = null;
    for (var i = 0; i < order.length; i++) {
      var k = order[i];
      if (v.cards[k]) completed += 1;
      else if (!nextPending) nextPending = k;
    }
    var total = order.length;
    var pct = Math.round((completed / total) * 100);
    var goalObj = VISION360_GOALS.find(function (g) { return g.id === v.primaryGoal; }) || VISION360_GOALS[0];
    var activePains = VISION360_PAIN_ZONES.filter(function (z) { return (v.painZones || []).indexOf(z.id) !== -1; });
    return {
      completed: completed,
      total: total,
      pct: pct,
      nextPending: nextPending,
      goal: goalObj,
      activePains: activePains,
      order: order
    };
  }

  function computeFastingLive(fasting) {
    var f = fasting || buildDefaultFasting();
    var targetH = Number(f.protocolHours) || 24;
    var runningDelta = (f.active && !f.paused && f.startedAtMs) ? Math.max(0, Date.now() - f.startedAtMs) : 0;
    var elapsedMs = Math.max(0, (f.accumulatedMs || 0) + runningDelta);
    var elapsedH = elapsedMs / 3600000;
    var pct = Math.min(100, Math.round((elapsedH / targetH) * 100));
    var remMs = Math.max(0, targetH * 3600000 - elapsedMs);
    var eH = Math.floor(elapsedMs / 3600000);
    var eM = Math.floor((elapsedMs % 3600000) / 60000);
    var eS = Math.floor((elapsedMs % 60000) / 1000);
    var rH = Math.floor(remMs / 3600000);
    var rM = Math.floor((remMs % 3600000) / 60000);
    var pad = function (n) { return (n < 10 ? "0" : "") + n; };
    var currentPhase = FASTING_PHASES[0];
    var currentIdx = 0;
    for (var i = 0; i < FASTING_PHASES.length; i++) {
      if (elapsedH >= FASTING_PHASES[i].minH) { currentPhase = FASTING_PHASES[i]; currentIdx = i; }
    }
    var nextPhase = FASTING_PHASES[currentIdx + 1] || null;
    var hoursToNextPhase = nextPhase ? Math.max(0, nextPhase.minH - elapsedH) : 0;
    var proto = FASTING_PROTOCOLS.find(function (pr) { return pr.hours === targetH; }) || FASTING_PROTOCOLS[1];
    return {
      active: !!f.active,
      paused: !!f.paused,
      targetH: targetH,
      elapsedMs: elapsedMs,
      elapsedH: elapsedH,
      pct: pct,
      elapsedText: pad(eH) + "h " + pad(eM) + "m " + pad(eS) + "s",
      elapsedShort: eH + "h " + pad(eM) + "m",
      remainingText: remMs > 0 ? rH + "h " + pad(rM) + "m restantes" : "Meta atingida!",
      phase: currentPhase,
      nextPhase: nextPhase,
      hoursToNextPhase: hoursToNextPhase,
      protocol: proto
    };
  }

  window.EncorpeiData = {
    state: loadState(),
    SPECIALTY_PATIENT_PACKS: SPECIALTY_PATIENT_PACKS,
    FUTURE_PROFESSIONS: FUTURE_PROFESSIONS,
    resolveVerticalFromUrl: resolveVerticalFromUrl,
    getPatientExperienceConfig: getPatientExperienceConfig,
    WHITE_LABEL_PRESETS: WHITE_LABEL_PRESETS,
    getActiveBrand: getActiveBrand,
    sanitizeBrandSlug: sanitizeBrandSlug,
    buildBrandInitials: buildBrandInitials,
    ALARM_SIGNS: ALARM_SIGNS,
    FASTING_PROTOCOLS: FASTING_PROTOCOLS,
    FASTING_PHASES: FASTING_PHASES,
    FASTING_SCIENCE: FASTING_SCIENCE,
    VISION360_GOALS: VISION360_GOALS,
    VISION360_PAIN_ZONES: VISION360_PAIN_ZONES,
    DEMO_ACCOUNTS: DEMO_ACCOUNTS,
    PHYSIO_SIM_MODES: PHYSIO_SIM_MODES,
    EXERCISE_LIBRARY: EXERCISE_LIBRARY,
    WORKOUT_TEMPLATES: WORKOUT_TEMPLATES,
    SPECIALTY_RBAC: SPECIALTY_RBAC,
    DEXA_SAMPLE: DEXA_SAMPLE,
    save: function () { saveState(this.state); },
    reset: function () { this.state = buildInitialState(); saveState(this.state); return this.state; },
    evaluateBiomarker: evaluateBiomarker,
    computeNutritionTotals: computeNutritionTotals,
    computePresetMacros: computePresetMacros,
    computeReadinessScore: computeReadinessScore,
    computeDayStats: computeDayStats,
    computeWeeklyMuscleVolume: computeWeeklyMuscleVolume,
    computeWeightGoalProjection: computeWeightGoalProjection,
    computeClinicalIndices: computeClinicalIndices,
    computeVision360Stats: computeVision360Stats,
    computeFastingLive: computeFastingLive,
    formatRange: formatRange
  };
})();
