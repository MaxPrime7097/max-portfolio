import {
  CONTRIBUTIONS,
  EDUCATION,
  EXPERIENCES,
  STACK_GROUPS,
  VISIBLE_PROJECTS,
  type Contribution,
  type Education,
  type Experience,
  type Media,
  type Project,
  type ProjectBuilding,
  type ProjectFeature,
  type ProjectLearning,
  type ProjectNextItem,
  type ProjectRelease,
  type ProjectReleaseDiff,
  type ProjectSection,
  type ProjectStat,
  type StackGroup,
} from './projects';
import type { Lang } from './i18n.ui';

interface ReleaseTranslation {
  readonly period?: string;
  readonly codename?: string;
  readonly summary?: string;
  readonly diff?: Partial<ProjectReleaseDiff>;
  readonly role?: string;
  readonly oneLiner?: string;
  readonly context?: string;
  readonly team?: string;
  readonly status?: string;
  readonly numbers?: readonly ProjectStat[];
  readonly shotsAlt?: readonly string[];
  readonly why?: ProjectSection;
  readonly whyCallout?: string;
  readonly idea?: ProjectSection;
  readonly features?: readonly Pick<ProjectFeature, 'name' | 'desc'>[];
  readonly learning?: ProjectLearning;
  readonly building?: ProjectBuilding;
  readonly next?: readonly ProjectNextItem[];
}

interface ProjectTranslation {
  readonly role?: string;
  readonly oneLiner?: string;
  readonly context?: string;
  readonly team?: string;
  readonly status?: string;
  readonly numbers?: readonly ProjectStat[];
  readonly shotsAlt?: readonly string[];
  readonly why?: ProjectSection;
  readonly whyCallout?: string;
  readonly idea?: ProjectSection;
  readonly features?: readonly Pick<ProjectFeature, 'name' | 'desc'>[];
  readonly learning?: ProjectLearning;
  readonly building?: ProjectBuilding;
  readonly next?: readonly ProjectNextItem[];
  readonly releases?: Record<string, ReleaseTranslation>;
}

