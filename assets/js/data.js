/* ==========================================================================
   Portfolio Data & Bilingual Dictionary — AndersonCSM.github.io v2.0
   Fonte única de dados alinhada aos 21 repositórios públicos de AndersonCSM.
   ========================================================================== */

export const PROFILE = {
  callsign: "ANDERSON.CSM",
  name: "Anderson Carlos",
  githubUser: "AndersonCSM",
  githubUrl: "https://github.com/AndersonCSM",
  portfolioRepoUrl: "https://github.com/AndersonCSM/AndersonCSM.github.io",
  linkedinUrl: "https://linkedin.com/in/andersoncarlos-",
  email: "andersoncarlos799@gmail.com",
  avatarUrl: "https://github.com/AndersonCSM.png",
  degree: {
    pt: "Engenharia de Computação na UFERSA — Previsão Dez 2027 // Bacharel em Ciência e Tecnologia",
    en: "Computer Engineering Undergraduate at UFERSA — Dec 2027 // B.S. in Science and Technology"
  },
  internship: {
    pt: "Engenharia de Software • Backend e Cloud • Análise de Dados e IA Aplicada • Sistemas Embarcados e Hardware",
    en: "Software Engineering • Backend & Cloud • Data Analytics & Applied AI • Embedded Systems & Hardware"
  },
  cycle: "2026.2 — 2027.1"
};

export const THEMES = [
  { id: "cyber-vault", label: "Cyber-Vault" },
  { id: "pip-green", label: "Pip-Green" },
  { id: "night-city", label: "Night-City" }
];

export const TABS = ["stat", "proj", "stack", "map", "comms"];

