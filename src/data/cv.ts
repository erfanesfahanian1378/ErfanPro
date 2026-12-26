// Your CV as data, in English (en), Italian (it) and Persian (fa).
// The home page shows the main roles and the /cv/ page shows everything.
// Newest first within each list: the order here is the order on the site.
import type { Localized, MaybeLocalized } from '../i18n/config';

export interface Role {
  title: Localized;
  org: MaybeLocalized;
  /** Extra context shown next to the location, e.g. team or contract type. */
  note?: Localized;
  location: Localized;
  /** Remote / Hybrid; leave out for on-site roles. */
  mode?: Localized;
  /** Year and month, e.g. "2025-07". */
  start: string;
  /** Year and month, or "present". */
  end: string;
  highlights: Localized[];
}

export interface Degree {
  degree: Localized;
  detail?: Localized;
  school: Localized;
  location: Localized;
  period: string;
  notes: Localized[];
}

const MILAN: Localized = { en: 'Milan, Italy', it: 'Milano, Italia', fa: 'میلان، ایتالیا' };
const TEHRAN: Localized = { en: 'Tehran, Iran', it: 'Teheran, Iran', fa: 'تهران، ایران' };
const NEW_YORK: Localized = { en: 'New York, United States', it: 'New York, Stati Uniti', fa: 'نیویورک، ایالات متحده' };
const REMOTE: Localized = { en: 'Remote', it: 'Da remoto', fa: 'دورکاری' };
const HYBRID: Localized = { en: 'Hybrid', it: 'Ibrido', fa: 'ترکیبی' };

export const PROFILE: Localized[] = [
  {
    en: 'Backend-focused software engineer building automation platforms, CRM integrations and APIs with Python, PHP and Go. At MotorK in Milan I am building an internal automation platform from design to code, and I deploy services on Kubernetes.',
    it: 'Software engineer specializzato nel back end: sviluppo piattaforme di automazione, integrazioni CRM e API con Python, PHP e Go. In MotorK, a Milano, sto realizzando una piattaforma interna di automazione, dalla progettazione al codice, e mi occupo del deploy dei servizi su Kubernetes.',
    fa: 'مهندس نرم‌افزار با تمرکز بر بک‌اند؛ پلتفرم‌های اتوماسیون، یکپارچه‌سازی CRM و API با Python، PHP و Go می‌سازم. در MotorK در میلان یک پلتفرم داخلی اتوماسیون را از طراحی تا کد می‌سازم و سرویس‌ها را روی Kubernetes مستقر می‌کنم.',
  },
  {
    en: 'Earlier work covers event-driven microservices, AI agents and full-stack products. MSc in Computer Science, Università degli Studi di Milano, completed July 2026.',
    it: 'In precedenza ho lavorato su microservizi event-driven, agenti IA e prodotti full-stack. Laurea magistrale in Informatica, Università degli Studi di Milano, conseguita a luglio 2026.',
    fa: 'پیش از این روی میکروسرویس‌های رویدادمحور، ایجنت‌های هوش مصنوعی و محصولات فول‌استک کار کرده‌ام. کارشناسی ارشد علوم کامپیوتر از دانشگاه میلان (Università degli Studi di Milano)، فارغ‌التحصیل ژوئیهٔ ۲۰۲۶.',
  },
];

