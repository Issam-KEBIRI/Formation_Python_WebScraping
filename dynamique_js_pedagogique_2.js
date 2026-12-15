/* ============================================================================
   GUIDE INTERACTIF & PÉDAGOGIQUE : JAVASCRIPT, DOM & FETCH/XHR POUR LE SCRAPING
   Auteur : Issam KEBIRI — Formation Python Web Scraping
   Usage  : Ouvrir dans VS Code (coloration syntaxique + repliage des blocs)
            ET tester directement dans la Console DevTools (F12 -> Console)
            sur 'anatomie_html_pedagogique_2.html' !
   ============================================================================ */

/* ----------------------------------------------------------------------------
   0. PREUVE VISUELLE DE LIAISON AVEC LE FICHIER HTML
      Dès que ce script est chargé par le navigateur, il met à jour le 3e
      encadré du bandeau en haut de page et injecte une 3e carte livre !
   ---------------------------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
    const jsBox = document.getElementById("statut-js-box");
    if (jsBox) {
        jsBox.style.borderLeft = "5px solid #eab308";
        jsBox.style.backgroundColor = "#fefce8";
        jsBox.innerHTML = `<strong>3. JavaScript Externe :</strong> <span style="color:#a16207; font-weight:bold;">Connecté (dynamique_js_pedagogique_2.js exécuté !)</span>`;
    }

    // Active le bouton "+ Simuler un chargement JS" présent dans la section 2
    configurerBoutonChargerPlus();

    // Injecte automatiquement une 3e carte livre pour prouver visuellement
    // le rendu côté client (absent du code source Ctrl+U !)
    injecterLivreDynamique(
        "Livre Injecté par JS (Absent de Ctrl+U)",
        "42.00 €",
        "Généré dynamiquement via DOM"
    );
});


/* ----------------------------------------------------------------------------
   1. POURQUOI JAVASCRIPT EST CRITIQUE EN WEB SCRAPING ?
   ----------------------------------------------------------------------------
   Sur un site STATIQUE, le serveur envoie tout le HTML d'un coup (Ctrl+U).
   Sur un site DYNAMIQUE (SPA : React, Vue, Angular), le HTML initial est vide :
   c'est JavaScript qui s'exécute dans le navigateur pour :
   - Interroger une API interne en arrière-plan (Fetch / XMLHttpRequest)
   - Injecter dynamiquement les balises dans l'arbre DOM (document.createElement)
   - Réagir aux actions de l'utilisateur (clics, formulaires, Infinite Scroll)
   ---------------------------------------------------------------------------- */


// ============================================================================
// 2. MANIPULER ET INTERROGER LE DOM (Ce que font Selenium & la Console F12)
// ============================================================================

// A. Sélectionner un élément unique (équivalent de soup.select_one() en Python)
const titrePrincipal = document.querySelector("h1");
console.log("Titre de la page :", titrePrincipal ? titrePrincipal.textContent : "Introuvable");

// B. Sélectionner une liste d'éléments (équivalent de soup.select() en Python)
//    -> Dans la console Chrome/Edge, $$('.carte-livre') est le raccourci officiel
//       de document.querySelectorAll('.carte-livre') !
const cartesLivres = document.querySelectorAll("article.carte-livre");

cartesLivres.forEach((carte, index) => {
    const titre = carte.querySelector("h3 a").getAttribute("title");
    const prix = carte.querySelector(".prix").textContent.trim();
    const idInterne = carte.dataset.id; // Lit l'attribut HTML data-id="..."
    console.log(`Livre #${index + 1} [ID=${idInterne}] : ${titre} -> ${prix}`);
});


// ============================================================================
// 3. SIMULER LE RENDU DYNAMIQUE (Client-Side Rendering / SPA)
// ============================================================================
// Voici exactement ce que fait un site React/Vue quand il affiche des données
// après le chargement initial de la page (pourquoi requests.get() ne les voit pas) :

let compteurJs = 900;

function injecterLivreDynamique(titre, prix, stock) {
    const grille = document.querySelector(".grille-produits");
    if (!grille) return;

    compteurJs += 1;

    // Création d'un nouvel élément <article class="carte-livre"> en mémoire
    const nouvelArticle = document.createElement("article");
    nouvelArticle.className = "carte-livre";
    nouvelArticle.dataset.id = String(compteurJs);
    nouvelArticle.style.borderLeft = "5px solid #eab308"; // Bordure jaune = créé par JS
    nouvelArticle.style.backgroundColor = "#fefce8";

    // Injection du HTML interne (généré côté client par JavaScript)
    nouvelArticle.innerHTML = `
        <h3><a href="catalogue/livre-js-${compteurJs}.html" title="${titre}">${titre}</a></h3>
        <p class="prix">${prix}</p>
        <p class="stock-dispo">${stock}</p>
    `;

    // Ajout dans le DOM visible : seul un navigateur (Selenium/Playwright) le verra !
    grille.appendChild(nouvelArticle);
}


// ============================================================================
// 4. L'ASTUCE PRO : FETCH / XHR (Les appels API cachés en arrière-plan)
// ============================================================================
// Quand un site moderne charge ses données sans recharger toute la page,
// il utilise la fonction native fetch() pour récupérer du JSON propre.
// -> En ouvrant F12 -> Network -> Fetch/XHR, vous interceptez exactement cet appel !

async function chargerDonneesViaFetch() {
    // Exemple réel d'appel API JSON effectué en arrière-plan par une page web :
    const urlApiInterne = "https://www.data.gouv.fr/api/1/datasets/?q=transport&page_size=3";

    try {
        // 1. Le navigateur envoie une requête HTTP asynchrone en arrière-plan
        const reponse = await fetch(urlApiInterne);

        // 2. Vérification du statut HTTP (200 OK)
        if (!reponse.ok) {
            throw new Error(`Erreur HTTP : ${reponse.status}`);
        }

        // 3. Conversion directe de la réponse en objet JSON (zéro parsing HTML !)
        const donneesJson = await reponse.json();
        console.log("Flux JSON interceptable dans Fetch/XHR :", donneesJson.data);

    } catch (erreur) {
        console.error("Échec de l'appel Fetch :", erreur);
    }
}


// ============================================================================
// 5. ÉVÉNEMENTS UTILISATEUR & INFINITE SCROLL (Pourquoi Selenium est requis)
// ============================================================================

// A. Réagir à un clic sur un bouton (ex: bouton "Afficher plus" ou bannière cookies)
function configurerBoutonChargerPlus() {
    const bouton = document.querySelector("#btn-charger-plus");
    if (bouton) {
        bouton.addEventListener("click", () => {
            console.log("Clic détecté : chargement d'un nouveau lot de données...");
            injecterLivreDynamique(
                "Nouveau Livre Chargé au Clic",
                "24.90 €",
                "Ajouté dynamiquement au clic"
            );
        });
    }
}

// B. Détecter l'arrivée en bas de page (Mécanisme de l'Infinite Scroll)
//    -> Dans Selenium (Module 7), on reproduit ce comportement avec :
//       driver.execute_script("window.scrollTo(0, document.body.scrollHeight);")
window.addEventListener("scroll", () => {
    const hauteurFenetre = window.innerHeight;
    const positionScroll = window.scrollY;
    const hauteurTotalePage = document.body.offsetHeight;

    // Si l'utilisateur atteint le bas de la page (à 50 pixels près)
    if (hauteurFenetre + positionScroll >= hauteurTotalePage - 50) {
        console.log("Bas de page atteint ! Le site déclenche un appel Fetch/XHR pour la suite.");
    }
});
