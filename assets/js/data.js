/* ==========================================================================
   Portfolio Data & Bilingual Dictionary — AndersonCSM.github.io v0.7
   Fonte unica de dados alinhada aos 21 repositorios publicos e ao curriculo.
   ========================================================================== */

const EMAIL_SEGMENTS = [
  [97, 110, 100, 101, 114, 115, 111, 110, 99, 97, 114, 108, 111, 115, 55, 57, 57],
  [103, 109, 97, 105, 108, 46, 99, 111, 109]
];

export function getContactEmail() {
  return EMAIL_SEGMENTS.map((codes) => String.fromCharCode(...codes)).join("@");
}

export const PROFILE = {
  callsign: "ANDERSON.CSM",
  name: "Anderson Carlos",
  githubUser: "AndersonCSM",
  githubUrl: "https://github.com/AndersonCSM",
  portfolioRepoUrl: "https://github.com/AndersonCSM/AndersonCSM.github.io",
  linkedinUrl: "https://linkedin.com/in/andersoncarlos-",
  avatarUrl: "",
  location: {
    pt: "Pau dos Ferros, RN — Brasil",
    en: "Pau dos Ferros, RN — Brazil"
  },
  degree: {
    pt: "Engenharia de Computação na UFERSA — Previsão Dez 2027 // Bacharel em Ciência e Tecnologia",
    en: "Computer Engineering Undergraduate at UFERSA — Expected Dec 2027 // B.S. in Science and Technology"
  },
  internship: {
    pt: "Engenharia de Software • Backend e Cloud • Análise de Dados e IA Aplicada • Sistemas Embarcados e Hardware",
    en: "Software Engineering • Backend & Cloud • Data Analytics & Applied AI • Embedded Systems & Hardware"
  },
  cycle: "2026.2 — 2027.1"
};

export const TABS = ["stat", "proj", "stack", "map", "comms"];

