/**
 * Single source of truth for the portfolio content.
 *
 * Everything the prototype hard-coded lives here so copy edits never require
 * touching a template. Items still marked TODO are placeholders carried over
 * from the design and need real content before launch.
 */

export interface ProjectStat {
  readonly value: string;
  readonly label: string;
}

export interface ProjectSection {
  readonly eyebrow: string;
  readonly title: string;
  readonly body: readonly string[];
}

export interface ProjectFeature {
  readonly icon: string;
  readonly name: string;
  readonly desc: string;
}

export interface ProjectLearningItem {
  readonly text: string;
  /** Ex: "v2.0" — affiché sur les anciens snapshots quand le problème a été résolu. */
  readonly resolvedIn?: string;
}

export interface ProjectLearning {
  readonly worked: readonly string[];
  readonly didnt: readonly (string | ProjectLearningItem)[];
}

export interface ProjectBuilding {
  readonly eyebrow: string;
  readonly title: string;
  readonly body: readonly string[];
  readonly callout?: string;
  /** Libellé gras affiché avant le texte du callout. Défaut : "Problème rencontré". */
  readonly calloutLabel?: string;
}

export interface ProjectNextItem {
  readonly num: string;
  readonly title: string;
  readonly desc: string;
  /** Ex: "v2.0" — badge "Livré en v2.0" affiché sur les anciens snapshots quand livré. */
  readonly shippedIn?: string;
}

export interface ProjectReleaseDiff {
  readonly fromVersion: string;
  readonly headline: string;
  readonly added: readonly string[];
  readonly evolved: readonly string[];
  readonly resolved: readonly string[];
  readonly stackAdded: readonly string[];
  readonly stackRemoved: readonly string[];
}

export interface ProjectRelease {
  /** Identifiant court, ex: "v1.0", "v2.0". */
  readonly version: string;
  /** Période approximative, ex: "Sep 2025 — Mai 2026". */
  readonly period: string;
  /** Nom court de la phase, ex: "MVP & Lancement terrain", "Monorepo & Scale". */
  readonly codename: string;
  /** Résumé en une ligne affiché dans la timeline des versions. */
  readonly summary: string;
  /** Différentiel par rapport à la version précédente. */
  readonly diff?: ProjectReleaseDiff;

  // Snapshot complet ou partiel (tout champ omis hérite du projet racine = dernière version)
  readonly role?: string;
  readonly oneLiner?: string;
  readonly context?: string;
  readonly team?: string;
  readonly status?: string;
  readonly stack?: readonly string[];
  readonly numbers?: readonly ProjectStat[];
  readonly shots?: readonly Media[];
  readonly why?: ProjectSection;
  readonly whyCallout?: string;
  readonly idea?: ProjectSection;
  readonly features?: readonly ProjectFeature[];
  readonly learning?: ProjectLearning;
  readonly building?: ProjectBuilding;
  readonly next?: readonly ProjectNextItem[];
}

export interface Media {
  /** Chemin servi depuis `public/` — `public/images/x.jpg` → `/images/x.jpg`. */
  readonly src: string;
  /**
   * Décrit ce que la capture montre, jamais « capture d'écran ». Sert aussi de
   * libellé au placeholder tant que le fichier n'est pas déposé, donc à
   * réaligner sur ce qui a réellement été capturé.
   */
  readonly alt: string;
}

export interface Project {
  readonly slug: string;
  /** Masque complètement le projet (grille, navigation et accès URL directe). */
  readonly hidden?: boolean;
  /** Short index used as an eyebrow, e.g. `01A`. */
  readonly label: string;
  readonly title: string;
  readonly role: string;
  /**
   * Accent driving eyebrows, rules and CTAs on the detail page. Always a
   * `var(--color-…)` reference — `src/styles.css` is the single source of
   * truth for the actual value, so a recolour never means editing this file.
   */
  readonly accent: string;
  /**
   * Optional lighter variant of accent safe for text on dark backgrounds (≥ 4.5:1 contrast).
   * Falls back to `accent` when not provided.
   */
  readonly accentText?: string;
  /** Ambient wash painted behind the page while the section is in view. */
  readonly tint: string;
  readonly oneLiner: string;
  readonly context: string;
  readonly stack: readonly string[];
  readonly numbers: readonly ProjectStat[];
  /**
   * Une ou plusieurs captures par projet (ou par release). La première est
   * affichée pleine largeur en tête de la section 03, les suivantes en grille
   * 2 colonnes cliquables en lightbox.
   */
  readonly shots: readonly Media[];
  readonly finalist?: string;
  readonly liveUrl: string | null;
  readonly githubUrl?: string | null;
  readonly why?: ProjectSection;
  readonly whyCallout?: string;
  readonly idea?: ProjectSection;
  readonly features?: readonly ProjectFeature[];
  readonly learning?: ProjectLearning;
  readonly team?: string;
  readonly status?: string;
  readonly building?: ProjectBuilding;
  readonly next?: readonly ProjectNextItem[];
  /**
   * Historique chronologique des versions (de v1.0 à la dernière).
   * La dernière entrée représente la version active par défaut.
   */
  readonly releases?: readonly ProjectRelease[];
}