/** Main roles, shown on the home page and first on the CV. */
export const EXPERIENCE: Role[] = [
  {
    title: { en: 'Software Engineer', it: 'Software Engineer', fa: 'مهندس نرم‌افزار' },
    org: 'MotorK',
    location: MILAN,
    mode: HYBRID,
    start: '2025-07',
    end: 'present',
    highlights: [
      {
        en: 'Designing and building an internal automation platform end to end in Python (in development). It runs multi-step processes in which each step passes its output to the next, started on a schedule, through an API or by webhook.',
        it: "Progetto e sviluppo da cima a fondo una piattaforma interna di automazione in Python (in fase di sviluppo). Esegue processi in più fasi, in cui ogni fase passa il proprio output alla successiva, avviati secondo una pianificazione, tramite API o webhook.",
        fa: 'طراحی و ساخت کامل یک پلتفرم داخلی اتوماسیون با Python (در حال توسعه). این پلتفرم فرایندهای چندمرحله‌ای را اجرا می‌کند که در آن‌ها خروجی هر مرحله به مرحلهٔ بعد می‌رسد و با زمان‌بندی، API یا webhook شروع می‌شوند.',
      },
      {
        en: 'Designed its job queue and run tracking on a SQL database: workers pick up queued jobs, failed jobs are retried, and every run keeps its status, logs and output files, shown in a dashboard.',
        it: 'Ne ho progettato la coda dei job e il tracciamento delle esecuzioni su un database SQL: i worker prelevano i job in coda, quelli falliti vengono ritentati e ogni esecuzione conserva stato, log e file di output, visibili in una dashboard.',
        fa: 'طراحی صف کارها و ثبت اجراهای آن روی پایگاه دادهٔ SQL؛ هر worker کارها را از صف برمی‌دارد، کارهای ناموفق دوباره اجرا می‌شوند و وضعیت، لاگ و فایل‌های خروجی هر اجرا در یک داشبورد دیده می‌شود.',
      },
      {
        en: 'Building its error handling and credential storage: failures are detected, grouped by type and sent to the team that can fix them, and the logins used by the automations are stored securely.',
        it: 'Ne sviluppo la gestione degli errori e delle credenziali: gli errori vengono rilevati, raggruppati per tipo e inviati al team che può risolverli, e le credenziali usate dalle automazioni sono conservate in modo sicuro.',
        fa: 'ساخت بخش مدیریت خطا و نگهداری رمزهای آن: خطاها شناسایی و دسته‌بندی می‌شوند و به تیمی که می‌تواند حلشان کند می‌رسند، و اطلاعات ورود اتوماسیون‌ها به‌صورت امن نگهداری می‌شود.',
      },
      {
        en: "Made CRM data extraction up to 4x faster by studying the API calls behind customers' CRM web apps and replacing slow browser automation with direct API requests.",
        it: "Ho reso l'estrazione dei dati dai CRM fino a 4 volte più veloce, analizzando le chiamate API dietro le web app CRM dei clienti e sostituendo la lenta automazione del browser con richieste dirette alle API.",
        fa: 'سریع‌تر کردن استخراج داده از CRM تا ۴ برابر، با بررسی درخواست‌های API پشت وب‌اپ‌های CRM مشتریان و جایگزین کردن اتوماسیون کند مرورگر با درخواست مستقیم به API.',
      },
      {
        en: "Build backend services and REST APIs in PHP that connect MotorK's automotive software to external CRM systems, including a car manufacturer's API secured with mutual TLS certificates.",
        it: 'Sviluppo servizi back-end e API REST in PHP che collegano il software automotive di MotorK a sistemi CRM esterni, inclusa l\'API di una casa automobilistica protetta con certificati mutual TLS.',
        fa: 'ساخت سرویس‌های بک‌اند و REST API با PHP برای اتصال نرم‌افزار خودرویی MotorK به CRMهای بیرونی، از جمله API یک خودروساز که با گواهی‌های mutual TLS محافظت می‌شود.',
      },
      {
        en: 'Deploy services to Kubernetes on AWS: Docker images, Helm and CI/CD pipelines, with monitoring in Grafana.',
        it: 'Mi occupo del deploy dei servizi su Kubernetes in AWS: immagini Docker, Helm e pipeline CI/CD, con monitoraggio in Grafana.',
        fa: 'استقرار سرویس‌ها روی Kubernetes در AWS: ایمیج‌های Docker، Helm و پایپ‌لاین‌های CI/CD، همراه با پایش در Grafana.',
      },
      {
        en: 'Trained and mentored an engineering intern on the team.',
        it: 'Ho formato e seguito come mentor uno stagista del team di ingegneria.',
        fa: 'آموزش و منتورینگ یک کارآموز مهندسی در تیم.',
      },
    ],
  },
  {
    title: { en: 'Software Engineer', it: 'Software Engineer', fa: 'مهندس نرم‌افزار' },
    org: 'Worm',
    location: NEW_YORK,
    mode: REMOTE,
    start: '2024-12',
    end: '2025-05',
    highlights: [
      {
        en: 'Designed the microservice architecture of an AI customer service product, with a Kong API gateway in front of the services.',
        it: "Ho progettato l'architettura a microservizi di un prodotto di customer service basato sull'IA, con un API gateway Kong davanti ai servizi.",
        fa: 'طراحی معماری میکروسرویس یک محصول پشتیبانی مشتری مبتنی بر هوش مصنوعی، با Kong API gateway در جلوی سرویس‌ها.',
      },
      {
        en: 'Built Go microservices that replaced parts of older systems to improve performance, alongside Django and Express services on PostgreSQL and MongoDB.',
        it: 'Ho sviluppato microservizi in Go che hanno sostituito parti di sistemi più vecchi per migliorare le prestazioni, insieme a servizi Django ed Express su PostgreSQL e MongoDB.',
        fa: 'ساخت میکروسرویس‌های Go که برای بهبود کارایی جایگزین بخش‌هایی از سیستم‌های قدیمی شدند، در کنار سرویس‌های Django و Express روی PostgreSQL و MongoDB.',
      },
      {
        en: 'Used Kafka for asynchronous processing and communication between services, and Redis for caching and for token and session storage.',
        it: "Ho usato Kafka per l'elaborazione asincrona e la comunicazione tra i servizi, e Redis per la cache e la conservazione di token e sessioni.",
        fa: 'استفاده از Kafka برای پردازش ناهمگام و ارتباط بین سرویس‌ها، و Redis برای کش و نگهداری توکن‌ها و sessionها.',
      },
      {
        en: 'Built AI agents that handle customer conversations and integrated them into the backend.',
        it: 'Ho sviluppato agenti IA che gestiscono le conversazioni con i clienti e li ho integrati nel back end.',
        fa: 'ساخت ایجنت‌های هوش مصنوعی برای مدیریت گفتگو با مشتریان و یکپارچه کردن آن‌ها با بک‌اند.',
      },
    ],
  },
  {
    title: { en: 'Full-stack Developer', it: 'Sviluppatore Full-stack', fa: 'توسعه‌دهندهٔ فول‌استک' },
    org: 'Zistel',
    location: TEHRAN,
    start: '2022-07',
    end: '2023-06',
    highlights: [
      {
        en: "Built a subscription platform for remote heart monitoring: it receives ECG data from the company's device, analyses it with the research team's formulas, sends it to a doctor and returns the result to the patient.",
        it: "Ho sviluppato una piattaforma in abbonamento per il monitoraggio cardiaco a distanza: riceve i dati ECG dal dispositivo dell'azienda, li analizza con le formule del team di ricerca, li invia a un medico e restituisce il risultato al paziente.",
        fa: 'ساخت یک پلتفرم اشتراکی پایش قلب از راه دور: دادهٔ نوار قلب (ECG) را از دستگاه شرکت می‌گیرد، با فرمول‌های تیم پژوهشی تحلیل می‌کند، برای پزشک می‌فرستد و نتیجه را به بیمار برمی‌گرداند.',
      },
      {
        en: 'Built the backend in Express with PostgreSQL, then moved performance-critical parts to Go microservices.',
        it: 'Ho sviluppato il back end in Express con PostgreSQL e poi spostato le parti critiche per le prestazioni su microservizi in Go.',
        fa: 'ساخت بک‌اند با Express و PostgreSQL و سپس انتقال بخش‌های حساس به کارایی به میکروسرویس‌های Go.',
      },
      {
        en: 'Built the patient and doctor interfaces in Angular and Vue, including booking a call, a meeting or a chat with a doctor.',
        it: 'Ho sviluppato le interfacce per pazienti e medici in Angular e Vue, inclusa la prenotazione di una chiamata, un incontro o una chat con un medico.',
        fa: 'ساخت رابط‌های کاربری بیمار و پزشک با Angular و Vue، از جمله رزرو تماس، جلسه یا چت با پزشک.',
      },
    ],
  },
  {
    title: { en: 'Frontend Developer', it: 'Sviluppatore Front-end', fa: 'توسعه‌دهندهٔ فرانت‌اند' },
    org: 'Iranian Khodro',
    location: TEHRAN,
    mode: REMOTE,
    start: '2021-05',
    end: '2023-04',
    highlights: [
      {
        en: 'Built the front end of a car sales and services platform in Angular (Nebular), used by company staff, customers and dealers.',
        it: "Ho sviluppato in Angular (Nebular) il front end di una piattaforma di vendita e servizi per auto, usata dal personale dell'azienda, dai clienti e dai concessionari.",
        fa: 'ساخت فرانت‌اند یک پلتفرم فروش و خدمات خودرو با Angular (Nebular) برای کارکنان شرکت، مشتریان و نمایندگی‌ها.',
      },
      {
        en: 'Internal CRM where car inspection experts and insurance staff manage and assign their work.',
        it: 'CRM interno in cui i periti auto e il personale assicurativo gestiscono e assegnano il proprio lavoro.',
        fa: 'CRM داخلی که کارشناسان خودرو و مسئولان بیمه کارهایشان را در آن مدیریت و تقسیم می‌کنند.',
      },
      {
        en: 'Customer side for submitting requests, including trading in a used car for a new one with instalments, and a dealer side for viewing inspection requests and buying and selling cars.',
        it: "Area clienti per inviare richieste, inclusa la permuta di un'auto usata con una nuova a rate, e area concessionari per vedere le richieste di perizia e comprare e vendere auto.",
        fa: 'بخش مشتریان برای ثبت درخواست، از جمله معاوضهٔ خودروی کارکرده با خودروی نو به‌صورت اقساطی، و بخش نمایندگی‌ها برای دیدن درخواست‌های کارشناسی و خرید و فروش خودرو.',
      },
      {
        en: 'Worked with the backend team to connect the interfaces to REST APIs.',
        it: 'Ho collaborato con il team back-end per collegare le interfacce alle API REST.',
        fa: 'همکاری با تیم بک‌اند برای اتصال رابط‌های کاربری به REST APIها.',
      },
    ],
  },
  {
    title: { en: 'Back End Developer', it: 'Sviluppatore Back-end', fa: 'توسعه‌دهندهٔ بک‌اند' },
    org: 'Meghyas',
    location: TEHRAN,
    start: '2020-12',
    end: '2021-05',
    highlights: [
      {
        en: 'Built the backend of an Iranian stock market platform that showed live prices and sent users buy suggestions.',
        it: 'Ho sviluppato il back end di una piattaforma per la borsa iraniana che mostrava i prezzi in tempo reale e inviava agli utenti suggerimenti di acquisto.',
        fa: 'ساخت بک‌اند یک پلتفرم بورس ایران که قیمت‌ها را لحظه‌ای نشان می‌داد و به کاربران پیشنهاد خرید می‌داد.',
      },
      {
        en: 'Built Telegram bots that collected posts about each stock and classified them as positive or negative in real time to drive the suggestions.',
        it: 'Ho sviluppato bot Telegram che raccoglievano i post su ogni titolo e li classificavano come positivi o negativi in tempo reale, per generare i suggerimenti.',
        fa: 'ساخت ربات‌های تلگرام که نظرات دربارهٔ هر سهم را جمع می‌کردند و مثبت یا منفی بودنشان را لحظه‌ای تشخیص می‌دادند تا پیشنهادها بر اساس آن‌ها ساخته شود.',
      },
      {
        en: 'Split the system into small microservices to keep it fast, using RabbitMQ, Kafka, Redis and a Kong API gateway.',
        it: 'Ho suddiviso il sistema in piccoli microservizi per mantenerlo veloce, con RabbitMQ, Kafka, Redis e un API gateway Kong.',
        fa: 'تقسیم سیستم به میکروسرویس‌های کوچک برای حفظ سرعت، با RabbitMQ، Kafka، Redis و Kong API gateway.',
      },
    ],
  },
];

