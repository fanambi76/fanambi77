import photo from './assets/photo-ronde.jpg'
import cvFr from './assets/CV-Fanambinantsoa-Haja-FR.pdf'
import cvEn from './assets/CV-Fanambinantsoa-Haja-EN.pdf'

import logoAsja from './assets/logo-asja.jpg'
import logoLycee from './assets/logo-lycee.jpg'

const GH = 'https://github.com/fanambi76'
const TH = `${GH}/threat-hunting-linux-lab`

export const profile = {
  name: 'Fanambinantsoa Haja',
  brand: 'Fanambi',
  photo,
  email: 'fanambinantsoah6@gmail.com',
  phone: '+261 34 57 992 98',
  whatsapp: 'https://wa.me/261345799298',
  linkedin: 'https://linkedin.com/in/fanambi76',
  github: GH,
  location: 'Antsirabe 110, Madagascar',
  cv: { fr: cvFr, en: cvEn },
}

export const ui = {
  fr: {
    nav: { about: 'À propos', skills: 'Compétences', lab: 'Mon lab', projects: 'Projets', education: 'Formation', contact: 'Contact' },
    available: 'Disponible pour un stage',
    intro: 'Étudiant en réseaux informatiques et télécommunications, je m’entraîne à détecter, trier et documenter des alertes de sécurité dans mon propre lab Wazuh.',
    contactBtn: 'Me contacter', projectsBtn: 'Voir mes projets', cvBtn: 'Télécharger mon CV', cvFr: 'CV Français', cvEn: 'CV Anglais', scroll: 'Faites défiler',
    aboutTitle: 'À propos',
    about: [
      'Je vise un stage de SOC Analyst N1 à Antananarivo pour apprendre le travail d’un SOC aux côtés d’une équipe.',
      'Je progresse par étapes et je vérifie chaque résultat : une règle n’est terminée que lorsqu’elle déclenche l’alerte attendue.',
      'Je renforce actuellement l’administration système (Linux et Windows) et l’administration réseau.',
    ],
    skillsTitle: 'Compétences techniques', skillsIntro: 'Les outils que je pratique dans mes projets et mes cours.',
    labTitle: 'Mon lab SOC', labIntro: 'Choisissez une alerte pour voir comment je la traite.',
    checks: 'Ce que je vérifie', decision: 'Décision', playbook: 'Lire le playbook', level: 'niv.',
    coverage: 'Techniques MITRE ATT&CK couvertes',
    projectsTitle: 'Projets', projectsIntro: 'Code et documentation sur GitHub.', repo: 'Voir le dépôt',
    educationTitle: 'Formation', ongoing: 'En cours',
    contactTitle: 'Contact',
    contactCall: 'Vous avez un stage à proposer, ou vous connaissez quelqu’un qui pourrait m’aider ? Envoyez-moi un e-mail ou un message WhatsApp.',
    byMail: 'Envoyer un e-mail', byWhatsapp: 'Écrire sur WhatsApp', subject: 'Proposition de stage',
    phone: 'Téléphone', location: 'Localisation', built: 'Développé avec', theme: 'Changer de thème', menu: 'Menu',
  },
  en: {
    nav: { about: 'About', skills: 'Skills', lab: 'My lab', projects: 'Projects', education: 'Education', contact: 'Contact' },
    available: 'Available for an internship',
    intro: 'Computer networks and telecommunications student. I practise detecting, triaging and documenting security alerts in my own Wazuh lab.',
    contactBtn: 'Contact me', projectsBtn: 'View projects', cvBtn: 'Download my CV', cvFr: 'French CV', cvEn: 'English CV', scroll: 'Scroll to explore',
    aboutTitle: 'About me',
    about: [
      'I am looking for a Tier 1 SOC Analyst internship in Antananarivo, to learn SOC work alongside a team.',
      'I move step by step and verify every result: a rule is only done when it raises the expected alert.',
      'I am currently strengthening my Linux, Windows and network administration skills.',
    ],
    skillsTitle: 'Technical skills', skillsIntro: 'Tools I use in my projects and coursework.',
    labTitle: 'My SOC lab', labIntro: 'Pick an alert to see how I handle it.',
    checks: 'What I check', decision: 'Decision', playbook: 'Read the playbook (in French)', level: 'lvl',
    coverage: 'MITRE ATT&CK techniques covered',
    projectsTitle: 'Projects', projectsIntro: 'Code and documentation on GitHub.', repo: 'View repository',
    educationTitle: 'Education', ongoing: 'In progress',
    contactTitle: 'Contact',
    contactCall: 'Do you have an internship to offer, or know someone who could help me? Send me an email or a WhatsApp message.',
    byMail: 'Send an email', byWhatsapp: 'Message me on WhatsApp', subject: 'Internship offer',
    phone: 'Phone', location: 'Location', built: 'Built with', theme: 'Switch theme', menu: 'Menu',
  },
}

