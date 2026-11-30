# Michel Benchimol · Portfólio

Catálogo de projetos públicos de dados, BI e software. O código do portfólio e o catálogo usam Node.js 22 e módulos ES.

```sh
npm test
npm run build
npm start
```

## Contrato da API

| Rota | Sucesso | Filtros |
| --- | --- | --- |
| `GET /api/v1/projects.json` | `{ categories: string[], projects: Project[] }` | `category` exata, `q` sem distinção de acentos, até 100 caracteres |
| `GET /api/v1/projects/{id}.json` | `{ project: Project }` | ID com letras minúsculas, números ou hífen |

Cada projeto contém `id`, `name`, `category`, `description`, `stack` e `repository`. `demo` e `action` aparecem juntos quando existe um recurso complementar. `image` e `alt` identificam a prévia, quando disponível. Os erros do servidor contêm `{ error: { code, message } }`. Consultas sem resultados retornam 200 com a lista vazia. O servidor Node aceita GET e HEAD.

O GitHub Pages publica as respostas sem filtros produzidas pelo mesmo catálogo durante o build. A interface aplica os filtros no navegador e conserva o estado na URL. Para disponibilizar filtros do lado do servidor e seus códigos de erro JSON, execute `npm start` em um host Node.

## Conteúdo e atualização

A lista em `data/projects.mjs` inclui projetos públicos com código, documentação, executável, análise ou acervo acessível. O repositório de perfil do GitHub aparece na navegação. A página cita os forks e usa imagens dos próprios projetos. Os links de demonstração de vídeo e música apontam para os recortes públicos. O histórico pessoal é tratado separadamente no Power BI.