export const PROJECTS: readonly Project[] = [
  {
    slug: 'campussphere',
    label: '03A',
    title: 'CampusSphere',
    role: 'Founder · Frontend Developer & DevOps Engineer',
    accent: 'var(--color-campus)',
    tint: 'var(--color-campus-wash)',
    oneLiner:
      'Le réseau social académique qui connecte les étudiants africains : sphères de travail, bibliothèque communautaire, événements campus et IA de révision réunis dans une seule plateforme.',
    context:
      "Plateforme collaborative pour étudiants africains, démarrée à l'IUC Douala. " +
      'Sépare clairement deux usages complémentaires : l’Agora (Feed classé par Impact Score, ' +
      'Bibliothèque communautaire, Événements & Billetterie QR) et le Sanctuaire (Sphères Cours, ' +
      'Projet avec Kanban et Communauté avec chat WebSocket). Architecture monorepo full-TypeScript ' +
      '(pnpm + Turborepo) sur Node.js 22 / Express 5 / Prisma 5 / PostgreSQL / Redis / AWS EC2 (Docker) ' +
      'avec SSO cross-domain silencieux vers Sphera standalone.',
    team: '6 personnes',
    status: 'Live — campussphere.app',
    stack: [
      'React 18',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Shadcn/UI (Radix)',
      'TanStack Query',
      'Vite PWA',
      'i18next (FR/EN)',
      'Motion',
      'Recharts',
      'jsQR / QRCode',
      'pnpm Workspaces',
      'Turborepo',
      'Node.js 22',
      'Express 5',
      'Prisma 5',
      'PostgreSQL (Supabase)',
      'Supabase Auth (OAuth)',
      'Redis',
      'WebSockets (ws)',
      'AWS S3',
      'AWS EC2',
      'Docker',
      'Vercel',
    ],
    numbers: [
      { value: '~50', label: 'étudiants inscrits sur la plateforme dès les premières phases de déploiement terrain' },
      { value: '50+', label: 'cours, TDs et annales déjà publiés et partagés par la communauté étudiante' },
      { value: '6', label: 'membres fondateurs portant produit, design, tech et déploiement campus' },
    ],
    why: {
      eyebrow: '01 — Why',
      title: 'Les étudiants africains méritent mieux que WhatsApp.',
      body: [
        "À l'IUC Douala et dans la majorité des universités camerounaises, toute la vie académique numérique tient dans des groupes WhatsApp chaotiques. Les supports de cours se noient dans des centaines de messages, les annales circulent de clé USB en clé USB, et les annonces importantes d'examens ou de clubs arrivent trop tard — quand elles arrivent.",
        "Aucun espace centralisé pour les cours. Aucune bibliothèque communautaire indexée par filière et niveau. Aucun outil structuré pour piloter un projet de groupe ou gérer la billetterie d'un événement étudiant. Juste WhatsApp : utilisé pour tout, optimisé pour rien d'académique.",
      ],
    },
    whyCallout:
      "Les cours perdus dans WhatsApp ou échangés par clé USB, aucune mémoire collective d'une promo à l'autre, aucune infrastructure numérique de campus — c'est le quotidien de millions d'étudiants africains.",
    idea: {
      eyebrow: '02 — The Idea',
      title: "Construire l'infrastructure numérique du campus africain.",
      body: [
        "L'ambition n'a jamais été de créer « un réseau social étudiant de plus », mais de bâtir l'infrastructure que WhatsApp ne peut pas être : structurée, pérenne, collaborative et augmentée par l'IA.",
        "CampusSphere sépare clairement deux usages complémentaires : l'Agora (fil d'actualité classé par utilité académique via l'Impact Score, bibliothèque communautaire de cours/annales, événements campus et découverte) et le Sanctuaire (les Sphères, des espaces de travail focalisés pour les cours, projets et clubs, sans distraction).",
        "C'est au cœur de cet écosystème qu'est née Sphera, notre assistante IA de révision aujourd'hui déclinée en application standalone connectée par SSO — avec une ambition claire : donner aux étudiants africains accès aux outils d'organisation et d'intelligence académique dont ils manquaient jusque-là.",
      ],
    },
    features: [
      { icon: 'Hexagon',         name: 'Sphères collaboratives (Cours · Projet · Communauté)', desc: 'Espaces de travail dédiés organisés autour de 3 modèles clairs : Cours (supports, annonces, révision Sphera), Projet (tableau Kanban, tâches assignées, fichiers livrables) et Communauté (clubs, promos), chacun doté d’un chat temps réel WebSocket.' },
      { icon: 'BookOpen',        name: 'Bibliothèque communautaire & Dossiers', desc: 'Partage, organisation en dossiers, sauvegarde et téléchargement fiable de cours, TDs et annales, indexés par université, filière, matière et type — avec compteurs en direct et génération IA en 1 clic.' },
      { icon: 'BarChart2',       name: 'Feed avec Impact Score', desc: "Fil d'actualité académique qui valorise l'utilité réelle plutôt que les likes de vanité. Les uploads de ressources (+5 pts) et les évaluations communautaires (1 à 5) alimentent un Impact Score recalculé de manière transactionnelle." },
      { icon: 'QrCode',          name: 'Module Événements & Billetterie QR', desc: "Création et découverte d'événements campus (Welcome Week, conférences, hackathons, MathScam) en mode campus interne ou vitrine externe, avec billets QR scannables, scanner caméra de check-in intégré et rappels automatiques 24h avant." },
      { icon: 'Sparkles',        name: 'Intégration native Sphera & SSO transparent', desc: "Génération d'outils d'étude en 1 clic depuis n'importe quelle ressource ou fichier de Sphère, puis bascule transparente vers sphera.campussphere.app via SSO cross-domain silencieux (@cs/sso) sans jamais se reconnecter." },
      { icon: 'LayoutDashboard', name: 'Messagerie temps réel, Partenaires & Cockpit Admin', desc: "Messagerie privée WebSocket (réactions, accusés de lecture), système Campus Unlock (débloqué dès 50 inscrits par université pour garantir la masse critique), programme Impact Partners et panel d'administration complet." },
    ],
    learning: {
      worked: [
        "Se concentrer sur l'utilité académique concrète (Sphères + Ressources + Sphera) : les étudiants viennent pour résoudre un vrai problème de cours ou d'examen, pas pour un énième fil social",
        "Investir tôt dans l'architecture et la documentation (ARCHITECTURE.md, API_CONTRACT.md, SPHERE_POLICY.md, tests de contrat Vitest) : indispensable pour réussir la migration Django → Node/Express sans régression",
        "Unifier CampusSphere et Sphera en monorepo : partage instantané des types, du design system (@cs/ui), du client API avec refresh JWT atomique et du pont SSO",
        "Mettre le produit entre les mains de vrais étudiants dès le début et verrouiller les campus non pilotes jusqu'à 50 inscrits (Campus Unlock) pour éviter l'effet « réseau social vide »",
        "Adapter la technique aux réalités terrain : rate limiting par couple (IP, email) pour les réseaux Wi-Fi universitaires derrière NAT unique, upload asynchrone avec file de progression, PWA légère",
      ],
      didnt: [
        "Ne pas anticiper la limite de 90 jours du Postgres gratuit de notre ancien hébergeur (Render) — incident coûteux le jour du lancement initial, définitivement résolu par la migration vers Supabase + AWS EC2",
        "Lancer la V1 sans cache client, sans code-splitting et avec du polling notifications toutes les 1,5 s (bundle initial de 2,36 MB et 110 requêtes en 5 min) — résolu par TanStack Query, lazy-loading systématique et WebSockets Redis",
        "Avoir deux stacks langage distinctes (Python/Django + TypeScript/React) dans une petite équipe — ralentissait la vélocité et dupliquait les contrats de données avant la bascule full-TypeScript",
        "Vouloir tout ouvrir à tous les campus en même temps avant d'avoir prouvé la densité d'usage sur un campus pilote (IUC Douala)",
      ],
    },
    shots: [
      {
        src: '/images/projets/campussphere-1.webp',
        alt: 'Plateforme CampusSphere — Feed académique, Sphères collaboratives & Événements campus',
      },
    ],
    liveUrl: 'https://campussphere.app',
    githubUrl: null,
    building: {
      eyebrow: '04 — Building It',
      title: 'De la V1 Django à une architecture monorepo prête à scaler.',
      body: [
        "CampusSphere a démarré sur un stack pragmatique (React + Django 5.2 / DRF) pour livrer vite sur le terrain. Mais à mesure que le produit grandissait — chat temps réel multi-instances, billetterie QR, module événements, et naissance de Sphera en application dédiée — nous avons mené deux refontes structurantes sans aucune interruption ni modification cassante pour les utilisateurs.",
        "1. Migration complète du backend Django → Node.js 22 / Express 5 / TypeScript / Prisma 5 sur AWS EC2 (Docker), avec Redis (fan-out WebSocket multi-instances, verrous distribués pour les jobs planifiés et rate limiting double clé IP+email pensé pour les campus derrière un même NAT), AWS S3 pour la persistance des fichiers, et validation stricte au démarrage (assertProductionConfig).",
        "2. Passage en monorepo pnpm workspaces + Turborepo unifiant CampusSphere (apps/campus), Sphera (apps/sphera) et le backend (apps/backend), avec TanStack Query, code-splitting lazy sur toutes les routes, support PWA, internationalisation FR/EN (@cs/i18n) et politique stricte de fraîcheur cache.",
      ],
      callout:
        "Au tout premier lancement réel, en pleine démo, notre hébergeur initial (Render) a suspendu la base PostgreSQL gratuite après 90 jours. Migration d'urgence vers Supabase PostgreSQL + Supavisor le soir même : données de test perdues, mais la plateforme était de nouveau en ligne dès le lendemain matin — une leçon qui nous a poussés à quitter définitivement Render pour AWS EC2 (Docker) et à imposer une vraie discipline d'infrastructure.",
      calloutLabel: 'Problème rencontré :',
    },
    next: [
      { num: '01', title: 'App Mobile Android (Play Store)', desc: "Packaging natif du frontend React/PWA existant via Capacitor avec notifications push natives, pensé pour l'usage mobile-first sur les campus africains." },
      { num: '02', title: 'Compte Enseignant dédié', desc: 'Espace académique scellé donnant aux professeurs partenaires un accès exclusif à leurs Sphères de cours : dépôt de supports officiels, annonces certifiées, certification de corrigés et stats de téléchargement.' },
      { num: '03', title: 'Marketplace étudiante & Sphera intégré', desc: "Déploiement progressif d'une marketplace dédiée à l'échange de matériel académique et services entre étudiants, couplé à une intégration encore plus poussée de Sphera au cœur des Sphères." },
      { num: '04', title: 'Écosystème Impact Partners & Clubs', desc: "Outils avancés pour les BDE, clubs étudiants, écoles et partenaires (pages vitrines, gestion d'événements récurrents, opportunités de stages et hackathons)." },
      { num: '05', title: "Enrichissement de l'Impact Score", desc: "Intégration des signaux d'utilité long terme (ressources téléchargées/sauvegardées, tâches complétées, certification enseignant) pour faire du profil un véritable portfolio académique." },
      { num: '06', title: 'Expansion Campus par Campus', desc: 'IUC Douala → autres campus de Douala → Yaoundé → Cameroun → Afrique francophone, en activant chaque nouveau campus dès son seuil de masse critique sur Campus Unlock.' },
    ],
    releases: [
      {
        version: 'v1.0',
        period: 'Sep 2025 — Mai 2026',
        codename: 'MVP & Lancement terrain',
        summary: 'Première mise en ligne : React + Django 5.2 / DRF sur Render, Sphères, Bibliothèque, Feed Impact Score et Sphera intégrée.',
        oneLiner:
          'Le réseau social académique qui connecte les étudiants africains; ressources, collaboration et IA de révision réunis dans une seule plateforme.',
        stack: [
          'React',
          'TypeScript',
          'Vite',
          'Tailwind',
          'Shadcn/UI',
          'Django 5.2 + DRF',
          'Simple JWT',
          'Supabase Auth (OAuth)',
          'PostgreSQL',
          'Vercel',
          'Render',
        ],
        numbers: [
          { value: '3', label: 'Providers IA (Claude → Gemini → Groq) avec fallback automatique' },
          { value: '6', label: "membres dans l'équipe fondatrice" },
          { value: 'V1', label: 'Live — Sphères · Ressources · Fiche · Quiz · Flashcards · Annales' },
        ],
        why: {
          eyebrow: '01 — Why',
          title: 'Les étudiants africains méritent mieux que WhatsApp.',
          body: [
            "À l'IUC Douala et dans la plupart des universités camerounaises, la vie académique numérique tient dans des groupes WhatsApp chaotiques. Les cours se perdent dans des centaines de messages. Les annales circulent par USB. Les informations importantes arrivent trop tard ou n'arrivent pas.",
            "Pas d'outil centralisé. Pas de bibliothèque commune. Pas de moyen de collaborer proprement sur un projet. Juste WhatsApp, utilisé pour tout, optimisé pour rien d'académique.",
          ],
        },
        whyCallout:
          "Les cours partagés via WhatsApp ou USB, les informations perdues, aucune vue centralisée de la vie universitaire — c'est la réalité quotidienne de millions d'étudiants africains.",
        idea: {
          eyebrow: '02 — The Idea',
          title: "Construire l'infrastructure numérique du campus africain.",
          body: [
            "L'idée n'était pas de construire « un autre réseau social ». C'était de construire l'outil que WhatsApp ne peut pas être : structuré, académique, intelligent.",
            "CampusSphere devait répondre à trois problèmes distincts en un seul produit — la gestion des ressources, la communication structurée entre étudiants, et l'accès à une aide académique intelligente. Sphera, notre IA académique intégrée, est née de ce troisième besoin : les étudiants africains n'ont pas accès à des outils d'IA localisés pour leurs cours spécifiques.",
            "Opérant sous Artelos Co., notre holding dont la thèse est « donner aux gens accès à l'intelligence qu'ils n'avaient pas avant », CampusSphere est le premier projet de cette vision.",
          ],
        },
        features: [
          { icon: 'Hexagon',       name: 'Sphères collaboratives', desc: 'Espaces de travail par cours ou projet avec Kanban, fichiers partagés et chat en temps réel. Deux types : Cours (ressources + Sphera) et Projet (kanban + tâches).' },
          { icon: 'Sparkles',      name: 'Sphera — IA académique', desc: 'Upload un cours PDF. Sphera génère une fiche de révision, un quiz, des flashcards recto/verso et corrige les annales — en 30 secondes.' },
          { icon: 'BookOpen',      name: 'Bibliothèque communautaire', desc: 'Ressources partagées par les étudiants : annales, notes de cours, TDs. Organisées par matière, niveau et type. Téléchargement direct.' },
          { icon: 'BarChart2',     name: 'Feed avec Impact Score', desc: "Feed personnalisé classé par utilité réelle, pas par likes. Chaque post est évalué par la communauté sur son impact académique." },
          { icon: 'MessageSquare', name: 'Q&A sur le cours', desc: "Poser des questions directement sur le contenu d'un PDF. Sphera répond uniquement depuis le document, pas de réponses génériques hors contexte." },
          { icon: 'FileText',      name: "Correction d'annales", desc: "Mode Complet (réponse + explication + chapitre + à retenir) ou mode Rapide (réponse directe, zéro blabla). S'adapte à chaque structure d'épreuve." },
        ],
        building: {
          eyebrow: '04 — Building It',
          title: 'Les décisions techniques qui ont compté.',
          body: [
            "React 18 + TypeScript + Vite + Tailwind CSS + Shadcn/UI côté frontend. Django 5.2 + DRF côté backend. Supabase pour l'auth et la base de données PostgreSQL. Vercel pour le frontend, Render pour le backend.",
            "Pour Sphera, l'architecture IA utilise un système de fallback automatique : Claude Haiku comme modèle principal, Gemini Flash comme premier fallback, Groq Llama 3.3 70B comme filet de sécurité. Si un provider tombe, le suivant prend le relais sans que l'utilisateur le voie.",
          ],
          callout:
            "Render suspend les bases de données PostgreSQL gratuites après 90 jours. On l'a découvert le jour du premier lancement réel, en pleine démo. Migration d'urgence vers Supabase le soir même — données perdues, mais l'app était de nouveau live le lendemain matin.",
          calloutLabel: 'Problème rencontré :',
        },
        learning: {
          worked: [
            "Commencer par deux features seulement (Sphères + Ressources) plutôt que tout construire d'un coup",
            "Sphera comme différenciateur — les étudiants reviennent pour l'IA, pas pour le réseau social",
            'Le système de fallback IA — zéro downtime visible même quand Claude rate',
            "Montrer l'app à de vrais utilisateurs dès le premier jour, bugs inclus",
            'Documentation technique dès le début (ARCHITECTURE.md, API.md, AUTH.md)',
          ],
          didnt: [
            { text: 'Ne pas anticiper la suspension Render 90 jours — leçon coûteuse le jour du lancement', resolvedIn: 'v2.0' },
            { text: 'Pas de cache React Query dès le départ — chaque navigation refaisait tous les appels API', resolvedIn: 'v2.0' },
            { text: 'Bundle de 2.36 MB en un seul chunk — framer-motion et Lottie non lazy-loadés', resolvedIn: 'v2.0' },
            { text: "Polling notifications toutes les 1.5s — 110 requêtes pour 5 minutes d'utilisation", resolvedIn: 'v2.0' },
            "Vouloir trop de features à la fois avant d'avoir validé le cœur du produit",
          ],
        },
        shots: [
          {
            src: '/images/projets/campussphere-1.webp',
            alt: 'Landing page CampusSphere (v1.0)',
          },
        ],
        next: [
          { num: '01', title: 'App Mobile Android', desc: 'Capacitor pour wrapper le frontend React existant. Publication Play Store avant la rentrée de septembre 2026.' },
          { num: '02', title: 'Quiz Multijoueur', desc: 'Kahoot-style mais avec le contenu des propres cours des étudiants.', shippedIn: 'v2.0' },
          { num: '03', title: 'Compte Enseignant', desc: 'Profs partenaires avec stats de téléchargement, annonces officielles et dépôt de devoirs intégrés.' },
          { num: '04', title: 'Sphera Standalone', desc: 'sphera.campussphere.app — accessible sans compte CampusSphere, connecté via SSO.', shippedIn: 'v2.0' },
          { num: '05', title: 'Welcome Week IUC', desc: "Lancement officiel lors de la semaine d'intégration. Objectif : 300–500 Spherians actifs en octobre 2026." },
          { num: '06', title: 'Expansion Campus', desc: 'IUC → autres campus Douala → Yaoundé → Cameroun → Afrique francophone. Une ville à la fois.' },
        ],
      },
      {
        version: 'v2.0',
        period: 'Août — Nov 2026',
        codename: 'Monorepo & Scale',
        summary: 'Migration complète Django → Node 22 / Prisma / Redis sur AWS EC2, monorepo Turborepo, Billetterie QR, SSO & Campus Unlock.',
        diff: {
          fromVersion: 'v1.0',
          headline: 'Refonte architecturale complète (Django → Monorepo full-TypeScript sur AWS EC2) et déploiement terrain sans interruption.',
          added: [
            'Module Événements & Billetterie QR avec scanner caméra de check-in et rappels 24h',
            'SSO cross-domain silencieux (@cs/sso) vers Sphera standalone sans reconnexion',
            'Système Campus Unlock (déblocage par université dès 50 inscrits), Impact Partners & Cockpit Admin',
            'Support PWA, internationalisation FR/EN (@cs/i18n) et messagerie temps réel WebSocket',
          ],
          evolved: [
            'Backend migré de Django 5.2 / DRF (Render) vers Node.js 22 · Express 5 · Prisma 5 · Redis sur AWS EC2 (Docker) + AWS S3',
            'Unification CampusSphere, Sphera et Backend en monorepo pnpm Workspaces + Turborepo',
            'Séparation claire Agora (Feed, Bibliothèque, Événements) vs Sanctuaire (Sphères Cours · Projet · Communauté)',
          ],
          resolved: [
            'Suspension Render 90 jours → Infrastructure dédiée AWS EC2 + Supabase PostgreSQL + S3',
            'Bundle 2,36 MB & absence de cache → Code-splitting lazy systématique + TanStack Query',
            'Polling notifications toutes les 1,5 s → WebSockets temps réel avec fan-out Redis',
            'Double stack Python/TypeScript → Stack 100 % TypeScript avec types et contrats partagés',
          ],
          stackAdded: [
            'TanStack Query',
            'Vite PWA',
            'i18next (FR/EN)',
            'jsQR / QRCode',
            'pnpm Workspaces',
            'Turborepo',
            'Node.js 22',
            'Express 5',
            'Prisma 5',
            'Redis',
            'WebSockets (ws)',
            'AWS S3',
            'AWS EC2',
            'Docker',
          ],
          stackRemoved: ['Django 5.2 + DRF', 'Simple JWT', 'Render'],
        },
      },
    ],
  },
  {
    slug: 'agriguard',
    label: '03B',
    title: 'AgriGuard',
    role: 'Co-Founder · Tech & Product Lead',
    accent: 'var(--color-agriguard)',
    tint: 'var(--color-agriguard-wash)',
    oneLiner:
      "Un système d'alertes climatiques SMS qui prévient les petits agriculteurs camerounais 48h avant chaque risque; sur un simple téléphone basique.",
    context:
      "Startup camerounaise d'intelligence climatique : alertes SMS hyper-locales pour les petits " +
      "agriculteurs. Chaque jour à 06:00 UTC, un pipeline agrège l'imagerie satellite (Google Earth " +
      'Engine — NDVI MODIS et Sentinel-2 10 m, pluie CHIRPS, relief SRTM) et le climat (NASA POWER, ' +
      'OpenWeatherMap), en regroupant les parcelles en zones de 5 km : les API sont appelées une fois ' +
      "par zone et non par culture, soit ~70 % d'appels en moins. Le risque est ensuite scoré deux " +
      'fois — un moteur de règles agronomiques régionalisé sur les 5 zones agroclimatiques du Cameroun, ' +
      'et Sentinel, mon modèle interne (Random Forest, scikit-learn — pas un wrapper API). La fusion ' +
      'des deux signaux applique un veto absolu : une alerte critique issue des règles ne peut jamais ' +
      "être adoucie par le modèle, et à sévérité égale c'est le type de risque des règles — traçable à " +
      'un seuil précis — qui part dans le SMS. Les alertes HIGH/CRITICAL sont rédigées par une cascade ' +
      "LLM puis routées vers une chaîne d'opérateurs SMS avec repli.",
    team: '4 personnes',
    status: 'Pipeline live — SMS en finalisation',
    stack: [
      'FastAPI',
      'Python',
      'Google Earth Engine',
      'NASA POWER',
      'OpenWeatherMap',
      'scikit-learn',
      'Supabase',
      'Redis',
      'APScheduler',
      'React + TypeScript',
      'Leaflet',
      'Railway',
      "EasySend SMS",
    ],
    numbers: [
      { value: '8', label: 'zones agroclimatiques camerounaises couvertes' },
      { value: '~70%', label: "d'appels API en moins grâce au Zone Aggregator" },
      { value: '48h', label: "délai d'anticipation moyen entre détection et risque réel" },
    ],
    why: {
      eyebrow: '01 — Why',
      title: "Les agriculteurs camerounais n'ont aucune alerte avant la catastrophe.",
      body: [
        "200 millions de petits agriculteurs en Afrique subsaharienne perdent 30 à 50% de leurs récoltes chaque année à cause des chocs climatiques. Au Cameroun, l'agriculture emploie plus de 60% de la population active et pèse 13 à 19% du PIB national.",
        "Dans une enquête terrain menée en 2025, 93% des agriculteurs interrogés avaient subi des pertes climatiques en deux ans. 80% n'avaient qu'un téléphone basique. Les bulletins météo génériques informent sans jamais dire quoi faire.",
      ],
    },
    whyCallout:
      "La cause racine n'est pas le manque de compétences agricoles. C'est l'absence d'alertes précoces adaptées à la réalité rurale camerounaise et à ses spécificités agroclimatiques régionales.",
    idea: {
      eyebrow: '02 — The Idea',
      title: "Inverser la logique : alerter avant que l'agriculteur ne demande.",
      body: [
        "L'idée n'était pas de construire une nouvelle application météo. Les solutions existantes sont réactives — l'agriculteur doit consulter une app ou poser une question pour obtenir une information. AgriGuard inverse cette logique : le système détecte de façon autonome les conditions de risque et alerte avant qu'on ait besoin de solliciter quoi que ce soit.",
        "Le vrai défi n'était pas le satellite ou l'IA — c'était de rendre tout ça utilisable par quelqu'un sans smartphone ni internet. D'où le choix du SMS comme unique canal de livraison, et d'un modèle prédictif propriétaire, Sentinel, entraîné spécifiquement sur les dynamiques agro-climatiques camerounaises plutôt qu'une simple API générique branchée.",
        "Opérant sous Artelos Co., notre holding dont la thèse est « donner aux gens accès à l'intelligence qu'ils n'avaient pas avant », AgriGuard applique cette vision à l'agriculture climatique.",
      ],
    },
    features: [
      { icon: 'Cpu',          name: 'Sentinel — IA prédictive propriétaire', desc: "Modèle entraîné en interne sur les dynamiques agro-climatiques camerounaises. Un garde-fou absolu : toute alerte critique des règles déterministes prévaut toujours sur la prédiction statistique." },
      { icon: 'Map',          name: 'Carte satellite temps réel', desc: "Fond ESRI World Imagery avec couches NDVI, pluies, température et humidité superposables. Points colorés par niveau de risque sur 8 zones agroclimatiques du Cameroun." },
      { icon: 'LayoutDashboard', name: 'Vue 360 par agriculteur', desc: "Graphique climatique combiné, chronologie narrative de la saison et historique complet des alertes — basé uniquement sur des données chiffrées vérifiables." },
      { icon: 'MessageCircle', name: 'SMS hyper-local et actionnable', desc: "Deux actions concrètes par alerte, dans la langue de l'agriculteur, sur téléphone basique. Zéro internet, zéro app requise." },
      { icon: 'Database',     name: 'Espace admin complet', desc: "CRUD complet sur farmers, villages, cultures et parcelles. Import/export CSV, pilotage du pipeline, gestion des SMS." },
      { icon: 'Shield',       name: 'Résilience multi-fournisseurs', desc: "Cascade de génération de langage (OpenAI, Gemini, Groq, templates statiques) et distribution SMS multi-providers." },
    ],
    learning: {
      worked: [
        "Construire d'abord un système technique rigoureux avant de multiplier les partenariats",
        "Le garde-fou règles-sur-ML — aucune alerte vitale ne dépend d'un modèle statistique seul",
        "Le Zone Aggregator — réduction de 70% des appels API satellite",
        "Le 27 avril 2026, détection automatique des fortes pluies de Bamenda 48h à l'avance",
      ],
      didnt: [
        "Vouloir afficher de l'imagerie satellite parcellaire trop tôt, avant d'avoir la fiabilité nécessaire",
        "Sous-estimer le temps pour transformer une preuve technique en preuve terrain humaine",
        'Le budget SMS reste la contrainte principale au déploiement réel',
        'Juxtaposer trop de fronts en parallèle sans les hiérarchiser dans le temps',
      ],
    },
    shots: [
      {
        src: '/images/projets/agriguard-1.webp',
        alt: "Landing page AgriGuard",
      },
    ],
    liveUrl: 'https://agriguard.org',
    githubUrl: null,
    building: {
      eyebrow: '04 — Building It',
      title: 'Les décisions techniques qui ont compté.',
      body: [
        "FastAPI (Python) côté backend, Supabase PostgreSQL avec extension PostGIS pour la géométrie des parcelles. Frontend React 18 + TypeScript avec cartographie Leaflet sur imagerie satellite réelle. Pipeline quotidien à 06h00 UTC via Google Earth Engine (MODIS, Sentinel-2, CHIRPS, SRTM).",
        "Le cœur du système est la fusion entre le moteur de règles agronomiques déterministe et Sentinel, notre modèle de Machine Learning. Un mécanisme de garde-fou impose que toute condition jugée critique par les règles prévaut toujours sur la prédiction du modèle — aucune alerte vitale ne dépend d'une prédiction statistique seule.",
        "Un Zone Aggregator regroupe les exploitations physiquement proches pour mutualiser les appels satellite, réduisant les coûts d'API d'environ 70% — condition indispensable pour espérer scaler au-delà de quelques centaines d'agriculteurs.",
      ],
      callout:
        "Un bug de duplication géographique faisait que tous les agriculteurs d'une même zone partageaient les mêmes coordonnées GPS — corrigé en passant de coordonnées village à coordonnées parcelle individuelle. Une première tentative d'affichage d'imagerie satellite découpée sur chaque parcelle s'est révélée peu fiable à grande échelle — abandonnée au profit de données chiffrées historiques, plus robuste et plus honnête.",
    },
    next: [
      { num: '01', title: 'Envoi SMS en production', desc: 'Passer de la phase de test contrôlée au déploiement réel — première alerte effectivement reçue par un agriculteur.' },
      { num: '02', title: 'Pilote terrain 20-50 agriculteurs', desc: 'Premier partenariat avec une coopérative camerounaise, validation terrain de bout en bout.' },
      { num: '03', title: 'Validation scientifique', desc: 'Calibration de Sentinel sur données de stations météo terrain, avec des chercheurs universitaires camerounais.' },
      { num: '04', title: 'Jumeau numérique de parcelle', desc: "Intégration topographie, type de sol et historique biologique pour affiner encore la précision des alertes." },
      { num: '05', title: 'Dashboard Premium & Data-as-a-Service', desc: 'Ouverture aux institutions partenaires — coopératives, ONG, assureurs agricoles — avec accès API aux données agrégées.' },
      { num: '06', title: 'Partenariat télécom national', desc: "Distribution via un opérateur camerounais pour réduire le coût dominant du système : le SMS à l'échelle." },
    ],
  },
  {
    slug: 'noah',
    hidden: true,
    label: '02C',
    title: 'N.O.A.H',
    role: 'Concepteur & Développeur',
    accent: 'var(--color-noah-fg)',
    tint: 'var(--color-noah-wash)',
    oneLiner:
      "Un moteur d'observation déterministe qui détecte le drift comportemental avant qu'il devienne visible.",
    context:
      'Neural Observation & Alignment Hub — un miroir, pas un coach. On verrouille un rôle et trois ' +
      "ancres comportementales pour 30 jours, puis on logue chaque jour le temps réel, l'énergie et " +
      'les ancres tenues. Le noyau noah-core compare une fenêtre glissante de 7 jours à la précédente ' +
      'et en tire un score de dérive additif — même famille que les scores de triage clinique type ' +
      'NEWS2 — classé en quatre états : stable, fragile, drift, critical. Cinq règles de cohérence ' +
      "déclaré/observé alimentent un score d'authenticité qui attrape les deux tricheries classiques : " +
      'les ancres cochées avec 0 minute au compteur (Ghost Achievement) et les trois heures de travail ' +
      'sans une seule ancre tenue (Effort Paradox). Tout le scoring est déterministe et auditable — ' +
      "chaque alerte se ramène à une règle explicite, pas à une boîte noire. Le LLM n'intervient qu'en " +
      'périphérie : transcription audio du check-in et session de relecture à la demande, jamais dans ' +
      'le calcul. Doctrine assumée : zéro inférence spéculative — le système constate le fait de la ' +
      'dérive, jamais sa cause, et ne donne ni diagnostic ni conseil.',
    team: '1 personne',
    status: 'Live — Phase test personnel ',
    stack: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Framer Motion',
      'Express',
      'Vite',
      'Gemini 3 Pro / Flash',
      'Offline-first (localStorage)',
    ],
    numbers: [
      { value: '4', label: 'états déterministes : stable · fragile · drift · critical' },
      { value: '5', label: "règles d'authenticité déclaré/observé" },
      { value: '30j', label: "cycle d'identité verrouillé — la référence du signal" },
    ],
    why: {
      eyebrow: '01 — Why',
      title: "L'IA bien-être optimise pour te rassurer. Pas pour te dire la vérité.",
      body: [
        "Le burnout, le décrochage, l'effondrement ne sont presque jamais des événements soudains. Ce sont le résultat d'un drift lent et invisible — un écart progressif entre qui on veut être et ce qu'on fait réellement chaque jour.",
        "La quasi-totalité des applications de productivité et de bien-être masquent le drift en récompensant l'acte de logger sans vérifier ce qui est loggé. À mesure que les LLM envahissent ce marché, le problème s'aggrave : un agent qui optimise pour te garder engagé finit toujours par te dire ce que tu veux entendre.",
      ],
    },
    whyCallout:
      "Si on arrêtait d'essayer de comprendre les humains et qu'on se concentrait sur l'observation de leurs trajectoires ?",
    idea: {
      eyebrow: '02 — The Idea',
      title: 'Un miroir silencieux. Pas un coach.',
      body: [
        "N.O.A.H repose sur une conviction simple : la vérité n'a pas besoin d'être dite avec bienveillance pour être utile. Face à une mesure déterministe, le déni perd sa prise.",
        "Le système demande à l'utilisateur de verrouiller une identité cible (un rôle, trois anchors comportementaux) pour 30 jours. Chaque jour, il logue ce qu'il a réellement fait. Le moteur compare — pas pour juger, mais pour mesurer l'écart avec une précision que l'introspection seule ne peut pas atteindre.",
        "N.O.A.H ne pose pas la question « comment tu vas ? ». Il répond à une seule : « si rien ne change, où va cette trajectoire ? »",
      ],
    },
    features: [
      { icon: 'Eye',          name: 'Moteur déterministe — NOAH Core', desc: "Pipeline en 5 étapes : SignalAnalyzer → DriftDetector → StateClassifier → Predictor → ExplanationBuilder. Chaque alerte est justifiable par une règle mathématique explicite, jamais par un LLM." },
      { icon: 'Star',         name: "Score d'authenticité", desc: "Détecte l'écart entre ce qu'on déclare et ce qu'on fait réellement. Ghost Achievement (ancres cochées avec 0 min), Effort Paradox (temps élevé sans ancre) — six règles de cohérence vérifiées." },
      { icon: 'Clock',        name: 'Période de calibration', desc: "Les 7 premiers jours, le système affiche CALIBRATING. La confiance croît proportionnellement au volume de logs disponibles — pour ne pas afficher 95% avec une seule entrée." },
      { icon: 'Brain',        name: 'Deep Analysis — LLM comme traducteur', desc: "Le statut dérive du moteur déterministe, jamais de Gemini. Le LLM traduit en langage humain le verdict déjà calculé — il n'a jamais le dernier mot." },
      { icon: 'Lock',         name: 'Architecture sécurisée', desc: "Clé API Gemini opaque côté serveur (Cloud Run), jamais exposée dans le bundle client. Rate-limiting à 2 deep analyses par 24h par IP." },
      { icon: 'TrendingUp',   name: 'Visualisation de trajectoire', desc: "Graphe de signal sur fenêtre glissante 7 jours. Les couleurs correspondent exactement aux seuils du classificateur d'état — stable, fragile, drift, critical." },
    ],
    learning: {
      worked: [
        "Construire d'abord le moteur déterministe, greffer le LLM après — pas l'inverse",
        "Tester sur soi-même avant tout groupe révèle des bugs impossibles à voir dans le code seul",
        "La période CALIBRATING rend le système honnête sur sa propre incertitude",
        'La séparation stricte doctrine/code : vérifier que chaque ligne de doctrine est tenue par le code',
      ],
      didnt: [
        'Jargon physique emprunté sans la substance — pas soutenable face à un lecteur technique',
        "La clé API Gemini dans le bundle client — exposée à quiconque ouvre l'onglet Network",
        "Deux formules différentes pour le même signal — graphe et drift score ne partageaient pas la même pondération",
        "Le ton du Deep Analysis trop clinique au jour 1, avant même qu'un pattern existe",
      ],
    },
    shots: [
      { src: '/images/projets/noah-1.webp', alt: "Landing page N.O.A.H" },
    ],
    liveUrl: null,
    githubUrl: "https://github.com/MaxPrime7097/N.O.A.H.git",
    building: {
      eyebrow: '04 — Building It',
      title: 'Les décisions techniques qui ont compté.',
      body: [
        "La décision la plus difficile a été de résister à la tentation de tout confier au LLM. Concevoir une logique déterministe claire est plus exigeant que de générer du texte — mais c'est la seule façon de rendre chaque alerte auditable et reproductible.",
        "La séparation stricte entre le moteur décisionnel (NOAH Core, pur TypeScript, zéro IA) et la couche d'interprétation (Gemini, uniquement pour la traduction en langage humain) a structuré toute l'architecture. Le badge d'état affiché à l'utilisateur est câblé directement sur coreResult.state, jamais sur la réponse JSON du LLM.",
        "Côté déploiement, le choix Cloud Run garantit que la clé Gemini ne transite jamais dans le bundle client — les composants React appellent uniquement des endpoints internes.",
      ],
      callout:
        "Le badge ALIGNED affiché en grand venait de Gemini, alors que le Drift Score et les projections de risque venaient du moteur déterministe — deux systèmes d'état parallèles qui pouvaient se contredire. Corrigé en supprimant status du schema JSON demandé au LLM et en câblant le badge directement sur coreResult.state.",
    },
    next: [
      { num: '01', title: 'Ouverture petit groupe', desc: '5 à 10 personnes pour valider que le score d\'authenticité attrape du vrai déni, pas des faux positifs.' },
      { num: '02', title: 'Validation H1 — Score d\'authenticité', desc: 'Quand l\'alerte de cohérence se déclenche, la personne confirme-t-elle que c\'était un vrai écart déclaré/réel ?' },
      { num: '03', title: 'Validation H2 — Ton froid vs abandon', desc: 'Le taux de check-in sur 30 jours : est-ce que l\'absence de coaching décourage ou filtre le bon profil ?' },
      { num: '04', title: 'Notifications push', desc: 'Alerte automatique à J7 si le score de dérive dépasse le seuil fragile pour la première fois dans un cycle.' },
      { num: '05', title: 'Intégration CampusSphere', desc: 'Synergie directe : N.O.A.H comme module optionnel pour les étudiants qui veulent suivre leur discipline de travail.' },
      { num: '06', title: 'Positionnement B2B', desc: 'Coaching personnel et éducation — wedges les moins réglementés et les plus proches de l\'infrastructure existante.' },
    ],
  },
  {
    slug: 'flowdar',
    hidden: true,
    label: '02D',
    title: 'Flowdar',
    role: 'Frontend Developer',
    accent: 'var(--color-flowdar)',
    accentText: 'var(--color-flowdar-text)', /* texte sur fond sombre — ratio ≥ 4.5:1 */
    tint: 'var(--color-flowdar-wash)',
    oneLiner:
      'La plateforme citoyenne qui détecte les inondations à Douala en temps réel et guide vers un itinéraire sûr.',
    context:
      "Projet individuel Angular Talent Lab 2026. La plateforme détecte les inondations à Douala en croisant données météo par quartier (OpenWeatherMap), confirmations citoyennes et historique terrain. Un score de 0 à 100 combine météo, historique, signalements et géographie. Google Maps recalcule l'itinéraire en évitant les zones alertées, mis à jour en temps réel via Supabase Realtime. Backend Node.js + Express + PostgreSQL + PostGIS développé par Mr Ebanga Arnaud, encadreur du projet.",
    team: 'Solo (frontend) + Mr Ebanga Arnaud (backend)',
    status: 'En développement — Angular Talent Lab 2026',
    stack: [
      'Angular 21',
      'TypeScript',
      'TailwindCSS',
      'Supabase Realtime',
      'Supabase Auth',
      'Google Maps JS API',
      'Directions API',
      'OpenWeatherMap',
      'Node.js',
      'PostgreSQL',
      'PostGIS',
      'Vercel',
    ],
    numbers: [
      { value: '48%', label: 'de Douala exposé aux inondations' },
      { value: '4', label: 'facteurs combinés dans le score : météo, historique, citoyens, géographie' },
      { value: '20s', label: "objectif : ouverture de l'app → consultation d'une alerte" },
    ],
    why: {
      eyebrow: '01 — Why',
      title: 'Douala inonde. Personne ne le sait à temps.',
      body: [
        "Près de 48% de la ville de Douala est exposée aux risques d'inondation. Entre 2024 et 2025, plus d'un million de Camerounais ont été affectés. Quand il pleut fort, les habitants apprennent qu'une rue est sous l'eau une heure après — via Facebook ou WhatsApp — généralement après avoir déjà pris la route.",
        "Les prévisions officielles de l'ONACC sont régionales et publiées tous les 10 jours. Elles ne disent pas si la rue Joss est sous l'eau ce matin. Aucune application mobile citoyenne n'existait pour combler ce vide.",
      ],
    },
    whyCallout:
      "Waze sait qu'il y a un bouchon parce que les conducteurs le signalent. Flowdar sait qu'un quartier est inondé parce que la météo et les citoyens le confirment ensemble.",
    idea: {
      eyebrow: '02 — The Idea',
      title: 'Trois couches. Une seule certitude.',
      body: [
        "L'idée n'était pas de construire une app météo de plus. C'était de construire le premier système de détection citoyenne des inondations à Douala — en croisant des données que personne ne croisait encore.",
        "Couche 1 — Détection automatique : OpenWeatherMap interrogé par coordonnées GPS pour chaque quartier individuellement. Pas une météo pour toute la ville — une mesure précise par zone. Couche 2 — Confirmation citoyenne : les habitants valident ce que les données détectent. Un score de 0 à 100 combine météo, historique, signalements et géographie du terrain. Couche 3 — Guidage : Google Maps recalcule l'itinéraire en évitant automatiquement les zones alertées, mis à jour en temps réel via Supabase Realtime.",
      ],
    },
    features: [
      { icon: 'Satellite',    name: 'Détection automatique par quartier', desc: "OpenWeatherMap interrogé par coordonnées GPS pour chaque zone. Score calculé toutes les 30 minutes." },
      { icon: 'Users',        name: 'Confirmation citoyenne', desc: "Les habitants confirment ou signalent. La résolution d'une alerte nécessite 3 confirmations en moins de 30 minutes." },
      { icon: 'Navigation',   name: 'Itinéraire sûr en temps réel', desc: "Google Maps Directions API recalcule automatiquement l'itinéraire en évitant les zones alertées." },
      { icon: 'Map',          name: 'Zones apprises dynamiquement', desc: "Si 5+ citoyens signalent une zone inconnue en moins d'1h, le backend la crée automatiquement." },
      { icon: 'Radio',        name: 'Alertes préventives', desc: "Prévisions météo à 6h croisées avec l'historique des zones — l'alerte arrive avant l'inondation." },
      { icon: 'Wifi',         name: 'Mode hors connexion', desc: "Dernières alertes en cache localStorage. Signalements mis en file d'attente et envoyés à la reconnexion. Compatible réseau 3G." },
    ],
    learning: {
      worked: [
        'Cadrer le MVP sur 3 fonctions uniquement : voir les alertes, signaler, trouver un itinéraire',
        "Faire reviewer les specs par Claude Code avant de coder — 7 bugs d'intégration évités en amont",
        'Supabase plutôt que Firebase pour le Storage — zéro carte bancaire requise',
        "Requêtes météo GPS individuelles par quartier — Douala n'a pas une seule météo",
        "Système de résolution en 3 confirmations — empêche les faux positifs citoyens",
      ],
      didnt: [
        "Commencer par des maquettes validées avant de rédiger les specs techniques — l'ordre inverse coûte du temps",
        "Tester l'affichage du score avec de vrais utilisateurs plus tôt — la confusion avec les signalements était prévisible",
        "Définir les bornes de score [30,60) dès le début — l'ambiguïté à 60 exactement a nécessité une v3",
        "Clarifier la responsabilité backend/frontend avant la doc, pas après",
      ],
    },
    shots: [
      { src: '/images/projets/flowdar-1.webp', alt: 'Landing page Flowdar' },
    ],
    liveUrl: null,
    githubUrl: "https://github.com/MaxPrime7097/Flowdar.git",
    building: {
      eyebrow: '04 — Building It',
      title: 'Les décisions techniques qui ont compté.',
      body: [
        "Angular 21+ avec standalone components côté frontend — pas de NgModule, chaque composant est autonome. TailwindCSS pour le style. Supabase pour l'auth, le temps réel et le storage — gratuit, PostgreSQL natif.",
        "Le choix Supabase plutôt que Firebase était délibéré : Firebase Storage requiert le plan Blaze depuis février 2026. Supabase inclut 1 Go de storage gratuit — les photos de signalement citoyens sont couvertes sans carte bancaire.",
        "Le backend Node.js + Express + PostgreSQL + PostGIS est développé par l'encadreur Mr Ebanga Arnaud. Angular consomme uniquement l'API REST exposée — séparation claire des responsabilités.",
      ],
      callout:
        "Le score d'inondation ne s'affiche jamais seul. Après review UX, le chiffre brut '87' était systématiquement confondu avec un nombre de signalements. La solution : jauge visuelle + label texte + '87 / 100' — toujours les trois ensemble, jamais séparément.",
    },
    next: [
      { num: '01', title: 'MVP Angular complet', desc: 'Les 7 écrans fonctionnels avec les 4 composants UX (source-badge, statut-badge, risk-gauge, citizen-count) — Demo Day ATL 2026.' },
      { num: '02', title: 'Résumés Gemini', desc: "Intégration Gemini API pour générer un résumé lisible de chaque alerte : 'Rue Mandessi Bell sous 80cm d'eau, résolution estimée dans 1h30.'" },
      { num: '03', title: 'Notifications push', desc: "Alerte automatique quand une zone s'active dans le quartier de résidence de l'utilisateur. Supabase Edge Functions + Web Push." },
      { num: '04', title: 'Historique & analytics', desc: "Carte de chaleur des quartiers les plus touchés. Données utiles pour les autorités locales et l'ONACC." },
      { num: '05', title: 'Extension Cameroun', desc: "Douala → Yaoundé → autres villes camerounaises. L'architecture GPS par quartier rend l'extension triviale." },
      { num: '06', title: 'Partenariat ONACC', desc: 'Proposer Flowdar comme couche citoyenne complémentaire à la plateforme ONACC lancée en janvier 2026.' },
    ],
  },
  {
    slug: 'sphera',
    label: '03C',
    title: 'Sphera',
    role: 'Full-Stack & AI Developer',
    accent: 'var(--color-sphera)',
    accentText: 'var(--color-sphera-text)',
    tint: 'var(--color-sphera-wash)',
    oneLiner:
      "L'assistante IA académique qui transforme n'importe quel cours — PDF, DOCX ou photo de cours scanné — en fiche structurée, quiz, flashcards, mindmap interactive, podcast audio et plan de révision proactif. Née dans CampusSphere, aujourd'hui un produit standalone à part entière.",
    context:
      "Sphera est l'IA académique de CampusSphere, disponible en standalone sur sphera.campussphere.app. " +
      "Pensée autour d'un workspace persistant à 3 zones (Source + Artefacts cumulables + Chat multi-fils RAG & Tavily), " +
      "elle transforme n'importe quel cours (PDF, DOCX, scans OCR Tesseract) en fiche éditoriale KaTeX exportable en PDF A4 (Puppeteer), " +
      "quiz chronométré avec mode retry, flashcards, mindmap interactive 2D (React Flow), podcast audio en duo (Amazon Polly / Azure Speech), " +
      "correction d'annales multi-structures, planificateur proactif et Sphera Live multijoueur (WebSockets + Redis Pub/Sub).",
    team: '6 personnes (Team CampusSphere)',
    status: 'Live — sphera.campussphere.app',
    stack: [
      'React 18',
      'TypeScript',
      'Vite 6',
      'Tailwind CSS',
      'Radix UI',
      'TanStack Query',
      'React Flow',
      'KaTeX',
      'i18next (FR/EN)',
      'pnpm Workspaces',
      'Turborepo',
      'Node.js 22',
      'Express 5',
      'Prisma 5',
      'PostgreSQL (Supabase)',
      'Redis (Pub/Sub)',
      'WebSockets (ws)',
      'Amazon Bedrock Mantle (DeepSeek V3.2 · MiniMax M2.5 · Claude Haiku 4.5)',
      'Google Gemini 2.5 Flash',
      'Groq (gpt-oss-120b)',
      'Tavily Web Search',
      'Amazon Polly',
      'Azure Speech SDK',
      'Puppeteer / Chromium',
      'Tesseract OCR',
      'AWS S3',
      'AWS EC2',
      'Docker',
      'Vercel',
    ],
    numbers: [
      { value: '5 modèles', label: 'sur 3 clouds IA orchestrés via Amazon Bedrock Mantle, Gemini 2.5 Flash et Groq' },
      { value: '+73%', label: 'de générations possibles sur le même budget AWS grâce au routage par tâche validé sur vrais cours' },
      { value: '10 / sem.', label: 'Gratuit avec décompte fractionné (1.0 / 0.5 / 0) et coupe-circuit budgétaire auto à 90 %' },
    ],
    why: {
      eyebrow: '01 — Why',
      title: "Pour beaucoup, réviser c'est encore relire un PDF trois fois en espérant que ça rentre.",
      body: [
        "Les étudiants africains révisent avec ce qu'ils ont sous la main : un cours scanné, une annale photocopiée, parfois juste une photo prise au téléphone dans un amphi. Pas d'outil pensé pour transformer ce contenu brut en révision active — un quiz ciblé, une fiche par chapitres, une vraie correction pas à pas ou un planning adapté à leurs dates d'examen.",
        "Les outils généralistes existants (NotebookLM et consorts) sont conçus pour la recherche documentaire générique, pas pour un étudiant en Computer Engineering niveau 300 à l'IUC qui doit boucler 5 matières avant ses partiels et corriger 42 questions d'algorithmique d'ici vendredi. Ils ne connaissent ni son programme, ni ses échéances, ni l'écosystème où il révise déjà.",
      ],
    },
    whyCallout:
      "NotebookLM te résume un document. Sphera transforme ton cours en outils actifs et organise ta révision pour tout ton semestre.",
    idea: {
      eyebrow: '02 — The Idea',
      title: "Pas un chatbot de plus. Un espace d'étude complet et proactif.",
      body: [
        "Sphera n'a jamais été pensée comme « le gadget IA » greffé sur un réseau social. Dès le départ, la thèse produit a reposé sur deux contraintes fortes : des formats pédagogiques structurés et exploitables (fiche découpée par chapitres avec KaTeX, quiz chronométré avec mode révision d'erreurs, flashcards recto/verso, mindmap interactive, podcast audio en duo, correction d'annales section par section) et une couche de proactivité capable d'organiser le semestre autour des dates d'examen de l'étudiant.",
        "Pensée autour d'un modèle Source + Artefacts cumulables, chaque session devient un véritable workspace à 3 zones (document original, artefacts multiples, chat IA multi-fils) où l'étudiant peut surligner un passage pour obtenir une explication inline ou générer un quiz ciblé sur un seul chapitre.",
        "Indépendante mais native dans l'écosystème : accessible sur sphera.campussphere.app pour n'importe quel étudiant, Sphera reste connectée à CampusSphere via un SSO cross-domain silencieux (@cs/sso) qui injecte automatiquement le contexte académique (université, filière, niveau) et synchronise les ressources des Sphères en un clic.",
      ],
    },
    features: [
      { icon: 'FileText',      name: 'Workspace Source + Artefacts & Fiche éditoriale', desc: "Espace de travail persistant à 3 zones : lecteur de cours (PDF, DOCX, images OCR jusqu'à 500 000 caractères), fiche de révision découpée par chapitres avec rendu mathématique KaTeX, pièges d'examen, définitions, et export PDF A4 serveur via Puppeteer/Chromium." },
      { icon: 'Target',        name: 'Quiz interactif, Flashcards & Mindmap active', desc: 'Quiz chronométrés avec mode retry sur les mauvaises réponses, flashcards recto/verso ciblables par chapitre ou sur passage surligné, et cartes mentales interactives 2D propulsées par React Flow avec rappel actif.' },
      { icon: 'Headphones',    name: 'Synthèse Audio (Podcast Deep Dive)', desc: "Génération d'un script conversationnel en 3 actes entre deux animateurs synthétisé en MP3 via Amazon Polly (avec fallback Azure Speech) et lecteur audio global persistant pour réviser dans les transports." },
      { icon: 'ClipboardList', name: "Correction d'annales multi-structures", desc: 'Mode Complet (démarche détaillée, preuves, code commenté, citation du cours de référence et conseils) ou Rapide (réponse directe). Détecte automatiquement les QCM, questions ouvertes, exercices de code et démonstrations.' },
      { icon: 'MessageSquare', name: 'Chat IA multi-fils, RAG & Grounding Web', desc: "Fils de discussion thématiques en streaming SSE, commandes rapides @ (@expliquer, @résumer, @exemple), pipeline RAG lexical/structurel pour les cours longs, mode tuteur libre sans document et recherche web contextuelle (Tavily) avec sources cliquables — à 0 quota." },
      { icon: 'CalendarClock', name: 'Planificateur de révision proactif', desc: "Déclaration des matières, coefficients et dates d'examen, génération d'un calendrier espacé en 3 phases (Découverte → Ancrage → Validation), widget Aujourd'hui sur le dashboard, rééquilibrage en 1 clic sans culpabiliser et rappels matinaux et J-3." },
      { icon: 'Zap',           name: 'Sphera Live — Quiz multijoueur temps réel', desc: "Mode compétitif type Kahoot propulsé par WebSockets + Redis Pub/Sub avec code de salle à 6 caractères, leaderboard live et 3 sources de questions (IA depuis un cours, création manuelle, import JSON). Pensé pour le MathScam et les révisions d'amphi." },
    ],
    learning: {
      worked: [
        "Benchmarker les modèles sur de vrais cours IUC avant de figer le routage : le mix DeepSeek/MiniMax + Claude a offert +73 % d'autonomie budgétaire sans perte de qualité perçue",
        "Basculer vers le modèle Source + Artefacts + Planificateur proactif : passer d'un générateur one-shot à un workspace complet avec calendrier d'examens crée une vraie différenciation face à NotebookLM",
        "Réutiliser le SSO CampusSphere via un package partagé (@cs/sso) : zéro friction d'onboarding et contexte académique injecté dès la première génération",
        "Construire les garde-fous avant l'acquisition : quota fractionné (0.5 / 1.0), blocage de la génération anonyme, suivi temps réel des coûts et bascule automatique à 90 %",
        "Isoler Sphera Live en sous-marque dédiée : révision solo et quiz compétitif en amphi sont deux usages distincts qui méritaient chacun leur propre UX",
      ],
      didnt: [
        "Compter uniquement sur pdf-parse pour les cours étudiants : une grande part des annales et polycopiés circulant sur les campus sont des scans ou photos — il a fallu bâtir un vrai pipeline Poppler + Tesseract OCR",
        "Exporter les fiches uniquement côté client (html2canvas) : rendu fragile sur les formules mathématiques et tableaux longs — remplacé par un rendu éditorial KaTeX + Puppeteer/Chromium côté serveur",
        "Envoyer un polycopié entier dans chaque tour de Q&A : latence et coûts explosifs sur les gros documents — résolu par un pipeline RAG adaptatif (chunking 1 800 chars + expansion de requête conversationnelle)",
        "Laisser les modèles produire du JSON sans filet : un seul bloc tronqué cassait toute une génération — il a fallu écrire un parseur réparateur en 3 passes et valider chaque schéma avant de décompter le quota",
      ],
    },
    shots: [
      { src: '/images/projets/sphera-1.webp', alt: 'Workspace Sphera 3 colonnes — lecteur de cours, fiche structurée par chapitres & artefacts IA' },
    ],
    liveUrl: 'https://sphera.campussphere.app',
    githubUrl: null,
    building: {
      eyebrow: '04 — Building It',
      title: "Le vrai défi n'était pas le prompt. C'était l'ingénierie budgétaire et la résilience.",
      body: [
        "Sphera tourne en React 18 + TypeScript + Vite 6 + Tailwind CSS + React Flow + TanStack Query (déployé sur Vercel) dans un monorepo pnpm + Turborepo partagé avec CampusSphere (@cs/ui, @cs/types, @cs/api-client, @cs/sso, @cs/i18n), connecté à un backend unifié Node.js 22 / Express 5 / Prisma 5 / PostgreSQL / Redis hébergé sur AWS EC2 (Docker). L'authentification repose sur un pont SSO postMessage (iframe silencieux + fallback popup) avec liste blanche stricte des origines.",
        "Le chantier d'ingénierie critique a été le budget et la fiabilité en conditions réelles. Avec ~90 $ de crédits AWS comme budget initial, chaque modèle a été benchmarké sur de vrais cours camerounais. Nous avons construit un routeur multi-fournisseurs signé AWS SigV4 (Bedrock Mantle) avec parseur JSON résilient en 3 passes, un pipeline d'extraction en cascade (pdf-parse → pdftotext Poppler → OCR Tesseract fra+eng), et un RAG maison activé au-delà de 25 000 caractères.",
        "Routing par tâche : Fiches · Quiz · Flashcards · Mindmap · Audio → DeepSeek V3.2 / MiniMax M2.5 (Bedrock Mantle) avec fallback Claude Haiku 4.5 → Gemini 2.5 Flash → Groq. Annales & Q&A → chaîne haute fidélité avec streaming SSE. Suggestions Q&A → Groq (gpt-oss-120b, coût nul).",
      ],
      callout:
        "Avant le lancement public, nous avons construit un journal de coûts par requête (AIUsageLog), un cockpit admin de suivi du burn-rate en temps réel, des alertes automatiques à 50 % / 75 % / 90 %, et un coupe-circuit automatique : à 90 % du budget Bedrock consommé, tout le trafic bascule de façon transparente sur Gemini Flash et Groq sans jamais couper le service en pleine semaine d'examens.",
      calloutLabel: 'Décision clé :',
    },
    next: [
      { num: '01', title: 'App Mobile Sphera', desc: 'Application mobile dédiée permettant de photographier un cours ou une annale papier en un geste, recevoir les rappels push du planificateur et réviser hors-ligne sans consommer de data.' },
      { num: '02', title: 'Monétisation & Offres Premium', desc: "Activation d'offres étudiantes accessibles (Mobile Money inclus) conditionnée à 3 signaux réels (rétention, friction sur le quota gratuit, volume actif) — jamais par urgence budgétaire." },
      { num: '03', title: 'Agent Sphera adaptatif', desc: "Faire évoluer le planificateur déclaratif vers une détection automatique des lacunes à partir des scores réels de quiz, du taux de maîtrise des flashcards et de l'historique StudyProgress." },
      { num: '04', title: 'Bot WhatsApp & Telegram', desc: 'Envoyer un PDF ou une photo de tableau dans le chat et recevoir sa fiche ou un mini-quiz directement sur mobile — pensé pour les connexions à faible débit en Afrique.' },
      { num: '05', title: 'Révision collaborative synchrone', desc: 'Partager un workspace Sphera au sein d’une Sphère de cours pour annoter une fiche ensemble, lancer des défis Sphera Live par filière et mutualiser les annales corrigées certifiées.' },
      { num: '06', title: 'Sphera API', desc: "Ouvrir le moteur d'extraction, de routage IA et de génération pédagogique à d'autres écoles, universités et plateformes EdTech africaines." },
    ],
    releases: [
      {
        version: 'v1.0',
        period: 'Juin — Août 2026',
        codename: 'Générateur IA Standalone',
        summary: 'Première version autonome avec routage budgétaire DeepSeek/Claude, fiches, quiz, flashcards et correction d’annales.',
        oneLiner:
          "L'assistante IA académique qui transforme n'importe quel cours PDF en fiche de révision, quiz, flashcards et correction d'annales — en 30 secondes. Née dans CampusSphere, aujourd'hui un produit à part entière.",
        stack: [
          'React 18',
          'TypeScript',
          'Vite',
          'Tailwind CSS',
          'Shadcn/UI',
          'Node.js',
          'Express',
          'PostgreSQL',
          'Supabase Auth',
          'Claude Haiku 4.5 (AWS Bedrock)',
          'DeepSeek V3.2 (AWS Bedrock)',
          'Gemini Flash',
          'Groq GPT-OSS-120B',
          'Vercel',
          'Azure',
        ],
        numbers: [
          { value: '4', label: 'Providers IA orchestrés avec fallback automatique et routing par tâche' },
          { value: '+73%', label: 'de générations possibles sur le même budget grâce au routing par tâche' },
          { value: '100%', label: "Gratuit pendant la phase d'adoption — premium prévu après signal de rétention" },
        ],
        why: {
          eyebrow: '01 — Why',
          title: "Pour beaucoup, réviser c'est encore relire un PDF trois fois en espérant que ça rentre.",
          body: [
            "Les étudiants africains révisent avec ce qu'ils ont sous la main — un cours scanné, une annale photocopiée, parfois juste une photo floue prise au téléphone d'un camarade. Pas d'outil pour transformer ce contenu brut en quelque chose d'actif : un quiz, une fiche structurée, une vraie correction.",
            "Les outils qui existent (NotebookLM et consorts) sont pensés pour la recherche générale, pas pour un étudiant en Computer Engineering niveau 300 à l'IUC qui doit corriger 42 questions d'algo avant vendredi. Et ils ne vivent pas là où l'étudiant est déjà — sur CampusSphere, avec ses cours, ses camarades, son délégué.",
          ],
        },
        whyCallout:
          "Upload ton cours. Sphera génère ta fiche de révision, ton quiz et corrige tes annales — pendant que tu es déjà là où tu révises.",
        idea: {
          eyebrow: '02 — The Idea',
          title: 'Pas un chatbot de plus. Un moteur de révision structuré.',
          body: [
            "Sphera n'a jamais été pensée comme « l'IA de CampusSphere » au sens d'un gadget ajouté au réseau social. C'est l'inverse — Sphera résout un problème précis (transformer un document en outil de révision actif) avec des formats fixes et exploitables : fiche structurée, quiz noté avec timer, flashcards recto/verso, correction d'annale section par section.",
            "C'est cette contrainte de format qui la différencie d'un simple résumé conversationnel — et c'est pour ça qu'elle a pu grandir au-delà de CampusSphere : une version standalone (sphera.campussphere.app) permet aujourd'hui à n'importe quel étudiant africain de l'utiliser sans même avoir de compte sur le réseau social.",
            "Sphera reste connectée à CampusSphere via un SSO — se connecter avec son compte CampusSphere débloque la sauvegarde des sessions et le contexte académique (université, filière, niveau) injecté automatiquement dans chaque génération.",
          ],
        },
        features: [
          { icon: 'FileText',      name: 'Fiche de révision', desc: 'Résumé structuré, points clés, définitions en accordéon, formules extraites automatiquement, section "à retenir" en un coup d\'œil.' },
          { icon: 'Target',        name: 'Quiz interactif', desc: '10 questions générées depuis le cours, timer par question, score en temps réel, explication détaillée après chaque réponse.' },
          { icon: 'BookOpen',      name: 'Flashcards recto/verso', desc: 'Cartes cliquables style Anki générées depuis le contenu du cours, pour la mémorisation active.' },
          { icon: 'MessageSquare', name: 'Q&A sur le cours', desc: "Poser une question directement sur le document — Sphera répond uniquement depuis ce contenu, jamais hors contexte." },
          { icon: 'ClipboardList', name: "Correction d'annales", desc: "Mode Complet (réponse + explication + chapitre + à retenir) ou Rapide (réponse directe). S'adapte aux sections, QCM, code, preuves." },
          { icon: 'Zap',           name: 'Sphera Live (à venir)', desc: 'Quiz multijoueur en temps réel — code de salle, leaderboard live. Pensé pour le MathScam, la compétition mathématique du Welcome Week IUC.' },
        ],
        building: {
          eyebrow: '04 — Building It',
          title: "Le vrai défi n'était pas le prompt. C'était le budget.",
          body: [
            "React 18 + TypeScript + Vite + Tailwind + Shadcn/UI côté frontend, même backend Node.js/Express que CampusSphere. L'auth passe par un SSO CampusSphere déjà fonctionnel — se connecter avec un compte CampusSphere débloque le contexte académique et la sauvegarde des sessions.",
            "Le vrai travail d'ingénierie a été budgétaire. Avec ~90$ de crédits AWS comme unique budget IA (aucune autre source de revenu au lancement), chaque décision de modèle a été testée avant d'être validée — pas supposée. Le résultat : un routing par type de tâche qui a fait gagner +73% de générations possibles sur le même budget, sans sacrifier la qualité sur les tâches les plus sensibles.",
            "Fiche · Quiz · Flashcards → DeepSeek V3.2 (~0,0046$/génération). Annales · Q&A conversationnel → Claude Haiku 4.5 (~0,0105$/génération). Fallback si erreur JSON → Gemini Flash → Groq Llama 3.3 (gratuit en dernier recours).",
          ],
          callout:
            "Avec zéro revenu et un budget IA fixe, un système de quota (5 générations gratuites/semaine) et un dashboard de suivi de consommation en temps réel ont été construits avant le lancement — pas après. L'objectif : ne jamais découvrir une rupture de crédits en pleine période d'examens.",
          calloutLabel: 'Décision budgétaire clé :',
        },
        learning: {
          worked: [
            'Tester les modèles IA sur de vrais documents avant de choisir, plutôt que de suivre des benchmarks génériques',
            "Router par tâche (DeepSeek pour le simple, Claude pour le complexe) plutôt qu'un seul modèle pour tout",
            'Réutiliser le SSO CampusSphere existant au lieu de construire un nouvel onboarding — zéro friction supplémentaire',
            'Définir le pricing premium avec des simulations de coûts réels (optimiste/pessimiste/mix) avant tout lancement',
            'Séparer "Sphera Live" (temps réel, social) des outils individuels — deux usages différents, deux identités visuelles',
          ],
          didnt: [
            "La correction d'annales multi-sections (QCM + code + preuves dans un même document) a nécessité un prompt de détection de structure dédié",
            "Un premier calcul de pricing groupe s'est révélé déficitaire en usage intensif — recalculé avec un système de pool + garde-fou individuel",
            "Le cache de prompt Bedrock (fenêtre de 5 minutes) n'est rentable que sur le Q&A conversationnel, pas sur des générations espacées dans le temps",
            { text: "Les PDFs scannés (photos de cours, annales papier) ne se lisaient pas — ajout d'un pipeline OCR nécessaire", resolvedIn: 'v2.0' },
          ],
        },
        shots: [
          { src: '/images/projets/sphera-1.webp', alt: 'Dashboard Sphera — générer une session de révision (v1.0)' },
        ],
        next: [
          { num: '01', title: 'Sphera Live', desc: 'Quiz multijoueur temps réel (WebSocket) — 3 sources de questions (IA, manuel, import JSON). Prévu pour le MathScam de la rentrée IUC.', shippedIn: 'v2.0' },
          { num: '02', title: 'OCR pour documents scannés', desc: 'Détection automatique PDF numérique vs scanné, bascule transparente vers Tesseract pour lire les annales papier photographiées.', shippedIn: 'v2.0' },
          { num: '03', title: 'Premium (Nov. 2026)', desc: 'Lancement conditionné à 3 signaux réels (rétention, frustration du quota gratuit, volume) — jamais en réaction à une urgence budgétaire.' },
          { num: '04', title: 'Commandes @ dans le chat', desc: '@fiche, @quiz, @flashcards, @annale directement dans la conversation Q&A — redirige ou génère à la volée.', shippedIn: 'v2.0' },
          { num: '05', title: 'Bot Telegram / WhatsApp', desc: "Envoyer un PDF, recevoir sa fiche directement dans le chat — zéro app à ouvrir, zéro friction, pensé pour la connexion mobile africaine." },
          { num: '06', title: 'Sphera API', desc: "Ouvrir le moteur de génération à d'autres plateformes éducatives africaines — vision long terme, IA éducative pan-africaine." },
        ],
      },
      {
        version: 'v2.0',
        period: 'Août — Nov 2026',
        codename: 'Workspace & Planificateur Proactif',
        summary: 'Workspace 3 zones Source + Artefacts, Mindmap React Flow, Podcast Audio Polly, Chat RAG + Tavily, Planificateur proactif & Sphera Live.',
        diff: {
          fromVersion: 'v1.0',
          headline: "Passage d'un générateur one-shot à un espace d'étude complet à 3 zones, multimodal et proactif.",
          added: [
            'Workspace persistant 3 zones (Source + Artefacts cumulables + Chat multi-fils) avec rendu KaTeX & export PDF A4 Puppeteer',
            'Mindmap interactive 2D (React Flow) & Synthèse Audio Podcast en duo (Amazon Polly / Azure Speech)',
            'Planificateur de révision proactif en 3 phases (Découverte → Ancrage → Validation) avec widget Aujourd’hui et rappels J-3',
            'Sphera Live (quiz multijoueur WebSockets + Redis Pub/Sub), commandes @ et recherche web contextuelle Tavily',
          ],
          evolved: [
            'Routage IA étendu à 5 modèles / 3 clouds via Amazon Bedrock Mantle (DeepSeek V3.2, MiniMax M2.5, Claude Haiku 4.5) + Gemini 2.5 Flash + Groq',
            'Quota gratuit doublé à 10 générations/semaine avec décompte fractionné (1.0 / 0.5 / 0) et coupe-circuit budgétaire auto à 90 %',
            'Intégration au monorepo CampusSphere (@cs/sso, @cs/ui, @cs/api-client) sur AWS EC2 Docker',
          ],
          resolved: [
            'PDFs scannés & photos de cours illisibles → Pipeline cascade pdf-parse → Poppler → Tesseract OCR (fra+eng)',
            'Export PDF fragile côté client (html2canvas) → Rendu éditorial serveur KaTeX + Puppeteer/Chromium',
            'Coûts et latence sur les longs polycopiés en Q&A → Pipeline RAG adaptatif au-delà de 25 000 caractères',
            'JSON tronqué cassant les générations → Parseur réparateur en 3 passes avant décompte du quota',
          ],
          stackAdded: [
            'Vite 6',
            'TanStack Query',
            'React Flow',
            'KaTeX',
            'i18next (FR/EN)',
            'pnpm Workspaces',
            'Turborepo',
            'Prisma 5',
            'Redis (Pub/Sub)',
            'WebSockets (ws)',
            'MiniMax M2.5',
            'Tavily Web Search',
            'Amazon Polly',
            'Azure Speech SDK',
            'Puppeteer / Chromium',
            'Tesseract OCR',
            'AWS S3',
            'AWS EC2',
            'Docker',
          ],
          stackRemoved: ['Azure'],
        },
      },
    ],
  },
  {
    slug: 'certeo',
    label: '03D',
    title: 'Certeo',
    role: 'Frontend Lead · Stage de formation ODC',
    accent: 'var(--color-certeo)',
    accentText: 'var(--color-certeo-text)',
    tint: 'var(--color-certeo-wash)',
    oneLiner:
      "Le Système d'Information Académique Intégré (SIAI) conçu pour Orange Digital Center Douala : formations, candidatures, présence vérifiée par QR + GPS, évaluations chronométrées, certificats PDF et pilotage analytique dans une seule plateforme.",
    context:
      "Stage de formation à Orange Digital Center Douala (15 juin – 18 septembre 2026) en tant que Frontend Lead au sein d'une équipe de 4 personnes (1 UI/UX designer, 1 développeur backend .NET 10, 2 développeurs frontend Angular). " +
      "Architecture monorepo unifiant une SPA Angular 22 (10 modules métier lazy-loadés, standalone components, Signals, SCSS BEM) et un monolithe modulaire .NET 10 (8 bounded contexts, EF Core, PostgreSQL 16) derrière une API Gateway YARP.",
    team: '4 personnes (ODC Douala)',
    status: 'Build validé — Intégration API en cours',
    stack: [
      'Angular 22',
      'TypeScript',
      'Signals',
      'RxJS',
      'Reactive Forms',
      'SCSS (BEM)',
      'pnpm',
      'Vitest',
      '.NET 10 (ASP.NET Core)',
      'YARP API Gateway',
      'Entity Framework Core',
      'PostgreSQL 16',
      'JWT & RBAC',
      'Docker Compose',
      'Swagger / OpenAPI',
    ],
    numbers: [
      { value: '10', label: 'modules métier Angular lazy-loadés couvrant 25+ écrans back-office & publics' },
      { value: '96 kB', label: 'bundle initial transféré (gzip) grâce au lazy-loading et aux graphiques SVG maison' },
      { value: '35 m', label: 'périmètre GPS anti-fraude (formule de Haversine) couplé au QR code d’accueil' },
    ],
    why: {
      eyebrow: '01 — Why',
      title: "Suivre tout un centre de formation avec Excel, des emails manuels et du texte libre ne passe pas à l'échelle.",
      body: [
        "À Orange Digital Center Douala, chaque formation mobilise plusieurs acteurs et étapes critiques : publication, réception et tri des candidatures, pointage de présence, évaluation des acquis et délivrance des certificats. Avant Certeo, ces flux reposaient sur des outils déconnectés : motifs de visite saisis en texte libre, sélection des candidats à la main dans Excel, et copier-coller des noms dans une boîte mail pour envoyer les invitations.",
        "Résultat : des réponses incohérentes rendant les statistiques quasi impossibles à extraire directement (fréquentation par semaine et par mois, parité femmes/hommes, historique des formations déjà suivies), aucun lien direct entre évaluation finale et obtention du certificat, et une charge manuelle lourde pour l'équipe.",
      ],
    },
    whyCallout:
      "Motifs de visite en texte libre, sélection manuelle dans Excel, invitations envoyées une par une — les données existaient, mais restaient inexploitables pour piloter le centre.",
    idea: {
      eyebrow: '02 — The Idea',
      title: 'Unifier tout le cycle de vie des formations ODC dans une plateforme modulaire.',
      body: [
        "Certeo réunit dans un seul système les deux usages du centre : un back-office sécurisé par rôles (SUPER_ADMIN, ADMIN, TRAINER, RECEPTION) pour le staff ODC, et des écrans publics responsives sans compte pour les candidats, visiteurs et apprenants.",
        "Chaque module supprime une friction identifiée lors du diagnostic terrain : les formations apparaissent automatiquement dans le formulaire d'accueil entre leurs dates de début et de fin (fini le texte libre), un QR code couplé au géofencing GPS vérifie la présence physique sur site, et les quiz chronométrés conditionnent la délivrance des certificats.",
        "Plutôt que de redévelopper ce qui fonctionnait déjà, Certeo s'intègre pragmatiquement à l'existant : les certificats générés par le système interne d'ODC sont importés dans la plateforme, appariés aux participants, puis consultables en PDF et partageables directement sur LinkedIn.",
      ],
    },
    features: [
      { icon: 'Layers',        name: 'Gestion des formations & Stepper 4 étapes', desc: "Création guidée en 4 étapes (infos générales, planning/lieu, communication, formulaire personnalisé), génération de liens d'inscription partageables et suivi par statut (brouillon, publiée, en cours, terminée)." },
      { icon: 'Users',         name: 'Candidatures & Annuaire des talents', desc: "Formulaire public en 4 étapes et back-office complet : statuts (en attente, entretien, accepté, refusé), notation, consultation du CV, historique des formations suivies et envoi d'emails individuels ou groupés." },
      { icon: 'QrCode',        name: 'Présence anti-fraude (QR Code + GPS Haversine)', desc: "QR code d'accueil généré et exportable (PNG/SVG) depuis l'app, contrôle GPS haute précision dans un rayon configurable de 35 m via la formule de Haversine (avec bypass dev ?geo=test), filtres et export CSV." },
      { icon: 'ClipboardList', name: 'Évaluations QCM chronométrées', desc: "Création de quiz liés aux formations (barème, durée, mélange des questions/réponses), envoi par email, passage plein écran avec timer et correction automatique conditionnant l'obtention du certificat." },
      { icon: 'Award',         name: 'Certificats PDF & Partage LinkedIn', desc: "Import des certificats produits par le système interne d'ODC, appariement avec les participants, visionneuse PDF intégrée avec zoom, téléchargement PDF et partage direct sur LinkedIn." },
      { icon: 'BarChart2',     name: 'Dashboard & Analytics (Charts SVG maison)', desc: "Pilotage temps réel pour les responsables ODC : fréquentation par période, parité femmes/hommes, taux de rétention, réussite aux certifications, répartition géographique et graphiques barres/donut en SVG léger." },
    ],
    learning: {
      worked: [
        "L'organisation stricte « 1 dossier = 1 module métier » avec lazy-loading : deux développeurs frontend et le designer ont pu livrer 10 modules en parallèle avec très peu de conflits",
        "Construire une librairie interne de 11 composants partagés (DataTable, Stepper, KpiCard, graphiques Bar & Donut en SVG pur) : cohérence totale sur la charte ODC et bundle initial contenu à 96 kB gzippé",
        "Utiliser Angular Signals pour l'état UI (auth, coordonnées et distance GPS Haversine) tout en gardant RxJS pour les flux HTTP : code plus lisible et prévisible",
        "Poser tôt le workflow Git et les conventions (CODING_STANDARDS.md, 1 branche par feature, code reviews et merges sur develop) : qualité homogène sur tout le frontend",
      ],
      didnt: [
        "Développer l'ensemble des modules sur données mockées jusqu'à la fin du stage laisse le branchement réel avec la Gateway YARP à valider en intégration complète",
        "Tester le géofencing GPS (rayon de 35 m autour d'ODC) depuis l'extérieur ralentissait le développement avant l'ajout du paramètre développeur ?geo=test",
        "Les formulaires multi-étapes complexes (création de formation, candidatures, quiz) ont nécessité plusieurs passes de refactoring pour garder des composants légers et réutilisables",
      ],
    },
    shots: [
      { src: '/images/projets/certeo-1.webp', alt: 'Tableau de bord analytique Certeo — pilotage des formations Orange Digital Center' },
    ],
    liveUrl: null,
    githubUrl: null,
    building: {
      eyebrow: '04 — Building It',
      title: 'Architecture Angular 22 modulaire, leadership frontend et contrat API strict.',
      body: [
        "En tant que Frontend Lead dans une équipe de 4 (UI/UX designer, développeur backend .NET 10, et 2 développeurs frontend), j'ai conçu l'architecture complète de la SPA Angular 22 + TypeScript + SCSS en couches isolées sans dépendances croisées : core/ (guards JWT/RBAC, intercepteurs auth & erreurs, ApiService), layouts/ (admin, auth, public), shared/ (11 composants réutilisables + pipes/validators) et 10 modules métier lazy-loadés dans features/.",
        "J'ai personnellement implémenté le squelette de l'application, les composants partagés (KPI card, recherche avec debounce, graphiques barres et donut SVG), les modules Applications, Participants, Certificats (appariement & viewer PDF), Dashboard, Analytics/Reporting, Évaluations (workflow quiz & envoi), Settings ainsi que les améliorations du module Présence — tout en assurant la revue et le merge des pull requests de l'équipe sur develop.",
        "Dans le monorepo, le frontend dialogue via JWT bearer et conventions strictes (JSON camelCase, endpoints REST kebab-case au pluriel, dates ISO 8601 UTC) avec une API Gateway YARP (.NET 10) placée devant un monolithe modulaire .NET 10 (8 bounded contexts, EF Core, PostgreSQL 16) orchestré via Docker Compose.",
      ],
      callout:
        "Avec un seul mois pour développer les 10 modules métier après l'analyse et les maquettes UX, il fallait éviter que frontend et backend ne se bloquent mutuellement. Nous avons figé tôt les conventions d'échange (CODING_STANDARDS.md, modèles TypeScript, services et intercepteurs prêts pour la Gateway) derrière des mocks réalistes — permettant de valider les 25+ écrans et un build de production de 344,84 kB (96,04 kB gzip) dès la démonstration finale.",
      calloutLabel: "Choix d'architecture clé :",
    },
    next: [
      { num: '01', title: 'Connexion API & Gateway YARP', desc: "Remplacement des services mockés par les appels réels vers Certeo.Gateway (.NET 10 / PostgreSQL 16) et validation bout-en-bout des flux JWT/RBAC." },
      { num: '02', title: 'Déploiement pilote à ODC Douala', desc: "Mise en production sur une première cohorte réelle pour mesurer le gain de temps administratif et calibrer le périmètre GPS sur site." },
      { num: '03', title: 'Automatisation complète des emails', desc: "Branchement SMTP/transactionnel pour les invitations groupées, rappels de formation et envois automatiques des liens de quiz." },
      { num: '04', title: 'Synchronisation certificats ODC', desc: "Connexion directe au générateur de certificats interne d'ODC pour automatiser l'import et l'appariement dès la réussite au quiz." },
      { num: '05', title: 'Tests automatisés & CI/CD', desc: "Couverture Vitest sur les guards, intercepteurs, calcul Haversine et workflows critiques, couplée à un pipeline de build continu." },
      { num: '06', title: 'Extension multi-centres ODC', desc: "Paramétrage multi-sites (coordonnées GPS, QR codes et référentiels MasterData par centre) pour déployer Certeo dans d'autres Orange Digital Centers." },
    ],
  },
];

