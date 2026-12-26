// Здесь хранится содержимое сайта. Чтобы поменять текст или добавить проект,
// правь только эти блоки: HTML и стили трогать не нужно.

// Обе кнопки пока отдают английский CV. Когда появится русский, поменяй ru.
const CV = {
  ru: 'cv/Kiryl_Tarasenka_CV_EN.pdf',
  en: 'cv/Kiryl_Tarasenka_CV_EN.pdf',
};

// Кнопка скрыта, если строка пустая.
const CONTACTS = {
  telegram: 'marstut',
  email: 'tarasenka.kiryl@gmail.com',
  linkedin: 'https://www.linkedin.com/in/kiryl-tarasenka-825449175',
  github: 'kitarasenka',
};

const UI = {
  ru: {
    'nav.label': 'Разделы',
    'nav.language': 'Язык',
    'nav.apps': 'Приложения',
    'nav.skills': 'Навыки',
    'nav.experience': 'Опыт',
    'nav.projects': 'Проекты',
    'nav.about': 'Обо мне',
    'carousel.title': 'Мои проекты',
    'carousel.loading': 'Загружаем острова',
    'carousel.open': 'Открыть проект',
    'carousel.details': 'Подробнее',
    'carousel.prev': 'Предыдущий проект',
    'carousel.next': 'Следующий проект',
    'carousel.all': 'Все проекты',
    'carousel.pause': 'Остановить анимацию',
    'carousel.play': 'Включить анимацию',
    'nav.contact': 'Контакты',
    'hero.name': 'Кирилл Тарасенко',
    'hero.role': 'Senior React Native разработчик и тимлид',
    'hero.about': 'Разрабатываю приложения для iOS и Android на React Native и TypeScript. Руководил командой Pulsebit (более 1 млн установок в Google Play) и писал нативные модули на Swift и Kotlin. В EPAM помогал переводить приложения для ретейла на React Native.',
    'hero.location': 'Батуми, Грузия',
    'hero.cv': 'Скачать CV',
    'hero.write': 'Написать',
    'hero.shipped': 'Избранные релизы',
    'stats.years': 'лет в разработке',
    'stats.commercial': 'коммерческих проектов',
    'stats.lead': 'в роли тимлида',
    'apps.title': 'Приложения в сторах',
    'apps.did': 'Что сделал',
    'apps.team': 'Команда',
    'apps.note': 'Данные о рейтингах и установках взяты из App Store и Google Play в сентябре 2026 года.',
    'skills.title': 'Навыки',
    'skills.where': 'Проекты',
    'skills.stack': 'Стек',
    'exp.title': 'Коммерческий опыт',
    'exp.lead': 'Из-за NDA я указал только отрасли клиентов EPAM. Подробнее о моей работе можно прочитать в CV.',
    'exp.stores': 'В сторах',
    'projects.title': 'Свои проекты',
    'projects.preview': 'Открыть превью',
    'projects.loading': 'Загружаем превью',
    'projects.error': 'Не удалось загрузить превью. Попробуйте открыть его ещё раз.',
    'projects.close': 'Закрыть превью',
    'footer.top': 'Наверх',
    'projects.lead': 'Сам придумываю, разрабатываю и поддерживаю приложения, игры и ботов.',
    'pets.projects': 'пет-проектов',
    'pets.users': 'пользователей BatBus',
    'pets.services': 'сервисов на своей PaaS',
    'bots.title': 'Telegram-боты',
    'infra.title': 'Инфраструктура',
    'contact.title': 'Контакты',
    'contact.lead': 'Быстрее всего отвечаю в Telegram.',
    'contact.copy': 'Скопировать email',
    'contact.copied': 'Email скопирован',
    'footer.text': 'Кирилл Тарасенко · Батуми',
    'meta.title': 'Senior React Native разработчик и тимлид — Кирилл Тарасенко',
    'meta.description': 'Более 9 лет в мобильной разработке. 15 коммерческих проектов, 4 из них в роли тимлида. iOS, Android, TypeScript, Swift и Kotlin. Резюме и портфолио.',
    'meta.keywords': 'Senior React Native разработчик, тимлид мобильной разработки, React Native Team Lead, резюме React Native разработчика, TypeScript, iOS, Android, Swift, Kotlin, миграция на React Native, Батуми, Грузия, Кирилл Тарасенко',
  },
  en: {
    'nav.label': 'Sections',
    'nav.language': 'Language',
    'nav.apps': 'Apps',
    'nav.skills': 'Skills',
    'nav.experience': 'Experience',
    'nav.projects': 'Projects',
    'nav.about': 'About',
    'carousel.title': 'My projects',
    'carousel.loading': 'Loading islands',
    'carousel.open': 'Open project',
    'carousel.details': 'Details',
    'carousel.prev': 'Previous project',
    'carousel.next': 'Next project',
    'carousel.all': 'All projects',
    'carousel.pause': 'Pause animation',
    'carousel.play': 'Play animation',
    'nav.contact': 'Contact',
    'hero.name': 'Kiryl Tarasenka',
    'hero.role': 'Senior React Native Developer & Team Lead',
    'hero.about': 'I build iOS and Android apps with React Native and TypeScript. I led the team behind Pulsebit (1M+ installs on Google Play) and wrote native modules in Swift and Kotlin. At EPAM, I helped migrate retail apps to React Native.',
    'hero.location': 'Batumi, Georgia',
    'hero.cv': 'Download CV',
    'hero.write': 'Get in touch',
    'hero.shipped': 'Selected releases',
    'stats.years': 'years in development',
    'stats.commercial': 'commercial projects',
    'stats.lead': 'as team lead',
    'apps.title': 'Apps in the stores',
    'apps.did': 'What I did',
    'apps.team': 'Team',
    'apps.note': 'Ratings and installs from the App Store and Google Play, September 2026.',
    'skills.title': 'Skills',
    'skills.where': 'Projects',
    'skills.stack': 'Stack',
    'exp.title': 'Commercial experience',
    'exp.lead': 'EPAM clients are under NDA, so they are listed by industry. The CV has the details.',
    'exp.stores': 'In the stores',
    'projects.title': 'Personal projects',
    'projects.preview': 'View preview',
    'projects.loading': 'Loading preview',
    'projects.error': 'Couldn’t load the preview. Try opening it again.',
    'projects.close': 'Close preview',
    'footer.top': 'Back to top',
    'projects.lead': 'I design, build and maintain these apps, games and bots myself.',
    'pets.projects': 'personal projects',
    'pets.users': 'BatBus users',
    'pets.services': 'services on my own PaaS',
    'bots.title': 'Telegram bots',
    'infra.title': 'Infrastructure',
    'contact.title': 'Contact',
    'contact.lead': 'Telegram is the fastest way to reach me.',
    'contact.copy': 'Copy email address',
    'contact.copied': 'Email copied',
    'footer.text': 'Kiryl Tarasenka · Batumi',
    'meta.title': 'Senior React Native Developer & Team Lead | Kiryl Tarasenka',
    'meta.description': 'Senior React Native Engineer with 9+ years of experience. 15 commercial projects, 4 as Team Lead. iOS, Android, TypeScript, Swift and Kotlin. CV and portfolio.',
    'meta.keywords': 'Senior React Native Developer, React Native Team Lead, Senior Mobile Engineer, React Native Developer CV, TypeScript, iOS, Android, Swift, Kotlin, React Native migration, Batumi, Georgia, Kiryl Tarasenka',
  },
};

// Статистика в разделе о себе. commercial и lead считаются сами из EXPERIENCE.
const STATS = [
  { value: 9, suffix: '+', key: 'stats.years' },
  { value: 'commercial', key: 'stats.commercial' },
  { value: 'lead', key: 'stats.lead' },
];

