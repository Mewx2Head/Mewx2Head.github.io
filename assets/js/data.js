/*
 * Contenu bilingue du portfolio (français / anglais).
 * Pour modifier un texte : changer la valeur « fr » ET la valeur « en ».
 * Les réalisations doivent rester identiques au tableau officiel (scripts/tableau.py).
 */

// Les 6 compétences du Bloc 1 du référentiel BTS SIO
window.COMPETENCES = [
    {
        id: 'C1',
        short: { fr: 'Patrimoine', en: 'IT assets' },
        title: { fr: 'Gérer le patrimoine informatique', en: 'Manage IT assets' },
        items: [
            { fr: 'Recenser et identifier les ressources numériques', en: 'Inventory and identify digital resources' },
            { fr: 'Exploiter des référentiels, normes et standards adoptés par le prestataire informatique', en: 'Apply the frameworks, norms and standards adopted by the IT service provider' },
            { fr: 'Mettre en place et vérifier les niveaux d’habilitation associés à un service', en: 'Set up and check the access levels associated with a service' },
            { fr: 'Vérifier les conditions de la continuité d’un service informatique', en: 'Check the conditions for IT service continuity' },
            { fr: 'Gérer des sauvegardes', en: 'Manage backups' },
            { fr: 'Vérifier le respect des règles d’utilisation des ressources numériques', en: 'Check compliance with the rules for using digital resources' }
        ]
    },
    {
        id: 'C2',
        short: { fr: 'Incidents', en: 'Support' },
        title: { fr: 'Répondre aux incidents et aux demandes d’assistance et d’évolution', en: 'Handle incidents and support or change requests' },
        items: [
            { fr: 'Collecter, suivre et orienter des demandes', en: 'Collect, track and route requests' },
            { fr: 'Traiter des demandes concernant les services réseau et système, applicatifs', en: 'Handle requests about network, system and application services' },
            { fr: 'Traiter des demandes concernant les applications', en: 'Handle requests about applications' }
        ]
    },
    {
        id: 'C3',
        short: { fr: 'Présence en ligne', en: 'Online presence' },
        title: { fr: 'Développer la présence en ligne de l’organisation', en: 'Develop the organization’s online presence' },
        items: [
            { fr: 'Participer à la valorisation de l’image de l’organisation sur les médias numériques en tenant compte du cadre juridique et des enjeux économiques', en: 'Help promote the organization’s image on digital media, taking legal and economic issues into account' },
            { fr: 'Référencer les services en ligne de l’organisation et mesurer leur visibilité', en: 'Get the organization’s online services listed and measure their visibility' },
            { fr: 'Participer à l’évolution d’un site Web exploitant les données de l’organisation', en: 'Contribute to a website that uses the organization’s data' }
        ]
    },
    {
        id: 'C4',
        short: { fr: 'Mode projet', en: 'Projects' },
        title: { fr: 'Travailler en mode projet', en: 'Work in project mode' },
        items: [
            { fr: 'Analyser les objectifs et les modalités d’organisation d’un projet', en: 'Analyze a project’s goals and organization' },
            { fr: 'Planifier les activités', en: 'Plan activities' },
            { fr: 'Évaluer les indicateurs de suivi d’un projet et analyser les écarts', en: 'Assess project tracking indicators and analyze variances' }
        ]
    },
    {
        id: 'C5',
        short: { fr: 'Mise à disposition', en: 'Service delivery' },
        title: { fr: 'Mettre à disposition des utilisateurs un service informatique', en: 'Deliver an IT service to users' },
        items: [
            { fr: 'Réaliser les tests d’intégration et d’acceptation d’un service', en: 'Run integration and acceptance tests for a service' },
            { fr: 'Déployer un service', en: 'Deploy a service' },
            { fr: 'Accompagner les utilisateurs dans la mise en place d’un service', en: 'Support users when a service is rolled out' }
        ]
    },
    {
        id: 'C6',
        short: { fr: 'Dév. pro', en: 'Career growth' },
        title: { fr: 'Organiser son développement professionnel', en: 'Manage one’s professional development' },
        items: [
            { fr: 'Mettre en place son environnement d’apprentissage personnel', en: 'Set up a personal learning environment' },
            { fr: 'Mettre en œuvre des outils et stratégies de veille informationnelle', en: 'Use tools and strategies for technology watch' },
            { fr: 'Gérer son identité professionnelle', en: 'Manage one’s professional identity' },
            { fr: 'Développer son projet professionnel', en: 'Develop one’s career plan' }
        ]
    }
];

