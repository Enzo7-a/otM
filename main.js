const listeMots = [
    "arbre", "maison", "voiture", "chat", "chien", "soleil", "lune", "ordinateur", "clavier", "souris",
    "ecran", "table", "chaise", "fenetre", "porte", "livre", "stylo", "crayon", "papier", "cahier",
    "sac", "montre", "telephone", "television", "radio", "musique", "film", "cinema", "theatre", "acteur",
    "actrice", "chanson", "danse", "course", "marche", "nage", "vol", "saut", "repas", "boisson",
    "sommeil", "reve", "pensee", "parole", "ecoute", "regard", "vue", "ouie", "odorat", "toucher",
    "gout", "eau", "feu", "terre", "air", "ciel", "nuage", "pluie", "neige", "vent",
    "tempete", "eclair", "tonnerre", "montagne", "vallee", "riviere", "fleuve", "lac", "mer", "ocean",
    "plage", "sable", "ile", "foret", "bois", "jungle", "desert", "ville", "village", "rue",
    "route", "chemin", "pont", "mur", "toit", "chambre", "salon", "cuisine", "bain", "jardin",
    "fleur", "herbe", "feuille", "branche", "racine", "fruit", "pomme", "poire", "banane", "orange",
    "fraise", "cerise", "raisin", "tomate", "carotte", "oignon", "ail", "pain", "fromage", "viande",
    "poisson", "poulet", "oeuf", "lait", "beurre", "sucre", "sel", "poivre", "huile", "vinaigre",
    "cafe", "chocolat", "gateau", "tarte", "glace", "bonbon", "rouge", "bleu", "jaune", "vert",
    "noir", "blanc", "gris", "marron", "rose", "violet", "grand", "petit", "fort", "faible",
    "rapide", "lent", "chaud", "froid", "lourd", "leger", "dur", "doux", "beau", "laid",
    "bon", "mauvais", "nouveau", "ancien", "jeune", "vieux", "riche", "pauvre", "heureux", "triste",
    "fatigue", "malade", "medecin", "hopital", "ecole", "professeur", "eleve", "etudiant", "lecon", "devoir",
    "examen", "note", "diplome", "travail", "bureau", "usine", "magasin", "argent", "prix", "achat",
    "vente", "client", "vendeur", "police", "loi", "juge", "prison", "roi", "reine", "prince",
    "princesse", "chateau", "guerre", "paix", "arme", "amour", "haine", "joie", "peur", "colere",
    "abacus", "abandon", "abasourdi", "abattoir", "abbaye", "abdication", "abeille", "aberration", "abime", "abject",
    "ablution", "abnegation", "aboiement", "abolition", "abondance", "abracadabrant", "abricot", "abrogation", "abrupt", "absence",
    "absolu", "absorption", "abstrait", "absurde", "academie", "acajou", "accablement", "acceleration", "accent", "acceptable",
    "accessoire", "accident", "acclamation", "acclimatation", "accolade", "accomplissement", "accord", "accoudoir", "accroc", "accueil",
    "accumulation", "accusation", "acerbe", "acharnement", "achevement", "acier", "acoustique", "acquisition", "acrobatie", "acronyme",
    "action", "actionnaire", "activite", "actualite", "acuite", "acuponcture", "adaptation", "addition", "adepte", "adhesion",
    "adjectif", "administration", "admiration", "adolescence", "adoption", "adoration", "adrenaline", "adresse", "adroit", "adulation",
    "adulte", "adultere", "adverbe", "adversaire", "adversite", "aerodynamique", "aeroport", "aerosol", "affabilite", "affabulation",
    "affection", "affiche", "affinite", "affirmation", "affliction", "affluence", "affront", "agacement", "agape", "agencement",
    "agenda", "agent", "agglomeration", "aggravation", "agilite", "agitation", "agneau", "agonie", "agrafe", "agrandissement",
    "agresseur", "agriculture", "agronomie", "aguicheur", "aigle", "aigreur", "aiguille", "aiguillage", "aileron", "aimant",
    "aisance", "aisselle", "ajustement", "alambic", "alarme", "albatros", "albinos", "album", "alchimie", "alcool",
    "aleatoire", "alentours", "alerte", "alexandrin", "algorithme", "algue", "alienation", "alignement", "alimentation", "alinea",
    "allaitement", "allegement", "allegorie", "allegresse", "allergie", "alliance", "alliage", "alligator", "alliteration", "allocation",
    "allocution", "allongement", "allusion", "allumette", "almanach", "aloe", "alouette", "alphabet", "alpinisme", "altercation",
    "alternance", "alternative", "altesse", "altitude", "alto", "altruisme", "aluminium", "alveole", "amabilite", "amande",
    "amant", "amarante", "amateur", "amazone", "ambassade", "ambiance", "ambidextre", "ambiguite", "ambition", "ambulance",
    "amelioration", "amenagement", "amende", "amertume", "amethyste", "ameublement", "amiable", "amibe", "amidon", "amiral",
    "amnesie", "amnistie", "amoindrissement", "amorcage", "amorphe", "amortissement", "amphi", "amphibie", "amphore", "ampleur",
    "amplificateur", "amplitude", "ampoule", "amputation", "amulette", "amusement", "amygdale", "anachronisme", "anaconda", "anagramme",
    "analgesique", "analogie", "analyse", "anarchie", "anatomie", "ancetre", "ancre", "andouille", "anecdote", "anemie",
    "anemone", "anesthesie", "ange", "angine", "angoisse", "anguille", "animal", "animation", "anis", "anneau",
    "annee", "annexe", "anniversaire", "annonce", "annuaire", "annulation", "anomalie", "anonymat", "anorak", "anormal",
    "antagonisme", "antarctique", "antecedent", "antenne", "anterieur", "anthologie", "anthracite", "anthropologie", "antibiotique", "anticipation",
    "antidote", "antigel", "antilope", "antimoine", "antiquite", "antiseptique", "antithese", "anxiete", "aorte", "apaisement",
    "apanage", "apathie", "aperitif", "apesanteur", "aphorisme", "apiculteur", "apnee", "apocalypse", "apogee", "apologie",
    "apostrophe", "apotheose", "appareil", "apparence", "appartement", "appartenance", "appat", "appel", "appendice", "appetit",
    "applaudissement", "application", "appoint", "apprentissage", "approbation", "approche", "approfondissement", "appropriation", "approvisionnement", "approximation",
    "appui", "aptitude", "aquarelle", "aquarium", "aqueduc", "arabesque", "araignee", "arbitrage", "arbitre", "arboriculture",
    "arbuste", "arcade", "arcane", "arceau", "archange", "arche", "archeologie", "archer", "archipel", "architecte",
    "architecture", "archives", "arcon", "ardeur", "ardoise", "arene", "arete", "argile", "argot", "argument",
    "aridite", "aristocratie", "arithmetique", "armada", "armateur", "armature", "armee", "armoire", "armoiries", "armure",
    "arome", "arpege", "arpentage", "arrachement", "arrangement", "arrestation", "arret", "arriere", "arrimage", "arrivage",
    "arrivee", "arrogance", "arrondissement", "arrosage", "arsenal", "arsenic", "art", "artere", "arthrose", "artichaut",
    "article", "articulation", "artifice", "artisan", "artisanat", "artiste", "ascendance", "ascenseur", "ascension", "ascetisme",
    "asphalte", "asphyxie", "aspirateur", "aspiration", "aspirine", "assassinat", "assaut", "assemblage", "assemblee", "assentiment",
    "assertion", "asservissement", "assesseur", "assiette", "assignation", "assimilation", "assistance", "assistant", "association", "associe",
    "assortiment", "assouplissement", "assourdissement", "assurance", "asterisque", "asteroide", "asthme", "asticot", "astigmatisme", "astrologie",
    "astronaute", "astronomie", "astuce", "asymetrie", "atelier", "athee", "athlete", "athletisme", "atmosphere", "atome",
    "atout", "atrium", "atrocite", "atrophie", "attachement", "attaque", "attardement", "atteinte", "attelage", "attente",
    "attention", "attenuation", "atterrissage", "attestation", "attirance", "attitude", "attraction", "attrait", "attrape", "attribut",
    "attribution", "attrition", "aubaine", "aube", "auberge", "aubergine", "audace", "audience", "auditeur", "audition",
    "auditoire", "auge", "augmentation", "augure", "aumone", "aureole", "aurore", "auspice", "austerite", "australopitheque",
    "autarcie", "autel", "auteur", "authenticite", "autisme", "autobiographie", "autobus", "autocar", "autocollant", "autocrate",
    "autodafe", "autodidacte", "autogestion", "automate", "automatique", "automne", "automobile", "autonomie", "autopsie", "autorisation",
    "autorite", "autoroute", "autruche", "auvent", "auxiliaire", "avalanche", "avancee", "avantage", "avare", "avarice",
    "avatar", "avenement", "avenir", "aventure", "avenue", "averse", "aversion", "avertissement", "aveu", "aveuglement",
    "aviateur", "aviation", "avidite", "avion", "aviron", "avis", "avocat", "avoine", "avortement", "axe",
    "axiome", "azimut", "azote", "azur", "babillard", "babine", "babouin", "baccalaureat", "baccara", "bachelier",
    "bachot", "bacille", "bacon", "bacterie", "badaud", "badge", "badigeonnage", "baffe", "bagage", "bagarre",
    "bagatelle", "bagne", "bague", "baguette", "bahut", "baie", "baignade", "baignoire", "bail", "baillement",
    "baillon", "baionnette", "baiser", "baisse", "balade", "baladeur", "balafre", "balai", "balance", "balancement",
    "balancier", "balancoire", "balayage", "balbutiement", "balcon", "baldaquin", "baleine", "balise", "balistique", "baliveau",
    "ballade", "ballast", "balle", "ballet", "ballon", "ballot", "ballottage", "balourdise", "balsamique", "balustrade",
    "balustre", "bambin", "bambou", "banalite", "banc", "bandage", "bande", "bandeau", "banderole", "bandit",
    "banditisme", "banjo", "banlieue", "banniere", "bannissement", "banque", "banqueroute", "banquet", "banquier", "banquise",
    "bapteme", "baquet", "baragouin", "baraque", "baratin", "barbare", "barbarie", "barbecue", "barbe", "barbier",
    "barbiche", "barbotage", "barbouillage", "barde", "bareme", "barge", "baril", "barillet", "bariolage", "barman",
    "barometre", "baron", "baronnie", "baroque", "barque", "barrage", "barre", "barreau", "barricade", "barriere",
    "baryton", "basalte", "bascule", "base", "basilic", "basilique", "basket", "basque", "basse", "bassesse",
    "bassin", "bassine", "basson", "bastion", "bastonnade", "bataille", "bataillon", "batard", "bateau", "bateleur",
    "batiment", "batisseur", "baton", "batonnier", "battement", "batterie", "batteur", "baudrier", "baume", "bavardage",
    "bave", "bavure", "bazar", "beate", "beatitude", "beaute", "bebe", "becane", "becasse", "becquet",
    "bedaine", "bedouin", "begaiement", "beguin", "beignet", "belette", "belier", "belle", "belvedere", "benefice",
    "beneficiaire", "benevolat", "benevole", "benignite", "benitier", "bequille", "berceau", "berceuse", "beret", "berge",
    "berger", "bergerie", "besogne", "besoin", "bestialite", "bestiaire", "betail", "bete", "betise", "beton",
    "beuverie", "bevue", "biais", "bibelot", "biberon", "bible", "bibliographie", "bibliotheque", "biceps", "biche",
    "bicyclette", "bidon", "bidonville", "bien", "bienfaisance", "bienfait", "bienfaiteur", "bienveillance", "biere", "biftek",
    "bifurcation", "bigamie", "bigot", "bijou", "bijoutier", "bilan", "bilboquet", "bile", "billet", "billot",
    "binaire", "binette", "binocle", "biographie", "biologie", "bipede", "bique", "biscuit", "bise", "bison",
    "bisou", "bistouri", "bistrot", "bitume", "bivouac", "bizarre", "bizarrerie", "blafard", "blague", "blame",
    "blancheur", "blanchiment", "blanchisserie", "blason", "blaspheme", "bleme", "blessure", "blindage", "bloc", "blocage",
    "blockhaus", "blocus", "blond", "blondeur", "bloque", "blouse", "blouson", "bluff", "boa", "bobard",
    "bobine", "bocage", "bocal", "boeuf", "boheme", "boire", "boiterie", "boitier", "bol", "bolide",
    "bombe", "bonace", "bond", "bondissement", "bonheur", "bonhomie", "bonhomme", "bonjour", "bonne", "bonnet",
    "bonneterie", "bonsoir", "bonte", "boomerang", "bord", "bordel", "bordure", "borgne", "borne", "bosquet",
    "bosse", "bossu", "botanique", "botte", "bottin", "bouc", "boucan", "bouche", "boucher", "boucherie",
    "bouchon", "boucle", "bouclier", "bouddhisme", "boue", "bouee", "bouffon", "bougainvillee", "bougeoir", "bougie",
    "bougon", "bouillant", "bouillon", "boulanger", "boulangerie", "boule", "bouleau", "bouledogue", "boulet", "boulevard",
    "bouleversement", "boulon", "boulot", "bouquet", "bouquin", "bourbier", "bourbillon", "bourg", "bourgade", "bourgeoisie",
    "bourgeon", "bourgmestre", "bourgogne", "bourrasque", "bourreau", "bourse", "bousculade", "bouse", "boussole", "bout",
    "boutade", "bouteille", "boutique", "bouton", "bouture", "bovin", "boxe", "boxeur", "boyau", "boycott",
    "bracelet", "braconnage", "brahmane", "braise", "brame", "brancard", "branchie", "brandebourg", "branle", "braquage",
    "bras", "brasier", "brasserie", "bravade", "brave", "bravoure", "break", "brebis", "breche", "bref",
    "brelan", "breloque", "breuvage", "brevet", "bribe", "bricolage", "bride", "bridge", "brievete", "brigade",
    "brigand", "brillance", "brillant", "brimade", "brin", "brioche", "brique", "briquet", "bris", "brise",
    "brise-glace", "bistre", "broc", "brocante", "brochure", "broderie", "bronchite", "bronze", "brosse", "brouette",
    "brouhaha", "brouillard", "brouille", "brouillon", "broussaille", "brousse", "broutille", "broyage", "bru", "bruine",
    "bruit", "brulure", "brume", "brun", "brusquerie", "brut", "brutalite", "brute", "bruyere", "buanderie",
    "bucolique", "budget", "buffet", "buffle", "buisson", "bulbe", "bull", "bulle", "bulletin", "bunker",
    "bure", "bureaucratie", "burin", "burlesque", "bus", "buste", "but", "butin", "butoir", "butte",
    "buvette", "buveur", "cabale", "cabane", "cabaret", "cabas", "cabine", "cabinet", "cable", "cabochon",
    "cabotage", "cabotin", "cabriolet", "cacao", "cacatoes", "cachalot", "cache", "cache-cache", "cachemire", "cachet",
    "cachette", "cadavre", "cadeau", "cadenas", "cadence", "cadet", "cadran", "cadre", "caducite", "cafard",
    "cafetiere", "cage", "cageot", "cagibi", "cagoule", "cahute", "caille", "caillou", "caisse", "caissier",
    "cajolerie", "cal", "calamar", "calamine", "calamite", "calcaire", "calcification", "calcul", "calculatrice", "cale",
    "calebasse", "caleche", "calecon", "calendrier", "calibre", "calice", "calicot", "calife", "calin", "calinerie",
    "calleux", "calligraphie", "calmant", "calme", "calomnie", "calorie", "calotte", "calque", "calumet", "calvaire",
    "calvitie", "camarade", "camembert", "camescope", "camion", "camionnette", "camisole", "camomille", "camoufler", "camp"
];