export const UI = {
  pt: {
    metaTitle: "Anderson Carlos // Cyberdeck de Engenharia de Computação",
    metaDescription: "Portfólio interativo de Anderson Carlos, graduando em Engenharia de Computação na UFERSA e Bacharel em Ciência e Tecnologia, com projetos em IA aplicada, backend e cloud, dados, sistemas embarcados e hardware digital RISC-V.",
    skipToContent: "Ir para o conteúdo principal",
    boot: {
      header: "PIP-OS // CYBERDECK HANDSHAKE v2.0",
      status: "INICIALIZANDO",
      hint: "Clique ou pressione Esc para pular",
      skip: "Pular Boot",
      lines: [
        { type: "ok", text: "[OK] Verificando núcleo AndersonCSM.github.io v2.0" },
        { type: "accent", text: "[SYS] Carregando 21 repositórios públicos e 4 trilhas de engenharia" },
        { type: "ok", text: "[OK] Sincronizando telemetria RV32I, ESP32, IA e Cloud" },
        { type: "ok", text: "[READY] Interface pronta para operação." }
      ]
    },
    tabs: {
      stat: "STAT",
      proj: "PROJ",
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
      status: "ONLINE // ESTÁGIO REMOTO ABERTO",
      summary: "Desenvolvo sistemas de ponta a ponta conectando software e backend em nuvem, ciência de dados e IA aplicada, além de sistemas embarcados e hardware digital, com foco em arquitetura modular, pipelines reproduzíveis e validação experimental.",
      internshipLabel: "Trilhas de Estágio Remoto",
      ctaProjects: "Abrir Projetos",
      ctaGithub: "Perfil no GitHub",
      ctaLinkedin: "LinkedIn",
      metaReposLabel: "Repositórios Públicos",
      metaReposValue: "21 Ativos no GitHub",
      metaGradLabel: "Formação",
      metaGradValue: "UFERSA // B.S. C&T",
      metaModeLabel: "Arquitetura Web",
      metaModeValue: "Zero-Build Estático",
      telemetryTitle: "OSCILOSCÓPIO // CLOCK RV32I + SINAL ESP32",
      telemetryRate: "SINCRONIZADO",
      pillarsTitle: "Atributos Técnicos",
      perksTitle: "PERKS // Mindset e Além do Código"
    },
    console: {
      title: "TERMINAL COMPACTO // COMANDOS RÁPIDOS",
      badge: "LINK ESTÁVEL",
      bootLines: [
        { type: "ok", text: "[OK] Sessão AndersonCSM pronta no visor Cyber-Vault." },
        { type: "info", text: "[INFO] 6 projetos em destaque e 15 repositórios indexados." },
        { type: "cmd", text: "Selecione um comando abaixo para consulta imediata." }
      ],
      commands: [
        { id: "whoami", label: "whoami" },
        { id: "featured", label: "destaques" },
        { id: "tracks", label: "trilhas" },
        { id: "contact", label: "contato" },
        { id: "clear", label: "limpar" }
      ],
      responses: {
        whoami: [
          "$ whoami --verbose",
          "NOME: Anderson Carlos — Engenharia de Computação na UFERSA e Bacharel em C&T.",
          "FOCO: Backend e Cloud, IA Aplicada e Dados, Sistemas Embarcados e Hardware RISC-V.",
          "STATUS: Aberto para estágios remotos em 4 trilhas técnicas."
        ],
        featured: [
          "$ ls -la /proj/featured",
          "[01] neural-networks — PyTorch, Keras, SHAP, Turbofan RUL, CNN e LSTM",
          "[02] distributed-systems — AWS, APIs REST, microsserviços e PostgreSQL",
          "[03] data-science — Pandas, SQL, Power BI e modelagem preditiva",
          "[04] control-systems — ESP32, C/C++, PID e pêndulo invertido",
          "[05] riscv-processor — Verilog, RV32I, FPGA e testbenches",
          "[06] file-compression — Compressor sem perdas em C com Huffman e MinHeap"
        ],
        tracks: [
          "$ cat /etc/tracks",
          "AI/DATA: PyTorch, TensorFlow, scikit-learn, Pandas, SQL, Power BI",
          "CLOUD/SW: AWS, TypeScript, Python, Java, C, C++, Docker, Linux",
          "HW/EDGE: Verilog, SystemVerilog, RISC-V, MIPS, ESP32, Robótica"
        ],
        contact: [
          "$ ping AndersonCSM",
          "GITHUB: https://github.com/AndersonCSM",
          "LINKEDIN: https://linkedin.com/in/andersoncarlos-",
          "EMAIL: andersoncarlos799@gmail.com"
        ]
      }
    },
    proj: {
      kicker: "Módulo 02 // Registro de Missões",
      title: "Projetos em Destaque e Catálogo Público",
      lead: "Comece pelos seis projetos principais organizados por trilha de contratação ou filtre e pesquise em todo o catálogo público de repositórios no GitHub.",
      searchPlaceholder: "Buscar por stack, tema ou repositório...",
      searchLabel: "Buscar projetos e repositórios",
      inspect: "Inspecionar",
      source: "Repositório",
      statusLive: "Público",
      catalogTitle: "Índice Completo dos Demais Repositórios Públicos",
      emptyFeatured: "Nenhum projeto em destaque corresponde ao filtro atual.",
      emptyCatalog: "Nenhum repositório adicional corresponde à busca atual.",
      filters: [
        { id: "all", label: "Todos" },
        { id: "ai-data", label: "IA e Dados" },
        { id: "software-cloud", label: "Software e Cloud" },
        { id: "embedded-control", label: "Embarcados e Controle" },
        { id: "hardware", label: "Hardware Digital" }
      ]
    },
    stack: {
      kicker: "Módulo 03 // Diagnóstico de Capacidades",
      title: "Stack Técnica e Ferramentas",
      lead: "Competências técnicas consolidadas entre projetos acadêmicos, pipelines experimentais e trilhas ativas de engenharia."
    },
    map: {
      kicker: "Módulo 04 // Log de Campanha 2026–2027",
      title: "Roadmap Técnico em Três Fases",
      lead: "Planejamento de evolução contínua para aprofundar processadores RISC-V, visão computacional e TinyML no ESP32, autômatos celulares, Go, Rust e fabricação 3D."
    },
    comms: {
      kicker: "Módulo 05 // Canal de Transmissão",
      title: "Contato, Links Diretos e Resumo Imprimível",
      lead: "Disponível para estágios remotos em Engenharia de Software, Backend e Cloud, Dados e IA Aplicada ou Sistemas Embarcados e Hardware. Use os canais diretos abaixo ou gere uma versão limpa para impressão em PDF.",
      githubLabel: "GitHub",
      linkedinLabel: "LinkedIn",
      emailLabel: "E-mail Direto",
      openLink: "Abrir",
      copyEmail: "Copiar e-mail",
      copiedEmail: "Copiado",
      printResume: "Gerar Resumo Imprimível / PDF",
      printHint: "O modo de impressão remove efeitos CRT e gera uma folha limpa em fundo branco."
    },
    modal: {
      close: "Fechar",
      highlightsTitle: "Destaques Técnicos",
      openRepo: "Abrir Repositório no GitHub"
    },
    footer: {
      stamp: "ANDERSON.CSM // PIP-OS v2.0 EM GITHUB PAGES",
      shortcuts: "ATALHOS: 1-5 ABAS // SETAS NAVEGAM // ESC FECHA"
    }
  },
  en: {
    metaTitle: "Anderson Carlos // Computer Engineering Cyberdeck",
    metaDescription: "Interactive portfolio of Anderson Carlos, Computer Engineering undergraduate at UFERSA and B.S. in Science and Technology, featuring Applied AI, Backend & Cloud, Data Analytics, Embedded Systems, and RISC-V Digital Hardware.",
    skipToContent: "Skip to main content",
    boot: {
      header: "PIP-OS // CYBERDECK HANDSHAKE v2.0",
      status: "BOOTING",
      hint: "Click or press Esc to skip",
      skip: "Skip Boot",
      lines: [
        { type: "ok", text: "[OK] Verifying AndersonCSM.github.io v2.0 core" },
        { type: "accent", text: "[SYS] Loading 21 public repositories and 4 engineering tracks" },
        { type: "ok", text: "[OK] Syncing RV32I, ESP32, AI, and Cloud telemetry" },
        { type: "ok", text: "[READY] Interface online." }
      ]
    },
    tabs: {
      stat: "STAT",
      proj: "PROJ",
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
      ctaProjects: "Open Projects",
      ctaGithub: "GitHub Profile",
      ctaLinkedin: "LinkedIn",
      metaReposLabel: "Public Repositories",
      metaReposValue: "21 Live on GitHub",
      metaGradLabel: "Education",
      metaGradValue: "UFERSA // B.S. S&T",
      metaModeLabel: "Web Architecture",
      metaModeValue: "Zero-Build Static",
      telemetryTitle: "OSCILLOSCOPE // RV32I CLOCK + ESP32 SIGNAL",
      telemetryRate: "LOCKED",
      pillarsTitle: "Engineering Attributes",
      perksTitle: "PERKS // Mindset and Beyond Code"
    },
    console: {
      title: "COMPACT TERMINAL // QUICK COMMANDS",
      badge: "LINK STABLE",
      bootLines: [
        { type: "ok", text: "[OK] AndersonCSM session online inside Cyber-Vault HUD." },
        { type: "info", text: "[INFO] 6 featured projects and 15 additional public repos indexed." },
        { type: "cmd", text: "Select a command below for instant telemetry." }
      ],
      commands: [
        { id: "whoami", label: "whoami" },
        { id: "featured", label: "featured" },
        { id: "tracks", label: "tracks" },
        { id: "contact", label: "contact" },
        { id: "clear", label: "clear" }
      ],
      responses: {
        whoami: [
          "$ whoami --verbose",
          "NAME: Anderson Carlos — Computer Engineering at UFERSA & B.S. in Science and Technology.",
          "FOCUS: Backend & Cloud, Applied AI & Data, Embedded Systems, and RISC-V Digital Hardware.",
          "STATUS: Open to remote internships across 4 engineering tracks."
        ],
        featured: [
          "$ ls -la /proj/featured",
          "[01] neural-networks — PyTorch, Keras, SHAP, Turbofan RUL, CNN, and LSTM",
          "[02] distributed-systems — AWS, REST APIs, microservices, and PostgreSQL",
          "[03] data-science — Pandas, SQL, Power BI, and predictive modeling",
          "[04] control-systems — ESP32, C/C++, PID, and inverted pendulum control",
          "[05] riscv-processor — Verilog, RV32I, FPGA, and simulation testbenches",
          "[06] file-compression — Lossless C compressor using Huffman trees and MinHeap"
        ],
        tracks: [
          "$ cat /etc/tracks",
          "AI/DATA: PyTorch, TensorFlow, scikit-learn, Pandas, SQL, Power BI",
          "CLOUD/SW: AWS, TypeScript, Python, Java, C, C++, Docker, Linux",
          "HW/EDGE: Verilog, SystemVerilog, RISC-V, MIPS, ESP32, Robotics"
        ],
        contact: [
          "$ ping AndersonCSM",
          "GITHUB: https://github.com/AndersonCSM",
          "LINKEDIN: https://linkedin.com/in/andersoncarlos-",
          "EMAIL: andersoncarlos799@gmail.com"
        ]
      }
    },
    proj: {
      kicker: "Module 02 // Mission Registry",
      title: "Featured Projects and Public Catalog",
      lead: "Start with the six featured projects organized by hiring track, or filter and search across the complete index of public GitHub repositories.",
      searchPlaceholder: "Search by stack, topic, or repository...",
      searchLabel: "Search projects and repositories",
      inspect: "Inspect",
      source: "Repository",
      statusLive: "Public",
      catalogTitle: "Complete Index of Additional Public Repositories",
      emptyFeatured: "No featured projects match the active filter.",
      emptyCatalog: "No additional repositories match the current query.",
      filters: [
        { id: "all", label: "All" },
        { id: "ai-data", label: "AI & Data" },
        { id: "software-cloud", label: "Software & Cloud" },
        { id: "embedded-control", label: "Embedded & Control" },
        { id: "hardware", label: "Digital Hardware" }
      ]
    },
    stack: {
      kicker: "Module 03 // Capability Diagnostics",
      title: "Technical Stack and Tooling",
      lead: "Core competencies across software architecture, applied machine learning, data pipelines, embedded control, and digital hardware verification."
    },
    map: {
      kicker: "Module 04 // Campaign Log 2026–2027",
      title: "Three-Phase Technical Roadmap",
      lead: "Active schedule expanding RISC-V multi-cycle design, ESP32 computer vision and TinyML, wildfire cellular automata, Go, Rust, and 3D fabrication."
    },
    comms: {
      kicker: "Module 05 // Transmission Channel",
      title: "Contact, Direct Links, and Printable Summary",
      lead: "Open to remote internships in Software Engineering, Backend & Cloud, Data Analytics & Applied AI, or Embedded Systems & Hardware. Reach out directly or print a clean PDF summary.",
      githubLabel: "GitHub",
      linkedinLabel: "LinkedIn",
      emailLabel: "Direct Email",
      openLink: "Open",
      copyEmail: "Copy email",
      copiedEmail: "Copied",
      printResume: "Print / Save Clean PDF Summary",
      printHint: "Print mode strips CRT effects and formats a clean white-background sheet."
    },
    modal: {
      close: "Close",
      highlightsTitle: "Technical Highlights",
      openRepo: "Open Repository on GitHub"
    },
    footer: {
      stamp: "ANDERSON.CSM // PIP-OS v2.0 ON GITHUB PAGES",
      shortcuts: "KEYS: 1-5 TABS // ARROWS NAVIGATE // ESC CLOSES"
    }
  }
};