export const UI = {
  en: {
    metaTitle: "Anderson Carlos // Computer Engineering Cyberdeck",
    metaDescription: "Interactive portfolio of Anderson Carlos, Computer Engineering undergraduate at UFERSA and B.S. in Science and Technology, featuring Applied AI, Backend & Cloud, Data Analytics, Embedded Systems, and RISC-V Digital Hardware.",
    skipToContent: "Skip to main content",
    boot: {
      header: "PIP-OS // CYBERDECK HANDSHAKE v0.7",
      status: "BOOTING",
      hint: "Click or press Esc to skip",
      skip: "Skip Boot",
      lines: [
        { type: "ok", text: "[OK] Verifying AndersonCSM.github.io v0.7 core" },
        { type: "accent", text: "[SYS] Loading 21 public repositories, career log, and 4 tracks" },
        { type: "ok", text: "[OK] Initializing telemetry diagnostics and V.A.T.S. scanner" },
        { type: "ok", text: "[READY] Interface online." }
      ]
    },
    tabs: {
      stat: "STAT",
      proj: "GIGS",
      stack: "STACK",
      map: "MAP",
      comms: "COMMS"
    },
    controls: {
      langLabel: "Language",
      crtOn: "CRT ON",
      crtOff: "CRT OFF",
      sfxOn: "SFX ON",
      sfxOff: "SFX OFF"
    },
    stat: {
      status: "ONLINE // OPEN TO REMOTE INTERNSHIPS",
      summary: "I engineer end-to-end systems bridging software and cloud backend, data science and applied AI, and embedded and digital hardware — focused on modular architecture, reproducible pipelines, and real-world validation.",
      internshipLabel: "Remote Internship Tracks",
      ctaProjects: "Open Gigs",
      ctaGithub: "GitHub Profile",
      ctaLinkedin: "LinkedIn",
      ctaResume: "Resume PDF",
      metaReposLabel: "Public Repositories",
      metaReposValue: "21 Live on GitHub",
      metaGradLabel: "Education",
      metaGradValue: "UFERSA // B.S. S&T",
      metaLocationLabel: "Location",
      metaLocationValue: "Pau dos Ferros, RN",
      metaLevelLabel: "Class",
      metaLevelValue: "LVL // 2027",
      reelAriaLabel: "Experience and Gigs reel",
      reelModes: {
        experience: "Experience",
        gigs: "Gigs"
      },
      reelPrev: "Previous item",
      reelNext: "Next item",
      expCardHint: "Click to inspect experience details",
      pillarsTitle: "S.P.E.C.I.A.L.",
      pillarsSubtitle: "Engineering Attributes",
      perksTitle: "PERKS // Mindset and Beyond Code",
      expandMore: "Inspect",
      expandLess: "Collapse"
    },
    console: {
      title: "COMPACT TERMINAL",
      badge: "LINK STABLE",
      bootLines: [
        { type: "ok", text: "[OK] AndersonCSM session online inside Cyber-Vault HUD v0.7." },
        { type: "info", text: "[INFO] 6 featured gigs, 15 indexed repos, and full career log ready." },
        { type: "cmd", text: "Select a command below for instant readout." }
      ],
      commands: [
        { id: "whoami", label: "whoami" },
        { id: "gigs", label: "gigs" },
        { id: "career", label: "career" },
        { id: "vats", label: "vats" },
        { id: "contact", label: "contact" },
        { id: "clear", label: "clear" }
      ],
      responses: {
        whoami: [
          "$ whoami --verbose",
          "NAME: Anderson Carlos — Computer Engineering at UFERSA & B.S. in Science and Technology.",
          "LOCATION: Pau dos Ferros, RN — Brazil.",
          "FOCUS: Backend & Cloud, Applied AI & Data, Embedded Systems, and RISC-V Hardware."
        ],
        gigs: [
          "$ ls -la /gigs/featured",
          "[01] neural-networks — PyTorch, Keras, SHAP, Turbofan RUL, CNN, and LSTM",
          "[02] distributed-systems — AWS, REST APIs, microservices, and PostgreSQL",
          "[03] data-science — Pandas, SQL, Power BI, and predictive modeling",
          "[04] control-systems — ESP32, C/C++, PID, and inverted pendulum control",
          "[05] riscv-processor — Verilog, RV32I, FPGA, and testbench verification",
          "[06] file-compression — Lossless C compressor using Huffman trees and MinHeap"
        ],
        career: [
          "$ cat /map/experience.log",
          "2026: Embedded Systems Lab Mentor — UFERSA",
          "2025: Undergraduate Mathematics Mentor — UFERSA",
          "2024–2025: Business & Data Intern — Klok Tech",
          "2023–2024: Undergraduate Researcher & Lab Co-Founder — UFERSA",
          "2022–2023: STEM Outreach Instructor — Robot em Ação, UFERSA"
        ],
        vats: [
          "$ vats --scan engineering-tracks",
          "[AI & DATA]         92% READY — PyTorch, SHAP, Pandas, SQL, Power BI",
          "[BACKEND & CLOUD]   89% READY — AWS, REST APIs, TypeScript, PostgreSQL",
          "[EMBEDDED & EDGE]   84% READY — ESP32, C/C++, PID control, robotics",
          "[DIGITAL HARDWARE]  82% READY — Verilog, RV32I, MIPS, FPGA testbenches",
          "TARGET LOCK: Remote internship track ready for deployment."
        ],
        contact: [
          "$ ping AndersonCSM",
          "GITHUB: https://github.com/AndersonCSM",
          "LINKEDIN: https://linkedin.com/in/andersoncarlos-",
          "EMAIL: {email}"
        ]
      }
    },
    proj: {
      kicker: "Active Contracts",
      title: "Featured Gigs and Public Registry",
      lead: "Click any featured gig card to inspect architecture highlights and open the source repository, or filter and paginate through all additional public GitHub repositories.",
      searchPlaceholder: "Search by stack, topic, or repository...",
      searchLabel: "Search gigs and repositories",
      source: "Repository",
      cardHint: "Click card to inspect",
      statusLive: "Public",
      catalogTitle: "Complete Index of Additional Public Repositories",
      emptyFeatured: "No featured gigs match the active filter.",
      emptyCatalog: "No additional repositories match the current query.",
      pagePrev: "Prev",
      pageNext: "Next",
      pageStatus: "Page {current} of {total}",
      filters: [
        { id: "all", label: "All" },
        { id: "ai-data", label: "AI & Data" },
        { id: "software-cloud", label: "Software & Cloud" },
        { id: "embedded-control", label: "Embedded & Control" },
        { id: "hardware", label: "Digital Hardware" }
      ]
    },
    stack: {
      kicker: "Capability Diagnostics",
      title: "Technical Stack",
      lead: "Filter technologies by engineering domain or search directly. Switch telemetry modes to inspect live signals and click any item to see where it was applied.",
      allLabel: "All",
      searchPlaceholder: "Search by technology, tool, or domain...",
      searchLabel: "Search technical stack",
      emptyStack: "No technologies match the active filter or search.",
      stageAllLabel: "ALL DOMAINS // LIVE TELEMETRY",
      inspectHint: "Inspect usage",
      signalLabels: {
        rv32i: { label: "RV32I DATAPATH", short: "RV32I", desc: "RISC-V processor logical blocks executing stages" },
        pid: { label: "ESP32 PID", short: "PID", desc: "Damped closed-loop step response" },
        ml: { label: "NN LOSS", short: "ML", desc: "Train vs validation loss convergence" },
        data: { label: "DATA // CASHFLOW BI", short: "DATA", desc: "Continuous ACQUIRE -> PROCESS -> SELL cycle synchronized to a live BI cashflow bar chart that drops on acquisition and rises on sale." },
        cloud: { label: "DIST // NETWORK", short: "NET", desc: "Distributed network nodes with live request and response packets" },
        systems: { label: "HUFFMAN // BITS", short: "COMP", desc: "Bitstream compression flow and live compression ratio." }
      },
      modalWhereTitle: "Where It Was Applied",
      modalPurposeTitle: "Engineering Purpose",
      modalReposTitle: "Related Public Repositories"
    },
    map: {
      kicker: "Career & Academic Education",
      title: "Experience, Institutions, and Courses",
      summaryTitle: "Professional Summary",
      experienceTitle: "Experience and Institutions",
      educationTitle: "Academic Education",
      coursesTitle: "Complementary Courses"
    },
    comms: {
      kicker: "Transmission Channel",
      title: "Direct Channels and Printable PDF Resume",
      lead: "Open to remote internships in Software Engineering, Backend & Cloud, Data Analytics & Applied AI, or Embedded Systems & Hardware. Click any card below to copy instantly or print a clean PDF resume in standard format.",
      githubLabel: "GitHub",
      linkedinLabel: "LinkedIn",
      emailLabel: "Direct Email",
      copyHint: "Click card to copy",
      openExternal: "Open link",
      copiedToast: "{label} copied to clipboard.",
      printResume: "Print / Save Resume PDF",
      printHint: "Print mode removes HUD overlays and generates a clean corporate resume sheet."
    },
    modal: {
      closeLabel: "Close dialog",
      highlightsTitle: "Technical Highlights",
      openRepo: "Open Repository on GitHub",
      openMap: "Open Full Career Dossier"
    },
    footer: {
      stamp: "ANDERSON.CSM // PIP-OS v0.7 ON GITHUB PAGES",
      shortcuts: "KEYS: 1-5 TABS // ARROWS NAVIGATE // ESC OR BACK CLOSES MODAL"
    }
  },
  pt: {
    metaTitle: "Anderson Carlos // Cyberdeck de Engenharia de Computação",
    metaDescription: "Portfólio interativo de Anderson Carlos, graduando em Engenharia de Computação na UFERSA e Bacharel em Ciência e Tecnologia, com projetos em IA aplicada, backend e cloud, dados, sistemas embarcados e hardware digital RISC-V.",
    skipToContent: "Ir para o conteúdo principal",
    boot: {
      header: "PIP-OS // CYBERDECK HANDSHAKE v0.7",
      status: "INICIALIZANDO",
      hint: "Clique ou pressione Esc para pular",
      skip: "Pular Boot",
      lines: [
        { type: "ok", text: "[OK] Verificando núcleo AndersonCSM.github.io v0.7" },
        { type: "accent", text: "[SYS] Carregando 21 repositórios públicos, carreira e 4 trilhas" },
        { type: "ok", text: "[OK] Inicializando telemetria e módulo de varredura V.A.T.S." },
        { type: "ok", text: "[READY] Interface pronta para operação." }
      ]
    },
    tabs: {
      stat: "STAT",
      proj: "CONTRATOS",
      stack: "STACK",
      map: "MAP",
      comms: "COMMS"
    },
    controls: {
      langLabel: "Idioma",
      crtOn: "CRT ON",
      crtOff: "CRT OFF",
      sfxOn: "SFX ON",
      sfxOff: "SFX OFF"
    },
    stat: {
      status: "ONLINE // DISPONÍVEL PARA ESTÁGIO REMOTO",
      summary: "Desenvolvo sistemas de ponta a ponta conectando software e backend em nuvem, ciência de dados e IA aplicada, além de sistemas embarcados e hardware digital, com foco em arquitetura modular, pipelines reproduzíveis e validação experimental.",
      internshipLabel: "Trilhas de Estágio Remoto",
      ctaProjects: "Abrir Contratos",
      ctaGithub: "Perfil no GitHub",
      ctaLinkedin: "LinkedIn",
      ctaResume: "Currículo PDF",
      metaReposLabel: "Repositórios Públicos",
      metaReposValue: "21 Ativos no GitHub",
      metaGradLabel: "Formação",
      metaGradValue: "UFERSA // Bach. em C&T",
      metaLocationLabel: "Localização",
      metaLocationValue: "Pau dos Ferros, RN",
      metaLevelLabel: "Turma",
      metaLevelValue: "LVL // 2027",
      reelAriaLabel: "Carretel de experiência e contratos",
      reelModes: {
        experience: "Experiência",
        gigs: "Contratos"
      },
      reelPrev: "Item anterior",
      reelNext: "Próximo item",
      expCardHint: "Clique para inspecionar detalhes da experiência",
      pillarsTitle: "S.P.E.C.I.A.L.",
      pillarsSubtitle: "Atributos de Engenharia",
      perksTitle: "PERKS // Mindset e Além do Código",
      expandMore: "Expandir",
      expandLess: "Recolher"
    },
    console: {
      title: "TERMINAL COMPACTO",
      badge: "LINK ESTÁVEL",
      bootLines: [
        { type: "ok", text: "[OK] Sessão AndersonCSM pronta no visor Cyber-Vault v0.7." },
        { type: "info", text: "[INFO] 6 contratos em destaque, 15 repositórios e log de carreira prontos." },
        { type: "cmd", text: "Selecione um comando abaixo para consulta imediata." }
      ],
      commands: [
        { id: "whoami", label: "whoami" },
        { id: "gigs", label: "contratos" },
        { id: "career", label: "carreira" },
        { id: "vats", label: "vats" },
        { id: "contact", label: "contato" },
        { id: "clear", label: "limpar" }
      ],
      responses: {
        whoami: [
          "$ whoami --verbose",
          "NOME: Anderson Carlos — Engenharia de Computação na UFERSA e Bacharel em C&T.",
          "LOCAL: Pau dos Ferros, RN — Brasil.",
          "FOCO: Backend e Cloud, IA Aplicada e Dados, Sistemas Embarcados e Hardware RISC-V."
        ],
        gigs: [
          "$ ls -la /contratos/destaque",
          "[01] neural-networks — PyTorch, Keras, SHAP, Turbofan RUL, CNN e LSTM",
          "[02] distributed-systems — AWS, APIs REST, microsserviços e PostgreSQL",
          "[03] data-science — Pandas, SQL, Power BI e modelagem preditiva",
          "[04] control-systems — ESP32, C/C++, PID e pêndulo invertido",
          "[05] riscv-processor — Verilog, RV32I, FPGA e testbenches",
          "[06] file-compression — Compressor sem perdas em C com Huffman e MinHeap"
        ],
        career: [
          "$ cat /map/experiencia.log",
          "2026: Monitor de Sistemas Embarcados — UFERSA",
          "2025: Bolsista de Ensino e Mentor em Matemática Básica — UFERSA",
          "2024–2025: Estagiário em Negócios e Dados — Klok Tech",
          "2023–2024: Pesquisador e Co-Fundador — Laboratório de Pesquisa UFERSA",
          "2022–2023: Bolsista de Extensão — Projeto Robot em Ação, UFERSA"
        ],
        vats: [
          "$ vats --scan trilhas-engenharia",
          "[IA E DADOS]        92% PRONTO — PyTorch, SHAP, Pandas, SQL e Power BI",
          "[BACKEND E CLOUD]   89% PRONTO — AWS, APIs REST, TypeScript e PostgreSQL",
          "[EMBARCADOS]        84% PRONTO — ESP32, C/C++, controle PID e robótica",
          "[HARDWARE DIGITAL]  82% PRONTO — Verilog, RV32I, MIPS e testbenches FPGA",
          "ALVO FIXADO: Trilha de estágio remoto pronta para operação."
        ],
        contact: [
          "$ ping AndersonCSM",
          "GITHUB: https://github.com/AndersonCSM",
          "LINKEDIN: https://linkedin.com/in/andersoncarlos-",
          "EMAIL: {email}"
        ]
      }
    },
    proj: {
      kicker: "Contratos Ativos",
      title: "Contratos em Destaque e Catálogo Público",
      lead: "Clique diretamente em qualquer card para inspecionar os detalhes técnicos e acessar o código, ou filtre e navegue por páginas no índice completo dos demais repositórios públicos.",
      searchPlaceholder: "Buscar por stack, tema ou repositório...",
      searchLabel: "Buscar contratos e repositórios",
      source: "Repositório",
      cardHint: "Clique no card para inspecionar",
      statusLive: "Público",
      catalogTitle: "Índice Completo dos Demais Repositórios Públicos",
      emptyFeatured: "Nenhum contrato em destaque corresponde ao filtro atual.",
      emptyCatalog: "Nenhum repositório adicional corresponde à busca atual.",
      pagePrev: "Anterior",
      pageNext: "Próxima",
      pageStatus: "Página {current} de {total}",
      filters: [
        { id: "all", label: "Todos" },
        { id: "ai-data", label: "IA e Dados" },
        { id: "software-cloud", label: "Software e Cloud" },
        { id: "embedded-control", label: "Embarcados e Controle" },
        { id: "hardware", label: "Hardware Digital" }
      ]
    },
    stack: {
      kicker: "Diagnóstico de Capacidades",
      title: "Stack Técnica",
      lead: "Filtre as tecnologias por domínio de engenharia ou busque diretamente. Alterne os modos de telemetria para inspecionar sinais ao vivo e clique em qualquer item para ver onde foi aplicado.",
      allLabel: "Todos",
      searchPlaceholder: "Buscar por tecnologia, ferramenta ou domínio...",
      searchLabel: "Buscar na stack técnica",
      emptyStack: "Nenhuma tecnologia corresponde ao filtro ou busca atual.",
      stageAllLabel: "TODOS OS DOMÍNIOS // TELEMETRIA",
      inspectHint: "Ver uso",
      signalLabels: {
        rv32i: { label: "RV32I DATAPATH", short: "RV32I", desc: "Blocos lógicos do processador RISC-V executando estágios" },
        pid: { label: "ESP32 PID", short: "PID", desc: "Resposta ao degrau subamortecida" },
        ml: { label: "NN LOSS", short: "ML", desc: "Convergência de treino e validação" },
        data: { label: "DADOS // FLUXO BI", short: "DATA", desc: "Ciclo contínuo ACQUIRE -> PROCESS -> SELL sincronizado a um gráfico BI de fluxo de caixa que desce na aquisição e sobe na venda." },
        cloud: { label: "REDE // DISTRIBUÍDA", short: "NET", desc: "Rede distribuída com pacotes de requisição e resposta" },
        systems: { label: "HUFFMAN // BITS", short: "COMP", desc: "Fluxo de compressão bit a bit e taxa de redução em tempo real." }
      },
      modalWhereTitle: "Onde Foi Aplicada",
      modalPurposeTitle: "Finalidade de Engenharia",
      modalReposTitle: "Repositórios Públicos Relacionados"
    },
    map: {
      kicker: "Carreira e Formação Acadêmica",
      title: "Experiência, Instituições e Cursos",
      summaryTitle: "Resumo Profissional",
      experienceTitle: "Experiência e Instituições",
      educationTitle: "Formação Acadêmica",
      coursesTitle: "Cursos Complementares"
    },
    comms: {
      kicker: "Canal de Transmissão",
      title: "Canais Diretos e Currículo em PDF",
      lead: "Disponível para estágios remotos em Engenharia de Software, Backend e Cloud, Dados e IA Aplicada ou Sistemas Embarcados e Hardware. Clique em qualquer card para copiar imediatamente ou gere o PDF no padrão do currículo.",
      githubLabel: "GitHub",
      linkedinLabel: "LinkedIn",
      emailLabel: "E-mail Direto",
      copyHint: "Clique no card para copiar",
      openExternal: "Abrir link",
      copiedToast: "{label} copiado para a área de transferência.",
      printResume: "Gerar Currículo em PDF",
      printHint: "O modo de impressão remove a interface HUD e gera uma folha limpa no padrão de currículo."
    },
    modal: {
      closeLabel: "Fechar janela",
      highlightsTitle: "Destaques Técnicos",
      openRepo: "Abrir Repositório no GitHub",
      openMap: "Abrir Dossiê Completo"
    },
    footer: {
      stamp: "ANDERSON.CSM // PIP-OS v0.7 EM GITHUB PAGES",
      shortcuts: "ATALHOS: 1-5 ABAS // SETAS NAVEGAM // ESC OU VOLTAR FECHA MODAL"
    }
  }
};