// Сводка над пет-проектами. projects и services считаются сами из списков ниже.
// Строки кода и коммиты не показываем: для найма они ничего не говорят.
const PET_STATS = [
  { value: 'projects', key: 'pets.projects' },
  { value: 17, suffix: 'K+', key: 'pets.users' },
  { value: 'services', key: 'pets.services' },
];

// Главная витрина: коммерческие приложения в сторах, где я был тимлидом.
// id совпадает с проектом в EXPERIENCE. Первая цифра в stats попадает в избранные релизы.
// Рейтинги и установки взяты со страниц App Store / Google Play на 25.09.2026.
// В Google Play CleverMe и Mustread больше нет, поэтому только App Store.
const APPS = [
  {
    id: 'pulsebit',
    name: 'Pulsebit',
    aka: { ru: 'Раньше называлось Reflectio: AI Mood Tracker', en: 'formerly Reflectio: AI Mood Tracker' },
    icon: 'assets/img/pulsebit-icon.jpg',
    kind: { ru: 'Health-tech · AI', en: 'Health-tech · AI' },
    stats: [
      { value: 1, suffix: 'M+', label: { ru: 'установок в Google Play', en: 'installs on Google Play' } },
      { value: 4.5, suffix: '★', label: { ru: 'App Store · 22K оценок', en: 'App Store · 22K ratings' } },
    ],
    did: {
      ru: [
        'Руководил командой из трёх RN-разработчиков: планирование, код-ревью, собеседования, менторинг джунов',
        'Писал core-фичи и нативные модули на Kotlin и Swift: пульс, ML-анализ настроения и стресса',
        'Сделал библиотеки, которые потом взяли другие проекты компании',
      ],
      en: [
        'Led a team of three React Native developers: planning, code review, hiring interviews, mentoring juniors',
        'Built core features and native modules in Kotlin and Swift: heart rate, ML mood and stress analysis',
        'Wrote libraries that other company apps then adopted',
      ],
    },
    tags: ['Reanimated', 'Kotlin', 'Swift', 'ML'],
    stores: {
      appStore: 'https://apps.apple.com/us/app/reflectio-ai-mood-tracker/id1581114201',
      googlePlay: 'https://play.google.com/store/apps/details?id=com.reflectio.io&hl=en_US&gl=US',
    },
  },
  {
    id: 'mustread',
    name: 'Mustread',
    aka: { ru: 'Теперь называется Horror Games & Chat Stories', en: 'now Horror Games & Chat Stories' },
    icon: 'assets/img/mustread-icon.jpg',
    kind: { ru: 'Истории в чате', en: 'Chat stories' },
    stats: [
      { value: 4.5, suffix: '★', label: { ru: 'App Store · 41K оценок', en: 'App Store · 41K ratings' } },
    ],
    did: {
      ru: [
        'Первая роль тимлида: планирование и оценка спринтов для команды из трёх разработчиков',
        'Архитектура, аналитика и встроенные покупки',
        'Релизы в App Store и Google Play',
      ],
      en: [
        'My first team lead role: sprint planning and estimation for a team of three developers',
        'Architecture, analytics and in-app purchases',
        'Releases to the App Store and Google Play',
      ],
    },
    tags: ['Redux', 'Firebase', 'Billing'],
    stores: {
      appStore: 'https://apps.apple.com/us/app/mustread-scary-chat-stories/id1382123330',
    },
  },
  {
    id: 'cleverme',
    name: 'CleverMe',
    aka: { ru: 'Brain training', en: 'Brain training' },
    icon: 'assets/img/cleverme-icon.jpg',
    kind: { ru: 'Ed-tech · игры', en: 'Ed-tech · games' },
    stats: [
      { value: 4.4, suffix: '★', label: { ru: 'рейтинг в App Store', en: 'App Store rating' } },
    ],
    did: {
      ru: [
        'Руководил командой и заложил архитектуру приложения на MobX',
        'Связал React Native с Unity, чтобы мини-игры работали внутри приложения',
        'Сам написал одну из мини-игр на Unity',
      ],
      en: [
        'Led the team and designed the app architecture on MobX',
        'Connected React Native with Unity so the mini-games run inside the app',
        'Built one of the mini-games in Unity myself',
      ],
    },
    tags: ['MobX', 'Unity', 'Firebase'],
    stores: {
      appStore: 'https://apps.apple.com/us/app/cleverme-brain-training/id1524003892',
    },
  },
];

// В where указаны id проектов из EXPERIENCE или PRODUCTS.
const SKILLS = [
  {
    symbol: 'people',
    title: { ru: 'Лидерство', en: 'Team leadership' },
    text: {
      ru: 'Тимлид на четырёх приложениях: архитектура, планирование спринтов, код-ревью, собеседования, менторинг джунов. Замещал лида в большой ретейл-программе.',
      en: 'Team lead on four apps: architecture, sprint planning, code review, hiring interviews and mentoring juniors. Stood in for the lead on a large retail program.',
    },
    where: ['pulsebit', 'mustread', 'cleverme', 'faces', 'retail'],
  },
  {
    symbol: 'layers',
    title: { ru: 'Архитектура и миграции', en: 'Architecture and migrations' },
    text: {
      ru: 'Переводил нативные приложения на React Native внутри живых продуктов (brownfield), работал с дизайн-системой и white label, переписывал legacy, строил модульную архитектуру.',
      en: 'Moved native apps to React Native inside live products (brownfield), worked with a design system and white label, rewrote legacy code, built a modular architecture.',
    },
    where: ['retail', 'fashion', 'sqvr', 'dbo-managers'],
  },
  {
    symbol: 'phone',
    title: { ru: 'Нативный iOS и Android', en: 'Native iOS and Android' },
    text: {
      ru: 'Нативные модули и виджеты на Swift, Objective-C и Kotlin, подключённые к React Native.',
      en: 'Native modules and widgets in Swift, Objective-C and Kotlin, bridged into React Native.',
    },
    where: ['pulsebit', 'widgetio', 'habio'],
  },
  {
    symbol: 'game',
    title: { ru: 'React Native + Unity', en: 'React Native + Unity' },
    text: {
      ru: 'Встраивал Unity-игры в React Native-приложения, делал мост между ними, сам написал игру на Unity.',
      en: 'Embedded Unity games in React Native apps, built the bridge between them and wrote a Unity game myself.',
    },
    where: ['cleverme', 'mindmelt'],
  },
  {
    symbol: 'pulse',
    title: { ru: 'ML в мобильных приложениях', en: 'ML in mobile apps' },
    text: {
      ru: 'Определение настроения и стресса по записям и пульсу пользователя, перенос лица с фото на видео через Firebase ML.',
      en: 'I used reflections and heart rate to detect mood and stress. I also used Firebase ML to transfer a face from a photo to a video.',
    },
    where: ['pulsebit', 'faces'],
  },
  {
    symbol: 'card',
    title: { ru: 'Платежи, подписки, аналитика', en: 'Payments, subscriptions, analytics' },
    text: {
      ru: 'Платёжные шлюзы, встроенные покупки и подписки, аналитика (Firebase, Branch, AppsFlyer, UXCam), релизы в оба стора.',
      en: 'Payment gateways, in-app purchases and subscriptions, analytics (Firebase, Branch, AppsFlyer, UXCam), releases to both stores.',
    },
    where: ['hospitality', 'mustread', 'habio', 'synctuition', 'batbus'],
  },
  {
    symbol: 'access',
    title: { ru: 'Доступность и UI', en: 'Accessibility and UI' },
    text: {
      ru: 'Скринридеры, клавиатура, динамический шрифт, тёмная и светлая темы. Библиотеки компонентов и плавные анимации на Reanimated и Lottie.',
      en: 'Screen readers, keyboard navigation, dynamic type, dark and light themes. Component libraries and smooth animations with Reanimated and Lottie.',
    },
    where: ['fashion', 'habio', 'pulsebit'],
  },
  {
    symbol: 'spark',
    title: { ru: 'AI-native разработка', en: 'AI-native development' },
    text: {
      ru: 'Каждый день работаю с Claude Code и GitHub Copilot. С их помощью я разработал Telegram Mini App и десктопный Git-клиент.',
      en: 'Claude Code and GitHub Copilot are part of my daily work. With them I build my own products solo, from a Telegram Mini App to a desktop Git client.',
    },
    where: ['hospitality', 'batbus', 'twig'],
  },
];

