export const navLinks = [
    {
        id: 1,
        name: 'Ana Sayfa',
        href: '#anasayfa',
    },
    {
        id: 2,
        name: 'Hakkımda',
        href: '#hakkimda',
    },
    {
        id: 3,
        name: 'Çalışmalar',
        href: '#calismalar',
    },
    {
        id: 4,
        name: 'İletişim',
        href: '#iletisim',
    },
];

export const clientReviews = [
    {
        id: 1,
        name: 'Emily Johnson',
        position: 'Marketing Director at GreenLeaf',
        img: 'assets/review1.png',
        review:
            'Working with Adrian was a fantastic experience. He transformed our outdated website into a modern, user-friendly platform. His attention to detail and commitment to quality are unmatched. Highly recommend him for any web dev projects.',
    },
    {
        id: 2,
        name: 'Mark Rogers',
        position: 'Founder of TechGear Shop',
        img: 'assets/review2.png',
        review:
            'Adrian’s expertise in web development is truly impressive. He delivered a robust and scalable solution for our e-commerce site, and our online sales have significantly increased since the launch. He’s a true professional! Fantastic work.',
    },
    {
        id: 3,
        name: 'John Dohsas',
        position: 'Project Manager at UrbanTech ',
        img: 'assets/review3.png',
        review:
            'I can’t say enough good things about Adrian. He was able to take our complex project requirements and turn them into a seamless, functional website. His problem-solving abilities are outstanding.',
    },
    {
        id: 4,
        name: 'Ether Smith',
        position: 'CEO of BrightStar Enterprises',
        img: 'assets/review4.png',
        review:
            'Adrian was a pleasure to work with. He understood our requirements perfectly and delivered a website that exceeded our expectations. His skills in both frontend backend dev are top-notch.',
    },
];

export const myProjects = [
    {
        title: 'Cinephoria-AI Film Platformu',
        desc: 'Cinephoria, film ve dizi tutkunları için tasarlanmış modern bir keşif ve öneri platformudur. Next.js ile geliştirilen arayüzü, kullanıcıya akıcı ve estetik bir deneyim sunarken TMDb API entegrasyonu sayesinde geniş bir film veritabanına erişim sağlar. Kullanıcılar favori filmlerini listeleyebilir, yorum yapabilir ve kişisel zevklerine göre içerik önerileri alabilir.',
        subdesc:
            'Backend tarafında Express.js ve MongoDB kullanılan Cinephoria, JWT tabanlı kimlik doğrulama sistemiyle güvenli kullanıcı oturumları oluşturur. Ayrıca, yapay zeka destekli öneri sistemi ve posterle arama özelliği sayesinde kullanıcılar, görsel benzerlik veya izleme alışkanlıklarına göre yeni içerikler keşfedebilir. Cinephoria, sinema deneyimini kişiselleştirerek her kullanıcıya kendi film dünyasını sunmayı hedefler.',
        href: 'https://movie-website-ai.vercel.app/',
        texture: '/textures/project/project1.mp4',
        logo: '/assets/project-logo1.png',
        logoStyle: {
            backgroundColor: '#2A1816',
            border: '0.2px solid #36201D',
            boxShadow: '0px 0px 60px 0px #AA3C304D',
        },
        spotlight: '/assets/spotlight1.png',
        tags: [
            {
                id: 1,
                name: 'React.js',
                path: '/assets/react.svg',
            },
            {
                id: 2,
                name: 'TailwindCSS',
                path: 'assets/tailwindcss.png',
            },
            {
                id: 3,
                name: 'TypeScript',
                path: '/assets/typescript.png',
            },
            {
                id: 4,
                name: 'Framer Motion',
                path: '/assets/framer.png',
            },
        ],
    },
    {
        title: 'Notix',
        desc: 'Notix, kullanıcıların dijital notlarını modern, güvenli ve erişilebilir bir şekilde organize etmelerini sağlayan tam özellikli bir not yönetim uygulamasıdır. Next.js tabanlı kullanıcı arayüzü sayesinde hızlı ve akıcı bir deneyim sunarken, DaisyUI ile tasarlanmış sade ve estetik bir arayüzle not oluşturma, düzenleme ve silme işlemleri kolayca yapılabilir.',
        subdesc:
            'Backend tarafında Express.js ve PostgreSQL altyapısı kullanılan Notix, JWT kimlik doğrulama sistemiyle güvenli kullanıcı girişleri sağlar. Kullanıcılar kendi not defterlerini oluşturabilir, notlarını kategorize edebilir ve diledikleriyle paylaşabilir. Gerçek zamanlı düzenleme özelliğiyle ekip çalışmasına da uygun hale getirilen Notix, bireysel üretkenliği artırmayı hedefleyen pratik ve güçlü bir platformdur.',
        href: 'https://notix-seven.vercel.app/',
        texture: '/textures/project/project2.mp4',
        logo: '/assets/project-logo2.png',
        logoStyle: {
            backgroundColor: '#13202F',
            border: '0.2px solid #17293E',
            boxShadow: '0px 0px 60px 0px #2F6DB54D',
        },
        spotlight: '/assets/spotlight2.png',
        tags: [
            {
                id: 1,
                name: 'React.js',
                path: '/assets/react.svg',
            },
            {
                id: 2,
                name: 'TailwindCSS',
                path: 'assets/tailwindcss.png',
            },
            {
                id: 3,
                name: 'TypeScript',
                path: '/assets/typescript.png',
            },
            {
                id: 4,
                name: 'Framer Motion',
                path: '/assets/framer.png',
            },
        ],
    },

];