export const PILLARS = [
  {
    code: "ATTR-01 // AI & DATA",
    iconKey: "ai-data",
    rating: 9,
    title: { pt: "IA Aplicada e Dados", en: "Applied AI and Data" },
    description: {
      pt: "Redes neurais em PyTorch e Keras, explicabilidade com SHAP, pipelines de dados em Pandas, SQL e painéis em Power BI.",
      en: "Deep learning in PyTorch and Keras, SHAP explainability, Pandas and SQL pipelines, and Power BI dashboards."
    },
    expanded: {
      details: {
        pt: "Experiência prática desde saneamento e modelagem SQL na Klok Tech até pesquisa científica com monitoramento de CO2 e modelos profundos com explicabilidade SHAP.",
        en: "Hands-on experience spanning SQL analytics and BI at Klok Tech, CO2 research dashboards at UFERSA, and explainable deep learning models."
      },
      highlights: {
        pt: [
          "Manutenção preditiva de turbinas no dataset NASA N-CMAPSS com SHAP",
          "Consultas SQL em PostgreSQL e dashboards gerenciais em Power BI",
          "Séries temporais com LSTM e classificação visual foliar com CNN"
        ],
        en: [
          "Turbofan remaining useful life modeling on NASA N-CMAPSS with SHAP",
          "PostgreSQL SQL pipelines supporting BI metrics and business decisions",
          "LSTM time-series forecasting and CNN plant pathology classification"
        ]
      },
      repos: [
        { name: "neural-networks", url: "https://github.com/AndersonCSM/neural-networks" },
        { name: "data-science", url: "https://github.com/AndersonCSM/data-science" }
      ]
    }
  },
  {
    code: "ATTR-02 // CLOUD",
    iconKey: "cloud",
    rating: 9,
    title: { pt: "Backend e Nuvem", en: "Backend and Cloud" },
    description: {
      pt: "Arquiteturas distribuídas na AWS, APIs REST, microsserviços, persistência relacional em PostgreSQL e clientes web.",
      en: "Distributed AWS architectures, REST APIs, microservices, PostgreSQL persistence, and full-stack clients."
    },
    expanded: {
      details: {
        pt: "Foco em serviços desacoplados com contratos claros, persistência relacional consistente e automação de ambientes Linux voltados a produção e reprodutibilidade.",
        en: "Focused on decoupled services with clear contracts, consistent relational persistence, and automated Linux workflows built for reproducibility."
      },
      highlights: {
        pt: [
          "Integrações em nuvem AWS com mensageria e APIs REST autenticadas",
          "Sistemas orientados a objetos e padrão DAO em Java e TypeScript",
          "Automação via Shell, Docker, Git e publicação estática zero-build"
        ],
        en: [
          "AWS cloud integrations combining messaging queues and authenticated REST APIs",
          "Object-oriented backend design and DAO persistence in Java and TypeScript",
          "Shell, Docker, Git automation and zero-build static deployment"
        ]
      },
      repos: [
        { name: "distributed-systems", url: "https://github.com/AndersonCSM/distributed-systems" },
        { name: "java-development", url: "https://github.com/AndersonCSM/java-development" }
      ]
    }
  },
  {
    code: "ATTR-03 // EDGE",
    iconKey: "edge",
    rating: 8,
    title: { pt: "Embarcados e Controle", en: "Embedded and Control" },
    description: {
      pt: "Firmware em C e C++ no ESP32, controle PID em tempo real, robótica autônoma e telemetria integrada via web.",
      en: "C and C++ firmware on ESP32, real-time PID control, autonomous robotics, and web-connected telemetry."
    },
    expanded: {
      details: {
        pt: "Atuação como monitor de Sistemas Embarcados na UFERSA e ex-bolsista de extensão no Projeto Robot em Ação, unindo bancada física, firmware e ensino prático.",
        en: "Served as Embedded Systems lab mentor at UFERSA and STEM outreach instructor in the Robot em Ação project, combining physical hardware, firmware, and hands-on mentoring."
      },
      highlights: {
        pt: [
          "Malha de controle PID em C/C++ estabilizando pêndulo invertido com ESP32",
          "Acompanhamento de 2 semestres depurando microcontroladores e periféricos",
          "Oficinas práticas de eletrônica, lógica de programação e robótica"
        ],
        en: [
          "Closed-loop C/C++ PID control stabilizing an ESP32 inverted pendulum",
          "Two semesters guiding microcontroller architecture and peripheral debugging",
          "Hands-on workshops covering electronics, programming logic, and robotics"
        ]
      },
      repos: [
        { name: "control-systems", url: "https://github.com/AndersonCSM/control-systems" },
        { name: "embedded-systems", url: "https://github.com/AndersonCSM/embedded-systems" }
      ]
    }
  },
  {
    code: "ATTR-04 // SILICON",
    iconKey: "silicon",
    rating: 8,
    title: { pt: "Hardware Digital", en: "Digital Hardware" },
    description: {
      pt: "Processadores RISC-V RV32I e MIPS 32 bits em Verilog e SystemVerilog, módulos FPGA e verificação por testbenches.",
      en: "32-bit RISC-V RV32I and MIPS processors in Verilog and SystemVerilog, FPGA modules, and testbench verification."
    },
    expanded: {
      details: {
        pt: "Domínio da pilha de computação desde portas lógicas e máquinas de estados até o projeto completo de datapath e unidade de controle de processadores de 32 bits.",
        en: "End-to-end command of digital hardware from combinational logic and finite state machines to complete 32-bit processor datapath and control unit design."
      },
      highlights: {
        pt: [
          "Processador RV32I modular com ULA, banco de registradores e memória",
          "Datapath MIPS 32 bits e bibliotecas HDL reutilizáveis voltadas a FPGA",
          "Verificação funcional com testbenches automatizados e análise de waveforms"
        ],
        en: [
          "Modular RV32I processor with ALU, register file, and memory interface",
          "32-bit MIPS datapath and reusable HDL modules targeting FPGA synthesis",
          "Functional verification powered by automated testbenches and waveforms"
        ]
      },
      repos: [
        { name: "riscv-processor", url: "https://github.com/AndersonCSM/riscv-processor" },
        { name: "mips-processor", url: "https://github.com/AndersonCSM/mips-processor" }
      ]
    }
  }
];