export const skills = [
  { icon: 'shield', title: { fr: 'Détection et SIEM', en: 'Detection and SIEM' }, items: ['Wazuh', 'Sigma', 'MITRE ATT&CK', 'Playbooks'] },
  { icon: 'logs', title: { fr: 'Logs et télémétrie', en: 'Logs and telemetry' }, items: ['auditd', 'Sysmon for Linux', 'Grafana Loki', 'Promtail'] },
  { icon: 'linux', title: { fr: 'Système', en: 'Systems' }, items: ['Linux', 'Debian', 'Kali Linux', 'Ubuntu', 'UFW', 'Fail2Ban'] },
  { icon: 'network', title: { fr: 'Réseau', en: 'Networking' }, items: ['GNS3', { fr: 'Routage', en: 'Routing' }, 'ACL', 'DHCP', 'VLAN', 'VLSM'] },
  { icon: 'code', title: { fr: 'Scripts et automatisation', en: 'Scripting and automation' }, items: ['Python', 'Bash', 'Ansible'] },
  { icon: 'server', title: { fr: 'Virtualisation et conteneurisation', en: 'Virtualization and containerization' }, items: ['QEMU/KVM', 'VMware', 'Docker'] },
  { icon: 'robot', title: { fr: 'Assistants virtuels (IA)', en: 'AI assistants' }, items: ['Claude', 'Grok'] },
]

export const alerts = [
  { id: '100310', level: 12, technique: 'T1003.008', link: 'T1003.008-credential-dump',
    fr: { title: 'Lecture de /etc/shadow', checks: ['Qui a lancé la commande (auid, uid), depuis quelle session ?', 'Quelle commande a lu le fichier, et vers où ?', 'Y a-t-il eu une élévation de privilèges juste avant ?'], action: 'Lecture non justifiée : escalader au N2 et préparer la rotation des mots de passe.' },
    en: { title: '/etc/shadow was read', checks: ['Who ran the command (auid, uid), from which session?', 'Which command read the file, and where did the output go?', 'Was there a privilege escalation just before?'], action: 'Unjustified read: escalate to Tier 2 and prepare password rotation.' } },
  { id: '100410', level: 12, technique: 'T1070.002', link: 'T1070.002-clear-logs',
    fr: { title: 'Suppression de logs', checks: ['Est-ce logrotate, dpkg ou un autre processus connu ?', 'Quel fichier, avec quelle commande (rm, truncate, shred) ?', 'Que montrent les événements de la même fenêtre ?'], action: 'Effacement manuel hors maintenance : escalader avec la chronologie.' },
    en: { title: 'Logs deleted', checks: ['Is it logrotate, dpkg or another known process?', 'Which file, with which command (rm, truncate, shred)?', 'What do events in the same time window show?'], action: 'Manual deletion outside maintenance: escalate with a timeline.' } },
  { id: '100510', level: 12, technique: 'T1105', link: 'T1105-ingress',
    fr: { title: 'Exécution de curl ou wget', checks: ['Administrateur ou script légitime ?', 'Quelle URL, et où le fichier a-t-il été écrit ?', 'Le fichier a-t-il été exécuté ensuite ?'], action: 'Source inconnue suivie d’une exécution : escalader et isoler l’hôte selon la procédure.' },
    en: { title: 'curl or wget executed', checks: ['A legitimate admin or script?', 'Which URL, and where was the file written?', 'Was the file executed afterwards?'], action: 'Unknown source followed by execution: escalate and isolate the host per procedure.' } },
  { id: '100100', level: 10, technique: 'T1053.003', link: 'T1053.003-cron',
    fr: { title: 'Tâche cron modifiée', checks: ['Lire le fichier ou la crontab concernée.', 'Identifier l’acteur : auid, exe, cwd, session.', 'Écarter les faux positifs connus : auditctl, dpkg.'], action: 'Commande suspecte : relever les IOC et escalader avant nettoyage.' },
    en: { title: 'Cron job modified', checks: ['Read the file or crontab involved.', 'Identify the actor: auid, exe, cwd, session.', 'Rule out known false positives: auditctl, dpkg.'], action: 'Suspicious command: record IOCs and escalate before cleaning up.' } },
].map((a) => ({ ...a, link: `${TH}/blob/HEAD/docs/playbooks/${a.link}.md` }))