const PROJECTS_EN: Record<string, ProjectTranslation> = {
  campussphere: {
    oneLiner:
      'The academic social platform connecting African students: collaborative study spheres, community library, campus events, and AI study assistant in one platform.',
    team: '6 people',
    status: 'Live — campussphere.app',
    numbers: [
      { value: '~50', label: 'students registered during the initial on-campus rollout phases' },
      { value: '50+', label: 'courses, tutorials, and past exams already shared by the student community' },
      { value: '6', label: 'founding members driving product, design, engineering, and campus rollout' },
    ],
    shotsAlt: ['CampusSphere platform — Academic feed, collaborative Spheres & campus events'],
    why: {
      eyebrow: '01 — Why',
      title: 'African students deserve better than WhatsApp.',
      body: [
        'At IUC Douala and across most Cameroonian universities, digital student life lives inside chaotic WhatsApp groups. Lecture slides get buried under hundreds of messages, past exams travel on USB sticks, and critical exam or club announcements arrive too late — if at all.',
        'No centralized space for courses. No community library indexed by major and level. No structured workspace to run a group project or manage event ticketing. Just WhatsApp: used for everything, optimized for nothing academic.',
      ],
    },
    whyCallout:
      'Courses buried in WhatsApp or passed around on USB drives, zero collective memory across cohorts, no digital campus infrastructure — that is the daily reality of millions of African students.',
    idea: {
      eyebrow: '02 — The Idea',
      title: 'Building the digital infrastructure of the African campus.',
      body: [
        'The goal was never to build “yet another student social network”, but to build the infrastructure WhatsApp cannot be: structured, persistent, collaborative, and AI-augmented.',
        'CampusSphere clearly separates two complementary spaces: the Agora (an academic feed ranked by real usefulness via the Impact Score, a community resource library, and campus events) and the Sanctuary (Spheres — focused workspaces for courses, projects, and student clubs without distractions).',
        'Out of this ecosystem came Sphera, our AI study assistant now also available as a standalone app connected via silent SSO — built around one thesis: giving African students the academic tools and intelligence they previously lacked.',
      ],
    },
    features: [
      {
        name: 'Collaborative Spheres (Course · Project · Community)',
        desc: 'Dedicated workspaces built around 3 clear models: Course (materials, announcements, Sphera revision), Project (Kanban board, assigned tasks, deliverables), and Community (clubs, cohorts) — each powered by real-time WebSocket chat.',
      },
      {
        name: 'Community Library & Folders',
        desc: 'Share, organize into folders, bookmark, and reliably download lectures, tutorials, and past exams indexed by university, major, subject, and type — with live counters and 1-click AI study generation.',
      },
      {
        name: 'Impact Score Feed',
        desc: 'An academic feed rewarding real usefulness over vanity likes. Resource uploads (+5 pts) and community usefulness ratings (1–5) drive a transactionally updated Impact Score.',
      },
      {
        name: 'Campus Events & QR Ticketing',
        desc: 'Create and discover campus events (Welcome Week, conferences, hackathons, MathScam) in internal campus or external showcase mode, with scannable QR tickets, an in-app camera check-in scanner, and automated 24h reminders.',
      },
      {
        name: 'Native Sphera Integration & Silent SSO',
        desc: 'Generate study tools in 1 click from any resource or Sphere file, then transition seamlessly into sphera.campussphere.app via silent cross-domain SSO (@cs/sso) without logging in again.',
      },
      {
        name: 'Real-Time Messaging, Partners & Admin Cockpit',
        desc: 'Private WebSocket messaging (reactions, read receipts), Campus Unlock waitlist (unlocking new universities at 50 signups to ensure critical mass), Impact Partners program, and full moderation & AI cost cockpit.',
      },
    ],
    building: {
      eyebrow: '04 — Building It',
      title: 'From Django V1 to a scalable full-TypeScript monorepo.',
      body: [
        'CampusSphere launched on a pragmatic stack (React + Django 5.2 / DRF) to ship quickly on campus. As the product grew — multi-instance real-time chat, QR ticketing, campus events, and spinning out Sphera — we executed two structural migrations with zero breaking changes for users.',
        '1. Full backend migration from Django → Node.js 22 / Express 5 / TypeScript / Prisma 5 on AWS EC2 (Docker), backed by Redis (multi-instance WebSocket fan-out, distributed cron locks, and IP+email rate limiting tailored to university Wi-Fi behind shared NAT), AWS S3 for file storage, and strict boot-time config validation.',
        '2. Transition to a pnpm workspaces + Turborepo monorepo unifying CampusSphere (apps/campus), Sphera (apps/sphera), and the backend (apps/backend), with TanStack Query, route-level lazy loading, PWA support, and FR/EN i18n (@cs/i18n).',
      ],
      callout:
        'On our very first live launch, right in the middle of a demo, our initial host (Render) suspended the free PostgreSQL database after 90 days. Emergency migration to Supabase PostgreSQL + Supavisor that same evening: test data lost, back online the next morning — a lesson that drove our move to AWS EC2 (Docker), automated Prisma migrations, and strict production checks.',
      calloutLabel: 'Challenge faced:',
    },
    learning: {
      worked: [
        'Focusing on concrete academic utility (Spheres + Resources + Sphera): students show up to solve real course and exam problems, not for another social feed',
        'Investing early in architecture and documentation (ARCHITECTURE.md, API_CONTRACT.md, SPHERE_POLICY.md, Vitest contract tests): essential to migrate Django → Node/Express without regressions',
        'Unifying CampusSphere and Sphera in a monorepo: instant sharing of types, design system (@cs/ui), atomic JWT refresh API client, and SSO bridge',
        'Putting the product in real students’ hands from day one while gating non-pilot universities behind a 50-signup Campus Unlock threshold to avoid the “empty social network” trap',
        'Engineering for local constraints: dual-key (IP, email) rate limiting for shared campus NAT networks, async upload queue with progress, and lightweight PWA',
      ],
      didnt: [
        'Failing to anticipate Render’s 90-day free Postgres suspension — painful launch-day incident, permanently solved by moving to Supabase + AWS EC2',
        'Shipping V1 without client caching, code-splitting, or WebSockets (2.36 MB single chunk and 1.5s polling = 110 requests in 5 min) — solved with TanStack Query, lazy routes, and Redis WebSockets',
        'Maintaining two separate language stacks (Python/Django + TypeScript/React) in a small team — slowed velocity and duplicated data contracts prior to going full-TypeScript',
        'Trying to open every university at once before proving engagement density on a pilot campus (IUC Douala)',
      ],
    },
    next: [
      { num: '01', title: 'Android Mobile App (Play Store)', desc: 'Native Capacitor wrapper over the existing React/PWA frontend with native push notifications for mobile-first African campuses.' },
      { num: '02', title: 'Dedicated Faculty Accounts', desc: 'Verified academic spaces giving partner lecturers direct access to course Spheres: official materials, verified announcements, certified solutions, and download analytics.' },
      { num: '03', title: 'Student Marketplace & Deeper Sphera', desc: 'Gradual rollout of a peer-to-peer marketplace for academic gear and student services, paired with tighter Sphera integration inside Spheres.' },
      { num: '04', title: 'Impact Partners & Student Clubs', desc: 'Dedicated tools for student unions, clubs, schools, and partners (showcase pages, recurring events, internships, and hackathons).' },
      { num: '05', title: 'Richer Impact Score', desc: 'Incorporating long-term utility signals (saved/downloaded resources, completed project tasks, faculty endorsements) to turn profiles into academic portfolios.' },
      { num: '06', title: 'Campus-by-Campus Expansion', desc: 'IUC Douala → other Douala campuses → Yaoundé → Cameroon → Francophone Africa, unlocking each campus once it hits critical mass on Campus Unlock.' },
    ],
    releases: {
      'v1.0': {
        period: 'Sep 2025 — May 2026',
        codename: 'MVP & On-Campus Launch',
        summary: 'Initial release: React + Django 5.2 / DRF on Render, Spheres, Library, Impact Score Feed, and embedded Sphera.',
        role: 'Founder & Frontend Developer',
        oneLiner:
          'The academic social network connecting African students: resources, collaboration, and AI revision tools unified in one platform.',
        numbers: [
          { value: '3', label: 'AI providers (Claude → Gemini → Groq) with automatic fallback' },
          { value: '6', label: 'members on the founding team' },
          { value: 'V1', label: 'Live — Spheres · Resources · Study Guides · Quizzes · Flashcards · Past Exams' },
        ],
        shotsAlt: ['CampusSphere landing page (v1.0)'],
        why: {
          eyebrow: '01 — Why',
          title: 'African students deserve better than WhatsApp.',
          body: [
            'At IUC Douala and most Cameroonian universities, digital campus life happens inside chaotic WhatsApp groups. Courses get lost in hundreds of messages. Past exams circulate on USB sticks. Important announcements arrive too late or not at all.',
            'No centralized tool. No shared library. No clean way to collaborate on projects. Just WhatsApp — used for everything, optimized for nothing academic.',
          ],
        },
        whyCallout:
          'Courses shared via WhatsApp or USB, lost announcements, no centralized view of university life — that is the daily reality of millions of African students.',
        idea: {
          eyebrow: '02 — The Idea',
          title: 'Building the digital infrastructure of the African campus.',
          body: [
            'The idea was never to build “another social network”. It was to build what WhatsApp cannot be: structured, academic, intelligent.',
            'CampusSphere addressed three distinct needs in one product — resource management, structured student communication, and smart academic assistance. Sphera, our built-in academic AI, was born from this third need.',
            'Operating under Artelos Co., whose thesis is “giving people access to intelligence they didn’t have before”, CampusSphere is the flagship product of this vision.',
          ],
        },
        features: [
          { name: 'Collaborative Spheres', desc: 'Course or project workspaces with Kanban, shared files, and real-time chat. Two types: Course (resources + Sphera) and Project (kanban + tasks).' },
          { name: 'Sphera — Academic AI', desc: 'Upload a PDF lecture. Sphera generates a study guide, quiz, flashcards, and past-exam solutions in 30 seconds.' },
          { name: 'Community Library', desc: 'Student-shared resources: past exams, lecture notes, tutorials — organized by subject, level, and type with direct downloads.' },
          { name: 'Impact Score Feed', desc: 'Personalized feed ranked by real usefulness rather than likes. Every post is rated by the community on its academic impact.' },
          { name: 'Course Q&A', desc: 'Ask questions directly on a PDF. Sphera answers strictly from the document — no generic off-topic replies.' },
          { name: 'Past-Exam Solutions', desc: 'Complete mode (answer + explanation + chapter + key takeaway) or Quick mode (direct answer). Adapts to each exam format.' },
        ],
        building: {
          eyebrow: '04 — Building It',
          title: 'The technical decisions that mattered.',
          body: [
            'React 18 + TypeScript + Vite + Tailwind CSS + Shadcn/UI on the frontend. Django 5.2 + DRF on the backend. Supabase for auth and PostgreSQL. Vercel for frontend hosting, Render for backend.',
            'For Sphera, the AI pipeline used automatic fallback routing: Claude Haiku as primary model, Gemini Flash as first fallback, and Groq Llama 3.3 70B as safety net so provider outages remain invisible to users.',
          ],
          callout:
            'Render suspends free PostgreSQL databases after 90 days. We learned this on our very first live launch during a demo. Emergency migration to Supabase that night — data lost, back live the next morning.',
          calloutLabel: 'Challenge faced:',
        },
        learning: {
          worked: [
            'Starting with just two core features (Spheres + Resources) instead of building everything at once',
            'Sphera as our retention hook — students come back for the AI, not just the social feed',
            'Multi-provider AI fallback — zero visible downtime even when Claude errors out',
            'Putting the app in front of real users from day one, bugs included',
            'Writing technical docs early (ARCHITECTURE.md, API.md, AUTH.md)',
          ],
          didnt: [
            { text: 'Not anticipating Render’s 90-day DB suspension — costly launch-day lesson', resolvedIn: 'v2.0' },
            { text: 'No React Query caching at first — every navigation re-fetched all API calls', resolvedIn: 'v2.0' },
            { text: '2.36 MB single-chunk bundle — framer-motion and Lottie not lazy-loaded', resolvedIn: 'v2.0' },
            { text: 'Polling notifications every 1.5s — 110 requests in 5 minutes of usage', resolvedIn: 'v2.0' },
            'Trying to ship too many features before validating the product core',
          ],
        },
        next: [
          { num: '01', title: 'Android Mobile App', desc: 'Capacitor wrapper around the existing React app. Play Store release ahead of September 2026.' },
          { num: '02', title: 'Multiplayer Quizzes', desc: 'Kahoot-style live quiz battles powered by students’ own course materials.', shippedIn: 'v2.0' },
          { num: '03', title: 'Faculty Account', desc: 'Partner lecturers with download stats, official announcements, and assignment drops.' },
          { num: '04', title: 'Sphera Standalone', desc: 'sphera.campussphere.app — usable without a CampusSphere account, linked via SSO.', shippedIn: 'v2.0' },
          { num: '05', title: 'IUC Welcome Week', desc: 'Official campus launch during orientation week. Target: 300–500 active students.' },
          { num: '06', title: 'Campus Expansion', desc: 'IUC → Douala campuses → Yaoundé → Cameroon → Francophone Africa, one city at a time.' },
        ],
      },
      'v2.0': {
        period: 'Aug — Nov 2026',
        codename: 'Monorepo & Scale',
        summary: 'Full migration Django → Node 22 / Prisma / Redis on AWS EC2, Turborepo monorepo, QR Ticketing, SSO & Campus Unlock.',
        diff: {
          headline: 'Complete architectural overhaul (Django → full-TypeScript monorepo on AWS EC2) and zero-downtime feature expansion.',
          added: [
            'Campus Events & QR Ticketing module with in-app camera check-in scanner and 24h reminders',
            'Silent cross-domain SSO (@cs/sso) into Sphera standalone with zero re-login friction',
            'Campus Unlock waitlist (50-student threshold per university), Impact Partners & Admin Cockpit',
            'PWA support, FR/EN internationalization (@cs/i18n), and real-time WebSocket messaging',
          ],
          evolved: [
            'Backend migrated from Django 5.2 / DRF (Render) to Node.js 22 · Express 5 · Prisma 5 · Redis on AWS EC2 (Docker) + AWS S3',
            'Unified CampusSphere, Sphera, and Backend into a pnpm Workspaces + Turborepo monorepo',
            'Clear UX separation between Agora (Feed, Library, Events) and Sanctuary (Course · Project · Community Spheres)',
          ],
          resolved: [
            'Render 90-day suspension → Dedicated AWS EC2 + Supabase PostgreSQL + S3 infrastructure',
            '2.36 MB bundle & missing cache → Route-level lazy loading + TanStack Query',
            '1.5s notification polling → Real-time WebSockets with Redis fan-out',
            'Dual Python/TypeScript stack → 100% TypeScript with shared types and API contracts',
          ],
        },
      },
    },
  },

  agriguard: {
    oneLiner:
      'An SMS climate alert system warning Cameroonian smallholder farmers 48 hours ahead of weather risks — on any basic feature phone.',
    team: '4 people',
    status: 'Pipeline live — SMS rollout in progress',
    numbers: [
      { value: '8', label: 'Cameroonian agro-climatic zones covered' },
      { value: '~70%', label: 'fewer satellite API calls thanks to the Zone Aggregator' },
      { value: '48h', label: 'average lead time between detection and actual climate event' },
    ],
    shotsAlt: ['AgriGuard landing page'],
    why: {
      eyebrow: '01 — Why',
      title: 'Cameroonian farmers get zero warning before disaster strikes.',
      body: [
        '200 million smallholder farmers across Sub-Saharan Africa lose 30–50% of their harvest every year to climate shocks. In Cameroon, agriculture employs over 60% of the workforce and accounts for 13–19% of national GDP.',
        'In a 2025 field survey, 93% of surveyed farmers had suffered climate-driven losses over the prior two years, and 80% only owned a basic non-smart phone. Generic weather forecasts report conditions without ever telling farmers what action to take.',
      ],
    },
    whyCallout:
      'The root cause is not a lack of farming skill — it is the absence of actionable early warnings tailored to rural Cameroon and its distinct regional agro-climatic zones.',
    idea: {
      eyebrow: '02 — The Idea',
      title: 'Flip the model: alert proactively before the farmer ever asks.',
      body: [
        'The goal was never to build another weather app. Existing tools are reactive — farmers must open an app or ask a question. AgriGuard flips the model: the pipeline autonomously detects hazardous conditions and sends alerts before anyone has to check.',
        'The hardest problem wasn’t satellites or AI — it was making it work for someone with no smartphone and no internet. Hence SMS as the primary channel, powered by Sentinel, our proprietary ML model trained on Cameroonian agro-climatic patterns rather than a generic API wrapper.',
        'Operating under Artelos Co., AgriGuard applies our thesis of accessible intelligence directly to climate-resilient agriculture.',
      ],
    },
    features: [
      { name: 'Sentinel — Proprietary Predictive AI', desc: 'In-house Random Forest model trained on Cameroonian agro-climatic dynamics, paired with an absolute safety veto: critical deterministic agronomic rules always override statistical predictions.' },
      { name: 'Real-Time Satellite Map', desc: 'ESRI World Imagery base layer with toggleable NDVI, rainfall, temperature, and humidity overlays across 8 agro-climatic zones.' },
      { name: '360° Farmer View', desc: 'Combined climate chart, seasonal narrative timeline, and full alert history — grounded strictly in verifiable numerical data.' },
      { name: 'Hyper-Local Actionable SMS', desc: 'Two concrete actions per alert in the farmer’s language, delivered to basic feature phones. Zero internet, zero app needed.' },
      { name: 'Full Admin Workspace', desc: 'Complete CRUD for farmers, villages, crops, and plots, CSV import/export, pipeline monitoring, and SMS dispatch tracking.' },
      { name: 'Multi-Provider Resilience', desc: 'Multi-LLM message generation cascade (OpenAI, Gemini, Groq, static templates) and multi-operator SMS routing with automatic failover.' },
    ],
    building: {
      eyebrow: '04 — Building It',
      title: 'The technical decisions that mattered.',
      body: [
        'FastAPI (Python) backend with Supabase PostgreSQL + PostGIS for plot geometries. React 18 + TypeScript frontend with Leaflet geospatial mapping on real satellite imagery. Daily 06:00 UTC pipeline aggregating Google Earth Engine (MODIS, Sentinel-2, CHIRPS, SRTM), NASA POWER, and OpenWeatherMap.',
        'At the core sits a dual-scoring fusion engine combining regional agronomic rules with Sentinel (scikit-learn Random Forest). A strict safety veto guarantees that a critical rule-based alert can never be downgraded by ML — vital warnings never rely solely on statistical inference.',
        'A 5 km Zone Aggregator clusters nearby farms so satellite APIs are queried once per zone instead of per crop, cutting API volume by ~70% and making scale economically viable.',
      ],
      callout:
        'A geolocation duplication bug caused farmers in the same zone to share identical GPS coordinates — fixed by moving from village-level to individual plot coordinates. An early attempt to display cropped satellite tiles per plot proved unreliable at scale and was replaced with cleaner, verifiable historical metrics.',
      calloutLabel: 'Challenge faced:',
    },
    learning: {
      worked: [
        'Building a rigorous engineering pipeline before chasing institutional partnerships',
        'The rules-over-ML safety veto — no critical farmer alert ever depends on an opaque model alone',
        'The Zone Aggregator — cutting satellite API calls by ~70%',
        'On April 27, 2026, automatic detection of heavy rainfall in Bamenda 48 hours ahead of impact',
      ],
      didnt: [
        'Trying to render per-plot satellite imagery too early before achieving sufficient reliability',
        'Underestimating the time required to turn technical proof into human field validation',
        'SMS unit economics remain the main constraint to nationwide rollout',
        'Pursuing too many parallel fronts without strict sequencing',
      ],
    },
    next: [
      { num: '01', title: 'Production SMS Delivery', desc: 'Transition from controlled tests to live delivery — first production alert received directly by a farmer.' },
      { num: '02', title: '20–50 Farmer Field Pilot', desc: 'First partnership with a Cameroonian farming cooperative for end-to-end field validation.' },
      { num: '03', title: 'Scientific Calibration', desc: 'Calibrating Sentinel against local weather station datasets alongside Cameroonian university researchers.' },
      { num: '04', title: 'Digital Plot Twin', desc: 'Integrating topography, soil profiles, and crop history to further sharpen risk thresholds.' },
      { num: '05', title: 'Institutional Dashboard & DaaS', desc: 'Opening aggregated climate intelligence and API access to cooperatives, NGOs, and agricultural insurers.' },
      { num: '06', title: 'National Telecom Partnership', desc: 'Partnering directly with a local telecom carrier to bring down our primary scaling cost: SMS volume.' },
    ],
  },

  sphera: {
    oneLiner:
      'The academic AI assistant turning any course — PDF, DOCX, or photographed lecture notes — into structured study guides, quizzes, flashcards, interactive mind maps, audio podcasts, and a proactive revision schedule.',
    team: '6 people (CampusSphere Team)',
    status: 'Live — sphera.campussphere.app',
    numbers: [
      { value: '5 models', label: 'across 3 AI clouds orchestrated via Amazon Bedrock Mantle, Gemini 2.5 Flash & Groq' },
      { value: '+73%', label: 'more generations on the exact same AWS budget via task-based routing tested on real courses' },
      { value: '10 / wk', label: 'Free tier with fractional quota (1.0 / 0.5 / 0) and automatic 90% budget circuit-breaker' },
    ],
    shotsAlt: ['Sphera 3-pane workspace — Course reader, chaptered study guide & AI study artifacts'],
    why: {
      eyebrow: '01 — Why',
      title: 'For most students, studying still means re-reading a PDF three times and hoping it sticks.',
      body: [
        'African students revise with whatever they have on hand: a scanned handout, a photocopied past paper, or a blurry phone photo snapped in a lecture hall. No tool was built to turn that raw material into active study — targeted quizzes, chaptered guides, step-by-step exam solutions, or an exam-date schedule.',
        'General-purpose tools like NotebookLM are built for broad document research, not for a 3rd-year Computer Engineering student at IUC juggling 5 finals and 42 algorithm exam questions due Friday — disconnected from their syllabus, deadlines, and campus ecosystem.',
      ],
    },
    whyCallout:
      'NotebookLM summarizes a document. Sphera turns your course into active study tools and organizes your revision across the whole semester.',
    idea: {
      eyebrow: '02 — The Idea',
      title: 'Not another chatbot. A complete, proactive study workspace.',
      body: [
        'Sphera was never conceived as an AI gimmick bolted onto a social network. From day one, the product thesis rested on two strict principles: structured, actionable learning formats (chaptered KaTeX study guides, timed quizzes with error-retry mode, flashcards, interactive 2D mind maps, duo audio podcasts, section-by-section past-exam solutions) and a proactive planning layer built around real exam dates.',
        'Designed around a Source + Stackable Artifacts model, every session is a persistent 3-pane workspace (source document, multiple study artifacts, multi-thread AI chat) where students can highlight any passage for an inline explanation or generate a quiz targeting a single chapter.',
        'Standalone yet native to the ecosystem: open to any student at sphera.campussphere.app, while connected to CampusSphere via silent cross-domain SSO (@cs/sso) that automatically injects academic context (university, major, level).',
      ],
    },
    features: [
      { name: 'Source + Artifacts Workspace & Editorial Guide', desc: 'Persistent 3-pane workspace: document reader (PDF, DOCX, OCR images up to 500k chars), chaptered study guide with KaTeX math rendering, exam traps, definitions, and server-side A4 PDF export via Puppeteer/Chromium.' },
      { name: 'Interactive Quizzes, Flashcards & Mind Maps', desc: 'Timed quizzes with wrong-answer retry mode, chapter- or selection-targeted flashcards, and interactive 2D mind maps powered by React Flow with active recall.' },
      { name: 'Audio Deep Dive (Podcast Lessons)', desc: '3-act conversational script between two hosts synthesized into MP3 via Amazon Polly (with Azure Speech fallback) and a persistent global audio player for studying on the move.' },
      { name: 'Multi-Structure Past-Exam Solver', desc: 'Complete mode (step-by-step reasoning, proofs, commented code, source citation, exam tips) or Quick mode (direct answer). Automatically detects MCQs, open questions, code tasks, and proofs.' },
      { name: 'Multi-Thread AI Chat, RAG & Web Grounding', desc: 'Topic-based SSE streaming threads, @ quick commands (@explain, @summarize, @example), lexical/structural RAG for long handouts, free tutor mode, and live Tavily web search with clickable sources — at 0 quota.' },
      { name: 'Proactive Revision Planner', desc: 'Declare subjects, weights, and exam dates to generate a 3-phase spaced schedule (Discovery → Anchoring → Validation), Today dashboard widget, guilt-free 1-click rebalancing, and morning / D-3 reminders.' },
      { name: 'Sphera Live — Real-Time Multiplayer Quizzes', desc: 'Kahoot-style competitive quiz mode powered by WebSockets + Redis Pub/Sub with 6-character room codes, live leaderboards, and 3 question sources (AI from course, manual, JSON import). Built for MathScam and lecture-hall sessions.' },
    ],
    building: {
      eyebrow: '04 — Building It',
      title: 'The real challenge wasn’t prompting. It was budget engineering and resilience.',
      body: [
        'Sphera runs on React 18 + TypeScript + Vite 6 + Tailwind CSS + React Flow + TanStack Query (deployed on Vercel) inside a pnpm + Turborepo monorepo shared with CampusSphere (@cs/ui, @cs/types, @cs/api-client, @cs/sso, @cs/i18n), backed by a unified Node.js 22 / Express 5 / Prisma 5 / PostgreSQL / Redis backend on AWS EC2 (Docker). Authentication uses a postMessage SSO bridge with strict origin whitelisting.',
        'The hardest engineering work was cost control and real-world reliability. With ~$90 in initial AWS credits, every model was benchmarked on actual Cameroonian courses. We built an AWS SigV4 multi-provider router (Bedrock Mantle) with a 3-pass JSON repair parser, a cascading extraction pipeline (pdf-parse → Poppler pdftotext → Tesseract OCR fra+eng), and a custom RAG pipeline kicking in above 25,000 characters.',
        'Task-based routing: Study Guides · Quizzes · Flashcards · Mind Maps · Audio → DeepSeek V3.2 / MiniMax M2.5 (Bedrock Mantle) with fallback Claude Haiku 4.5 → Gemini 2.5 Flash → Groq. Past Exams & Q&A → high-fidelity streaming chain. Q&A suggestions → Groq (gpt-oss-120b, zero cost).',
      ],
      callout:
        'Before public launch, we built per-request cost logging (AIUsageLog), a real-time burn-rate admin cockpit, automatic alerts at 50% / 75% / 90%, and an automatic circuit-breaker: at 90% Bedrock budget usage, all traffic transparently fails over to Gemini Flash and Groq so exams week never hits downtime.',
      calloutLabel: 'Key decision:',
    },
    learning: {
      worked: [
        'Benchmarking models on real IUC course documents before locking routing: the DeepSeek/MiniMax + Claude mix delivered +73% budget runway with zero perceived quality drop',
        'Pivoting from a one-shot generator to a Source + Artifacts workspace + proactive exam planner created real differentiation over NotebookLM',
        'Reusing CampusSphere SSO via a shared package (@cs/sso): zero onboarding friction and academic context injected from generation #1',
        'Building guardrails before acquisition: fractional quotas (0.5 / 1.0), gating anonymous generation, live cost tracking, and 90% auto-failover',
        'Spinning out Sphera Live as a distinct sub-experience: solo studying and live amphitheater quiz battles require two tailored UX flows',
      ],
      didnt: [
        'Relying solely on pdf-parse for student documents: a large share of campus handouts are scans or phone photos — required a full Poppler + Tesseract OCR cascade',
        'Exporting study guides client-side (html2canvas): fragile rendering on math formulas and long tables — replaced with server-side KaTeX + Puppeteer/Chromium editorial PDFs',
        'Sending an entire 100-page course in every Q&A turn: high latency and exploding token costs — solved with adaptive RAG (1,800-char chunking + conversational query expansion)',
        'Trusting LLMs to emit valid JSON without safety nets: one truncated block broke entire generations — solved with a 3-pass repair parser and schema validation before charging quota',
      ],
    },
    next: [
      { num: '01', title: 'Sphera Mobile App', desc: 'Dedicated mobile app to snap photos of lecture notes or printed exams in one tap, receive planner push reminders, and study offline without burning mobile data.' },
      { num: '02', title: 'Student-Friendly Premium Tier', desc: 'Accessible student pricing (including Mobile Money) gated on 3 real signals (retention, free-quota friction, active volume) — never triggered by panic.' },
      { num: '03', title: 'Adaptive Sphera Agent', desc: 'Evolving the declarative planner to automatically detect weak topics from quiz scores, flashcard mastery, and StudyProgress history.' },
      { num: '04', title: 'WhatsApp & Telegram Bot', desc: 'Send a PDF or whiteboard photo in chat and receive a study sheet or mini-quiz directly — designed for low-bandwidth African mobile networks.' },
      { num: '05', title: 'Synchronous Group Revision', desc: 'Share a Sphera workspace inside a Course Sphere to co-annotate guides, run Sphera Live challenges per cohort, and pool verified exam solutions.' },
      { num: '06', title: 'Sphera API', desc: 'Opening our extraction, AI routing, and pedagogical generation engine to other African schools, universities, and EdTech platforms.' },
    ],
    releases: {
      'v1.0': {
        period: 'Jun — Aug 2026',
        codename: 'Standalone AI Generator',
        summary: 'First standalone release with DeepSeek/Claude budget routing, study guides, quizzes, flashcards, and past-exam solver.',
        oneLiner:
          'The academic AI assistant that turns any PDF lecture into a study guide, quiz, flashcards, and past-exam solutions in 30 seconds. Born inside CampusSphere, now a standalone product.',
        numbers: [
          { value: '4', label: 'AI providers orchestrated with automatic fallback and task-based routing' },
          { value: '+73%', label: 'more generations on the same budget thanks to task-based routing' },
          { value: '100%', label: 'Free during adoption phase — premium gated on real retention signals' },
        ],
        shotsAlt: ['Sphera dashboard — generate a revision session (v1.0)'],
        why: {
          eyebrow: '01 — Why',
          title: 'For most students, studying still means re-reading a PDF three times and hoping it sticks.',
          body: [
            'African students study with whatever they have — a scanned lecture, a photocopied exam, sometimes a blurry photo from a classmate’s phone. No tool existed to turn raw content into active revision: a quiz, structured notes, or a real walkthrough.',
            'Existing tools like NotebookLM are built for general research, not for a 3rd-year Computer Engineering student at IUC solving 42 algorithm questions before Friday — and they don’t live where students already collaborate.',
          ],
        },
        whyCallout:
          'Upload your course. Sphera generates your study guide, quiz, and exam solutions — right where you already study.',
        idea: {
          eyebrow: '02 — The Idea',
          title: 'Not another chatbot. A structured revision engine.',
          body: [
            'Sphera was never designed as a social-network gadget. It solves one sharp problem — turning documents into active study tools — with fixed, actionable formats: structured study guide, timed graded quiz, Anki-style flashcards, and section-by-section exam corrections.',
            'That format discipline is what sets it apart from conversational summaries and enabled it to grow standalone at sphera.campussphere.app for any African student.',
            'Sphera stays linked to CampusSphere via SSO — signing in unlocks session history and injects academic context (university, major, level) into every generation.',
          ],
        },
        features: [
          { name: 'Study Guide', desc: 'Structured summary, key takeaways, collapsible definitions, auto-extracted formulas, and an at-a-glance revision recap.' },
          { name: 'Interactive Quiz', desc: '10 questions generated from the course, per-question timer, live score, and detailed explanation after every answer.' },
          { name: 'Two-Sided Flashcards', desc: 'Clickable Anki-style flashcards generated directly from the lecture for active recall.' },
          { name: 'Course Q&A', desc: 'Ask questions directly on a document — Sphera answers strictly from its content, never off-topic.' },
          { name: 'Past-Exam Solver', desc: 'Complete mode (answer + explanation + chapter + takeaway) or Quick mode (direct answer). Adapts to MCQs, code, and proofs.' },
          { name: 'Sphera Live (upcoming)', desc: 'Real-time multiplayer quizzes — room code, live leaderboard. Designed for MathScam during IUC Welcome Week.' },
        ],
        building: {
          eyebrow: '04 — Building It',
          title: 'The real challenge wasn’t the prompt. It was the budget.',
          body: [
            'React 18 + TypeScript + Vite + Tailwind + Shadcn/UI frontend sharing the Node.js/Express backend with CampusSphere, with working CampusSphere SSO unlocking saved sessions and academic context.',
            'The real engineering challenge was financial. With ~$90 in AWS credits as our sole AI budget at launch, every model choice was empirically tested rather than assumed — yielding +73% more generations on the exact same budget.',
            'Study Guide · Quiz · Flashcards → DeepSeek V3.2 (~$0.0046/gen). Past Exams · Q&A → Claude Haiku 4.5 (~$0.0105/gen). JSON error fallback → Gemini Flash → Groq Llama 3.3 (free last resort).',
          ],
          callout:
            'With zero revenue and a fixed AI budget, a weekly quota system (5 free generations/week) and a real-time consumption dashboard were built before launch — never after — so credits never run dry mid-exams.',
          calloutLabel: 'Key budget decision:',
        },
        learning: {
          worked: [
            'Testing AI models on real student documents rather than trusting generic leaderboards',
            'Routing by task (DeepSeek for structured output, Claude for complex reasoning) instead of one model for everything',
            'Reusing existing CampusSphere SSO instead of building a separate onboarding flow',
            'Modeling premium pricing with real cost simulations (optimistic/pessimistic/blended) ahead of launch',
            'Separating “Sphera Live” (real-time, social) from solo study tools — two distinct mental models',
          ],
          didnt: [
            'Multi-section past exams (MCQs + code + proofs in one file) required a dedicated structure-detection prompt',
            'An initial group-pricing formula proved unprofitable under heavy use — redesigned with a pooled quota + per-user guardrail',
            'Bedrock prompt caching (5-minute window) only paid off in conversational Q&A, not spaced-out generations',
            { text: 'Scanned PDFs (photographed notes and paper exams) could not be read — required adding an OCR pipeline', resolvedIn: 'v2.0' },
          ],
        },
        next: [
          { num: '01', title: 'Sphera Live', desc: 'Real-time WebSocket multiplayer quizzes with 3 question sources (AI, manual, JSON import) for IUC MathScam.', shippedIn: 'v2.0' },
          { num: '02', title: 'OCR for Scanned Documents', desc: 'Automatic digital vs scanned PDF detection with transparent Tesseract fallback for photographed past papers.', shippedIn: 'v2.0' },
          { num: '03', title: 'Premium (Nov 2026)', desc: 'Rollout conditioned on 3 real traction signals (retention, free-quota friction, volume) — never budget panic.' },
          { num: '04', title: '@ Commands in Chat', desc: '@fiche, @quiz, @flashcards, @annale directly inside Q&A threads to route or generate on the fly.', shippedIn: 'v2.0' },
          { num: '05', title: 'Telegram / WhatsApp Bot', desc: 'Send a PDF, get your study guide right inside chat — zero app install, built for African mobile networks.' },
          { num: '06', title: 'Sphera API', desc: 'Opening the generation engine to other African EdTech platforms — long-term pan-African educational AI vision.' },
        ],
      },
      'v2.0': {
        period: 'Aug — Nov 2026',
        codename: 'Workspace & Proactive Planner',
        summary: '3-pane Source + Artifacts workspace, React Flow mind maps, Polly audio podcasts, RAG + Tavily chat, proactive planner & Sphera Live.',
        diff: {
          headline: 'Evolved from a one-shot PDF generator into a complete 3-pane, multimodal, and proactive study workspace.',
          added: [
            'Persistent 3-pane workspace (Source + Stackable Artifacts + Multi-thread Chat) with KaTeX math & server-side Puppeteer A4 PDF export',
            'Interactive 2D Mind Maps (React Flow) & Duo Audio Podcast lessons (Amazon Polly / Azure Speech)',
            'Proactive 3-phase Revision Planner (Discovery → Anchoring → Validation) with Today widget and D-3 reminders',
            'Sphera Live (real-time multiplayer quizzes via WebSockets + Redis Pub/Sub), @ commands, and Tavily web grounding',
          ],
          evolved: [
            'AI routing expanded to 5 models across 3 clouds via Amazon Bedrock Mantle (DeepSeek V3.2, MiniMax M2.5, Claude Haiku 4.5) + Gemini 2.5 Flash + Groq',
            'Free quota doubled to 10 generations/week with fractional charging (1.0 / 0.5 / 0) and automatic 90% budget circuit-breaker',
            'Integrated into the shared CampusSphere monorepo (@cs/sso, @cs/ui, @cs/api-client) on AWS EC2 Docker',
          ],
          resolved: [
            'Unreadable scanned PDFs & photos → Cascading pdf-parse → Poppler → Tesseract OCR (fra+eng) pipeline',
            'Fragile client-side PDF exports (html2canvas) → Editorial server-side KaTeX + Puppeteer/Chromium rendering',
            'High latency & token costs on long handouts in Q&A → Adaptive RAG pipeline above 25,000 characters',
            'Truncated JSON breaking generations → 3-pass JSON repair parser validated before charging quota',
          ],
        },
      },
    },
  },

  certeo: {
    role: 'Frontend Lead · ODC Training Internship',
    oneLiner:
      'The Integrated Academic Information System (SIAI) built for Orange Digital Center Douala: training lifecycle, applications, QR + GPS verified attendance, timed quizzes, PDF certificates, and analytics in one platform.',
    team: '4 people (ODC Douala)',
    status: 'Production build validated — API integration next',
    numbers: [
      { value: '10', label: 'lazy-loaded Angular feature modules covering 25+ back-office & public screens' },
      { value: '96 kB', label: 'initial gzipped bundle transferred via lazy loading and custom SVG charts' },
      { value: '35 m', label: 'anti-fraud GPS geofencing radius (Haversine formula) paired with reception QR code' },
    ],
    shotsAlt: ['Certeo analytics dashboard — Orange Digital Center training management'],
    why: {
      eyebrow: '01 — Why',
      title: 'Running an entire training center on Excel, manual emails, and free-text forms does not scale.',
      body: [
        'At Orange Digital Center Douala, every training cohort involves multiple critical steps: publishing programs, collecting and screening applications, tracking attendance, evaluating learners, and issuing certificates. Before Certeo, those steps lived across disconnected tools: free-text visit reasons, manual Excel candidate filtering, and copy-pasting names into an inbox to send invitations.',
        'The result: inconsistent entries making reliable reporting nearly impossible (weekly/monthly attendance, gender parity, training history per talent), no link between end-of-course evaluations and certificate issuance, and heavy manual work for staff.',
      ],
    },
    whyCallout:
      'Free-text visit reasons, manual Excel screening, invitations sent by hand — the data existed, yet remained unusable to steer the center.',
    idea: {
      eyebrow: '02 — The Idea',
      title: 'Unify the full ODC training lifecycle inside one modular platform.',
      body: [
        'Certeo brings both sides of ODC’s operations under one roof: a role-protected back-office (SUPER_ADMIN, ADMIN, TRAINER, RECEPTION) for staff, and responsive no-login public workflows for applicants, visitors, and quiz candidates.',
        'Every module directly fixes a pain point uncovered during the field diagnostic: active trainings automatically populate the attendance form between start and end dates (no more free text), a welcome QR code + GPS geofencing ensures on-site presence, and timed quizzes gate certificate delivery.',
        'Rather than rebuilding what already worked, Certeo pragmatically integrates with ODC’s existing certificate generator: certificates are imported, matched to participants, previewed in an in-app PDF viewer, and shared directly to LinkedIn.',
      ],
    },
    features: [
      { name: 'Training Management & 4-Step Stepper', desc: 'Guided 4-step creation wizard (general info, schedule/location, communication, custom form), shareable registration links, and status tracking (draft, published, in progress, completed).' },
      { name: 'Applications & Talent Directory', desc: '4-step public application form and full back-office: status pipeline (pending, interview, accepted, refused), scoring, CV review, training history, and single or bulk email dispatch.' },
      { name: 'Anti-Fraud Attendance (QR Code + GPS Haversine)', desc: 'In-app reception QR generator (PNG/SVG export), high-accuracy GPS verification within a configurable 35 m radius via the Haversine formula (with ?geo=test dev bypass), filters, and CSV export.' },
      { name: 'Timed Multiple-Choice Evaluations', desc: 'Quiz builder linked to trainings (scoring, duration, shuffled questions/options), email distribution, full-screen timed exam mode, and automatic grading gating certification.' },
      { name: 'PDF Certificates & LinkedIn Sharing', desc: 'Import of ODC-generated certificates, automatic matching with participants, built-in PDF viewer with zoom, PDF download, and one-click LinkedIn sharing.' },
      { name: 'Dashboard & Analytics (Custom SVG Charts)', desc: 'Executive cockpit for ODC managers: period attendance, gender parity, retention rate, certification success rate, geographic distribution, and lightweight custom SVG bar/donut charts.' },
    ],
    building: {
      eyebrow: '04 — Building It',
      title: 'Modular Angular 22 architecture, frontend leadership, and strict API contracts.',
      body: [
        'As Frontend Lead on a 4-person team (UI/UX designer, .NET 10 backend engineer, and 2 Angular frontend developers), I architected the entire Angular 22 + TypeScript + SCSS SPA into clean, decoupled layers: core/ (JWT/RBAC guards, auth & error interceptors, ApiService), layouts/ (admin, auth, public), shared/ (11 reusable UI components + pipes/validators), and 10 lazy-loaded business modules under features/.',
        'I personally built the application foundation, shared components (KPI card, debounced search, custom SVG bar and donut charts), Applications, Participants, Certificates (matching & PDF viewer), Home & Analytics Dashboards, Evaluations (quiz workflow & dispatch), Settings, and Presence enhancements — while reviewing and merging team pull requests into develop.',
        'Inside the monorepo, the frontend communicates via JWT bearer tokens and strict conventions (camelCase JSON, kebab-case plural REST endpoints, ISO 8601 UTC dates) with a .NET 10 YARP API Gateway sitting in front of a .NET 10 modular monolith (8 bounded contexts, EF Core, PostgreSQL 16) orchestrated via Docker Compose.',
      ],
      callout:
        'With a single month to deliver 10 feature modules after discovery and UX design, frontend and backend could not afford to block each other. Locking strict API conventions early (CODING_STANDARDS.md, typed models, Gateway-ready services and interceptors) behind realistic mocks let us validate all 25+ screens and a 344.84 kB production build (96.04 kB gzipped) by the final demo.',
      calloutLabel: 'Key architectural choice:',
    },
    learning: {
      worked: [
        'Strict “1 folder = 1 feature module” architecture with lazy loading: two frontend developers and the designer shipped 10 modules in parallel with minimal merge conflicts',
        'Building an internal library of 11 shared components (including zero-dependency SVG bar & donut charts): consistent ODC brand polish and a lean 96 kB gzipped initial bundle',
        'Using Angular Signals for reactive UI state (auth, Haversine GPS distance & perimeter flag) while keeping RxJS for HTTP streams: cleaner, more predictable code',
        'Establishing Git workflows and code standards upfront (CODING_STANDARDS.md, 1 branch per feature, PR reviews into develop): uniform quality across the team',
      ],
      didnt: [
        'Developing end-to-end on mocked services through the internship leaves live YARP Gateway wiring to validate in full integration testing',
        'Testing the 35 m GPS geofencing perimeter from off-site slowed local development before adding the ?geo=test developer bypass',
        'Complex multi-step forms (trainings, applications, quiz creation) required multiple refactoring passes to keep components lightweight',
      ],
    },
    next: [
      { num: '01', title: 'Live YARP Gateway Integration', desc: 'Swap mocked services for live calls to Certeo.Gateway (.NET 10 / PostgreSQL 16) with end-to-end JWT/RBAC verification.' },
      { num: '02', title: 'ODC Douala Pilot Cohort', desc: 'Production rollout on a live cohort to measure administrative time savings and calibrate on-site GPS geofencing.' },
      { num: '03', title: 'Automated Email Delivery', desc: 'Connect transactional/SMTP delivery for bulk candidate invitations, training reminders, and automated quiz dispatch.' },
      { num: '04', title: 'ODC Certificate Pipeline Sync', desc: 'Direct bridge with ODC’s internal certificate generator to automate import and participant matching upon passing a quiz.' },
      { num: '05', title: 'Automated Tests & CI/CD', desc: 'Vitest coverage on guards, interceptors, Haversine calculations, and key flows paired with continuous build checks.' },
      { num: '06', title: 'Multi-Center ODC Rollout', desc: 'Multi-site configuration (GPS coordinates, QR codes, and MasterData per center) to deploy Certeo across additional Orange Digital Centers.' },
    ],
  },
};