export const PILLARS = [
  {
    code: "ATTR-01 // AI & DATA",
    title: { pt: "IA Aplicada e Dados", en: "Applied AI and Data" },
    description: {
      pt: "Redes neurais em PyTorch e Keras, explicabilidade com SHAP, pipelines de dados em Pandas, SQL e painéis em Power BI.",
      en: "Deep learning in PyTorch and Keras, SHAP explainability, Pandas and SQL pipelines, and Power BI dashboards."
    }
  },
  {
    code: "ATTR-02 // CLOUD",
    title: { pt: "Backend e Nuvem", en: "Backend and Cloud" },
    description: {
      pt: "Arquiteturas distribuídas na AWS, APIs REST, microsserviços, persistência relacional em PostgreSQL e clientes web.",
      en: "Distributed AWS architectures, REST APIs, microservices, PostgreSQL persistence, and full-stack clients."
    }
  },
  {
    code: "ATTR-03 // EDGE",
    title: { pt: "Embarcados e Controle", en: "Embedded and Control" },
    description: {
      pt: "Firmware em C e C++ no ESP32, controle PID em tempo real, robótica autônoma e telemetria integrada via web.",
      en: "C and C++ firmware on ESP32, real-time PID control, autonomous robotics, and web-connected telemetry."
    }
  },
  {
    code: "ATTR-04 // SILICON",
    title: { pt: "Hardware Digital", en: "Digital Hardware" },
    description: {
      pt: "Processadores RISC-V RV32I e MIPS 32 bits em Verilog e SystemVerilog, módulos FPGA e verificação por testbenches.",
      en: "32-bit RISC-V RV32I and MIPS processors in Verilog and SystemVerilog, FPGA modules, and testbench verification."
    }
  }
];

