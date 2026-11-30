export const projects = [
  {
    id: 'analise-clientes-olist-sql', name: 'Retenção no e-commerce', category: 'Dados & BI',
    description: 'Segmentação RFM e análise de coortes em 99 mil pedidos reais do Olist. O estudo identifica clientes em risco de abandono e explora o efeito do atraso na nota de atendimento.',
    stack: ['PostgreSQL', 'Python', 'Docker'],
    image: 'olist.webp', alt: 'Gráfico do estudo com a associação entre pontualidade e nota média',
    metric: ['99 mil', 'pedidos reais'],
    highlights: ['Segmentação RFM para priorizar clientes em risco de abandono.', 'Coortes acompanham a recompra após o primeiro pedido.', 'Nota média de 4,17 nas entregas no prazo e 1,71 com mais de dez dias de atraso.'],
    demo: 'https://github.com/mbenchimol28/analise-clientes-olist-sql#principais-achados', action: 'Ver estudo'
  },
  {
    id: 'reclamacoes-consumidor-gov', name: 'Reclamações do consumidor', category: 'Dados & BI',
    description: 'Uma análise de 4 milhões de reclamações do consumidor.gov.br, com ETL, painel em Streamlit e regressão logística para investigar a resolução dos casos.',
    stack: ['Python', 'DuckDB', 'Streamlit'],
    image: 'consumidor.webp', alt: 'Painel Streamlit com indicadores de volume e resolução de reclamações',
    metric: ['4 milhões', 'de reclamações analisadas'],
    demo: 'https://mbenchimol28.github.io/reclamacoes-consumidor-gov/', action: 'Ver painel',
    highlights: ['ETL em Python para os arquivos públicos mensais.', 'Recortes por setor, empresa e tema no Streamlit.', 'Regressão logística para explorar fatores associados à resolução.']
  },
  {
    id: 'dashboard-financeiro-powerbi', name: 'Finanças pessoais', category: 'Dados & BI',
    description: 'Cinco páginas para acompanhar receitas, gastos e fluxo de caixa. A versão publicada usa dados fictícios com a mesma estrutura que foi usada no projeto pessoal.',
    stack: ['Power BI', 'DAX', 'Power Query'],
    image: 'financas.webp', alt: 'Visão geral do relatório financeiro com cartões e evolução mensal',
    metric: ['5 páginas', 'em Power BI'],
    demo: 'https://mbenchimol28.github.io/dashboard-financeiro-powerbi/', action: 'Abrir demonstração',
    highlights: ['Receitas, despesas, saldo e utilização dos cartões em um único painel.', 'Mais de 30 medidas DAX com regras de negócio documentadas.', 'A demonstração usa dados fictícios.'],
    resources: [
      ['Baixar Power BI para desktop e telefone', 'https://mbenchimol28.github.io/dashboard-financeiro-powerbi/power-bi.zip'],
      ['Ler relatório financeiro', 'https://github.com/mbenchimol28/dashboard-financeiro-powerbi/blob/main/RELATORIO.md']
    ]
  },
  {
    id: 'foco-video-sql', name: 'Foco Vídeo', category: 'Dados & BI',
    description: 'Análise de vídeos do YouTube por título, canal e categoria. PostgreSQL, DAX e R sustentam a importação, a visualização e a reconciliação do recorte.',
    stack: ['PostgreSQL', 'Power BI', 'R', 'Docker'],
    image: 'video.webp', alt: 'Relatório público do Foco Vídeo com indicadores e evolução por publicação',
    metric: ['3.951', 'vídeos na amostra pública'],
    demo: 'https://mbenchimol28.github.io/foco-video-sql/', action: 'Abrir demonstração',
    highlights: ['Rankings de vídeos e canais, com filtros de período e categoria.', 'Carga e reconciliação reproduzíveis com PostgreSQL e R.', 'Amostra pública de Tisha Nawani, sob CC BY 4.0.'],
    resources: [['Baixar Power BI para desktop e telefone', 'https://mbenchimol28.github.io/foco-video-sql/power-bi.zip']]
  },
  {
    id: 'pulso-musical-nosql', name: 'Pulso Musical', category: 'Dados & BI',
    description: 'Análise de faixas e artistas com MongoDB e Power BI. A demonstração explora as reproduções e os gêneros do catálogo público Free Music Archive.',
    stack: ['MongoDB', 'Power BI', 'Python', 'R'],
    image: 'music.webp', alt: 'Relatório público do Pulso Musical com dados do Free Music Archive',
    metric: ['106.574', 'faixas no catálogo público'],
    demo: 'https://mbenchimol28.github.io/pulso-musical-nosql/', action: 'Abrir demonstração',
    highlights: ['Rankings de faixas e artistas, com recortes por gênero.', 'MongoDB, Power BI e R integram análise, visualização e conferência.', 'Dados públicos do Free Music Archive.'],
    resources: [['Baixar Power BI para desktop e telefone', 'https://mbenchimol28.github.io/pulso-musical-nosql/power-bi.zip']]
  },
  {
    id: 'audio-transcriber-public', name: 'Audio Transcriber', category: 'Software',
    description: 'Aplicativo Windows que transcreve áudio e vídeo usando Whisper Large-v3. Exporta legendas por palavra e permite identificar falantes.',
    stack: ['Python', 'Whisper', 'Windows'],
    image: 'audio.webp', alt: 'Aplicativo de transcrição com fila de arquivos e reconhecimento de falantes',
    demo: 'https://github.com/mbenchimol28/audio-transcriber-public/releases/latest', action: 'Ver versão',
    highlights: ['Processamento local de arquivos de áudio e vídeo.', 'Identificação de falantes e exportação de TXT e SRT.', 'Interface e resultados em português.']
  },
  {
    id: 'hangmangame', name: 'Jogo da Forca', category: 'Software',
    description: 'Jogo de terminal em português. Usa os corpora do NLTK como vocabulário e a WordNet para gerar dicas de categoria.',
    stack: ['Python', 'NLTK', 'WordNet']
  },
  {
    id: 'leis', name: 'Leis do Brasil', category: 'Acervos',
    description: 'Fork público de um acervo da legislação brasileira, organizado por esfera. A autoria e o histórico do projeto original estão no GitHub.',
    stack: ['Dados abertos', 'Markdown', 'Python'],
    demo: 'https://github.com/mbenchimol28/leis/blob/main/COBERTURA.md', action: 'Ver cobertura'
  },
  {
    id: 'mbenchimol28', name: 'Perfil no GitHub', category: 'Perfil',
    description: 'Apresentação profissional, ferramentas e projetos selecionados no perfil do GitHub.',
    stack: ['Markdown']
  },
  {
    id: 'mbenchimol28.github.io', name: 'Portfólio de projetos', category: 'Software',
    description: 'Código deste site. Um catálogo de repositórios públicos gerado em Node.js e publicado no GitHub Pages.',
    stack: ['Node.js', 'HTML', 'CSS', 'GitHub Actions'],
    highlights: ['Catálogo atualizado a partir do GitHub.', 'Busca e filtros acessíveis com estado na URL.', 'A página lista todos os projetos mesmo sem JavaScript.']
  }
];
