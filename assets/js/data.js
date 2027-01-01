/* ==========================================================================
   Portfolio Data & Bilingual Dictionary — AndersonCSM.github.io
   Edite PROFILE para atualizar links como LinkedIn e PROJECTS na Fase 3.
   ========================================================================== */

export const PROFILE = {
  callsign: "ANDERSON.CSM",
  name: "Anderson Carlos",
  githubUser: "AndersonCSM",
  githubUrl: "https://github.com/AndersonCSM",
  portfolioRepoUrl: "https://github.com/AndersonCSM/AndersonCSM.github.io",
  workstationRepoUrl: "https://github.com/AndersonCSM/workstation",
  email: "andersoncarlos799@gmail.com",
  // Preencha com a URL completa do LinkedIn quando desejar exibir o canal na página.
  linkedinUrl: "",
  cycle: "2026.2 — 2027.1",
  location: {
    pt: "Brasil",
    en: "Brazil"
  }
};

export const UI = {
  pt: {
    metaTitle: "Anderson Carlos // Engenharia de Computação",
    metaDescription: "Portfólio técnico de Anderson Carlos com projetos em RISC-V, ESP32, visão computacional, TinyML, modelagem computacional, Go, Rust e infraestrutura Linux.",
    skipToContent: "Ir para o conteúdo principal",
    nav: {
      about: "Sobre",
      projects: "Projetos",
      stack: "Stack",
      roadmap: "Roadmap",
      contact: "Contato",
      menuOpen: "Menu",
      menuClose: "Fechar"
    },
    controls: {
      langLabel: "Idioma",
      themeCyber: "Cyber-Vault",
      themePip: "Pip-Green",
      crtOn: "CRT ON",
      crtOff: "CRT OFF"
    },
    hero: {
      status: "ONLINE // ENGENHARIA DE COMPUTAÇÃO",
      role: "Hardware Digital, Sistemas Embarcados, Visão Computacional e Software de Sistemas",
      summary: "Base técnica voltada ao desenvolvimento de processadores RISC-V, pipelines de visão computacional e TinyML no ESP32, simulação científica por autômatos celulares e infraestrutura Linux auto-hospedada.",
      ctaProjects: "Explorar Projetos",
      ctaGithub: "Perfil no GitHub",
      ctaContact: "Abrir Canal",
      metaFocusLabel: "Foco Principal",
      metaFocusValue: "Hardware e Embarcados",
      metaCycleLabel: "Ciclo Atual",
      metaCycleValue: "2026.2 — 2027.1",
      metaStatusLabel: "Base Web",
      metaStatusValue: "v1.0 GitHub Pages"
    },
    console: {
      title: "TERMINAL CYBER-VAULT // TELEMETRIA",
      badge: "LINK ESTÁVEL",
      specNode: "Nó",
      specArch: "Frentes",
      specArchValue: "RISC-V / ESP32 / Go / Rust",
      specMode: "Modo",
      specModeValue: "Estático sem Build",
      specRepo: "Origem",
      bootLines: [
        { type: "ok", text: "[OK] Inicializando interface AndersonCSM.github.io v1.0" },
        { type: "info", text: "[INFO] Frentes ativas: RISC-V RV32I, ESP32 CV, Autômatos, Homelab" },
        { type: "cmd", text: "Selecione um comando abaixo para inspecionar o perfil." }
      ],
      commands: [
        { id: "status", label: "status" },
        { id: "projects", label: "projetos" },
        { id: "stack", label: "stack" },
        { id: "contact", label: "contato" },
        { id: "clear", label: "limpar" }
      ],
      responses: {
        status: [
          "$ sys.status --cycle 2026-2027",
          "[OK] Fase 1 ativa: RISC-V monociclo, base ESP32 CV, Google Data Analytics e portfólio v1.",
          "[INFO] Fase 2 prevista: incêndios florestais, RISC-V multiciclo, 6 apps ESP32, Go e 3D.",
          "[INFO] Fase 3 prevista: Rust, TinyML, Go avançado e publicação dos projetos concluídos."
        ],
        projects: [
          "$ ls -la /missions",
          "[LIVE] Workstation Linux e Automação — github.com/AndersonCSM/workstation",
          "[LIVE] Base de Portfólio Cyber-Vault — AndersonCSM.github.io",
          "[FASE 1] Processador RISC-V RV32I e Interface ESP32 Visão Computacional",
          "[FASE 2-3] Incêndios Florestais, TinyML, Homelab, Go e Rust"
        ],
        stack: [
          "$ cat /etc/capabilities",
          "HARDWARE: RISC-V RV32I, HDL, Testbenches, Waveforms, Pipeline",
          "BORDA: ESP32, Visão Computacional, TinyML, C e C++",
          "SISTEMAS: Go, Rust, Python, Linux, Shell, Git e Automação"
        ],
        contact: [
          "$ ping AndersonCSM",
          "GITHUB: https://github.com/AndersonCSM",
          "EMAIL: andersoncarlos799@gmail.com",
          "STATUS: Aberto para projetos técnicos, pesquisa e engenharia de sistemas."
        ]
      }
    },
    about: {
      kicker: "Módulo 01 // Perfil Técnico",
      title: "Arquitetura de Ponta a Ponta",
      lead: "Da lógica digital em silício simulado ao software de sistemas e inferência em microcontroladores, cada trilha deste portfólio documenta entregas reais, reprodutíveis e verificáveis."
    },
    projects: {
      kicker: "Módulo 02 // Registro de Missões",
      title: "Projetos e Trilhas Técnicas",
      lead: "Esta versão inicial estabelece a estrutura de publicação no GitHub Pages. Os projetos das Fases 1 a 3 serão promovidos com repositórios e demonstrações conforme forem concluídos.",
      inspect: "Inspecionar",
      source: "Repositório",
      filters: [
        { id: "all", label: "Todos" },
        { id: "hardware", label: "Hardware" },
        { id: "embedded", label: "Embarcados" },
        { id: "systems", label: "Sistemas e Dados" },
        { id: "infra", label: "Infra e 3D" }
      ],
      statusLabels: {
        live: "Publicado",
        active: "Em andamento",
        queued: "Planejado"
      }
    },
    stack: {
      kicker: "Módulo 03 // Diagnóstico de Capacidades",
      title: "Stack Técnica e Ferramentas",
      lead: "Tecnologias organizadas por domínio de atuação e estágio atual de consolidação no ciclo de estudos e projetos."
    },
    roadmap: {
      kicker: "Módulo 04 // Log de Campanha 2026–2027",
      title: "Evolução Prevista do Portfólio",
      lead: "Planejamento estruturado em três fases para construir bases sólidas, executar projetos de alta complexidade e consolidar as entregas nesta página."
    },
    contact: {
      kicker: "Módulo 05 // Canal de Transmissão",
      title: "Contato e Repositórios",
      lead: "Para acompanhar o código-fonte dos projetos, discutir arquitetura de sistemas embarcados ou propor colaborações técnicas, utilize os canais diretos abaixo.",
      githubLabel: "GitHub",
      emailLabel: "E-mail Direto",
      linkedinLabel: "LinkedIn",
      openLink: "Abrir",
      copyEmail: "Copiar e-mail",
      copiedEmail: "E-mail copiado"
    },
    modal: {
      close: "Fechar",
      highlightsTitle: "Escopo Técnico",
      openRepo: "Abrir Repositório",
      noRepoYet: "Repositório será vinculado na publicação da entrega"
    },
    footer: {
      stamp: "ANDERSON.CSM // PORTFÓLIO ESTÁTICO EM GITHUB PAGES",
      backToTop: "Voltar ao topo"
    }
  },
  en: {
    metaTitle: "Anderson Carlos // Computer Engineering",
    metaDescription: "Technical portfolio of Anderson Carlos covering RISC-V processors, ESP32 computer vision, TinyML, cellular automata modeling, Go, Rust, and Linux infrastructure.",
    skipToContent: "Skip to main content",
    nav: {
      about: "About",
      projects: "Projects",
      stack: "Stack",
      roadmap: "Roadmap",
      contact: "Contact",
      menuOpen: "Menu",
      menuClose: "Close"
    },
    controls: {
      langLabel: "Language",
      themeCyber: "Cyber-Vault",
      themePip: "Pip-Green",
      crtOn: "CRT ON",
      crtOff: "CRT OFF"
    },
    hero: {
      status: "ONLINE // COMPUTER ENGINEERING",
      role: "Digital Hardware, Embedded Systems, Computer Vision, and Systems Software",
      summary: "Engineering hub focused on RISC-V processor architecture, ESP32 computer vision and TinyML pipelines, cellular automata scientific modeling, and self-hosted Linux infrastructure.",
      ctaProjects: "Explore Projects",
      ctaGithub: "GitHub Profile",
      ctaContact: "Open Channel",
      metaFocusLabel: "Core Focus",
      metaFocusValue: "Hardware & Embedded",
      metaCycleLabel: "Current Cycle",
      metaCycleValue: "2026.2 — 2027.1",
      metaStatusLabel: "Web Base",
      metaStatusValue: "v1.0 GitHub Pages"
    },
    console: {
      title: "CYBER-VAULT TERMINAL // TELEMETRY",
      badge: "LINK STABLE",
      specNode: "Node",
      specArch: "Tracks",
      specArchValue: "RISC-V / ESP32 / Go / Rust",
      specMode: "Mode",
      specModeValue: "Zero-Build Static",
      specRepo: "Source",
      bootLines: [
        { type: "ok", text: "[OK] Booting AndersonCSM.github.io v1.0 interface" },
        { type: "info", text: "[INFO] Active tracks: RISC-V RV32I, ESP32 CV, Automata, Homelab" },
        { type: "cmd", text: "Select a command below to inspect the engineering profile." }
      ],
      commands: [
        { id: "status", label: "status" },
        { id: "projects", label: "projects" },
        { id: "stack", label: "stack" },
        { id: "contact", label: "contact" },
        { id: "clear", label: "clear" }
      ],
      responses: {
        status: [
          "$ sys.status --cycle 2026-2027",
          "[OK] Phase 1 active: single-cycle RISC-V, ESP32 CV base, Google Data Analytics, portfolio v1.",
          "[INFO] Phase 2 queued: wildfire automata, multi-cycle RISC-V, 6 ESP32 apps, Go, 3D modeling.",
          "[INFO] Phase 3 queued: Rust, TinyML, advanced Go, and full portfolio publication."
        ],
        projects: [
          "$ ls -la /missions",
          "[LIVE] Linux Workstation & Automation — github.com/AndersonCSM/workstation",
          "[LIVE] Cyber-Vault Portfolio Base — AndersonCSM.github.io",
          "[PHASE 1] RISC-V RV32I Processor & ESP32 Computer Vision Interface",
          "[PHASE 2-3] Wildfire Simulation, TinyML, Homelab, Go & Rust"
        ],
        stack: [
          "$ cat /etc/capabilities",
          "HARDWARE: RISC-V RV32I, HDL, Testbenches, Waveforms, Pipeline",
          "EDGE: ESP32, Computer Vision, TinyML, C and C++",
          "SYSTEMS: Go, Rust, Python, Linux, Shell, Git and Automation"
        ],
        contact: [
          "$ ping AndersonCSM",
          "GITHUB: https://github.com/AndersonCSM",
          "EMAIL: andersoncarlos799@gmail.com",
          "STATUS: Open to technical projects, research, and systems engineering."
        ]
      }
    },
    about: {
      kicker: "Module 01 // Technical Profile",
      title: "End-to-End Systems Engineering",
      lead: "From digital logic and processor waveforms to edge inference on microcontrollers and systems software, every track here focuses on reproducible, verifiable engineering artifacts."
    },
    projects: {
      kicker: "Module 02 // Mission Registry",
      title: "Projects and Engineering Tracks",
      lead: "This initial release establishes the GitHub Pages foundation. Projects across Phases 1 through 3 will be promoted with repositories and demos as each milestone ships.",
      inspect: "Inspect",
      source: "Repository",
      filters: [
        { id: "all", label: "All" },
        { id: "hardware", label: "Hardware" },
        { id: "embedded", label: "Embedded" },
        { id: "systems", label: "Systems & Data" },
        { id: "infra", label: "Infra & 3D" }
      ],
      statusLabels: {
        live: "Live",
        active: "In Progress",
        queued: "Planned"
      }
    },
    stack: {
      kicker: "Module 03 // Capability Diagnostics",
      title: "Technical Stack and Tooling",
      lead: "Technologies grouped by engineering domain and current consolidation stage across active projects."
    },
    roadmap: {
      kicker: "Module 04 // Campaign Log 2026–2027",
      title: "Planned Portfolio Evolution",
      lead: "A three-phase schedule designed to establish technical foundations, ship complex systems projects, and publish full write-ups on this page."
    },
    contact: {
      kicker: "Module 05 // Transmission Channel",
      title: "Contact and Repositories",
      lead: "To follow project repositories, discuss embedded and hardware architecture, or connect on technical collaborations, use the direct channels below.",
      githubLabel: "GitHub",
      emailLabel: "Direct Email",
      linkedinLabel: "LinkedIn",
      openLink: "Open",
      copyEmail: "Copy email",
      copiedEmail: "Email copied"
    },
    modal: {
      close: "Close",
      highlightsTitle: "Technical Scope",
      openRepo: "Open Repository",
      noRepoYet: "Repository link will be attached upon milestone publication"
    },
    footer: {
      stamp: "ANDERSON.CSM // STATIC PORTFOLIO ON GITHUB PAGES",
      backToTop: "Back to top"
    }
  }
};

