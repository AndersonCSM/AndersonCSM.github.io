# AndersonCSM.github.io

Página pessoal estática publicada via GitHub Pages como base de portfólio técnico de Anderson Carlos, voltada para Engenharia de Computação, arquitetura de hardware, sistemas embarcados, visão computacional, modelagem científica e infraestrutura Linux.

## Arquitetura do Projeto

O site utiliza HTML, CSS e JavaScript puros sem etapa de build para manter publicação direta, carregamento rápido e manutenção simples:

- `index.html`: estrutura semântica principal com suporte a acessibilidade e metadados de SEO;
- `404.html`: página de fallback no mesmo padrão visual;
- `assets/css/tokens.css`: tokens visuais dos temas Cyber-Vault e Pip-Green;
- `assets/css/styles.css`: layout responsivo, componentes HUD, terminal interativo e camada CRT opcional;
- `assets/js/data.js`: fonte única de dados para perfil, traduções em português e inglês, projetos, stack e roadmap;
- `assets/js/app.js`: renderização dinâmica, filtros por categoria, modal de inspeção, alternância de idioma e persistência de preferências;
- `assets/img/favicon.svg`: emblema vetorial do site;
- `.nojekyll`, `robots.txt` e `sitemap.xml`: arquivos de apoio à publicação estática no GitHub Pages.

## Visualização Local

Para validar alterações localmente com servidor HTTP simples:

```bash
python3 -m http.server 8080
```

Abra `http://127.0.0.1:8080` no navegador.

## Como Atualizar Perfil e Projetos

Toda a manutenção recorrente acontece em `assets/js/data.js`:

- Para exibir o LinkedIn na seção de contato, preencha `PROFILE.linkedinUrl` com a URL completa do perfil;
- Para publicar um projeto concluído na Fase 3, atualize o campo `status` de `active` ou `queued` para `live` e informe o link em `repoUrl`;
- Para adicionar novos projetos, inclua um novo objeto no array `PROJECTS` mantendo os textos em `pt` e `en`.
