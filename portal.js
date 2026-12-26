(function () {
  var engine = {
    rafId: null,
    running: false,
    startTime: 0,
    mouseX: 0.5,
    mouseY: 0.5,
    particles: [],
    simBpm: 152,
    simHrv: 48,
    simColor: "#E6C478",
    lastBeatTick: 0,
    onMove: null,
    revealObserver: null,
    liveTimer: null,
    heroSlideTimer: null,
    heroLeaveTimer: null,
    heroSlideIdx: 0,
    heroDotsHandler: null,
    activeSlides: null
  };

  var SPECIALTY_LANDING_CONTENT = {
    cardiologista: {
      heroHeadlineHtml: 'Seu consultório de Cardiologia conectado 24h ao <span class="spec-accent-word">coração.</span>',
      heroPathLead: 'Escolha como você quer começar na Cardiologia:',
      slides: [
        { imgDark: "assets/spec-cardio-hero-1.jpg", imgLight: "assets/spec-cardio-hero-1.jpg", label: "Consultório ao vivo", short: "Consultório", metricText: "ECG Sinusal · 62 bpm", alt: "Cardiologista acompanhando em tempo real exames e ritmo cardíaco" },
        { imgDark: "assets/spec-cardio-hero-2.jpg", imgLight: "assets/spec-cardio-hero-2.jpg", label: "Ciclismo & Zonas de FC", short: "Ciclismo", metricText: "HRV 64 ms · SpO₂ 98%", alt: "Ciclista monitorando frequência cardíaca com pulseira discreta ao amanhecer" },
        { imgDark: "assets/spec-cardio-hero-3.jpg", imgLight: "assets/spec-cardio-hero-3.jpg", label: "Longevidade ativa 60+", short: "Prevenção", metricText: "MRPA 122x78 mmHg", alt: "Casal ativo correndo leve em parque iluminado pela manhã" }
      ],
      marqueeItems: [
        '<strong>Cardiologia Preventiva</strong> · ECG Derivação I e arritmias',
        '<strong>Pulseira H59 opcional</strong> · FC repouso, HRV e sono 24h',
        '<strong>MRPA Validada</strong> · Separada da estimativa óptica',
        '<strong>Alvos Lipídicos</strong> · LDL, ApoB e PCR-us no painel',
        '<strong>Teto de FC no treino</strong> · Enviado direto ao personal',
        '<strong>Privacidade LGPD</strong> · Seu cardiologista vê só você'
      ],
      mosaicTitle: "Do atleta à longevidade cardíaca 60+.",
      mosaicSub: "Acompanhe esforço, sono, pressão arterial e exames preventivos em todas as idades.",
      mosaicTiles: [
        { img: "assets/spec-cardio-m1.jpg", title: "MRPA em casa, validada.", sub: "Medidas com manguito separadas da estimativa óptica." },
        { img: "assets/spec-cardio-m2.jpg", title: "Resistência cardiovascular.", sub: "Prescreva zonas seguras e acompanhe recuperação." },
        { img: "assets/spec-cardio-m3.jpg", title: "Proteção 60+ todo dia.", sub: "Adesão medicamentosa, vitalidade e modo cuidador." },
        { img: "assets/spec-cardio-m4.jpg", title: "Decisão clínica rápida.", sub: "Triagem por exceção em menos de 5 minutos por dia." }
      ],
      secondaryImgDark: "assets/landing-band-macro.jpg",
      secondaryImgLight: "assets/landing-band-macro-light.jpg",
      doctorImgDark: "assets/landing-doctor-panel.jpg",
      doctorImgLight: "assets/landing-doctor-panel-light.jpg",
      phoneTitleHtml: 'O app do seu paciente.<br/><span class="spec-accent-word">Só de coração.</span>',
      phoneLead: 'Sem academia, jejum ou ruído. Apenas as 5 telas que importam para o acompanhamento cardiológico.',
      phoneScreens: [
        { id: "hoje", short: "Coração", icon: "home", title: "Início Cardio", desc: "FC, HRV, sono, ECG ao vivo e MRPA em um olhar." },
        { id: "pulseira", short: "Pulseira", icon: "watch", title: "Pulseira H59 e ECG", desc: "Ritmo sinusal, zonas de FC, SpO₂ e sono." },
        { id: "exames", short: "Exames", icon: "lab", title: "Exames Cardio", desc: "LDL, ApoB, PCR-us com metas do cardiologista." },
        { id: "remedios", short: "Remédios", icon: "pill", title: "Medicações", desc: "Adesão diária e controle de estoque." },
        { id: "bemestar", short: "Médico", icon: "heart", title: "Canal Direto & 192", desc: "Orientação médica, cuidador e triagem." }
      ],
      doctorTitle: "Sua carteira cardíaca em tempo real.",
      doctorSub: "Receba alertas prioritários, valide briefings com CFM 2.454/26 e personalize tudo com o nome da sua clínica (White-Label).",
      doctorStats: ["ECG Derivação I", "MRPA 88% no alvo", "Pulseira H59 ativa"]
    },
    endocrinologista: {
      heroHeadlineHtml: 'Metabolismo, GLP-1 e jejum guiado na palma da <span class="spec-accent-word">mão.</span>',
      heroPathLead: 'Escolha como você quer começar na Endocrinologia:',
      slides: [
        { imgDark: "assets/app-fasting-dark.jpg", imgLight: "assets/app-fasting-light.jpg", label: "Jejum & Fases 0→48h", short: "Jejum", metricText: "Autofagia · 16h–48h", alt: "Ambiente minimalista de saúde metabólica e jejum guiado" },
        { imgDark: "assets/spec-endo-hero-2.jpg", imgLight: "assets/spec-endo-hero-2.jpg", label: "Acompanhamento GLP-1", short: "GLP-1", metricText: "HOMA-IR 1,2 · Ótimo", alt: "Médica endocrinologista analisando evolução metabólica na clínica" },
        { imgDark: "assets/spec-endo-hero-3.jpg", imgLight: "assets/spec-endo-hero-3.jpg", label: "Energia & Equilíbrio", short: "Rotina", metricText: "-6,8 kg · +1,7 kg músculo", alt: "Mulher saudável em alongamento matinal sob sol suave" }
      ],
      marqueeItems: [
        '<strong>Protocolo GLP-1</strong> · Dose, semana e proteção muscular',
        '<strong>Jejum ao vivo (0h → 48h)</strong> · Insulina, gordura e autofagia',
        '<strong>HOMA-IR & HbA1c</strong> · Biomarcadores lidos por IA',
        '<strong>Evolução DEXA</strong> · Massa magra e gordura visceral',
        '<strong>100% no celular</strong> · Sem exigir compra de pulseira',
        '<strong>Privacidade LGPD</strong> · Só o endocrinologista acompanha'
      ],
      mosaicTitle: "Emagrecimento real com saúde e massa magra.",
      mosaicSub: "Una acompanhamento médico, jejum educativo, proteína diária e composição corporal no mesmo fluxo.",
      mosaicTiles: [
        { img: "assets/app-supplements-dark.jpg", title: "Protocolo & suplementos.", sub: "Acompanhamento semanal de dose, tolerância e rotina." },
        { img: "assets/spec-endo-m2.jpg", title: "Proteína de verdade.", sub: "Evite perda muscular durante protocolos com GLP-1." },
        { img: "assets/spec-endo-m3.jpg", title: "Composição DEXA.", sub: "Peso, gordura visceral e massa magra em destaque." },
        { img: "assets/spec-endo-m4.jpg", title: "Biomarcadores limpos.", sub: "HOMA-IR, glicemia e HbA1c lidos por IA." }
      ],
      fastingPhaseImages: [
        { dark: "assets/app-hydration-dark.jpg", light: "assets/app-hydration-light.jpg" },
        { dark: "assets/app-hero-horizon-dark.jpg", light: "assets/app-hero-horizon-light.jpg" },
        { dark: "assets/spec-endo-p3.jpg", light: "assets/spec-endo-p3.jpg" },
        { dark: "assets/spec-endo-p4.jpg", light: "assets/spec-endo-p4.jpg" }
      ],
      doctorImgDark: "assets/spec-endo-doc.jpg",
      doctorImgLight: "assets/spec-endo-doc.jpg",
      phoneTitleHtml: 'O app do seu paciente.<br/><span class="spec-accent-word">Foco metabólico.</span>',
      phoneLead: 'Funciona 100% no celular do paciente, sem pulseira, com as telas exatas para Endocrinologia.',
      phoneScreens: [
        { id: "hoje", short: "Início", icon: "home", title: "Início Metabólico", desc: "GLP-1, jejum ativo, proteína, peso e HOMA-IR." },
        { id: "jejum", short: "Jejum", icon: "clock", title: "Jejum 0h → 48h", desc: "Cronômetro e o que acontece no corpo agora." },
        { id: "nutricao", short: "Nutrição", icon: "meal", title: "Proteína & Calorias", desc: "Foto do prato IA e gráfico semanal." },
        { id: "corpo", short: "Corpo", icon: "body", title: "Peso, DEXA e Músculo", desc: "Meta, gordura visceral e evolução real." },
        { id: "exames", short: "Exames", icon: "lab", title: "Exames Metabólicos", desc: "Upload de PDF e leitura IA em linguagem clara." }
      ],
      doctorTitle: "Protocolos GLP-1 e jejum sob controle.",
      doctorSub: "Ajuste doses, aprove supervisão de jejum prolongado e personalize o aplicativo com a marca da sua clínica.",
      doctorStats: ["HOMA-IR 1,2", "Jejum 16h–48h", "100% no celular"]
    },
    nutricionista: {
      heroHeadlineHtml: 'Cardápio real, foto do prato por IA e adesão <span class="spec-accent-word">diária.</span>',
      heroPathLead: 'Escolha como você quer começar na Nutrição:',
      slides: [
        { imgDark: "assets/spec-nutri-hero-1.jpg", imgLight: "assets/spec-nutri-hero-1.jpg", label: "Consultório vivo", short: "Consultório", metricText: "Cardápio personalizado", alt: "Nutricionista clínica organizando alimentos frescos em estúdio luminoso" },
        { imgDark: "assets/spec-nutri-hero-2.jpg", imgLight: "assets/spec-nutri-hero-2.jpg", label: "Gastronomia & Saúde", short: "Prato Real", metricText: "48g P · 590 kcal", alt: "Robalo grelhado com purê de abóbora e abacate em cerâmica artesanal" },
        { imgDark: "assets/spec-nutri-hero-3.jpg", imgLight: "assets/spec-nutri-hero-3.jpg", label: "Foto do Prato IA", short: "Scan IA", metricText: "Scan em 2 segundos", alt: "Mulher fotografando bowl colorido saudável em cozinha clara" }
      ],
      marqueeItems: [
        '<strong>Foto do Prato com IA</strong> · Café, Almoço, Lanche e Jantar',
        '<strong>Gráfico 7 dias de calorias</strong> · Meta tracejada ao vivo',
        '<strong>Editor de macros ao vivo</strong> · Atualiza no app na hora',
        '<strong>Hidratação inteligente</strong> · Calibrada ao peso corporal',
        '<strong>100% no celular</strong> · Zero fricção, sem pulseira',
        '<strong>White-Label da Nutri</strong> · Seu nome e logo no topo'
      ],
      mosaicTitle: "Comida de verdade que o paciente realmente registra.",
      mosaicSub: "Substitua cadernos e PDFs esquecidos por um diário visual elegante com leitura automática de macros.",
      mosaicTiles: [
        { img: "assets/spec-nutri-m1.jpg", title: "Ingredientes reais.", sub: "Foco em densidade nutricional e prazer ao comer." },
        { img: "assets/spec-nutri-m2.jpg", title: "Rotina possível em casa.", sub: "Sugestões práticas para o dia a dia da família." },
        { img: "assets/spec-nutri-m3.jpg", title: "Retorno muito mais rico.", sub: "Chegue à consulta sabendo a semana real do paciente." },
        { img: "assets/spec-nutri-m4.jpg", title: "Hidratação & micronutrientes.", sub: "Água calibrada ao peso, fibras e rotina sem culpa." }
      ],
      dishes: [
        { img: "assets/spec-nutri-d1.jpg", title: "Café da manhã", macros: "28g P · 410 kcal" },
        { img: "assets/spec-nutri-d2.jpg", title: "Almoço proteico", macros: "46g P · 560 kcal" },
        { img: "assets/spec-nutri-d3.jpg", title: "Lanche pós-treino", macros: "25g P · 320 kcal" },
        { img: "assets/spec-nutri-d4.jpg", title: "Jantar leve", macros: "40g P · 430 kcal" }
      ],
      doctorImgDark: "assets/spec-nutri-doc.jpg",
      doctorImgLight: "assets/spec-nutri-doc.jpg",
      phoneTitleHtml: 'O app do seu paciente.<br/><span class="saude-grad">Visual e simples.</span>',
      phoneLead: 'Sem pulseira, sem complicação. As 5 telas exatas para aumentar a adesão ao seu plano alimentar.',
      phoneScreens: [
        { id: "hoje", short: "Início", icon: "home", title: "Início Nutrição", desc: "Calorias, proteína, água e botão Foto do Prato IA." },
        { id: "nutricao", short: "Pratos", icon: "meal", title: "Pratos IA & Gráfico 7d", desc: "4 refeições fotográficas + consistência da semana." },
        { id: "corpo", short: "Corpo", icon: "body", title: "Peso & Medidas", desc: "Gordura %, massa magra e evolução até a meta." },
        { id: "exames", short: "Exames", icon: "lab", title: "Exames Nutricionais", desc: "Leitura IA de vitaminas, lipídeos e glicemia." },
        { id: "bemestar", short: "Nutri", icon: "heart", title: "Falar com a Nutri", desc: "Ajustes, observações e privacidade LGPD." }
      ],
      doctorTitle: "Ajuste macros ao vivo direto no celular do paciente.",
      doctorSub: "Edite calorias, proteína, carbo, gordura, fibras e água em segundos — tudo com a marca do seu consultório.",
      doctorStats: ["Foto do Prato IA", "Gráfico 7 dias", "100% no celular"]
    },
    fisioterapeuta: {
      heroHeadlineHtml: 'Reabilitação clínica com vídeos guiados e <span class="spec-accent-word">presença.</span>',
      heroPathLead: 'Escolha como você quer começar na Fisioterapia:',
      slides: [
        { imgDark: "assets/app-physio-dark.jpg", imgLight: "assets/app-physio-light.jpg", label: "Clínica + Casa", short: "Tratamento", metricText: "6 / 12 sessões · Fase 2", alt: "Estúdio moderno de fisioterapia e mobilidade" },
        { imgDark: "assets/spec-fisio-hero-2.jpg", imgLight: "assets/spec-fisio-hero-2.jpg", label: "Mobilidade guiada", short: "Ombro", metricText: "ADM 168° / 180°", alt: "Fisioterapeuta orientando exercício de mobilidade com elástico" },
        { imgDark: "assets/spec-fisio-hero-3.jpg", imgLight: "assets/spec-fisio-hero-3.jpg", label: "Coluna & Controle", short: "Reformer", metricText: "Dor EVA 2 / 10", alt: "Mulher ativa praticando controle motor em Pilates Reformer" }
      ],
      marqueeItems: [
        '<strong>Plano de tratamento completo</strong> · Diagnóstico, fase e sessões',
        '<strong>Vídeos demonstrativos</strong> · YouTube/MP4 + animação guiada',
        '<strong>Cadência respiratória</strong> · Inspira 2s · Segura 2s · Retorna 3s',
        '<strong>Escala de dor EVA</strong> · Alerta imediato se houver desconforto',
        '<strong>Amplitude articular (ADM)</strong> · Ombro, quadril, joelho e tornozelo',
        '<strong>App ultra limpo (4 abas)</strong> · 100% celular, sem pulseira'
      ],
      mosaicTitle: "O paciente continua o tratamento em casa — do jeito certo.",
      mosaicSub: "Chega de exercícios passados no papel ou no WhatsApp. Entregue um portal clínico visual com a marca da sua clínica.",
      mosaicTiles: [
        { img: "assets/spec-fisio-m1.jpg", title: "Terapia manual e protocolo.", sub: "Você e o paciente acompanham fase, sessões e técnicas." },
        { img: "assets/spec-fisio-m2.jpg", title: "Vídeos fáceis em casa.", sub: "Apenas 4 abas limpas, letras grandes e execução guiada." },
        { img: "assets/spec-fisio-m3.jpg", title: "Retorno sem dor.", sub: "Acompanhe a evolução da reabilitação até voltar à rua." },
        { img: "assets/spec-fisio-m4.jpg", title: "Amplitude comprovada.", sub: "Mostre o ganho de ADM e queda da dor EVA sessão a sessão." }
      ],
      doctorImgDark: "assets/spec-fisio-doc.jpg",
      doctorImgLight: "assets/spec-fisio-doc.jpg",
      phoneTitleHtml: 'O app do seu paciente.<br/><span class="spec-accent-word">4 abas, zero ruído.</span>',
      phoneLead: 'Sem dieta, sem jejum, sem pulseira. Apenas tratamento, vídeos guiados, evolução de dor e contato com você.',
      phoneScreens: [
        { id: "hoje", short: "Início", icon: "home", title: "Início Reabilitação", desc: "Sessões 6/12, exercícios feitos hoje e dor EVA." },
        { id: "fisioterapia", short: "Tratam.", icon: "physio", title: "Tratamento & Vídeos", desc: "Plano clínico, player guiado e barras ADM." },
        { id: "corpo", short: "Dor/Corpo", icon: "body", title: "Dor & Mapa Muscular", desc: "Evolução física, simetria e metas funcionais." },
        { id: "bemestar", short: "Fisio", icon: "heart", title: "Meu Fisioterapeuta", desc: "Próxima sessão, notas e privacidade LGPD." }
      ],
      doctorTitle: "Prescreva exercícios com vídeo e acompanhe à distância.",
      doctorSub: "Receba confirmação de execução diária, acompanhe alertas de dor e libere restrições com a marca da sua clínica.",
      doctorStats: ["6/12 sessões", "Vídeos guiados", "100% no celular"]
    },
    personal: {
      heroHeadlineHtml: 'Treinos de alto nível, cargas reais e <span class="spec-accent-word">resultado.</span>',
      heroPathLead: 'Escolha como você quer começar no Personal Trainer:',
      slides: [
        { imgDark: "assets/spec-pers-hero-1.jpg", imgLight: "assets/spec-pers-hero-1.jpg", label: "Força & Orientação", short: "Estúdio", metricText: "70 aparelhos reais", alt: "Personal trainer orientando aluno em academia boutique escura" },
        { imgDark: "assets/spec-pers-hero-2.jpg", imgLight: "assets/spec-pers-hero-2.jpg", label: "Potência & Técnica", short: "Agachamento", metricText: "ACWR 1,08 · Ótimo", alt: "Atleta realizando agachamento livre controlado em estúdio de força" },
        { imgDark: "assets/spec-pers-hero-3.jpg", imgLight: "assets/spec-pers-hero-3.jpg", label: "Velocidade & Performance", short: "Pista", metricText: "Progressão +14%", alt: "Velocista arrancando em pista arquitetônica ao entardecer" }
      ],
      marqueeItems: [
        '<strong>70 aparelhos de academia</strong> · Ficha semanal em segundos',
        '<strong>Cargas, séries e RPE</strong> · Com cronômetro de descanso',
        '<strong>Volume muscular semanal</strong> · Estímulo por grupo',
        '<strong>Mapa muscular segmentar</strong> · Massa magra e simetria',
        '<strong>100% no celular</strong> · Sem exigir pulseira',
        '<strong>White-Label do Personal</strong> · Sua consultoria mais cara'
      ],
      mosaicTitle: "Sua consultoria com visual de app internacional.",
      mosaicSub: "Entregue fichas, gráficos de progressão e acompanhamento profissional com a sua própria marca.",
      mosaicTiles: [
        { img: "assets/spec-pers-m1.jpg", title: "Feito para a academia.", sub: "Séries, drop-sets, descanso e cargas registrados em 1 toque." },
        { img: "assets/spec-pers-m2.jpg", title: "Alunos mais engajados.", sub: "Comemore recordes pessoais direto no celular do aluno." },
        { img: "assets/spec-pers-m3.jpg", title: "Performance mensurável.", sub: "ACWR e volume semanal para evoluir sem overtraining." },
        { img: "assets/spec-pers-m4.jpg", title: "Do iniciante ao 55+.", sub: "Segurança biomecânica integrada à fisioterapia." }
      ],
      secondaryImgDark: "assets/landing-person-phone.jpg",
      secondaryImgLight: "assets/landing-person-phone-light.jpg",
      doctorImgDark: "assets/spec-pers-doc.jpg",
      doctorImgLight: "assets/spec-pers-doc.jpg",
      phoneTitleHtml: 'O app do seu aluno.<br/><span class="spec-accent-word">Pura performance.</span>',
      phoneLead: 'Sem pulseira obrigatória, sem exames sigilosos. As 5 telas exatas para fidelizar seus alunos todos os meses.',
      phoneScreens: [
        { id: "hoje", short: "Início", icon: "home", title: "Início Treino", desc: "Treino do dia, séries, ACWR e mapa muscular." },
        { id: "treinos", short: "Treino", icon: "dumbbell", title: "Ficha & 70 Aparelhos", desc: "Cargas, reps, RPE, descanso e recordes (PR)." },
        { id: "corpo", short: "Músculos", icon: "body", title: "Mapa Muscular & Peso", desc: "Tronco, pernas, braços e simetria segmentar." },
        { id: "nutricao", short: "Dieta", icon: "meal", title: "Proteína & Calorias", desc: "Meta diária de apoio à hipertrofia." },
        { id: "bemestar", short: "Coach", icon: "heart", title: "Meu Personal", desc: "Alertas de segurança da cardio/fisio e LGPD." }
      ],
      doctorTitle: "Monte fichas em segundos e acompanhe cada evolução.",
      doctorSub: "Biblioteca completa de 70 aparelhos, publicação instantânea no app do aluno e White-Label com a sua marca.",
      doctorStats: ["70 aparelhos", "ACWR 1,08", "100% no celular"]
    },
    nutrologo: {
      heroHeadlineHtml: 'Longevidade preventiva, exames ótimos e DEXA com a <span class="spec-accent-word">sua marca.</span>',
      heroPathLead: 'Escolha como você quer começar na Nutrologia & Longevidade:',
      slides: [
        { imgDark: "assets/spec-long-hero-1.jpg", imgLight: "assets/spec-long-hero-1.jpg", label: "Medicina de Longevidade", short: "Clínica", metricText: "Idade Bio -5 anos", alt: "Médica de longevidade analisando biomarcadores em clínica arquitetônica com paciente" },
        { imgDark: "assets/spec-long-hero-2.jpg", imgLight: "assets/spec-long-hero-2.jpg", label: "HRV, Sono & Energia", short: "Recuperação", metricText: "HRV 71 ms · Ótimo", alt: "Atleta maduro pedalando ao nascer do sol com pulseira biométrica discreta" },
        { imgDark: "assets/spec-long-hero-3.jpg", imgLight: "assets/spec-long-hero-3.jpg", label: "Ativos & Suplementação", short: "Protocolo", metricText: "ApoB 64 · Vit D 58", alt: "Frascos minimalistas de suplementação sobre pedra travertino ao amanhecer" }
      ],
      marqueeItems: [
        '<strong>Alvos Preventivos Ótimos</strong> · ApoB, Vitamina D, Testo e PCR-us',
        '<strong>DEXA & Massa Magra</strong> · Longevidade muscular e visceral',
        '<strong>Suplementação Sob Medida</strong> · Adesão e horários no app',
        '<strong>Pulseira H59 opcional</strong> · HRV, sono profundo e recuperação',
        '<strong>Exames com Leitura IA</strong> · Tendência histórica em segundos',
        '<strong>White-Label Premium</strong> · O nome da sua clínica no topo'
      ],
      mosaicTitle: "Programas trimestrais de alto valor fora do consultório.",
      mosaicSub: "Entregue biomarcadores em faixas ótimas, DEXA, suplementação e recuperação com visual digno da sua clínica.",
      mosaicTiles: [
        { img: "assets/spec-long-m1.jpg", title: "Composição DEXA real.", sub: "Acompanhe massa magra esquelética e gordura visceral." },
        { img: "assets/spec-long-m2.jpg", title: "Sono e recuperação.", sub: "Pulseira H59 opcional conectada ao protocolo diário." },
        { img: "assets/spec-long-m3.jpg", title: "Vitalidade em qualquer idade.", sub: "Energia sustentável para quem exige alta performance." },
        { img: "assets/spec-long-m4.jpg", title: "Exames com alvo ótimo.", sub: "Saia do limite genérico de laboratório com metas médicas." }
      ],
      secondaryImgDark: "assets/spec-long-sig.jpg",
      secondaryImgLight: "assets/spec-long-sig.jpg",
      doctorImgDark: "assets/spec-long-doc.jpg",
      doctorImgLight: "assets/spec-long-doc.jpg",
      phoneTitleHtml: 'O app do seu paciente.<br/><span class="spec-accent-word">Padrão longevidade.</span>',
      phoneLead: 'Um aplicativo sofisticado com a marca da sua clínica para acompanhar exames, DEXA, suplementos e recuperação.',
      phoneScreens: [
        { id: "hoje", short: "Início", icon: "home", title: "Início Longevidade", desc: "Idade biológica, alvos ótimos, HRV, DEXA e protocolo." },
        { id: "exames", short: "Exames IA", icon: "lab", title: "Biomarcadores Ótimos", desc: "ApoB, Vit D, Testo, HOMA-IR e leitura IA." },
        { id: "corpo", short: "DEXA", icon: "body", title: "Corpo & DEXA", desc: "Gordura visceral, ALM/h² e evolução muscular." },
        { id: "remedios", short: "Protocolo", icon: "pill", title: "Suplementos & Ativos", desc: "Horários, estoque e adesão de 30 dias." },
        { id: "pulseira", short: "Recuperação", icon: "watch", title: "Pulseira H59 Opcional", desc: "HRV, sono profundo e prontidão diária." }
      ],
      doctorTitle: "Seus programas de longevidade em um só painel.",
      doctorSub: "Defina metas preventivas ótimas, acompanhe adesão de suplementos e vista o aplicativo com a marca da sua clínica.",
      doctorStats: ["12 biomarcadores", "DEXA + HRV", "White-Label"]
    },
    geriatra: {
      heroHeadlineHtml: 'Cuidado 60+ contínuo e tranquilidade para toda a <span class="spec-accent-word">família.</span>',
      heroPathLead: 'Escolha como você quer começar na Geriatria 60+:',
      slides: [
        { imgDark: "assets/spec-geria-hero-1.jpg", imgLight: "assets/spec-geria-hero-1.jpg", label: "Vitalidade 60+", short: "Vitalidade", metricText: "SpO₂ 98% · FC 64 bpm", alt: "Casal 60+ sorrindo em caminhada leve por jardim ensolarado com pulseira discreta" },
        { imgDark: "assets/spec-geria-hero-2.jpg", imgLight: "assets/spec-geria-hero-2.jpg", label: "Acompanhamento Humano", short: "Consulta", metricText: "Adesão 92% · 30 dias", alt: "Geriatra conversando com paciente idosa ativa em consultório acolhedor" },
        { imgDark: "assets/spec-geria-hero-3.jpg", imgLight: "assets/spec-geria-hero-3.jpg", label: "Modo Cuidador", short: "Família", metricText: "Família conectada", alt: "Idoso sorrindo com a filha em sala iluminada e acolhedora" }
      ],
      marqueeItems: [
        '<strong>Pulseira H59 opcional</strong> · FC, SpO₂, sono e rotina 24h',
        '<strong>Modo Cuidador Familiar</strong> · Acesso somente leitura e revogável',
        '<strong>Lembrete de Remédios</strong> · Horários, estoque e adesão simples',
        '<strong>MRPA Validada</strong> · Pressão com manguito registrada fácil',
        '<strong>Mobilidade & Equilíbrio</strong> · Exercícios leves contra quedas',
        '<strong>Triagem 192 em 1 toque</strong> · Segurança real em sinais de alarme'
      ],
      mosaicTitle: "Autonomia para quem tem 60+. Paz para quem cuida.",
      mosaicSub: "Interface clara, botões grandes e acompanhamento médico contínuo para um envelhecimento ativo e seguro.",
      mosaicTiles: [
        { img: "assets/spec-geria-m1.jpg", title: "Remédios sem esquecer.", sub: "Confirmação simples em 1 toque e alerta de estoque baixo." },
        { img: "assets/spec-geria-m2.jpg", title: "Força contra quedas.", sub: "Exercícios leves guiados para equilíbrio e independência." },
        { img: "assets/spec-geria-m3.jpg", title: "Filhos tranquilos à distância.", sub: "Modo Cuidador mostra sinais essenciais sem invadir a privacidade." },
        { img: "assets/spec-geria-m4.jpg", title: "Mais anos com qualidade.", sub: "Acompanhe sono, caminhadas e bem-estar entre cada consulta." }
      ],
      secondaryImgDark: "assets/spec-geria-sig.jpg",
      secondaryImgLight: "assets/spec-geria-sig.jpg",
      doctorImgDark: "assets/spec-geria-doc.jpg",
      doctorImgLight: "assets/spec-geria-doc.jpg",
      phoneTitleHtml: 'Simples para o paciente.<br/><span class="spec-accent-word">Seguro para a família.</span>',
      phoneLead: 'Letras legíveis e 5 abas diretas: remédios, sinais vitais da Pulseira H59, mobilidade leve e acesso do cuidador.',
      phoneScreens: [
        { id: "hoje", short: "Início", icon: "home", title: "Início Sênior 60+", desc: "Remédios do dia, sinais vitais e contato rápido." },
        { id: "remedios", short: "Remédios", icon: "pill", title: "Remédios & Estoque", desc: "Check-in diário simples e aviso de reposição." },
        { id: "pulseira", short: "Sinais", icon: "watch", title: "Pulseira H59 & MRPA", desc: "FC, SpO₂, sono e pressão arterial validada." },
        { id: "fisioterapia", short: "Mobilidade", icon: "physio", title: "Equilíbrio & Força", desc: "Vídeos leves para prevenir quedas em casa." },
        { id: "bemestar", short: "Cuidador", icon: "heart", title: "Família & 192", desc: "Acesso somente leitura e sinais de alarme." }
      ],
      doctorTitle: "Sua carteira 60+ acompanhada entre consultas.",
      doctorSub: "Priorize quem ficou sem medidas ou teve queda na adesão medicamentosa e ofereça o app com a marca da sua clínica.",
      doctorStats: ["Adesão 92%", "Modo Cuidador", "Pulseira H59"]
    },
    ortopedista: {
      heroHeadlineHtml: 'Pós-operatório, controle de dor e retorno ao <span class="spec-accent-word">movimento.</span>',
      heroPathLead: 'Escolha como você quer começar na Ortopedia:',
      slides: [
        { imgDark: "assets/spec-orto-hero-1.jpg", imgLight: "assets/spec-orto-hero-1.jpg", label: "Avaliação & Imagem", short: "Consultório", metricText: "ADM 168° / 180°", alt: "Ortopedista explicando imagem articular digital para paciente em clínica moderna" },
        { imgDark: "assets/spec-orto-hero-2.jpg", imgLight: "assets/spec-orto-hero-2.jpg", label: "Retorno ao Esporte", short: "Retorno", metricText: "Dor EVA 1 / 10", alt: "Atleta alongando joelho e quadril em terraço ao nascer do sol" },
        { imgDark: "assets/spec-orto-hero-3.jpg", imgLight: "assets/spec-orto-hero-3.jpg", label: "Reabilitação Guiada", short: "Mobilidade", metricText: "Pós-Op Fase 2", alt: "Ortopedista avaliando amplitude de movimento do ombro em consultório iluminado" }
      ],
      marqueeItems: [
        '<strong>Jornada Pós-Operatória</strong> · Pré-Op, Pós-Op e Retorno ao esporte',
        '<strong>Escala de Dor EVA</strong> · Alerta automático se a dor piorar',
        '<strong>Amplitude Articular (ADM)</strong> · Joelho, ombro, quadril e coluna',
        '<strong>Sincronia c/ Fisioterapia</strong> · Exercícios e adesão em casa',
        '<strong>Laudos & Imagens IA</strong> · Organização limpa no celular',
        '<strong>100% no celular</strong> · Sem exigir compra de pulseira'
      ],
      mosaicTitle: "Acompanhe cada articulação até a alta segura.",
      mosaicSub: "Conecte o paciente pós-operatório ao fisioterapeuta parceiro e reduza retornos desnecessários por dúvida de evolução.",
      mosaicTiles: [
        { img: "assets/spec-orto-m1.jpg", title: "Laudos sempre à mão.", sub: "Ressonância, raio-X e evolução clínica organizados." },
        { img: "assets/spec-orto-m2.jpg", title: "Pós-op guiado em casa.", sub: "O paciente confirma os exercícios com segurança no celular." },
        { img: "assets/spec-orto-m3.jpg", title: "Ortopedia + Fisioterapia.", sub: "Dados de dor e amplitude fluem entre os dois profissionais." },
        { img: "assets/spec-orto-m4.jpg", title: "Volta ao esporte sem medo.", sub: "Liberação baseada em ADM real e queda consistente da dor." }
      ],
      secondaryImgDark: "assets/spec-orto-sig.jpg",
      secondaryImgLight: "assets/spec-orto-sig.jpg",
      doctorImgDark: "assets/spec-orto-doc.jpg",
      doctorImgLight: "assets/spec-orto-doc.jpg",
      phoneTitleHtml: 'O app do seu paciente.<br/><span class="spec-accent-word">4 abas, foco articular.</span>',
      phoneLead: '100% no celular, sem pulseira. Pós-operatório, exercícios da fisioterapia, dor EVA, amplitude ADM e laudos.',
      phoneScreens: [
        { id: "hoje", short: "Início", icon: "home", title: "Início Ortopedia", desc: "Fase pós-op, dor EVA, sessões e próximo retorno." },
        { id: "fisioterapia", short: "Pós-Op", icon: "physio", title: "Protocolo & Vídeos", desc: "Exercícios guiados, cadência e alerta de dor." },
        { id: "corpo", short: "Dor/ADM", icon: "body", title: "Dor & Amplitude ADM", desc: "Evolução articular e simetria funcional." },
        { id: "exames", short: "Laudos", icon: "lab", title: "Exames & Laudos", desc: "Upload de PDFs e marcadores de inflamação." }
      ],
      doctorTitle: "Controle pós-op e liberação clínica com dados reais.",
      doctorSub: "Acompanhe dor EVA, ganho de ADM e adesão à fisioterapia fora da clínica, com a marca do seu instituto.",
      doctorStats: ["ADM 89%", "Dor EVA 0-10", "100% no celular"]
    },
    performance: {
      heroHeadlineHtml: 'Vá além do seu limite. Busque a melhor <span class="spec-accent-word">performance</span> da sua vida.',
      heroPathLead: 'Desafie onde você acha que termina o seu potencial. Conecte corpo, mente e especialistas em um só ecossistema:',
      slides: [
        { imgDark: "assets/spec-perf-vo2-hero.jpg", imgLight: "assets/spec-perf-vo2-hero.jpg", label: "Ergoespirometria · VO₂ & CO₂", short: "VO₂ Max", metricText: "VO₂ 62 · Limiar CO₂", alt: "Atleta correndo em esteira de laboratório com máscara de ergoespirometria acompanhado de perto por médico do esporte" },
        { imgDark: "assets/spec-perf-hero-2.jpg", imgLight: "assets/spec-perf-hero-2.jpg", label: "Mente & Foco", short: "Mente", metricText: "Estresse Baixo · Foco Alto", alt: "Nadadora em respiração e foco mental na borda de piscina ao entardecer" },
        { imgDark: "assets/spec-perf-hero-3.jpg", imgLight: "assets/spec-perf-hero-3.jpg", label: "Ciência & Dados", short: "Ciência", metricText: "ACWR 1,08 · HRV 68 ms", alt: "Atleta e treinador analisando curvas de prontidão em laboratório de performance" },
        { imgDark: "assets/spec-perf-m3.jpg", imgLight: "assets/spec-perf-m3.jpg", label: "Superação & Limite", short: "Superação", metricText: "Prontidão 88/100", alt: "Ciclista escalando estrada de montanha ao amanhecer superando limites" }
      ],
      marqueeItems: [
        '<strong>Ergoespirometria VO₂ &amp; CO₂</strong> · Limiares ventilatórios na esteira',
        '<strong>Densitometria Óssea DEXA</strong> · Massa magra, ossos e gordura visceral',
        '<strong>Corpo + Mente Integrados</strong> · Psicólogo &amp; Psiquiatra da performance',
        '<strong>Pulseira H59 ativa</strong> · HRV, sono profundo e prontidão diária',
        '<strong>Treino &amp; ACWR</strong> · Carga aguda/crônica para crescer sem lesão',
        '<strong>Nutrição de Combustível</strong> · Foto do prato IA ajustada ao ciclo'
      ],
      mosaicTitle: "Vá além de onde você acha que é o seu limite.",
      mosaicSub: "Alta performance de verdade une força física, recuperação biológica e equilíbrio mental sob orientação multidisciplinar.",
      mosaicTiles: [
        { img: "assets/spec-perf-m1.jpg", title: "Força e potência real.", sub: "Periodização precisa, cargas e recordes (PRs) semana a semana." },
        { img: "assets/spec-perf-m2.jpg", title: "Mente blindada sob pressão.", sub: "Psicólogo e psiquiatra integrados para foco, confiança e equilíbrio." },
        { img: "assets/spec-perf-dexa.jpg", title: "Densitometria óssea DEXA.", sub: "Massa muscular segmentar, gordura visceral e saúde óssea com precisão clínica." },
        { img: "assets/spec-perf-m4.jpg", title: "Recuperação de elite 24h.", sub: "HRV, sono profundo e descanso certo para voltar mais forte amanhã." }
      ],
      secondaryImgDark: "assets/spec-perf-sig.jpg",
      secondaryImgLight: "assets/spec-perf-sig.jpg",
      doctorImgDark: "assets/spec-perf-doc.jpg",
      doctorImgLight: "assets/spec-perf-doc.jpg",
      phoneTitleHtml: 'Seu centro de comando.<br/><span class="spec-accent-word">Corpo e mente.</span>',
      phoneLead: 'Prontidão da Pulseira H59, ficha de treino, combustível IA, dor/ADM e canal direto com a sua equipe esportiva e mental.',
      phoneScreens: [
        { id: "hoje", short: "Início", icon: "home", title: "Início Performance", desc: "Prontidão, HRV, ACWR, foco mental e equipe conectada." },
        { id: "pulseira", short: "Prontidão", icon: "watch", title: "Pulseira H59 & HRV", desc: "Decida se hoje é dia de forçar ou regenerar." },
        { id: "treinos", short: "Treino", icon: "dumbbell", title: "Cargas & Recordes (PR)", desc: "Periodização, séries, descanso e volume semanal." },
        { id: "nutricao", short: "Combustível", icon: "meal", title: "Nutrição & Macros IA", desc: "Energia e proteína calibradas à intensidade do dia." },
        { id: "bemestar", short: "Mente/Equipe", icon: "heart", title: "Mente & Staff", desc: "Psico/Psiq, equipe conectada e privacidade LGPD." }
      ],
      doctorTitle: "Uma sala de guerra para cada atleta ou executivo.",
      doctorSub: "Conecte Médico do Esporte, Cardio, Nutrição, Fisioterapia, Personal, Psicólogo e Psiquiatra com White-Label para o seu centro.",
      doctorStats: ["6 especialidades", "HRV + ACWR", "Pulseira H59"]
    }
  };

  var HERO_SLIDES = [
    {
      id: "corrida",
      base: "assets/hero-runner-diagonal.jpg",
      label: "Corrida na orla",
      short: "Corrida",
      bpm: 146,
      alt: "Corredor em movimento diagonal na orla representando saúde ativa e performance"
    },
    {
      id: "tenis",
      base: "assets/hero-tennis.jpg",
      label: "Tênis em quadra",
      short: "Tênis",
      bpm: 138,
      alt: "Atleta jogando tênis em quadra ensolarada com pulseira biométrica no pulso"
    },
    {
      id: "praia",
      base: "assets/hero-beach.jpg",
      label: "Caminhada na praia",
      short: "Praia",
      bpm: 108,
      alt: "Casal saudável fazendo caminhada ativa na beira da praia"
    },
    {
      id: "basquete",
      base: "assets/hero-basketball.jpg",
      label: "Basquete",
      short: "Basquete",
      bpm: 154,
      alt: "Jovem jogando basquete em quadra aberta acompanhando sua performance"
    },
    {
      id: "academia",
      base: "assets/hero-gym.jpg",
      label: "Treino na academia",
      short: "Academia",
      bpm: 132,
      alt: "Atleta realizando treino de força em academia moderna e iluminada"
    }
  ];
  var HERO_SLIDE_INTERVAL_MS = 5200;

  var REAL_APP_SCREENS = [
    { id: "hoje", short: "Hoje", icon: "home", title: "Hoje · Visão CEO 360°", desc: "Prontidão, ECG ao vivo, suporte médico em 1 toque e ações do dia." },
    { id: "treinos", short: "Treinar", icon: "dumbbell", title: "Treinos na academia", desc: "Semana completa, aparelhos, séries, cargas e PRs." },
    { id: "nutricao", short: "Comer", icon: "meal", title: "Nutrição e Prato IA", desc: "Foto do prato, base TACO/TBCA e somatória do dia." },
    { id: "exames", short: "Exames", icon: "lab", title: "Exames no alvo médico", desc: "Biomarcadores, HOMA-IR e metas do especialista." },
    { id: "bemestar", short: "Médico", icon: "heart", title: "Suporte Médico e LGPD", desc: "Equipe conectada, triagem 192, cuidador e privacidade." }
  ];

  var REAL_APP_EXTRA_LABELS = {
    corpo: "Corpo e DEXA",
    remedios: "Rotina e Remédios",
    pulseira: "Pulseira e ECG"
  };

  function esc(str) {
    return String(str == null ? "" : str).replace(/[&<>"']/g, function (m) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m];
    });
  }

  function themedAsset(path, theme) {
    return theme === "light" ? path.replace(/\.jpg$/, "-light.jpg") : path;
  }

  function brandWordmarkHtml(name) {
    if (!name || name === "Encorpei Saúde") {
      return 'Encorpei <span class="saude-grad">Saúde</span>';
    }
    return esc(name);
  }

  function brandMarkSvg(size) {
    var s = size || 34;
    return (
      '<span class="cv-medallion" style="width:' + s + 'px;height:' + s + 'px;" aria-hidden="true">' +
        '<img src="assets/logos/logo-09.jpg" alt="" />' +
      '</span>'
    );
  }

  function brandMarkForBrand(brand, size) {
    var s = size || 34;
    if (!brand || !brand.isWhiteLabel) {
      return brandMarkSvg(s);
    }
    if (brand.logoDataUrl) {
      return (
        '<span class="wl-logo-medallion" style="width:' + s + 'px;height:' + s + 'px;border-color:' + esc(brand.accent) + ';" aria-hidden="true">' +
          '<img src="' + esc(brand.logoDataUrl) + '" alt="' + esc(brand.name) + '" />' +
        '</span>'
      );
    }
    var fontSize = Math.max(10, Math.round(s * 0.36));
    return (
      '<span class="wl-mono-medallion" style="width:' + s + 'px;height:' + s + 'px;background:' + esc(brand.accent) + ';font-size:' + fontSize + 'px;" aria-hidden="true">' +
        esc(brand.initials || "MC") +
      '</span>'
    );
  }

  function heartIconSvg() {
    return '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>';
  }

  function themeSwitchHtml(theme) {
    var isLight = theme === "light";
    var nextTheme = isLight ? "dark" : "light";
    var label = isLight ? "Ativar modo escuro" : "Ativar modo claro";
    var iconSvg = isLight
      ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79Z"/></svg>'
      : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2.2M12 19.8V22M4.93 4.93l1.56 1.56M17.51 17.51l1.56 1.56M2 12h2.2M19.8 12H22M4.93 19.07l1.56-1.56M17.51 6.49l1.56-1.56"/></svg>';
    return '<button type="button" class="theme-icon-btn" data-action="set-theme" data-value="' + nextTheme + '" title="' + label + '" aria-label="' + label + '">' + iconSvg + '</button>';
  }

  /* ==================== LIVE ECG & PARTICLE CANVAS ENGINE ==================== */
  function sampleHeroEcg(sec) {
    if (window.EncorpeiCharts && window.EncorpeiCharts.samplePhysioEcg) {
      return window.EncorpeiCharts.samplePhysioEcg(sec, 62, 64).val;
    }
    return 0;
  }

  function initParticles() {
    engine.particles = [];
    for (var i = 0; i < 20; i++) {
      engine.particles.push({
        x: Math.random(),
        y: Math.random(),
        r: 1.1 + Math.random() * 1.5,
        vx: (Math.random() - 0.5) * 0.00014,
        vy: -0.00010 - Math.random() * 0.00018,
        gold: i % 2 === 0
      });
    }
  }

  function resizeCanvasToDisplay(canvas) {
    if (!canvas) return null;
    var rect = canvas.getBoundingClientRect();
    if (rect.width < 10 || rect.height < 10) return null;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = Math.round(rect.width * dpr);
    var h = Math.round(rect.height * dpr);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    return { ctx: canvas.getContext("2d"), w: rect.width, h: rect.height, dpr: dpr };
  }

  function drawHeroCanvas(nowMs, reduced) {
    var canvas = document.getElementById("hero-bio-canvas");
    var info = resizeCanvasToDisplay(canvas);
    if (!info) return;
    var ctx = info.ctx, w = info.w, h = info.h;
    ctx.save();
    ctx.scale(info.dpr, info.dpr);
    ctx.clearRect(0, 0, w, h);

    var isLight = document.documentElement.getAttribute("data-theme") === "light";
    var goldCol = isLight ? "rgba(173, 130, 45, 0.20)" : "rgba(230, 196, 120, 0.24)";
    var iceCol = isLight ? "rgba(47, 100, 137, 0.20)" : "rgba(167, 199, 220, 0.26)";
    var headCol = isLight ? "rgba(47, 100, 137, 0.45)" : "rgba(167, 199, 220, 0.78)";

    for (var i = 0; i < engine.particles.length; i++) {
      var pt = engine.particles[i];
      if (!reduced) {
        pt.x += pt.vx;
        pt.y += pt.vy;
        if (pt.y < -0.02) { pt.y = 1.02; pt.x = Math.random(); }
        if (pt.x < -0.02) pt.x = 1.02;
        if (pt.x > 1.02) pt.x = -0.02;
      }
      var px = pt.x * w + (engine.mouseX - 0.5) * 14;
      var py = pt.y * h + (engine.mouseY - 0.5) * 10;
      ctx.beginPath();
      ctx.arc(px, py, pt.r, 0, Math.PI * 2);
      ctx.fillStyle = pt.gold ? goldCol : iceCol;
      ctx.fill();
    }

    var elapsedSec = (nowMs - engine.startTime) / 1000;
    var sweepPeriod = 7.2;
    var sweepFrac = reduced ? 0.72 : (elapsedSec % sweepPeriod) / sweepPeriod;
    var headX = sweepFrac * w;
    var baseY = Math.round(h * 0.865);
    var amp = 20;
    var totalSecAcross = Math.max(4.8, w / 210);

    var grad = ctx.createLinearGradient(0, 0, w, 0);
    grad.addColorStop(0, "rgba(230, 196, 120, 0.02)");
    grad.addColorStop(Math.max(0.01, Math.min(0.98, sweepFrac - 0.24)), isLight ? "rgba(173, 130, 45, 0.16)" : "rgba(230, 196, 120, 0.20)");
    grad.addColorStop(Math.max(0.02, Math.min(0.99, sweepFrac)), headCol);
    grad.addColorStop(Math.min(1, sweepFrac + 0.015), "rgba(167, 199, 220, 0)");

    ctx.beginPath();
    for (var x = 0; x <= headX; x += 2) {
      var y = baseY - sampleHeroEcg((x / w) * totalSecAcross) * amp;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = grad;
    ctx.lineWidth = 1.8;
    ctx.lineJoin = "round";
    ctx.stroke();

    var headY = baseY - sampleHeroEcg((headX / w) * totalSecAcross) * amp;
    ctx.beginPath();
    ctx.arc(headX, headY, 3.2, 0, Math.PI * 2);
    ctx.fillStyle = isLight ? "#2F6489" : "#F5DF9E";
    ctx.fill();
    ctx.restore();
  }

  function drawSimEcgCanvas(nowMs, reduced) {
    var canvas = document.getElementById("sim-ecg-canvas");
    if (!canvas || !window.EncorpeiCharts || !window.EncorpeiCharts.drawMonitorEcg) return;
    var isLight = document.documentElement.getAttribute("data-theme") === "light";
    var strokeColor = engine.simColor || (isLight ? "#AD822D" : "#E6C478");
    if (isLight && (strokeColor === "#E8CF96" || strokeColor === "#D9B46B" || strokeColor === "#E6C478")) strokeColor = "#AD822D";
    if (isLight && strokeColor === "#3AD195") strokeColor = "#0D7E5F";

    window.EncorpeiCharts.drawMonitorEcg(canvas, nowMs, {
      bpm: engine.simBpm,
      hrvMs: engine.simHrv || 58,
      strokeColor: strokeColor,
      sweepSec: 4.6,
      showHud: true,
      startTimeMs: engine.startTime,
      reduced: reduced
    });
  }

  function tickEngine(nowMs) {
    if (!engine.running) return;
    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    drawHeroCanvas(nowMs, reduced);
    drawSimEcgCanvas(nowMs, reduced);
    if (!reduced) {
      engine.rafId = window.requestAnimationFrame(tickEngine);
    }
  }

  function activateHeroSlide(nextIdx, animateTransition, reduced) {
    var container = document.getElementById("hero-cinema-slides");
    if (!container) return;
    var slides = container.querySelectorAll(".hero-cinema-slide");
    var dots = document.querySelectorAll(".hero-slide-bar");
    var stateEl = document.getElementById("hero-live-status");
    var bpmEl = document.getElementById("hero-live-bpm");
    var sheen = document.getElementById("hero-motion-sheen");
    if (!slides.length) return;

    var prevIdx = engine.heroSlideIdx;
    var targetIdx = ((nextIdx % slides.length) + slides.length) % slides.length;
    engine.heroSlideIdx = targetIdx;

    if (engine.heroLeaveTimer) {
      window.clearTimeout(engine.heroLeaveTimer);
      engine.heroLeaveTimer = null;
    }

    for (var i = 0; i < slides.length; i++) {
      slides[i].classList.remove("is-leaving");
      if (i !== targetIdx && !(animateTransition && i === prevIdx && prevIdx !== targetIdx)) {
        slides[i].classList.remove("is-active");
      }
    }

    if (animateTransition && prevIdx !== targetIdx && slides[prevIdx]) {
      slides[prevIdx].classList.remove("is-active");
      slides[prevIdx].classList.add("is-leaving");
      var leavingEl = slides[prevIdx];
      engine.heroLeaveTimer = window.setTimeout(function () {
        leavingEl.classList.remove("is-leaving");
      }, 1500);
    }

    var incoming = slides[targetIdx];
    if (animateTransition && !reduced) {
      incoming.classList.remove("is-active");
      void incoming.offsetWidth;
    }
    incoming.classList.add("is-active");

    if (sheen && !reduced && animateTransition) {
      sheen.classList.remove("is-sweeping");
      void sheen.offsetWidth;
      sheen.classList.add("is-sweeping");
    }

    var slideList = engine.activeSlides || HERO_SLIDES;
    var meta = slideList[targetIdx] || slideList[0];
    if (stateEl) stateEl.textContent = meta.label;
    if (bpmEl) bpmEl.textContent = meta.metricText || (meta.bpm + " bpm");

    for (var d = 0; d < dots.length; d++) {
      var fill = dots[d].querySelector(".hero-slide-bar-fill");
      dots[d].classList.remove("is-active", "is-done");
      dots[d].setAttribute("aria-selected", d === targetIdx ? "true" : "false");
      if (d < targetIdx) dots[d].classList.add("is-done");
      if (fill) {
        fill.style.animation = "none";
        void fill.offsetWidth;
        fill.style.animation = "";
      }
      if (d === targetIdx) dots[d].classList.add("is-active");
    }
  }

  function startHeroSlideshow(reduced) {
    if (engine.heroSlideTimer) {
      window.clearInterval(engine.heroSlideTimer);
      engine.heroSlideTimer = null;
    }
    activateHeroSlide(engine.heroSlideIdx || 0, false, reduced);
    if (!reduced) {
      engine.heroSlideTimer = window.setInterval(function () {
        if (!engine.running || document.hidden) return;
        activateHeroSlide(engine.heroSlideIdx + 1, true, false);
      }, HERO_SLIDE_INTERVAL_MS);
    }
  }

  function setupScrollReveals(reduced) {
    var nodes = document.querySelectorAll(".reveal-on-scroll");
    if (!nodes.length) return;
    if (reduced || typeof window.IntersectionObserver !== "function") {
      for (var i = 0; i < nodes.length; i++) nodes[i].classList.add("is-visible");
      return;
    }
    engine.revealObserver = new window.IntersectionObserver(function (entries) {
      for (var j = 0; j < entries.length; j++) {
        if (entries[j].isIntersecting) {
          entries[j].target.classList.add("is-visible");
          engine.revealObserver.unobserve(entries[j].target);
        }
      }
    }, { threshold: 0.12, rootMargin: "0px 0px -36px 0px" });
    for (var k = 0; k < nodes.length; k++) {
      var rect = nodes[k].getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.94) {
        nodes[k].classList.add("is-visible");
      } else {
        engine.revealObserver.observe(nodes[k]);
      }
    }
  }

  function startLandingEngine(state) {
    stopLandingEngine();
    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var modeKey = (state && state.ui && state.ui.landingPhysioMode) || "treino";
    var mode = window.EncorpeiData && window.EncorpeiData.PHYSIO_SIM_MODES[modeKey];
    var vKey = (state && state.ui && state.ui.landingVertical) || "b2c";
    var specCfg = SPECIALTY_LANDING_CONTENT[vKey];
    engine.activeSlides = (specCfg && specCfg.slides) ? specCfg.slides : HERO_SLIDES;
    if (engine.heroSlideIdx >= engine.activeSlides.length) engine.heroSlideIdx = 0;
    engine.simBpm = mode ? mode.bpm : 152;
    engine.simHrv = mode ? mode.hrv : 48;
    engine.simColor = mode ? mode.sensorColor : "#E6C478";
    engine.running = true;
    if (!engine.startTime) engine.startTime = performance.now();
    if (!engine.particles.length) initParticles();

    startHeroSlideshow(reduced);
    setupScrollReveals(reduced);

    engine.onMove = function (ev) {
      engine.mouseX = ev.clientX / Math.max(1, window.innerWidth);
      engine.mouseY = ev.clientY / Math.max(1, window.innerHeight);
    };
    window.addEventListener("pointermove", engine.onMove, { passive: true });

    var dotsWrap = document.getElementById("hero-slide-dots");
    if (dotsWrap) {
      engine.heroDotsHandler = function (ev) {
        var btn = ev.target && ev.target.closest ? ev.target.closest("[data-hero-slide]") : null;
        if (!btn) return;
        var idx = parseInt(btn.getAttribute("data-hero-slide"), 10);
        if (isNaN(idx)) return;
        activateHeroSlide(idx, true, reduced);
        if (!reduced) {
          if (engine.heroSlideTimer) window.clearInterval(engine.heroSlideTimer);
          engine.heroSlideTimer = window.setInterval(function () {
            if (!engine.running || document.hidden) return;
            activateHeroSlide(engine.heroSlideIdx + 1, true, false);
          }, HERO_SLIDE_INTERVAL_MS);
        }
      };
      dotsWrap.addEventListener("click", engine.heroDotsHandler);
    }

    if (!reduced) {
      var bpmSamples = [62, 63, 61, 62, 64, 62];
      var syncLabels = ["Sincronizado agora", "Atualizado há 2s", "Stream ativo · 24h", "Sincronizado agora"];
      var tickIdx = 0;
      engine.liveTimer = window.setInterval(function () {
        tickIdx++;
        var docBpm = document.getElementById("doc-live-bpm");
        var docSync = document.getElementById("doc-live-sync");
        var val = bpmSamples[tickIdx % bpmSamples.length];
        if (docBpm) docBpm.textContent = val + " bpm";
        if (docSync) docSync.textContent = syncLabels[tickIdx % syncLabels.length];
      }, 2600);
    }

    engine.rafId = window.requestAnimationFrame(tickEngine);
  }

  function stopLandingEngine() {
    engine.running = false;
    if (engine.rafId) {
      window.cancelAnimationFrame(engine.rafId);
      engine.rafId = null;
    }
    if (engine.onMove) {
      window.removeEventListener("pointermove", engine.onMove);
      engine.onMove = null;
    }
    if (engine.revealObserver) {
      engine.revealObserver.disconnect();
      engine.revealObserver = null;
    }
    if (engine.liveTimer) {
      window.clearInterval(engine.liveTimer);
      engine.liveTimer = null;
    }
    if (engine.heroSlideTimer) {
      window.clearInterval(engine.heroSlideTimer);
      engine.heroSlideTimer = null;
    }
    if (engine.heroLeaveTimer) {
      window.clearTimeout(engine.heroLeaveTimer);
      engine.heroLeaveTimer = null;
    }
    var dotsWrap = document.getElementById("hero-slide-dots");
    if (dotsWrap && engine.heroDotsHandler) {
      dotsWrap.removeEventListener("click", engine.heroDotsHandler);
      engine.heroDotsHandler = null;
    }
  }

  /* ==================== REAL IPHONE 16 PRO LIVE APP SHOWCASE ==================== */
  function iosStatusIconsHtml() {
    return (
      '<span class="ios-status-icons" aria-hidden="true">' +
        '<svg width="15" height="10" viewBox="0 0 15 10" fill="currentColor"><rect x="0" y="6" width="2.5" height="4" rx="0.8"/><rect x="4" y="4.2" width="2.5" height="5.8" rx="0.8"/><rect x="8" y="2.2" width="2.5" height="7.8" rx="0.8"/><rect x="12" y="0" width="2.5" height="10" rx="0.8"/></svg>' +
        '<svg width="13" height="10" viewBox="0 0 16 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M1.5 4.2a9.2 9.2 0 0 1 13 0"/><path d="M4.2 7a5.4 5.4 0 0 1 7.6 0"/><circle cx="8" cy="10.2" r="1.2" fill="currentColor" stroke="none"/></svg>' +
        '<svg width="23" height="11" viewBox="0 0 25 12" fill="none"><rect x="0.8" y="1" width="20.4" height="10" rx="2.8" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.2"/><rect x="2.6" y="2.8" width="15.2" height="6.4" rx="1.5" fill="currentColor"/><path d="M22.8 4.2v3.6a1.4 1.4 0 0 0 0-3.6Z" fill="currentColor" fill-opacity="0.5"/></svg>' +
      '</span>'
    );
  }

  function renderRealPhoneShowcase(state, Data, ICONS, renderRealPatientScreen, opts) {
    opts = opts || {};
    var s = state;
    var p = s.patient;
    var icons = ICONS || {};
    var screenList = opts.screens || REAL_APP_SCREENS;
    var validMainIds = screenList.map(function (it) { return it.id; });
    var rawTab = s.ui.landingPhoneTab || "hoje";
    var isExtra = !opts.screens && !!REAL_APP_EXTRA_LABELS[rawTab];
    var activeTab = (validMainIds.indexOf(rawTab) !== -1 || isExtra) ? rawTab : validMainIds[0];
    var curScreen = screenList.find(function (it) { return it.id === activeTab; }) || screenList[0];
    var headerLabel = curScreen ? curScreen.short : (REAL_APP_EXTRA_LABELS[activeTab] || "Hoje");

    var rawSkin = s.ui.landingPhoneSkin || "auto";
    var skinPref = (rawSkin === "dark" || rawSkin === "light") ? rawSkin : "auto";
    var resolvedPhoneTheme = skinPref === "auto" ? (s.ui.theme === "light" ? "light" : "dark") : skinPref;
    var isLightStage = s.ui.theme === "light";
    var handImgSrc = isLightStage ? "assets/hand-phone-light.jpg" : "assets/hand-phone-dark.jpg";
    var handStageCls = isLightStage ? "is-hand-light" : "is-hand-dark";

    var liveAppHtml = renderRealPatientScreen ? renderRealPatientScreen(activeTab, opts.specialtyKey || null) : "";

    var navListHtml = screenList.map(function (scr, idx) {
      var isAct = activeTab === scr.id;
      return (
        '<button type="button" class="app-screen-btn ' + (isAct ? "is-active" : "") + '" data-action="set-landing-phone-tab" data-value="' + scr.id + '" aria-pressed="' + (isAct ? "true" : "false") + '">' +
          '<span class="app-screen-icon" aria-hidden="true">' + (icons[scr.icon] || "") + '</span>' +
          '<span class="app-screen-text">' +
            '<span class="app-screen-title">' + esc(scr.title) + '</span>' +
            '<span class="app-screen-desc">' + esc(scr.desc) + '</span>' +
          '</span>' +
          '<span class="app-screen-idx tabular">0' + (idx + 1) + '</span>' +
        '</button>'
      );
    }).join("");

    var phoneTabsHtml = screenList.map(function (scr) {
      var isAct = activeTab === scr.id;
      return (
        '<button type="button" class="real-tab-btn ' + (isAct ? "is-active" : "") + '" data-action="set-landing-phone-tab" data-value="' + scr.id + '">' +
          (icons[scr.icon] || "") +
          '<span>' + esc(scr.short) + '</span>' +
        '</button>'
      );
    }).join("");

    var sectionTitleHtml = opts.titleHtml || 'Explore o aplicativo.<br/><span class="saude-grad">De verdade.</span>';
    var sectionLead = opts.leadText || 'Navegue pelas telas reais do Encorpei Saúde direto neste celular interativo.';
    var ctaHtml = opts.ctaLabel
      ? '<button type="button" class="showcase-demo-link" ' + opts.ctaActionAttr + '>' + esc(opts.ctaLabel) + ' &#8599;</button>'
      : '<button type="button" class="showcase-demo-link" data-action="go-login" data-role="patient">Abrir plataforma completa &#8599;</button>';
    var topBrandHtml = opts.brandHtml || brandWordmarkHtml(s.clinic.name);

    return (
      '<section class="full-band-surface" id="telas">' +
        '<div class="real-app-inner">' +
          '<div class="real-app-stage">' +
            '<div class="real-app-controls">' +
              '<h2 class="landing-h2">' + sectionTitleHtml + '</h2>' +
              '<p class="real-app-lead">' + esc(sectionLead) + '</p>' +
              '<div class="app-screen-nav" role="tablist" aria-label="Escolher tela real do aplicativo">' + navListHtml + '</div>' +
              '<div class="real-app-foot-bar">' +
                '<div class="segmented" style="flex-wrap:nowrap;" role="group" aria-label="Tema do celular">' +
                  '<button type="button" class="segmented-btn ' + (skinPref === "auto" ? "is-active" : "") + '" data-action="set-landing-phone-skin" data-value="auto">Automático</button>' +
                  '<button type="button" class="segmented-btn ' + (skinPref === "dark" ? "is-active" : "") + '" data-action="set-landing-phone-skin" data-value="dark">Escuro</button>' +
                  '<button type="button" class="segmented-btn ' + (skinPref === "light" ? "is-active" : "") + '" data-action="set-landing-phone-skin" data-value="light">Claro</button>' +
                '</div>' +
                ctaHtml +
              '</div>' +
            '</div>' +
            '<div class="real-iphone-wrap">' +
              '<div class="hand-phone-stage ' + handStageCls + '" aria-label="Mão segurando um smartphone real com o aplicativo ao vivo">' +
                '<img class="hand-phone-photo" src="' + handImgSrc + '" alt="Mão segurando smartphone real exibindo o aplicativo ao vivo">' +
                '<div class="hand-screen-mount real-iphone-screen" data-phone-theme="' + resolvedPhoneTheme + '">' +
                  '<div class="real-ios-status">' +
                    '<span class="ios-time tabular">9:41</span>' +
                    '<div class="ios-dynamic-island" aria-hidden="true"><span class="ios-camera-lens"></span></div>' +
                    iosStatusIconsHtml() +
                  '</div>' +
                  '<div class="real-app-topbar">' +
                    '<div class="real-app-brand">' +
                      brandMarkSvg(20) +
                      '<span>' + topBrandHtml + '</span>' +
                    '</div>' +
                    '<div class="real-app-topbar-right">' +
                      '<span class="real-app-page-lbl">' + esc(headerLabel) + '</span>' +
                      '<span class="avatar-circle" style="width:22px;height:22px;font-size:9.5px;">' + esc(p.initials) + '</span>' +
                    '</div>' +
                  '</div>' +
                  '<div class="real-phone-viewport phone-chassis-scope" id="landing-phone-scroll" data-tab="' + esc(activeTab) + '">' +
                    liveAppHtml +
                  '</div>' +
                  '<nav class="real-phone-tabbar" aria-label="Abas do aplicativo">' + phoneTabsHtml + '</nav>' +
                  '<div class="ios-home-indicator-wrap" aria-hidden="true"><span class="ios-home-indicator"></span></div>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>'
    );
  }

  function renderVerticalNavBar(activeKey, theme) {
    var items = [
      { key: "b2c", label: "Encorpei B2C" },
      { key: "cardiologista", label: "Cardiologia" },
      { key: "endocrinologista", label: "Endócrino" },
      { key: "nutricionista", label: "Nutrição" },
      { key: "fisioterapeuta", label: "Fisioterapia" },
      { key: "personal", label: "Personal" },
      { key: "nutrologo", label: "Longevidade" },
      { key: "geriatra", label: "Geriatria 60+" },
      { key: "ortopedista", label: "Ortopedia" },
      { key: "performance", label: "Performance" }
    ];
    return (
      '<nav class="spec-vertical-strip" aria-label="Páginas por especialidade">' +
        '<div class="spec-vertical-strip-inner">' +
          items.map(function (it) {
            return '<button type="button" class="spec-vertical-pill ' + (activeKey === it.key ? "is-active" : "") + '" data-action="go-vertical" data-vertical="' + it.key + '">' + esc(it.label) + '</button>';
          }).join("") +
        '</div>' +
      '</nav>'
    );
  }

  function resolveLightAccent(hex, isLight) {
    if (!isLight) return hex;
    var map = {
      "#3AD195": "#0D805B",
      "#5BA4E6": "#1F68AE",
      "#E6C478": "#A67B28",
      "#D98A63": "#B25C31",
      "#8DA4FF": "#465FD0",
      "#C99A4E": "#9B6F22",
      "#45B5AA": "#167F75",
      "#7894B8": "#3C5E8A",
      "#F26430": "#C44416"
    };
    return map[String(hex || "").toUpperCase()] || hex;
  }

  function renderSpecialtyLanding(state, Data, Charts, ICONS, renderRealPatientScreen, specKey) {
    var s = state;
    var isLight = s.ui.theme === "light";
    var pack = Data.SPECIALTY_PATIENT_PACKS[specKey] || Data.SPECIALTY_PATIENT_PACKS.cardiologista;
    var content = SPECIALTY_LANDING_CONTENT[specKey] || SPECIALTY_LANDING_CONTENT.cardiologista;
    var rbac = Data.SPECIALTY_RBAC[specKey] || Data.SPECIALTY_RBAC.cardiologista;
    var spMeta = s.specialties[specKey] || s.specialties.cardiologista;
    var physioKey = s.ui.landingPhysioMode || "treino";
    var physio = Data.PHYSIO_SIM_MODES[physioKey] || Data.PHYSIO_SIM_MODES.treino;
    var specAccent = resolveLightAccent(pack.accent, isLight);
    var secondaryImg = content.secondaryImgDark
      ? (isLight ? (content.secondaryImgLight || content.secondaryImgDark) : content.secondaryImgDark)
      : (isLight ? pack.heroSecondaryLight : pack.heroSecondaryDark);
    var otherKeys = Object.keys(Data.SPECIALTY_PATIENT_PACKS).filter(function (k) { return k !== specKey; });

    /* NAV WITH ALL-10 VERTICAL SWITCHER */
    var navHtml =
      '<header class="landing-nav spec-nav" id="landing-nav" style="--spec-accent:' + specAccent + ';">' +
        '<div class="landing-nav-inner">' +
          '<button type="button" class="landing-brand" data-action="go-vertical" data-vertical="b2c">' +
            brandMarkSvg(32) +
            '<span class="landing-brand-title">Encorpei <span style="color:' + specAccent + ';">' + esc(pack.shortLabel) + '</span></span>' +
          '</button>' +
          '<nav class="landing-links" aria-label="Navegação da página">' +
            '<a class="landing-link" href="#vida">Na prática</a>' +
            '<a class="landing-link" href="#telas">O aplicativo</a>' +
            '<a class="landing-link" href="#destaque">Diferencial</a>' +
            '<a class="landing-link" href="#profissionais">Painel</a>' +
          '</nav>' +
          '<div class="landing-nav-actions">' +
            themeSwitchHtml(s.ui.theme) +
            '<button type="button" class="btn btn-primary btn-sm" data-action="launch-specialty-pro" data-spec="' + specKey + '">Entrar</button>' +
          '</div>' +
        '</div>' +
        renderVerticalNavBar(specKey, s.ui.theme) +
      '</header>';

    /* ACT 1: FULL-BLEED 100DVH CINEMATIC 5-SLIDE HERO + 3-PATH CHOOSER (EXACT ENCORPEI SAÚDE DNA) */
    var rawJourney = s.ui.landingJourney || "medico";
    var journey = (rawJourney === "medico" || rawJourney === "profissional" || rawJourney === "sozinho") ? rawJourney : "medico";
    var specPathCfg = {
      medico: {
        label: "Sou " + pack.proTitle + " / Clínica",
        desc: "Entre no Painel " + pack.proTitle + " com carteira priorizada, prontuário vivo, LGPD RBAC e protocolos prontos.",
        cta: "Entrar no Painel " + pack.proTitle,
        actionAttr: 'data-action="launch-specialty-pro" data-spec="' + specKey + '"',
        auxHtml: '<button type="button" class="hero-aux-link" data-action="copy-vertical-link" data-slug="' + esc(pack.slug) + '">Copiar link /' + esc(pack.slug) + '</button>'
      },
      profissional: {
        label: "Ver App do meu Paciente",
        desc: "Abra a visão exata (" + pack.focusedPages.length + " abas limpas) que o seu paciente recebe ao entrar pelo seu convite.",
        cta: "Testar App Focado (" + pack.shortLabel + ")",
        actionAttr: 'data-action="launch-specialty-patient" data-spec="' + specKey + '"',
        auxHtml: '<a class="hero-aux-link" href="#telas">Ver no celular ao vivo</a>'
      },
      sozinho: {
        label: "Quero White-Label com minha marca",
        desc: "Personalize nome da clínica, logo própria, cores, link exclusivo e escolha se o paciente vê o modo Focado ou 360º.",
        cta: "Configurar White-Label",
        actionAttr: 'data-action="open-wl-studio" data-spec="' + specKey + '"',
        auxHtml: '<button type="button" class="hero-aux-link" data-action="go-vertical" data-vertical="b2c">Ver Encorpei B2C Completo</button>'
      }
    };
    var activeSpecPath = specPathCfg[journey];
    var slidesArr = content.slides;
    var initIdx = (engine.heroSlideIdx >= 0 && engine.heroSlideIdx < slidesArr.length) ? engine.heroSlideIdx : 0;
    var initMeta = slidesArr[initIdx] || slidesArr[0];
    var slidesHtml = slidesArr.map(function (sl, idx) {
      return '<img class="hero-cinema-slide ' + (idx === initIdx ? "is-active" : "") + '" src="' + (isLight ? sl.imgLight : sl.imgDark) + '" alt="' + esc(sl.alt) + '" loading="eager">';
    }).join("");
    var slideBarsHtml = slidesArr.map(function (sl, idx) {
      return (
        '<button type="button" role="tab" aria-selected="' + (idx === initIdx ? "true" : "false") + '" class="hero-slide-bar ' + (idx === initIdx ? "is-active" : (idx < initIdx ? "is-done" : "")) + '" data-hero-slide="' + idx + '" title="' + esc(sl.label) + '" aria-label="Ver cena: ' + esc(sl.label) + '">' +
          '<span class="hero-slide-bar-label">' + esc(sl.short) + '</span>' +
          '<span class="hero-slide-bar-track"><span class="hero-slide-bar-fill"></span></span>' +
        '</button>'
      );
    }).join("");

    var heroHtml =
      '<section class="landing-hero-cinema is-with-strip">' +
        '<div id="hero-cinema-slides" class="hero-cinema-slides" aria-live="off">' + slidesHtml + '</div>' +
        '<div id="hero-motion-sheen" class="hero-motion-sheen" aria-hidden="true"></div>' +
        '<canvas id="hero-bio-canvas" class="hero-cinema-canvas" aria-hidden="true"></canvas>' +
        '<div class="hero-cinema-scrim" aria-hidden="true"></div>' +
        '<div class="hero-cinema-inner">' +
          '<div class="hero-cinema-copy">' +
            '<div class="spec-badge-pill" style="color:' + specAccent + ';border-color:' + specAccent + '66;background:' + pack.soft + ';">' + esc(pack.badge) + '</div>' +
            '<h1 class="hero-cinema-h1">' + content.heroHeadlineHtml + '</h1>' +
            '<p class="hero-cinema-sub">' + esc(content.heroPathLead) + '</p>' +
            '<div class="hero-path-chooser" role="tablist" aria-label="Escolher caminho nesta especialidade">' +
              '<button type="button" role="tab" aria-selected="' + (journey === "medico" ? "true" : "false") + '" class="hero-path-btn ' + (journey === "medico" ? "is-active" : "") + '" data-action="set-landing-journey" data-value="medico">' + esc(specPathCfg.medico.label) + '</button>' +
              '<button type="button" role="tab" aria-selected="' + (journey === "profissional" ? "true" : "false") + '" class="hero-path-btn ' + (journey === "profissional" ? "is-active" : "") + '" data-action="set-landing-journey" data-value="profissional">' + esc(specPathCfg.profissional.label) + '</button>' +
              '<button type="button" role="tab" aria-selected="' + (journey === "sozinho" ? "true" : "false") + '" class="hero-path-btn ' + (journey === "sozinho" ? "is-active" : "") + '" data-action="set-landing-journey" data-value="sozinho">' + esc(specPathCfg.sozinho.label) + '</button>' +
            '</div>' +
            '<p class="hero-path-desc">' + esc(activeSpecPath.desc) + '</p>' +
            '<div class="hero-cinema-cta">' +
              '<button type="button" class="btn btn-primary btn-lg" ' + activeSpecPath.actionAttr + '>' + esc(activeSpecPath.cta) + '</button>' +
              activeSpecPath.auxHtml +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="hero-live-rail">' +
          '<div class="hero-live-rail-inner">' +
            '<div class="hero-live-pulse">' +
              '<span class="live-dot-ring" aria-hidden="true"></span>' +
              '<span id="hero-live-status">' + esc(initMeta.label) + '</span>' +
              '<span class="hero-rail-sep" aria-hidden="true">·</span>' +
              '<strong id="hero-live-bpm" class="tabular">' + esc(initMeta.metricText) + '</strong>' +
            '</div>' +
            '<div id="hero-slide-dots" class="hero-slide-dots" role="tablist" aria-label="Escolher cena de fundo">' + slideBarsHtml + '</div>' +
          '</div>' +
        '</div>' +
      '</section>';

    /* ACT 2: LIVING HIGH-CONTRAST TELEMETRY MARQUEE */
    var marqueeTrackHtml = content.marqueeItems.concat(content.marqueeItems).map(function (txt) {
      return '<span class="telemetry-item">' + txt + '</span><span class="telemetry-sep" aria-hidden="true"></span>';
    }).join("");
    var marqueeHtml =
      '<div class="telemetry-marquee" aria-label="Destaques de ' + esc(pack.label) + '">' +
        '<div class="telemetry-track">' + marqueeTrackHtml + '</div>' +
      '</div>';

    /* ACT 3: FULL-BLEED EDGE-TO-EDGE 2x2 ARCHITECTURAL PHOTO MOSAIC (#vida) */
    var mosaicHtml =
      '<section class="life-mosaic-band" id="vida" aria-label="Cuidado na prática">' +
        '<div class="life-mosaic-head">' +
          '<div class="life-mosaic-head-inner reveal-on-scroll">' +
            '<h2 class="landing-h2">' + esc(content.mosaicTitle) + '</h2>' +
            '<p class="strip-header-sub">' + esc(content.mosaicSub) + '</p>' +
          '</div>' +
        '</div>' +
        '<div class="life-mosaic-grid">' +
          content.mosaicTiles.map(function (tl) {
            return (
              '<article class="life-mosaic-tile reveal-on-scroll">' +
                '<img src="' + tl.img + '" alt="' + esc(tl.title) + '">' +
                '<div class="life-mosaic-scrim" aria-hidden="true"></div>' +
                '<div class="life-mosaic-copy">' +
                  '<h3 class="life-mosaic-title">' + esc(tl.title) + '</h3>' +
                  '<p class="life-mosaic-sub">' + esc(tl.sub) + '</p>' +
                '</div>' +
              '</article>'
            );
          }).join("") +
        '</div>' +
      '</section>';

    /* ACT 4: REAL HAND HOLDING IPHONE 16 PRO RUNNING THE FOCUSED SPECIALTY APP! */
    var realPhoneHtml = renderRealPhoneShowcase(state, Data, ICONS, renderRealPatientScreen, {
      screens: content.phoneScreens,
      specialtyKey: specKey,
      titleHtml: content.phoneTitleHtml,
      leadText: content.phoneLead,
      brandHtml: 'Encorpei <span style="color:' + specAccent + ';">' + esc(pack.shortLabel) + '</span>',
      ctaLabel: 'Abrir app focado (' + pack.shortLabel + ')',
      ctaActionAttr: 'data-action="launch-specialty-patient" data-spec="' + specKey + '"'
    });

    /* ACT 5: SIGNATURE VISUAL MODULE (WEARABLE STRICTLY ONLY ON CARDIOLOGIA!) */
    var signatureHtml = "";
    if (specKey === "cardiologista") {
      var physioBpmColor = physio.sensorColor;
      if (isLight && (physioBpmColor === "#E8CF96" || physioBpmColor === "#E6C478")) physioBpmColor = "#9E7322";
      else if (isLight && physioBpmColor === "#3AD195") physioBpmColor = "#0D7E5F";
      else if (isLight && physioBpmColor === "#F06C6C") physioBpmColor = "#B83232";
      signatureHtml =
        '<section class="full-bleed-band" id="destaque">' +
          '<div class="cinema-full-band pulseira-cinema-band">' +
            '<img class="cinema-full-img pulseira-cinema-img spec-kb-img" src="' + secondaryImg + '" alt="Pulseira biométrica sem tela Encorpei Saúde para Cardiologia">' +
            '<div class="cinema-full-scrim" aria-hidden="true"></div>' +
            '<div class="cinema-full-inner">' +
              '<div class="cinema-full-copy reveal-on-scroll">' +
                '<span class="spec-kicker-badge" style="color:' + specAccent + ';border-color:' + specAccent + '55;background:' + pack.soft + ';">EXCLUSIVO CARDIOLOGIA & B2C · OPCIONAL</span>' +
                '<h2 class="cinema-full-h2">Pulseira H59 no pulso. Painel ao vivo no consultório.</h2>' +
                '<p class="cinema-full-sub">Ideal para o seu piloto cardíaco: FC, HRV, sono e traçado de ECG de derivação única combinados à pressão MRPA validada e exames de sangue.</p>' +
                '<div class="hero-cinema-cta"><button type="button" class="btn btn-primary btn-lg" data-action="open-order-band">Solicitar kits Pulseira H59</button></div>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="ecg-full-strip">' +
            '<div class="ecg-full-inner">' +
              '<div class="ecg-strip-head">' +
                '<div class="ecg-strip-readout">' +
                  '<span class="ecg-strip-label">Telemetria ao vivo · ' + esc(physio.label) + '</span>' +
                  '<span class="ecg-strip-vals tabular"><strong style="color:' + physioBpmColor + ';">' + physio.bpm + ' bpm</strong> · HRV ' + physio.hrv + ' ms · SpO₂ ' + physio.spo2 + '%</span>' +
                '</div>' +
                '<div class="segmented" role="group" aria-label="Simular momento fisiológico">' +
                  Object.keys(Data.PHYSIO_SIM_MODES).map(function (mk) {
                    return '<button type="button" class="segmented-btn ' + (physioKey === mk ? "is-active" : "") + '" data-action="set-landing-physio" data-value="' + mk + '">' + esc(Data.PHYSIO_SIM_MODES[mk].label) + '</button>';
                  }).join("") +
                '</div>' +
              '</div>' +
              '<div class="sim-ecg-wrap"><canvas id="sim-ecg-canvas" class="sim-ecg-canvas" aria-label="Traçado ECG ao vivo"></canvas></div>' +
            '</div>' +
          '</div>' +
        '</section>';
    } else if (specKey === "endocrinologista") {
      var fastPhases = (Data.FASTING_PHASES || []).slice(1, 5);
      signatureHtml =
        '<section class="spec-sig-card-band" id="destaque">' +
          '<div class="spec-sig-inner">' +
            '<div class="spec-sig-head reveal-on-scroll">' +
              '<span class="spec-kicker-badge" style="color:' + specAccent + ';border-color:' + specAccent + '55;background:' + pack.soft + ';">DIFERENCIAL ENDOCRINOLOGIA · 100% CELULAR</span>' +
              '<h2 class="landing-h2">Fases do jejum (0h → 48h) explicadas ao vivo.</h2>' +
              '<p class="strip-header-sub">O paciente acompanha insulina, queima de gordura, autofagia e cetose em tempo real, integrado ao protocolo GLP-1.</p>' +
            '</div>' +
            '<div class="spec-endo-grid">' +
              fastPhases.map(function (ph, phIdx) {
                var phPair = (content.fastingPhaseImages && content.fastingPhaseImages[phIdx]) || { dark: ph.imgDark, light: ph.imgLight };
                return '<article class="spec-endo-card reveal-on-scroll"><div class="spec-endo-photo"><img src="' + (isLight ? phPair.light : phPair.dark) + '" alt="' + esc(ph.title) + '"><span class="spec-endo-badge">' + esc(ph.badge) + '</span></div><div class="spec-endo-body"><h3>' + esc(ph.title) + '</h3><p>' + esc(ph.summary || ph.bodyHappening) + '</p>' + Charts.renderFastingMetabolicPulse(ph, ph.minH, isLight) + '</div></article>';
              }).join("") +
            '</div>' +
          '</div>' +
        '</section>';
    } else if (specKey === "nutricionista") {
      var nutriTotals = Data.computeNutritionTotals(s);
      var dishes = content.dishes || [];
      signatureHtml =
        '<section class="culinary-editorial-band" id="destaque">' +
          '<div class="culinary-editorial-inner">' +
            '<div class="culinary-head reveal-on-scroll">' +
              '<h2 class="landing-h2">Foto do prato por IA + Gráfico de 7 dias.</h2>' +
              '<p class="strip-header-sub">Sem planilhas. Seu paciente fotografa as 4 refeições e você acompanha a consistência semanal ao vivo.</p>' +
            '</div>' +
            '<div class="culinary-grid-4" style="margin-bottom:20px;">' +
              dishes.map(function (d) {
                return '<article class="culinary-card reveal-on-scroll"><div class="culinary-photo"><img src="' + d.img + '" alt="' + esc(d.title) + '"><span class="culinary-scan-line" aria-hidden="true"></span></div><div class="culinary-meta"><span class="culinary-title">' + esc(d.title) + '</span><span class="culinary-macros tabular">' + esc(d.macros) + '</span></div></article>';
              }).join("") +
            '</div>' +
            '<div class="spec-chart-showcase reveal-on-scroll">' +
              '<div class="spec-chart-head"><strong>Consumo diário de calorias (últimos 7 dias)</strong><span class="section-meta">Meta prescrita: ' + s.patient.nutrition.targets.kcal.toLocaleString("pt-BR") + ' kcal/dia</span></div>' +
              Charts.renderDailyCaloriesChart(s.patient.nutrition.dailyCalorieHistory, nutriTotals, s.patient.nutrition.targets.kcal) +
            '</div>' +
          '</div>' +
        '</section>';
    } else if (specKey === "fisioterapeuta") {
      var tp = (s.patient.physiotherapy && s.patient.physiotherapy.treatmentPlan) || { sessionsDone: 6, sessionsTotal: 12 };
      signatureHtml =
        '<section class="spec-sig-card-band" id="destaque">' +
          '<div class="spec-sig-inner">' +
            '<div class="spec-sig-head reveal-on-scroll">' +
              '<span class="spec-kicker-badge" style="color:' + specAccent + ';border-color:' + specAccent + '55;background:' + pack.soft + ';">DIFERENCIAL FISIOTERAPIA · 100% CELULAR</span>' +
              '<h2 class="landing-h2">Tratamento clínico + vídeos guiados em casa.</h2>' +
              '<p class="strip-header-sub">Diagnóstico, sessões (' + tp.sessionsDone + '/' + tp.sessionsTotal + '), demonstração biomecânica com cadência respiratória, dor EVA e evolução ADM.</p>' +
            '</div>' +
            '<div class="spec-fisio-split reveal-on-scroll">' +
              '<div class="spec-chart-showcase"><div class="spec-chart-head"><strong>Player guiado · Demonstração biomecânica</strong><span class="section-meta">YouTube / MP4</span></div>' + Charts.renderPhysioExerciseDemoSvg("shoulder_rot", isLight) + '</div>' +
              '<div class="spec-chart-showcase" style="display:flex;flex-direction:column;gap:12px;justify-content:center;"><div class="spec-chart-head" style="margin-bottom:4px;"><strong>Evolução de Amplitude Articular (ADM)</strong><span class="delta-up">Monitorado</span></div>' +
                (s.patient.physiotherapy.romMetrics || []).map(function (rm) {
                  var pct = Math.min(100, Math.round((rm.current / rm.target) * 100));
                  return '<div><div style="display:flex;justify-content:space-between;font-size:0.86rem;margin-bottom:4px;"><span>' + esc(rm.joint) + '</span><strong class="tabular">' + rm.current + rm.unit + ' / ' + rm.target + rm.unit + '</strong></div><div class="progress-track" style="height:7px;"><div class="progress-fill is-ok" style="width:' + pct + '%;"></div></div></div>';
                }).join("") +
              '</div>' +
            '</div>' +
          '</div>' +
        '</section>';
    } else if (specKey === "personal") {
      var weeklyVol = Data.computeWeeklyMuscleVolume(s.patient.workouts);
      signatureHtml =
        '<section class="spec-sig-card-band" id="destaque">' +
          '<div class="spec-sig-inner">' +
            '<div class="spec-sig-head reveal-on-scroll">' +
              '<span class="spec-kicker-badge" style="color:' + specAccent + ';border-color:' + specAccent + '55;background:' + pack.soft + ';">DIFERENCIAL PERSONAL TRAINER · 100% CELULAR</span>' +
              '<h2 class="landing-h2">70 aparelhos, cargas reais e volume semanal.</h2>' +
              '<p class="strip-header-sub">Publique a ficha em segundos. Seu aluno registra carga, reps e descanso; você vê progressão, PRs e estímulo por grupo muscular.</p>' +
            '</div>' +
            '<div class="spec-fisio-split reveal-on-scroll">' +
              '<div class="spec-chart-showcase"><div class="spec-chart-head"><strong>Volume muscular semanal (séries efetivas)</strong><span class="delta-up">ACWR ' + s.patient.performance.acwr + '</span></div>' + Charts.renderMuscleVolumeBars(weeklyVol) + '</div>' +
              '<div class="spec-chart-showcase spec-personal-highlights"><img src="' + secondaryImg + '" alt="Performance esportiva" class="spec-personal-img"><div class="spec-personal-copy"><strong>App com a sua marca, sem misturar exames médicos privados.</strong><p class="section-meta">Se o aluno também tiver médico ou fisio na rede, você recebe só os avisos de segurança (ex: teto de FC ou proteção de ombro).</p></div></div>' +
            '</div>' +
          '</div>' +
        '</section>';
    } else if (specKey === "nutrologo") {
      var longIdx = Data.computeClinicalIndices(s.patient);
      var longMarkers = [
        { label: "ApoB", val: "78 mg/dL", target: "Alvo < 70", ok: false },
        { label: "Vitamina D", val: "54 ng/mL", target: "Alvo 50-70", ok: true },
        { label: "Testosterona", val: "618 ng/dL", target: "Alvo 520-820", ok: true },
        { label: "Ferritina", val: "112 ng/mL", target: "Alvo 70-180", ok: true },
        { label: "PCR-us", val: "0,8 mg/L", target: "Alvo < 1,0", ok: true },
        { label: "HOMA-IR", val: String(longIdx.homaIr), target: "Alvo < 1,5", ok: true }
      ];
      signatureHtml =
        '<section class="spec-sig-card-band" id="destaque">' +
          '<div class="spec-sig-inner">' +
            '<div class="spec-sig-head reveal-on-scroll">' +
              '<span class="spec-kicker-badge" style="color:' + specAccent + ';border-color:' + specAccent + '55;background:' + pack.soft + ';">DIFERENCIAL LONGEVIDADE · ALVOS ÓTIMOS &amp; PULSEIRA OPCIONAL</span>' +
              '<h2 class="landing-h2">Biomarcadores ótimos, DEXA e recuperação em um painel.</h2>' +
              '<p class="strip-header-sub">Idade biológica ' + longIdx.bioAge + ' anos (' + longIdx.bioDelta + 'a) combinando exames preventivos, composição muscular e sono/HRV pela Pulseira H59 opcional.</p>' +
            '</div>' +
            '<div class="spec-fisio-split reveal-on-scroll">' +
              '<div class="spec-chart-showcase">' +
                '<div class="spec-chart-head"><strong>Painel de Alvos Preventivos Ótimos</strong><span class="delta-up">Idade Bio ' + longIdx.bioAge + 'a</span></div>' +
                '<div class="grid-2" style="gap:8px;margin-bottom:12px;">' +
                  longMarkers.map(function (mk) {
                    return '<div class="surface-tint" style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:10px 12px;"><div><strong style="font-size:0.88rem;">' + esc(mk.label) + '</strong><div class="section-meta" style="font-size:11.5px;">' + esc(mk.target) + '</div></div><span class="tabular ' + (mk.ok ? "delta-up" : "delta-warn") + '" style="font-weight:700;font-size:0.9rem;">' + esc(mk.val) + '</span></div>';
                  }).join("") +
                '</div>' +
                '<div class="surface-tint" style="display:flex;justify-content:space-between;align-items:center;gap:10px;padding:10px 12px;"><span><strong>Recuperação (H59 opcional)</strong> · Sono ' + esc(s.patient.wearable.sleepHours) + '</span><strong class="tabular text-gold">HRV ' + s.patient.wearable.hrvMs + ' ms</strong></div>' +
              '</div>' +
              '<div class="spec-chart-showcase spec-personal-highlights"><img src="' + secondaryImg + '" alt="Pulseira biométrica H59 em contexto de longevidade" class="spec-personal-img"><div class="spec-personal-copy"><strong>White-Label para clínicas de alto ticket.</strong><p class="section-meta">Seus programas trimestrais e semestrais ganham um aplicativo com a sua logo, cores e acompanhamento diário de suplementos, DEXA e recuperação.</p><div style="margin-top:10px;"><button type="button" class="btn btn-primary btn-sm" data-action="open-order-band">Conhecer Pulseira H59 opcional</button></div></div></div>' +
            '</div>' +
          '</div>' +
        '</section>';
    } else if (specKey === "geriatra") {
      signatureHtml =
        '<section class="full-bleed-band" id="destaque">' +
          '<div class="cinema-full-band pulseira-cinema-band">' +
            '<img class="cinema-full-img pulseira-cinema-img spec-kb-img" src="' + secondaryImg + '" alt="Paciente 60+ usando pulseira biométrica discreta em manhã tranquila">' +
            '<div class="cinema-full-scrim" aria-hidden="true"></div>' +
            '<div class="cinema-full-inner">' +
              '<div class="cinema-full-copy reveal-on-scroll">' +
                '<span class="spec-kicker-badge" style="color:' + specAccent + ';border-color:' + specAccent + '55;background:' + pack.soft + ';">CUIDADO 60+ · PULSEIRA H59 &amp; FAMÍLIA</span>' +
                '<h2 class="cinema-full-h2">Pulseira H59 no pulso. Tranquilidade para a família e o geriatra.</h2>' +
                '<p class="cinema-full-sub">Acompanhe sono, batimentos, SpO₂ e pressão arterial MRPA enquanto o familiar autorizado visualiza o resumo essencial no celular.</p>' +
                '<div class="hero-cinema-cta"><button type="button" class="btn btn-primary btn-lg" data-action="open-order-band">Solicitar kits Pulseira H59</button></div>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="ecg-full-strip">' +
            '<div class="ecg-full-inner">' +
              '<div class="grid-3" style="gap:12px;">' +
                '<div class="surface-tint" style="padding:14px 16px;"><strong>Sinais Vitais 24h</strong><div class="section-meta" style="margin-top:4px;">FC ' + s.patient.wearable.restingHr + ' bpm · SpO₂ ' + s.patient.wearable.spo2 + '% · MRPA validada separada de estimativa óptica.</div></div>' +
                '<div class="surface-tint" style="padding:14px 16px;"><strong>Remédios &amp; Estoque</strong><div class="section-meta" style="margin-top:4px;">Lembretes claros, check-in em 1 toque e alerta antecipado de reposição.</div></div>' +
                '<div class="surface-tint" style="padding:14px 16px;"><strong>Modo Cuidador &amp; 192</strong><div class="section-meta" style="margin-top:4px;">Acesso familiar somente leitura revogável (LGPD) e triagem rápida de sinais de alarme.</div></div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</section>';
    } else if (specKey === "ortopedista") {
      signatureHtml =
        '<section class="spec-sig-card-band" id="destaque">' +
          '<div class="spec-sig-inner">' +
            '<div class="spec-sig-head reveal-on-scroll">' +
              '<span class="spec-kicker-badge" style="color:' + specAccent + ';border-color:' + specAccent + '55;background:' + pack.soft + ';">DIFERENCIAL ORTOPEDIA · 100% CELULAR</span>' +
              '<h2 class="landing-h2">Do pós-operatório ao retorno seguro ao esporte.</h2>' +
              '<p class="strip-header-sub">Acompanhe fase clínica, dor EVA, ganho de amplitude articular (ADM) e adesão ao protocolo em casa junto ao fisioterapeuta parceiro.</p>' +
            '</div>' +
            '<div class="spec-fisio-split reveal-on-scroll">' +
              '<div class="spec-chart-showcase spec-personal-highlights">' +
                '<img src="' + secondaryImg + '" alt="Atleta realizando teste de estabilidade e propriocepção" class="spec-personal-img">' +
                '<div class="spec-personal-copy">' +
                  '<strong>Jornada Pós-Op estruturada · Dor EVA ' + s.patient.workouts.painEva + '/10</strong>' +
                  '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;">' +
                    '<span class="status-cell status-ok">1. Pré-Op ✓</span>' +
                    '<span class="status-cell status-info">2. Pós-Op Ativo</span>' +
                    '<span class="status-cell status-neutral">3. Retorno Esporte</span>' +
                  '</div>' +
                  '<p class="section-meta" style="margin-top:8px;">Sem exigir pulseira: foco total na evolução articular e comunicação direta com a clínica.</p>' +
                '</div>' +
              '</div>' +
              '<div class="spec-chart-showcase" style="display:flex;flex-direction:column;gap:12px;justify-content:center;">' +
                '<div class="spec-chart-head" style="margin-bottom:4px;"><strong>Amplitude Articular (ADM)</strong><span class="delta-up">Integrado c/ Fisio</span></div>' +
                (s.patient.physiotherapy.romMetrics || []).map(function (rm) {
                  var pct = Math.min(100, Math.round((rm.current / rm.target) * 100));
                  return '<div><div style="display:flex;justify-content:space-between;font-size:0.86rem;margin-bottom:4px;"><span>' + esc(rm.joint) + '</span><strong class="tabular">' + rm.current + rm.unit + ' / ' + rm.target + rm.unit + '</strong></div><div class="progress-track" style="height:7px;"><div class="progress-fill is-ok" style="width:' + pct + '%;"></div></div></div>';
                }).join("") +
                '<div class="surface-tint" style="padding:10px 12px;font-size:0.84rem;"><strong>Handoff LGPD:</strong> Ao liberar carga articular, o fisioterapeuta e o personal recebem o status atualizado automaticamente (sem expor laudos sigilosos ao personal).</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</section>';
    } else if (specKey === "performance") {
      var perfSquad = [
        { role: "Médico do Esporte & Cardio", desc: "Exames ótimos, VO₂ max e teto seguro de frequência cardíaca.", scope: "Biologia" },
        { role: "Nutricionista Esportivo", desc: "Combustível, carboidratos e proteína ajustados ao ciclo de treino.", scope: "Energia" },
        { role: "Personal & Preparador", desc: "Periodização, 70 aparelhos, cargas, PRs e controle de ACWR.", scope: "Força" },
        { role: "Fisioterapeuta & Ortopedia", desc: "Prevenção de lesões, amplitude articular (ADM) e dor EVA.", scope: "Blindagem" },
        { role: "Psicólogo da Performance", desc: "Foco sob pressão, visualização, confiança e gestão emocional.", scope: "Mente · Sigilo LGPD" },
        { role: "Psiquiatra & Sono", desc: "Arquitetura do sono, burnout, estresse autonômico e equilíbrio.", scope: "Mente · Sigilo LGPD" }
      ];
      signatureHtml =
        '<section class="spec-sig-card-band" id="destaque">' +
          '<div class="spec-sig-inner">' +
            '<div class="spec-sig-head reveal-on-scroll">' +
              '<span class="spec-kicker-badge" style="color:' + specAccent + ';border-color:' + specAccent + '55;background:' + pack.soft + ';">SALA DE PERFORMANCE · CORPO, MENTE &amp; EQUIPE</span>' +
              '<h2 class="landing-h2">6 especialistas conectados ao mesmo objetivo: o seu ápice.</h2>' +
              '<p class="strip-header-sub">Ninguém alcança o topo sozinho. Integre corpo e mente com sigilo clínico absoluto (LGPD) entre cada área.</p>' +
            '</div>' +
            '<div class="spec-fisio-split reveal-on-scroll">' +
              '<div class="spec-chart-showcase">' +
                '<div class="spec-chart-head"><strong>Equipe Multidisciplinar Integrada</strong><span class="delta-up">Corpo + Mente</span></div>' +
                '<div class="grid-2" style="gap:9px;margin-bottom:12px;">' +
                  perfSquad.map(function (sq) {
                    var isMind = sq.scope.indexOf("Mente") !== -1;
                    return '<div class="surface-tint" style="padding:11px 12px;display:flex;flex-direction:column;gap:4px;">' +
                      '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;"><strong style="font-size:0.86rem;">' + esc(sq.role) + '</strong><span class="status-cell ' + (isMind ? "status-info" : "status-ok") + '" style="font-size:10px;">' + esc(sq.scope) + '</span></div>' +
                      '<span class="section-meta" style="font-size:12px;line-height:1.4;">' + esc(sq.desc) + '</span>' +
                    '</div>';
                  }).join("") +
                '</div>' +
                '<div class="surface-tint" style="padding:10px 12px;font-size:0.82rem;"><strong>Sigilo Mental LGPD:</strong> Notas de psicoterapia e psiquiatria ficam restritas exclusivamente ao profissional da mente; a equipe esportiva enxerga apenas sinais autorizados de prontidão, sono e energia.</div>' +
              '</div>' +
              '<div class="spec-chart-showcase spec-personal-highlights">' +
                '<img src="' + secondaryImg + '" alt="Equipe multidisciplinar analisando dados de alta performance" class="spec-personal-img">' +
                '<div class="spec-personal-copy">' +
                  '<strong>Prontidão diária guiada pela Pulseira H59.</strong>' +
                  '<div class="section-meta" style="margin-top:6px;">Prontidão <strong class="tabular" style="color:' + specAccent + ';">88/100</strong> · HRV <strong class="tabular">68 ms</strong> · ACWR <strong class="tabular">' + s.patient.performance.acwr + '</strong> · Sono calibrado</div>' +
                  '<p class="section-meta" style="margin-top:8px;">Saiba todos os dias se é hora de acelerar rumo ao próximo recorde ou priorizar recuperação mental e física.</p>' +
                  '<div style="margin-top:10px;"><button type="button" class="btn btn-primary btn-sm" data-action="open-order-band">Solicitar Pulseira H59</button></div>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</section>';
    }

    /* ACT 6: FULL-BLEED CINEMATIC DOCTOR-AT-DESKTOP STAGE + LGPD RBAC BAND */
    var doctorDesktopImg = isLight ? (content.doctorImgLight || content.doctorImgDark) : content.doctorImgDark;
    var doctorHtml =
      '<section class="doctor-cinema-section" id="profissionais">' +
        '<div class="cinema-full-band doctor-cinema-band">' +
          '<img class="cinema-full-img doctor-cinema-img" src="' + doctorDesktopImg + '" alt="Profissional acompanhando paciente em tempo real no consultório">' +
          '<div class="cinema-full-scrim" aria-hidden="true"></div>' +
          '<div class="cinema-full-inner">' +
            '<div class="cinema-full-copy reveal-on-scroll">' +
              '<div class="doctor-live-indicator"><span class="live-dot-ring" aria-hidden="true"></span><span>Sincronizado em tempo real</span><span class="doctor-wave-bars" aria-hidden="true"><i></i><i></i><i></i><i></i></span></div>' +
              '<h2 class="cinema-full-h2">' + esc(content.doctorTitle) + '</h2>' +
              '<p class="cinema-full-sub">' + esc(content.doctorSub) + '</p>' +
              '<div class="doctor-inline-telemetry">' +
                '<span>' + esc(content.doctorStats[0]) + '</span><span class="hero-rail-sep" aria-hidden="true">·</span>' +
                '<span>' + esc(content.doctorStats[1]) + '</span><span class="hero-rail-sep" aria-hidden="true">·</span>' +
                '<span>' + esc(content.doctorStats[2]) + '</span>' +
              '</div>' +
              '<div class="doctor-realtime-actions">' +
                '<button type="button" class="btn btn-primary btn-lg" data-action="launch-specialty-pro" data-spec="' + specKey + '">Entrar no Painel ' + esc(pack.proTitle) + '</button>' +
                '<button type="button" class="btn btn-secondary btn-lg" data-action="open-wl-studio" data-spec="' + specKey + '">Configurar White-Label</button>' +
              '</div>' +
              '<button type="button" class="split-text-link" data-action="launch-specialty-patient" data-spec="' + specKey + '">Ou testar agora como paciente (' + esc(pack.shortLabel) + ')</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="rbac-full-band">' +
          '<div class="rbac-full-inner">' +
            '<div class="rbac-full-head">' +
              '<div><h3 class="rbac-full-title">Privacidade & Escopo · ' + esc(pack.label) + '</h3><p class="rbac-full-sub">' + esc(spMeta.doctorName) + ' (' + esc(spMeta.doctorReg) + ') · Escolha entre modo Focado ou Completo (CEO 360º) para cada paciente.</p></div>' +
            '</div>' +
            '<div class="rbac-clean-grid">' +
              '<div><div class="rbac-col-heading">Liberado para ' + esc(pack.label) + '</div><ul class="rbac-list">' + rbac.allowedTabs.map(function (t) { return '<li><span>' + esc(t.label) + '</span><span class="delta-up">Liberado</span></li>'; }).join("") + '</ul></div>' +
              '<div><div class="rbac-col-heading">Ocultado automaticamente pela LGPD</div><ul class="rbac-list">' + rbac.hiddenByLgpd.map(function (item) { return '<li><span>' + esc(item) + '</span><span class="delta-warn">Bloqueado</span></li>'; }).join("") + '</ul></div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>';

    /* ACT 7: MONUMENTAL CLOSING + EXPLORE OTHER 5 VERTICALS + FOOTER */
    var closingHtml =
      '<section class="closing-full-band">' +
        '<div class="closing-full-inner reveal-on-scroll">' +
          '<span class="cv-auto-wrap"><img class="cv-blend" src="assets/logos/logo-09.jpg" alt="Coroa Vital 360°" width="74" height="74" style="width:74px;height:74px;"></span>' +
          '<h2 class="closing-full-h2">Comece em ' + esc(pack.label) + '.</h2>' +
          '<div style="display:flex;gap:12px;flex-wrap:wrap;justify-content:center;">' +
            '<button type="button" class="btn btn-primary btn-lg" data-action="launch-specialty-pro" data-spec="' + specKey + '">Abrir Painel ' + esc(pack.proTitle) + '</button>' +
            '<button type="button" class="btn btn-secondary btn-lg" data-action="launch-specialty-patient" data-spec="' + specKey + '">Testar como Paciente</button>' +
          '</div>' +
        '</div>' +
      '</section>' +
      '<section class="spec-explore-section">' +
        '<div class="spec-sig-inner">' +
          '<div class="spec-sig-head"><span class="spec-kicker-badge">ECOSSISTEMA ENCORPEI SAÚDE · MESMO CÓDIGO</span><h2 class="landing-h2" style="font-size:clamp(1.35rem,2.3vw,1.9rem);">Outras páginas dedicadas</h2></div>' +
          '<div class="spec-hub-grid">' +
            '<button type="button" class="spec-hub-card is-b2c" data-action="go-vertical" data-vertical="b2c"><span class="spec-hub-badge is-b2c">B2C · CEO 360º · Com Pulseira</span><strong>Encorpei Saúde Completo</strong><small>Experiência completa para pessoa física + pulseira opcional.</small></button>' +
            otherKeys.map(function (ok) {
              var op = Data.SPECIALTY_PATIENT_PACKS[ok];
              return '<button type="button" class="spec-hub-card" data-action="go-vertical" data-vertical="' + ok + '"><span class="spec-hub-badge" style="color:' + resolveLightAccent(op.accent, isLight) + ';border-color:' + resolveLightAccent(op.accent, isLight) + '66;">' + (op.hasWearable ? "Com Pulseira H59" : "100% Celular") + '</span><strong>' + esc(op.label) + '</strong><small>' + op.focusedPages.length + ' abas focadas · /' + esc(op.slug) + '</small></button>';
            }).join("") +
          '</div>' +
          '<div class="spec-future-strip"><div class="spec-future-title">Próximas profissões sugeridas na mesma base:</div><div class="spec-future-list">' +
            (Data.FUTURE_PROFESSIONS || []).map(function (fp) { return '<div class="spec-future-item"><strong>' + esc(fp.label) + '</strong><span>' + esc(fp.desc) + '</span></div>'; }).join("") +
          '</div></div>' +
        '</div>' +
      '</section>';

    var footerHtml =
      '<footer class="landing-footer">' +
        '<div style="display:flex;align-items:center;gap:10px;">' + brandMarkSvg(26) + '<span><strong>Encorpei ' + esc(pack.label) + '</strong> · Base única White-Label · LGPD Art. 11</span></div>' +
        '<button type="button" class="footer-link-btn" data-action="copy-vertical-link" data-slug="' + esc(pack.slug) + '">Copiar link /' + esc(pack.slug) + '</button>' +
      '</footer>';

    return navHtml + '<main style="--spec-accent:' + specAccent + ';">' + heroHtml + marqueeHtml + mosaicHtml + realPhoneHtml + signatureHtml + doctorHtml + closingHtml + '</main>' + footerHtml;
  }

  /* ==================== LANDING PAGE V10.0 (HARMONIOUS DUAL THEME + REAL IPHONE) ==================== */
  function renderLanding(state, Data, Charts, ICONS, renderRealPatientScreen) {
    var s = state;
    var activeVertical = s.ui.landingVertical || "b2c";
    if (activeVertical !== "b2c" && Data.SPECIALTY_PATIENT_PACKS && Data.SPECIALTY_PATIENT_PACKS[activeVertical]) {
      return renderSpecialtyLanding(state, Data, Charts, ICONS, renderRealPatientScreen, activeVertical);
    }
    var isLight = s.ui.theme === "light";
    var physioKey = s.ui.landingPhysioMode || "treino";
    var physio = Data.PHYSIO_SIM_MODES[physioKey] || Data.PHYSIO_SIM_MODES.treino;
    var spec = s.ui.landingSpecialty || "cardiologista";
    var rbac = Data.SPECIALTY_RBAC[spec];
    var spMeta = s.specialties[spec];
    var closingRole = s.ui.landingClosingRole || "patient";

    var navHtml =
      '<header class="landing-nav spec-nav" id="landing-nav">' +
        '<div class="landing-nav-inner">' +
          '<button type="button" class="landing-brand" data-action="go-landing">' +
            brandMarkSvg(34) +
            '<span class="landing-brand-title">' + brandWordmarkHtml(s.clinic.name) + '</span>' +
          '</button>' +
          '<nav class="landing-links" aria-label="Navegação da página">' +
            '<a class="landing-link" href="#vida">Vida ativa</a>' +
            '<a class="landing-link" href="#telas">O aplicativo</a>' +
            '<a class="landing-link" href="#nutricao">Nutrição</a>' +
            '<a class="landing-link" href="#profissionais">Médicos</a>' +
          '</nav>' +
          '<div class="landing-nav-actions">' +
            themeSwitchHtml(s.ui.theme) +
            '<button type="button" class="btn btn-primary btn-sm" data-action="go-login">Entrar</button>' +
          '</div>' +
        '</div>' +
        renderVerticalNavBar("b2c", s.ui.theme) +
      '</header>';

    /* ACT 1: FULL-BLEED 100DVH LIVING KINETIC RUNNER HERO + 3-PATH JOURNEY CHOOSER */
    var rawJourney = s.ui.landingJourney || "medico";
    var journey = (rawJourney === "medico" || rawJourney === "profissional" || rawJourney === "sozinho") ? rawJourney : "medico";
    var journeyConfig = {
      medico: {
        label: "Quero acompanhamento médico",
        desc: "Conectamos você a um médico da rede Encorpei (mensal, semestral ou anual) ou integramos o seu médico atual.",
        cta: "Solicitar acompanhamento médico",
        actionAttr: 'data-action="open-connect-pro" data-mode="medico"',
        auxHtml: '<button type="button" class="hero-aux-link" data-action="open-invite-code">Já tenho código do meu médico</button>'
      },
      profissional: {
        label: "Quero ajuda de um profissional",
        desc: "Nutricionista, personal trainer ou fisioterapeuta acompanhando seu cardápio, cargas e evolução mês a mês.",
        cta: "Escolher profissional de saúde",
        actionAttr: 'data-action="open-connect-pro" data-mode="profissional"',
        auxHtml: '<button type="button" class="hero-aux-link" data-action="go-login" data-role="pro">Sou profissional de saúde</button>'
      },
      sozinho: {
        label: "Quero tocar minha vida sozinho",
        desc: "Use o aplicativo completo para você (B2C): academia, pratos por foto, peso, exames e pulseira opcional no seu ritmo.",
        cta: "Começar sozinho no app",
        actionAttr: 'data-action="go-login" data-role="patient"',
        auxHtml: '<a class="hero-aux-link" href="#telas">Ver telas reais do app</a>'
      }
    };
    var activeJourney = journeyConfig[journey];

    var initSlideIdx = engine.heroSlideIdx || 0;
    var initSlideMeta = HERO_SLIDES[initSlideIdx] || HERO_SLIDES[0];
    var heroSlidesHtml = HERO_SLIDES.map(function (sl, idx) {
      return '<img class="hero-cinema-slide ' + (idx === initSlideIdx ? "is-active" : "") + '" src="' + themedAsset(sl.base, s.ui.theme) + '" alt="' + esc(sl.alt) + '" loading="' + (idx === 0 ? "eager" : "eager") + '">';
    }).join("");
    var heroSlideBarsHtml = HERO_SLIDES.map(function (sl, idx) {
      return (
        '<button type="button" role="tab" aria-selected="' + (idx === initSlideIdx ? "true" : "false") + '" class="hero-slide-bar ' + (idx === initSlideIdx ? "is-active" : (idx < initSlideIdx ? "is-done" : "")) + '" data-hero-slide="' + idx + '" title="' + esc(sl.label) + '" aria-label="Ver cena: ' + esc(sl.label) + '">' +
          '<span class="hero-slide-bar-label">' + esc(sl.short) + '</span>' +
          '<span class="hero-slide-bar-track"><span class="hero-slide-bar-fill"></span></span>' +
        '</button>'
      );
    }).join("");

    var heroHtml =
      '<section class="landing-hero-cinema">' +
        '<div id="hero-cinema-slides" class="hero-cinema-slides" aria-live="off">' + heroSlidesHtml + '</div>' +
        '<div id="hero-motion-sheen" class="hero-motion-sheen" aria-hidden="true"></div>' +
        '<canvas id="hero-bio-canvas" class="hero-cinema-canvas" aria-hidden="true"></canvas>' +
        '<div class="hero-cinema-scrim" aria-hidden="true"></div>' +
        '<div class="hero-cinema-inner">' +
          '<div class="hero-cinema-copy">' +
            '<h1 class="hero-cinema-h1">Seja o CEO da sua própria <span class="saude-grad">saúde.</span></h1>' +
            '<p class="hero-cinema-sub">Escolha como você quer começar hoje:</p>' +
            '<div class="hero-path-chooser" role="tablist" aria-label="Como você quer usar a Encorpei Saúde">' +
              '<button type="button" role="tab" aria-selected="' + (journey === "medico" ? "true" : "false") + '" class="hero-path-btn ' + (journey === "medico" ? "is-active" : "") + '" data-action="set-landing-journey" data-value="medico">Quero acompanhamento médico</button>' +
              '<button type="button" role="tab" aria-selected="' + (journey === "profissional" ? "true" : "false") + '" class="hero-path-btn ' + (journey === "profissional" ? "is-active" : "") + '" data-action="set-landing-journey" data-value="profissional">Quero ajuda de um profissional</button>' +
              '<button type="button" role="tab" aria-selected="' + (journey === "sozinho" ? "true" : "false") + '" class="hero-path-btn ' + (journey === "sozinho" ? "is-active" : "") + '" data-action="set-landing-journey" data-value="sozinho">Quero tocar minha vida sozinho</button>' +
            '</div>' +
            '<p class="hero-path-desc">' + esc(activeJourney.desc) + '</p>' +
            '<div class="hero-cinema-cta">' +
              '<button type="button" class="btn btn-primary btn-lg" ' + activeJourney.actionAttr + '>' + esc(activeJourney.cta) + '</button>' +
              activeJourney.auxHtml +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="hero-live-rail">' +
          '<div class="hero-live-rail-inner">' +
            '<div class="hero-live-pulse">' +
              '<span class="live-dot-ring" aria-hidden="true"></span>' +
              '<span id="hero-live-status">' + esc(initSlideMeta.label) + '</span>' +
              '<span class="hero-rail-sep" aria-hidden="true">·</span>' +
              '<strong id="hero-live-bpm" class="tabular">' + initSlideMeta.bpm + ' bpm</strong>' +
            '</div>' +
            '<div id="hero-slide-dots" class="hero-slide-dots" role="tablist" aria-label="Escolher cena esportiva de fundo">' +
              heroSlideBarsHtml +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>';

    /* LIVING KINETIC TELEMETRY RIBBON */
    var marqueeItems = [
      '<strong>Acompanhamento médico</strong> · Mensal, semestral ou anual',
      '<strong>Jovens na academia</strong> · Treinos, cargas e recuperação',
      '<strong>Longevidade 60+</strong> · Força, mobilidade e autonomia',
      '<strong>Nutricionista integrada</strong> · Pratos reais lidos por foto',
      '<strong>Uso livre no app (B2C)</strong> · Toque sua rotina no seu ritmo',
      '<strong>Privacidade LGPD</strong> · Seu médico vê só você'
    ];
    var marqueeTrackHtml = marqueeItems.concat(marqueeItems).map(function (txt) {
      return '<span class="telemetry-item">' + txt + '</span><span class="telemetry-sep" aria-hidden="true"></span>';
    }).join("");
    var marqueeHtml =
      '<div class="telemetry-marquee" aria-label="Destaques vivos do ecossistema Encorpei Saúde">' +
        '<div class="telemetry-track">' + marqueeTrackHtml + '</div>' +
      '</div>';

    /* ACT 2: FULL-BLEED EDGE-TO-EDGE 2x2 ARCHITECTURAL PHOTO MOSAIC (#vida) */
    var lifeScenesHtml =
      '<section class="life-mosaic-band" id="vida" aria-label="Cuidado em cada fase da vida">' +
        '<div class="life-mosaic-head">' +
          '<div class="life-mosaic-head-inner reveal-on-scroll">' +
            '<h2 class="landing-h2">Para cada fase da sua saúde.</h2>' +
            '<p class="strip-header-sub">Dos jovens na academia à longevidade 60+, da comida de verdade aos cuidados médicos especiais.</p>' +
          '</div>' +
        '</div>' +
        '<div class="life-mosaic-grid">' +
          '<article class="life-mosaic-tile reveal-on-scroll">' +
            '<img src="assets/scene-wide-young-gym.jpg" alt="Jovens brasileiros treinando com energia em academia clara e moderna com pulseira inteligente">' +
            '<div class="life-mosaic-scrim" aria-hidden="true"></div>' +
            '<div class="life-mosaic-copy">' +
              '<h3 class="life-mosaic-title">Força e ritmo desde cedo.</h3>' +
              '<p class="life-mosaic-sub">Jovens na academia com treinos estruturados, evolução de cargas e recuperação no pulso.</p>' +
            '</div>' +
          '</article>' +
          '<article class="life-mosaic-tile reveal-on-scroll">' +
            '<img src="assets/scene-wide-seniors-gym.jpg" alt="Casal sênior ativo e sorridente em academia iluminada olhando a pulseira e o celular juntos">' +
            '<div class="life-mosaic-scrim" aria-hidden="true"></div>' +
            '<div class="life-mosaic-copy">' +
              '<h3 class="life-mosaic-title">Envelhecer com força.</h3>' +
              '<p class="life-mosaic-sub">Longevidade 60+ com mobilidade, autonomia e acompanhamento ativo em qualquer idade.</p>' +
            '</div>' +
          '</article>' +
          '<article class="life-mosaic-tile reveal-on-scroll">' +
            '<img src="assets/scene-wide-nutrition.jpg" alt="Mulher em sala clara fotografando seu prato saudável de salmão e abacate à mesa">' +
            '<div class="life-mosaic-scrim" aria-hidden="true"></div>' +
            '<div class="life-mosaic-copy">' +
              '<h3 class="life-mosaic-title">Alimentação real, sem planilhas.</h3>' +
              '<p class="life-mosaic-sub">Sua nutricionista monta o cardápio com pratos de verdade. Você só fotografa.</p>' +
            '</div>' +
          '</article>' +
          '<article class="life-mosaic-tile reveal-on-scroll">' +
            '<img src="assets/scene-wide-doctor.jpg" alt="Médico e paciente sorrindo em consultório claro analisando a evolução de saúde em um tablet">' +
            '<div class="life-mosaic-scrim" aria-hidden="true"></div>' +
            '<div class="life-mosaic-copy">' +
              '<h3 class="life-mosaic-title">Cuidados especiais no seu ritmo.</h3>' +
              '<p class="life-mosaic-sub">Prevenção, exames no alvo e acompanhamento contínuo para condições especiais.</p>' +
            '</div>' +
          '</article>' +
        '</div>' +
      '</section>';

    /* ACT 3: REAL IPHONE 16 PRO RUNNING THE LIVE APP */
    var realPhoneHtml = renderRealPhoneShowcase(s, Data, ICONS, renderRealPatientScreen);

    /* ACT 4: COHESIVE THEME-MATCHED 4-DISH CULINARY GALLERY WITH HOVER OPTICAL SCAN */
    var dishes = [
      {
        img: isLight ? "assets/meal-breakfast-light.jpg" : "assets/meal-breakfast.jpg",
        alt: "Café da manhã com ovos cremosos, abacate, frutas vermelhas e pão artesanal",
        title: "Café da manhã",
        macros: "28g P · 420 kcal"
      },
      {
        img: isLight ? "assets/meal-salmon.jpg" : "assets/meal-salmon-dark.jpg",
        alt: "Almoço executivo com salmão grelhado, batata-doce, aspargos e salada",
        title: "Almoço executivo",
        macros: "48g P · 590 kcal"
      },
      {
        img: isLight ? "assets/meal-bowl-light.jpg" : "assets/meal-bowl.jpg",
        alt: "Lanche pós-treino de iogurte grego com mirtilos, banana, castanhas e chia",
        title: "Lanche pós-treino",
        macros: "26g P · 310 kcal"
      },
      {
        img: isLight ? "assets/meal-chicken.jpg" : "assets/meal-chicken-dark.jpg",
        alt: "Jantar equilibrado com frango grelhado, arroz integral, feijão e brócolis",
        title: "Jantar leve",
        macros: "42g P · 460 kcal"
      }
    ];

    var nutritionHtml =
      '<section class="culinary-editorial-band" id="nutricao">' +
        '<div class="culinary-editorial-inner">' +
          '<div class="culinary-head reveal-on-scroll">' +
            '<h2 class="landing-h2">Pratos reais no cardápio da sua nutricionista.</h2>' +
            '<p class="strip-header-sub">Sugestões práticas para o seu dia, com macros lidos por foto.</p>' +
          '</div>' +
          '<div class="culinary-grid-4">' +
            dishes.map(function (d) {
              return (
                '<article class="culinary-card reveal-on-scroll">' +
                  '<div class="culinary-photo">' +
                    '<img src="' + d.img + '" alt="' + esc(d.alt) + '">' +
                    '<span class="culinary-scan-line" aria-hidden="true"></span>' +
                  '</div>' +
                  '<div class="culinary-meta">' +
                    '<span class="culinary-title">' + esc(d.title) + '</span>' +
                    '<span class="culinary-macros tabular">' + esc(d.macros) + '</span>' +
                  '</div>' +
                '</article>'
              );
            }).join("") +
          '</div>' +
        '</div>' +
      '</section>';

    /* ACT 5: FULL-BLEED EDGE-TO-EDGE CINEMATIC DOCTOR-AT-DESKTOP BAND (IDENTICAL TO RUNNER HERO) + RBAC BAR */
    var doctorDesktopImg = isLight
      ? "assets/doctor-fullbleed-light.jpg"
      : "assets/doctor-fullbleed-dark.jpg";

    var doctorHtml =
      '<section class="doctor-cinema-section" id="profissionais">' +
        '<div class="cinema-full-band doctor-cinema-band">' +
          '<img class="cinema-full-img doctor-cinema-img" src="' + doctorDesktopImg + '" alt="Médico no consultório acompanhando em tempo real a evolução do paciente no computador pela plataforma Encorpei Saúde">' +
          '<div class="cinema-full-scrim" aria-hidden="true"></div>' +
          '<div class="cinema-full-inner">' +
            '<div class="cinema-full-copy reveal-on-scroll">' +
              '<div class="doctor-live-indicator">' +
                '<span class="live-dot-ring" aria-hidden="true"></span>' +
                '<span id="doc-live-sync">Sincronizado agora</span>' +
                '<span class="doctor-wave-bars" aria-hidden="true"><i></i><i></i><i></i><i></i></span>' +
              '</div>' +
              '<h2 class="cinema-full-h2">Seu médico acompanha você em tempo real.</h2>' +
              '<p class="cinema-full-sub">Conecte seu médico atual ou peça acompanhamento com um especialista da rede Encorpei (mensal, semestral ou anual). No computador do consultório, cada profissional vê só a sua carteira.</p>' +
              '<div class="doctor-inline-telemetry">' +
                '<span>Batimentos ao vivo: <strong id="doc-live-bpm" class="tabular">62 bpm</strong></span>' +
                '<span class="hero-rail-sep" aria-hidden="true">·</span>' +
                '<span>Prato IA: <strong>48g P</strong></span>' +
                '<span class="hero-rail-sep" aria-hidden="true">·</span>' +
                '<span>Privacidade LGPD</span>' +
              '</div>' +
              '<div class="doctor-realtime-actions">' +
                '<button type="button" class="btn btn-primary btn-lg" data-action="open-connect-pro" data-mode="medico">Quero acompanhamento médico</button>' +
                '<button type="button" class="btn btn-secondary btn-lg" data-action="go-login" data-role="pro">Entrar no Painel Médico</button>' +
              '</div>' +
              '<button type="button" class="split-text-link" data-action="open-invite-code">Já tenho código do meu médico</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="rbac-full-band" id="especialidades">' +
          '<div class="rbac-full-inner">' +
            '<div class="rbac-full-head">' +
              '<div>' +
                '<h3 class="rbac-full-title">Privacidade por especialidade (LGPD)</h3>' +
                '<p class="rbac-full-sub">' + esc(spMeta.label) + ' · ' + esc(spMeta.doctorName) + ' (' + esc(spMeta.doctorReg) + ')</p>' +
              '</div>' +
              '<div class="segmented" role="group" aria-label="Simular visão por especialidade">' +
                Object.keys(s.specialties).map(function (k) {
                  return '<button type="button" class="segmented-btn ' + (spec === k ? "is-active" : "") + '" data-action="set-landing-specialty" data-value="' + k + '">' + esc(s.specialties[k].label) + '</button>';
                }).join("") +
              '</div>' +
            '</div>' +
            '<div class="rbac-clean-grid">' +
              '<div>' +
                '<div class="rbac-col-heading">Liberado para ' + esc(spMeta.label) + '</div>' +
                '<ul class="rbac-list">' +
                  rbac.allowedTabs.map(function (t) { return '<li><span>' + esc(t.label) + '</span><span class="delta-up">Liberado</span></li>'; }).join("") +
                '</ul>' +
              '</div>' +
              '<div>' +
                '<div class="rbac-col-heading">Ocultado automaticamente pela LGPD</div>' +
                '<ul class="rbac-list">' +
                  rbac.hiddenByLgpd.map(function (item) { return '<li><span>' + esc(item) + '</span><span class="delta-warn">Bloqueado</span></li>'; }).join("") +
                '</ul>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="dual-model-band" id="modelos">' +
          '<div class="dual-model-inner">' +
            '<div class="dual-model-head reveal-on-scroll">' +
              '<span class="dual-model-kicker">DOIS MODELOS DE OPERAÇÃO · B2C E B2B2C</span>' +
              '<h3 class="dual-model-title">Encorpei Saúde para você. White&#8209;Label para a sua clínica.</h3>' +
            '</div>' +
            '<div class="dual-model-grid">' +
              '<article class="dual-model-card reveal-on-scroll">' +
                '<div class="dual-model-chip is-b2c">Encorpei Saúde · B2C (Não White-Label)</div>' +
                '<h4 class="dual-model-card-title">Para quem quer ser o CEO da própria saúde</h4>' +
                '<ul class="dual-model-list">' +
                  '<li>App completo 360º com a marca oficial Encorpei Saúde</li>' +
                  '<li>Modo autônomo ou conectado a um especialista da rede</li>' +
                  '<li>Nutrição IA, Jejum, Fisioterapia, Treinos, Exames e Pulseira opcional</li>' +
                '</ul>' +
                '<div class="dual-model-actions">' +
                  '<button type="button" class="btn btn-primary btn-sm" data-action="start-b2c-login">Começar no Encorpei Saúde</button>' +
                '</div>' +
              '</article>' +
              '<article class="dual-model-card is-wl reveal-on-scroll">' +
                '<div class="dual-model-chip is-wl">White-Label para Clínicas & Médicos</div>' +
                '<h4 class="dual-model-card-title">O nome da sua clínica no app + Painel do Médico</h4>' +
                '<ul class="dual-model-list">' +
                  '<li>Nome, logo própria, cores e link exclusivo da sua clínica</li>' +
                  '<li>Painel do Médico completo com carteira, alertas, ECG, exames e protocolos</li>' +
                  '<li>Opção 100% White-Label ou Co-branded com tecnologia Encorpei</li>' +
                '</ul>' +
                '<div class="dual-model-actions">' +
                  '<button type="button" class="btn btn-primary btn-sm" data-action="open-wl-studio">Configurar White-Label</button>' +
                  '<button type="button" class="btn btn-secondary btn-sm" data-action="go-login" data-role="pro">Entrar no Painel Médico</button>' +
                '</div>' +
              '</article>' +
            '</div>' +
            '<div class="spec-b2c-hub">' +
              '<div class="spec-b2c-hub-head">' +
                '<span class="dual-model-kicker">9 LANDING PAGES DEDICADAS POR ESPECIALIDADE</span>' +
                '<h4 class="dual-model-card-title" style="font-size:1.15rem;">Cada médico com a sua própria página e app focado (mesmo código)</h4>' +
              '</div>' +
              '<div class="spec-hub-grid">' +
                Object.keys(Data.SPECIALTY_PATIENT_PACKS || {}).map(function (sk) {
                  var pk = Data.SPECIALTY_PATIENT_PACKS[sk];
                  var pkCol = resolveLightAccent(pk.accent, isLight);
                  return (
                    '<button type="button" class="spec-hub-card" data-action="go-vertical" data-vertical="' + sk + '">' +
                      '<span class="spec-hub-badge" style="color:' + pkCol + ';border-color:' + pkCol + '66;">' + (pk.hasWearable ? "Com Pulseira H59" : "100% Celular") + '</span>' +
                      '<strong>' + esc(pk.label) + '</strong>' +
                      '<small>' + pk.focusedPages.length + ' abas focadas · /' + esc(pk.slug) + '</small>' +
                    '</button>'
                  );
                }).join("") +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>';

    /* ACT 6: FULL-BLEED EDGE-TO-EDGE PULSEIRA SHOWCASE (IDENTICAL TO RUNNER HERO) + LIVE 60FPS ECG STRIP */
    var physioBpmColor = physio.sensorColor;
    if (isLight) {
      if (physioBpmColor === "#E8CF96" || physioBpmColor === "#D9B46B" || physioBpmColor === "#E6C478") physioBpmColor = "#9E7322";
      else if (physioBpmColor === "#3AD195") physioBpmColor = "#0D7E5F";
      else if (physioBpmColor === "#F06C6C") physioBpmColor = "#B83232";
    }
    var pulseiraFullImg = isLight
      ? "assets/pulseira-fullbleed-light.jpg"
      : "assets/pulseira-fullbleed-dark.jpg";

    var hardwareHtml =
      '<section class="full-bleed-band" id="pulseira">' +
        '<div class="cinema-full-band pulseira-cinema-band">' +
          '<img class="cinema-full-img pulseira-cinema-img" src="' + pulseiraFullImg + '" alt="Pulseira biométrica sem tela Encorpei Saúde ao lado da sua caixa minimalista">' +
          '<div class="cinema-full-scrim" aria-hidden="true"></div>' +
          '<div class="cinema-full-inner">' +
            '<div class="cinema-full-copy reveal-on-scroll">' +
              '<h2 class="cinema-full-h2">Pulseira opcional. Entregue na sua casa.</h2>' +
              '<p class="cinema-full-sub">Use completo só no celular ou peça a pulseira pelo site para sono, batimentos e ECG 24h. Também integra com Apple Health e Garmin.</p>' +
              '<div class="hero-cinema-cta">' +
                '<button type="button" class="btn btn-primary btn-lg" data-action="open-order-band">Pedir minha pulseira</button>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="ecg-full-strip">' +
          '<div class="ecg-full-inner">' +
            '<div class="ecg-strip-head">' +
              '<div class="ecg-strip-readout">' +
                '<span class="ecg-strip-label">Telemetria ao vivo · ' + esc(physio.label) + '</span>' +
                '<span class="ecg-strip-vals tabular">' +
                  '<strong style="color:' + physioBpmColor + ';">' + physio.bpm + ' bpm</strong> · HRV ' + physio.hrv + ' ms · SpO₂ ' + physio.spo2 + '%' +
                '</span>' +
              '</div>' +
              '<div class="segmented" role="group" aria-label="Simular momento fisiológico do dia">' +
                Object.keys(Data.PHYSIO_SIM_MODES).map(function (mk) {
                  return '<button type="button" class="segmented-btn ' + (physioKey === mk ? "is-active" : "") + '" data-action="set-landing-physio" data-value="' + mk + '">' + esc(Data.PHYSIO_SIM_MODES[mk].label) + '</button>';
                }).join("") +
              '</div>' +
            '</div>' +
            '<div class="sim-ecg-wrap"><canvas id="sim-ecg-canvas" class="sim-ecg-canvas" aria-label="Traçado ECG em tempo real"></canvas></div>' +
          '</div>' +
        '</div>' +
      '</section>';

    /* ACT 7: FULL-WIDTH MONUMENTAL CLOSING & CLEAN FOOTER */
    var closingHtml =
      '<section class="closing-full-band">' +
        '<div class="closing-full-inner reveal-on-scroll">' +
          '<span class="cv-auto-wrap"><img class="cv-blend" src="assets/logos/logo-09.jpg" alt="Coroa Vital 360°" width="76" height="76" style="width:76px;height:76px;"></span>' +
          '<h2 class="closing-full-h2">Comece hoje.</h2>' +
          '<div class="segmented" role="group" aria-label="Escolher tipo de acesso">' +
            '<button type="button" class="segmented-btn ' + (closingRole === "patient" ? "is-active" : "") + '" data-action="set-landing-closing-role" data-value="patient">Para você</button>' +
            '<button type="button" class="segmented-btn ' + (closingRole === "pro" ? "is-active" : "") + '" data-action="set-landing-closing-role" data-value="pro">Para médicos e profissionais</button>' +
          '</div>' +
          '<button type="button" class="btn btn-primary btn-lg" data-action="go-login-closing">Continuar para o portal</button>' +
        '</div>' +
      '</section>';

    var footerHtml =
      '<footer class="landing-footer">' +
        '<div style="display:flex;align-items:center;gap:10px;">' + brandMarkSvg(26) + '<span><strong>' + brandWordmarkHtml(s.clinic.name) + '</strong> · LGPD Art. 11 · CFM 2.454/26</span></div>' +
        '<button type="button" class="footer-link-btn" data-action="go-plan">Ver Mapa Executivo e Simulador MRR</button>' +
      '</footer>';

    return navHtml + '<main>' + heroHtml + marqueeHtml + lifeScenesHtml + realPhoneHtml + nutritionHtml + doctorHtml + hardwareHtml + closingHtml + '</main>' + footerHtml;
  }

  /* ==================== PREMIUM DUAL LOGIN PORTAL ==================== */
  function renderLogin(state, Data) {
    var s = state;
    var role = s.ui.loginRole || "patient";
    var spec = s.ui.loginSpecialty || "cardiologista";
    var sp = s.specialties[spec];
    var rbac = Data.SPECIALTY_RBAC[spec];
    var demoP = Data.DEMO_ACCOUNTS.patient;
    var demoPro = Data.DEMO_ACCOUNTS.pro[spec];
    var passType = s.ui.loginShowPassword ? "text" : "password";
    var idx = Data.computeClinicalIndices(s.patient);
    var brand = Data.getActiveBrand ? Data.getActiveBrand(s) : { isWhiteLabel: false, name: s.clinic.name, tagline: "Seja o CEO da sua própria saúde", initials: "ES", logoDataUrl: "", accent: "#E8CF96", showPoweredBy: false };
    var wlShortName = (s.clinic.customBrandName || "Minha Clínica").trim().split(/\s+/).slice(0, 2).join(" ");

    var visualTitle = brand.isWhiteLabel
      ? (role === "patient" ? brand.name + " · Seu acompanhamento 360º." : "Painel do Médico · " + brand.name)
      : (role === "patient" ? "Seu centro de comando pessoal de longevidade." : "Painel Saúde exclusivo para a sua carteira clínica.");
    var visualSub = role === "patient"
      ? (brand.isWhiteLabel
          ? brand.tagline + ". Treinos, nutrição IA, jejum, fisioterapia e exames conectados à equipe de " + brand.name + "."
          : "Organize seus treinos, cardápio da nutricionista, leitura de pratos por foto, evolução corporal e exames no alvo do seu médico.")
      : "Você entrará como " + sp.doctorName + " (" + sp.label + " · " + sp.doctorReg + "). " + rbac.focusSummary;

    var loginFooterText = brand.isWhiteLabel
      ? (brand.showPoweredBy
          ? esc(brand.name) + " · Tecnologia Encorpei Saúde · LGPD Art. 11."
          : "Ambiente exclusivo " + esc(brand.name) + " · LGPD Art. 11 · Auditoria clínica.")
      : "Acesso protegido por criptografia, LGPD Art. 11 e auditoria clínica.";

    var loginBrandLogoHtml = brand.isWhiteLabel
      ? brandMarkForBrand(brand, 68)
      : '<span class="cv-auto-wrap"><img class="cv-blend" src="assets/logos/logo-09.jpg" alt="Coroa Vital 360°" width="70" height="70" style="width:70px;height:70px;"></span>';

    var loginWlSwitchHtml =
      '<div class="login-wl-bar" role="group" aria-label="Alternar modo de marca">' +
        '<button type="button" class="login-wl-pill ' + (!brand.isWhiteLabel ? "is-active" : "") + '" data-action="set-wl-enabled" data-value="0">Encorpei B2C</button>' +
        '<button type="button" class="login-wl-pill ' + (brand.isWhiteLabel ? "is-active" : "") + '" data-action="set-wl-enabled" data-value="1">White-Label: ' + esc(wlShortName) + '</button>' +
      '</div>';

    var visualMetaHtml = role === "patient"
      ? '<div class="login-visual-meta"><div><div class="login-meta-label">Idade biológica atual</div><div class="login-meta-val">' + idx.bioAge + ' anos (' + idx.bioDelta + 'a)</div></div><div><div class="login-meta-label">Privacidade ativa</div><div class="login-meta-val">' + s.patient.careTeam.length + ' especialistas autorizados · LGPD</div></div></div>'
      : '<div class="login-visual-meta"><div><div class="login-meta-label">Conselho e segurança</div><div class="login-meta-val">' + esc(sp.doctorReg) + ' · MFA AAL2</div></div><div><div class="login-meta-label">Escopo RBAC ativo</div><div class="login-meta-val">' + rbac.allowedTabs.length + ' abas clínicas liberadas</div></div></div>';

    var formHtml = "";
    if (role === "patient") {
      formHtml =
        '<form class="login-form" id="login-patient-form">' +
          '<div class="field-group"><label class="field-label" for="login-p-email">E-mail ou CPF</label><input id="login-p-email" name="email" type="text" class="login-input" value="' + esc(demoP.email) + '" autocomplete="username" required></div>' +
          '<div class="field-group"><label class="field-label" for="login-p-pass">Senha</label><div class="login-pass-wrap"><input id="login-p-pass" name="password" type="' + passType + '" class="login-input" value="' + esc(demoP.pass) + '" autocomplete="current-password" required><button type="button" class="login-pass-toggle" data-action="toggle-login-pass">' + (s.ui.loginShowPassword ? "Ocultar" : "Mostrar") + '</button></div></div>' +
          '<label class="check-row hide-mobile" style="margin-top:2px;"><input type="checkbox" class="check-box" id="login-mobile-check" ' + (s.ui.loginStartMobile ? "checked" : "") + '><span class="section-meta">Abrir direto na visualização de Celular</span></label>' +
          '<button type="submit" class="btn btn-primary login-submit-btn">Entrar no App do Paciente</button>' +
        '</form>' +
        '<div class="login-aux-links"><button type="button" class="login-text-btn" data-action="open-invite-code">Primeiro acesso com código do médico</button><button type="button" class="login-text-btn" data-action="open-forgot-pass">Recuperar senha</button></div>';
    } else {
      formHtml =
        '<form class="login-form" id="login-pro-form">' +
          '<div class="field-group"><label class="field-label" for="login-specialty-select">Especialidade e conta clínica</label><select id="login-specialty-select" class="login-input">' +
            Object.keys(s.specialties).map(function (k) {
              var spItem = s.specialties[k];
              return '<option value="' + k + '" ' + (k === spec ? "selected" : "") + '>' + esc(spItem.label) + ' · ' + esc(spItem.doctorName) + ' (' + esc(spItem.doctorReg) + ')</option>';
            }).join("") +
          '</select></div>' +
          '<div class="field-group"><label class="field-label" for="login-pro-email">E-mail profissional</label><input id="login-pro-email" name="email" type="email" class="login-input" value="' + esc(demoPro.email) + '" autocomplete="username" required></div>' +
          '<div class="grid-2"><div class="field-group"><label class="field-label" for="login-pro-reg">Registro profissional</label><input id="login-pro-reg" name="reg" type="text" class="login-input tabular" value="' + esc(demoPro.reg) + '" required></div><div class="field-group"><label class="field-label" for="login-pro-mfa">Código MFA AAL2</label><input id="login-pro-mfa" name="mfa" type="text" class="login-input login-mfa-input" value="' + esc(demoPro.mfa) + '" required></div></div>' +
          '<div class="field-group"><label class="field-label" for="login-pro-pass">Senha clínica</label><div class="login-pass-wrap"><input id="login-pro-pass" name="password" type="' + passType + '" class="login-input" value="' + esc(demoPro.pass || "123456") + '" autocomplete="current-password" required><button type="button" class="login-pass-toggle" data-action="toggle-login-pass">' + (s.ui.loginShowPassword ? "Ocultar" : "Mostrar") + '</button></div></div>' +
          '<label class="check-row hide-mobile" style="margin-top:2px;"><input type="checkbox" class="check-box" id="login-mobile-check" ' + (s.ui.loginStartMobile ? "checked" : "") + '><span class="section-meta">Abrir Painel Saúde no modo Celular</span></label>' +
          '<button type="submit" class="btn btn-primary login-submit-btn">Entrar no Painel Saúde</button>' +
        '</form>' +
        '<div class="login-aux-links"><button type="button" class="login-text-btn" data-action="open-clinic-onboarding">Credenciar minha clínica</button><button type="button" class="login-text-btn" data-action="open-forgot-pass">Recuperar senha</button></div>';
    }

    return (
      '<div class="login-shell">' +
        '<aside class="login-visual">' +
          '<img class="login-visual-img" src="' + themedAsset("assets/login-editorial.jpg", s.ui.theme) + '" alt="Atrium arquitetural Encorpei Saúde">' +
          '<div class="login-visual-scrim" aria-hidden="true"></div>' +
          '<div class="login-visual-top"><button type="button" class="login-back-btn" data-action="go-landing">← Voltar ao site</button><span class="login-visual-brand" style="display:inline-flex;align-items:center;gap:8px;">' + brandMarkForBrand(brand, 26) + '<span>' + brandWordmarkHtml(brand.name) + '</span></span></div>' +
          '<div class="login-visual-bottom"><h2 class="login-visual-title">' + esc(visualTitle) + '</h2><p class="login-visual-sub">' + esc(visualSub) + '</p>' + visualMetaHtml + '</div>' +
        '</aside>' +
        '<main class="login-panel">' +
          '<div class="login-panel-top"><button type="button" class="btn btn-subtle btn-sm login-mobile-back" data-action="go-landing">← Site</button>' + loginWlSwitchHtml + themeSwitchHtml(s.ui.theme) + '</div>' +
          '<div class="login-vault">' +
            '<div class="login-brand-stack">' +
              loginBrandLogoHtml +
              '<h1 class="login-heading" style="text-align:center;">' + brandWordmarkHtml(brand.name) + '</h1>' +
              (brand.isWhiteLabel ? '<p class="wl-login-tagline">' + esc(brand.tagline) + '</p>' : '') +
              '<p class="login-sub" style="text-align:center;">Acesso de teste (Paciente e Profissional): <strong>teste@teste.com.br</strong> · Senha: <strong>123456</strong></p>' +
            '</div>' +
            '<div class="login-role-switch" role="tablist" aria-label="Tipo de acesso">' +
              '<button type="button" role="tab" class="login-role-btn ' + (role === "patient" ? "is-active" : "") + '" aria-selected="' + (role === "patient" ? "true" : "false") + '" data-action="set-login-role" data-value="patient">Acesso do Paciente</button>' +
              '<button type="button" role="tab" class="login-role-btn ' + (role === "pro" ? "is-active" : "") + '" aria-selected="' + (role === "pro" ? "true" : "false") + '" data-action="set-login-role" data-value="pro">Acesso do Profissional</button>' +
            '</div>' +
            formHtml +
          '</div>' +
          '<div class="login-panel-foot">' + loginFooterText + '</div>' +
        '</main>' +
      '</div>'
    );
  }

  function renderPlanStandalone(state, innerPlanHtml) {
    return (
      '<header class="plan-standalone-bar"><div class="plan-standalone-inner"><div style="display:flex;align-items:center;gap:12px;"><button type="button" class="btn btn-subtle btn-sm" data-action="go-landing">← Voltar ao site</button>' + brandMarkSvg(26) + '<strong style="font-family:var(--font-display);font-size:0.95rem;">' + brandWordmarkHtml(state.clinic.name) + ' · Plano Executivo</strong></div><div style="display:flex;align-items:center;gap:10px;">' + themeSwitchHtml(state.ui.theme) + '<button type="button" class="btn btn-primary btn-sm" data-action="go-login">Entrar na plataforma</button></div></div></header>' +
      '<main class="plan-standalone-body">' + innerPlanHtml + '</main>'
    );
  }

  window.EncorpeiPortal = {
    renderLanding: renderLanding,
    renderLogin: renderLogin,
    renderPlanStandalone: renderPlanStandalone,
    startLandingEngine: startLandingEngine,
    stopLandingEngine: stopLandingEngine
  };
})();