export const PILLARS = [
  {
    code: "UNIT-01 // SILICON",
    title: {
      pt: "Arquitetura de Hardware e RISC-V",
      en: "Hardware Architecture and RISC-V"
    },
    description: {
      pt: "Projeto de processadores RISC-V RV32I monociclo e multiciclo, validação por testbenches, análise de waveforms e estudo de pipeline e superpipeline.",
      en: "Single-cycle and multi-cycle RISC-V RV32I processor design, testbench verification, waveform analysis, and pipeline and superpipeline architecture."
    }
  },
  {
    code: "UNIT-02 // EDGE AI",
    title: {
      pt: "Sistemas Embarcados e Visão na Borda",
      en: "Embedded Systems and Edge Vision"
    },
    description: {
      pt: "Pipelines reutilizáveis no ESP32 combinando captura, processamento de imagem, estimadores físicos e inferência leve em TinyML.",
      en: "Reusable ESP32 pipelines combining image capture, computer vision, physical estimators, and lightweight TinyML inference."
    }
  },
  {
    code: "UNIT-03 // MODELING",
    title: {
      pt: "Modelagem Computacional e Dados",
      en: "Computational Modeling and Data"
    },
    description: {
      pt: "Simulação de incêndios florestais com autômatos celulares, regressão de função, integração de ondas de calor e análise estruturada de dados.",
      en: "Wildfire simulation via cellular automata, function regression, heat wave integration, and structured data analysis."
    }
  },
  {
    code: "UNIT-04 // SYSTEMS",
    title: {
      pt: "Sistemas, Infraestrutura e Fabricação",
      en: "Systems, Infrastructure, and Fabrication"
    },
    description: {
      pt: "Programação de sistemas em Go e Rust, automação de workstation Linux, homelab próprio e modelagem 3D para impressão e corte a laser.",
      en: "Systems programming in Go and Rust, Linux workstation automation, self-hosted homelab operations, and 3D modeling for printing and laser cutting."
    }
  }
];

