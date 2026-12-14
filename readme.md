# 🕷️ Formation Complète : Extraire et Exploiter des Données via Web Scraping en Python

Une formation pratique et progressive conçue pour maîtriser l'inspection du DOM, l'extraction de sites statiques et dynamiques, le respect du cadre légal et l'industrialisation de pipelines de collecte de données en Python.

---

## 🎯 Informations Générales

* **Public cible :** Data Analysts, Data Scientists, Développeurs Python, Débutants avancés
* **Prérequis :** Bases de Python (variables, listes, dictionnaires, boucles, fonctions) et notions HTTP (`requests`, `pandas`)
* **Objectif pédagogique :** À l'issue de cette formation, vous serez capable d'analyser l'architecture web d'une page (HTML5, CSS, JS, DOM), de repérer les API cachées (`Fetch/XHR`), de scraper des pages statiques (`BeautifulSoup4`, `lxml`) et dynamiques (`Selenium`, `Playwright`), de respecter les règles légales et anti-bot (`RGPD`, `robots.txt`), et de fiabiliser vos extractions avec `Regex`, `Pydantic` et `Scrapy`.

---

## 🗺️ Programme Détaillé de la Formation

### 1. Rappels Fondamentaux — HTTP, Réponse & Positionnement
* La hiérarchie d'accès aux données : fichiers ouverts $\rightarrow$ API officielle $\rightarrow$ Web Scraping en dernier recours.
* L'astuce professionnelle (`DevTools` $\rightarrow$ `Network` $\rightarrow$ `Fetch/XHR`) pour intercepter directement les flux JSON d'une API interne cachée.
* **Exercice pratique :** Diagnostic du code source (`Ctrl + U`) sur *Books to Scrape* pour distinguer un site statique d'un site dynamique.

### 2. Anatomie du Web — HTML5, Tableaux, Sélecteurs CSS & XPath
* Compréhension de l'arbre DOM (*Document Object Model*), des balises HTML5, des attributs (`id`, `class`, `href`, `src`, `data-*`) et des tableaux (`<table>`, `<thead>`, `<tbody>`, `<tr>`, `<th>`, `<td>`).
* Maîtrise et comparaison des deux langages de ciblage : **Sélecteurs CSS** vs **Expressions XPath** (navigation ascendante, filtrage textuel) et tests en console (`$$()` et `$x()`).
* **Exercice pratique :** Construction d'un arbre DOM avec `lxml.html` et extraction ciblée d'un tableau de classement via XPath et sélecteurs CSS.

### 3. Parsing Statique avec `BeautifulSoup4` (`bs4`) & `Pandas`
* Choix du parseur (`lxml` vs `html.parser`) et gestion de l'encodage UTF-8.
* Comparaison entre les méthodes historiques (`.find()`, `.find_all()`) et les sélecteurs CSS standardisés (`.select_one()`, `.select()`).
* Reconstruction des URLs relatives avec `urllib.parse.urljoin()` et raccourci `pd.read_html()` pour les tableaux.
* **Exercice pratique :** Extraction des fiches livres et collecte complète des catégories de *Books to Scrape*.

### 4. Scraping Multi-Pages — Crawling, Pagination & Fichiers Binaires
* Automatisation de la navigation multi-pages via boucle `while` en suivant dynamiquement le bouton *Suivant* (`li.next > a`).
* Architecture à deux niveaux (*Index $\rightarrow$ Détail*) et déduplication via `set()`.
* Téléchargement et affichage de médias binaires (images, PDF) via `response.content` et `IPython.display.Image`.
* **Exercice pratique :** Pagination sur 3 pages du catalogue et récupération binaire d'une couverture de livre.

### 5. Enjeux Juridiques, Éthique & Pièges Techniques (Anti-Bot)
* Cadre légal français et européen : directives de la **CNIL**, respect du **RGPD**, droit *sui generis* des bases de données et CGU.
* Lecture et interprétation des fichiers `/robots.txt` et `/sitemap.xml`.
* Identification des pièges anti-bot : **Honeypots** (pots de miel cachés en CSS), **Data Poisoning** (empoisonnement de données) et fragilité du DOM.
* Bonnes pratiques de courtoisie : pauses aléatoires (`random.uniform`), rotation d'en-têtes et exécution nocturne (`cronjobs`).
* **Exercice pratique :** Vérification programmatique des permissions d'accès d'un site via `urllib.robotparser`.