/** Extra roles, shown after the main ones on the CV. The section is hidden while this is empty. */
export const OTHER_EXPERIENCE: Role[] = [];

export const EDUCATION: Degree[] = [
  {
    degree: {
      en: 'MSc Computer Science',
      it: 'Laurea Magistrale in Informatica',
      fa: 'کارشناسی ارشد علوم کامپیوتر',
    },
    detail: { en: 'Laurea Magistrale, LM-18', it: 'LM-18', fa: 'Laurea Magistrale، LM-18' },
    school: {
      en: 'Università degli Studi di Milano',
      it: 'Università degli Studi di Milano',
      fa: 'دانشگاه میلان (Università degli Studi di Milano)',
    },
    location: MILAN,
    period: '2023 – 2026',
    notes: [
      { en: 'Graduated July 2026', it: 'Laureato a luglio 2026', fa: 'فارغ‌التحصیل ژوئیهٔ ۲۰۲۶' },
      {
        en: 'Thesis: trust management with negative requirements',
        it: 'Tesi: trust management con requisiti negativi',
        fa: 'پایان‌نامه: مدیریت اعتماد با نیازمندی‌های منفی',
      },
    ],
  },
  {
    degree: { en: 'BSc Computer Engineering', it: 'Laurea in Ingegneria Informatica', fa: 'کارشناسی مهندسی کامپیوتر' },
    school: {
      en: 'K. N. Toosi University of Technology',
      it: 'K. N. Toosi University of Technology',
      fa: 'دانشگاه صنعتی خواجه نصیرالدین طوسی',
    },
    location: TEHRAN,
    period: '2018 – 2023',
    notes: [],
  },
];

