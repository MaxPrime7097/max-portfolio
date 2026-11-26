export type Lang = 'fr' | 'en';

export interface UiCopy {
  readonly meta: {
    readonly homeTitle: string;
    readonly homeDescription: string;
    readonly notFoundTitle: string;
  };
  readonly nav: {
    readonly about: string;
    readonly experience: string;
    readonly projects: string;
    readonly stack: string;
    readonly contact: string;
    readonly cvShort: string;
    readonly cvDownload: string;
    readonly mainNavAria: string;
    readonly openMenuAria: string;
    readonly closeMenuAria: string;
    readonly toLightMode: string;
    readonly toDarkMode: string;
    readonly lightModeLabel: string;
    readonly darkModeLabel: string;
    readonly switchLangAria: string;
  };
  readonly hero: {
    readonly tagline: string;
    readonly ctaProjects: string;
    readonly ctaContact: string;
    readonly quote: string;
    readonly scroll: string;
  };
  readonly about: {
    readonly title: string;
    readonly p1: string;
    readonly p2: string;
    readonly p3: string;
    readonly quote: string;
    readonly quoteCite: string;
    readonly portraitAlt: string;
  };
  readonly experience: {
    readonly title: string;
    readonly subtitle: string;
    readonly viewCaseStudy: string;
    readonly educationTitle: string;
  };
  readonly projects: {
    readonly title: string;
    readonly countWords: readonly string[];
    readonly subtitleSuffix: string;
    readonly quote: string;
    readonly versionsSuffix: string;
  };
  readonly distinctions: {
    readonly eyebrow: string;
    readonly subtitle: string;
    readonly viewProject: string;
    readonly code: string;
  };
  readonly stack: {
    readonly title: string;
    readonly subtitle: string;
  };
  readonly contact: {
    readonly title: string;
    readonly subtitle: string;
    readonly receivedTitle: string;
    readonly receivedLine1: string;
    readonly receivedLine2: string;
    readonly sendAnother: string;
    readonly honeypotLabel: string;
    readonly namePlaceholder: string;
    readonly emailPlaceholder: string;
    readonly messagePlaceholder: string;
    readonly submit: string;
    readonly sending: string;
    readonly errorPrefix: string;
    readonly city: string;
  };
  readonly footer: {
    readonly tagline: string;
    readonly quote: string;
    readonly quickNavAria: string;
    readonly rights: string;
    readonly builtWith: string;
  };
  readonly backToTop: {
    readonly aria: string;
  };
  readonly detail: {
    readonly notFoundEyebrow: string;
    readonly notFoundTitle: string;
    readonly notFoundBody: string;
    readonly backHome: string;
    readonly back: string;
    readonly archiveBadge: string;
    readonly archiveNotice: string;
    readonly backToLatest: string;
    readonly currentTag: string;
    readonly archiveTag: string;
    readonly visitProduct: string;
    readonly inDevelopment: string;
    readonly sourceCode: string;
    readonly roleLabel: string;
    readonly teamLabel: string;
    readonly stackLabel: string;
    readonly statusLabel: string;
    readonly historyHeader: string;
    readonly versionsWord: string;
    readonly showDiff: string;
    readonly hideDiff: string;
    readonly versionsAria: string;
    readonly closeDiffAria: string;
    readonly diffAddedIn: string;
    readonly diffEvolved: string;
    readonly diffResolved: string;
    readonly diffStackEvolution: string;
    readonly diffKeptSuffix: string;
    readonly whatWasBuiltEyebrow: string;
    readonly whatWasBuiltTitle: string;
    readonly shotsHint: string;
    readonly zoomLabel: string;
    readonly defaultCalloutLabel: string;
    readonly stackEyebrow: string;
    readonly stackTitle: string;
    readonly compareStack: string;
    readonly learningEyebrow: string;
    readonly learningTitle: string;
    readonly workedTitle: string;
    readonly didntTitle: string;
    readonly resolvedIn: string;
    readonly nextEyebrow: string;
    readonly nextTitleCurrent: string;
    readonly nextTitleArchivePrefix: string;
    readonly shippedIn: string;
    readonly viewLiveProduct: string;
    readonly prevProject: string;
    readonly nextProject: string;
    readonly prevNextAria: string;
    readonly closeLightboxAria: string;
    readonly prevShotAria: string;
    readonly nextShotAria: string;
  };
}