export const PERKS = [
  {
    tag: "PERK-01 // ENGENHARIA",
    title: { pt: "Arquitetura Modular e Reprodutível", en: "Modular and Reproducible Architecture" },
    description: {
      pt: "Documentação versionada, experimentos replicáveis e validação completa da simulação até a implantação real.",
      en: "Versioned documentation, repeatable experiments, and end-to-end validation from simulation to deployment."
    }
  },
  {
    tag: "PERK-02 // SCI-FI",
    title: { pt: "Leitor de Ficção Científica", en: "Sci-Fi Reader" },
    description: {
      pt: "Inspirado por clássicos como O Guia do Mochileiro das Galáxias — curiosidade sistêmica e bom humor diante de problemas complexos.",
      en: "Inspired by classics like The Hitchhiker's Guide to the Galaxy — systems curiosity with calm under complexity."
    }
  },
  {
    tag: "PERK-03 // ESTRATÉGIA",
    title: { pt: "Gestão de Recursos e Estratégia", en: "Strategy and Resource Management" },
    description: {
      pt: "Fã de Age of Empires II, Cities: Skylines e Against the Storm — otimização de gargalos, trade-offs e planejamento sob restrições.",
      en: "Player of Age of Empires II, Cities: Skylines, and Against the Storm — bottleneck optimization and planning under constraints."
    }
  }
];