const EXPERIENCES_EN: readonly Experience[] = [
  {
    role: 'Frontend Lead · Angular Talent Lab Trainee',
    type: 'Training Internship',
    organization: 'Orange Digital Center',
    location: 'Douala, Cameroon',
    period: 'Jun — Sep 2026',
    projectLabel: 'Project: CERTEO — Integrated Academic Information System',
    projectSlug: 'certeo',
    highlights: [
      'Led frontend development within a four-member team building a comprehensive training management platform for Orange Digital Center.',
      'Designed a modular frontend architecture using Angular 22, TypeScript, and SCSS (10 lazy-loaded business modules, standalone components, and Signals).',
      'Developed core modules covering application management, participant tracking, PDF certificate matching & viewing, timed quiz evaluation workflows, and analytics dashboards.',
      'Coordinated frontend Git workflows, reviewed pull requests, and established team coding standards (CODING_STANDARDS.md).',
      'Prepared full integration with the .NET 10 backend through typed REST APIs, JWT interceptors, and a YARP API Gateway.',
    ],
    stack: ['Angular 22', 'TypeScript', 'Signals', 'RxJS', 'SCSS', '.NET 10 / YARP'],
  },
];

const EDUCATION_EN: readonly Education[] = [
  {
    school: 'Institut Universitaire de la Côte (IUC)',
    degree: 'Bachelor of Engineering in Computer Science Engineering',
    period: '2024 — 2028 (Expected)',
    location: 'Douala, Cameroon',
  },
];

