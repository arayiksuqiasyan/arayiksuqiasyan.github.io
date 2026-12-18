import inkinShot from './photo/portfolio/inkin.jpg'
import sezameShot from './photo/portfolio/sezame.jpg'
import airdropShot from './photo/portfolio/airdrop.jpg'
import bookShot from './photo/portfolio/book.jpg'
import procurementShot from './photo/portfolio/procurement.jpg'
import igamingShot from './photo/portfolio/igaming.jpg'
import bettingShot from './photo/portfolio/betting.jpg'
import logisticsShot from './photo/portfolio/logistics.jpg'
import catsGameShot from './photo/portfolio/cats-game.jpg'
import runeSurvivalShot from './photo/portfolio/rune-survival.jpg'
import matchguardShot from './photo/portfolio/matchguard.jpg'
import slider from './photo/slider.png'
import pokemon from './photo/pokemon.png'
import gallery from './photo/gallery.png'
import board from './photo/board.png'


export const MyLinks = [
    {id: 1, title: 'LinkedIn', path: 'https://www.linkedin.com/in/arayik-suqiasyan-6069a8210'},
    {id: 2, title: 'Upwork', path: 'https://www.upwork.com/freelancers/~010bf3aba21bc10d87'},
    {id: 3, title: 'GitHub', path: 'https://github.com/arayiksuqiasyan'},
    {id: 4, type: 'mail', title: 'Mail', path: 'arayiksuqiasyan20@gmail.com'},
]

export const STATS = [
    {id: 1, value: 5, suffix: '+', label: 'years of experience'},
    {id: 2, value: 1.5, suffix: 'M+', label: 'players in a game shipped in 2 months', decimals: 1},
    {id: 3, value: 15, suffix: '+', label: 'partner integrations on one platform'},
    {id: 4, value: 180, suffix: '+', label: 'legal document templates automated'},
]

export const EXPERIENCE = [
    {
        id: 1,
        role: 'Fullstack Developer',
        company: 'Government sector (NDA)',
        location: 'Remote',
        period: 'May 2026 – Present',
        description: 'Enterprise B2G procurement system: 180+ legally binding document templates, PostgreSQL migrations, Laravel REST API, Angular 14 + Kendo UI, contract complaint tracking with auto-locking.',
    },
    {
        id: 2,
        role: 'Fullstack Developer (Next.js)',
        company: 'Freelance · Book Platform',
        location: 'Remote',
        period: 'May 2026 – Present',
        description: 'Paid-access platform for a business book in 6 formats: Next.js 16, React 19, Payload CMS, PostgreSQL, Prisma. 3D page-flip PDF/ePub reader and secure HLS audiobook player (AES-128 key rotation, one-time tokens).',
    },
    {
        id: 3,
        role: 'Senior Angular Developer',
        company: 'GSoftX',
        period: 'Dec 2024 – Apr 2026',
        description: 'Architected a multi-partner iGaming platform (casino, sportsbook, betslip) on modern Angular with Signals and zoneless change detection, 15+ partner integrations via iframe.',
    },
    {
        id: 4,
        role: 'Frontend Team Lead',
        company: 'Beavers Brothers Global',
        period: 'Oct 2024 – Dec 2024',
        description: 'Led the team that shipped an animated card game for MegaMarket in 2 months (Next.js, Zustand, Framer Motion) — 1.5M+ players.',
    },
    {
        id: 5,
        role: 'Senior Angular Developer',
        company: 'CincoMatic',
        period: 'Jul 2023 – Dec 2024',
        description: 'Real-time sports betting app over WebSocket, themed for multiple partners with SCSS mixins and Pug.',
    },
    {
        id: 6,
        role: 'Angular Developer',
        company: 'PASCO',
        period: 'Apr 2023 – Sep 2023',
        description: 'Reusable Angular UI components for a B2B supplier-client platform.',
    },
    {
        id: 7,
        role: 'Senior React Developer',
        company: 'Truck in Digital',
        period: 'Sep 2022 – Mar 2023',
        description: 'Logistics ERP from scratch: Trimble Maps GPS tracking, complex forms, real-time tables with Pusher.js, capacity calculations.',
    },
    {
        id: 8,
        role: 'React Developer',
        company: 'Airdrop.com',
        period: 'Jul 2022 – Dec 2022',
        description: 'Web3 frontend (wallet connection, reward claiming, Redux Saga) plus NestJS / MongoDB backend.',
    },
    {
        id: 9,
        role: 'React Native Developer',
        company: 'Sezame Wallet',
        period: 'Jan 2022 – Jul 2022',
        description: 'Crypto wallet for iOS / Android: Face ID, secret phrase auth, camera, navigation.',
    },
    {
        id: 10,
        role: 'React / React Native Developer',
        company: 'Minnova.am (inKin)',
        period: 'Sep 2020 – Dec 2021',
        description: 'Web and mobile apps: Google Maps, native step tracking, push notifications.',
    },
]

