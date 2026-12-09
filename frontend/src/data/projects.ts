export type Platform = "Play Store" | "Steam" | "Github" | "Behance" | "Website";

export interface Project {
  id: string;
  image?: string;
  link?: string;
  platform?: Platform;
  icon?: string;
  bannerImage: string;
  bannerImageMobile?: string;
  tags: string[];
  gallery: string[];
  testimonial?: {
    text: string;
    author: string;
  };
  accentColor: string;
  pt: {
    title: string;
    shortDescription: string;
    client: string;
    fullDescription: string;
  };
  en: {
    title: string;
    shortDescription: string;
    client: string;
    fullDescription: string;
  };
  es: {
    title: string;
    shortDescription: string;
    client: string;
    fullDescription: string;
  };
}

export const projects: Project[] = [
  {
    id: "tales-of-bloomrise",
    image: "https://i.imgur.com/oqGH9Fu.png",
    link: "https://store.steampowered.com/app/4383630/Tales_of_Bloomrise/",
    platform: "Steam",
    icon: "https://i.imgur.com/awGFzhq.png",
    bannerImage: "https://i.imgur.com/Q9TSPc0.png",
    bannerImageMobile: "https://i.imgur.com/3ZEVz4K.png",
    tags: ["Unity", "C#", "Pc Game", "Mobile Game"],
    gallery: [
      "https://i.imgur.com/04QIhRA.png",
      "https://i.imgur.com/6EUpvVa.png",
      "https://i.imgur.com/uHj0Bs7.png",
      "https://i.imgur.com/MA9RPIk.png",
      "https://i.imgur.com/C1uxbW1.png",
      "https://i.imgur.com/xRjd87h.png",
    ],
    accentColor: "#16cc1cff",
    pt: {
      title: "Tales of Bloomrise",
      shortDescription:
        "Explore dungeons e desvende os mistérios de Bloomrise.",
      client: "Whiskline Studio",
      fullDescription:
        "Você é Rayy, uma jovem aventureira acolhida pela vila, que agora deve retribuir essa proteção. Sua jornada é um equilíbrio entre a luz do sol e a escuridão dos dungeons. Explore os dungeons, derrote monstros e descubra os mistérios de Bloomrise. O jogo apresenta uma mistura única de ação e exploração, com foco em criar um mundo imersivo cheio de segredos e desafios. Desenvolvido em Unity, Tales of Bloomrise oferece uma rica experiência narrativa combinada com mecânicas de jogo envolventes.",
    },
    en: {
      title: "Tales of Bloomrise",
      shortDescription:
        "Explore dungeons and unravel the mysteries of Bloomrise.",
      client: "Whiskline Studio",
      fullDescription:
        "You are Rayy, a young adventurer welcomed by the village, who must now return that protection. Your journey is a balance between the sunlight and the darkness of the dungeons. Explore the dungeons, defeat monsters, and uncover the mysteries of Bloomrise. The game features a unique blend of action and exploration, with a focus on creating an immersive world filled with secrets and challenges. Developed in Unity, Tales of Bloomrise offers a rich narrative experience combined with engaging gameplay mechanics.",
    },
    es: {
      title: "Tales of Bloomrise",
      shortDescription:
        "Explora mazmorras y desvela os misterios de Bloomrise.",
      client: "Whiskline Studio",
      fullDescription:
        "Eres Rayy, una joven aventurera acogida por la aldea, que ahora debe devolver esa protección. Tu viaje es un equilibrio entre la luz del sol y la oscuridad de las mazmorras. Explora las mazmorras, derrota monstruos y descubre los misterios de Bloomrise. El juego presenta una mezcla única de acción y exploración, con un enfoque en crear un mundo inmersivo lleno de secretos y desafíos. Desarrollado en Unity, Tales of Bloomrise ofrece una rica experiencia narrativa combinada con mecánicas de juego envolventes.",
    },
  },
  {
    id: "receyta",
    image: "https://i.imgur.com/I76fHF8.png",
    link: "https://play.google.com/store/apps/details?id=com.whisklinestudio.receyta",
    platform: "Play Store",
    icon: "https://i.imgur.com/CmBMURH.png",
    bannerImage:
      "https://i.imgur.com/I76fHF8.png",
    tags: ["Flutter", "UI/UX Design", "Prototyping"],
    accentColor: "#FF5A38",
    pt: {
      title: "Receyta",
      shortDescription:
        "Guarde o que você realmente cozinha, planeje a semana e deixe a lista de compras se montar sozinha a partir das receitas que você escolheu fazer.",
      client: "Whiskline Studio",
      fullDescription:
        "O Receyta é um aplicativo de planejamento de refeições que permite aos usuários salvar receitas, planejar suas refeições semanais e gerar automaticamente uma lista de compras com base nas receitas selecionadas. O design do aplicativo foi focado em criar uma experiência intuitiva e agradável, facilitando o gerenciamento das refeições e compras dos usuários.",
    },
    en: {
      title: "Receyta",
      shortDescription:
        "Save what you really cook, plan the week and let the shopping list build itself from the recipes you choose to make.",
      client: "Whiskline Studio",
      fullDescription:
        "Receyta is a meal planning app that allows users to save recipes, plan their weekly meals, and automatically generate a shopping list based on the selected recipes. The app's design focused on creating an intuitive and pleasant experience, making it easier for users to manage their meals and shopping.",
    },
    es: {
      title: "Receyta",
      shortDescription:
        "Guarda lo que realmente cocinas, planifica la semana y deja que la lista de compras se genere automáticamente a partir de las recetas que elijas hacer.",
      client: "Whiskline Studio",
      fullDescription:
        "Receyta es una aplicación de planificación de comidas que permite a los usuarios guardar recetas, planificar sus comidas semanales y generar automáticamente una lista de compras basada en las recetas seleccionadas. El diseño de la aplicación se centró en crear una experiencia intuitiva y agradable, facilitando la gestión de las comidas y compras de los usuarios.",
    },
    gallery: [
      "https://i.imgur.com/bEfB4j4.jpeg",
      "https://i.imgur.com/quF5Rj4.jpeg",
      "https://i.imgur.com/dEo2omj.jpeg",
      "https://i.imgur.com/DHw3X3D.jpeg",
      "https://i.imgur.com/dEo2omj.jpeg",
      "https://i.imgur.com/7SUjVKK.jpeg",
      "https://i.imgur.com/dRImex6.jpeg",
    ],
  },
  {
    id: "showbook",
    image: "https://i.imgur.com/gE5RbVE.jpeg",
    link: "https://www.behance.net/gallery/217410565/ShowBook",
    platform: "Behance",
    icon: "https://i.imgur.com/y2csmZ8.png",
    bannerImage: "https://i.imgur.com/gE5RbVE.jpeg",
    tags: ["Figma", "UI/UX Design", "Prototyping"],
    accentColor: "#3b82f6",
    pt: {
      title: "ShowBook",
      shortDescription:
        "Um diário de shows para registrar e guardar memórias de cada show assistido.",
      client: "Projeto Conceitual",
      fullDescription:
        "ShowBook é um conceito de aplicativo mobile focado em amantes de música ao vivo. O desafio foi criar uma interface intuitiva e visualmente atraente que permitisse aos usuários catalogar shows, adicionar fotos, notas e criar uma linha do tempo musical de suas vidas. Todo o design foi desenvolvido no Figma, desde o wireframe até o protótipo de alta fidelidade.",
    },
    en: {
      title: "ShowBook",
      shortDescription:
        "A concert diary to record and save memories from each attended show.",
      client: "Conceptual Project",
      fullDescription:
        "ShowBook is a mobile app concept focused on live music lovers. The challenge was to create an intuitive and visually appealing interface that allows users to catalog concerts, add photos, notes, and create a musical timeline of their lives. The entire design was developed in Figma, from wireframes to high-fidelity prototypes.",
    },
    es: {
      title: "ShowBook",
      shortDescription:
        "Un diario de conciertos para registrar y guardar recuerdos de cada show asistido.",
      client: "Proyecto Conceptual",
      fullDescription:
        "ShowBook es un concepto de aplicación móvil enfocado en los amantes de la música en vivo. El desafío fue crear una interfaz intuitiva y visualmente atractiva que permitiera a los usuarios catalogar conciertos, añadir fotos, notas y crear una línea de tiempo musical de sus vidas. Todo el diseño fue desarrollado en Figma, desde el wireframe hasta el prototipo de alta fidelidad.",
    },
    gallery: [],
  },
  {
    id: "quantum-drive",
    image:
      "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2707960/header.jpg?t=1727981943",
    link: "https://store.steampowered.com/app/2707960/Quantum_Drive/",
    platform: "Steam",
    icon: "https://i.imgur.com/jU5sKtb.png",
    bannerImage:
      "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2707960/ss_ca49bcece1144cfbdd77c5924342d8bc24cdc14f.jpg",
    tags: ["Unreal Engine", "C++", "PC Game"],
    accentColor: "#f63b3bff",
    pt: {
      title: "Quantum Drive",
      shortDescription:
        "Intensidade e velocidade, onde as ruas são seu playground.",
      client: "Whiskline Studio",
      fullDescription:
        "Quantum Drive é um jogo de corrida arcade de alta velocidade para PC. Desenvolvido na Unreal Engine, o foco foi criar uma sensação de velocidade extrema e uma jogabilidade responsiva. O projeto incluiu modelagem 3D de veículos, design de pistas urbanas e implementação de uma física de condução arcade.",
    },
    en: {
      title: "Quantum Drive",
      shortDescription:
        "Intensity and speed, where the streets are your playground.",
      client: "Whiskline Studio",
      fullDescription:
        "Quantum Drive is a high-speed arcade racing game for PC. Developed in Unreal Engine, the focus was to create a sense of extreme speed and responsive gameplay. The project included 3D vehicle modeling, urban track design, and the implementation of an arcade driving physics.",
    },
    es: {
      title: "Quantum Drive",
      shortDescription:
        "Intensidad y velocidad, donde las calles son tu patio de recreo.",
      client: "Whiskline Studio",
      fullDescription:
        "Quantum Drive es un juego de carreras arcade de alta velocidad para PC. Desarrollado en Unreal Engine, el enfoque fue crear una sensación de velocidad extrema y una jugabilidad receptiva. El proyecto incluyó el modelado 3D de vehículos, el diseño de pistas urbanas y la implementación de una física de conducción arcade.",
    },
    gallery: [
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2707960/ss_c843d13a21eae787909928f46f60c3c7ff33913d.jpg?t=1755542125",
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2707960/ss_ab48390d130ecd60eff20014a6be21a115845a96.jpg?t=1755542125",
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2707960/ss_59ad1937684c5fbf51df50f0f90ab1cb65c8697c.jpg?t=1755542125",
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2707960/ss_a13a82716c455867ea90b47c2d5ab2f14a0c6d46.jpg?t=1755542125",
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2707960/ss_2cfd58b7bcb60bedb75684e7ef7d8ea077d8b18b.jpg?t=1755542125",
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2707960/ss_1d47b53fe25d8c7f2b9acdc32658d1de20e1b94a.jpg?t=1755542125",
    ],
  },
  {
    id: "purr-cafe",
    image: "https://i.imgur.com/U6tJ87Z.png",
    link: "https://play.google.com/store/apps/details?id=com.minelli.com.unityPurrCafe",
    platform: "Play Store",
    icon: "https://i.imgur.com/KC72PUv.png",
    bannerImage: "https://i.imgur.com/U6tJ87Z.png",
    tags: ["Unity", "C#", "Mobile Game", "Simulation"],
    accentColor: "#f6893bff",
    pt: {
      title: "Purr Café",
      shortDescription:
        "Purr Cafe: Gerencie seu café de gatos, cozinhe e personalize!",
      client: "Whiskline Studio",
      fullDescription:
        "Purr Café é um acolhedor jogo de simulação onde os jogadores gerenciam seu próprio café com gatos. O desafio foi balancear a jogabilidade between cozinhar, decorar o café e cuidar dos gatos, criando um loop de gameplay relaxante e viciante. A arte 2D foi criada para ser fofa e convidativa.",
    },
    en: {
      title: "Purr Café",
      shortDescription: "Purr Cafe: Manage your cat cafe, cook, and customize!",
      client: "Whiskline Studio",
      fullDescription:
        "Purr Café is a cozy simulation game where players manage their own cat cafe. The challenge was to balance gameplay between cooking, decorating the cafe, and taking care of the cats, creating a relaxing and addictive gameplay loop. The 2D art was designed to be cute and inviting.",
    },
    es: {
      title: "Purr Café",
      shortDescription:
        "Purr Cafe: ¡Gestiona tu café de gatos, cocina y personaliza!",
      client: "Whiskline Studio",
      fullDescription:
        "Purr Café es un acogedor juego de simulación donde los jugadores gestionan su propio café con gatos. El desafío fue equilibrar la jugabilidad entre cocinar, decorar el café y cuidar de los gatos, creando un bucle de juego relajante y adictivo. El arte 2D fue diseñado para ser tierno e invitador.",
    },
    gallery: [
      "https://play-lh.googleusercontent.com/HbQ36ZKeD0DoB4eOGNs6N1WlavAkn4rM_hBTkQb8NvyDDCb8GHIkUnma5xYNiMs4HA=w2560-h1440-rw",
      "https://play-lh.googleusercontent.com/bQvh2xArthcuXu41NOfnJ87e7YRoTA05h0nKge5gonNzmjhwjIP6AZCbYjYeGSjg=w2560-h1440-rw",
      "https://play-lh.googleusercontent.com/RRSJIakL0-c3vd9ovqx_lW_LoNdLjFvXwsK7cqUiFeq4g__3_mOqv9HzGIL9_I3tTg=w2560-h1440-rw",
    ],
  },
  {
    id: "receyta-website",
    image: "https://i.imgur.com/RZiLW5F.png",
    icon: "https://i.imgur.com/CmBMURH.png",
    link: "https://receyta.whisklinestudio.com/",
    platform: "Website",
    bannerImage: "https://i.imgur.com/RZiLW5F.png",
    tags: ["Web", "UI/UX Design", "Landing Page"],
    accentColor: "#FF5A38",
    pt: {
      title: "Receyta Website",
      shortDescription:
        "Site de apresentação do app Receyta: receitas, planejamento semanal e lista de compras automática.",
      client: "Whiskline Studio",
      fullDescription:
        "Site oficial do aplicativo Receyta, criado para apresentar seus principais recursos: salvar receitas, planejar a semana e gerar a lista de compras automaticamente. O design mantém a identidade visual do app, com foco em clareza, responsividade e em levar o visitante até a página do aplicativo.",
    },
    en: {
      title: "Receyta Website",
      shortDescription:
        "Showcase website for the Receyta app: recipes, weekly planning and an automatic shopping list.",
      client: "Whiskline Studio",
      fullDescription:
        "Official website for the Receyta app, created to present its main features: saving recipes, planning the week and automatically generating the shopping list. The design keeps the app's visual identity, focusing on clarity, responsiveness and guiding visitors to the app's page.",
    },
    es: {
      title: "Receyta Website",
      shortDescription:
        "Sitio de presentación de la app Receyta: recetas, planificación semanal y lista de compras automática.",
      client: "Whiskline Studio",
      fullDescription:
        "Sitio oficial de la aplicación Receyta, creado para presentar sus principales funciones: guardar recetas, planificar la semana y generar automáticamente la lista de compras. El diseño mantiene la identidad visual de la app, con foco en la claridad, la responsividad y en llevar al visitante a la página de la aplicación.",
    },
    gallery: [
      "https://i.imgur.com/RZiLW5F.png",
      "https://i.imgur.com/dtf70EQ.png",
      "https://i.imgur.com/Q07XLE8.png",
    ],
  },
  {
    id: "comunicativa",
    image: "https://i.imgur.com/WZXvJsk.png",
    link: "https://www.behance.net/gallery/205064669/ComunicATIVA-app-design",
    platform: "Behance",
    icon: "https://i.imgur.com/Ral8gZ6.png",
    bannerImage:
      "https://raw.githubusercontent.com/joseminelli/joseminelli/refs/heads/main/img/comunicativa.png",
    tags: ["Figma", "UI/UX Design", "Accessibility"],
    accentColor: "#b23bf6ff",
    pt: {
      title: "ComunicATIVA",
      shortDescription:
        "Uma solução digital e personalizável para comunicação alternativa.",
      client: "Projeto Acadêmico",
      fullDescription:
        "Este projeto de UI/UX visa criar uma ferramenta de comunicação alternativa e aumentativa (CAA) digital. Focado em acessibilidade, o design do ComunicATIVA foi pensado para ser altamente personalizável e fácil de usar por pessoas com dificuldades de fala, transformando um tablet ou smartphone em uma poderosa prancha de comunicação.",
    },
    en: {
      title: "ComunicATIVA",
      shortDescription:
        "A digital and customizable solution for alternative communication.",
      client: "Academic Project",
      fullDescription:
        "This UI/UX project aims to create a digital augmentative and alternative communication (AAC) tool. Focused on accessibility, the design of ComunicATIVA was conceived to be highly customizable and easy to use for people with speech difficulties, turning a tablet or smartphone into a powerful communication board.",
    },
    es: {
      title: "ComunicATIVA",
      shortDescription:
        "Una solución digital y personalizable para la comunicación alternativa.",
      client: "Proyecto Académico",
      fullDescription:
        "Este proyecto de UI/UX busca crear una herramienta de comunicación aumentativa y alternativa (CAA) digital. Enfocado en la accesibilidad, el diseño de ComunicATIVA fue pensado para ser altamente personalizable y fácil de usar por personas con dificultades de habla, transformando una tablet o smartphone en una poderosa tabla de comunicación.",
    },
    gallery: [
      "https://lh3.googleusercontent.com/VMgCVxUnc3onUe7aBqkzd2pjKj8Ovad4oxgLyNlj1rXyg80xN4dyxOu4DxENbu8s16OttBO8wtROXenyRdgbOQ=s2340",
      "https://lh3.googleusercontent.com/DDpm9zVjOSSzc5tvplh6eMmzgPvy5INjKls5YnHp9WS_oIk3qGePkxeNoJ2Joq2VYrWIxqXWgn_qTG40FaIf8A=s2340",
      "https://lh3.googleusercontent.com/x7ibX8-VqIYc4FagU94igAtwGuHMdX90qtylh9ilyKEPzRhlVSSVwoz1waoh9CULb65qQWyN6P6qHLo_UDlM",
    ],
  },
  {
    id: "winebeer",
    image: "https://i.imgur.com/WQKOAzP.png",
    link: "https://play.google.com/store/apps/details?id=com.whisklinestudio.winebeer",
    platform: "Play Store",
    icon: "https://i.imgur.com/Lto8bWv.png",
      bannerImage: "https://i.imgur.com/WQKOAzP.png",
      tags: ["Flutter", "UI/UX Design", "Prototyping"],
    accentColor: "#5e2727",
    pt: {
      title: "WineBeer",
      shortDescription:
        "App pessoal para catalogar vinhos e cervejas, registrar compras e guardar suas próprias avaliações — 100% offline, sem conta e sem depender de internet.",
      client: "Whiskline Studio",
      fullDescription:
        "Winebeer é o app para quem ama vinhos e cervejas e quer organizar sua coleção sem depender de internet, conta ou nuvem. Tudo fica salvo direto no seu aparelho. Rápido, privado e sempre disponível, mesmo offline.",
    },
    en: {
      title: "WineBeer",
      shortDescription:
        "A concert diary to record and save memories from each attended show.",
      client: "Conceptual Project",
      fullDescription:
        "ShowBook is a mobile app concept focused on live music lovers. The challenge was to create an intuitive and visually appealing interface that allows users to catalog concerts, add photos, notes, and create a musical timeline of their lives. The entire design was developed in Figma, from wireframes to high-fidelity prototypes.",
    },
    es: {
      title: "WineBeer",
      shortDescription:
        "Un diario de conciertos para registrar y guardar recuerdos de cada show asistido.",
      client: "Proyecto Conceptual",
      fullDescription:
        "ShowBook es un concepto de aplicación móvil enfocado en los amantes de la música en vivo. El desafío fue crear una interfaz intuitiva y visualmente atractiva que permitiera a los usuarios catalogar conciertos, añadir fotos, notas y crear una línea de tiempo musical de sus vidas. Todo el diseño fue desarrollado en Figma, desde el wireframe hasta el prototipo de alta fidelidad.",
    },
    gallery: [
      "https://i.imgur.com/3aVie4d.jpeg",
      "https://i.imgur.com/DqnZzW4.jpeg",
      "https://i.imgur.com/HmLqec8.jpeg",
      "https://i.imgur.com/fUAhYBc.jpeg",
    ],
  },{
    id: "fraseologista",
    image: "https://i.imgur.com/vcFPb0C.png",
    platform: "Play Store",
    icon: "https://i.imgur.com/9IYNKNW.png",
    bannerImage: "https://i.imgur.com/vcFPb0C.png",
    tags: ["Flutter", "Mobile Game", "Quiz", "UI/UX Design"],
    accentColor: "#8b5cf6",
    pt: {
      title: "Fraseologista",
      shortDescription:
        "De onde vem essa frase? Teste seu conhecimento de cultura pop e literatura no quiz de frases que cabe no seu bolso.",
      client: "Whiskline Studio",
      fullDescription:
        "O Fraseologista é um quiz de frases famosas de filmes, séries, músicas, livros, quadrinhos, jogos, poemas e citações. Cada partida traz 5 frases, das mais fáceis às mais difíceis: o jogador escolhe a categoria e, se acertar, descobre a origem (qual filme, qual música, quem escreveu) para ganhar o dobro de pontos. Há bônus por velocidade, multiplicador de acertos seguidos, dicas, 5 vidas e um Desafio do Dia com as mesmas frases para todos os jogadores, com compartilhamento sem spoilers e sequência de dias. Com mais de 130 frases, estatísticas, efeitos sonoros, trilha, modo escuro e suporte offline, o app foi pensado para uma experiência divertida e rápida.",
    },
    en: {
      title: "Fraseologista",
      shortDescription:
        "Where does that quote come from? Test your pop culture and literature knowledge in the quote quiz that fits in your pocket.",
      client: "Whiskline Studio",
      fullDescription:
        "Fraseologista is a quiz of famous quotes from movies, TV shows, songs, books, comics, games, poems and sayings. Each match brings 5 quotes, from easiest to hardest: players pick the category and, if correct, discover the source (which movie, which song, who wrote it) to earn double points. It features speed bonuses, a streak multiplier, hints, 5 lives and a Daily Challenge with the same quotes for every player, spoiler-free sharing and a day streak. With over 130 quotes, stats, sound effects, a soundtrack, dark mode and offline support, the app was designed for a fun and quick experience.",
    },
    es: {
      title: "Fraseologista",
      shortDescription:
        "¿De dónde viene esta frase? Pon a prueba tu conocimiento de cultura pop y literatura en el quiz de frases que cabe en tu bolsillo.",
      client: "Whiskline Studio",
      fullDescription:
        "Fraseologista es un quiz de frases famosas de películas, series, canciones, libros, cómics, juegos, poemas y citas. Cada partida trae 5 frases, de las más fáciles a las más difíciles: el jugador elige la categoría y, si acierta, descubre el origen (qué película, qué canción, quién lo escribió) para ganar el doble de puntos. Incluye bonos por velocidad, multiplicador de aciertos seguidos, pistas, 5 vidas y un Desafío del Día con las mismas frases para todos los jugadores, con función de compartir sin spoilers y racha de días. Con más de 130 frases, estadísticas, efectos de sonido, banda sonora, modo oscuro y soporte sin conexión, la app fue pensada para una experiencia divertida y rápida.",
    },
    gallery: [
      "https://i.imgur.com/XpMubC9.png",
      "https://i.imgur.com/4nr3vFx.png",
      "https://i.imgur.com/F03LH7T.png",
    ],
  },
  {
    id: "asciifish",
    image: "/projects/asciifish-banner.webp",
    link: "https://github.com/joseminelli/AsciiFish",
    platform: "Github",
    bannerImage: "/projects/asciifish-banner.webp",
    tags: ["Flutter", "Dart", "Windows", "Desktop Pet"],
    accentColor: "#38bdf8",
    pt: {
      title: "ASCII Fish Pet",
      shortDescription:
        "Um aquário em arte ASCII que vive no seu desktop do Windows.",
      client: "Whiskline Studio",
      fullDescription:
        "O ASCII Fish Pet é uma faixa transparente na largura da tela, logo acima da barra de tarefas, com água, plantas, bolhas e um peixe feito de caracteres que nada, come, pula para fora d'água e evolui conforme você cuida dele. O fundo é transparente e os cliques atravessam a janela, então ele não atrapalha o que você está fazendo. Vive na bandeja do Windows, tem modo widget, animação a 60 FPS, cuidados (fome, humor e limpeza), progressão com evolução do peixe, conquistas, loja de temas, cores, rações e companheiros animados como caranguejo e lula.",
    },
    en: {
      title: "ASCII Fish Pet",
      shortDescription:
        "An ASCII art aquarium that lives on your Windows desktop.",
      client: "Whiskline Studio",
      fullDescription:
        "ASCII Fish Pet is a transparent strip spanning the screen width, right above the taskbar, with water, plants, bubbles and a fish made of characters that swims, eats, jumps out of the water and evolves as you take care of it. The background is transparent and clicks pass through the window, so it never gets in the way of what you're doing. It lives in the Windows tray, has a widget mode, 60 FPS animation, care mechanics (hunger, mood and cleanliness), fish evolution, achievements, and a shop with themes, colors, food and animated companions like a crab and a squid.",
    },
    es: {
      title: "ASCII Fish Pet",
      shortDescription:
        "Un acuario en arte ASCII que vive en tu escritorio de Windows.",
      client: "Whiskline Studio",
      fullDescription:
        "ASCII Fish Pet es una franja transparente del ancho de la pantalla, justo encima de la barra de tareas, con agua, plantas, burbujas y un pez hecho de caracteres que nada, come, salta fuera del agua y evoluciona a medida que lo cuidas. El fondo es transparente y los clics atraviesan la ventana, por lo que no estorba lo que estás haciendo. Vive en la bandeja de Windows, tiene modo widget, animación a 60 FPS, cuidados (hambre, ánimo y limpieza), evolución del pez, logros y una tienda con temas, colores, alimentos y compañeros animados como un cangrejo y un calamar.",
    },
    gallery: [
      "/projects/asciifish-promo.webp",
      "/projects/asciifish-screenshot-apps.webp",
    ],
  },
  {
    id: "wiki-tales-of-bloomrise",
    image: "/projects/wiki-bloomrise.webp",
    link: "https://wiki.talesofbloomrise.com/",
    platform: "Website",
    bannerImage: "/projects/wiki-bloomrise.webp",
    tags: ["Astro", "Pagefind", "Web", "Multilingual"],
    accentColor: "#a3e635",
    pt: {
      title: "Wiki Tales of Bloomrise",
      shortDescription:
        "A enciclopédia oficial de Bloomrise: itens, receitas, personagens, monstros e missões.",
      client: "Whiskline Studio",
      fullDescription:
        "A wiki oficial do Tales of Bloomrise reúne tudo sobre a vila, itens, receitas, moradores, monstros e missões do jogo. É um site estático feito com Astro e Pagefind, com busca instantânea, modo spoiler, sprites animados e suporte a 9 idiomas. Os dados e sprites são extraídos automaticamente dos assets do projeto Unity, então a wiki acompanha o jogo a cada atualização.",
    },
    en: {
      title: "Tales of Bloomrise Wiki",
      shortDescription:
        "The official Bloomrise encyclopedia: items, recipes, characters, monsters and quests.",
      client: "Whiskline Studio",
      fullDescription:
        "The official Tales of Bloomrise wiki gathers everything about the village, items, recipes, residents, monsters and quests of the game. It is a static site built with Astro and Pagefind, featuring instant search, a spoiler mode, animated sprites and support for 9 languages. Data and sprites are extracted automatically from the Unity project's assets, so the wiki keeps up with the game on every update.",
    },
    es: {
      title: "Wiki Tales of Bloomrise",
      shortDescription:
        "La enciclopedia oficial de Bloomrise: objetos, recetas, personajes, monstruos y misiones.",
      client: "Whiskline Studio",
      fullDescription:
        "La wiki oficial de Tales of Bloomrise reúne todo sobre la aldea, objetos, recetas, habitantes, monstruos y misiones del juego. Es un sitio estático creado con Astro y Pagefind, con búsqueda instantánea, modo spoiler, sprites animados y soporte para 9 idiomas. Los datos y sprites se extraen automáticamente de los assets del proyecto en Unity, por lo que la wiki acompaña al juego en cada actualización.",
    },
    gallery: [],
  },
  {
    id: "territorium",
    image: "/projects/territorium.webp",
    link: "https://territorium-green.vercel.app",
    platform: "Website",
    bannerImage: "/projects/territorium.webp",
    tags: ["Vue.js", "TypeScript", "Tailwind CSS", "UI/UX Design"],
    accentColor: "#517750",
    pt: {
      title: "Territorium",
      shortDescription:
        "Site institucional de uma consultoria de inteligência territorial.",
      client: "Whiskline Studio",
      fullDescription:
        "Site institucional da Territorium, consultoria que transforma dados em inteligência territorial para orientar decisões estratégicas. O site apresenta os cinco pilares de atuação (diagnóstico territorial, modelagem e cenários, governança local, estratégia e planos, e fundamentos), com identidade visual inspirada em curvas de nível, paleta em tons de verde e terra, design responsivo e formulário de contato integrado. Desenvolvido com Vue 3, TypeScript e Tailwind CSS.",
    },
    en: {
      title: "Territorium",
      shortDescription:
        "Institutional website for a territorial intelligence consultancy.",
      client: "Whiskline Studio",
      fullDescription:
        "Institutional website for Territorium, a consultancy that turns data into territorial intelligence to guide strategic decisions. The site presents its five pillars (territorial diagnosis, modeling and scenarios, local governance, strategy and plans, and fundamentals), with a visual identity inspired by contour lines, a green and earth-tone palette, responsive design and an integrated contact form. Built with Vue 3, TypeScript and Tailwind CSS.",
    },
    es: {
      title: "Territorium",
      shortDescription:
        "Sitio institucional de una consultora de inteligencia territorial.",
      client: "Whiskline Studio",
      fullDescription:
        "Sitio institucional de Territorium, consultora que transforma datos en inteligencia territorial para orientar decisiones estratégicas. El sitio presenta sus cinco pilares (diagnóstico territorial, modelado y escenarios, gobernanza local, estrategia y planes, y fundamentos), con una identidad visual inspirada en curvas de nivel, paleta en tonos verdes y tierra, diseño responsive y formulario de contacto integrado. Desarrollado con Vue 3, TypeScript y Tailwind CSS.",
    },
    gallery: [],
  },
];