export const techniques = ['T1053.002', 'T1053.003', 'T1059.004', 'T1003.008', 'T1070.002', 'T1105', 'T1548.001', 'T1021.004', 'T1098.004']

export const projects = [
  { name: 'Threat Hunting Linux Lab', repo: TH, tags: ['Wazuh', 'auditd', 'Sysmon', 'Sigma'],
    fr: 'Simulation d’attaques sur une VM Debian, détection dans Wazuh, règles Sigma et playbooks d’investigation.', en: 'Attack simulation on a Debian VM, detection in Wazuh, Sigma rules and investigation playbooks.' },
  { name: 'Wazuh SOC', repo: `${GH}/wazuh-soc`, tags: ['Wazuh', 'Docker', 'Ansible', 'Python'],
    fr: 'Mini-SOC avec FIM, rootcheck, évaluation CIS et alertes Slack et Gmail, vérifié par une simulation de brute-force SSH.', en: 'Mini SOC with FIM, rootcheck, CIS assessment and Slack and Gmail alerts, checked with an SSH brute-force simulation.' },
  { name: 'Log Analyzer', repo: `${GH}/log-analyzer-ia`, tags: ['Loki', 'Promtail', 'Grafana', 'Python'],
    fr: 'Collecte des logs Linux, détection des événements suspects et explication par l’API Claude.', en: 'Linux log collection, suspicious event detection and explanations through the Claude API.' },
  { name: 'Secure Linux Server', repo: `${GH}/secure-linux-server`, tags: ['Ansible', 'Vagrant', 'UFW', 'Fail2Ban'],
    fr: 'Durcissement reproductible d’un serveur : SSH, pare-feu, anti brute-force, sauvegardes.', en: 'Reproducible server hardening: SSH, firewall, brute-force protection, backups.' },
]

export const education = [
  { years: '2026 - 2027', ongoing: true, school: 'ASJA Antsirabe', logo: logoAsja,
    fr: { title: 'Licence L3 en Réseaux Informatiques / Télécommunications', text: 'Troisième année de licence, en cours.' },
    en: { title: 'Bachelor’s year 3 in Computer Networks / Telecommunications', text: 'Third year of the bachelor’s degree, in progress.' } },
  { years: '2024 - 2026', school: 'ASJA Antsirabe', logo: logoAsja,
    fr: { title: 'Informatique (tronc commun)', text: 'Étude fondamentale en informatique : parcours commun aux filières Développement d’applications, Télécommunications et Génie industriel.' },
    en: { title: 'Computer science (common core)', text: 'Computer science fundamentals, shared by the Application Development, Telecommunications and Industrial Engineering tracks.' } },
  { years: '2022 - 2023', school: 'Lycée Antanifotsy', logo: logoLycee,
    fr: { title: 'Baccalauréat scientifique (série S)', text: 'Diplôme de fin d’études secondaires, filière scientifique.' },
    en: { title: 'Science baccalaureate (series S)', text: 'Secondary school diploma, science track.' } },
]
