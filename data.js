/* =========================================================
   CONTEÚDO DO PORTFÓLIO — edite aqui para atualizar o site.
   Cada projeto é um bloco. Campos vazios simplesmente não aparecem.
   Imagens ficam em assets/img/ e vídeos em assets/video/.
   ========================================================= */

window.CATEGORIAS = [
  { id: "copy", nome: "Redação e Copywriting" },
  { id: "campanhas", nome: "Campanhas e Estratégias" },
  { id: "social", nome: "Social Media e Conteúdo" },
  { id: "audiovisual", nome: "Produção Audiovisual" },
  { id: "roteiro", nome: "Roteiros e Storytelling" },
  { id: "institucional", nome: "Comunicação Institucional" },
  { id: "cultural", nome: "Projetos Culturais e Acadêmicos" }
];

const img = (n) => "assets/img/" + n + ".webp";

window.PROJETOS = [
  {
    id: "crab-redes",
    titulo: "Redes do CRAB",
    subtitulo: "De 42,6 mil para 52,8 mil seguidores",
    empresa: "CRAB — Centro Sebrae de Referência do Artesanato Brasileiro",
    periodo: "Ago 2025 – Jul 2026",
    papel: "Estagiária de Comunicação",
    cor: "verde",
    destaque: true,
    capa: img("crab-s1-adornos"),
    categorias: ["social", "cultural"],
    contexto: "O CRAB é o centro do Sebrae dedicado ao artesanato brasileiro, na Praça Tiradentes, no Centro do Rio. O Instagram da instituição divulga exposições, mestres artesãos, o acervo e a programação gratuita do espaço.",
    participacao: [
      "Gestão, criação, programação e adaptação de conteúdo para as redes sociais",
      "Cobertura de eventos e exposições, com captação e edição de vídeo"
    ],
    resultados: [
      { valor: "+100", rotulo: "conteúdos produzidos" },
      { valor: "42,6 mil → 52,8 mil", rotulo: "seguidores durante o estágio" },
      { valor: "+24%", rotulo: "de crescimento da base" }
    ],
    galerias: [
      {
        titulo: "Feed: séries sobre o artesanato brasileiro",
        itens: [
          { src: img("crab-s1-adornos"), alt: "Post da série Objetos Artesanais: Adornos e Miçangas, identidade ancestral no artesanato indígena brasileiro" },
          { src: img("crab-s2-vaqueiro"), alt: "Post sobre a escultura Vaqueiro Velho, personagem marcante do sertão nordestino" },
          { src: img("crab-s3-haiti"), alt: "Post Brasil x Haiti: em campo o jogo separa, no artesanato a cultura aproxima" },
          { src: img("crab-s4-brilho"), alt: "Post Brilho latino, bordado brasileiro, sobre figurino bordado por artesã mineira" },
          { src: img("crab-s5-acre"), alt: "Post Mosaico Acre, mapeamento cultural do artesanato brasileiro" },
          { src: img("crab-perfil"), alt: "Perfil do CRAB Sebrae no Instagram" }
        ]
      }
    ]
  },
  {
    id: "crab-reels",
    titulo: "Reels do CRAB",
    subtitulo: "Roteiro, captação e edição",
    empresa: "CRAB Sebrae",
    periodo: "Ago 2025 – Jul 2026",
    papel: "Roteiro, captação e edição",
    cor: "pink",
    destaque: true,
    capa: "assets/img/reel-arte-dos-mestres-poster.jpg",
    categorias: ["audiovisual", "roteiro", "cultural"],
    contexto: "Vídeos curtos para o Instagram do CRAB que apresentam o espaço, o novo portal e os conteúdos sobre artesanato brasileiro. Cada reel parte de um briefing com tema e objetivo definidos.",
    processo: ["Roteiro", "Captação", "Edição"],
    reels: [
      {
        video: "assets/video/reel-arte-dos-mestres.mp4",
        poster: "assets/img/reel-arte-dos-mestres-poster.jpg",
        tema: "[CRAB indica] Arte dos Mestres 2024 | André Menezes",
        briefing: "Vídeo indicando um documentário disponível no Portal do CRAB",
        objetivo: "Gerar curiosidade e incentivar o público a assistir ao documentário completo",
        metricas: { views: "4.827", curtidas: "217", comentarios: "14" }
      },
      {
        video: "assets/video/reel-novo-portal.mp4",
        poster: "assets/img/reel-novo-portal-poster.jpg",
        tema: "Novo Portal do CRAB: o lugar onde você pode encontrar tudo sobre o artesanato brasileiro",
        briefing: "Vídeo apresentando o novo Portal do CRAB",
        objetivo: "Apresentar o novo portal e captar mais acessos aos diferentes materiais disponíveis",
        metricas: { views: "5.787", curtidas: "235", comentarios: "8" }
      },
      {
        video: "assets/video/reel-visita-guiada.mp4",
        poster: "assets/img/reel-visita-guiada-poster.jpg",
        tema: "Visita guiada pelo conjunto arquitetônico do CRAB",
        briefing: "Vídeo falando sobre a visita guiada pelo prédio do CRAB",
        objetivo: "Apresentar a visita guiada e captar mais visitantes",
        metricas: { views: "4.259", curtidas: "346", comentarios: "22" }
      }
    ]
  },
  {
    id: "crab-mata-viva",
    titulo: "Mata Viva no Google Arts & Culture",
    subtitulo: "Carrossel de copy",
    empresa: "CRAB Sebrae",
    periodo: "Ago 2025 – Jul 2026",
    papel: "Copy",
    cor: "mata",
    capa: img("crab-mv1"),
    categorias: ["copy", "cultural"],
    contexto: "Carrossel que leva a exposição Mata Viva, encerrada no espaço físico, para o público online: a mostra passou a ficar disponível no Google Arts & Culture.",
    objetivo: "Convidar quem não visitou, e quem quer rever, a explorar a exposição pelo Portal do CRAB no Google Arts & Culture.",
    galerias: [
      {
        titulo: "Carrossel completo",
        itens: [
          { src: img("crab-mv1"), alt: "Capa: Não deu tempo de conhecer a exposição Mata Viva no CRAB? Agora pode conhecê-la pelo Google Arts & Culture" },
          { src: img("crab-mv2"), alt: "Mata Viva reuniu mais de 266 obras produzidas por 65 mestres e artesãos de diferentes regiões do Brasil" },
          { src: img("crab-mv3"), alt: "Se você visitou, é uma oportunidade para rever a exposição com calma; se não conheceu, é a chance de explorar" },
          { src: img("crab-mv4"), alt: "Acesse o Portal do CRAB no Google Arts & Culture e conheça o acervo completo e tours imersivos" }
        ]
      }
    ]
  },
  {
    id: "crab-nova-mostra",
    titulo: "Vem novidade aí!",
    subtitulo: "Carrossel de bastidores da nova mostra",
    empresa: "CRAB Sebrae",
    periodo: "Ago 2025 – Jul 2026",
    papel: "Copy",
    cor: "laranja",
    capa: img("crab-m1-capa"),
    categorias: ["copy", "social", "cultural"],
    contexto: "Carrossel com fotos da montagem de uma nova exposição, publicado antes da abertura. O formato em papel rasgado convida a arrastar e espiar os bastidores.",
    objetivo: "Criar expectativa para a próxima mostra e puxar conversa: a última tela pede que o público comente qual será o próximo estado a desembarcar no CRAB.",
    galerias: [
      {
        titulo: "Carrossel completo",
        itens: [
          { src: img("crab-m1-capa"), alt: "Capa: Vem novidade aí! Nova mostra no CRAB. Aperte a bolinha e arraste para o lado" },
          { src: img("crab-m2"), alt: "Bastidores da montagem da exposição" },
          { src: img("crab-m4"), alt: "Bastidores da montagem da exposição" },
          { src: img("crab-m5"), alt: "Bastidores da montagem da exposição" },
          { src: img("crab-m6"), alt: "Bastidores da montagem da exposição" },
          { src: img("crab-m7-final"), alt: "Última tela: Comenta aí qual será o próximo estado a desembarcar no CRAB!" }
        ]
      }
    ]
  },
  {
    id: "fluxxo-copa",
    titulo: "O Que Fazer em Copa",
    subtitulo: "Guia de Copacabana nas redes",
    empresa: "Fluxxo Comunicação · cliente O Que Fazer em Copa",
    periodo: "Ago 2024 – Jul 2025",
    papel: "Copy e social media",
    cor: "vermelho",
    destaque: true,
    capa: img("copa-c1-namoro"),
    categorias: ["copy", "social", "campanhas"],
    contexto: "Perfil que funciona como guia de turismo, gastronomia e lazer em Copacabana. O conteúdo combina dicas de lugares, curiosidades do bairro e chamadas para o público participar.",
    participacao: [
      "Produção de textos e conteúdos para o perfil, com linguagem alinhada ao público do cliente",
      "Apoio na construção de pautas e estratégias digitais"
    ],
    galerias: [
      {
        titulo: "Copy",
        itens: [
          { src: img("copa-c1-namoro"), alt: "Vai dar namoro em Copacabana! Dicas de lugares para curtir juntinhos no dia 12" },
          { src: img("copa-c2-emiliano"), alt: "Tela do carrossel: Emiliano, Av. Atlântica" },
          { src: img("copa-c3-fairmont"), alt: "Tela do carrossel: Fairmont Rio, Av. Atlântica" },
          { src: img("copa-c4-farrapos"), alt: "Tela do carrossel: Farrapos, Av. Atlântica" },
          { src: img("copa-c5-zagga"), alt: "Tela do carrossel: Zagga Pizza Bar, Rua Ronald de Carvalho" }
        ]
      },
      {
        titulo: "Social media",
        itens: [
          { src: img("copa-s1-desafio"), alt: "#DesafioEmCopa: Mostre Copacabana através do seu olhar!" },
          { src: img("copa-s2-turistas"), alt: "Turistas se encantam com o Rio e esticam as férias após o Carnaval" },
          { src: img("copa-s3-top3"), alt: "Top 3 cantinhos secretos em Copa de que até os cariocas esquecem" },
          { src: img("copa-s4-vocesabia"), alt: "Você sabia? 5 dos maiores shows da história foram em Copacabana" },
          { src: img("copa-s5-pactos"), alt: "Pactos para Reflorestar a Terra chega ao palco do Sesc Copacabana" },
          { src: img("copa-perfil"), alt: "Perfil O Que Fazer em Copa no Instagram" }
        ]
      }
    ]
  },
  {
    id: "fluxxo-sinfrerj",
    titulo: "Sinfrerj Fretamento",
    subtitulo: "Fretamento contado como história do dia a dia",
    empresa: "Fluxxo Comunicação · cliente Sinfrerj",
    periodo: "Ago 2024 – Jul 2025",
    papel: "Copy e social media",
    cor: "amarelo",
    destaque: true,
    capa: img("sin-c1-amor"),
    categorias: ["copy", "social", "campanhas"],
    contexto: "O Sinfrerj é o sindicato das empresas de transporte de passageiros por fretamento do estado do Rio de Janeiro. A série de copy transforma pequenos momentos da viagem em frases curtas e afetivas.",
    participacao: [
      "Produção de textos publicitários e conteúdos para redes sociais",
      "Apoio na construção de pautas e estratégias digitais"
    ],
    galerias: [
      {
        titulo: "Copy: série de momentos",
        itens: [
          { src: img("sin-c1-amor"), alt: "Amor de verdade? A gente vê no embarque" },
          { src: img("sin-c2-ponto"), alt: "Espera no ponto" },
          { src: img("sin-c3-janela"), alt: "Guarda o banco da janela sem nem perguntar" },
          { src: img("sin-c4-fone"), alt: "Divide o fone sem reclamar da música" },
          { src: img("sin-c5-cochilo"), alt: "Segura a cabeça no cochilo da ida" }
        ]
      },
      {
        titulo: "Social media",
        itens: [
          { src: img("sin-s6-pascoa"), alt: "Na Páscoa, o único engarrafamento que queremos é de chocolates" },
          { src: img("sin-s1-lembrete"), alt: "Lembrete: não deixe para amanhã o transporte fretado que você pode escolher hoje" },
          { src: img("sin-s3-verao"), alt: "Dica para o verão: escolha o transporte fretado" },
          { src: img("sin-s5-equipe"), alt: "Vamos otimizar o deslocamento da sua equipe? Menos estresse, mais produtividade" },
          { src: img("sin-s2-prevencao"), alt: "No trajeto da vida, a prevenção é importante" },
          { src: img("sin-s4-vocesabia"), alt: "Você sabia? Um único ônibus fretado pode substituir até 40 carros no trânsito" },
          { src: img("sin-perfil"), alt: "Perfil Sinfrerj Fretamento no Instagram" }
        ]
      }
    ]
  },
  {
    id: "fluxxo-hyggelig",
    titulo: "Spaço Hyggelig",
    subtitulo: "Bem-estar e autocuidado em palavras calmas",
    empresa: "Fluxxo Comunicação · cliente Spaço Hyggelig",
    periodo: "Ago 2024 – Jul 2025",
    papel: "Copy e social media",
    cor: "turquesa",
    capa: img("hyg-c1-rituais"),
    categorias: ["copy", "social", "campanhas"],
    contexto: "Espaço de bem-estar e autocuidado inspirado no conceito dinamarquês hygge. A comunicação pede um tom acolhedor, com frases curtas e convites a pequenas pausas.",
    participacao: [
      "Produção de textos e conteúdos para o perfil, com tom alinhado à proposta da marca",
      "Apoio na construção de pautas e estratégias digitais"
    ],
    galerias: [
      {
        titulo: "Copy: 3 rituais antes de dormir",
        itens: [
          { src: img("hyg-c1-rituais"), alt: "3 rituais antes de dormir que acolhem sua mente" },
          { src: img("hyg-c2-cha"), alt: "Um chá quente: aquece o corpo e acalma o coração" },
          { src: img("hyg-c3-caderno"), alt: "Um caderno para descarregar o dia: esvaziar a mente é dar espaço para a paz" },
          { src: img("hyg-c4-respiracao"), alt: "Uma respiração profunda com os olhos fechados por um minuto" },
          { src: img("hyg-c5-dormir"), alt: "Dormir não é pausa. É um encontro com você mesmo" }
        ]
      },
      {
        titulo: "Social media",
        itens: [
          { src: img("hyg-s1-desafio"), alt: "Desafio: sete dias de autocuidado" },
          { src: img("hyg-s2-livro"), alt: "Um livro para inspirar bem-estar e aconchego na sua vida: O Segredo da Dinamarca" },
          { src: img("hyg-s3-playlist"), alt: "Transforme sua casa do jeito Hygge! Crie sua playlist de bem-estar" },
          { src: img("hyg-s4-gratidao"), alt: "Descubra qual é o poder da gratidão sobre o seu corpo e a sua mente" },
          { src: img("hyg-s6-velas"), alt: "Quer transformar a sua casa em um ambiente Hygge?" },
          { src: img("hyg-s5-momento"), alt: "A cada momento, uma oportunidade de se conectar" },
          { src: img("hyg-perfil"), alt: "Perfil Spaço Hyggelig no Instagram" }
        ]
      }
    ]
  },
  {
    id: "smc-apresentacoes",
    titulo: "Apresentações que organizam a cultura",
    subtitulo: "Dados, gráficos e indicadores para reuniões",
    empresa: "Secretaria Municipal de Cultura — Prefeitura do Rio de Janeiro",
    periodo: "Set 2026 – atual",
    papel: "Assistente",
    cor: "mata",
    capa: "",
    capaTexto: "Dados, gráficos e pautas",
    categorias: ["institucional"],
    contexto: "Na Secretaria Municipal de Cultura, a comunicação passa por transformar informação de projetos, pautas e editais em materiais claros para reuniões e decisões.",
    participacao: [
      "Desenvolvimento de apresentações institucionais para reuniões, organizando e adaptando conteúdos a partir de materiais de referência",
      "Elaboração de apresentações com dados, gráficos e indicadores, além de materiais para comunicar informações, projetos e pautas",
      "Estruturação e organização de informações para facilitar a compreensão e a apresentação de conteúdos"
    ],
    entregas: ["Apresentações institucionais", "Gráficos e indicadores", "Materiais de comunicação de projetos e pautas"]
  },
  {
    id: "bonde-films",
    titulo: "Bonde Films",
    subtitulo: "Documentário acadêmico sobre o ODS 16",
    empresa: "UNISUAM · Publicidade e Propaganda",
    periodo: "Durante a graduação",
    papel: "Produção audiovisual acadêmica",
    cor: "vermelho",
    capa: "",
    categorias: ["audiovisual", "roteiro", "cultural"],
    contexto: "Canal no YouTube que reúne os vídeos produzidos para trabalhos do curso de Publicidade e Propaganda. Cada vídeo segue o tema escolhido no semestre.",
    objetivo: "Tratar de um tema da agenda de Objetivos de Desenvolvimento Sustentável da ONU, o ODS 16, em formato de documentário sobre casos de violência contra menores de idade.",
    links: [{ rotulo: "Assistir no YouTube", url: "https://www.youtube.com/@bondefilms_" }],
    linkExterno: "https://www.youtube.com/@bondefilms_"
  }
];

