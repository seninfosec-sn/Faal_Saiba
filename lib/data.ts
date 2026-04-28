export const siteData = {
  personal: {
    name: 'Faal Saiba',
    title: 'GRC · Sécurité des infrastructures · SOC',
    tagline: 'Aspiring Cyber Security Professional',
    email: 'faalsaiba@gmail.com',
    phone: '+221 77 435 09 17',
    location: 'Dakar, Sénégal',
    cvUrl: '/cv-faal-saiba.pdf',
    description:
      "+10 ans d'expérience en IT et cybersécurité dans des organisations internationales (ONU, OACI). Spécialisée en gouvernance des risques, audit NIST, et défense des infrastructures critiques sur 3 continents.",
    stats: [
      { value: '10+', label: "Années d'expérience" },
      { value: '3', label: 'Continents couverts' },
      { value: '100+', label: 'Utilisateurs sécurisés' },
    ],
  },

  about: {
    paragraphs: [
      "Professionnelle de la cybersécurité avec une double expertise <strong>technique et GRC</strong>, je conçois et déploie des dispositifs de sécurité adaptés aux environnements internationaux complexes — des zones de terrain au siège des organisations onusiennes.",
      "Ma trajectoire — de la maintenance réseau en 2007 jusqu'au Master Paris Dauphine-PSL en cours — reflète une progression délibérée vers <strong>les enjeux stratégiques de la cybersécurité</strong> : audit NIST, gestion des risques, IA et gouvernance des SI.",
      "Je m'épanouis là où la sécurité rencontre la complexité opérationnelle : systèmes multi-sites, équipes pluridisciplinaires, environnements à haute disponibilité.",
    ],
    skills: [
      {
        category: 'GRC & Audit',
        variant: 'accent' as const,
        tags: ['NIST CSF', 'NIST AI RMF', 'Gestion des risques', 'IAM', 'DLP', 'Incident Response'],
      },
      {
        category: 'Technique',
        variant: 'blue' as const,
        tags: ['pfSense / Fortinet', 'SIEM (Wazuh, QRadar)', 'Azure / Entra ID', 'Qualys', 'Elastic Stack'],
      },
      {
        category: 'Management',
        variant: 'red' as const,
        tags: ["Gestion d'équipe", 'Sensibilisation users', 'Politiques de sécurité', 'ITIL V4'],
      },
    ],
  },

  experience: [
    {
      title: 'ICT Associate — Réseaux, Systèmes & Sécurité',
      org: 'CAFAC · Commission Africaine de l\'Aviation Civile',
      date: '2023 – Présent',
      achievements: [
        'Déployé et administré des <strong>pare-feux pfSense</strong> avec supervision temps réel via ntopng — réduction des incidents réseau non détectés',
        'Implémenté <strong>Microsoft Azure et Entra ID</strong>, centralisant la gestion des identités pour toute l\'organisation',
        'Mis en place un service desk sécurisé (Freshdesk) améliorant le temps de réponse aux incidents IT',
        'Piloté la numérisation sécurisée des documents institutionnels (SharePoint, OneDrive)',
      ],
    },
    {
      title: 'ICT Associate — Réseaux, Systèmes & Sécurité',
      org: 'OACI (ICAO) · Bureau régional WACAF, Dakar',
      date: 'Nov 2022 – Août 2023',
      achievements: [
        'Maintenu et sécurisé l\'ensemble des <strong>systèmes et réseaux</strong> couvrant l\'Afrique de l\'Ouest et Centrale',
        'Déployé et configuré les contrôleurs Wi-Fi, commutateurs et équipements de sécurité réseau',
        'Géré les contractants IT externes et supervisé les audits de conformité technique',
      ],
    },
    {
      title: 'Junior Cyber Security Analyst',
      org: 'CCDOC · Colombe Cyber Defense Operations Center',
      date: 'Oct 2022 – Nov 2022',
      achievements: [
        'Supervision des outils de sécurité du système d\'information',
        'Réponse aux incidents de sécurité et support client',
        'Surveillance continue des menaces et vulnérabilités',
      ],
    },
    {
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

  projects: [
    {
      icon: '⬡',
      name: 'Évaluation NIST CSF — Enterprise Wide',
      description:
        'Conduite d\'une évaluation complète de la maturité cybersécurité d\'une organisation selon le référentiel NIST Cybersecurity Framework, dans le cadre du Master Dauphine-PSL.',
      impact: 'Cartographie des risques + feuille de route de remédiation priorisée',
    },
    {
      icon: '◈',
      name: 'Audit IA — NIST AI RMF',
      description:
        'Audit de systèmes d\'intelligence artificielle selon le référentiel NIST AI Risk Management Framework, évaluant gouvernance, biais et risques liés aux données.',
      impact: 'Cadre de gouvernance IA livré avec recommandations opérationnelles',
    },
    {
      icon: '◎',
      name: 'Déploiement SIEM — Elastic Stack',
      description:
        'Installation et configuration d\'un stack Elasticsearch/Kibana sur serveur Ubuntu pour la centralisation des logs et la détection d\'anomalies en temps réel.',
      impact: 'Visibilité unifiée des événements de sécurité en production',
    },
    {
      icon: '◻',
      name: 'Sécurisation infrastructure UNHCR · Tchad',
      description:
        "Déploiement et sécurisation d'une infrastructure réseau complète (VSAT, firewalls, serveurs) pour une sous-délégation ONU en environnement humanitaire contraint.",
      impact: '100+ utilisateurs sécurisés · équipe IT de 5 personnes managée',
    },
  ],

  certifications: [
    { name: "Master Audit, Conseil SI & Cybersécurité", issuer: 'Paris Dauphine-PSL', year: '2025–2026' },
    { name: 'Cisco CCNA 200-301', issuer: 'Cisco', year: '' },
    { name: 'Azure Administrator (AZ-104)', issuer: 'Microsoft', year: '' },
    { name: 'ITIL Foundation V4', issuer: 'AXELOS', year: '' },
    { name: 'Qualys Vulnerability Management', issuer: 'Qualys · Foundation', year: '' },
    { name: 'GRC Mastery — Cybersecurity', issuer: 'Paris Dauphine-PSL', year: '' },
    { name: 'Python Hands-on Labs', issuer: 'GOMYCODE', year: '' },
    { name: 'Master 1 — Gestion de la Cybersécurité', issuer: 'EDGE-LCIT Dakar', year: '2015–2016' },
  ],
}
