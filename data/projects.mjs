export const projects = [
  {
    id: 'analise-clientes-olist-sql', name: 'Retenção no e-commerce', category: 'Dados & BI',
    description: 'Segmentação RFM e análise de coortes em 99 mil pedidos reais do Olist. O estudo identifica clientes em risco de abandono e explora o efeito do atraso na nota de atendimento.',
    stack: ['PostgreSQL', 'Python', 'Docker'],
    image: 'olist.webp', alt: 'Gráfico do estudo com a associação entre pontualidade e nota média',
    demo: 'https://github.com/mbenchimol28/analise-clientes-olist-sql#principais-achados', action: 'Ver estudo'
  },
  {
    id: 'reclamacoes-consumidor-gov', name: 'Reclamações do consumidor', category: 'Dados & BI',
    description: 'Uma análise de 4 milhões de reclamações do consumidor.gov.br, com ETL, painel em Streamlit e regressão logística para investigar a resolução dos casos.',
    stack: ['Python', 'DuckDB', 'Streamlit'],
    image: 'consumidor.webp', alt: 'Painel Streamlit com indicadores de volume e resolução de reclamações'
  },
  {
    id: 'dashboard-financeiro-powerbi', name: 'Finanças pessoais', category: 'Dados & BI',
    description: 'Cinco páginas para acompanhar receitas, gastos e fluxo de caixa. A versão publicada usa dados fictícios com a mesma estrutura que foi usada no projeto pessoal.',
    stack: ['Power BI', 'DAX', 'Power Query'],
    image: 'financas.webp', alt: 'Visão geral do relatório financeiro com cartões e evolução mensal',
    demo: 'https://github.com/mbenchimol28/dashboard-financeiro-powerbi/blob/main/RELATORIO.md', action: 'Ler relatório'
  },
  {
    id: 'foco-video-sql', name: 'Foco Vídeo', category: 'Dados & BI',
    description: 'Análise de vídeos do YouTube por título, canal e categoria. PostgreSQL, DAX e R sustentam a importação, a visualização e a reconciliação do recorte.',
    stack: ['PostgreSQL', 'Power BI', 'R', 'Docker'],
    demo: 'https://mbenchimol28.github.io/foco-video-sql/', action: 'Abrir demonstração'
  },
  {
    id: 'pulso-musical-nosql', name: 'Pulso Musical', category: 'Dados & BI',
    description: 'Análise de faixas e artistas com MongoDB e Power BI. A demonstração explora as reproduções e os gêneros do catálogo público Free Music Archive.',
    stack: ['MongoDB', 'Power BI', 'Python', 'R'],
    demo: 'https://mbenchimol28.github.io/pulso-musical-nosql/', action: 'Abrir demonstração'
  },
  {
    id: 'audio-transcriber-public', name: 'Audio Transcriber', category: 'Software',
    description: 'Aplicativo Windows que transcreve áudio e vídeo usando Whisper Large-v3. Exporta legendas por palavra e permite identificar falantes.',
    stack: ['Python', 'Whisper', 'Windows'],
    image: 'audio.webp', alt: 'Aplicativo de transcrição com fila de arquivos e reconhecimento de falantes',
    demo: 'https://github.com/mbenchimol28/audio-transcriber-public/releases/latest', action: 'Ver versão'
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
  }
].map(project => ({ ...project, repository: 'https://github.com/mbenchimol28/' + project.id }));