export const PERKS = [
  {
    id: "perk-engineering",
    tag: { pt: "PERK-01 // ENGENHARIA", en: "PERK-01 // ENGINEERING" },
    iconKey: "modular",
    title: { pt: "Arquitetura Modular e Reprodutível", en: "Modular and Reproducible Architecture" },
    description: {
      pt: "Documentação versionada, experimentos replicáveis e validação completa da simulação até a implantação real.",
      en: "Versioned documentation, repeatable experiments, and end-to-end validation from simulation to deployment."
    },
    expanded: {
      details: {
        pt: "Cada projeto é estruturado para facilitar leitura, manutenção e verificação independente, reduzindo dívida técnica desde os primeiros protótipos.",
        en: "Every project is structured for readability, maintainability, and independent verification, limiting technical debt from early prototypes onward."
      },
      highlights: {
        pt: [
          "Separação clara entre dados, lógica de interface e camada visual neste portfólio",
          "Pipelines científicos e experimentos documentados para reexecução fiel",
          "Testes automatizados de consistência antes de cada publicação"
        ],
        en: [
          "Clean separation of data, UI components, and presentation in this portfolio",
          "Reproducible scientific pipelines and structured experimental logs",
          "Automated consistency checks prior to every release"
        ]
      }
    }
  },
  {
    id: "perk-scifi",
    tag: { pt: "PERK-02 // SCI-FI", en: "PERK-02 // SCI-FI" },
    iconKey: "scifi",
    title: { pt: "Leitor de Ficção Científica", en: "Sci-Fi Reader" },
    description: {
      pt: "Inspirado por clássicos como O Guia do Mochileiro das Galáxias — curiosidade sistêmica e bom humor diante de problemas complexos.",
      en: "Inspired by classics like The Hitchhiker's Guide to the Galaxy — systems curiosity with calm under complexity."
    },
    expanded: {
      details: {
        pt: "A leitura de ficção científica estimula pensamento por primeiros princípios, imaginação técnica e serenidade ao investigar cenários ambíguos.",
        en: "Science fiction encourages first-principles thinking, technical imagination, and steady focus when investigating ambiguous engineering problems."
      },
      highlights: {
        pt: [
          "Interesse natural por interfaces homem-máquina inspiradas em clássicos retrofuturistas",
          "Abertura constante para explorar novas linguagens e arquiteturas",
          "Comunicação leve e direta mesmo ao tratar de sistemas complexos"
        ],
        en: [
          "Strong affinity for retrofuturistic human-machine interface craft",
          "Curiosity to explore unfamiliar languages, architectures, and tools",
          "Clear, calm communication even when tackling intricate systems"
        ]
      }
    }
  },
  {
    id: "perk-strategy",
    tag: { pt: "PERK-03 // ESTRATÉGIA", en: "PERK-03 // STRATEGY" },
    iconKey: "strategy",
    title: { pt: "Gestão de Recursos e Estratégia", en: "Strategy and Resource Management" },
    description: {
      pt: "Fã de Age of Empires II, Cities: Skylines e Against the Storm — otimização de gargalos, trade-offs e planejamento sob restrições.",
      en: "Strategy enthusiast drawn to Age of Empires II, Cities: Skylines, and Against the Storm — focused on bottleneck optimization and planning under constraints."
    },
    expanded: {
      details: {
        pt: "Jogos de estratégia reforçam análise de fluxo, priorização sob escassez e avaliação contínua de custo versus benefício em decisões de engenharia.",
        en: "Strategy games sharpen flow analysis, prioritization under scarcity, and continuous cost-benefit thinking across engineering decisions."
      },
      highlights: {
        pt: [
          "Atenção prática a gargalos de memória, latência e simplicidade arquitetural",
          "Planejamento iterativo priorizando entregas com maior impacto real",
          "Equilíbrio entre experimentação técnica e confiabilidade de entrega"
        ],
        en: [
          "Practical focus on memory budgets, latency, and architectural simplicity",
          "Iterative planning prioritizing high-impact working deliverables",
          "Balanced trade-offs between experimentation and delivery reliability"
        ]
      }
    }
  }
];

// Ordered by recency via updatedAt (YYYY-MM) with featuredRank as tie-breaker.
export const FEATURED_PROJECTS = [
  {
    id: "GIG-01",
    updatedAt: "2026-12",
    featuredRank: 1,
    iconKey: "neural-networks",
    category: "ai-data",
    signalMode: "ml",
    track: { pt: "IA Aplicada / ML", en: "Applied AI / ML" },
    repoUrl: "https://github.com/AndersonCSM/neural-networks",
    title: { pt: "Neural Networks", en: "Neural Networks" },
    summary: {
      pt: "Pipelines de deep learning cobrindo manutenção preditiva de turbinas com explicabilidade SHAP, classificação de patologias em plantas com CNN e séries temporais com LSTM.",
      en: "Deep learning pipelines spanning turbofan RUL predictive maintenance with SHAP explainability, CNN plant pathology classification, and LSTM financial forecasting."
    },
    highlights: {
      pt: [
        "Estimativa de vida útil remanescente em turbinas no dataset NASA N-CMAPSS com explicabilidade SHAP",
        "Classificação visual de doenças foliares utilizando Redes Neurais Convolucionais",
        "Previsão de séries temporais financeiras com arquiteturas recorrentes LSTM"
      ],
      en: [
        "Turbofan remaining useful life prediction on NASA N-CMAPSS with SHAP explainability",
        "Plant pathology image classification built with Convolutional Neural Networks",
        "Financial time-series forecasting using recurrent LSTM architectures"
      ]
    },
    tags: ["Python", "PyTorch", "Keras", "SHAP", "CNN", "LSTM"]
  },
  {
    id: "GIG-02",
    updatedAt: "2026-12",
    featuredRank: 2,
    iconKey: "distributed-systems",
    category: "software-cloud",
    signalMode: "cloud",
    track: { pt: "Backend e Cloud", en: "Backend & Cloud" },
    repoUrl: "https://github.com/AndersonCSM/distributed-systems",
    title: { pt: "Distributed Systems", en: "Distributed Systems" },
    summary: {
      pt: "Arquiteturas progressivas em nuvem na AWS integrando APIs REST, microsserviços, autenticação, persistência relacional e clientes full-stack.",
      en: "Progressive cloud architectures on AWS integrating REST APIs, microservices, authentication, relational persistence, and full-stack clients."
    },
    highlights: {
      pt: [
        "Serviços distribuídos com mensageria e integrações serverless na AWS",
        "APIs REST estruturadas com autenticação e persistência em PostgreSQL",
        "Projetos práticos cobrindo desde monitoramento em tempo real até serviços web escaláveis"
      ],
      en: [
        "Distributed services leveraging messaging queues and serverless AWS integrations",
        "Structured REST APIs with authentication and PostgreSQL relational storage",
        "Applied projects ranging from real-time monitoring to scalable web services"
      ]
    },
    tags: ["TypeScript", "AWS", "REST APIs", "PostgreSQL", "Microservices"]
  },
  {
    id: "GIG-03",
    updatedAt: "2026-12",
    featuredRank: 3,
    iconKey: "data-science",
    category: "ai-data",
    signalMode: "data",
    track: { pt: "Análise de Dados / BI", en: "Data Analytics / BI" },
    repoUrl: "https://github.com/AndersonCSM/data-science",
    title: { pt: "Data Science", en: "Data Science" },
    summary: {
      pt: "Fluxos completos de análise exploratória, limpeza e validação de dados, dashboards interativos e modelagem estatística preditiva.",
      en: "End-to-end exploratory data analysis, data cleaning and validation pipelines, interactive dashboards, and statistical predictive modeling."
    },
    highlights: {
      pt: [
        "Pipelines de saneamento, transformação e auditoria de qualidade de dados em Python e Pandas",
        "Consultas estruturadas em SQL integradas a painéis visuais em Power BI",
        "Modelagem estatística e validação cruzada orientada a tomada de decisão"
      ],
      en: [
        "Data cleaning, feature transformation, and validation pipelines in Python and Pandas",
        "Structured SQL querying paired with interactive Power BI dashboards",
        "Statistical predictive modeling and cross-validation for decision support"
      ]
    },
    tags: ["Python", "Pandas", "SQL", "Power BI", "Statistics"]
  },
  {
    id: "GIG-04",
    updatedAt: "2026-12",
    featuredRank: 4,
    iconKey: "control-systems",
    category: "embedded-control",
    signalMode: "pid",
    track: { pt: "Embarcados e Controle", en: "Embedded & Control" },
    repoUrl: "https://github.com/AndersonCSM/control-systems",
    title: { pt: "Control Systems", en: "Control Systems" },
    summary: {
      pt: "Modelagem matemática, análise de lugar das raízes, síntese de controladores PID e estabilização experimental de pêndulo invertido com firmware embarcado e telemetria web.",
      en: "Mathematical modeling, root locus analysis, PID controller synthesis, and experimental inverted pendulum stabilization with embedded firmware and web telemetry."
    },
    highlights: {
      pt: [
        "Modelagem de sistemas dinâmicos e projeto de controladores clássicos e digitais",
        "Implementação embarcada de malha PID em C e C++ rodando em ESP32",
        "Interface de telemetria web para acompanhamento experimental em tempo real"
      ],
      en: [
        "Dynamic system modeling alongside classical and digital controller synthesis",
        "Embedded PID control loop written in C and C++ targeting ESP32 hardware",
        "Web telemetry interface for live experimental response inspection"
      ]
    },
    tags: ["C/C++", "ESP32", "PID", "Control Theory", "Telemetry"]
  },
  {
    id: "GIG-05",
    updatedAt: "2026-12",
    featuredRank: 5,
    iconKey: "riscv-processor",
    category: "hardware",
    signalMode: "rv32i",
    track: { pt: "Hardware Digital", en: "Digital Hardware" },
    repoUrl: "https://github.com/AndersonCSM/riscv-processor",
    title: { pt: "RISC-V Processor", en: "RISC-V Processor" },
    summary: {
      pt: "Arquitetura modular de processador RV32I de 32 bits em Verilog com ULA, unidade de controle, banco de registradores, datapath integrado e verificação por simulação.",
      en: "Modular 32-bit RV32I processor architecture in Verilog featuring ALU, control unit, register file, datapath integration, and simulation verification."
    },
    highlights: {
      pt: [
        "Design RTL modular do conjunto de instruções RV32I voltado a síntese em FPGA",
        "Integração completa de ULA, banco de registradores, memória e unidade de controle",
        "Verificação funcional baseada em testbenches automatizados e análise de waveforms"
      ],
      en: [
        "Modular RV32I RTL design structured for simulation and FPGA synthesis",
        "Full integration of ALU, register file, memory interface, and control unit",
        "Functional verification driven by automated testbenches and waveform inspection"
      ]
    },
    tags: ["Verilog", "RISC-V", "RV32I", "FPGA", "Testbenches"]
  },
  {
    id: "GIG-06",
    updatedAt: "2026-12",
    featuredRank: 6,
    iconKey: "file-compression",
    category: "software-cloud",
    signalMode: "systems",
    track: { pt: "Sistemas e Algoritmos", en: "Systems & Algorithms" },
    repoUrl: "https://github.com/AndersonCSM/file-compression",
    title: { pt: "File Compression", en: "File Compression" },
    summary: {
      pt: "Compressor e descompressor sem perdas em linha de comando escrito do zero em C com MinHeap, árvores de codificação de Huffman e serialização binária bit a bit.",
      en: "Lossless command-line file compressor and decompressor built from scratch in C using MinHeap, Huffman coding trees, and bit-level binary serialization."
    },
    highlights: {
      pt: [
        "Implementação manual de fila de prioridade MinHeap e árvore de Huffman sem bibliotecas externas",
        "Empacotamento e leitura bit a bit garantindo reconstrução fiel do arquivo original",
        "Interface CLI em C com gestão explícita de memória e validação de integridade"
      ],
      en: [
        "Handcrafted MinHeap priority queue and Huffman coding tree with zero external dependencies",
        "Bit-level binary serialization and decoding preserving exact file integrity",
        "Command-line C implementation with explicit memory management"
      ]
    },
    tags: ["C", "Huffman", "MinHeap", "Bitwise I/O", "CLI"]
  }
];