export const PORTFOLIO = [
    {
        id: 11,
        title: 'Promo Card-Battle Game',
        role: 'Frontend Lead · sole frontend developer',
        stack: 'React · Next.js · Zustand · Framer Motion',
        description: 'New Year card-battle game inside the app of a top marketplace: 15M game launches, 300K+ unique players, peak 30K online at once. Built the whole game frontend in 2 months — pure React, no canvas, smooth on phones.',
        image: catsGameShot,
    },
    {
        id: 12,
        title: 'White-Label iGaming Platform',
        role: 'Senior Angular Developer',
        stack: 'Angular · Signals · Zoneless · TypeScript · RxJS',
        description: 'Casino, sportsbook and betslip for 15+ partner brands on one shared core via iframe, with a theme and Pug templates per partner. Signals and zoneless change detection for fast rendering under heavy load.',
        image: igamingShot,
    },
    {
        id: 13,
        title: 'Paid Book Platform',
        role: 'Fullstack Developer',
        stack: 'Next.js 16 · React 19 · Payload CMS · PostgreSQL · Prisma',
        description: 'One business book in 6 formats. Built from scratch: 3D page-flip PDF/ePub reader with server-side access control, secure HLS audiobook player (AES-128 key rotation, one-time tokens), Payload CMS landing.',
        image: bookShot,
    },
    {
        id: 14,
        title: 'Rune Survival',
        url: 'https://apps.apple.com/us/app/rune-survival/id6834859239',
        linkLabel: 'View on the App Store',
        role: 'Sole developer',
        stack: 'React Native · TypeScript · Skia',
        description: 'Horde-survival mobile game for iOS and Android: 2D rendering with Skia at 60 fps, in-app purchases, rewarded ads, cloud saves, Game Center.',
        image: runeSurvivalShot,
    },
    {
        id: 15,
        title: 'Matchguard',
        url: 'https://apps.apple.com/us/app/matchguard/id6843811733',
        linkLabel: 'View on the App Store',
        role: 'Sole developer',
        stack: 'React Native · TypeScript · Skia',
        description: 'Match-3 puzzle combined with a real-time battle for iPhone and iPad: every match summons warriors. In-app purchases, rewarded ads, iCloud backup.',
        image: matchguardShot,
    },
    {
        id: 16,
        title: 'White-Label Sports Betting',
        role: 'Senior Angular Developer',
        stack: 'Angular · WebSocket · RxJS · TypeScript · SCSS',
        description: 'Real-time sports betting app in a high-traffic environment. Several partner brands on one codebase with their own themes (SCSS mixins, Pug).',
        image: bettingShot,
    },
    {
        id: 17,
        title: 'White-Label Logistics ERP',
        role: 'Senior React Developer · team of ~30 frontend devs',
        stack: 'React · TypeScript · Trimble Maps · Pusher.js',
        description: 'Multi-theme logistics ERP for trucking. My parts: live GPS truck tracking, validated forms, real-time tables via Pusher.js, truck capacity calculations, modals, login, email verification and Google sign-in.',
        image: logisticsShot,
    },
    {
        id: 18,
        title: 'Enterprise B2G Procurement System',
        role: 'Fullstack Developer',
        stack: 'Angular · Kendo UI · Laravel · PostgreSQL',
        description: 'Government-sector procurement: 180+ legally binding document templates generated from request and contract data, Laravel REST API, Angular 14 + Kendo UI, contract complaint tracking with auto-locking. ~330 tasks closed.',
        image: procurementShot,
    },
    {
        id: 1,
        title: 'inKin',
        url: 'https://www.inkin.com/',
        stack: 'React · React Native',
        description: 'Corporate wellness: online fitness challenges and team battles.',
        image: inkinShot,
    },
    {
        id: 2,
        title: 'Sezame Wallet',
        url: 'https://sezame.app/',
        stack: 'React Native · Web3',
        description: 'A non-custodial mobile wallet for digital assets.',
        image: sezameShot,
    },
    {
        id: 3,
        title: 'Airdrop',
        url: 'https://airdrop.com/',
        stack: 'React · Web3 · NestJS',
        description: 'Discover and claim the best reward airdrops.',
        image: airdropShot,
    },
]

export const SKILLS = {
    'Frontend': ['React', 'Next.js', 'Angular (Signals, NgRx)', 'Vue 3', 'React Native', 'TypeScript', 'JavaScript'],
    'State & forms': ['Redux', 'Redux Saga', 'Zustand', 'MobX', 'Pinia', 'React Hook Form', 'Formik'],
    'UI': ['Tailwind CSS', 'SCSS', 'shadcn/ui', 'MUI', 'Ant Design', 'PrimeNG', 'Kendo UI', 'Framer Motion'],
    'Backend & data': ['Node.js', 'NestJS', 'PHP', 'Laravel', 'PostgreSQL', 'Prisma', 'MongoDB', 'Payload CMS'],
    'Real-time & tools': ['WebSocket', 'Pusher.js', 'HLS', 'AG Grid', 'Docker', 'Git', 'Jira', 'Confluence'],
}

export const TOOLS = Object.values(SKILLS).flat().map((name, i) => ({id: i + 1, name}))

export const GIT_WORKS = [
    {id:1,img:slider, url:'https://arayiksuqiasyan.github.io/slider/',title:'Slider'},
    {id:2,img:pokemon, url:'https://arayiksuqiasyan.github.io/pokemon/',title:'Pokemon'},
    {id:3,img:gallery, url:'https://arayiksuqiasyan.github.io/gallery/',title:'Gallery'},
    {id:5,img:board, url:'https://arayiksuqiasyan.github.io/board/',title:'Board'},
]
