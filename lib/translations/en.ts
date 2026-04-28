export const en = {
  profile: {
    tagline: 'Aspiring Cyber Security Professional',
    chips: ['GRC', 'SOC', 'NIST', 'IAM', 'UN/ICAO'],
    contactButton: 'Contact',
    cvButton: 'Download Resume',
  },

  nav: {
    about: 'About',
    experience: 'Experience',
    projects: 'Projects',
    certifications: 'Certifications',
    contact: 'Contact',
  },

  about: {
    sectionTitle: 'About Me',
    paragraphs: [
      "A cybersecurity professional with dual expertise in <strong>technical and GRC</strong> domains, I design and deploy security frameworks tailored to complex international environments — from field operations to UN headquarters.",
      "My trajectory — from network maintenance in 2007 to an ongoing Master's at Paris Dauphine-PSL — reflects a deliberate progression toward <strong>the strategic challenges of cybersecurity</strong>: NIST auditing, risk management, AI, and information systems governance.",
      "I thrive where security meets operational complexity: multi-site systems, cross-disciplinary teams, high-availability environments.",
    ],
    info: {
      email: 'Email',
      phone: 'Phone',
      location: 'Location',
      experience: 'Experience',
      availability: 'Availability',
      experienceValue: '10+ years in IT & Cybersecurity',
      availabilityValue: 'Open to opportunities',
    },
    skills: {
      sectionTitle: 'My Skills',
      categories: [
        {
          name: 'GRC & Audit',
          tags: ['NIST CSF', 'NIST AI RMF', 'Risk Management', 'IAM', 'DLP', 'Incident Response'],
        },
        {
          name: 'Technical',
          tags: ['pfSense / Fortinet', 'SIEM (Wazuh, QRadar)', 'Azure / Entra ID', 'Qualys', 'Elastic Stack'],
        },
        {
          name: 'Management',
          tags: ['Team Leadership', 'Security Awareness', 'Security Policies', 'ITIL V4'],
        },
      ],
    },
  },

  experience: {
    sectionTitle: 'My Experience',
    jobs: [
      {
        title: 'ICT Associate — Networks, Systems & Security',
        org: 'CAFAC · African Civil Aviation Commission',
        date: '2023 – Present',
        achievements: [
          'Deployed and administered <strong>pfSense firewalls</strong> with real-time monitoring via ntopng — reducing undetected network incidents',
          'Implemented <strong>Microsoft Azure and Entra ID</strong>, centralizing identity management for the entire organization',
          'Set up a secure help desk system (Freshdesk) improving IT incident response time',
          'Led the secure digitization of institutional documents (SharePoint, OneDrive)',
        ],
      },
      {
        title: 'ICT Associate — Networks, Systems & Security',
        org: 'ICAO · WACAF Regional Office, Dakar',
        date: 'Nov 2022 – Aug 2023',
        achievements: [
          'Maintained and secured all <strong>systems and networks</strong> covering West and Central Africa',
          'Deployed and configured Wi-Fi controllers, switches, and network security equipment',
          'Managed external IT contractors and supervised technical compliance audits',
        ],
      },
      {
        title: 'Junior Cyber Security Analyst',
        org: 'CCDOC · Colombe Cyber Defense Operations Center',
        date: 'Oct 2022 – Nov 2022',
        achievements: [
          'Supervised information system security tools',
          'Responded to security incidents and provided customer support',
          'Continuous monitoring of threats and vulnerabilities',
        ],
      },
      {
        title: 'IT & Security Lead — Sub-delegation',
        org: 'UNHCR · United Nations Refugee Agency, Chad',
        date: 'May 2017 – Jul 2023',
        achievements: [
          '<strong>Supervised an IT team of 5</strong> and secured 100+ users in a field environment',
          'Deployed and secured network and server infrastructure in a highly operationally constrained environment',
          'Installed and managed communication technologies (VSAT, HF/VHF radio) for humanitarian operations',
          'Drafted and implemented security policies and IT procedures for the sub-delegation',
        ],
      },
    ],
  },

  projects: {
    sectionTitle: 'My Projects',
    items: [
      {
        icon: '⬡',
        name: 'NIST CSF Assessment — Enterprise Wide',
        description: "Conducted a comprehensive cybersecurity maturity evaluation of an organization using the NIST Cybersecurity Framework, as part of the Dauphine-PSL Master's program.",
        impact: 'Risk mapping + prioritized remediation roadmap',
      },
      {
        icon: '◈',
        name: 'AI Audit — NIST AI RMF',
        description: 'Audit of artificial intelligence systems using the NIST AI Risk Management Framework, evaluating governance, bias, and data-related risks.',
        impact: 'AI governance framework delivered with operational recommendations',
      },
      {
        icon: '◎',
        name: 'SIEM Deployment — Elastic Stack',
        description: 'Installation and configuration of an Elasticsearch/Kibana stack on Ubuntu server for log centralization and real-time anomaly detection.',
        impact: 'Unified visibility of security events in production',
      },
      {
        icon: '◻',
        name: 'UNHCR Chad Infrastructure Security',
        description: 'Deployment and security of complete network infrastructure (VSAT, firewalls, servers) for a UN sub-delegation in a constrained humanitarian environment.',
        impact: '100+ users secured · 5-person IT team managed',
      },
    ],
  },

  certifications: {
    sectionTitle: 'Certifications & Education',
    certified: 'Certified',
  },

  contact: {
    sectionTitle: 'Contact Me',
    intro: 'Open to cybersecurity opportunities — GRC, information systems audit, infrastructure security, or SOC roles. International mobility from Dakar.',
    labels: { email: 'Email', phone: 'Phone', location: 'Location' },
    locationFull: 'Dakar, Senegal · International mobility',
    availabilityLabel: 'Availability:',
    statusPrefix: 'Open to',
    statusAccent: 'new opportunities',
    roles: ['GRC & Information Systems Audit', 'Infrastructure Security', 'SOC Analyst'],
    buttonText: 'Send a message →',
  },

  footer: {
    portfolio: 'Cybersecurity Portfolio',
    location: 'Dakar, Senegal',
  },
} as const