export const REPO_INDEX = [
  {
    name: "intelligent-systems",
    category: "ai-data",
    lang: "Python / Jupyter",
    url: "https://github.com/AndersonCSM/intelligent-systems",
    desc: {
      pt: "Algoritmos de busca, lógica fuzzy, sistemas de raciocínio e aprendizado de máquina clássico.",
      en: "Search algorithms, fuzzy logic, reasoning systems, and classical machine learning."
    }
  },
  {
    name: "numerical-methods",
    category: "ai-data",
    lang: "Python",
    url: "https://github.com/AndersonCSM/numerical-methods",
    desc: {
      pt: "Busca de raízes, interpolação, sistemas lineares e integração numérica para computação científica.",
      en: "Root-finding, interpolation, linear solvers, and numerical integration for scientific computing."
    }
  },
  {
    name: "schedule-manager",
    category: "software-cloud",
    lang: "Python / Jupyter",
    url: "https://github.com/AndersonCSM/schedule-manager",
    desc: {
      pt: "Ferramenta para planejamento, organização e otimização de grades curriculares acadêmicas.",
      en: "Tool for planning, organizing, and optimizing academic course schedules across constraints."
    }
  },
  {
    name: "useful-linux",
    category: "software-cloud",
    lang: "Shell",
    url: "https://github.com/AndersonCSM/useful-linux",
    desc: {
      pt: "Utilitários, scripts Shell e ferramentas de automação de fluxo de trabalho em sistemas Linux.",
      en: "Shell utilities, scripts, and workflow automation tools for Linux environments."
    }
  },
  {
    name: "python-development",
    category: "software-cloud",
    lang: "Python",
    url: "https://github.com/AndersonCSM/python-development",
    desc: {
      pt: "Paradigmas em Python, automação e projetos estruturados de engenharia de software.",
      en: "Python paradigms, automation scripts, and structured software engineering projects."
    }
  },
  {
    name: "java-development",
    category: "software-cloud",
    lang: "Java",
    url: "https://github.com/AndersonCSM/java-development",
    desc: {
      pt: "Design orientado a objetos, padrão DAO de persistência e sistemas backend em Java.",
      en: "Object-oriented design, DAO persistence patterns, and backend systems in Java."
    }
  },
  {
    name: "c-development",
    category: "software-cloud",
    lang: "C",
    url: "https://github.com/AndersonCSM/c-development",
    desc: {
      pt: "Gestão de memória em baixo nível, ponteiros, algoritmos clássicos e estruturas de dados em C.",
      en: "Low-level memory management, pointers, classic algorithms, and data structures in C."
    }
  },
  {
    name: "web-development",
    category: "software-cloud",
    lang: "HTML / CSS / JS",
    url: "https://github.com/AndersonCSM/web-development",
    desc: {
      pt: "Interfaces web modernas, integração cliente-servidor e práticas de aplicações full-stack.",
      en: "Modern web interfaces, client-server integration, and full-stack application practices."
    }
  },
  {
    name: "swift-ui",
    category: "software-cloud",
    lang: "SwiftUI",
    url: "https://github.com/AndersonCSM/swift-ui",
    desc: {
      pt: "Estudos de interfaces declarativas, componentes e experimentos de aplicativos com SwiftUI.",
      en: "Declarative UI components and native application experiments built with SwiftUI."
    }
  },
  {
    name: "dio-trainings",
    category: "software-cloud",
    lang: "Linux / Cloud",
    url: "https://github.com/AndersonCSM/dio-trainings",
    desc: {
      pt: "Laboratórios práticos e desafios cobrindo Linux, Docker, Git, Cloud e trilhas de backend.",
      en: "Practical labs and coding challenges covering Linux, Docker, Git, Cloud, and backend tracks."
    }
  },
  {
    name: "embedded-systems",
    category: "embedded-control",
    lang: "Python / C",
    url: "https://github.com/AndersonCSM/embedded-systems",
    desc: {
      pt: "Firmware para microcontroladores, interfaceamento de sensores e protocolos de telemetria.",
      en: "Microcontroller firmware, sensor interfacing, hardware integration, and telemetry protocols."
    }
  },
  {
    name: "introduction-robotics",
    category: "embedded-control",
    lang: "C++",
    url: "https://github.com/AndersonCSM/introduction-robotics",
    desc: {
      pt: "Cinemática, simulação física e experimentos de navegação autônoma em robótica.",
      en: "Kinematics, physics simulation environments, and autonomous navigation experiments."
    }
  },
  {
    name: "mips-processor",
    category: "hardware",
    lang: "Verilog",
    url: "https://github.com/AndersonCSM/mips-processor",
    desc: {
      pt: "Datapath de processador MIPS de 32 bits, unidade de controle e verificação de hardware.",
      en: "32-bit MIPS processor datapath, control unit design, and hardware verification."
    }
  },
  {
    name: "hdl-projects",
    category: "hardware",
    lang: "Verilog",
    url: "https://github.com/AndersonCSM/hdl-projects",
    desc: {
      pt: "Módulos digitais reutilizáveis, máquinas de estados finitos e projetos de síntese FPGA em HDL.",
      en: "Reusable digital modules, finite state machines, and FPGA synthesis projects in HDL."
    }
  },
  {
    name: "digital-circuits",
    category: "hardware",
    lang: "SystemVerilog",
    url: "https://github.com/AndersonCSM/digital-circuits",
    desc: {
      pt: "Projeto de lógica combinacional e sequencial e práticas de verificação em circuitos digitais.",
      en: "Combinational and sequential logic design and hardware verification practices."
    }
  }
];