export const UI_COPY: Record<Lang, UiCopy> = {
  fr: {
    meta: {
      homeTitle: 'Nlend Max — Software Engineer | AI & Full-Stack Developer',
      homeDescription:
        'Nlend Max — Software Engineer, AI & Full-Stack Developer. Produits numériques déployés : CampusSphere, Sphera, AgriGuard et Certeo.',
      notFoundTitle: 'Projet introuvable',
    },
    nav: {
      about: 'À propos',
      experience: 'Expérience',
      projects: 'Projets',
      stack: 'Compétences',
      contact: 'Contact',
      cvShort: 'CV',
      cvDownload: 'Télécharger mon CV',
      mainNavAria: 'Navigation principale',
      openMenuAria: 'Ouvrir le menu',
      closeMenuAria: 'Fermer le menu',
      toLightMode: 'Passer en mode clair',
      toDarkMode: 'Passer en mode sombre',
      lightModeLabel: 'Mode clair',
      darkModeLabel: 'Mode sombre',
      switchLangAria: 'Passer en anglais',
    },
    hero: {
      tagline:
        'Je conçois et développe des produits numériques qui répondent à des problèmes concrets, en combinant software engineering, IA et entrepreneuriat. Je cherche à créer des solutions utiles, accessibles et adaptées aux réalités locales.',
      ctaProjects: 'Voir mes projets',
      ctaContact: 'Me contacter',
      quote: '« Parler ne coûte rien. Montre-moi le code. »',
      scroll: 'Scroll',
    },
    about: {
      title: '01 — À propos',
      p1: "Je suis Max, étudiant en génie informatique à l'IUC Douala et builder dans l'âme. J'ai commencé à coder parce que j'avais des problèmes autour de moi sans réponse concrète. Alors j'essaye de construire les réponses moi-même.",
      p2: "Ce qui me drive vraiment c'est de combiner software engineering, IA et entrepreneuriat pour créer des choses qui servent vraiment les gens. Pas des projets vitrine. Des produits déployés, testés, utilisés. Je veux que la technologie soit accessible et adaptée aux réalités africaines, pas copiée-collée d'ailleurs sans réfléchir.",
      p3: "En dehors du code, je m'intéresse à la musique, au gaming, au développement personnel et à tout ce qui touche à la créativité.",
      quote:
        "« La meilleure technologie n'est pas la plus sophistiquée, c'est celle qui correspond exactement au contexte réel de la personne qu'on essaie de servir. »",
      quoteCite: '— Ma philosophie',
      portraitAlt: 'Portrait de Nlend Max',
    },
    experience: {
      title: '02 — Expérience',
      subtitle: 'Expérience professionnelle en équipe et parcours académique.',
      viewCaseStudy: "Voir l'étude de cas",
      educationTitle: 'Formation académique',
    },
    projects: {
      title: '03 — Projets',
      countWords: ['Zéro', 'Un', 'Deux', 'Trois', 'Quatre', 'Cinq', 'Six'],
      subtitleSuffix: "produits construits et déployés. Chacun part d'un vrai problème, pas d'une idée abstraite.",
      quote: "« La phrase la plus dangereuse de la langue est : 'On a toujours fait comme ça.' »",
      versionsSuffix: 'versions',
    },
    distinctions: {
      eyebrow: 'Distinctions & Engagements',
      subtitle: 'Prix obtenus en compétitions tech et contributions à la communauté locale.',
      viewProject: 'Voir le projet',
      code: 'Code',
    },
    stack: {
      title: '04 — Compétences',
      subtitle: "Les outils que j'utilise au quotidien, classés par domaine.",
    },
    contact: {
      title: '05 — Contact',
      subtitle: 'Un projet, une question, une collaboration ? Écris-moi.',
      receivedTitle: 'Message reçu.',
      receivedLine1: 'Je reviens vers toi dans les plus brefs délais.',
      receivedLine2: 'En attendant, tu peux aussi me retrouver sur LinkedIn.',
      sendAnother: 'Envoyer un autre message',
      honeypotLabel: 'Ne pas remplir',
      namePlaceholder: 'Nom',
      emailPlaceholder: 'Email',
      messagePlaceholder: 'Message',
      submit: 'Envoyer',
      sending: 'Envoi…',
      errorPrefix: 'Une erreur est survenue — réessaie ou écris-moi directement à',
      city: 'Bonamoussadi, Douala — Cameroun',
    },
    footer: {
      tagline: "Je construis des produits pensés pour les réalités africaines — de l'idée jusqu'au déploiement.",
      quote: "« La meilleure façon de prédire l'avenir, c'est de l'inventer. »",
      quickNavAria: 'Navigation rapide',
      rights: 'Tous droits réservés',
      builtWith: 'Fait avec Angular',
    },
    backToTop: {
      aria: 'Revenir en haut de la page',
    },
    detail: {
      notFoundEyebrow: '404 · Projet indisponible',
      notFoundTitle: 'Projet introuvable',
      notFoundBody:
        "Ce projet n'est pas publié (ou n'est plus disponible). Retourne à l'accueil pour explorer les projets actifs.",
      backHome: "Retour à l'accueil",
      back: 'Retour',
      archiveBadge: 'Archive',
      archiveNotice: 'Vous consultez une version antérieure du projet.',
      backToLatest: 'Revenir à',
      currentTag: 'Actuel',
      archiveTag: 'Archive',
      visitProduct: 'Visiter le produit',
      inDevelopment: 'En développement',
      sourceCode: 'Code source',
      roleLabel: 'Rôle',
      teamLabel: 'Équipe',
      stackLabel: 'Stack',
      statusLabel: 'Statut',
      historyHeader: 'Historique du projet',
      versionsWord: 'versions',
      showDiff: 'Voir le diff',
      hideDiff: 'Masquer le diff',
      versionsAria: 'Versions du projet',
      closeDiffAria: 'Fermer le panneau diff',
      diffAddedIn: 'Ajouté en',
      diffEvolved: 'Architecture évoluée',
      diffResolved: 'Problèmes résolus depuis',
      diffStackEvolution: 'Évolution de la stack',
      diffKeptSuffix: 'technologies conservées',
      whatWasBuiltEyebrow: '03 — What was built',
      whatWasBuiltTitle: "Ce qu'on a construit.",
      shotsHint: 'captures · cliquer pour agrandir',
      zoomLabel: 'Agrandir',
      defaultCalloutLabel: 'Problème rencontré :',
      stackEyebrow: '05 — Stack',
      stackTitle: 'Technologies utilisées',
      compareStack: 'Comparer',
      learningEyebrow: '06 — Learning',
      learningTitle: "Ce qu'on a appris.",
      workedTitle: '✓ Ce qui a marché',
      didntTitle: "✗ Ce qui n'a pas marché",
      resolvedIn: 'Corrigé en',
      nextEyebrow: '07 — Next',
      nextTitleCurrent: "Ce qu'on construit ensuite.",
      nextTitleArchivePrefix: 'Ce qui était prévu après',
      shippedIn: 'Livré en',
      viewLiveProduct: 'Voir le produit live',
      prevProject: 'Projet précédent',
      nextProject: 'Projet suivant',
      prevNextAria: 'Navigation entre projets',
      closeLightboxAria: "Fermer l'aperçu",
      prevShotAria: 'Capture précédente',
      nextShotAria: 'Capture suivante',
    },
  },
  en: {
    meta: {
      homeTitle: 'Nlend Max — Software Engineer | AI & Full-Stack Developer',
      homeDescription:
        'Nlend Max — Software Engineer, AI & Full-Stack Developer. Deployed digital products: CampusSphere, Sphera, AgriGuard and Certeo.',
      notFoundTitle: 'Project not found',
    },
    nav: {
      about: 'About',
      experience: 'Experience',
      projects: 'Projects',
      stack: 'Skills',
      contact: 'Contact',
      cvShort: 'Resume',
      cvDownload: 'Download my resume',
      mainNavAria: 'Main navigation',
      openMenuAria: 'Open menu',
      closeMenuAria: 'Close menu',
      toLightMode: 'Switch to light mode',
      toDarkMode: 'Switch to dark mode',
      lightModeLabel: 'Light mode',
      darkModeLabel: 'Dark mode',
      switchLangAria: 'Switch to French',
    },
    hero: {
      tagline:
        'I design and build digital products that solve real-world problems by combining software engineering, AI, and entrepreneurship. Focused on shipping useful, accessible software tailored to local realities.',
      ctaProjects: 'Explore projects',
      ctaContact: 'Get in touch',
      quote: '“Talk is cheap. Show me the code.”',
      scroll: 'Scroll',
    },
    about: {
      title: '01 — About',
      p1: "I'm Max, a Computer Science Engineering student at IUC Douala and a builder at heart. I started coding because I kept running into concrete problems around me with no practical solution — so I started building the answers myself.",
      p2: "What truly drives me is combining software engineering, AI, and entrepreneurship to ship products people actually use. Not showcase demos — deployed, tested, real-world software built for African realities rather than blindly copy-pasted from elsewhere.",
      p3: 'Outside of code, I enjoy music, gaming, personal growth, and anything creative.',
      quote:
        '“The best technology is not the most sophisticated one — it is the one that fits the exact real-world context of the person you are trying to serve.”',
      quoteCite: '— My philosophy',
      portraitAlt: 'Portrait of Nlend Max',
    },
    experience: {
      title: '02 — Experience',
      subtitle: 'Hands-on team engineering experience and academic background.',
      viewCaseStudy: 'Read case study',
      educationTitle: 'Education',
    },
    projects: {
      title: '03 — Projects',
      countWords: ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six'],
      subtitleSuffix: 'products built and shipped. Each starts from a real-world problem, never an abstract idea.',
      quote: '“The most dangerous phrase in the language is: ‘We’ve always done it this way.’”',
      versionsSuffix: 'releases',
    },
    distinctions: {
      eyebrow: 'Awards & Community',
      subtitle: 'Competition awards and contributions to the local tech community.',
      viewProject: 'View project',
      code: 'Code',
    },
    stack: {
      title: '04 — Skills',
      subtitle: 'The tools and technologies I work with daily, grouped by domain.',
    },
    contact: {
      title: '05 — Contact',
      subtitle: 'A project, a question, or a collaboration? Reach out.',
      receivedTitle: 'Message received.',
      receivedLine1: 'I will get back to you as soon as possible.',
      receivedLine2: 'In the meantime, feel free to connect on LinkedIn.',
      sendAnother: 'Send another message',
      honeypotLabel: 'Do not fill',
      namePlaceholder: 'Name',
      emailPlaceholder: 'Email',
      messagePlaceholder: 'Message',
      submit: 'Send',
      sending: 'Sending…',
      errorPrefix: 'Something went wrong — please try again or email me directly at',
      city: 'Bonamoussadi, Douala — Cameroon',
    },
    footer: {
      tagline: 'Building products tailored to African realities — from idea to production.',
      quote: '“The best way to predict the future is to invent it.”',
      quickNavAria: 'Quick navigation',
      rights: 'All rights reserved',
      builtWith: 'Built with Angular',
    },
    backToTop: {
      aria: 'Back to top',
    },
    detail: {
      notFoundEyebrow: '404 · Unavailable project',
      notFoundTitle: 'Project not found',
      notFoundBody:
        'This project is not published (or no longer available). Return home to explore active projects.',
      backHome: 'Back to home',
      back: 'Back',
      archiveBadge: 'Archive',
      archiveNotice: 'You are viewing an earlier release of this project.',
      backToLatest: 'Back to',
      currentTag: 'Current',
      archiveTag: 'Archive',
      visitProduct: 'Visit live product',
      inDevelopment: 'In development',
      sourceCode: 'Source code',
      roleLabel: 'Role',
      teamLabel: 'Team',
      stackLabel: 'Stack',
      statusLabel: 'Status',
      historyHeader: 'Project history',
      versionsWord: 'releases',
      showDiff: 'View diff',
      hideDiff: 'Hide diff',
      versionsAria: 'Project releases',
      closeDiffAria: 'Close diff panel',
      diffAddedIn: 'Added in',
      diffEvolved: 'Architecture evolved',
      diffResolved: 'Issues resolved since',
      diffStackEvolution: 'Stack evolution',
      diffKeptSuffix: 'technologies retained',
      whatWasBuiltEyebrow: '03 — What was built',
      whatWasBuiltTitle: 'What we built.',
      shotsHint: 'screenshots · click to zoom',
      zoomLabel: 'Expand',
      defaultCalloutLabel: 'Challenge faced:',
      stackEyebrow: '05 — Stack',
      stackTitle: 'Technologies used',
      compareStack: 'Compare',
      learningEyebrow: '06 — Learning',
      learningTitle: 'What we learned.',
      workedTitle: '✓ What worked',
      didntTitle: "✗ What didn't work",
      resolvedIn: 'Fixed in',
      nextEyebrow: '07 — Next',
      nextTitleCurrent: 'What we are building next.',
      nextTitleArchivePrefix: 'What was planned after',
      shippedIn: 'Shipped in',
      viewLiveProduct: 'Visit live product',
      prevProject: 'Previous project',
      nextProject: 'Next project',
      prevNextAria: 'Project navigation',
      closeLightboxAria: 'Close preview',
      prevShotAria: 'Previous screenshot',
      nextShotAria: 'Next screenshot',
    },
  },
};