export const PROJECTS = [
  {
    id: "MSN-01",
    category: "infra",
    status: "live",
    phase: { pt: "Ativo // Contínuo", en: "Active // Ongoing" },
    repoUrl: "https://github.com/AndersonCSM/workstation",
    title: {
      pt: "Workstation Linux e Automação de Ambiente",
      en: "Linux Workstation and Environment Automation"
    },
    summary: {
      pt: "Repositório de referência com configurações, scripts de manutenção de hardware, guias de sistema e planejamento técnico da workstation.",
      en: "Reference repository containing system configurations, hardware maintenance scripts, technical documentation, and workstation tooling."
    },
    highlights: {
      pt: [
        "Documentação reproduzível de tuning de hardware e estabilidade no Linux",
        "Scripts com responsabilidade única e separação clara entre ambiente e sistema",
        "Base de organização para dotfiles, serviços locais e trilhas de estudo"
      ],
      en: [
        "Reproducible documentation for Linux hardware tuning and system stability",
        "Single-responsibility scripts with clean isolation between repo and host",
        "Operational foundation for dotfiles, local services, and engineering tracks"
      ]
    },
    tags: ["Linux", "Bash", "Systemd", "Dotfiles", "Git"]
  },
  {
    id: "MSN-02",
    category: "hardware",
    status: "active",
    phase: { pt: "Fase 1 — Fase 2", en: "Phase 1 — Phase 2" },
    repoUrl: "",
    title: {
      pt: "Processador RISC-V RV32I Monociclo e Multiciclo",
      en: "RISC-V RV32I Single-Cycle and Multi-Cycle CPU"
    },
    summary: {
      pt: "Implementação completa de processador RISC-V RV32I partindo da versão monociclo validada em waveforms até arquitetura multiciclo e pipeline.",
      en: "End-to-end RISC-V RV32I processor build progressing from a waveform-verified single-cycle design to multi-cycle and pipelined execution."
    },
    highlights: {
      pt: [
        "Implementação do conjunto de instruções RV32I com datapath e unidade de controle",
        "Validação funcional por meio de testbenches automatizados e inspeção de waveforms",
        "Evolução arquitetural para pipeline, superpipeline e versão multiciclo"
      ],
      en: [
        "RV32I instruction set implementation with datapath and control unit",
        "Functional verification via automated testbenches and waveform inspection",
        "Architectural progression toward pipelining, superpipelining, and multi-cycle design"
      ]
    },
    tags: ["RISC-V", "RV32I", "Digital Logic", "Testbenches", "Pipeline"]
  },
  {
    id: "MSN-03",
    category: "embedded",
    status: "active",
    phase: { pt: "Fase 1 — Fase 3", en: "Phase 1 — Phase 3" },
    repoUrl: "",
    title: {
      pt: "Visão Computacional e TinyML no ESP32",
      en: "Computer Vision and TinyML on ESP32"
    },
    summary: {
      pt: "Pipeline embarcado reutilizável para captura e inferência no ESP32, com aplicações de reconhecimento visual e estimadores físicos na borda.",
      en: "Reusable embedded capture and inference pipeline on ESP32 powering visual recognition tasks and edge physical estimators."
    },
    highlights: {
      pt: [
        "Interface base de captura e validação em bancada no ESP32",
        "Classificação de animais e plantas nativas junto a estimadores de comprimento, volume e idade de árvores",
        "Evolução na Fase 3 para projeto pessoal dedicado em TinyML"
      ],
      en: [
        "Foundational image capture and bench validation interface on ESP32",
        "Animal and native plant recognition paired with length, volume, and tree-age estimators",
        "Phase 3 expansion into a dedicated personal TinyML edge project"
      ]
    },
    tags: ["ESP32", "Computer Vision", "TinyML", "Embedded C/C++", "Edge AI"]
  },
  {
    id: "MSN-04",
    category: "systems",
    status: "queued",
    phase: { pt: "Fase 2", en: "Phase 2" },
    repoUrl: "",
    title: {
      pt: "Autômato Celular de Incêndios Florestais",
      en: "Wildfire Cellular Automata Simulator"
    },
    summary: {
      pt: "Regressão de função e modelagem de propagação de incêndios florestais incorporando ondas de calor e variáveis climáticas multiescala.",
      en: "Function regression and wildfire spread modeling integrating heat waves and multi-scale meteorological parameters."
    },
    highlights: {
      pt: [
        "Resolução espacial de 300 m com iterações acopladas à amostragem de satélite",
        "Integração de modelos de chuva em 25 km, umidade em 100 km e passo temporal diário",
        "Incorporação explícita do efeito de ondas de calor na dinâmica de propagação"
      ],
      en: [
        "300 m spatial grid resolution with iterations aligned to satellite sampling",
        "Integration of 25 km rainfall models, 100 km humidity grids, and daily timesteps",
        "Explicit heat wave coupling in fire propagation dynamics"
      ]
    },
    tags: ["Cellular Automata", "Regression", "Python", "Scientific Computing"]
  },
  {
    id: "MSN-05",
    category: "infra",
    status: "active",
    phase: { pt: "Em andamento", en: "In Progress" },
    repoUrl: "",
    title: {
      pt: "Homelab Pessoal e Serviços Auto-hospedados",
      en: "Personal Homelab and Self-Hosted Services"
    },
    summary: {
      pt: "Infraestrutura doméstica dedicada para testes de rede, observabilidade, serviços internos e aprendizado prático de operação de servidores.",
      en: "Dedicated home server infrastructure for networking labs, observability, internal services, and hands-on systems administration."
    },
    highlights: {
      pt: [
        "Instalação e endurecimento do sistema operacional com acesso remoto seguro",
        "Orquestração de serviços locais e documentação de runbooks de operação",
        "Integração com backups automatizados e monitoramento de saúde"
      ],
      en: [
        "Operating system setup, hardening, and secure remote connectivity",
        "Local service orchestration backed by reproducible operational runbooks",
        "Automated backup routines and host health monitoring"
      ]
    },
    tags: ["Homelab", "Linux", "Networking", "Self-Hosting"]
  },
  {
    id: "MSN-06",
    category: "systems",
    status: "queued",
    phase: { pt: "Fase 2 — Fase 3", en: "Phase 2 — Phase 3" },
    repoUrl: "",
    title: {
      pt: "Sistemas em Go, Rust e Fabricação Digital 3D",
      en: "Go, Rust Systems Lab and 3D Fabrication"
    },
    summary: {
      pt: "Trilha prática de linguagens de sistemas voltadas a concorrência e segurança de memória, acompanhada de modelagem 3D para peças e gabinetes.",
      en: "Hands-on systems programming track in Go and Rust paired with parametric 3D modeling for enclosures and laser-cut parts."
    },
    highlights: {
      pt: [
        "Construção de serviços e ferramentas CLI concorrentes em Go",
        "Exploração de ownership, segurança de memória e desempenho em Rust",
        "Modelagem paramétrica para impressão 3D e corte a laser em MDF para projetos embarcados"
      ],
      en: [
        "Concurrent CLI tools and backend services written in Go",
        "Memory safety, ownership, and performance fundamentals in Rust",
        "Parametric 3D design for 3D printing and MDF laser cutting supporting hardware enclosures"
      ]
    },
    tags: ["Go", "Rust", "3D Modeling", "Laser Cutting", "Systems"]
  }
];