export const STACK_GROUPS = [
  {
    code: "SYS-LANG",
    signalModes: ["systems"],
    shortTitle: { pt: "Linguagens e HDL", en: "Languages & HDL" },
    title: { pt: "Linguagens e HDL", en: "Languages and HDL" },
    items: [
      {
        id: "lang-python-c-cpp",
        name: { pt: "Python / C / C++", en: "Python / C / C++" },
        level: { pt: "Core", en: "Core" },
        details: {
          whereUsed: {
            pt: "Laboratório de Pesquisa da UFERSA, monitoria de Sistemas Embarcados, compressor Huffman em C, projetos de controle PID no ESP32 e pipelines de ciência de dados e IA.",
            en: "UFERSA Research Lab, Embedded Systems lab mentoring, C Huffman compressor, ESP32 PID control firmware, and data science and AI pipelines."
          },
          purpose: {
            pt: "Resolver desde algoritmos de baixo nível com gestão explícita de memória e firmware de tempo real até computação científica, automação e treinamento de redes neurais.",
            en: "Cover low-level memory-managed algorithms and real-time firmware through scientific computing, automation, and neural network training."
          },
          repos: [
            { name: "file-compression", url: "https://github.com/AndersonCSM/file-compression" },
            { name: "python-development", url: "https://github.com/AndersonCSM/python-development" },
            { name: "c-development", url: "https://github.com/AndersonCSM/c-development" }
          ]
        }
      },
      {
        id: "lang-java-ts-sql",
        name: { pt: "Java / TypeScript / SQL", en: "Java / TypeScript / SQL" },
        level: { pt: "Core", en: "Core" },
        details: {
          whereUsed: {
            pt: "Estágio em Negócios e Dados na Klok Tech com SQL em PostgreSQL, sistemas distribuídos na AWS em TypeScript e disciplinas de engenharia de software com Java.",
            en: "Business & Data Internship at Klok Tech using SQL on PostgreSQL, AWS distributed systems in TypeScript, and Java software engineering coursework."
          },
          purpose: {
            pt: "Construir APIs REST, serviços backend orientados a objetos, integrações em nuvem e consultas analíticas para indicadores estratégicos de negócio.",
            en: "Build REST APIs, object-oriented backend services, cloud integrations, and analytical queries supporting business decisions."
          },
          repos: [
            { name: "distributed-systems", url: "https://github.com/AndersonCSM/distributed-systems" },
            { name: "java-development", url: "https://github.com/AndersonCSM/java-development" },
            { name: "data-science", url: "https://github.com/AndersonCSM/data-science" }
          ]
        }
      },
      {
        id: "lang-verilog-sv",
        name: { pt: "Verilog / SystemVerilog", en: "Verilog / SystemVerilog" },
        level: { pt: "Ativo", en: "Active" },
        details: {
          whereUsed: {
            pt: "Disciplinas e projetos de arquitetura de computadores na UFERSA incluindo processadores RISC-V RV32I, MIPS 32 bits, máquinas de estados e circuitos digitais.",
            en: "Computer architecture projects at UFERSA including 32-bit RISC-V RV32I, MIPS processors, finite state machines, and digital circuits."
          },
          purpose: {
            pt: "Modelar datapaths digitais modulares em nível RTL, sintetizar módulos voltados a FPGA e validar comportamento via testbenches e análise de waveforms.",
            en: "Model modular RTL digital datapaths, target FPGA synthesis, and verify hardware correctness with testbenches and waveform inspection."
          },
          repos: [
            { name: "riscv-processor", url: "https://github.com/AndersonCSM/riscv-processor" },
            { name: "mips-processor", url: "https://github.com/AndersonCSM/mips-processor" },
            { name: "digital-circuits", url: "https://github.com/AndersonCSM/digital-circuits" }
          ]
        }
      },
      {
        id: "lang-go-rust",
        name: { pt: "Go / Rust / Shell", en: "Go / Rust / Shell" },
        level: { pt: "Em evolução", en: "Growing" },
        details: {
          whereUsed: {
            pt: "Automação de ambiente Linux em scripts Shell e estudos práticos contínuos em sistemas concorrentes e ferramentas CLI de alto desempenho.",
            en: "Linux workflow automation via Shell scripts and ongoing practical studies in concurrent systems and high-performance CLI tooling."
          },
          purpose: {
            pt: "Automatizar tarefas repetitivas de engenharia em sistemas Unix e ampliar repertório em serviços concorrentes seguros e eficientes.",
            en: "Automate repetitive Unix engineering tasks and expand systems programming capability for safe concurrent services."
          },
          repos: [
            { name: "useful-linux", url: "https://github.com/AndersonCSM/useful-linux" },
            { name: "dio-trainings", url: "https://github.com/AndersonCSM/dio-trainings" }
          ]
        }
      }
    ]
  },
  {
    code: "SYS-AI",
    signalModes: ["ml", "data"],
    shortTitle: { pt: "Dados e IA", en: "Data & AI" },
    title: { pt: "Dados, Analytics e IA", en: "Data, Analytics, and AI" },
    items: [
      {
        id: "ai-pytorch-keras",
        name: { pt: "PyTorch / TensorFlow / Keras", en: "PyTorch / TensorFlow / Keras" },
        level: { pt: "Core", en: "Core" },
        details: {
          whereUsed: {
            pt: "Projetos de manutenção preditiva de turbinas no dataset NASA N-CMAPSS, classificação de doenças em plantas com CNN e séries temporais financeiras com LSTM.",
            en: "Turbofan predictive maintenance on NASA N-CMAPSS, CNN plant pathology classification, and LSTM financial time-series projects."
          },
          purpose: {
            pt: "Treinar, validar e comparar modelos de aprendizado profundo para regressão temporal, visão computacional e diagnóstico preditivo.",
            en: "Train, validate, and compare deep learning architectures for temporal regression, computer vision, and predictive diagnostics."
          },
          repos: [
            { name: "neural-networks", url: "https://github.com/AndersonCSM/neural-networks" },
            { name: "intelligent-systems", url: "https://github.com/AndersonCSM/intelligent-systems" }
          ]
        }
      },
      {
        id: "ai-sklearn-shap",
        name: { pt: "scikit-learn / SHAP", en: "scikit-learn / SHAP" },
        level: { pt: "Ativo", en: "Active" },
        details: {
          whereUsed: {
            pt: "Pipelines de redes neurais e sistemas inteligentes voltados a interpretação de atributos em estimativa de vida útil remanescente e modelagem clássica.",
            en: "Neural network and intelligent systems pipelines focused on feature attribution for remaining useful life estimation and classical ML."
          },
          purpose: {
            pt: "Aumentar transparência e auditabilidade de modelos preditivos, avaliando impacto real de sensores e métricas de validação cruzada.",
            en: "Improve predictive model interpretability and auditability by quantifying sensor contributions and cross-validation metrics."
          },
          repos: [
            { name: "neural-networks", url: "https://github.com/AndersonCSM/neural-networks" },
            { name: "data-science", url: "https://github.com/AndersonCSM/data-science" }
          ]
        }
      },
      {
        id: "ai-pandas-numpy",
        name: { pt: "Pandas / NumPy / Estatística", en: "Pandas / NumPy / Statistics" },
        level: { pt: "Core", en: "Core" },
        details: {
          whereUsed: {
            pt: "Laboratório de Pesquisa da UFERSA com métodos numéricos e monitoramento de emissões de CO2, além de projetos de análise exploratória e validação.",
            en: "UFERSA Research Lab applying numerical methods and CO2 emissions monitoring dashboards alongside exploratory analysis repositories."
          },
          purpose: {
            pt: "Estruturar saneamento, transformação e auditoria estatística de dados brutos antes da visualização analítica ou modelagem preditiva.",
            en: "Perform data cleaning, transformation, and statistical validation on raw datasets prior to BI visualization or predictive modeling."
          },
          repos: [
            { name: "numerical-methods", url: "https://github.com/AndersonCSM/numerical-methods" },
            { name: "data-science", url: "https://github.com/AndersonCSM/data-science" }
          ]
        }
      },
      {
        id: "ai-postgres-powerbi",
        name: { pt: "PostgreSQL / Power BI", en: "PostgreSQL / Power BI" },
        level: { pt: "Ativo", en: "Active" },
        details: {
          whereUsed: {
            pt: "Estágio na Klok Tech para extração, transformação e análise de dados em banco PostgreSQL e dashboards de apoio à decisão, além de projetos de BI.",
            en: "Klok Tech internship performing SQL extraction, transformation, and analysis on PostgreSQL alongside BI reporting and decision dashboards."
          },
          purpose: {
            pt: "Transformar registros operacionais em indicadores confiáveis e painéis visuais executivos orientados a métricas estratégicas.",
            en: "Turn operational records into reliable KPIs and executive visual dashboards supporting data-driven business decisions."
          },
          repos: [
            { name: "data-science", url: "https://github.com/AndersonCSM/data-science" },
            { name: "distributed-systems", url: "https://github.com/AndersonCSM/distributed-systems" }
          ]
        }
      }
    ]
  },
  {
    code: "SYS-CLOUD",
    signalModes: ["cloud"],
    shortTitle: { pt: "Cloud e DevOps", en: "Cloud & DevOps" },
    title: { pt: "Cloud, DevOps e Linux", en: "Cloud, DevOps, and Linux" },
    items: [
      {
        id: "cloud-aws-rest",
        name: { pt: "AWS / REST APIs / Microsserviços", en: "AWS / REST APIs / Microservices" },
        level: { pt: "Ativo", en: "Active" },
        details: {
          whereUsed: {
            pt: "Repositório de sistemas distribuídos integrando serviços em nuvem AWS, filas de mensageria, APIs REST autenticadas e clientes full-stack.",
            en: "Distributed systems repository integrating AWS cloud services, message queues, authenticated REST APIs, and full-stack clients."
          },
          purpose: {
            pt: "Projetar serviços web desacoplados, escaláveis e confiáveis com persistência relacional e contratos bem definidos entre cliente e servidor.",
            en: "Design decoupled, reliable, and scalable web services with relational persistence and well-defined client-server contracts."
          },
          repos: [
            { name: "distributed-systems", url: "https://github.com/AndersonCSM/distributed-systems" },
            { name: "web-development", url: "https://github.com/AndersonCSM/web-development" }
          ]
        }
      },
      {
        id: "cloud-linux-systemd",
        name: { pt: "Linux / Shell / Systemd", en: "Linux / Shell / Systemd" },
        level: { pt: "Core", en: "Core" },
        details: {
          whereUsed: {
            pt: "Ambiente diário de desenvolvimento, scripts de automação e laboratórios práticos de administração e produtividade Linux.",
            en: "Daily development workstation, automation scripting, and hands-on Linux administration labs."
          },
          purpose: {
            pt: "Padronizar ambientes reproduzíveis, diagnosticar serviços de sistema e automatizar fluxos de trabalho de engenharia via terminal.",
            en: "Standardize reproducible environments, diagnose system services, and automate engineering workflows from the terminal."
          },
          repos: [
            { name: "useful-linux", url: "https://github.com/AndersonCSM/useful-linux" },
            { name: "dio-trainings", url: "https://github.com/AndersonCSM/dio-trainings" }
          ]
        }
      },
      {
        id: "cloud-docker-git",
        name: { pt: "Docker / Git / GitHub Pages", en: "Docker / Git / GitHub Pages" },
        level: { pt: "Core", en: "Core" },
        details: {
          whereUsed: {
            pt: "Versionamento de todos os 21 repositórios públicos, conteinerização em laboratórios DIO e publicação contínua deste portfólio zero-build.",
            en: "Version control across all 21 public repositories, containerization labs, and static deployment of this zero-build portfolio."
          },
          purpose: {
            pt: "Garantir rastreabilidade de código, isolamento de dependências e entrega estática confiável com baixo custo de manutenção.",
            en: "Ensure code traceability, dependency isolation, and reliable static publishing with low operational overhead."
          },
          repos: [
            { name: "AndersonCSM.github.io", url: "https://github.com/AndersonCSM/AndersonCSM.github.io" },
            { name: "dio-trainings", url: "https://github.com/AndersonCSM/dio-trainings" }
          ]
        }
      },
      {
        id: "cloud-web-ui",
        name: { pt: "HTML5 / CSS3 / JS / SwiftUI", en: "HTML5 / CSS3 / JS / SwiftUI" },
        level: { pt: "Ativo", en: "Active" },
        details: {
          whereUsed: {
            pt: "Portfólio interativo AndersonCSM.github.io em ES Modules puros, clientes web de telemetria e estudos de interface declarativa em SwiftUI.",
            en: "AndersonCSM.github.io interactive portfolio in pure ES Modules, telemetry web clients, and declarative UI studies in SwiftUI."
          },
          purpose: {
            pt: "Entregar interfaces rápidas, acessíveis e responsivas sem dependência desnecessária de frameworks pesados ou etapas de build complexas.",
            en: "Deliver fast, accessible, responsive interfaces without unnecessary heavy frameworks or complex build pipelines."
          },
          repos: [
            { name: "web-development", url: "https://github.com/AndersonCSM/web-development" },
            { name: "swift-ui", url: "https://github.com/AndersonCSM/swift-ui" }
          ]
        }
      }
    ]
  },
  {
    code: "SYS-HW",
    signalModes: ["rv32i", "pid"],
    shortTitle: { pt: "Embarcados e Hardware", en: "Embedded & Hardware" },
    title: { pt: "Embarcados, Controle e Hardware", en: "Embedded, Control, and Hardware" },
    items: [
      {
        id: "hw-esp32-pid",
        name: { pt: "ESP32 / Controle PID / Telemetria", en: "ESP32 / PID Control / Telemetry" },
        level: { pt: "Core", en: "Core" },
        details: {
          whereUsed: {
            pt: "Projeto de estabilização de pêndulo invertido com firmware em C/C++ no ESP32 e monitoria de Sistemas Embarcados na UFERSA.",
            en: "Inverted pendulum stabilization project using C/C++ firmware on ESP32 and Embedded Systems lab mentoring at UFERSA."
          },
          purpose: {
            pt: "Integrar leitura de sensores, atuação em malha fechada em tempo real e visualização remota de resposta dinâmica.",
            en: "Integrate sensor acquisition, real-time closed-loop actuation, and remote web telemetry visualization."
          },
          repos: [
            { name: "control-systems", url: "https://github.com/AndersonCSM/control-systems" },
            { name: "embedded-systems", url: "https://github.com/AndersonCSM/embedded-systems" }
          ]
        }
      },
      {
        id: "hw-riscv-mips-fpga",
        name: { pt: "RISC-V RV32I / MIPS / FPGA", en: "RISC-V RV32I / MIPS / FPGA" },
        level: { pt: "Ativo", en: "Active" },
        details: {
          whereUsed: {
            pt: "Desenvolvimento de processadores de 32 bits RV32I e MIPS em Verilog, com ULA, banco de registradores, unidade de controle e testbenches.",
            en: "Development of 32-bit RV32I and MIPS processors in Verilog featuring ALU, register file, control unit, and automated testbenches."
          },
          purpose: {
            pt: "Dominar arquitetura de computadores do nível de portas lógicas até execução de instruções, preparando base para pipeline e síntese em FPGA.",
            en: "Master computer architecture from logic gates to instruction execution, building foundations for pipelined FPGA designs."
          },
          repos: [
            { name: "riscv-processor", url: "https://github.com/AndersonCSM/riscv-processor" },
            { name: "mips-processor", url: "https://github.com/AndersonCSM/mips-processor" },
            { name: "hdl-projects", url: "https://github.com/AndersonCSM/hdl-projects" }
          ]
        }
      },
      {
        id: "hw-robotics",
        name: { pt: "Robótica / Eletrônica / Extensão", en: "Robotics / Electronics / Outreach" },
        level: { pt: "Ativo", en: "Active" },
        details: {
          whereUsed: {
            pt: "Projeto de extensão Robot em Ação na UFERSA ensinando robótica educacional e repositório de cinemática e navegação autônoma.",
            en: "UFERSA — Robot em Ação Robotics Outreach teaching educational robotics and coursework covering kinematics and autonomous navigation."
          },
          purpose: {
            pt: "Combinar fundamentos de eletrônica, atuação mecânica e programação lógica em protótipos físicos e ensino prático.",
            en: "Combine electronics fundamentals, mechanical actuation, and programming logic across physical prototypes and hands-on teaching."
          },
          repos: [
            { name: "introduction-robotics", url: "https://github.com/AndersonCSM/introduction-robotics" },
            { name: "embedded-systems", url: "https://github.com/AndersonCSM/embedded-systems" }
          ]
        }
      },
      {
        id: "hw-parallel-ml",
        name: { pt: "Computação Paralela / TinyML", en: "Parallel Computing / TinyML" },
        level: { pt: "Em evolução", en: "Growing" },
        details: {
          whereUsed: {
            pt: "Formação complementar em Programação Paralela e Vetorial no LNCC e integração crescente de modelos leves na borda com ESP32.",
            en: "Complementary training in Parallel and Vector Programming at LNCC alongside edge-deployed lightweight model experiments on ESP32."
          },
          purpose: {
            pt: "Otimizar desempenho computacional em cargas numéricas e viabilizar inferência embarcada sob restrições de memória e energia.",
            en: "Accelerate numerical workloads and enable embedded inference under tight memory and power budgets."
          },
          repos: [
            { name: "numerical-methods", url: "https://github.com/AndersonCSM/numerical-methods" },
            { name: "neural-networks", url: "https://github.com/AndersonCSM/neural-networks" }
          ]
        }
      }
    ]
  }
];