const CONTRIBUTIONS_EN: readonly Contribution[] = [
  {
    title: 'Hult Prize OnCampus IUC 2026',
    role: 'Co-Founder · 1st Prize',
    context:
      'International entrepreneurship competition hosted at IUC Douala. ' +
      'AgriGuard won 1st Prize at the OnCampus stage with its SMS climate risk alert system for Cameroonian smallholder farmers.',
    stack: ['Pitch', 'Business Model', 'Social Impact'],
    period: 'Feb 2026',
    tag: 'Award',
  },
  {
    title: 'AWS Santa Challenge',
    role: 'Participant · Joint Winner',
    context:
      'AWS cloud competition held in December 2025. ' +
      'Designed and deployed a cloud solution on AWS under hackathon conditions.',
    stack: ['AWS', 'Cloud'],
    period: 'Dec 2025',
    tag: 'Award',
  },
  {
    title: 'DevFest Douala 2026',
    role: 'Frontend Developer — Angular',
    context:
      'Contributed to the official website of DevFest Douala 2026, ' +
      'the annual tech conference organized by GDG Douala — building public pages and implementing UI designs.',
    stack: ['Angular', 'TypeScript', 'TailwindCSS'],
    period: '2026',
    tag: 'Community',
  },
];

const STACK_GROUP_LABEL_EN: Record<string, string> = {
  'Backend & Temps réel': 'Backend & Real-Time',
  'IA & Machine Learning': 'AI & Machine Learning',
  'Data, Cloud & DevOps': 'Data, Cloud & DevOps',
  'Soft Skills': 'Soft Skills',
  Langues: 'Languages',
};