const STACK = [
  'React Native', 'TypeScript', 'React', 'Redux', 'MobX', 'Zustand', 'React Query',
  'Reanimated', 'React Navigation', 'GraphQL', 'Apollo', 'REST', 'WebSockets', 'Firebase',
  'Node.js', 'Next.js', 'Electron', 'Swift', 'SwiftUI', 'Kotlin', 'Objective-C', 'Unity', 'Fastlane',
  'Jest', 'Detox', 'Telegram Mini Apps', 'Claude Code',
];

// Весь коммерческий опыт, от новых к старым. Длительность указана в месяцах.
// lead: true отмечает работу тимлидом.
const EXPERIENCE = [
  {
    company: 'EPAM Systems',
    period: { ru: 'с 2023 по 2026', en: '2023 to 2026' },
    projects: [
      {
        id: 'fashion',
        name: { ru: 'Fashion e‑commerce', en: 'Fashion e‑commerce' },
        role: { ru: 'Инженер', en: 'Engineer' },
        months: 3,
        what: { ru: 'Европейская платформа моды и lifestyle-товаров.', en: 'A European fashion and lifestyle platform.' },
        did: {
          ru: 'Вёл перенос экрана согласий из нативного кода в новое React Native-приложение (brownfield). Доступность: скринридеры, клавиатура, динамический шрифт, тёмная и светлая темы.',
          en: 'Led the move of the consent screen from native code into the new React Native app (brownfield). Accessibility: screen readers, keyboard navigation, dynamic type, dark and light themes.',
        },
        tags: ['TypeScript', 'Brownfield', 'Accessibility'],
      },
      {
        id: 'hospitality',
        name: { ru: 'Отели и развлечения', en: 'Hotels and attractions' },
        role: { ru: 'Разработчик', en: 'Developer' },
        months: 15,
        what: { ru: 'Приложение для отелей и развлечений технологической компании из ОАЭ.', en: 'An app for hotels and attractions, built for a UAE technology company.' },
        did: {
          ru: 'Сделал оплату через шлюз Telr, сторис, рилсы с офферами и диплинки, ускорил списки. Проводил демо и собирал обратную связь заказчика.',
          en: 'Built payments through the Telr gateway, stories, reels with offers and deep links, and sped up lists. Ran demos and gathered client feedback.',
        },
        tags: ['Zustand', 'React Query', 'Firebase', 'Payments'],
      },
      {
        id: 'retail',
        name: { ru: 'Ретейл: переход на React Native', en: 'Retail re-platforming' },
        role: { ru: 'Ключевой инженер, замещал тимлида', en: 'Key engineer, acting team lead' },
        months: 14,
        what: { ru: 'Программа для сети супермаркетов в Европе: перевод нативных приложений на React Native.', en: 'A program for a European supermarket group: moving its native apps to React Native.' },
        did: {
          ru: 'Делал фичи на новом стеке: дизайн-система, white label, feature toggles и A/B-тесты. Решал архитектурные задачи по производительности, замещал тимлида.',
          en: 'Built features on the new stack: design system, white label, feature toggles and A/B tests. Solved architecture and performance problems and stood in for the team lead.',
        },
        tags: ['Brownfield', 'Design system', 'White label', 'A/B'],
      },
    ],
  },
  {
    company: 'SQVR',
    period: '2023',
    projects: [
      {
        id: 'sqvr',
        name: 'SQVR',
        role: { ru: 'Senior', en: 'Senior' },
        months: 4,
        what: { ru: 'Управление многоквартирными домами и посёлками: жители, управляющие, подрядчики.', en: 'Property management for apartment buildings and villages: residents, managers, contractors.' },
        did: {
          ru: 'Выбирал архитектуру, переписывал legacy-код, делал код-ревью, работал напрямую с заказчиком и дизайнером.',
          en: 'Chose the architecture, rewrote legacy code, reviewed code and worked directly with the client and the designer.',
        },
        tags: ['MobX', 'GraphQL', 'socket.io', 'Fastlane'],
      },
    ],
  },
  {
    company: 'Finstek',
    period: { ru: 'с 2022 по 2023', en: '2022 to 2023' },
    projects: [
      {
        id: 'finstek',
        name: { ru: 'Торговая платформа', en: 'Trading platform' },
        role: { ru: 'Senior', en: 'Senior' },
        months: 3,
        what: { ru: 'Мобильное приложение торговой платформы, команда 20+ человек.', en: 'The mobile app of a trading platform, a team of 20+.' },
        did: {
          ru: 'Настраивал iOS- и Android-сборки, обрабатывал потоковые данные с сервера через socket.io, работал с бизнес-аналитиками.',
          en: 'Set up the iOS and Android builds, handled real-time server data over socket.io and worked with business analysts.',
        },
        tags: ['MobX', 'socket.io'],
      },
    ],
  },
  {
    company: 'Wowmaking',
    period: { ru: 'с 2019 по 2022', en: '2019 to 2022' },
    projects: [
      {
        id: 'pulsebit',
        name: 'Pulsebit (Reflectio)',
        role: { ru: 'Тимлид', en: 'Team lead' },
        lead: true,
        months: 15,
        what: { ru: 'Трекер настроения и стресса по записям пользователя и пульсу.', en: 'A mood and stress tracker based on the user’s reflections and heart rate.' },
        did: {
          ru: 'Руководил командой, писал core-фичи и нативные модули на Kotlin и Swift, делал библиотеки для других проектов, проводил собеседования и менторил джунов.',
          en: 'Led the team, built core features and native modules in Kotlin and Swift, wrote libraries for other projects, interviewed candidates and mentored juniors.',
        },
        tags: ['Reanimated', 'Kotlin', 'Swift', 'ML'],
      },
      {
        id: 'habio',
        name: 'Habio',
        role: { ru: 'Senior', en: 'Senior' },
        months: 3,
        what: { ru: 'Трекер привычек.', en: 'A habit tracker.' },
        did: {
          ru: 'Сделал библиотеку компонентов, встроил виджеты в приложение и настроил биллинг.',
          en: 'Built the component library, embedded widgets into the app and set up billing.',
        },
        tags: ['Reanimated', 'Lottie', 'Detox'],
      },
      {
        id: 'widgetio',
        name: 'Widgetio',
        role: { ru: 'Senior', en: 'Senior' },
        months: 2,
        what: { ru: 'Кастомные виджеты для iOS 14+.', en: 'Custom widgets for iOS 14+.' },
        did: {
          ru: 'Написал нативные виджеты на Swift и Objective-C.',
          en: 'Wrote the native widgets in Swift and Objective-C.',
        },
        tags: ['WidgetKit', 'Swift', 'Objective-C'],
      },
      {
        id: 'cleverme',
        name: 'CleverMe',
        role: { ru: 'Тимлид', en: 'Team lead' },
        lead: true,
        months: 4,
        what: { ru: 'Мини-игры для тренировки мозга.', en: 'Brain-training mini-games.' },
        did: {
          ru: 'Руководил командой, заложил архитектуру, связал React Native с Unity и сам сделал игру на Unity.',
          en: 'Led the team, designed the architecture, connected React Native with Unity and built a Unity game myself.',
        },
        tags: ['MobX', 'Unity'],
      },
      {
        id: 'faces',
        name: 'Faces',
        role: { ru: 'Тимлид', en: 'Team lead' },
        lead: true,
        months: 3,
        what: { ru: 'Приложение переносит лицо с фотографии на видео, как маски в TikTok.', en: 'A face from a photo on a video, like TikTok masks.' },
        did: {
          ru: 'Руководил командой, встроил ML-модели через Firebase ML, переделывал библиотеки под требования бизнеса.',
          en: 'Led the team, integrated ML models through Firebase ML and reworked libraries to fit business needs.',
        },
        tags: ['Firebase ML', 'Redux'],
      },
      {
        id: 'mindmelt',
        name: 'MindMelt',
        role: { ru: 'Senior', en: 'Senior' },
        months: 2,
        what: { ru: 'Антистресс-игрушки: слаймы и поп-иты.', en: 'Anti-stress toys: slimes and pop-its.' },
        did: {
          ru: 'Спроектировал архитектуру, встроил Unity в React Native, онбордил нового разработчика.',
          en: 'Designed the architecture, embedded Unity into React Native and onboarded a new developer.',
        },
        tags: ['Unity', 'react-native-unity'],
      },
      {
        id: 'mustread',
        name: 'Mustread',
        role: { ru: 'Тимлид', en: 'Team lead' },
        lead: true,
        months: 8,
        what: { ru: 'Истории от пользователей в формате чата.', en: 'User stories told in a chat format.' },
        did: {
          ru: 'Первая роль тимлида: планирование и оценка спринтов, архитектура, аналитика, биллинг, релизы в оба стора.',
          en: 'My first team lead role: sprint planning and estimation, architecture, analytics, billing, releases to both stores.',
        },
        tags: ['Redux', 'Firebase'],
      },
    ],
  },
  {
    company: 'Qulix Systems',
    period: { ru: 'с 2017 по 2019', en: '2017 to 2019' },
    projects: [
      {
        id: 'synctuition',
        name: 'Synctuition',
        role: { ru: 'Middle', en: 'Middle' },
        months: 6,
        what: { ru: 'Медитации с уникальными аудиотреками.', en: 'Meditation with unique audio tracks.' },
        did: {
          ru: 'Выпускал приложение в App Store и Google Play, настраивал покупки и аналитику (Branch, AppsFlyer, UXCam), проводил демо заказчику на английском.',
          en: 'Released the app to the App Store and Google Play, set up purchases and analytics (Branch, AppsFlyer, UXCam), ran demos for the client in English.',
        },
        tags: ['Redux', 'Saga', 'Analytics'],
      },
      {
        id: 'dbo-managers',
        name: { ru: 'Банк: приложение для менеджеров', en: 'Bank: app for managers' },
        role: { ru: 'Middle', en: 'Middle' },
        months: 12,
        what: { ru: 'iPad-приложение для менеджеров банка.', en: 'An iPad app for bank managers.' },
        did: {
          ru: 'Модульная архитектура: независимые модули дашборда собирались в одно приложение. Четыре команды, около 50 человек.',
          en: 'A modular architecture: independent dashboard modules combined into one app. Four teams, about 50 people.',
        },
        tags: ['Modular', 'iPad'],
      },
      {
        id: 'dbo-retail',
        name: { ru: 'Мобильный банк', en: 'Mobile banking' },
        role: { ru: 'Junior', en: 'Junior' },
        months: 8,
        what: { ru: 'Мобильный банк для частных клиентов.', en: 'Mobile banking for retail customers.' },
        did: {
          ru: 'Первый опыт с React Native и Scrum: фичи по требованиям, оценка задач, работа с аналитиками.',
          en: 'My first React Native and Scrum project: features to spec, estimates, work with analysts.',
        },
        tags: ['Scrum'],
      },
    ],
  },
];