/** Projets publics affichés sur la grille d'accueil et dans la navigation. */
export const VISIBLE_PROJECTS: readonly Project[] = PROJECTS.filter((p) => !p.hidden);

/** Retourne uniquement les projets publics (les projets `hidden` sont inaccessibles même par URL directe). */
export function findProject(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug && !p.hidden);
}

/** Retourne la dernière release d'un projet (null si le projet n'est pas versionné). */
export function getLatestRelease(project: Project): ProjectRelease | null {
  if (!project.releases?.length) return null;
  return project.releases[project.releases.length - 1];
}

export interface ResolvedProjectView {
  readonly project: Project;
  readonly releases: readonly ProjectRelease[];
  readonly activeRelease: ProjectRelease | null;
  readonly latestVersion: string | null;
  readonly latestDiff: ProjectReleaseDiff | null;
  readonly isArchive: boolean;
  readonly role: string;
  readonly oneLiner: string;
  readonly context: string;
  readonly team?: string;
  readonly status?: string;
  readonly stack: readonly string[];
  readonly numbers: readonly ProjectStat[];
  readonly shots: readonly Media[];
  readonly why?: ProjectSection;
  readonly whyCallout?: string;
  readonly idea?: ProjectSection;
  readonly features: readonly ProjectFeature[];
  readonly learning?: ProjectLearning;
  readonly building?: ProjectBuilding;
  readonly next: readonly ProjectNextItem[];
}

