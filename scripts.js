
// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Property Types Tabs
const tabButtons = document.querySelectorAll('.tab-button');
tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        const targetTab = button.getAttribute('data-tab');
        
        // Remove active class from all buttons and contents
        tabButtons.forEach(btn => btn.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
        });
        
        // Add active class to clicked button and corresponding content
        button.classList.add('active');
        document.getElementById(targetTab).classList.add('active');
    });
});

// Estimation Tabs
const estimationTabButtons = document.querySelectorAll('.estimation-tab-button');
estimationTabButtons.forEach(button => {
    button.addEventListener('click', () => {
        const targetTab = button.getAttribute('data-tab');
        
        // Remove active class from all buttons and contents
        estimationTabButtons.forEach(btn => btn.classList.remove('active'));
        document.querySelectorAll('.estimation-tab-content').forEach(content => {
            content.classList.remove('active');
        });
        
        // Add active class to clicked button and corresponding content
        button.classList.add('active');
        document.getElementById(targetTab).classList.add('active');
    });
});

// Estimation Items - Dynamic Details
const estimationDetails = {
    physiques: {
        destination: {
            icon: '📍',
            title: 'Destination et Usage',
            description: 'La destination et l\'usage d\'un bien immobilier sont des critères essentiels pour son évaluation. Nous analysons la destination actuelle du bien (résidentiel, commercial, mixte) ainsi que son potentiel de conversion ou d\'évolution selon les réglementations locales.',
            list: [
                '<strong>Destination actuelle :</strong> Résidentiel, commercial, industriel, agricole',
                '<strong>Usage autorisé :</strong> Selon le plan d\'urbanisme local',
                '<strong>Potentiel de conversion :</strong> Possibilités d\'évolution du bien',
                '<strong>Conformité :</strong> Respect des normes et réglementations'
            ]
        },
        dimension: {
            icon: '📐',
            title: 'Dimension du Terrain',
            description: 'La surface et la configuration du terrain sont des facteurs déterminants de sa valeur. Nous mesurons précisément la superficie, analysons la forme de la parcelle, son orientation et sa topographie pour une évaluation complète.',
            list: [
                '<strong>Surface cadastrale :</strong> Superficie exacte enregistrée',
                '<strong>Forme du terrain :</strong> Régulière, irrégulière, en pente',
                '<strong>Orientation :</strong> Exposition au soleil et aux vents',
                '<strong>Topographie :</strong> Terrain plat, en pente, vallonné',
                '<strong>Accès :</strong> Qualité des voies d\'accès et desserte'
            ]
        },
        surface: {
            icon: '🏗️',
            title: 'Surface Habitable',
            description: 'La surface habitable représente l\'espace réellement utilisable du bien. Nous calculons la surface selon les normes en vigueur, en distinguant les surfaces principales des surfaces annexes (caves, greniers, balcons).',
            list: [
                '<strong>Surface habitable :</strong> Selon la loi Carrez ou Boutin',
                '<strong>Surface corrigée :</strong> Ajustements selon les caractéristiques',
                '<strong>Distribution :</strong> Organisation des espaces intérieurs',
                '<strong>Hauteur sous plafond :</strong> Impact sur la sensation d\'espace',
                '<strong>Annexes :</strong> Caves, greniers, terrasses'
            ]
        },
        qualite: {
            icon: '✨',
            title: 'Qualité Architecturale',
            description: 'L\'esthétique et la qualité architecturale d\'un bien influencent significativement sa valeur. Nous évaluons le style architectural, la qualité des matériaux utilisés, l\'harmonie de l\'ensemble et les finitions.',
            list: [
                '<strong>Style architectural :</strong> Moderne, traditionnel, contemporain',
                '<strong>Matériaux :</strong> Qualité et durabilité des matériaux',
                '<strong>Finitions :</strong> Niveau de prestations et détails',
                '<strong>Harmonie :</strong> Cohérence esthétique de l\'ensemble',
                '<strong>Cachet :</strong> Éléments architecturaux remarquables'
            ]
        },
        entretien: {
            icon: '🔧',
            title: 'État d\'Entretien',
            description: 'L\'état général du bien et son niveau d\'entretien sont cruciaux pour l\'évaluation. Nous inspectons l\'état de la structure, des installations et des équipements pour déterminer les éventuels travaux nécessaires.',
            list: [
                '<strong>État général :</strong> Bon, moyen, nécessite des travaux',
                '<strong>Structure :</strong> Fondations, murs, charpente, toiture',
                '<strong>Installations :</strong> Électricité, plomberie, chauffage',
                '<strong>Équipements :</strong> Cuisine, salle de bain, menuiseries',
                '<strong>Travaux à prévoir :</strong> Estimation des rénovations nécessaires'
            ]
        },
        emplacement: {
            icon: '🗺️',
            title: 'Emplacement et Voisinage',
            description: 'L\'emplacement est l\'un des critères les plus importants en immobilier. Nous analysons la situation géographique, l\'accessibilité, la proximité des commodités, les transports et l\'environnement immédiat du bien.',
            list: [
                '<strong>Situation géographique :</strong> Quartier, proximité du centre',
                '<strong>Transports :</strong> Accès aux transports en commun',
                '<strong>Commodités :</strong> Commerces, écoles, services de santé',
                '<strong>Environnement :</strong> Calme, verdure, qualité du voisinage',
                '<strong>Sécurité :</strong> Niveau de sécurité du quartier'
            ]
        }
    },
    economiques: {
        'conjoncture-generale': {
            icon: '💼',
            title: 'Conjoncture Économique Générale',
            description: 'L\'environnement économique général a un impact significatif sur la valeur des biens immobiliers. Nous analysons les indicateurs macroéconomiques, les taux d\'intérêt, le pouvoir d\'achat et les perspectives économiques pour évaluer leur influence sur votre bien.',
            list: [
                '<strong>Croissance économique :</strong> PIB et dynamisme de l\'économie nationale',
                '<strong>Taux d\'intérêt :</strong> Impact sur la capacité d\'emprunt des acheteurs',
                '<strong>Inflation :</strong> Évolution des prix et pouvoir d\'achat',
                '<strong>Perspectives :</strong> Anticipations du marché et confiance des acteurs'
            ]
        },
        'conjoncture-immobiliere': {
            icon: '📈',
            title: 'Conjoncture Immobilière',
            description: 'Le marché immobilier global connaît des cycles d\'offre et de demande qui influencent les prix. Nous analysons les tendances du marché, l\'équilibre offre/demande pour votre type de bien, et les perspectives d\'évolution.',
            list: [
                '<strong>Offre et demande :</strong> Surplus ou pénurie d\'espaces similaires',
                '<strong>Tendances des prix :</strong> Évolution récente et anticipations',
                '<strong>Délais de vente :</strong> Durée moyenne de commercialisation',
                '<strong>Typologie :</strong> Attractivité du type de bien sur le marché',
                '<strong>Investisseurs :</strong> Appétence des investisseurs pour ce segment'
            ]
        },
        'conjoncture-locale': {
            icon: '🏘️',
            title: 'Conjoncture Locale',
            description: 'Le marché immobilier local présente des spécificités qui peuvent différer des tendances nationales. Nous étudions le dynamisme économique local, les projets d\'aménagement, la démographie et l\'attractivité de la zone.',
            list: [
                '<strong>Dynamisme local :</strong> Développement économique de la zone',
                '<strong>Projets d\'aménagement :</strong> Futurs équipements et infrastructures',
                '<strong>Démographie :</strong> Évolution de la population locale',
                '<strong>Attractivité :</strong> Attrait de la zone pour les acquéreurs',
                '<strong>Concurrence :</strong> Nombre et qualité des biens similaires'
            ]
        }
    },
    juridiques: {
        zonage: {
            icon: '📜',
            title: 'Zonage et COS',
            description: 'Le zonage et le coefficient d\'occupation des sols (COS) sont des éléments juridiques cruciaux qui déterminent le nombre maximal de m² constructibles sur un terrain. Ces règles influent directement sur la valeur du bien, notamment en cas de projet de reconstruction ou d\'extension.',
            list: [
                '<strong>Zone d\'urbanisme :</strong> Classification selon le plan local d\'urbanisme',
                '<strong>COS :</strong> Nombre de m² constructibles par m² de terrain',
                '<strong>Hauteur maximale :</strong> Limitation en hauteur des constructions',
                '<strong>Emprise au sol :</strong> Pourcentage maximal de surface constructible',
                '<strong>Servitudes :</strong> Restrictions et obligations liées au terrain'
            ]
        },
        'mode-occupation': {
            icon: '🏛️',
            title: 'Mode d\'Occupation',
            description: 'Le mode d\'occupation du local définit son usage légal et influence sa valeur. Certaines réglementations, comme la loi de 1948, peuvent encadrer les conditions d\'occupation et de location des biens.',
            list: [
                '<strong>Usage actuel :</strong> Habitation, bureaux, commerce, industrie',
                '<strong>Réglementation :</strong> Loi de 1948, réglementation spécifique',
                '<strong>Droits des occupants :</strong> Protection des locataires en place',
                '<strong>Possibilité de changement :</strong> Faisabilité d\'un changement d\'usage',
                '<strong>Autorisations :</strong> Démarches nécessaires pour modifier l\'usage'
            ]
        },
        limitations: {
            icon: '⚖️',
            title: 'Limitations Accordées',
            description: 'Diverses limitations juridiques peuvent affecter les droits du propriétaire. Le droit de préemption urbain, le droit de préemption des fermiers et des SAFER sont autant de contraintes à prendre en compte dans l\'évaluation.',
            list: [
                '<strong>Droit de préemption urbain :</strong> Priorité d\'achat de la commune',
                '<strong>Droit de préemption SAFER :</strong> Pour les terrains agricoles',
                '<strong>Droit d\'aliéner :</strong> Limitations du droit de vendre',
                '<strong>Servitudes :</strong> Charges grevant le bien au profit d\'un tiers',
                '<strong>Restrictions :</strong> Autres limitations légales ou contractuelles'
            ]
        }
    }
};

// Handle estimation item clicks
document.addEventListener('click', (e) => {
    const item = e.target.closest('.estimation-item');
    if (!item) return;
    
    const tabContent = item.closest('.estimation-tab-content');
    const tabId = tabContent.id;
    const detailKey = item.getAttribute('data-detail');
    
    // Remove selected class from all items in this tab
    tabContent.querySelectorAll('.estimation-item').forEach(i => {
        i.classList.remove('selected');
    });
    
    // Add selected class to clicked item
    item.classList.add('selected');
    
    // Update details content
    const detail = estimationDetails[tabId][detailKey];
    const detailContainer = tabContent.querySelector('.estimation-details');
    
    detailContainer.innerHTML = `
        <span class="estimation-details-icon">${detail.icon}</span>
        <h3>${detail.title}</h3>
        <p class="estimation-details-description">${detail.description}</p>
        <ul class="estimation-details-list">
            ${detail.list.map(item => `<li>${item}</li>`).join('')}
        </ul>
    `;
});

// Scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-in').forEach(el => {
    observer.observe(el);
});

// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Form submission
document.querySelector('.contact-form form').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Merci pour votre message ! Nous vous contacterons bientôt.');
    e.target.reset();
});