export const FEATURED_PROJECTS = [
  {
    id: "MSN-01",
    category: "ai-data",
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
    id: "MSN-02",
    category: "software-cloud",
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
    id: "MSN-03",
    category: "ai-data",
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
    id: "MSN-04",
    category: "embedded-control",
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
    id: "MSN-05",
    category: "hardware",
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
    id: "MSN-06",
    category: "software-cloud",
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
    title: { pt: "Linguagens e HDL", en: "Languages and HDL" },
    items: [
      { name: "Python / C / C++", level: { pt: "Core", en: "Core" } },
      { name: "Java / TypeScript / SQL", level: { pt: "Core", en: "Core" } },
      { name: "Verilog / SystemVerilog", level: { pt: "Ativo", en: "Active" } },
      { name: "Go e Rust", level: { pt: "Roadmap 2027", en: "2027 Roadmap" } }
    ]
  },
  {
    code: "SYS-AI",
    title: { pt: "Dados, Analytics e IA", en: "Data, Analytics, and AI" },
    items: [
      { name: "PyTorch / TensorFlow / Keras", level: { pt: "Core", en: "Core" } },
      { name: "scikit-learn / SHAP", level: { pt: "Ativo", en: "Active" } },
      { name: "Pandas / NumPy / Estatística", level: { pt: "Core", en: "Core" } },
      { name: "PostgreSQL / Power BI", level: { pt: "Ativo", en: "Active" } }
    ]
  },
  {
    code: "SYS-CLOUD",
    title: { pt: "Cloud, DevOps e Linux", en: "Cloud, DevOps, and Linux" },
    items: [
      { name: "AWS / REST APIs / Microsserviços", level: { pt: "Ativo", en: "Active" } },
      { name: "Linux / Shell / Systemd", level: { pt: "Core", en: "Core" } },
      { name: "Docker / Git / GitHub Pages", level: { pt: "Core", en: "Core" } },
      { name: "Homelab e Serviços Auto-hospedados", level: { pt: "Em andamento", en: "In Progress" } }
    ]
  },
  {
    code: "SYS-HW",
    title: { pt: "Embarcados, Controle e Hardware", en: "Embedded, Control, and Hardware" },
    items: [
      { name: "ESP32 / Controle PID / Telemetria", level: { pt: "Core", en: "Core" } },
      { name: "RISC-V RV32I / MIPS / FPGA", level: { pt: "Ativo", en: "Active" } },
      { name: "Visão Computacional e TinyML na Borda", level: { pt: "Em andamento", en: "In Progress" } },
      { name: "Modelagem 3D / Impressão 3D e MDF", level: { pt: "Roadmap 2027", en: "2027 Roadmap" } }
    ]
  }
];