export const calculateSizes = (isSmall, isMobile) => {
    return {
        deskScale: isMobile ? 0.009 : 0.009,
        deskPosition: isMobile ? [-0.8, -2.6, -8.0] : [0, -3.1, -8.7],
        deskRotation : isMobile ? [-0.18, -1.25, 0.08] : [-0, -0.88, 0],
        butterfly2Position: isSmall ? [2.2, 2.8, 0] : isMobile ? [3, 3, 0] : [10, 3, 0],
        butterfly1Position: isSmall ? [-4, -6, -10] : isMobile ? [-3, -4, -10] : [-14, 3.6, -5],
        butterfliesPosition: isSmall ? [3, -2.5, 0] : isMobile ? [4, -2.5, 0] : [10, -3, 0],
        butterflies2Position: isSmall ? [-4, -6, -10] : isMobile ? [-10, -6, -10] : [-12, -3, 0],
    };
};

export const workExperiences = [
    {
        id: 1,
        name: 'Eyosoft Yazılım ve Bilişim Teknolojileri A.Ş.',
        pos: 'Bilgisayar Mühendisi - Stajyer',
        duration: '2025',
        title: "Gerçek projelerde yer alarak web teknolojileri, veritabanı yönetimi ve yazılım geliştirme süreçlerinde deneyim kazandım. Kurumsal ölçekte kullanılan modern yazılım çözümlerinin mimarilerini inceleme fırsatım oldu.",
        icon: '/assets/tkno.svg',
        animation: 'victory',
    },
    {
        id: 2,
        name: 'Politechnika Czestochowa',
        pos: 'Computer Science - Erasmus+ Student Exchange Program',
        duration: '02/2024-07/2024',
        title: "Polonya’da gerçekleştirdiğim Erasmus+ programı boyunca uluslararası bir ortamda yazılım projeleri yürüttüm. Farklı kültürlerden öğrencilerle ekip çalışması yaparak algoritma tasarımı, veri analizi ve modern web teknolojileri konularında kendimi geliştirdim.",
        icon: '/assets/politechnika.png',
        animation: 'clapping',
    },
    {
        id: 3,
        name: 'Balıkesir Üniversitesi',
        pos: 'Bilgisayar Mühendisliği - Öğrenci',
        duration: '2021 - 2025',
        title: "Lisans eğitimim süresince yazılım mühendisliği temelleri, yapay zeka, veritabanı sistemleri ve web uygulamaları alanlarında yoğunlaştım. Bitirme projemde React, Node.js ve yapay zeka entegrasyonunu bir araya getirerek kullanıcı odaklı bir film öneri sistemi geliştirdim.",
        icon: '/assets/balikesir.svg',
        animation: 'salute',
    },
];