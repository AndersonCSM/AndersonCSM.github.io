# Regras do Workspace — Portfólio AndersonCSM.github.io

## Identidade e Escopo

- **Pasta local:** `/home/anderson/Projects/dev/github-io`;
- **Repositório remoto:** `https://github.com/AndersonCSM/AndersonCSM.github.io` — preservar exatamente esse nome no GitHub para manter publicação na raiz `https://andersoncsm.github.io/`;
- **Segundo Cérebro para ADRs e runbooks:** `/home/anderson/Documents/vaults/second-brain`.

## Padrões Técnicos do Projeto

- Manter arquitetura estática zero-build em HTML5, CSS3 e JavaScript ES Modules puros, preservando `.nojekyll`, `404.html` com caminhos iniciados por `/assets/`, `robots.txt` e `sitemap.xml`;
- Centralizar perfil, traduções `pt` e `en`, projetos em destaque, catálogo público de repositórios, stack e roadmap em `assets/js/data.js`;
- Nunca vincular repositórios privados do GitHub em links públicos da página;
- Manter efeitos sonoros Web Audio estritamente desligados por padrão e respeitar `prefers-reduced-motion` em animações, boot e Canvas;
- Preservar o modo de impressão limpo em `@media print` para exportação em PDF por recrutadores.

## Validação Antes de Push

- Conferir sintaxe de todos os módulos em `assets/js/` com `node --check`;
- Verificar paridade de chaves `data-i18n` em `pt` e `en` e integridade dos caminhos locais;
- Testar localmente via `python3 -m http.server 8080` antes de executar `git push origin main`.