export const CAREER_SUMMARY = {
  pt: "Estudante de Engenharia de Computação na UFERSA e Bacharel em Ciência e Tecnologia, com experiência prática em dados e SQL na Klok Tech, pesquisa científica com Python e dashboards de monitoramento de emissões, monitoria de Sistemas Embarcados e extensão em robótica. Atuação orientada a resolver problemas de ponta a ponta entre software, dados, nuvem, sistemas embarcados e hardware digital.",
  en: "Computer Engineering undergraduate at UFERSA holding a B.S. in Science and Technology, with hands-on experience in SQL and business data at Klok Tech, scientific research in Python and CO2 monitoring dashboards, Embedded Systems lab mentoring, and robotics outreach. Focused on building end-to-end engineering solutions across software, data, cloud, embedded systems, and digital hardware."
};

export const EXPERIENCE = [
  {
    id: "exp-ufersa-emb",
    period: { pt: "2026", en: "2026" },
    institution: { pt: "UFERSA — Universidade Federal Rural do Semi-Árido", en: "UFERSA — Federal Rural University of the Semi-Arid" },
    role: { pt: "Monitor da Disciplina de Sistemas Embarcados", en: "Embedded Systems Lab Mentor" },
    type: { pt: "Monitoria Acadêmica", en: "Academic Mentoring" },
    summary: {
      pt: "Atuação durante 2 semestres na orientação prática de laboratório em arquitetura de microcontroladores, programação em C/C++ e integração hardware-software.",
      en: "Supported hands-on laboratory classes over 2 semesters covering microcontroller architecture, C/C++ programming, and hardware-software integration."
    },
    highlights: {
      pt: [
        "Suporte técnico direto aos alunos na depuração de firmware, sensores e periféricos embarcados",
        "Reforço prático em boas práticas de integração entre hardware digital e código em baixo nível"
      ],
      en: [
        "Provided direct debugging guidance for firmware, sensors, and embedded peripherals",
        "Reinforced practical hardware-software integration standards across laboratory assignments"
      ]
    }
  },
  {
    id: "exp-ufersa-math",
    period: { pt: "2025", en: "2025" },
    institution: { pt: "UFERSA — Projeto de Nivelamento", en: "UFERSA — Foundational Mathematics Program" },
    role: { pt: "Bolsista de Ensino e Mentor em Matemática Básica", en: "Undergraduate Mathematics Mentor" },
    type: { pt: "Ensino e Mentoria", en: "Academic Mentoring" },
    summary: {
      pt: "Mentoria contínua durante 2 semestres fortalecendo base matemática e raciocínio quantitativo para ingressantes nos cursos de ciência e tecnologia.",
      en: "Mentored incoming undergraduate students over 2 semesters to strengthen foundational mathematics and quantitative reasoning."
    },
    highlights: {
      pt: [
        "Condução de sessões de resolução de exercícios e acompanhamento individual de desempenho",
        "Comunicação técnica clara adaptando conceitos abstratos para aplicação em engenharia"
      ],
      en: [
        "Led structured problem-solving workshops and individualized academic progress tracking",
        "Translated abstract quantitative concepts into clear engineering applications"
      ]
    }
  },
  {
    id: "exp-klok",
    period: { pt: "2024 – 2025", en: "2024 – 2025" },
    institution: { pt: "Klok Tech", en: "Klok Tech" },
    role: { pt: "Estagiário em Negócios e Dados", en: "Business & Data Intern" },
    type: { pt: "Experiência Profissional", en: "Industry Internship" },
    summary: {
      pt: "Extração, transformação e análise de dados em SQL sobre PostgreSQL para suporte a decisões estratégicas e indicadores de BI, aliado ao levantamento de requisitos B2B.",
      en: "Performed SQL extraction, transformation, and analysis on PostgreSQL to support strategic decisions and BI metrics, paired with B2B requirements gathering."
    },
    highlights: {
      pt: [
        "Construção e manutenção de consultas SQL em PostgreSQL para geração de métricas gerenciais",
        "Atendimento consultivo a clientes B2B traduzindo demandas operacionais em requisitos de negócio"
      ],
      en: [
        "Authored and maintained PostgreSQL SQL queries powering management and BI indicators",
        "Conducted consultative B2B client support translating operational needs into clear requirements"
      ]
    }
  },
  {
    id: "exp-ufersa-lab",
    period: { pt: "2023 – 2024", en: "2023 – 2024" },
    institution: { pt: "UFERSA — Laboratório de Pesquisa", en: "UFERSA — Research Laboratory" },
    role: { pt: "Pesquisador e Co-Fundador", en: "Undergraduate Researcher & Lab Co-Founder" },
    type: { pt: "Pesquisa Científica", en: "Scientific Research" },
    summary: {
      pt: "Desenvolvimento de métodos numéricos em Python e painéis analíticos para monitoramento de emissões de CO2, além de ministrar curso introdutório de Python 3.",
      en: "Developed numerical methods in Python and analytical dashboards for CO2 emissions monitoring while teaching an introductory Python 3 course."
    },
    highlights: {
      pt: [
        "Estruturação de pipelines computacionais e visualização de dados ambientais para análise científica",
        "Planejamento e ministração de capacitação introdutória em Python 3 para estudantes"
      ],
      en: [
        "Built computational pipelines and environmental visualization dashboards for research analysis",
        "Designed and taught an introductory Python 3 workshop for university students"
      ]
    }
  },
  {
    id: "exp-ufersa-robot",
    period: { pt: "2022 – 2023", en: "2022 – 2023" },
    institution: { pt: "UFERSA — Projeto Robot em Ação", en: "UFERSA — Robot em Ação Robotics Outreach" },
    role: { pt: "Bolsista de Extensão", en: "STEM Outreach Instructor" },
    type: { pt: "Extensão Universitária", en: "Community Outreach" },
    summary: {
      pt: "Planejamento e execução de aulas práticas de lógica de programação, eletrônica básica e robótica educacional para estudantes da educação básica.",
      en: "Planned and delivered hands-on classes in programming logic, basic electronics, and educational robotics for K-12 students."
    },
    highlights: {
      pt: [
        "Elaboração de roteiros práticos conectando teoria de programação a protótipos físicos",
        "Incentivo ao pensamento lógico e trabalho em equipe em oficinas comunitárias"
      ],
      en: [
        "Created practical lesson guides linking programming fundamentals to physical hardware kits",
        "Fostered logical reasoning and collaborative problem solving in community workshops"
      ]
    }
  }
];