const STACK_ITEM_NAME_EN: Record<string, string> = {
  'Orchestration IA / LLM': 'AI / LLM Orchestration',
  Adaptabilité: 'Adaptability',
  Leadership: 'Leadership',
  Communication: 'Communication',
  'Pensée stratégique': 'Strategic Thinking',
  Autodidacte: 'Self-Learner',
  'Travail en équipe': 'Teamwork',
  Créativité: 'Creativity',
  'Français — natif': 'French — Native',
  'Anglais — courant (bilingue)': 'English — Fluent (Bilingual)',
};

function mergeShots(base: readonly Media[], alts?: readonly string[]): readonly Media[] {
  if (!alts?.length) return base;
  return base.map((shot, i) => ({
    src: shot.src,
    alt: alts[i] ?? shot.alt,
  }));
}

function mergeFeatures(
  base: readonly ProjectFeature[] | undefined,
  tr?: readonly Pick<ProjectFeature, 'name' | 'desc'>[],
): readonly ProjectFeature[] | undefined {
  if (!base || !tr?.length) return base;
  return base.map((f, i) => ({
    icon: f.icon,
    name: tr[i]?.name ?? f.name,
    desc: tr[i]?.desc ?? f.desc,
  }));
}

function mergeRelease(base: ProjectRelease, tr?: ReleaseTranslation): ProjectRelease {
  if (!tr) return base;
  return {
    ...base,
    period: tr.period ?? base.period,
    codename: tr.codename ?? base.codename,
    summary: tr.summary ?? base.summary,
    diff: base.diff && tr.diff ? { ...base.diff, ...tr.diff } : base.diff,
    role: tr.role ?? base.role,
    oneLiner: tr.oneLiner ?? base.oneLiner,
    context: tr.context ?? base.context,
    team: tr.team ?? base.team,
    status: tr.status ?? base.status,
    numbers: tr.numbers ?? base.numbers,
    shots: base.shots ? mergeShots(base.shots, tr.shotsAlt) : base.shots,
    why: tr.why ?? base.why,
    whyCallout: tr.whyCallout ?? base.whyCallout,
    idea: tr.idea ?? base.idea,
    features: mergeFeatures(base.features, tr.features),
    learning: tr.learning ?? base.learning,
    building: tr.building ?? base.building,
    next: tr.next ?? base.next,
  };
}

