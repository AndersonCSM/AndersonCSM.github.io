# AndersonCSM.github.io

Portfólio técnico interativo de Anderson Carlos em estilo Pip-Boy e Cyberdeck, publicado via GitHub Pages na raiz `https://andersoncsm.github.io/`.

## Arquitetura do Projeto

O site utiliza HTML5, CSS3 e JavaScript ES Modules puros sem etapa de build, mantendo carregamento rápido, responsividade e publicação direta pela branch `main`:

- `index.html`: visor Pip-Boy com cinco abas principais `STAT`, `PROJ`, `STACK`, `MAP` e `COMMS`, sequência de boot rápida pulável na primeira visita e suporte a atalhos de teclado `1` a `5`;
- `404.html`: página de fallback sincronizada com os temas persistidos e caminhos absolutos `/assets/...`;
- `assets/css/tokens.css`: tokens visuais dos três temas selecionáveis `Cyber-Vault`, `Pip-Green` e `Night-City`;
- `assets/css/styles.css`: layout HUD responsivo, animações controladas, camada CRT opcional e folha `@media print` limpa para geração de PDF;
- `assets/js/data.js`: fonte única de dados com perfil real na UFERSA, LinkedIn, 6 projetos públicos em destaque, catálogo dos demais 15 repositórios públicos, `PERKS`, stack e roadmap 2026–2027 em português e inglês;
- `assets/js/audio.js`: sintetizador leve via Web Audio API desligado por padrão com botão explícito `SFX OFF / ON`;
- `assets/js/telemetry.js`: osciloscópio Canvas 2D sincronizado às cores do tema ativo com pausa automática em aba oculta ou `prefers-reduced-motion`;
- `assets/js/app.js`: controle de abas com hash na URL, filtros, busca instantânea, modal de inspeção, terminal compacto clicável e impressão em PDF;
- `AGENTS.md`: convenções locais e vínculo ao cofre Segundo Cérebro.

## Visualização Local

Para testar alterações localmente:

```bash
cd /home/anderson/Projects/dev/github-io
python3 -m http.server 8080
```

Abra `http://127.0.0.1:8080` no navegador.

## Manutenção de Projetos e Perfil

Toda atualização recorrente de conteúdo acontece em `assets/js/data.js`:

- `PROFILE`: links de contato, avatar, formação acadêmica e trilhas de estágio;
- `FEATURED_PROJECTS`: seis projetos públicos em destaque com modal detalhado;
- `REPO_INDEX`: índice filtrável e pesquisável dos demais repositórios públicos;
- `STACK_GROUPS` e `ROADMAP`: competências técnicas e fases do ciclo 2026–2027.
