# Regras do Workspace — Portfólio AndersonCSM.github.io

## Identidade e Escopo

- **Pasta local:** `/home/anderson/Projects/dev/github-io`;
- **Repositório remoto:** `https://github.com/AndersonCSM/AndersonCSM.github.io` — preservar exatamente esse nome no GitHub para manter publicação na raiz `https://andersoncsm.github.io/`;
- **Segundo Cérebro para ADRs e runbooks:** `/home/anderson/Documents/vaults/second-brain`.

## Padrões Técnicos do Projeto

- Manter arquitetura estática zero-build em HTML5, CSS3 e JavaScript ES Modules puros, preservando `.nojekyll`, `404.html` com caminhos iniciados por `/assets/`, `robots.txt` e `sitemap.xml`;
- Centralizar perfil, traduções `en` e `pt`, projetos em destaque, catálogo público de repositórios, stack detalhada, trajetória real de carreira, cursos e dados do currículo em `assets/js/data.js`;
- Manter a biblioteca de SVGs fosforescentes e ícones de interface em `assets/js/sprites.js`;
- Nunca vincular repositórios privados do GitHub em links públicos da página e nunca publicar telefone pessoal;
- Nunca adicionar ao Git arquivos locais privados ou de revisão como `review.md`, arquivos `.pdf` pessoais e capturas de referência em `assets/img/ref_pip.png`;
- Manter efeitos sonoros Web Audio habilitados por padrão com desbloqueio automático do `AudioContext` na primeira interação do visitante e botão explícito `SFX ON / OFF`, respeitando `prefers-reduced-motion` em animações, boot, SVGs e Canvas;
- Preservar o modo de impressão limpo em `@media print` exibindo exclusivamente a folha de currículo formatada sem efeitos CRT.

## Validação Antes de Push

- Conferir sintaxe de todos os módulos em `assets/js/` com `node --check`;
- Verificar paridade de chaves `data-i18n` em `pt` e `en` e integridade dos caminhos locais;
- Testar localmente via `python3 -m http.server 8080` antes de executar `git push origin main`.