export function localizeProject(project: Project, lang: Lang): Project {
  if (lang === 'fr') return project;
  const tr = PROJECTS_EN[project.slug];
  if (!tr) return project;

  return {
    ...project,
    role: tr.role ?? project.role,
    oneLiner: tr.oneLiner ?? project.oneLiner,
    context: tr.context ?? project.context,
    team: tr.team ?? project.team,
    status: tr.status ?? project.status,
    numbers: tr.numbers ?? project.numbers,
    shots: mergeShots(project.shots, tr.shotsAlt),
    why: tr.why ?? project.why,
    whyCallout: tr.whyCallout ?? project.whyCallout,
    idea: tr.idea ?? project.idea,
    features: mergeFeatures(project.features, tr.features),
    learning: tr.learning ?? project.learning,
    building: tr.building ?? project.building,
    next: tr.next ?? project.next,
    releases: project.releases?.map((rel) => mergeRelease(rel, tr.releases?.[rel.version])),
  };
}

export function getLocalizedProjects(lang: Lang): readonly Project[] {
  return lang === 'fr' ? VISIBLE_PROJECTS : VISIBLE_PROJECTS.map((p) => localizeProject(p, lang));
}

export function getLocalizedExperiences(lang: Lang): readonly Experience[] {
  return lang === 'fr' ? EXPERIENCES : EXPERIENCES_EN;
}

export function getLocalizedEducation(lang: Lang): readonly Education[] {
  return lang === 'fr' ? EDUCATION : EDUCATION_EN;
}

export function getLocalizedContributions(lang: Lang): readonly Contribution[] {
  return lang === 'fr' ? CONTRIBUTIONS : CONTRIBUTIONS_EN;
}

export function getLocalizedStackGroups(lang: Lang): readonly StackGroup[] {
  if (lang === 'fr') return STACK_GROUPS;
  return STACK_GROUPS.map((g) => ({
    label: STACK_GROUP_LABEL_EN[g.label] ?? g.label,
    items: g.items.map((item) => ({
      ...item,
      name: STACK_ITEM_NAME_EN[item.name] ?? item.name,
    })),
  }));
}
