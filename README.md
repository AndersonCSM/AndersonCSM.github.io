# AndersonCSM.github.io

Portfólio técnico interativo de Anderson Carlos em estilo Pip-Boy e Cyberdeck, publicado via GitHub Pages na raiz `https://andersoncsm.github.io/`.

## Arquitetura da Versão v0.7

O site mantém arquitetura estática zero-build em HTML5, CSS3 e JavaScript ES Modules puros, com publicação direta pela branch `main`:

- `index.html`: tema único `cyber-vault`, política CSP estrita sem scripts inline executáveis, `referrer` configurado, Open Graph e Twitter Cards com `og-preview.png`, dados estruturados `JSON-LD` no schema `Person`, botão discreto de currículo PDF em `STAT`, indicadores `COND // READY` e `LVL // 2027`, dock inferior fixo e folha oculta de currículo;
- `404.html`: página de fallback no tema único `cyber-vault` com caminhos absolutos `/assets/...`, CSP estrita e `init.js` externo;
- `assets/img/favicon.svg`: monograma geométrico **AC** em moldura chanfrada única alinhado à marca do cabeçalho e ao emblema de perfil;
- `assets/img/og-preview.png`: imagem social `1200x630` no tema `cyber-vault` com monograma **AC**, título e trilhas de engenharia;
- `assets/css/tokens.css`: tokens visuais do tema exclusivo `cyber-vault`, dock inferior, toast e brilho fosforescente dos SVGs;
- `assets/css/styles.css`: grade de fundo em `body::before` sem `background-attachment: fixed`, cantoneiras sutis nos painéis, barras segmentadas `.pip-meter` em `S.P.E.C.I.A.L.`, ícones `.gig-card__icon` nos cards de `GIGS`, experiência mobile com abas reais abaixo de `820px`, filtros deslizáveis horizontalmente, cabeçalho compacto e `@media print` limpo;
- `assets/js/init.js`: inicializador externo leve para aplicar preferência `data-crt` antes da pintura inicial sem violar CSP;
- `assets/js/data.js`: fonte única de dados revisada em `en` e `pt`, nomes bilíngues em `STACK_GROUPS` e `PERKS`, cargos acadêmicos precisos, comando `$ vats`, `rating` de `S.P.E.C.I.A.L.`, `iconKey` e datas reais `pushed_at` em `FEATURED_PROJECTS`, além de reconstrução dinâmica de e-mail via `getContactEmail`;
- `assets/js/sprites.js`: biblioteca de 21 SVGs monocromáticos fosforescentes com namespace `xmlns` explícito, incluindo 6 ícones dedicados aos `GIGS` e ícone `download`;
- `assets/js/components.js`: camada reutilizável com `createEl`, `createHudCard`, `createReelController` com suporte a gesto tátil swipe e `renderPaginationBar`;
- `assets/js/audio.js`: sintetizador Web Audio estilo botão Pip-Boy habilitado por padrão com desbloqueio automático na primeira interação;
- `assets/js/telemetry.js`: gerenciador multi-instância em Canvas 2D com cache de paleta CSS, `ResizeObserver` sem layout thrashing, loop baseado em `deltaMs` limitado a ~30 FPS, suporte a `<dialog>` no top-layer e ciclo visual fechado em `DATA` de `SELL` retornando para `ACQUIRE`;
- `assets/js/app.js`: controle de abas reais no mobile e desktop, helper `localize`, renderização sob demanda do currículo imprimível em `beforeprint` e nos cliques de PDF, modais unificados sincronizados a `history.pushState` e `popstate` e busca bilíngue em `STACK` e `GIGS`.

## Visualização Local

Para testar alterações localmente:

```bash
cd /home/anderson/Projects/dev/github-io
python3 -m http.server 8080
```

Abra `http://127.0.0.1:8080` no navegador.

## Manutenção e Privacidade

Toda atualização recorrente de perfil, contratos, stack, experiências, cursos e dados de impressão acontece em `assets/js/data.js`. Arquivos locais privados, instruções locais de agentes e documentos de referência como `AGENTS.md`, `review.md`, `private/`, currículos em `.pdf` e `assets/img/ref_pip.png` permanecem bloqueados pelo `.gitignore` e nunca devem ser enviados ao repositório público.
