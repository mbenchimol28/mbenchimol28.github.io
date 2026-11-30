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
| `GET /api/v1/projects/{id}.json` | `{ project: Project }` | Nome do repositório no GitHub, com letras, números, ponto, hífen ou sublinhado |

Cada projeto contém `id`, `name`, `category`, `description`, `stack`, `repository`, `fork` e `archived`. `demo` e `action` aparecem juntos quando existe um recurso complementar. `image` e `alt` identificam a prévia, quando disponível. Os campos editoriais opcionais `highlights` e `resources` descrevem resultados, recursos e detalhes públicos. O catálogo e as páginas geradas são públicos. Os erros do servidor contêm `{ error: { code, message } }`. Consultas sem resultados retornam 200 com a lista vazia. O servidor Node aceita GET e HEAD.

O GitHub Pages publica as respostas sem filtros produzidas pelo mesmo catálogo durante o build. A interface aplica os filtros no navegador e conserva o estado na URL. Para disponibilizar filtros do lado do servidor e seus códigos de erro JSON, execute `npm start` em um host Node.

## Conteúdo e atualização

O build de produção consulta todos os repositórios públicos da conta no GitHub. `data/projects.mjs` acrescenta os estudos de caso e os links revisados. Repositórios novos entram com os metadados públicos do GitHub no próximo build. O filtro de origem exclui repositórios privados. Forks e repositórios arquivados aparecem identificados. Uma falha na consulta impede a troca da versão publicada.

O build local usa o inventário público versionado. Para consultar o GitHub, rode `node build.mjs --github`. Em CI, o workflow fornece `GITHUB_TOKEN` apenas ao processo de build. A atualização diária do catálogo e as publicações por push não dependem do computador do autor. Os links de demonstração de vídeo e música apontam para os recortes públicos.

Abra `dist/index.html` para ler o catálogo após o build ou use `npm start` para testar busca e filtros. Cada repositório tem uma página em `/projetos/<id>/` com sua apresentação. As demonstrações públicas de Foco Vídeo, Pulso Musical, Finanças e Reclamações podem ser visualizadas nas páginas do portfólio.