// Первую ссылку использует и кнопка «Открыть проект» в карусели.
function gameLinks(href) {
  return [
    { label: { ru: 'Играть', en: 'Play' }, href, withLang: true },
    { label: { ru: 'Обе игры на go-coop.app', en: 'Both games on go-coop.app' }, href: 'https://go-coop.app/', withLang: true },
  ];
}

// Порядок в карусели и списке проектов совпадает. Иллюстрации лежат в assets/islands/<id>.webp.
const PRODUCTS = [
  {
    id: 'foxes',
    name: 'Foxes Inc.',
    summary: {
      ru: 'Стратегия для 2–8 игроков. Торгуйтесь за недвижимость и заключайте союзы с соперниками.',
      en: 'A strategy game for 2–8 players. Bid on properties and form alliances with rivals.',
    },
    image: 'assets/img/foxes.webp',
    icon: 'assets/img/foxes-icon.png',
    tags: ['Browser', 'Multiplayer', 'Node.js', 'Socket.IO'],
    stats: [
      { value: 2, suffix: '–8', label: { ru: 'игроков', en: 'players' } },
      { value: 60, suffix: '–90', label: { ru: 'минут на партию', en: 'minutes per game' } },
    ],
    links: gameLinks('https://fox.go-coop.app/'),
    text: {
      ru: 'Покупайте улицы на аукционах, стройте дома вместе с соперниками и договаривайтесь, как делить доход от аренды. Пригласите друзей по ссылке или попробуйте демо с ботами без регистрации.',
      en: 'Buy streets at auction, build houses with rivals and negotiate how to split the rent. Invite friends with a link or try the demo against bots without signing up.',
    },
  },
  {
    id: 'garden',
    name: { ru: 'Сад-призрак', en: 'Ghost Garden' },
    summary: {
      ru: 'Сажайте деревья и защищайте сад от насекомых. Играйте в одиночку или в команде до четырёх человек.',
      en: 'Plant trees to defend your garden from waves of insects. Play solo or with up to three friends.',
    },
    image: 'assets/img/garden.jpg',
    icon: 'assets/img/garden-icon.png',
    tags: ['Tower defense', 'Browser', 'Co-op'],
    stats: [
      { value: 1, suffix: '–4', label: { ru: 'игрока', en: 'players' } },
      { value: 10, label: { ru: 'садов', en: 'gardens' } },
      { value: 30, label: { ru: 'волн', en: 'waves' } },
    ],
    links: gameLinks('https://garden.go-coop.app/'),
    text: {
      ru: 'Подбирайте деревья так, чтобы они усиливали друг друга и не подпускали насекомых к Древу жизни. В режиме «Бездна» волны продолжаются, пока держится оборона.',
      en: 'Plant trees side by side so they strengthen each other and keep insects away from the Tree of Life. In the Abyss, the waves keep coming for as long as your defenses hold.',
    },
  },
  {
    id: 'batbus',
    showcase: true,
    name: 'BatBus',
    summary: {
      ru: 'Карта автобусов Батуми в Telegram. Следите за автобусом и получайте сигнал перед своей остановкой.',
      en: 'A live bus map for Batumi in Telegram. Track your bus, plan a route and get a reminder before your stop.',
    },
    image: 'assets/img/batbus.jpg',
    icon: 'assets/img/batbus-icon.png',
    tags: ['Telegram Mini App', 'Maps', 'Subscriptions'],
    stats: [
      // Пользователи, MAU/WAU и сессии взяты из админки BatBus (экран «Пользователи»), на 25.09.2026.
      // Метрика скрыта, если значение равно null.
      { value: 17186, label: { ru: 'пользователей всего', en: 'users all time' } },
      { value: 7585, label: { ru: 'пользователей в месяц (MAU)', en: 'monthly users (MAU)' } },
      { value: 2329, label: { ru: 'пользователей в неделю (WAU)', en: 'weekly users (WAU)' } },
      { value: 30037, label: { ru: 'сессий за 30 дней', en: 'sessions in 30 days' } },
      { value: 9, label: { ru: 'языков', en: 'languages' } },
      { value: 1.1, suffix: { ru: '\u00a0с', en: 's' }, label: { ru: 'средний запуск', en: 'avg launch time' } },
    ],
    links: [
      { label: 'batbus.app', href: 'https://batbus.app' },
      { label: '@bat_bus_bot', href: 'https://t.me/bat_bus_bot' },
    ],
    text: {
      ru: 'Telegram Mini App с картой автобусов Батуми: живые маршруты, планировщик, будильник на остановку, избранные места. Платная подписка.',
      en: 'A Telegram Mini App with a live map of Batumi buses: real-time routes, a trip planner, a stop alarm and saved places. Paid subscription.',
    },
  },
  {
    id: 'twig',
    name: 'Twig',
    summary: {
      ru: 'Git-клиент для macOS, Windows и Linux. Граф показывает историю веток, а консоль выводит команды Git.',
      en: 'A Git client for macOS, Windows and Linux with a commit graph and a console showing every command.',
    },
    image: 'assets/img/twig.webp',
    icon: 'assets/img/twig-icon.png',
    tags: ['Electron', 'React', 'macOS · Windows · Linux'],
    stats: [
      { value: 3, label: { ru: 'ОС', en: 'platforms' } },
    ],
    links: [{ label: 'kitarasenka.github.io/twig', href: 'https://kitarasenka.github.io/twig' }],
    text: {
      ru: 'Десктопный Git-клиент: граф коммитов в центре, консоль со всеми реальными git-командами.',
      en: 'A desktop Git client: the commit graph front and centre, plus a console showing every real git command it runs.',
    },
  },
  {
    // Обновить копию лендинга в tools/ можно командой node scripts/sync-tools.mjs
    id: 'momstools',
    name: "Mom's Tool Toys",
    summary: {
      ru: '12 утилит для Mac. Проверяйте Wi‑Fi и батарею, освобождайте место на диске и защищайте данные.',
      en: 'Twelve utilities for your Mac. Check your Wi‑Fi, free up disk space and keep an eye on battery health.',
    },
    image: 'tools/img/hero.jpg',
    icon: 'assets/img/momstools-icon.png',
    tags: ['Swift', 'SwiftUI', 'macOS', 'Open source'],
    stats: [
      { value: 12, label: { ru: 'приложений', en: 'apps' } },
      { value: 6, label: { ru: 'языков', en: 'languages' } },
    ],
    links: [
      { label: { ru: 'Живое демо', en: 'Live demo' }, href: 'tools/', internal: true },
      { label: 'GitHub', href: 'https://github.com/kitarasenka/moms-tool-toys' },
    ],
    text: {
      ru: 'Двенадцать нативных macOS-приложений для домашнего Mac и лаунчер к ним: Wi-Fi против провайдера, уборка, диски, приватность, батарея, буфер обмена, безопасность, раскладка. На странице каждое можно пощёлкать в интерактивном окне.',
      en: 'Twelve native macOS apps for the home Mac plus a launcher: Wi-Fi vs. provider outages, cleanup, disks, privacy, battery, clipboard, security, keyboard layout. Each one can be tried in an interactive window on the page.',
    },
  },
];