export const EDUCATION = [
  {
    period: { pt: "2024 – 12/2027", en: "2024 – Expected Dec 2027" },
    degree: { pt: "Bacharelado em Engenharia de Computação", en: "B.S. in Computer Engineering" },
    institution: { pt: "UFERSA — Universidade Federal Rural do Semi-Árido", en: "UFERSA — Federal Rural University of the Semi-Arid" },
    status: { pt: "Em andamento", en: "In Progress" }
  },
  {
    period: { pt: "2020 – 2024", en: "2020 – 2024" },
    degree: { pt: "Bacharelado em Ciência e Tecnologia", en: "B.S. in Science and Technology" },
    institution: { pt: "UFERSA — Universidade Federal Rural do Semi-Árido", en: "UFERSA — Federal Rural University of the Semi-Arid" },
    status: { pt: "Concluído", en: "Completed" }
  }
];

export const COURSES = [
  {
    date: "05/2024",
    title: { pt: "Fundamentos de Engenharia de Dados", en: "Data Engineering Fundamentals" },
    org: "Data Science Academy"
  },
  {
    date: "01/2024",
    title: { pt: "Introdução à Programação Paralela e Vetorial", en: "Introduction to Parallel and Vector Programming" },
    org: "LNCC"
  },
  {
    date: "11/2023",
    title: { pt: "Introdução à Ciência de Dados 3.0", en: "Introduction to Data Science 3.0" },
    org: "Data Science Academy"
  },
  {
    date: "10/2023",
    title: { pt: "Power BI para Business Intelligence e Data Science", en: "Power BI for Business Intelligence and Data Science" },
    org: "Data Science Academy"
  },
  {
    date: "05/2023",
    title: { pt: "Introdução a Machine Learning com Python 3", en: "Introduction to Machine Learning with Python 3" },
    org: "UFERSA"
  }
];

export const RESUME_PRINT = {
  en: {
    subtitle: "Computer Engineering Undergraduate | Backend & Cloud, Data & Applied AI, Embedded Systems",
    summaryHeading: "Summary",
    experienceHeading: "Experience",
    projectsHeading: "Selected Technical Projects",
    skillsHeading: "Technical Skills",
    educationHeading: "Education",
    coursesHeading: "Complementary Courses",
    skillLines: [
      { label: "Languages & HDL", value: "Python, C, C++, Java, TypeScript, SQL, Verilog, SystemVerilog, Shell" },
      { label: "Data & Applied AI", value: "PyTorch, TensorFlow, Keras, scikit-learn, SHAP, Pandas, NumPy, PostgreSQL, Power BI" },
      { label: "Cloud & Engineering", value: "AWS, REST APIs, Microservices, Linux, Docker, Git, GitHub Pages, HTML5/CSS3/JS" },
      { label: "Embedded & Hardware", value: "ESP32, PID Control, RISC-V RV32I, MIPS, FPGA Testbenches, Robotics" }
    ]
  },
  pt: {
    subtitle: "Graduando em Engenharia de Computação | Backend e Cloud, Dados e IA Aplicada, Sistemas Embarcados",
    summaryHeading: "Resumo Profissional",
    experienceHeading: "Experiência",
    projectsHeading: "Projetos Técnicos em Destaque",
    skillsHeading: "Competências Técnicas",
    educationHeading: "Formação Acadêmica",
    coursesHeading: "Formação Complementar",
    skillLines: [
      { label: "Linguagens e HDL", value: "Python, C, C++, Java, TypeScript, SQL, Verilog, SystemVerilog, Shell" },
      { label: "Dados e IA Aplicada", value: "PyTorch, TensorFlow, Keras, scikit-learn, SHAP, Pandas, NumPy, PostgreSQL, Power BI" },
      { label: "Cloud e Engenharia", value: "AWS, APIs REST, Microsserviços, Linux, Docker, Git, GitHub Pages, HTML5/CSS3/JS" },
      { label: "Embarcados e Hardware", value: "ESP32, Controle PID, RISC-V RV32I, MIPS, Testbenches FPGA, Robótica" }
    ]
  }
};