/** Fusionne un projet avec le snapshot d'une version demandée (par défaut : la plus récente). */
export function resolveProjectRelease(project: Project, version?: string | null): ResolvedProjectView {
  const releases = project.releases ?? [];
  const latest = releases.length ? releases[releases.length - 1] : null;
  const active = (version ? releases.find((r) => r.version === version) : null) ?? latest;
  const isArchive = Boolean(active && latest && active.version !== latest.version);

  return {
    project,
    releases,
    activeRelease: active,
    latestVersion: latest?.version ?? null,
    latestDiff: latest?.diff ?? null,
    isArchive,
    role: active?.role ?? project.role,
    oneLiner: active?.oneLiner ?? project.oneLiner,
    context: active?.context ?? project.context,
    team: active?.team ?? project.team,
    status: active?.status ?? project.status,
    stack: active?.stack ?? project.stack,
    numbers: active?.numbers ?? project.numbers,
    shots: active?.shots ?? project.shots,
    why: active?.why ?? project.why,
    whyCallout: active?.whyCallout ?? project.whyCallout,
    idea: active?.idea ?? project.idea,
    features: active?.features ?? project.features ?? [],
    learning: active?.learning ?? project.learning,
    building: active?.building ?? project.building,
    next: active?.next ?? project.next ?? [],
  };
}