const BOTS = [
  {
    symbol: 'people',
    name: 'Mafia Club',
    handles: ['xcity_mafia_bot', 'clan_mafia_bot'],
    text: {
      ru: 'Запись на игровые вечера: карточки-репосты, ники, «приду позже», управление клубом.',
      en: 'Sign-ups for game nights: shareable cards, nicknames, “coming late”, club management.',
    },
  },
  {
    symbol: 'card',
    name: 'TripPay',
    handles: ['trip_pay_me_bot'],
    text: {
      ru: 'Совместные траты в поездке: планирование, учёт, кто кому сколько должен.',
      en: 'Shared trip expenses: planning, tracking, and who owes whom how much.',
    },
  },
  {
    symbol: 'bell',
    name: 'All Notificator',
    handles: ['ftn_notificator_bot'],
    text: {
      ru: 'Достучаться до всех в группе, даже без username: личка каждому + окна «не беспокоить».',
      en: 'Reach everyone in a group, even without a username: a DM to each member plus do-not-disturb windows.',
    },
  },
  {
    symbol: 'shield',
    name: 'Captcha',
    handles: ['laba_captcha_bot'],
    text: {
      ru: 'Капча на входе в чат и на заявки, чистит за собой служебные сообщения.',
      en: 'A captcha for chat joins and join requests that cleans up its service messages.',
    },
  },
  {
    symbol: 'search',
    name: 'Searcher',
    handles: ['laboratorybar_batumi_bot'],
    text: {
      ru: 'Алерты по ключевым словам: следит за источниками и пингует, когда тема всплыла.',
      en: 'Keyword alerts: watches sources and pings you when a topic comes up.',
    },
  },
  {
    symbol: 'translate',
    name: 'Translator',
    handles: ['wh_translator_bot'],
    text: {
      ru: 'Переводчик прямо в чате.',
      en: 'A translator right inside the chat.',
    },
  },
  {
    symbol: 'swap',
    name: 'tg-dis-connector',
    handles: ['dis_tg_connector_bot'],
    text: {
      ru: 'Мост Discord ⇄ Telegram с автопереводом в обе стороны (DE/RU).',
      en: 'A Discord ⇄ Telegram bridge with two-way auto-translation (DE/RU).',
    },
  },
  {
    symbol: 'telegram',
    name: 'tg_poster',
    handles: ['bar_poster_bot'],
    text: {
      ru: 'Userbot, разносит объявления по барахолкам по расписанию.',
      en: 'A userbot that posts listings to flea-market chats on a schedule.',
    },
  },
  {
    symbol: 'music',
    name: 'Tuna',
    handles: ['tuna_player_bot'],
    text: {
      ru: 'Кидаешь ссылку на YouTube, получаешь аудио, которое играет в фоне и с локскрина.',
      en: 'Send a YouTube link, get audio that keeps playing in the background and from the lock screen.',
    },
  },
];

const INFRA = [
  {
    name: 'Nodex',
    tags: ['PM2', 'Metrics', 'Logs', 'Git-push deploy'],
    stats: [
      { value: 'services', label: { ru: 'сервисов', en: 'services' } },
    ],
    text: {
      ru: 'Собрал панель для управления BatBus и ботами через PM2. Она показывает метрики и логи, разворачивает обновления после git push и присылает отчёты в Telegram.',
      en: 'I built a PM2 dashboard to manage BatBus and my bots. It shows metrics and logs, deploys updates on git push and sends reports to Telegram.',
    },
  },
];


