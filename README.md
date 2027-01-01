# AndersonCSM.github.io

Portfólio técnico interativo de Anderson Carlos em estilo Pip-Boy e Cyberdeck, publicado via GitHub Pages na raiz `https://andersoncsm.github.io/`.

## Arquitetura da Versão 3

O site mantém arquitetura estática zero-build em HTML5, CSS3 e JavaScript ES Modules puros, com publicação direta pela branch `main`:

- `index.html`: entrada padrão em inglês, sorteio aleatório de tema entre `Cyber-Vault` e `Pip-Green`, barra superior compacta, dock inferior fixo estilo Pip-Boy, carretel de projetos em `STAT`, modais acessíveis com fechamento por ícone `X` e botão voltar do navegador, toast de cópia no canto superior direito e folha oculta de currículo para impressão;
- `404.html`: página de fallback sincronizada aos temas `Cyber-Vault` e `Pip-Green` com caminhos absolutos `/assets/...`;
- `assets/css/tokens.css`: tokens visuais dos dois temas, dock inferior, toast e brilho fosforescente dos SVGs;
- `assets/css/styles.css`: layout responsivo em largura total na aba `STAT`, lista vertical paginada em `GIGS`, monitor de sinais em `STACK`, dossiê de carreira em `MAP`, cards copiáveis em `COMMS` e `@media print` reproduzindo o formato corporativo limpo do currículo;
- `assets/js/data.js`: fonte única de dados com traduções `en` e `pt`, 6 contratos em destaque, índice dos demais 15 repositórios públicos, detalhes de uso de cada item em `STACK`, experiência real, formação acadêmica, cursos complementares e estrutura de impressão;
- `assets/js/sprites.js`: biblioteca de SVGs monocromáticos fosforescentes com animações leves para emblema de perfil, atributos técnicos, `PERKS` e ícones de interface;
- `assets/js/audio.js`: sintetizador Web Audio estilo botão Pip-Boy habilitado por padrão com desbloqueio automático na primeira interação do visitante;
- `assets/js/telemetry.js`: monitor interativo de sinais de engenharia em Canvas 2D dentro da aba `STACK`, alternando entre `RV32I CLK`, `ESP32 PID` e `NN LOSS`;
- `assets/js/app.js`: controle de abas, sorteio de tema, carretel, paginação de 5 itens por página, modais sincronizados a `history.pushState` e `popstate`, cópia imediata com toast e geração do currículo imprimível;
- `AGENTS.md`: convenções técnicas locais e vínculo ao cofre Segundo Cérebro.

## Visualização Local

Para testar alterações localmente:

```bash
cd /home/anderson/Projects/dev/github-io
python3 -m http.server 8080
```

Abra `http://127.0.0.1:8080` no navegador.

## Manutenção e Privacidade

Toda atualização recorrente de perfil, contratos, stack, experiências, cursos e dados de impressão acontece em `assets/js/data.js`. Arquivos locais privados e de referência como `review.md`, currículos em `.pdf` e `assets/img/ref_pip.png` permanecem bloqueados pelo `.gitignore` e nunca devem ser enviados ao repositório público.