let motOriginal = "";
let score = 0;

function obtenirMotsFiltres() {
    const categorie = document.getElementById('difficulty').value;
    
    if (categorie === 'facile') {
        return listeMots.filter(mot => mot.length >= 3 && mot.length <= 5);
    } else if (categorie === 'moyen') {
        return listeMots.filter(mot => mot.length >= 6 && mot.length <= 8);
    } else if (categorie === 'difficile') {
        return listeMots.filter(mot => mot.length >= 9);
    } else if (categorie === 'dix') {
        return listeMots.filter(mot => mot.length === 10);
    }
    
    return listeMots;
}

function brouillerMot(mot) {
    let lettres = mot.split("");
    for (let i = lettres.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [lettres[i], lettres[j]] = [lettres[j], lettres[i]];
    }
    return lettres.join("");
}

function demarrerJeu() {
    const motsDisponibles = obtenirMotsFiltres();
    const listeAUtiliser = motsDisponibles.length > 0 ? motsDisponibles : listeMots;
    const indexAleatoire = Math.floor(Math.random() * listeAUtiliser.length);
    let motTire = listeAUtiliser[indexAleatoire];
    
    motOriginal = motTire.charAt(0).toUpperCase() + motTire.slice(1);
    
    let motBrouille = brouillerMot(motOriginal);
    document.getElementById('scrambled-word-display').textContent = motBrouille;
    
    document.getElementById('user-input').value = "";
    document.getElementById('message').textContent = "";
    document.getElementById('next-btn').style.display = "none";
    document.getElementById('user-input').focus();
}