window.TRAJETORIA = [
  {
    periodo: "Set 2026 – atual",
    cargo: "Assistente",
    lugar: "Secretaria Municipal de Cultura · Prefeitura do Rio",
    cor: "mata",
    itens: [
      "Apresentações institucionais para reuniões, adaptadas de materiais de referência",
      "Apresentações com dados, gráficos e indicadores",
      "Organização de informações sobre projetos, pautas e editais"
    ]
  },
  {
    periodo: "Ago 2025 – Jul 2026",
    cargo: "Estagiária de Comunicação",
    lugar: "CRAB · Centro Sebrae de Referência do Artesanato Brasileiro",
    cor: "verde",
    itens: [
      "Gestão, criação, programação e adaptação de conteúdo para redes sociais",
      "Cobertura de eventos e exposições, com captação e edição de vídeo",
      "Seguidores de 42,6 mil para 52,8 mil durante o estágio"
    ]
  },
  {
    periodo: "Ago 2024 – Jul 2025",
    cargo: "Estagiária em Redação / Social Media",
    lugar: "Fluxxo Comunicação",
    cor: "vermelho",
    itens: [
      "Textos publicitários e conteúdo para redes sociais, blogs, e-mails e campanhas",
      "Apoio na construção de pautas e estratégias digitais para várias contas"
    ]
  }
];

window.FERRAMENTAS = ["Canva", "CapCut", "Premiere Rush", "Photoshop", "Adobe Express", "PowerPoint", "Excel", "Word", "Trello"];