export interface SectionMeta {
  readonly id: string;
  readonly label: string;
  readonly color: string;
  readonly tint: string;
}

/** Drives the fixed rail, the scroll-spy and the ambient tint, in page order. */
export const SECTIONS: readonly SectionMeta[] = [
  { id: 'hero',       label: '00 · Intro',        color: 'var(--color-bone)', tint: 'transparent' },
  { id: 'a-propos',   label: '01 · À propos',      color: 'var(--color-bone)', tint: 'transparent' },
  { id: 'experience', label: '02 · Expérience',    color: 'var(--color-bone)', tint: 'transparent' },
  { id: 'projets',    label: '03 · Projets',       color: 'var(--color-bone)', tint: 'transparent' },
  { id: 'stack',      label: '04 · Compétences',   color: 'var(--color-bone)', tint: 'transparent' },
  { id: 'contact',    label: '05 · Contact',       color: 'var(--color-bone)', tint: 'transparent' },
];

/* ─────────────────────────────────────────────────────────────
   Expérience professionnelle & Formation académique (source CV)
───────────────────────────────────────────────────────────── */

export interface Experience {
  readonly role: string;
  readonly type: string;
  readonly organization: string;
  readonly location: string;
  readonly period: string;
  readonly projectLabel?: string;
  readonly projectSlug?: string;
  readonly highlights: readonly string[];
  readonly stack: readonly string[];
}