export const STACK_GROUPS = [
  {
    code: "SYS-HW",
    title: { pt: "Hardware e Embarcados", en: "Hardware and Embedded" },
    items: [
      { name: "RISC-V RV32I / Arquitetura Digital", level: { pt: "Ativo", en: "Active" } },
      { name: "ESP32 / Visão Computacional na Borda", level: { pt: "Ativo", en: "Active" } },
      { name: "TinyML / Inferência Embarcada", level: { pt: "Em expansão", en: "Expanding" } },
      { name: "Modelagem 3D / Impressão 3D e MDF", level: { pt: "Em expansão", en: "Expanding" } }
    ]
  },
  {
    code: "SYS-LANG",
    title: { pt: "Linguagens de Programação", en: "Programming Languages" },
    items: [
      { name: "C / C++", level: { pt: "Core", en: "Core" } },
      { name: "Python", level: { pt: "Core", en: "Core" } },
      { name: "HTML / CSS / JavaScript", level: { pt: "Core", en: "Core" } },
      { name: "Go e Rust", level: { pt: "Em expansão", en: "Expanding" } }
    ]
  },
  {
    code: "SYS-DATA",
    title: { pt: "Dados e Simulação", en: "Data and Simulation" },
    items: [
      { name: "Análise de Dados e Estatística Aplicada", level: { pt: "Ativo", en: "Active" } },
      { name: "Autômatos Celulares e Regressão", level: { pt: "Ativo", en: "Active" } },
      { name: "SQL e Visualização de Dados", level: { pt: "Ativo", en: "Active" } },
      { name: "Testbenches e Análise de Waveforms", level: { pt: "Ativo", en: "Active" } }
    ]
  },
  {
    code: "SYS-OPS",
    title: { pt: "Linux e Infraestrutura", en: "Linux and Infrastructure" },
    items: [
      { name: "Linux Workstation / Shell / Systemd", level: { pt: "Core", en: "Core" } },
      { name: "Git / GitHub / GitHub Pages", level: { pt: "Core", en: "Core" } },
      { name: "Homelab / Redes e Serviços Locais", level: { pt: "Ativo", en: "Active" } },
      { name: "Documentação Técnica Bilíngue", level: { pt: "Ativo", en: "Active" } }
    ]
  }
];