// Groupes de réalisations (mêmes sections que le tableau officiel)
window.GROUPS = {
    formation: { fr: 'Réalisations en cours de formation', en: 'Work during training' },
    alternance: { fr: 'Réalisations en milieu professionnel · Alternance chez QSRP', en: 'Work in a professional setting · Work-study at QSRP' }
};

// Réalisations professionnelles : mêmes intitulés, périodes et compétences que le tableau officiel
window.REALISATIONS = [
    // ---- En formation ----
    {
        slug: 'controleur-de-domaine',
        group: 'formation',
        icon: 'fa-server',
        title: { fr: "Mise en production d'un contrôleur de domaine sous Windows Server 2019 (AD DS, DNS, DHCP)", en: 'Deploying a Windows Server 2019 domain controller (AD DS, DNS, DHCP)' },
        period: { fr: '03/26 au 04/26', en: 'Mar 2026 – Apr 2026' },
        comps: ['C1', 'C5'],
        techs: ['Windows Server 2019', 'AD DS', 'DNS', 'PowerShell', 'VirtualBox'],
        summary: { fr: 'Déploiement du domaine esup.local sur le serveur SRV-AD01 et création des comptes utilisateurs par script.', en: 'Set up the esup.local domain on the SRV-AD01 server and created user accounts with a script.' },
        context: { fr: "Projet du Bloc 1 en formation : mettre en place l'annuaire centralisé d'une ESN fictive.", en: 'Block 1 training project: build the centralized directory of a fictional IT services company.' },
        goals: { fr: "Installer les rôles AD DS et DNS, structurer l'annuaire en unités d'organisation et créer les comptes.", en: 'Install the AD DS and DNS roles, organize the directory into organizational units and create the accounts.' },
        done: {
            fr: [
                'Adresse IP statique 192.168.1.10 sur le serveur SRV-AD01',
                'Promotion du serveur en contrôleur du domaine esup.local',
                "Création de l'OU ESUP_Entreprise et de ses sous-OU : admin, alternant, salariés",
                'Groupes de sécurité Direction et Technique',
                'Import des utilisateurs depuis un fichier CSV avec PowerShell'
            ],
            en: [
                'Static IP address 192.168.1.10 on the SRV-AD01 server',
                'Server promoted to domain controller for esup.local',
                'Created the ESUP_Entreprise OU and its sub-OUs: admin, alternant, salariés',
                'Direction and Technique security groups',
                'User import from a CSV file with PowerShell'
            ]
        },
        links: [{ kind: 'doc', label: { fr: 'Présentation du projet', en: 'Project presentation' }, href: 'projets/active-directory.html' }]
    },
    {
        slug: 'politique-mots-de-passe',
        group: 'formation',
        icon: 'fa-shield-halved',
        title: { fr: "Mise en place d'une politique de sécurité des mots de passe via AD DS", en: 'Implementing a password security policy with AD DS' },
        period: { fr: '30/03/26', en: 'Mar 30, 2026' },
        comps: ['C1', 'C5'],
        techs: ['GPO', 'AD DS', { fr: 'Observateur d’événements', en: 'Event Viewer' }, { fr: 'Pare-feu Windows', en: 'Windows Firewall' }],
        summary: { fr: 'Durcissement du domaine par GPO : complexité des mots de passe, verrouillage des comptes, carte à puce, audit des connexions.', en: 'Domain hardening with GPOs: password complexity, account lockout, smart card and logon auditing.' },
        context: { fr: 'Suite du projet Active Directory : sécuriser les comptes du domaine esup.local.', en: 'Follow-up to the Active Directory project: secure the accounts of the esup.local domain.' },
        goals: { fr: 'Protéger les comptes contre les attaques par force brute et tracer les tentatives de connexion.', en: 'Protect accounts against brute-force attacks and log sign-in attempts.' },
        done: {
            fr: [
                'Mots de passe complexes de 7 caractères minimum, historique de 24 mots de passe',
                'Verrouillage du compte pendant 30 minutes après 3 échecs',
                'Carte à puce exigée pour ouvrir une session avec le compte de Lefebvre',
                'Audit des événements de connexion et des accès aux objets (réussites et échecs)',
                'Pare-feu : connexions entrantes bloquées par défaut, journalisation activée'
            ],
            en: [
                'Complex passwords of at least 7 characters, history of 24 passwords',
                'Account locked for 30 minutes after 3 failed attempts',
                "Smart card required to sign in with Lefebvre's account",
                'Auditing of logon events and object access (success and failure)',
                'Firewall: inbound connections blocked by default, logging enabled'
            ]
        },
        links: [{ kind: 'doc', label: { fr: 'Présentation du projet', en: 'Project presentation' }, href: 'projets/active-directory.html#/5' }]
    },
    {
        slug: 'stratadvise',
        group: 'formation',
        icon: 'fa-network-wired',
        title: { fr: 'StratAdvise : infrastructure réseau segmentée (VLAN, DHCP, routage inter-VLAN)', en: 'StratAdvise: segmented network infrastructure (VLANs, DHCP, inter-VLAN routing)' },
        period: { fr: '11/25', en: 'Nov 2025' },
        comps: ['C5'],
        techs: ['Cisco Packet Tracer', 'VLAN', '802.1Q', { fr: 'Routage inter-VLAN', en: 'Inter-VLAN routing' }, 'DHCP', 'Wi-Fi'],
        summary: { fr: "Conception et test du réseau d'un cabinet de conseil : VLAN Accueil et Gestion, routage entre VLAN, postes filaires et Wi-Fi.", en: 'Designed and tested the network of a consulting firm: Reception and Management VLANs, inter-VLAN routing, wired and Wi-Fi workstations.' },
        context: { fr: 'Projet de formation pour le cabinet fictif StratAdvise : séparer les flux des visiteurs et du personnel.', en: 'Training project for the fictional firm StratAdvise: separate visitor traffic from staff traffic.' },
        goals: { fr: 'Segmenter le réseau, adresser les postes et valider la communication entre les VLAN.', en: 'Segment the network, address the workstations and validate communication between VLANs.' },
        done: {
            fr: [
                'VLAN 10 Accueil (192.168.10.0/24) et VLAN 20 Gestion (192.168.20.0/24) sur le commutateur',
                'Sous-interfaces 802.1Q sur le routeur pour le routage inter-VLAN',
                'Adressage DHCP des postes du VLAN 10, filaires et Wi-Fi',
                'Plan de tests : ping vers la passerelle, dans le même VLAN et entre VLAN, entièrement réussi'
            ],
            en: [
                'VLAN 10 Reception (192.168.10.0/24) and VLAN 20 Management (192.168.20.0/24) on the switch',
                '802.1Q subinterfaces on the router for inter-VLAN routing',
                'DHCP addressing for VLAN 10 workstations, wired and Wi-Fi',
                'Test plan: ping to the gateway, within the same VLAN and between VLANs, all passed'
            ]
        },
        links: [{ kind: 'doc', label: { fr: 'Présentation du projet', en: 'Project presentation' }, href: 'projets/stratadvise.html' }]
    },
    {
        slug: 'glpi',
        group: 'formation',
        icon: 'fa-ticket',
        title: { fr: 'Gestion du parc et support utilisateur avec la solution ITSM GLPI', en: 'IT asset management and user support with the GLPI ITSM solution' },
        period: { fr: '12/25 au 05/27', en: 'Dec 2025 – May 2027' },
        comps: ['C1', 'C2'],
        techs: ['GLPI', 'ITSM'],
        summary: { fr: "Inventaire du parc informatique et traitement des tickets d'assistance dans GLPI.", en: 'Inventoried IT equipment and handled support tickets in GLPI.' },
        context: { fr: 'Mise en œuvre de GLPI en formation pour gérer le parc et les demandes des utilisateurs.', en: 'GLPI used during training to manage IT assets and user requests.' },
        goals: { fr: 'Recenser les ressources matérielles et logicielles, suivre les demandes de leur création à leur clôture.', en: 'Inventory hardware and software, and track requests from creation to closure.' },
        done: {
            fr: ['Inventaire des postes de travail', 'Création et suivi de tickets : incidents et demandes', 'Catégorisation et priorisation des tickets'],
            en: ['Workstation inventory', 'Creating and tracking tickets: incidents and requests', 'Ticket categorization and prioritization']
        },
        links: []
    },
    {
        slug: 'portfolio',
        group: 'formation',
        icon: 'fa-code',
        title: { fr: 'Création et mise à jour de ce portfolio', en: 'Building and maintaining this portfolio' },
        period: { fr: 'Depuis 09/25', en: 'Since Sep 2025' },
        comps: ['C3', 'C6'],
        techs: ['HTML', 'CSS', 'JavaScript', 'GitHub Pages', 'GitHub Actions'],
        summary: { fr: 'Conception et publication de ce site bilingue sur GitHub Pages pour présenter mes compétences et mes réalisations.', en: 'Designed and published this bilingual website on GitHub Pages to present my skills and work.' },
        context: { fr: "Portfolio exigé pour l'épreuve E5 du BTS SIO.", en: 'Portfolio required for the E5 exam of the BTS SIO.' },
        goals: { fr: 'Valoriser mon identité professionnelle en ligne et rendre mes réalisations accessibles au jury et aux recruteurs.', en: 'Showcase my professional identity online and make my work accessible to the exam board and recruiters.' },
        done: {
            fr: ['Développement du site en HTML, CSS et JavaScript', 'Version française et anglaise', 'Hébergement sur GitHub Pages, gestion des versions avec Git', 'Fil de veille RSS mis à jour automatiquement par GitHub Actions'],
            en: ['Website built with HTML, CSS and JavaScript', 'French and English versions', 'Hosted on GitHub Pages, version control with Git', 'Technology watch RSS feed updated automatically by GitHub Actions']
        },
        links: [{ kind: 'ext', label: { fr: 'Code source', en: 'Source code' }, href: 'https://github.com/aness-khenichil/aness-khenichil.github.io' }]
    },
    {
        slug: 'linkedin',
        group: 'formation',
        icon: 'fa-id-card',
        title: { fr: 'Création d’un profil LinkedIn présentant mes réalisations techniques', en: 'Creating a LinkedIn profile showcasing my technical work' },
        period: { fr: '12/25', en: 'Dec 2025' },
        comps: ['C3', 'C6'],
        techs: ['LinkedIn'],
        summary: { fr: "Construction d'un profil professionnel en ligne : parcours, compétences et projets.", en: 'Built an online professional profile: background, skills and projects.' },
        context: { fr: "Travail sur l'identité professionnelle numérique en formation.", en: 'Work on my digital professional identity during training.' },
        goals: { fr: "Être visible des recruteurs et suivre l'actualité du secteur.", en: 'Be visible to recruiters and follow industry news.' },
        done: {
            fr: ['Rédaction du profil', 'Mise en avant des projets', "Constitution d'un réseau et abonnement à des comptes de veille"],
            en: ['Wrote the profile', 'Highlighted my projects', 'Built a network and followed technology watch accounts']
        },
        links: [{ kind: 'ext', label: { fr: 'Voir le profil', en: 'View profile' }, href: 'https://www.linkedin.com/in/aness-khenichil-630a10224' }]
    },
    {
        slug: 'cisco-netacad',
        group: 'formation',
        icon: 'fa-award',
        title: { fr: 'Parcours Cisco Networking Academy : Premiers pas avec Packet Tracer, Exploring Internet of Things, Exploring Networking', en: 'Cisco Networking Academy courses: Getting Started with Packet Tracer, Exploring Internet of Things, Exploring Networking' },
        period: { fr: '08/10/25 au 05/11/25', en: 'Oct 8 – Nov 5, 2025' },
        comps: ['C5', 'C6'],
        techs: ['Cisco Packet Tracer', 'Cisco NetAcad'],
        summary: { fr: "Trois parcours Cisco Networking Academy validés par un certificat de réussite : simulation de réseaux et d'objets connectés.", en: 'Three Cisco Networking Academy courses, each validated by a certificate of completion: network and IoT simulation.' },
        context: { fr: 'Autoformation sur la plateforme Cisco Networking Academy.', en: 'Self-study on the Cisco Networking Academy platform.' },
        goals: { fr: 'Savoir construire, configurer et tester un réseau simulé.', en: 'Be able to build, configure and test a simulated network.' },
        done: {
            fr: ['Premiers pas avec Cisco Packet Tracer : certificat obtenu le 08/10/2025', 'Exploring Internet of Things with Cisco Packet Tracer : certificat obtenu le 22/10/2025', 'Exploring Networking with Cisco Packet Tracer : certificat obtenu le 05/11/2025'],
            en: ['Getting Started with Cisco Packet Tracer: certificate earned on Oct 8, 2025', 'Exploring Internet of Things with Cisco Packet Tracer: certificate earned on Oct 22, 2025', 'Exploring Networking with Cisco Packet Tracer: certificate earned on Nov 5, 2025']
        },
        links: [
            { kind: 'doc', label: { fr: 'Certificat Premiers pas', en: 'Getting Started certificate' }, href: 'documents/certifications/cisco-premiers-pas-packet-tracer.pdf' },
            { kind: 'doc', label: { fr: 'Certificat IoT', en: 'IoT certificate' }, href: 'documents/certifications/cisco-exploring-iot-packet-tracer.pdf' },
            { kind: 'doc', label: { fr: 'Certificat Networking', en: 'Networking certificate' }, href: 'documents/certifications/cisco-exploring-networking-packet-tracer.pdf' }
        ]
    },
    // ---- En milieu professionnel ----
    {
        slug: 'teams-rooms',
        group: 'alternance',
        icon: 'fa-video',
        title: { fr: 'Déploiement de 3 salles de réunion Microsoft Teams Rooms', en: 'Deploying 3 Microsoft Teams Rooms meeting rooms' },
        period: { fr: '09/26', en: 'Sep 2026' },
        comps: ['C1', 'C4', 'C5'],
        techs: ['Microsoft Teams Rooms', { fr: 'Logitech (caméra + Tap IP)', en: 'Logitech (camera + Tap IP)' }, 'Microsoft 365', 'Teams Rooms Pro'],
        summary: { fr: 'Équipement de trois salles de réunion en visioconférence Teams : installation du matériel Logitech, création des comptes et attribution des licences.', en: 'Equipped three meeting rooms for Teams video conferencing: installed the Logitech hardware, created the accounts and assigned the licenses.' },
        context: { fr: 'Chez QSRP : les salles de réunion devaient permettre de lancer une réunion Teams directement depuis la salle, sans ordinateur portable.', en: 'At QSRP: the meeting rooms needed to start a Teams meeting directly from the room, without a laptop.' },
        goals: { fr: 'Rendre les 3 salles opérationnelles pour la visioconférence et simples à utiliser pour les collaborateurs.', en: 'Make the 3 rooms ready for video conferencing and easy for staff to use.' },
        done: {
            fr: ["Installation et raccordement de la caméra Logitech et de l'écran tactile Logitech Tap IP dans chaque salle", 'Création d’un compte de ressource Microsoft 365 par salle', 'Attribution de la licence Microsoft Teams Rooms Pro', "Tests d'appel et de partage d'écran avant la mise en service"],
            en: ['Installed and connected the Logitech camera and the Logitech Tap IP touch controller in each room', 'Created one Microsoft 365 resource account per room', 'Assigned the Microsoft Teams Rooms Pro license', 'Tested calls and screen sharing before go-live']
        },
        links: []
    },
    {
        slug: 'comptes-microsoft-365',
        group: 'alternance',
        icon: 'fa-users-gear',
        title: { fr: 'Administration des comptes utilisateurs et des licences Microsoft 365', en: 'Managing Microsoft 365 user accounts and licenses' },
        period: { fr: 'Depuis le 24/08/26', en: 'Since Aug 24, 2026' },
        comps: ['C1', 'C2'],
        techs: [{ fr: 'Centre d’administration Microsoft 365', en: 'Microsoft 365 admin center' }, { fr: 'Licences Microsoft', en: 'Microsoft licenses' }, { fr: 'Comptes utilisateurs', en: 'User accounts' }],
        summary: { fr: 'Création, modification et désactivation des comptes utilisateurs et gestion des licences Microsoft 365.', en: 'Creating, updating and disabling user accounts, and managing Microsoft 365 licenses.' },
        context: { fr: 'Chez QSRP : gestion du cycle de vie des comptes (arrivées, départs, changements de poste).', en: 'At QSRP: account lifecycle management (new hires, departures, role changes).' },
        goals: { fr: 'Donner à chaque utilisateur les bons accès et les bonnes licences, sans licence inutilisée.', en: 'Give every user the right access and licenses, with no unused licenses.' },
        done: {
            fr: ['Création des comptes pour les nouveaux arrivants', 'Attribution et retrait des licences', 'Gestion des droits', 'Désactivation des comptes au départ des collaborateurs'],
            en: ['Created accounts for new hires', 'Assigned and removed licenses', 'Managed permissions', 'Disabled accounts when staff left']
        },
        links: []
    },
    {
        slug: 'intune',
        group: 'alternance',
        icon: 'fa-laptop',
        title: { fr: 'Enrôlement des nouveaux postes de travail dans Microsoft Intune', en: 'Enrolling new workstations in Microsoft Intune' },
        period: { fr: 'Depuis le 24/08/26', en: 'Since Aug 24, 2026' },
        comps: ['C1', 'C5'],
        techs: ['Microsoft Intune', 'Windows', 'Microsoft 365', { fr: 'Gestion de parc', en: 'IT asset management' }],
        summary: { fr: 'Préparation et enrôlement des nouveaux PC dans Microsoft Intune avant leur remise aux utilisateurs.', en: 'Prepared and enrolled new PCs in Microsoft Intune before handing them over to users.' },
        context: { fr: 'Chez QSRP : arrivée de nouveaux collaborateurs et renouvellement du matériel.', en: 'At QSRP: new staff arriving and hardware renewal.' },
        goals: { fr: "Livrer des postes prêts à l'emploi, conformes et inventoriés.", en: 'Deliver ready-to-use, compliant and inventoried workstations.' },
        done: {
            fr: ['Enrôlement des postes dans Intune', 'Installation des applications', "Connexion du compte de l'utilisateur et vérification du bon fonctionnement", "Mise à jour de l'inventaire du parc"],
            en: ['Enrolled the devices in Intune', 'Installed the applications', "Signed in the user's account and checked that everything works", 'Updated the IT asset inventory']
        },
        links: []
    },
    {
        slug: 'telephonie',
        group: 'alternance',
        icon: 'fa-phone',
        title: { fr: 'Gestion de la téléphonie : lignes et téléphones', en: 'Telephony management: phone lines and handsets' },
        period: { fr: 'Depuis le 24/08/26', en: 'Since Aug 24, 2026' },
        comps: ['C1', 'C2'],
        techs: [{ fr: 'Téléphonie mobile', en: 'Mobile telephony' }, { fr: 'Gestion de lignes', en: 'Line management' }, { fr: 'Inventaire', en: 'Inventory' }],
        summary: { fr: "Gestion des lignes téléphoniques de l'entreprise, de la création de la ligne au changement de titulaire ou de numéro, et des téléphones.", en: "Managed the company's phone lines, from creating a line to changing its holder or number, as well as the handsets." },
        context: { fr: 'Chez QSRP : demandes liées aux arrivées, départs et changements de poste des collaborateurs.', en: 'At QSRP: requests linked to staff arrivals, departures and role changes.' },
        goals: { fr: 'Fournir à chaque collaborateur une ligne et un téléphone fonctionnels et tenir à jour le suivi des lignes.', en: 'Provide each employee with a working line and phone, and keep line tracking up to date.' },
        done: {
            fr: ['Création de lignes', 'Changements de titulaire et de numéro', 'Préparation et remise des téléphones', 'Résolution des problèmes sur les appareils'],
            en: ['Created phone lines', 'Changed line holders and numbers', 'Prepared and handed over phones', 'Fixed device issues']
        },
        links: []
    },
    {
        slug: 'support-utilisateurs',
        group: 'alternance',
        icon: 'fa-headset',
        title: { fr: 'Support utilisateurs : impression, SharePoint, cloud et matériel', en: 'User support: printing, SharePoint, cloud and hardware' },
        period: { fr: 'Depuis le 24/08/26', en: 'Since Aug 24, 2026' },
        comps: ['C1', 'C2'],
        techs: ['SharePoint', 'OneDrive', { fr: 'Impression', en: 'Printing' }, { fr: 'Écrans', en: 'Screens' }, 'Microsoft 365'],
        summary: { fr: 'Résolution des demandes et incidents des collaborateurs : impression, SharePoint, cloud, écrans en panne.', en: 'Solved staff requests and incidents: printing, SharePoint, cloud storage, faulty screens.' },
        context: { fr: 'Chez QSRP : support informatique des collaborateurs au quotidien.', en: 'At QSRP: day-to-day IT support for staff.' },
        goals: { fr: "Rétablir rapidement le service pour l'utilisateur.", en: 'Restore service quickly for the user.' },
        done: {
            fr: ["Traitement des problèmes d'impression", 'Accès et partages SharePoint', 'Problèmes de stockage cloud', 'Diagnostic et remplacement des écrans défectueux'],
            en: ['Fixed printing issues', 'SharePoint access and sharing', 'Cloud storage problems', 'Diagnosed and replaced faulty screens']
        },
        links: []
    }
];

