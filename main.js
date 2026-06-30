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

let mode = 'classique';            // 'classique' | 'chrono' | 'survie'
let chronoActif = false;
let combo = 0;
let comboMaxManche = 0;
let scoreManche = 0;
let tempsTotal = 0;
let tempsRestant = 0;
let dernierTemps = null;
let dernierTicSec = 99;
let rafId = null;
let sonActif = true;

let meilleurCombo = 0;
let recordSurvie = 0;
let motEnOr = false;
let vitesseActive = false;

const RAYON = 100;
const CIRCONFERENCE = 2 * Math.PI * RAYON;

const zoneChrono = document.getElementById('chrono-area');
const comboNumEl = document.getElementById('combo-num');
const tempsRestantEl = document.getElementById('time-left');
const anneauFeu = document.querySelector('.dial-fire');
const braise = document.querySelector('.ember');
const deplacementFlamme = document.getElementById('flameDisplace');

function estTempsLimite() {
    return mode === 'chrono' || mode === 'survie';
}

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
    arreterChrono();

    const motsDisponibles = obtenirMotsFiltres();
    const listeAUtiliser = motsDisponibles.length > 0 ? motsDisponibles : listeMots;
    const indexAleatoire = Math.floor(Math.random() * listeAUtiliser.length);
    let motTire = listeAUtiliser[indexAleatoire];
    
    motOriginal = motTire.charAt(0).toUpperCase() + motTire.slice(1);
    
    let motBrouille = brouillerMot(motOriginal);
    let tentatives = 0;
    while (motBrouille === motOriginal && motOriginal.length > 1 && tentatives < 10) {
        motBrouille = brouillerMot(motOriginal);
        tentatives++;
    }
    const affichageMot = document.getElementById('scrambled-word-display');
    affichageMot.textContent = motBrouille;

    motEnOr = Math.random() < 0.18;
    affichageMot.classList.toggle('mot-or', motEnOr);
    document.getElementById('or-badge').hidden = !motEnOr;
    
    document.getElementById('user-input').value = "";
    document.getElementById('message').textContent = "";
    const boutonSuivant = document.getElementById('next-btn');
    boutonSuivant.style.display = "none";
    boutonSuivant.textContent = "Mot suivant";

    if (estTempsLimite()) {
        zoneChrono.hidden = false;
        definirIntensiteCombo();
        lancerChrono();
    } else {
        zoneChrono.hidden = true;
    }

    document.getElementById('user-input').focus();
}