export const ROADMAP = [
  {
    window: { pt: "Fase 1 // Dez 2026 — Jan 2027", en: "Phase 1 // Dec 2026 — Jan 2027" },
    title: { pt: "Bases Técnicas e Portfólio Cyberdeck", en: "Technical Foundations and Cyberdeck v2" },
    items: {
      pt: [
        "Portfólio interativo AndersonCSM.github.io com catálogo real de 21 repositórios",
        "Conclusão do processador RISC-V RV32I monociclo com testbenches e waveforms",
        "Interface funcional base de visão computacional no ESP32",
        "Conclusão da formação Analista de Dados do Google no Coursera"
      ],
      en: [
        "Interactive AndersonCSM.github.io portfolio synced to 21 public repositories",
        "Single-cycle RISC-V RV32I processor with verified testbenches and waveforms",
        "Foundational ESP32 computer vision interface",
        "Completion of Google Data Analytics specialization"
      ]
    }
  },
  {
    window: { pt: "Fase 2 // Jan — Fev 2027", en: "Phase 2 // Jan — Feb 2027" },
    title: { pt: "Projetos de Alta Complexidade", en: "High-Complexity Core Projects" },
    items: {
      pt: [
        "Regressão e ondas de calor no autômato celular de incêndios florestais",
        "Estudo de pipeline, superpipeline e projeto do RISC-V multiciclo",
        "Seis protótipos aplicados de visão computacional no ESP32",
        "Go intermediário e capacitação em modelagem 3D para fabricação digital"
      ],
      en: [
        "Regression and heat wave integration in wildfire cellular automata",
        "Pipeline, superpipeline, and multi-cycle RISC-V processor design",
        "Six applied computer vision prototypes running on ESP32",
        "Intermediate Go and 3D modeling for printing and laser cutting"
      ]
    }
  },
  {
    window: { pt: "Fase 3 // Fev 2027", en: "Phase 3 // Feb 2027" },
    title: { pt: "Consolidação, TinyML e Publicação", en: "Consolidation, TinyML, and Release" },
    items: {
      pt: [
        "Estudo prático de Rust e aprofundamento em Go avançado",
        "Projeto pessoal de TinyML reaproveitando a base embarcada do ESP32",
        "Publicação das novas entregas, benchmarks e demos na aba PROJ",
        "Consolidação do homelab e documentação técnica no Segundo Cérebro"
      ],
      en: [
        "Hands-on Rust fundamentals and advanced Go systems modules",
        "Personal TinyML project built atop the ESP32 vision pipeline",
        "Publication of new repositories, benchmarks, and demos in PROJ",
        "Homelab wrap-up and technical documentation in the Second Brain"
      ]
    }
  }
];
