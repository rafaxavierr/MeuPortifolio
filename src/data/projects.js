// ============================================================
//  SEUS PROJETOS  —  EDITE AQUI
// ------------------------------------------------------------
//  Cada objeto da lista vira um card na seção "Projetos" e uma
//  página de detalhes (ex.: /#/projeto/lumie-compras).
//
//  Campos importantes para preencher os SEUS links:
//    • liveUrl  -> link do projeto no ar (deixe '' se não tiver)
//    • repoUrl  -> link do código no GitHub (deixe '' se não tiver)
//
//  Para adicionar um novo projeto, copie um bloco inteiro
//  { ... } e cole no final da lista, trocando o "id" por um
//  nome único (sem espaços nem acentos).
//
//  As imagens ficam na pasta /public/projetos/ . Enquanto você
//  não tiver a imagem, deixe "imagem" como null que o site
//  mostra um espaço elegante com um ícone.
// ============================================================

export const projects = [
  {
    id: 'projeto-asas',
    titulo: 'ASAS',
    resumo: 'Site institucional do movimento de mulheres empresárias.',
    descricao:
      'Site do movimento de mulheres empresárias que já têm negócio estabelecido e querem crescer acima da média. O projeto apresenta o movimento e abre a porta de entrada para participar, pelo formulário de candidatura.',
    tags: ['HTML', 'CSS', 'JavaScript', 'PHP'],
    funcionalidades: [
      'Agenda de encontros com filtro por região',
      'Contato direto pelo WhatsApp',
      'Layout responsivo para qualquer tela',
    ],
    imagem: './projetos/asas.jpg',
    galeria: [],
    liveUrl: 'https://rafaxavierr.github.io/ASAS/',
    repoUrl: 'https://github.com/rafaxavierr/ASAS.git',
  },

  {
    id: 'nexa-senai',
    titulo: 'Nexa Senai',
    resumo: 'Plataforma que conecta alunos do SENAI a empresas parceiras.',
    descricao:
      'Plataforma que aproxima alunos e ex-alunos do SENAI das empresas parceiras, reunindo em um só lugar as vagas e oportunidades abertas. O sistema trabalha com três perfis de acesso: aluno e ex-aluno, empresa parceira e administrador.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Python', 'Fetch API', 'Figma'],
    funcionalidades: [
      'Cadastro e login de alunos e ex-alunos',
      'Mural de vagas e oportunidades',
      'Candidatura dos alunos às vagas publicadas',
      'Área exclusiva para empresas parceiras, com acesso autorizado pelo SENAI',
      'Painel administrativo para gestão de empresas, usuários e oportunidades',
    ],
    imagem: './projetos/nexa.jpg',
    galeria: [],
    liveUrl: 'https://nexa-nkp1.onrender.com',
    repoUrl: 'https://github.com/lucassf2008/nexa',
  },
  {
    id: 'multiperfil-industrial',
    titulo: 'Multiperfil · Protótipo Industrial',
    resumo: 'Sistema para controle de produção e rastreabilidade.',
    descricao:
      'Protótipo de um sistema industrial para controle de produção e rastreabilidade de itens. O projeto trabalha com diferentes perfis de usuário e integra funcionalidades de back-end para registro e acompanhamento das etapas de produção.',
    tags: ['HTML', 'CSS', 'JavaScript', 'PHP'],
    funcionalidades: [
      'Múltiplos perfis de usuário',
      'Controle de produção',
      'Rastreabilidade de itens',
      'Integração com back-end',
    ],
    imagem: './projetos/multiperfil.jpg',
    galeria: [],
    liveUrl: 'https://rafaxavierr.github.io/StarSync-MultiPerfil/',
    repoUrl: 'https://github.com/rafaxavierr/StarSync-MultiPerfil.git',
  },
  {
    id: 'glow-finance',
    titulo: 'Glow Finance',
    resumo:
      'Site de finanças para controlar entradas, saídas e saldo do dia a dia.',
    descricao:
      'Aplicativo de finanças pessoais para registrar entradas e saídas e acompanhar o saldo. As despesas aparecem organizadas por categoria, com gráfico e histórico filtrável, e tudo fica salvo no próprio navegador.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    funcionalidades: [
      'Registro de entradas e saídas',
      'Saldo atualizado automaticamente',
      'Gastos por categoria em gráfico',
      'Histórico com filtro por tipo',
    ],
    imagem: './projetos/glow.jpg',
    galeria: [],
    liveUrl: 'https://rafaxavierr.github.io/Glow-Finance/',
    repoUrl: 'https://github.com/rafaxavierr/Glow-Finance.git',
  },
  {
    id: 'gustavo-tang',
    titulo: 'Gustavo Tang',
    resumo: 'Site de biografia e trajetória de um jovem jogador de futebol.',
    descricao:
      'Site que conta a trajetória de Gustavo Tang, jogador de futebol de Mogi das Cruzes, do começo nos campos de terra até virar capitão, treinador e fundador de clube. Em três páginas, reúne história, carreira e vida pessoal, com fotos e destaques do caminho dele no esporte.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    funcionalidades: [
      'Navegação entre três páginas (história, carreira e vida pessoal)',
      'Galeria de fotos com legendas',
      'Layout responsivo para celular e desktop',
    ],
    imagem: './projetos/gustavo.jpg',
    galeria: [],
    liveUrl: 'https://rafaxavierr.github.io/Gustavo-Tang/',
    repoUrl: 'https://github.com/rafaxavierr/Gustavo-Tang.git',
  },
  {
    id: 'lumier-compras',
    titulo: 'Lumier Compras',
    resumo: 'Site de compras com backend em JSON e funcionalidades de CRUD.',
    descricao:
      'O Lumiê Compras é um site de e-commerce desenvolvido com foco em uma experiência de compra simples, moderna e responsiva. O projeto conta com backend em JSON e funcionalidades de CRUD para gerenciamento de produtos.',
    tags: ['HTML', 'CSS', 'JavaScript', 'JSON'],
    funcionalidades: [
      'Layout responsivo',
      'Cadastro, edição e exclusão de produtos (CRUD)',
      'Carrinho de compras',
      'Design clean e intuitivo',
    ],
    imagem: './projetos/lumier.jpg',
    galeria: [], // ex.: ['./projetos/lumie-1.png', './projetos/lumie-2.png']
    liveUrl: 'https://rafaxavierr.github.io/Lumier/',
    repoUrl: 'https://github.com/rafaxavierr/Lumier.git',
  },
]
