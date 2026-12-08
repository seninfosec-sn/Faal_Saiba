export const fr = {
  meta: {
    documentTitle: 'Passeport professionnel',
    skip: 'Aller au contenu',
  },

  nav: {
    about: 'Profil',
    experience: 'Missions',
    projects: 'Dossiers',
    certifications: 'Accréditations',
    contact: 'Contact',
    langLabel: 'Langue du site',
  },

  bio: {
    profession: 'Cybersécurité & GRC',
    fields: {
      specialities: { label: 'Spécialités', value: 'ISO 27001 · Continuité d’activité · IAM' },
      education: { label: 'Formation', value: 'Audit SI & gouvernance de l’IA — Executive Master, Paris Dauphine-PSL' },
      experience: { label: 'Expérience', value: '10+ ans d’ICT — CAFAC · OACI · UNHCR' },
      base: { label: 'Base', value: 'Dakar, Sénégal · mobilité internationale' },
      languages: { label: 'Langues', value: 'Français · English' },
      status: { label: 'Statut', value: 'Ouverte aux opportunités' },
    },
    contactButton: 'Me contacter',
    cvButton: 'Télécharger le CV',
    photoAlt: 'Portrait de Faal Saiba',
  },

  about: {
    sectionTitle: 'Profil',
    paragraphs: [
      "Professionnelle de la cybersécurité avec une double expertise <strong>technique et GRC</strong>, je conçois et déploie des dispositifs de sécurité adaptés aux environnements internationaux complexes — des zones de terrain au siège des organisations onusiennes.",
      "Ma trajectoire — de la maintenance réseau en 2007 jusqu'au Master Paris Dauphine-PSL en cours — reflète une progression délibérée vers <strong>les enjeux stratégiques de la cybersécurité</strong> : audit NIST, gestion des risques, IA et gouvernance des SI.",
      "Je m'épanouis là où la sécurité rencontre la complexité opérationnelle : systèmes multi-sites, équipes pluridisciplinaires, environnements à haute disponibilité.",
    ],
    skills: {
      sectionTitle: 'Mentions',
      categories: [
        {
          name: 'GRC & Audit',
          tags: ['ISO 27001', 'Continuité d’activité', 'NIST CSF', 'NIST AI RMF', 'Gestion des risques', 'IAM', 'DLP', 'Incident Response'],
        },
        {
          name: 'Technique',
          tags: ['pfSense / Fortinet', 'SIEM (Wazuh, QRadar)', 'Azure / Entra ID', 'Qualys', 'Elastic Stack'],
        },
        {
          name: 'Management',
          tags: ["Gestion d'équipe", 'Sensibilisation users', 'Politiques de sécurité', 'ITIL V4'],
        },
      ],
    },
  },

  experience: {
    sectionTitle: 'Missions',
    entryLabel: 'Entrée',
    jobs: [
      {
        code: 'CAFAC',
        place: 'Dakar',
        title: 'ICT Associate — Réseaux, Systèmes & Sécurité',
        org: "CAFAC · Commission Africaine de l'Aviation Civile",
        date: '2023 – Présent',
        achievements: [
          'Déployé et administré des <strong>pare-feux pfSense</strong> avec supervision temps réel via ntopng — réduction des incidents réseau non détectés',
          "Implémenté <strong>Microsoft Azure et Entra ID</strong>, centralisant la gestion des identités pour toute l'organisation",
          'Mis en place un service desk sécurisé (Freshdesk) améliorant le temps de réponse aux incidents IT',
          'Piloté la numérisation sécurisée des documents institutionnels (SharePoint, OneDrive)',
        ],
      },
      {
        code: 'OACI',
        place: 'Dakar',
        title: 'ICT Associate — Réseaux, Systèmes & Sécurité',
        org: 'OACI (ICAO) · Bureau régional WACAF, Dakar',
        date: 'Nov 2022 – Août 2023',
        achievements: [
          "Maintenu et sécurisé l'ensemble des <strong>systèmes et réseaux</strong> couvrant l'Afrique de l'Ouest et Centrale",
          'Déployé et configuré les contrôleurs Wi-Fi, commutateurs et équipements de sécurité réseau',
          'Géré les contractants IT externes et supervisé les audits de conformité technique',
        ],
      },
      {
        code: 'CCDOC',
        place: 'SOC',
        title: 'Junior Cyber Security Analyst',
        org: 'CCDOC · Colombe Cyber Defense Operations Center',
        date: 'Oct 2022 – Nov 2022',
        achievements: [
          "Supervision des outils de sécurité du système d'information",
          'Réponse aux incidents de sécurité et support client',
          'Surveillance continue des menaces et vulnérabilités',
        ],
      },
      {
        code: 'UNHCR',
        place: 'Tchad',
        title: 'IT & Security Lead — Sous-délégation',
        org: 'UNHCR · Agence des Nations Unies pour les réfugiés, Tchad',
        date: 'Mai 2017 – Juil 2023',
        achievements: [
          '<strong>Supervisé une équipe IT de 5 personnes</strong> et sécurisé un parc de 100+ utilisateurs en zone de terrain',
          'Déployé et sécurisé les infrastructures réseau et serveurs dans un environnement à haute contrainte opérationnelle',
          'Installé et géré les technologies de communication (VSAT, radio HF/VHF) pour les opérations humanitaires',
          'Rédigé et mis en œuvre les politiques de sécurité et procédures IT de la sous-délégation',
        ],
      },
    ],
  },

  projects: {
    sectionTitle: 'Dossiers',
    folderLabel: 'Dossier',
    outcomeLabel: 'Résultat',
    items: [
      {
        ref: 'NIST CSF',
        name: 'Évaluation NIST CSF — Enterprise Wide',
        description: "Conduite d'une évaluation complète de la maturité cybersécurité d'une organisation selon le référentiel NIST Cybersecurity Framework, dans le cadre du Master Dauphine-PSL.",
        impact: 'Cartographie des risques + feuille de route de remédiation priorisée',
      },
      {
        ref: 'AI RMF',
        name: 'Audit IA — NIST AI RMF',
        description: "Audit de systèmes d'intelligence artificielle selon le référentiel NIST AI Risk Management Framework, évaluant gouvernance, biais et risques liés aux données.",
        impact: 'Cadre de gouvernance IA livré avec recommandations opérationnelles',
      },
      {
        ref: 'SIEM',
        name: 'Déploiement SIEM — Elastic Stack',
        description: "Installation et configuration d'un stack Elasticsearch/Kibana sur serveur Ubuntu pour la centralisation des logs et la détection d'anomalies en temps réel.",
        impact: 'Visibilité unifiée des événements de sécurité en production',
      },
      {
        ref: 'UNHCR',
        name: 'Sécurisation infrastructure UNHCR · Tchad',
        description: "Déploiement et sécurisation d'une infrastructure réseau complète (VSAT, firewalls, serveurs) pour une sous-délégation ONU en environnement humanitaire contraint.",
        impact: '100+ utilisateurs sécurisés · équipe IT de 5 personnes managée',
      },
    ],
  },

  certifications: {
    sectionTitle: 'Accréditations',
    certified: 'Certifié',
  },

  contact: {
    sectionTitle: 'Ouverte aux nouvelles missions',
    intro: "Opportunités en cybersécurité — GRC, audit des systèmes d'information, sécurité des infrastructures ou rôles SOC. Mobilité internationale depuis Dakar.",
    labels: { email: 'Email', phone: 'Téléphone', location: 'Localisation' },
    locationFull: 'Dakar, Sénégal · Mobilité internationale',
    rolesLabel: 'Postes recherchés',
    roles: ['GRC & Audit SI', 'Sécurité des infrastructures', 'Analyste SOC'],
    buttonText: 'Envoyer un message',
    cvButton: 'Télécharger le CV',
  },

  cvGate: {
    title: 'Télécharger le CV',
    intro: 'Indiquez votre adresse e-mail professionnelle pour lancer le téléchargement.',
    label: 'Adresse e-mail professionnelle',
    placeholder: 'prenom.nom@entreprise.com',
    submit: 'Télécharger le CV',
    submitting: 'Vérification…',
    close: 'Fermer',
    privacy: "Votre adresse sert uniquement à autoriser le téléchargement. Elle n'est ni conservée ni ajoutée à une liste de diffusion.",
    errors: {
      empty: 'Saisissez votre adresse e-mail professionnelle.',
      format: 'Vérifiez le format de votre adresse e-mail.',
      domain: "Utilisez l'adresse e-mail fournie par votre organisation.",
    },
    failed: "Le téléchargement a échoué. Vérifiez votre connexion puis réessayez.",
    retry: 'Réessayer',
    success: 'Le téléchargement a démarré. Merci !',
  },

  footer: {
    portfolio: 'Portfolio cybersécurité',
    location: 'Dakar, Sénégal',
  },
} as const