// ---------------------------------------------------------------------------

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);
const pick = (value, lang) => (typeof value === 'object' ? value[lang] : value);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const ICONS = {
  people: '<circle cx="9" cy="8" r="4"/><path d="M2 21v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2m1-17a4 4 0 0 1 0 8m1 3q4 1 4 6"/>',
  layers: '<path d="m2 8 10-5 10 5-10 5zM2 12l10 5 10-5M2 16l10 5 10-5"/>',
  phone: '<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/>',
  game: '<path d="M8 5h8q4 0 5 5l1 6c.4 4-3 5-5 2l-2-3H9l-2 3c-2 3-5.4 2-5-2l1-6q1-5 5-5zM6 10h4M8 8v4m7-1h.1m2-2h.1"/>',
  pulse: '<path d="M2 12h5l3-9 4 18 3-9h5"/>',
  card: '<rect x="2" y="5" width="20" height="14" rx="3"/><path d="M2 10h20M6 15h3"/>',
  access: '<circle cx="12" cy="4" r="2"/><path d="M4 8q8 3 16 0m-8 2v5l-4 7m4-7 4 7"/>',
  spark: '<path d="M10 4q1 8 8 9-7 1-8 9-1-8-8-9 7-1 8-9zM19 2v6m-3-3h6"/>',
  bell: '<path d="M3 17h18l-2-4v-3a7 7 0 0 0-14 0v3zM10 20q2 3 4 0"/>',
  shield: '<path d="m12 2 8 3v6q0 7-8 11-8-4-8-11V5zM8 12l3 3 5-6"/>',
  search: '<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',
  translate: '<path d="M2 5h12M8 2v3M5 9q2 5 7 7M12 5q-2 9-9 12M12 22l5-12 5 12m-8-4h6"/>',
  swap: '<path d="M3 7h18l-5-5m5 15H3l5 5"/>',
  music: '<path d="M9 17V5l12-2v12M9 9l12-2"/><ellipse cx="6" cy="18" rx="3" ry="2.5"/><ellipse cx="18" cy="16" rx="3" ry="2.5"/>',

  arrow: '<path d="M7 17 17 7M8 7h9v9" />',
  download: '<path d="M12 3v12m0 0-5-5m5 5 5-5M4 19h16" />',
  telegram: '<path d="m21 4-3 16-6-5-3 3v-5l9-8-11 6-4-2z" />',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" />',
  copy: '<rect x="9" y="9" width="11" height="11" rx="2" /><path d="M5 15V5a2 2 0 0 1 2-2h10" />',
  linkedin: '<rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 11v5M8 8v.01M12 16v-5m0 2a2 2 0 0 1 4 0v3" />',
  apple: '<path d="M12 7c-1-1-2.4-1.5-3.8-1.2C5.6 6.3 4 8.7 4 11.5c0 4 2.8 9.5 5.3 9.5 1 0 1.7-.6 2.7-.6s1.7.6 2.7.6c2.5 0 5.3-5.5 5.3-9.5 0-2.8-1.6-5.2-4.2-5.7-1.4-.3-2.8.2-3.8 1.2zM12 7c0-2 1-3.5 3-4" />',
  play: '<path d="M6 3.5v17l14-8.5z" />',
  github: '<path d="M9 19c-4 1.5-4-2-6-2.5m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1-.3-3.4 1.3a11.6 11.6 0 0 0-6 0C6.8 2.3 5.8 2.6 5.8 2.6a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4.4 9c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2v3.5" />',
};
const icon = (name) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[name]}</svg>`;

const ownCount = () => PRODUCTS.length + BOTS.length + INFRA.length;
// На Nodex живут BatBus и все боты.
const servicesCount = () => BOTS.length + 1;
const allJobs = () => EXPERIENCE.flatMap((c) => c.projects);
const STAT_COUNTERS = {
  projects: ownCount,
  services: servicesCount,
  commercial: () => allJobs().length,
  lead: () => allJobs().filter((p) => p.lead).length,
};
const statValue = (v) => (STAT_COUNTERS[v] ? STAT_COUNTERS[v]() : v);

const decimalsOf = (n) => (String(n).split('.')[1] || '').length;
const formatNum = (n, lang, d = decimalsOf(n)) =>
  Number(n).toLocaleString(lang === 'ru' ? 'ru-RU' : 'en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
const months = (n, lang) => (lang === 'ru' ? `${n} мес.` : `${n} mo`);

// Значение метрики: локализованное число и суффикс.
function metricValue(m, lang) {
  const n = statValue(m.value);
  const suffix = typeof m.suffix === 'object' ? m.suffix[lang] : (m.suffix || '');
  return esc(`${formatNum(n, lang)}${suffix}`);
}

function metricItems(list, lang) {
  return (list || []).filter((m) => m.value != null).map((m) => {
    const label = m.key ? UI[lang][m.key] : m.label[lang];
    return `<li><b>${metricValue(m, lang)}</b><span>${esc(label)}</span></li>`;
  }).join('');
}

function metrics(list, lang, cls) {
  const items = metricItems(list, lang);
  return items ? `<ul class="${cls}">${items}</ul>` : '';
}

// Куда ведёт упоминание проекта: на карточку опыта или пет-проекта.
function projectRef(id, lang) {
  const job = allJobs().find((p) => p.id === id);
  if (job) return { name: pick(job.name, lang), href: `#exp-${id}` };
  const prod = PRODUCTS.find((p) => p.id === id);
  if (prod) return { name: pick(prod.name, lang), href: `#prod-${id}` };
  return null;
}

function storeLinks(stores) {
  return [
    stores.appStore && `<a class="store" href="${stores.appStore}" target="_blank" rel="noopener">${icon('apple')} App Store</a>`,
    stores.googlePlay && `<a class="store" href="${stores.googlePlay}" target="_blank" rel="noopener">${icon('play')} Google Play</a>`,
  ].filter(Boolean).join('');
}

function renderStats(lang) {
  $('#stats').innerHTML = metricItems(STATS, lang);
}

function renderShowcase(lang) {
  const items = [
    ...APPS.map((a) => ({ icon: a.icon, name: a.name, kind: a.kind[lang], stat: a.stats[0], href: `#app-${a.id}` })),
    ...PRODUCTS.filter((p) => p.showcase).map((p) => ({
      icon: p.icon, name: pick(p.name, lang), kind: p.tags[0], stat: p.stats[0], href: `#prod-${p.id}`,
    })),
  ];
  $('#showcase').innerHTML = items.map((it) => `
    <li><a href="${it.href}">
      <img src="${it.icon}" alt="" loading="lazy">
      <span class="showcase__name"><b>${esc(it.name)}</b><small>${esc(it.kind)}</small></span>
      <span class="showcase__stat"><b>${metricValue(it.stat, lang)}</b><small>${esc(it.stat.label[lang])}</small></span>
    </a></li>`).join('');
}

function renderApps(lang) {
  const t = UI[lang];
  $('#apps-list').innerHTML = APPS.map((a) => {
    const job = allJobs().find((p) => p.id === a.id);
    return `
    <article class="app" id="app-${a.id}">
      <div>
        <div class="app__head">
          <img class="app__icon" src="${a.icon}" alt="" loading="lazy">
          <div>
            <h3>${esc(a.name)}</h3>
            <p class="app__aka">${esc(a.aka[lang])}</p>
          </div>
        </div>
        <ul class="app__meta">
          <li>${esc(job.role[lang])}</li>
          <li>${months(job.months, lang)}</li>
          <li>${esc(a.kind[lang])}</li>
        </ul>
        ${metrics(a.stats, lang, 'metrics')}
      </div>
      <div>
        <p class="app__label">${esc(t['apps.did'])}</p>
        <ul class="did">${a.did[lang].map((d) => `<li>${esc(d)}</li>`).join('')}</ul>
        <ul class="tags" aria-label="${esc(t['skills.stack'])}">${a.tags.map((tag) => `<li>${esc(tag)}</li>`).join('')}</ul>
        <div class="links stores">${storeLinks(a.stores)}</div>
      </div>
    </article>`;
  }).join('');
}

function renderSkills(lang) {
  const t = UI[lang];
  $('#skills-list').innerHTML = SKILLS.map((s) => `
    <article class="skill">
      <h3>${icon(s.symbol)}${esc(s.title[lang])}</h3>
      <p>${esc(s.text[lang])}</p>
      <p class="skill__where"><span>${esc(t['skills.where'])}</span>
        ${s.where.map((id) => projectRef(id, lang)).filter(Boolean)
          .map((r) => `<a href="${r.href}">${esc(r.name)}</a>`).join('')}
      </p>
    </article>`).join('');
  $('#stack').innerHTML = STACK.map((s) => `<li>${esc(s)}</li>`).join('');
}