export const EXPERIENCES: readonly Experience[] = [
  {
    role: 'Frontend Lead · Apprenant Angular Talent Lab',
    type: 'Stage de formation',
    organization: 'Orange Digital Center',
    location: 'Douala, Cameroun',
    period: 'Juin — Sep 2026',
    projectLabel: "Projet : CERTEO — Système d'Information Académique Intégré",
    projectSlug: 'certeo',
    highlights: [
      "Dirigé le développement frontend au sein d'une équipe de 4 personnes concevant la plateforme de gestion des formations d'Orange Digital Center.",
      'Conçu une architecture frontend modulaire en Angular 22, TypeScript et SCSS (10 modules métier lazy-loadés, standalone components et Signals).',
      "Développé les fonctionnalités clés : gestion des candidatures, suivi des participants, gestion et visionneuse PDF de certificats, workflows d'évaluation QCM et tableaux de bord analytiques.",
      'Coordonné les workflows Git frontend, assuré la revue des pull requests et établi les conventions de code de l’équipe (CODING_STANDARDS.md).',
      "Préparé l'intégration complète avec le backend .NET 10 via API REST, intercepteurs JWT et une API Gateway YARP.",
    ],
    stack: ['Angular 22', 'TypeScript', 'Signals', 'RxJS', 'SCSS', '.NET 10 / YARP'],
  },
];