// Textes de l'interface générés par JavaScript
window.UI = {
    fr: {
        title: 'Aness Khenichil · Portfolio BTS SIO SISR',
        description: "Portfolio BTS SIO option SISR d'Aness Khenichil, alternant IT chez QSRP : compétences du Bloc 1, réalisations professionnelles, tableau de synthèse E5 et veille technologique.",
        roles: ['Administration systèmes et réseaux', 'Microsoft 365 · Intune · Teams Rooms', 'Sécurité Active Directory', 'Réseaux Cisco', 'Support utilisateurs'],
        themeToDark: 'Passer en thème sombre', themeToLight: 'Passer en thème clair',
        menuOpen: 'Ouvrir le menu', menuClose: 'Fermer le menu',
        langSwitch: 'Switch to English',
        all: 'Toutes', formation: 'Formation', alternance: 'Alternance', alternanceTag: 'Alternance QSRP',
        nResults: n => n > 1 ? `${n} réalisations affichées` : `${n} réalisation affichée`,
        compCount: n => n > 1 ? `${n} réalisations` : `${n} réalisation`,
        compShow: n => n > 1 ? `Voir les ${n} réalisations` : 'Voir la réalisation',
        meterLabel: (n, total) => `${n} réalisation${n > 1 ? 's' : ''} sur ${total} mobilise${n > 1 ? 'nt' : ''} cette compétence`,
        meterShort: 'Réalisations concernées',
        openSheet: 'Voir la fiche', sheet: 'Fiche',
        context: 'Contexte', goals: 'Objectifs', done: "Ce que j'ai réalisé", skills: 'Compétences mobilisées', tech: 'Technologies', docs: 'Documents',
        noDocs: 'Documents et captures présentés à l’oral.',
        prev: 'Réalisation précédente', next: 'Réalisation suivante', close: 'Fermer',
        of: 'sur',
        tableHead: 'Réalisation professionnelle', period: 'Période', total: 'Total', yes: 'oui',
        feedAll: 'Toute l’actualité', feedTheme: 'Mon thème (AD, rançongiciels)', feedAllSources: 'Toutes les sources',
        feedUpdated: d => `Dernière mise à jour : ${d}`, feedEmpty: 'Aucun article ne correspond.', feedLoading: 'Chargement du fil…', feedError: 'Fil indisponible pour le moment.',
        feedMore: 'Afficher plus', feedSearch: 'Rechercher un article…', themeBadge: 'Mon thème',
        copied: 'Adresse copiée dans le presse-papiers', copyFail: 'Copie impossible : sélectionnez l’adresse',
        viewerTab: 'Nouvel onglet', document: 'Document',
        termLabel: 'Terminal interactif : tapez une commande puis Entrée'
    },
    en: {
        title: 'Aness Khenichil · BTS SIO SISR Portfolio',
        description: 'Portfolio of Aness Khenichil, IT apprentice at QSRP and BTS SIO student (infrastructure, systems and networks): skills, professional achievements, summary table and technology watch.',
        roles: ['Systems & network administration', 'Microsoft 365 · Intune · Teams Rooms', 'Active Directory security', 'Cisco networking', 'User support'],
        themeToDark: 'Switch to dark theme', themeToLight: 'Switch to light theme',
        menuOpen: 'Open menu', menuClose: 'Close menu',
        langSwitch: 'Passer en français',
        all: 'All', formation: 'Training', alternance: 'Work-study', alternanceTag: 'Work-study · QSRP',
        nResults: n => `${n} achievement${n > 1 ? 's' : ''} shown`,
        compCount: n => `${n} achievement${n > 1 ? 's' : ''}`,
        compShow: n => n > 1 ? `See the ${n} achievements` : 'See the achievement',
        meterLabel: (n, total) => `${n} of ${total} achievements use this skill`,
        meterShort: 'Achievements using it',
        openSheet: 'View details', sheet: 'Details',
        context: 'Context', goals: 'Goals', done: 'What I did', skills: 'Skills used', tech: 'Technologies', docs: 'Documents',
        noDocs: 'Documents and screenshots shown during the oral exam.',
        prev: 'Previous achievement', next: 'Next achievement', close: 'Close',
        of: 'of',
        tableHead: 'Professional achievement', period: 'Period', total: 'Total', yes: 'yes',
        feedAll: 'All news', feedTheme: 'My topic (AD, ransomware)', feedAllSources: 'All sources',
        feedUpdated: d => `Last update: ${d}`, feedEmpty: 'No matching article.', feedLoading: 'Loading feed…', feedError: 'Feed unavailable right now.',
        feedMore: 'Show more', feedSearch: 'Search articles…', themeBadge: 'My topic',
        copied: 'Address copied to clipboard', copyFail: 'Copy failed: please select the address',
        viewerTab: 'New tab', document: 'Document',
        termLabel: 'Interactive terminal: type a command then press Enter'
    }
};