function renderExperience(lang) {
  const t = UI[lang];
  $('#exp-list').innerHTML = EXPERIENCE.map((c) => `
    <section class="exp__company">
      <header class="exp__co">
        <h3>${esc(c.company)}</h3>
        <span>${esc(pick(c.period, lang))}</span>
      </header>
      <ol class="exp__list">
        ${c.projects.map((p) => {
          const app = APPS.find((a) => a.id === p.id);
          return `
          <li class="exp__item" id="exp-${p.id}">
            <div class="exp__top">
              <h4>${esc(pick(p.name, lang))}</h4>
              <span class="exp__role">${esc(p.role[lang])}</span>
              <span class="exp__dur">${months(p.months, lang)}</span>
            </div>
            <p class="exp__what">${esc(p.what[lang])}</p>
            <p>${esc(p.did[lang])}</p>
            <div class="exp__foot">
              <ul class="tags">${p.tags.map((tag) => `<li>${esc(tag)}</li>`).join('')}</ul>
              ${app ? `<a class="exp__app" href="#app-${app.id}">${esc(t['exp.stores'])}</a>` : ''}
            </div>
          </li>`;
        }).join('')}
      </ol>
    </section>`).join('');
}

function renderPetStats(lang) {
  $('#pet-stats').innerHTML = metrics(PET_STATS, lang, 'pet-stats__list');
}

function productUrl(link, lang) {
  if (link.withLang || (link.internal && lang !== 'en')) return link.href + '?lang=' + lang;
  return link.href;
}

function loadIslands(orbit) {
  const images = orbit.querySelectorAll('.island img');
  const progress = $('#island-progress');
  progress.max = images.length;
  const reveal = () => orbit.classList.remove('is-loading');
  // A stalled request shouldn't keep the other projects hidden.
  const timeout = setTimeout(reveal, 5000);
  images.forEach((image) => {
    const settled = () => {
      progress.value++;
      if (progress.value === progress.max) {
        clearTimeout(timeout);
        reveal();
      }
    };
    image.decode().then(settled, settled);
  });
}

function initCarousel() {
  const scene = $('.carousel');
  const orbit = $('.orbit');
  const motion = $('#motion');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const count = PRODUCTS.length;
  orbit.style.setProperty('--count', count);
  let position = 0;
  let paused = reduced.matches;

  const islands = PRODUCTS.map((p, i) => {
    const item = document.createElement('button');
    item.type = 'button';
    item.className = 'island';
    item.style.setProperty('--index', i);
    item.innerHTML = `<img alt="" draggable="false" src="assets/islands/${p.id}.webp" width="800" height="800"><span></span>`;
    item.addEventListener('click', () => {
      if (i === selected()) $('#project-detail').click();
      else select(i);
    });
    $('#islands').append(item);
    return item;
  });
  loadIslands(orbit);
  const dots = PRODUCTS.map((p, i) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.addEventListener('click', () => select(i));
    $('#dots').append(dot);
    return dot;
  });

  function selected() {
    return ((position % count) + count) % count;
  }

  // Keep the angle continuous across the seam and take the shorter route.
  function select(index) {
    let delta = index - selected();
    if (Math.abs(delta) > count / 2) delta -= Math.sign(delta) * count;
    position += delta;
    render();
  }

  function renderMotion() {
    scene.classList.toggle('is-paused', paused);
    const label = UI[currentLang][paused ? 'carousel.play' : 'carousel.pause'];
    motion.setAttribute('aria-label', label);
    motion.title = label;
  }

  function render() {
    const lang = currentLang;
    const active = selected();
    const project = PRODUCTS[active];
    orbit.style.setProperty('--turn', position / count + 'turn');
    PRODUCTS.forEach((p, i) => {
      const name = pick(p.name, lang);
      const item = islands[i];
      item.querySelector('span').textContent = name;
      item.setAttribute('aria-label', i === active ? name + ' · ' + UI[lang]['carousel.details'] : name);
      item.classList.toggle('is-current', i === active);
      dots[i].setAttribute('aria-label', name);
      dots[i].setAttribute('aria-current', String(i === active));
    });
    $('#project-name').textContent = pick(project.name, lang);
    $('#project-summary').textContent = project.summary[lang];
    const link = project.links[0];
    $('#project-link').href = productUrl(link, lang);
    $('#project-link').target = link.internal ? '_self' : '_blank';
    $('#project-link').rel = 'noopener';
    $('#project-detail').href = '#prod-' + project.id;
    renderMotion();
  }

  function step(direction) {
    select(selected() + direction);
  }
  $('#prev').addEventListener('click', () => step(-1));
  $('#next').addEventListener('click', () => step(1));
  document.addEventListener('keydown', (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (!scene.contains(event.target) && (event.target !== document.body || scene.getBoundingClientRect().top < 0)) return;
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    step(event.key === 'ArrowRight' ? 1 : -1);
    if (event.target.closest('.island')) islands[selected()].focus({ preventScroll: true });
    if (event.target.closest('#dots')) dots[selected()].focus({ preventScroll: true });
  });
  let drag;
  let swiped = false;
  orbit.addEventListener('pointerdown', (event) => {
    if (!event.isPrimary || event.button !== 0) return;
    swiped = false;
    drag = {
      id: event.pointerId, x: event.clientX, y: event.clientY,
      distance: Math.max(140, orbit.clientWidth * 0.4),
    };
    event.target.setPointerCapture(event.pointerId);
  });
  orbit.addEventListener('pointermove', (event) => {
    if (drag?.id !== event.pointerId) return;
    const dx = drag.x - event.clientX;
    if (!swiped) {
      if (Math.abs(dx) < 6 || Math.abs(dx) <= Math.abs(event.clientY - drag.y)) return;
      swiped = true;
      // Read the interpolated angle if the user grabs a moving island.
      const angle = getComputedStyle(orbit).getPropertyValue('--turn');
      drag.from = angle.endsWith('deg') ? parseFloat(angle) * count / 360 : position;
      orbit.classList.add('is-dragging');
    }
    const progress = drag.from + dx / drag.distance;
    orbit.style.setProperty('--turn', progress / count + 'turn');
  });
  function finishDrag(event) {
    if (drag?.id !== event.pointerId) return;
    if (swiped) {
      if (event.type === 'pointerup') {
        const dx = drag.x - event.clientX;
        const shift = dx / drag.distance;
        const nudge = Math.abs(dx) >= 35 && Math.abs(shift) < 0.5;
        position = Math.round(drag.from + (nudge ? Math.sign(dx) : shift));
      }
      orbit.classList.remove('is-dragging');
      render();
    }
    drag = null;
  }
  orbit.addEventListener('pointerup', finishDrag);
  orbit.addEventListener('pointercancel', finishDrag);
  orbit.addEventListener('lostpointercapture', finishDrag);
  orbit.addEventListener('click', (event) => {
    if (swiped && event.detail) event.stopPropagation();
  }, true);
  motion.addEventListener('click', () => {
    paused = !paused;
    renderMotion();
  });
  reduced.addEventListener('change', () => {
    paused = reduced.matches;
    renderMotion();
  });
  return render;
}

function renderProducts(lang) {
  $('#products-list').innerHTML = PRODUCTS.map((p) => `
    <article class="product" id="prod-${p.id}">
      <button type="button" class="product__media" data-preview="${p.id}" aria-haspopup="dialog"
        aria-label="${esc(UI[lang]['projects.preview'])} · ${esc(pick(p.name, lang))}">
        <img class="miniature" src="assets/islands/${p.id}.webp" alt="" width="800" height="800" loading="lazy">
      </button>
      <div class="product__body">
        <h3 class="product__name">${esc(pick(p.name, lang))}</h3>
        <p>${esc(p.text[lang])}</p>
        ${metrics(p.stats, lang, 'metrics')}
        <ul class="tags">${p.tags.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
        <div class="links">
          ${p.links.map((link) => `
            <a href="${productUrl(link, lang)}"${link.internal ? '' : ' target="_blank" rel="noopener"'}>
              ${esc(pick(link.label, lang))} ${icon('arrow')}
            </a>`).join('')}
        </div>
      </div>
    </article>`).join('');
}