export interface Education {
  readonly school: string;
  readonly degree: string;
  readonly period: string;
  readonly location: string;
}

export const EDUCATION: readonly Education[] = [
  {
    school: 'Institut Universitaire de la Côte (IUC)',
    degree: 'Bachelor of Engineering in Computer Science Engineering',
    period: '2024 — 2028 (en cours)',
    location: 'Douala, Cameroun',
  },
];

export interface StackItem {
  readonly name: string;
  /** Path relative to public root, e.g. /images/skills/react_light.svg */
  readonly logo?: string;
}

export interface StackGroup {
  readonly label: string;
  readonly items: readonly StackItem[];
}

export const STACK_GROUPS: readonly StackGroup[] = [
  {
    label: 'Frontend',
    items: [
      { name: 'Angular',      logo: '/images/skills/angular.svg' },
      { name: 'React',        logo: '/images/skills/react_light.svg' },
      { name: 'TypeScript',   logo: '/images/skills/typescript.svg' },
      { name: 'JavaScript' },
      { name: 'Vite',         logo: '/images/skills/vite.svg' },
      { name: 'Tailwind CSS', logo: '/images/skills/tailwindcss.svg' },
      { name: 'SCSS' },
      { name: 'Shadcn/UI',    logo: '/images/skills/shadcn-ui.svg' },
    ],
  },
  {
    label: 'Backend & Temps réel',
    items: [
      { name: 'Node.js' },
      { name: 'Express.js' },
      { name: 'FastAPI',          logo: '/images/skills/fastapi.svg' },
      { name: 'Django 5.2 + DRF', logo: '/images/skills/django.svg' },
      { name: 'Python',           logo: '/images/skills/python.svg' },
      { name: 'REST APIs' },
      { name: 'WebSockets' },
    ],
  },
  {
    label: 'IA & Machine Learning',
    items: [
      { name: 'Amazon Bedrock',  logo: '/images/skills/aws_light.svg' },
      { name: 'Orchestration IA / LLM' },
      { name: 'OCR (Tesseract)' },
      { name: 'Scikit-learn',    logo: '/images/skills/scikit-learn.svg' },
      { name: 'TensorFlow',      logo: '/images/skills/tensorflow.svg' },
      { name: 'Random Forest',   logo: '/images/skills/random-forest.webp' },
      { name: 'Pandas',          logo: '/images/skills/pandas.svg' },
      { name: 'NumPy',           logo: '/images/skills/numpy.svg' },
    ],
  },
  {
    label: 'Data, Cloud & DevOps',
    items: [
      { name: 'PostgreSQL',  logo: '/images/skills/postgresql.svg' },
      { name: 'Supabase',    logo: '/images/skills/supabase.svg' },
      { name: 'Redis' },
      { name: 'AWS (EC2 · S3)', logo: '/images/skills/aws_light.svg' },
      { name: 'Docker' },
      { name: 'GCP',         logo: '/images/skills/google-cloud.svg' },
      { name: 'Vercel',      logo: '/images/skills/vercel.svg' },
      { name: 'Render',      logo: '/images/skills/render_white.svg' },
      { name: 'Git',         logo: '/images/skills/git.svg' },
      { name: 'GitHub' },
    ],
  },
  {
    label: 'Soft Skills',
    items: [
      { name: 'Adaptabilité',       logo: '/images/skills/adaptability.webp' },
      { name: 'Leadership',         logo: '/images/skills/leadership.webp' },
      { name: 'Communication',      logo: '/images/skills/communication.webp' },
      { name: 'Pensée stratégique', logo: '/images/skills/strategic-thinking.webp' },
      { name: 'Autodidacte',        logo: '/images/skills/self-learning.webp' },
      { name: 'Travail en équipe',  logo: '/images/skills/teamwork.webp' },
      { name: 'Créativité',         logo: '/images/skills/creativity.webp' },
    ],
  },
  {
    label: 'Langues',
    items: [
      { name: 'Français — natif',              logo: '/images/skills/french.webp' },
      { name: 'Anglais — courant (bilingue)',  logo: '/images/skills/english.webp' },
    ],
  },
];