### 6. Sites Dynamiques (JavaScript) avec `Selenium` & `Playwright`
* Fonctionnement du rendu côté client (*SPA* — React, Vue, Angular) et limites de `requests`.
* Pilotage synchrone d'un navigateur *headless* avec **Selenium** (architecture idéale et sans bug `asyncio` sous Jupyter Windows) et attentes intelligentes avec `WebDriverWait`.
* Panorama de **Playwright** en alternative moderne asynchrone.
* **Exercice pratique :** Extraction de citations générées dynamiquement en JavaScript sur *Quotes to Scrape JS*.

### 7. Interactions Avancées & Interception Réseau
* Simulation complète d'un parcours utilisateur : remplissage de formulaires, clics, gestion des modales et défilement infini (*Infinite Scroll* via `window.scrollTo`).
* Principe de l'interception des réponses réseau (`page.on("response")`) pour capter directement les requêtes XHR en arrière-plan.
* **Exercice pratique :** Automatisation du défilement infini sur *Quotes to Scrape Scroll* pour charger dynamiquement plusieurs lots de données.

### 8. Nettoyage Fin (`Regex`), Validation (`Pydantic`) & Performance (`selectolax`)
* Extraction et nettoyage de valeurs numériques bruitées (prix, devises, quantités en stock) avec le module standard `re`.
* Définition de contrats de données stricts avec `Pydantic` (`BaseModel`) pour détecter immédiatement toute évolution du HTML cible.
* Aperçu du parseur haute performance `selectolax`.
* **Exercice pratique :** Nettoyage par expressions régulières et validation stricte d'un lot de fiches produits bruitées.

### 9. Passage à l'Échelle avec le Framework `Scrapy` & Stockage
* Architecture professionnelle d'un projet **Scrapy** : *Spiders*, concurrence asynchrone native, régulation automatique de cadence (`AutoThrottle`), *Item Pipelines* et couplage JS (`scrapy-playwright`).
* Stratégies de résilience et de stockage : sauvegardes incrémentales (*checkpoints*) au format JSON Lines (`.jsonl`), CSV, Parquet et bases SQL.
* **Exercice pratique :** Implémentation d'une sauvegarde incrémentale `.jsonl` et relecture directe dans `pandas`.

---

## 🎓 Cas Pratique Final (Mini-Projet)

**Pipeline Complet de Scraping Multi-Catégories & Analyse Comparative :**  
Conception d'un pipeline automatisé de bout en bout qui crawle plusieurs pages des catégories *Travel* et *Mystery* sur *Books to Scrape*, nettoie les prix via expressions régulières (`re`), convertit les notes textuelles en scores numériques, calcule des statistiques comparatives par catégorie sous `pandas` et exporte le jeu de données consolidé dans `catalogue_livres_scrape.csv`.

---

## 🛠️ Écosystème Technique Abordé

* **Requêtes & Parsing HTML :** `requests`, `BeautifulSoup4` (`bs4`), `lxml`, `selectolax`, `urllib`
* **Automatisation Navigateur (JS) :** `Selenium`, `Playwright`
* **Industrialisation & Crawling :** `Scrapy`, `scrapy-playwright`
* **Nettoyage, Validation & Data :** `re` (Regex), `pydantic`, `pandas`, `json`
* **Bacs à sable & Sources explorées :** *Books to Scrape*, *Quotes to Scrape* (Statique, JS, Scroll), *data.gouv.fr*, *Wikipédia*

---

## License

[GPL-3.0](https://choosealicense.com/licenses/gpl-3.0/)

## Contact

📫 How to reach me: *issam.eddine.kebiri@gmail.com*

🌐 My Portfolio: *<https://issam-kebiri.github.io/>*

🔗 Project Link: [https://github.com/issam-kebiri/Formation_Python_WebScraping](https://github.com/Issam-KEBIRI/Formation_Python_WebScraping)