function initPreview() {
  const dialog = $('.preview');
  $('#products-list').addEventListener('click', (event) => {
    const button = event.target.closest('[data-preview]');
    if (!button) return;
    const project = PRODUCTS.find((p) => p.id === button.dataset.preview);
    $('#preview-name').textContent = pick(project.name, currentLang);
    dialog.querySelector('img')?.remove();
    dialog.classList.remove('has-error');
    dialog.classList.add('is-loading');
    const image = new Image();
    image.onload = image.onerror = () => {
      if (!image.isConnected) return;
      dialog.classList.remove('is-loading');
      dialog.classList.toggle('has-error', !image.naturalWidth);
    };
    image.src = project.image;
    image.alt = pick(project.name, currentLang);
    dialog.append(image);
    dialog.showModal();
  });
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
}

function renderBots(lang) {
  $('#bots-list').innerHTML = BOTS.map((b) => `
    <article class="bot">
      <h4>${icon(b.symbol)}${esc(b.name)}</h4>
      <p>${esc(b.text[lang])}</p>
      <div class="links">
        ${b.handles.map((h) => `<a href="https://t.me/${h}" target="_blank" rel="noopener">@${h} ${icon('arrow')}</a>`).join('')}
      </div>
    </article>`).join('');
}

function renderInfra(lang) {
  $('#infra-list').innerHTML = INFRA.map((n) => `
    <article class="infra">
      <img class="miniature" src="assets/islands/nodex.webp" alt="" width="800" height="800" loading="lazy">
      <div>
        <h3 class="eyebrow">${esc(UI[lang]['infra.title'])}</h3>
        <h4>${esc(n.name)}</h4>
        <p>${esc(n.text[lang])}</p>
        ${metrics(n.stats, lang, 'metrics')}
        <ul class="tags">${n.tags.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
      </div>
    </article>`).join('');
}

function renderContacts(lang) {
  const t = UI[lang];
  const items = [];
  if (CONTACTS.telegram) {
    items.push(`<a class="btn btn--primary" href="https://t.me/${CONTACTS.telegram}" target="_blank" rel="noopener">${icon('telegram')} Telegram</a>`);
  }
  if (CONTACTS.email) {
    items.push(`<span class="email">
      <a class="btn btn--link" href="mailto:${CONTACTS.email}">${icon('mail')} ${esc(CONTACTS.email)}</a>
      <button class="email__copy" type="button" data-copy="${esc(CONTACTS.email)}" aria-label="${esc(t['contact.copy'])}" title="${esc(t['contact.copy'])}">${icon('copy')}</button>
    </span>`);
  }
  if (CONTACTS.linkedin) {
    items.push(`<a class="btn btn--link" href="${CONTACTS.linkedin}" target="_blank" rel="noopener">${icon('linkedin')} LinkedIn</a>`);
  }
  items.push(`<a class="btn btn--link" href="${CV[lang]}" download>${icon('download')} ${esc(t['hero.cv'])}</a>`);
  $('#contact-actions').innerHTML = items.join('');

  if (CONTACTS.telegram) {
    const heroWrite = $('#hero-write');
    heroWrite.href = `https://t.me/${CONTACTS.telegram}`;
    heroWrite.target = '_blank';
    heroWrite.rel = 'noopener';
  }
  $('#footer-links').innerHTML = [
    CONTACTS.telegram && `<a href="https://t.me/${CONTACTS.telegram}" target="_blank" rel="noopener" aria-label="Telegram">${icon('telegram')}</a>`,
    CONTACTS.email && `<a href="mailto:${CONTACTS.email}" aria-label="Email">${icon('mail')}</a>`,
    CONTACTS.linkedin && `<a href="${CONTACTS.linkedin}" target="_blank" rel="noopener" aria-label="LinkedIn">${icon('linkedin')}</a>`,
    CONTACTS.github && `<a href="https://github.com/${CONTACTS.github}" target="_blank" rel="noopener" aria-label="GitHub">${icon('github')}</a>`,
  ].filter(Boolean).join('');
}

function detectLang() {
  const fromUrl = new URLSearchParams(location.search).get('lang');
  if (Object.hasOwn(UI, fromUrl)) return fromUrl;
  try {
    const saved = localStorage.getItem('lang');
    if (Object.hasOwn(UI, saved)) return saved;
  } catch {}
  // По умолчанию сайт открывается на английском.
  return 'en';
}

let currentLang = 'en';

// Адрес языковой версии берём из hreflang, без UTM-меток и якорей.
function setMeta(lang) {
  const t = UI[lang];
  const url = $(`link[hreflang="${lang}"]`).href;
  document.title = t['meta.title'];
  $$('meta[property="og:title"], meta[name="twitter:title"]').forEach((tag) => {
    tag.content = t['meta.title'];
  });
  $$('meta[name="description"], meta[property="og:description"], meta[name="twitter:description"]').forEach((tag) => {
    tag.content = t['meta.description'];
  });
  $('meta[name="keywords"]').content = t['meta.keywords'];
  $('meta[property="og:url"]').content = url;
  $('meta[property="og:locale"]').content = lang === 'ru' ? 'ru_RU' : 'en_US';
  $('meta[property="og:locale:alternate"]').content = lang === 'ru' ? 'en_US' : 'ru_RU';

  let canonical = $('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.rel = 'canonical';
    document.head.append(canonical);
  }
  canonical.href = url;

  const profile = $('#profile');
  const page = JSON.parse(profile.textContent);
  page.url = url;
  page.inLanguage = lang;
  page.name = t['meta.title'];
  page.description = t['meta.description'];
  page.mainEntity.jobTitle = t['hero.role'];
  profile.textContent = JSON.stringify(page);
}

function setLang(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  setMeta(lang);
  $$('[data-i18n]').forEach((el) => { el.textContent = UI[lang][el.dataset.i18n]; });
  $$('[data-i18n-label]').forEach((el) => el.setAttribute('aria-label', UI[lang][el.dataset.i18nLabel]));
  $$('.lang button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  $('#cv-link').href = CV[lang];

  renderCarousel();
  renderStats(lang);
  renderShowcase(lang);
  renderApps(lang);
  renderSkills(lang);
  renderExperience(lang);
  renderPetStats(lang);
  renderProducts(lang);
  renderBots(lang);
  renderInfra(lang);
  renderContacts(lang);
  try { localStorage.setItem('lang', lang); } catch {}
}

// Копирование email
function initCopy() {
  let timer = 0;
  document.addEventListener('click', async (e) => {
    const btn = e.target.closest('[data-copy]');
    if (!btn) return;
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
    } catch {
      return;
    }
    const toast = $('#toast');
    toast.textContent = UI[currentLang]['contact.copied'];
    toast.classList.add('is-on');
    clearTimeout(timer);
    timer = setTimeout(() => toast.classList.remove('is-on'), 1800);
  });
}

$$('.lang button').forEach((b) => b.addEventListener('click', () => {
  setLang(b.dataset.lang);
  // Ссылка из адресной строки открывается на том же языке.
  const url = new URL(location.href);
  if (b.dataset.lang === 'en') url.searchParams.delete('lang'); else url.searchParams.set('lang', b.dataset.lang);
  history.replaceState(null, '', url);
}));

function initNavigation() {
  const menu = $('.topbar__menu');
  const header = $('.topbar');
  function toggle(open) {
    menu.setAttribute('aria-expanded', String(open));
    header.classList.toggle('is-open', open);
  }
  menu.addEventListener('click', () => toggle(!header.classList.contains('is-open')));
  document.addEventListener('click', (event) => {
    if (header.classList.contains('is-open') && !menu.contains(event.target)) toggle(false);
  });
  header.addEventListener('focusout', (event) => {
    if (event.relatedTarget && !header.contains(event.relatedTarget)) toggle(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && header.classList.contains('is-open')) {
      toggle(false);
      menu.focus();
    }
  });
  function updateHeader() {
    header.classList.toggle('is-scrolled', window.scrollY > 8);
  }
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });
}

const renderCarousel = initCarousel();
initNavigation();
initPreview();
setLang(detectLang());
initCopy();