export interface TimelineEntry {
  readonly tag: string;
  readonly text: string;
}

export const TIMELINE: readonly TimelineEntry[] = [
  {
    tag: '2019—2024',
    text: 'St Thomas Comprehensive High School — GCE O Level puis A Level',
  },
  {
    tag: '2024—2028',
    text: 'Institut Universitaire de la Côte (IUC), Douala — Bachelor in Computer Science Engineering, en cours',
  },
  { tag: 'Fév 2025', text: 'CampusSphere — CEO & Frontend Developer' },
  {
    tag: 'Aout 2026',
    text: 'Formation en Architecture Logiciel — Orange Digital Center Douala',
  },
  { tag: 'Dec 2025', text: 'Lauréat — AWS Santa Challenge' },
  { tag: 'Fév 2026', text: 'AgriGuard — Co-fondateur, Tech & Product Lead' },
  { tag: 'Fév 2026', text: 'Lauréat — Hult Prize OnCampus, IUC · avec AgriGuard' },

  {
    tag: 'Juin - Sep 2026',
    text: 'Angular Talent Lab — Orange Digital Center Douala, 14 semaines',
  },
];

export interface Foundation {
  readonly title: string;
  readonly desc: string;
}

/**
 * N.O.A.H n'invente pas de champ théorique : il opérationnalise des constructs
 * établis. Chaque entrée dit ce que la théorie justifie *dans le code actuel* —
 * ne jamais y glisser un mécanisme de la roadmap (EWMA, CUSUM), c'est
 * exactement le décalage vocabulaire/substance que le projet s'interdit.
 */
export const NOAH_FOUNDATIONS: readonly Foundation[] = [
  {
    title: 'Self-discrepancy theory — Higgins, 1987',
    desc: "Rôle + ancres = le soi idéal, les logs = le soi actuel ; le score de dérive est l'écart mesuré entre les deux.",
  },
  {
    title: "Contrôle de l'autorégulation — Carver & Scheier, 1982",
    desc: "Boucle perception → comparaison au standard → détection d'écart : c'est littéralement le pipeline signal → analyse → dérive → état.",
  },
  {
    title: 'Contrôle statistique de processus',
    desc: "Justifie les fenêtres glissantes et les seuils de répétition, plutôt qu'une réaction à un point isolé.",
  },
  {
    title: 'Self-report validity gap — Steele',
    desc: "L'auto-rapport diverge du comportement réel pour protéger l'image de soi : c'est précisément ce que mesure le score d'authenticité.",
  },
  {
    title: 'Identity-based motivation — Oyserman',
    desc: "La saillance répétée de l'identité visée change l'interprétation de l'effort : le check-in quotidien est un mécanisme anti-dérive, pas qu'une mesure.",
  },
];

/* ─────────────────────────────────────────────────────────────
   Contributions & projets secondaires
───────────────────────────────────────────────────────────── */

export interface Contribution {
  readonly title: string;
  readonly role: string;
  readonly context: string;
  readonly stack: readonly string[];
  readonly url?: string;
  readonly githubUrl?: string;
  /** Courte période ou statut, ex: "2025 · En cours" */
  readonly period: string;
  /** Tag visuel, ex: "Open Source", "Hackathon", "Freelance" */
  readonly tag: string;
}

export const CONTRIBUTIONS: readonly Contribution[] = [
  {
    title: 'Hult Prize OnCampus IUC 2026',
    role: 'Co-fondateur · 1er Prix',
    context:
      "Compétition entrepreneuriale internationale organisée sur le campus IUC Douala. " +
      "AgriGuard a remporté le 1er Prix de l'étape OnCampus avec son système d'alertes climatiques SMS pour les petits agriculteurs camerounais.",
    stack: ['Pitch', 'Business Model', 'Impact Social'],
    period: 'Fév 2026',
    tag: 'Distinction',
  },
  {
    title: 'AWS Santa Challenge',
    role: 'Participant · Co-lauréat',
    context:
      'Compétition cloud AWS organisée en décembre 2025. ' +
      "Conception et déploiement d'une solution cloud sur AWS en conditions de hackathon.",
    stack: ['AWS', 'Cloud'],
    period: 'Déc 2025',
    tag: 'Distinction',
  },
  {
    title: 'DevFest Douala 2026',
    role: 'Frontend Developer — Angular',
    context:
      'Contribution au développement du site officiel du DevFest Douala 2026, ' +
      'conférence tech organisée par le GDG Douala. ' +
      'Développement frontend des pages publiques et intégration des designs.',
    stack: ['Angular', 'TypeScript', 'TailwindCSS'],
    period: '2026',
    tag: 'Communauté',
  },
];

/** Footer / contact endpoints. */
export const CONTACT = {
  email: 'hello@nlend-max.me',
  phone: '+237 6 99 40 47 59',
  city: 'Bonamoussadi, Douala — Cameroun',
  github: 'https://github.com/MaxPrime7097',
  linkedin: 'https://www.linkedin.com/in/nlend-max-6a4792330',
  instagram: 'https://instagram.com/primemax7',
  cvUrl: '/docs/nlend_max_cv_software_engineer_ai_&_full-stack_developer.pdf',
  cvFilename: 'nlend_max_cv_software_engineer_ai_&_full-stack_developer.pdf',
} as const;

/** Portrait de la section « À propos ». */
export const PORTRAIT: Media = {
  src: '/images/max-portrait.webp',
  alt: 'Portrait de Nlend Max',
};