export const ROADMAP = [
  {
    window: { pt: "Fase 1 // Dez 2026 — Jan 2027", en: "Phase 1 // Dec 2026 — Jan 2027" },
    title: { pt: "Bases Técnicas e Publicação Inicial", en: "Technical Foundations and v1 Launch" },
    items: {
      pt: [
        "Versão inicial do portfólio estático em AndersonCSM.github.io",
        "Conclusão do processador RISC-V RV32I monociclo com waveforms",
        "Interface funcional base de visão computacional no ESP32",
        "Conclusão da formação Analista de Dados do Google"
      ],
      en: [
        "Initial static portfolio release at AndersonCSM.github.io",
        "Single-cycle RISC-V RV32I processor with verified waveforms",
        "Foundational ESP32 computer vision interface",
        "Completion of Google Data Analytics specialization"
      ]
    }
  },
  {
    window: { pt: "Fase 2 // Jan — Fev 2027", en: "Phase 2 // Jan — Feb 2027" },
    title: { pt: "Núcleo de Projetos de Alta Complexidade", en: "High-Complexity Core Projects" },
    items: {
      pt: [
        "Regressão e ondas de calor no autômato celular de incêndios",
        "Arquitetura pipeline, superpipeline e RISC-V multiciclo",
        "Seis aplicações de visão computacional no ESP32",
        "Go intermediário e capacitação em modelagem 3D"
      ],
      en: [
        "Regression and heat wave coupling in wildfire cellular automata",
        "Pipeline, superpipeline, and multi-cycle RISC-V architecture",
        "Six applied computer vision prototypes on ESP32",
        "Intermediate Go and 3D modeling for fabrication"
      ]
    }
  },
  {
    window: { pt: "Fase 3 // Fev 2027", en: "Phase 3 // Feb 2027" },
    title: { pt: "Consolidação e Atualização do Portfólio", en: "Consolidation and Portfolio Update" },
    items: {
      pt: [
        "Estudo prático de Rust e aprofundamento em Go avançado",
        "Protótipo pessoal de TinyML sobre a base do ESP32",
        "Publicação dos repositórios, demos e resultados nesta página",
        "Fechamento técnico do homelab e documentação final"
      ],
      en: [
        "Hands-on Rust fundamentals and advanced Go modules",
        "Personal TinyML prototype built on the ESP32 pipeline",
        "Publication of repositories, demos, and benchmarks on this site",
        "Homelab wrap-up and final engineering documentation"
      ]
    }
  }
];