export const SKILLS: { group: Localized; items: MaybeLocalized[] }[] = [
  {
    group: { en: 'Languages', it: 'Linguaggi', fa: 'زبان‌های برنامه‌نویسی' },
    items: ['Python', 'PHP', 'Go', 'TypeScript/JavaScript', 'SQL', 'C++'],
  },
  {
    group: { en: 'Back end & APIs', it: 'Back end e API', fa: 'بک‌اند و API' },
    items: [
      'Django',
      'Express (Node.js)',
      'Symfony',
      { en: 'REST APIs', it: 'API REST', fa: 'REST API' },
      { en: 'Webhooks', it: 'Webhook', fa: 'Webhook' },
      'Mutual TLS',
      { en: 'Microservices', it: 'Microservizi', fa: 'میکروسرویس' },
    ],
  },
  {
    group: { en: 'Data & messaging', it: 'Dati e messaggistica', fa: 'داده و پیام‌رسانی' },
    items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Kafka', 'RabbitMQ'],
  },
  {
    group: { en: 'Automation', it: 'Automazione', fa: 'اتوماسیون' },
    items: [
      { en: 'Multi-step workflows', it: 'Workflow in più fasi', fa: 'فرایندهای چندمرحله‌ای' },
      { en: 'Job scheduling & queues', it: 'Pianificazione e code di job', fa: 'زمان‌بندی و صف کارها' },
      'RPA',
      'Playwright',
      { en: 'Web scraping', it: 'Web scraping', fa: 'وب‌اسکرپینگ' },
    ],
  },
  {
    group: { en: 'Cloud & platform', it: 'Cloud e piattaforma', fa: 'زیرساخت' },
    items: ['AWS', 'Docker', 'Kubernetes', 'Helm', 'CI/CD', 'Grafana', 'Linux', 'Git'],
  },
  {
    group: { en: 'AI engineering', it: 'IA', fa: 'هوش مصنوعی' },
    items: [
      { en: 'LLM agents', it: 'Agenti LLM', fa: 'ایجنت‌های LLM' },
      { en: 'Self-hosted models (Ollama)', it: 'Modelli self-hosted (Ollama)', fa: 'مدل‌های خودمیزبان (Ollama)' },
    ],
  },
  {
    group: { en: 'Web & mobile', it: 'Web e mobile', fa: 'وب و موبایل' },
    items: ['Angular', 'Vue', 'React', 'React Native'],
  },
];

export const LANGUAGES: { name: Localized; level: Localized }[] = [
  {
    name: { en: 'English', it: 'Inglese', fa: 'انگلیسی' },
    level: { en: 'B2, working language', it: 'B2, lingua di lavoro', fa: 'B2، زبان کاری' },
  },
  {
    name: { en: 'Persian', it: 'Persiano', fa: 'فارسی' },
    level: { en: 'Native', it: 'Madrelingua', fa: 'زبان مادری' },
  },
  {
    name: { en: 'Italian', it: 'Italiano', fa: 'ایتالیایی' },
    level: { en: 'Basic (A2)', it: 'Base (A2)', fa: 'مقدماتی (A2)' },
  },
];