function verifierProposition() {
    const proposition = document.getElementById('user-input').value.trim();
    const elementMessage = document.getElementById('message');

    if (proposition === "") return;

    if (proposition.toLowerCase() === motOriginal.toLowerCase()) {
        elementMessage.textContent = `Bravo ! Le mot était bien "${motOriginal}".`;
        elementMessage.style.color = "var(--success-color)";
        document.getElementById('next-btn').style.display = "inline-block";
        
        score++;
        document.getElementById('score').textContent = score;
    } else {
        elementMessage.textContent = "Ce n'est pas le bon mot. Réessaie !";
        elementMessage.style.color = "var(--error-color)";
    }
}

function changerTheme() {
    const body = document.body;
    const themeBtn = document.getElementById('theme-toggle');
    
    body.classList.toggle('dark-theme');
    
    if (body.classList.contains('dark-theme')) {
        themeBtn.textContent = "Thème Clair";
    } else {
        themeBtn.textContent = "Thème Sombre";
    }
}

document.getElementById('submit-btn').addEventListener('click', verifierProposition);
document.getElementById('next-btn').addEventListener('click', demarrerJeu);
document.getElementById('change-word-btn').addEventListener('click', demarrerJeu);
document.getElementById('theme-toggle').addEventListener('click', changerTheme);

document.getElementById('difficulty').addEventListener('change', demarrerJeu);

document.addEventListener('keydown', function(evenement) {
    if (evenement.key === 'Enter') {
        const boutonSuivant = document.getElementById('next-btn');
        if (boutonSuivant.style.display !== "none") {
            demarrerJeu();
        }
        else if (document.activeElement === document.getElementById('user-input')) {
            verifierProposition();
        }
    }
});

window.onload = demarrerJeu;