function verifierProposition() {
    const proposition = document.getElementById('user-input').value.trim();
    const elementMessage = document.getElementById('message');

    if (proposition === "") return;

    if (proposition.toLowerCase() === motOriginal.toLowerCase()) {
        if (estTempsLimite()) {
            combo++;
            if (combo > comboMaxManche) comboMaxManche = combo;
            majMeilleurCombo();

            const bonusTemps = Math.floor(tempsRestant / 1000) * 3;
            let pointsGagnes = Math.round((10 + bonusTemps) * combo);
            if (motEnOr) pointsGagnes *= 2;
            score += pointsGagnes;
            scoreManche += pointsGagnes;
            document.getElementById('score').textContent = score;

            arreterChrono();
            definirIntensiteCombo();
            flareFeu();
            popCombo();
            popPoints(pointsGagnes);
            sonBonne(combo);
            if (motEnOr) { sonOr(); confettis(); }
            else if (combo === 5 || combo === 10 || combo === 25) confettis();

            elementMessage.textContent = motEnOr
                ? `Mot en or ! Combo x${combo}, +${pointsGagnes} points !`
                : `Combo x${combo} ! +${pointsGagnes} points.`;
            elementMessage.style.color = "var(--success-color)";
        } else {
            const gain = motEnOr ? 2 : 1;
            score += gain;
            document.getElementById('score').textContent = score;
            sonBonne(1);
            if (motEnOr) sonOr();
            elementMessage.textContent = motEnOr
                ? `Mot en or ! +2 points. Le mot était "${motOriginal}".`
                : `Bravo ! Le mot était bien "${motOriginal}".`;
            elementMessage.style.color = "var(--success-color)";
        }
        document.getElementById('next-btn').style.display = "inline-block";
    } else {
        if (mode === 'survie') {
            finManche("Mauvaise réponse");
        } else {
            sonRate();
            elementMessage.textContent = "Ce n'est pas le bon mot. Réessaie !";
            elementMessage.style.color = "var(--error-color)";
        }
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
document.getElementById('change-word-btn').addEventListener('click', function () {
    reinitialiserManche();
    demarrerJeu();
});
document.getElementById('theme-toggle').addEventListener('click', changerTheme);
document.getElementById('sound-toggle').addEventListener('click', basculerSon);
document.getElementById('mode-select').addEventListener('change', changerMode);

document.getElementById('difficulty').addEventListener('change', function () {
    reinitialiserManche();
    demarrerJeu();
});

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

window.onload = function () {
    chargerRecords();
    demarrerJeu();
};
// ================= Mode Chrono + Combo de feu =================

function definirIntensiteCombo() {
    comboNumEl.textContent = combo;
    const glow = 8 + Math.min(combo, 12) * 2.4;
    const scale = 1 + Math.min(combo, 12) * 0.03;
    zoneChrono.style.setProperty('--glow-size', glow);
    zoneChrono.style.setProperty('--combo-scale', scale);
    if (deplacementFlamme) {
        deplacementFlamme.setAttribute('scale', 3 + Math.min(combo, 12) * 0.9);
    }
    if (combo >= 10) {
        zoneChrono.classList.add('is-purple');
    } else {
        zoneChrono.classList.remove('is-purple');
    }
}

function mettreAJourAnneau(fraction) {
    if (fraction < 0) fraction = 0;
    if (fraction > 1) fraction = 1;

    anneauFeu.style.strokeDasharray = CIRCONFERENCE;
    anneauFeu.style.strokeDashoffset = CIRCONFERENCE * (1 - fraction);

    const angle = (-90 + 360 * fraction) * Math.PI / 180;
    const x = 120 + RAYON * Math.cos(angle);
    const y = 120 + RAYON * Math.sin(angle);
    braise.setAttribute('cx', x.toFixed(2));
    braise.setAttribute('cy', y.toFixed(2));
    braise.style.opacity = fraction > 0.01 ? '1' : '0';

    tempsRestantEl.textContent = (vitesseActive ? '⚡ ' : '') + (tempsRestant / 1000).toFixed(1) + 's';

    if (tempsRestant <= 3000) {
        zoneChrono.classList.add('is-urgent');
    } else {
        zoneChrono.classList.remove('is-urgent');
    }
}

function boucleChrono(timestamp) {
    if (!chronoActif) return;
    if (dernierTemps === null) dernierTemps = timestamp;
    const delta = timestamp - dernierTemps;
    dernierTemps = timestamp;
    tempsRestant -= delta;

    const sec = Math.ceil(tempsRestant / 1000);
    if (sec <= 3 && sec > 0 && sec !== dernierTicSec) {
        dernierTicSec = sec;
        sonTic();
    }

    if (tempsRestant <= 0) {
        tempsRestant = 0;
        mettreAJourAnneau(0);
        tempsEcoule();
        return;
    }
    mettreAJourAnneau(tempsRestant / tempsTotal);
    rafId = requestAnimationFrame(boucleChrono);
}

function lancerChrono() {
    const facteur = Math.max(0.45, 1 - combo * 0.05);
    vitesseActive = facteur < 0.999;
    const base = Math.round(4 + motOriginal.length * 0.8) * 1000;
    tempsTotal = Math.min(15000, Math.max(2500, Math.round(base * facteur)));
    tempsRestant = tempsTotal;
    dernierTemps = null;
    dernierTicSec = 99;
    chronoActif = true;
    zoneChrono.classList.remove('is-out');
    mettreAJourAnneau(1);
    rafId = requestAnimationFrame(boucleChrono);
}

function arreterChrono() {
    chronoActif = false;
    if (rafId) cancelAnimationFrame(rafId);
    rafId = null;
}

function tempsEcoule() {
    if (mode === 'survie') {
        finManche("Temps écoulé");
        return;
    }
    arreterChrono();
    combo = 0;
    definirIntensiteCombo();
    zoneChrono.classList.add('is-out');
    sonFin();

    const elementMessage = document.getElementById('message');
    elementMessage.textContent = `Temps écoulé ! Le mot était "${motOriginal}".`;
    elementMessage.style.color = "var(--error-color)";
    document.getElementById('next-btn').style.display = "inline-block";
}

function flareFeu() {
    zoneChrono.classList.remove('is-flare');
    void zoneChrono.offsetWidth;
    zoneChrono.classList.add('is-flare');
    setTimeout(() => zoneChrono.classList.remove('is-flare'), 600);
}

function popCombo() {
    comboNumEl.classList.remove('pop');
    void comboNumEl.offsetWidth;
    comboNumEl.classList.add('pop');
}

function popPoints(points) {
    const pop = document.createElement('span');
    pop.className = 'points-pop';
    pop.textContent = '+' + points;
    zoneChrono.querySelector('.fire-dial').appendChild(pop);
    setTimeout(() => pop.remove(), 950);
}

function reinitialiserManche() {
    combo = 0;
    comboMaxManche = 0;
    scoreManche = 0;
    definirIntensiteCombo();
}

function changerMode() {
    mode = document.getElementById('mode-select').value;
    reinitialiserManche();
    demarrerJeu();
}

function finManche(raison) {
    arreterChrono();
    zoneChrono.classList.add('is-out');
    sonFin();

    const record = scoreManche > recordSurvie;
    if (record) {
        recordSurvie = scoreManche;
        sauvegarderRecords();
        majAffichageRecords();
        sonRecord();
        confettis();
    }

    const elementMessage = document.getElementById('message');
    let txt = `${raison} ! Manche : x${comboMaxManche}, ${scoreManche} pts.`;
    if (record) txt += " Nouveau record !";
    elementMessage.textContent = txt;
    elementMessage.style.color = "var(--error-color)";

    combo = 0;
    comboMaxManche = 0;
    scoreManche = 0;

    const btn = document.getElementById('next-btn');
    btn.textContent = "Rejouer";
    btn.style.display = "inline-block";
}

// ----- Records persistants (localStorage) -----

function chargerRecords() {
    try {
        meilleurCombo = parseInt(localStorage.getItem('devineMot_meilleurCombo')) || 0;
        recordSurvie = parseInt(localStorage.getItem('devineMot_recordSurvie')) || 0;
        const s = localStorage.getItem('devineMot_son');
        if (s !== null) sonActif = s === '1';
    } catch (e) { /* localStorage indisponible */ }
    majAffichageRecords();
    majBoutonSon();
}

function sauvegarderRecords() {
    try {
        localStorage.setItem('devineMot_meilleurCombo', meilleurCombo);
        localStorage.setItem('devineMot_recordSurvie', recordSurvie);
    } catch (e) { /* localStorage indisponible */ }
}

function majMeilleurCombo() {
    if (combo > meilleurCombo) {
        meilleurCombo = combo;
        sauvegarderRecords();
        majAffichageRecords();
    }
}

function majAffichageRecords() {
    const bc = document.getElementById('best-combo');
    const bs = document.getElementById('best-survival');
    if (bc) bc.textContent = meilleurCombo;
    if (bs) bs.textContent = recordSurvie;
}

// ----- Sons (Web Audio, aucun fichier requis) -----

let audioCtx = null;

function getAudio() {
    if (!sonActif) return null;
    if (!audioCtx) {
        try {
            audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        } catch (e) {
            return null;
        }
    }
    if (audioCtx.state === 'suspended') audioCtx.resume();
    return audioCtx;
}

function bip(freq, duree, type, volume, decalage) {
    const ctx = getAudio();
    if (!ctx) return;
    const t0 = ctx.currentTime + (decalage || 0);
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, t0);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(volume || 0.2, t0 + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duree);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + duree + 0.02);
}

function sonBonne(c) {
    const note = 440 * Math.pow(2, Math.min(c, 16) / 12);
    bip(note, 0.12, 'triangle', 0.22, 0);
    bip(note * 1.5, 0.14, 'triangle', 0.16, 0.05);
}

function sonRate() {
    bip(160, 0.18, 'sawtooth', 0.18, 0);
    bip(120, 0.22, 'sawtooth', 0.16, 0.04);
}

function sonTic() {
    bip(900, 0.04, 'square', 0.12, 0);
}

function sonFin() {
    bip(330, 0.18, 'sawtooth', 0.2, 0);
    bip(247, 0.2, 'sawtooth', 0.2, 0.12);
    bip(165, 0.32, 'sawtooth', 0.2, 0.26);
}

function sonRecord() {
    [523, 659, 784, 1047].forEach((n, i) => bip(n, 0.16, 'triangle', 0.2, i * 0.09));
}

function sonOr() {
    [784, 988, 1319].forEach((n, i) => bip(n, 0.12, 'triangle', 0.18, i * 0.06));
}

function basculerSon() {
    sonActif = !sonActif;
    try { localStorage.setItem('devineMot_son', sonActif ? '1' : '0'); } catch (e) {}
    majBoutonSon();
    if (sonActif) sonBonne(1);
}

function majBoutonSon() {
    const btn = document.getElementById('sound-toggle');
    if (btn) btn.textContent = sonActif ? "Son : On" : "Son : Off";
}

// ----- Confettis (paliers et records) -----

function confettis() {
    const couleurs = ['#ff7a00', '#ffd000', '#ff2d00', '#8a1fff', '#00c2ff', '#28a745'];
    for (let i = 0; i < 36; i++) {
        const piece = document.createElement('div');
        piece.className = 'confetti-piece';
        piece.style.background = couleurs[i % couleurs.length];
        piece.style.left = (45 + Math.random() * 10) + 'vw';
        piece.style.setProperty('--dx', (Math.random() * 2 - 1).toFixed(2));
        piece.style.setProperty('--rot', (Math.random() * 720 - 360) + 'deg');
        piece.style.animationDelay = (Math.random() * 0.15).toFixed(2) + 's';
        document.body.appendChild(piece);
        setTimeout(() => piece.remove(), 1500);
    }
}
