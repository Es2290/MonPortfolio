<div align="center">

# David BOCOSSA — Portfolio

**Étudiant en Informatique Industrielle & Maintenance · Systèmes embarqués · Développement web · Design & vidéo**

*« Je construis des systèmes qui fonctionnent — de l'automate industriel à l'interface web, en passant par le code embarqué. »*

![HTML5](https://img.shields.io/badge/HTML5-000000?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-000000?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-000000?style=flat-square&logo=javascript&logoColor=white)
![Statut](https://img.shields.io/badge/statut-en%20d%C3%A9veloppement-000000?style=flat-square)

</div>

---

## Sommaire

1. [À propos du projet](#-à-propos-du-projet)
2. [Qui suis-je ?](#-qui-suis-je-)
3. [Réalisations](#-réalisations)
4. [Compétences](#-compétences)
5. [Vie associative & engagement](#-vie-associative--engagement)
6. [Structure du dépôt](#-structure-du-dépôt)
7. [Lancer le projet en local](#-lancer-le-projet-en-local)
8. [Déploiement](#-déploiement)
9. [Feuille de route](#-feuille-de-route)
10. [Contact](#-contact)

---

## 📌 À propos du projet

Ce dépôt contient le code source de mon **portfolio personnel**, conçu et développé entièrement à la main, sans framework, en **HTML / CSS / JavaScript vanilla**.

Il présente mon parcours, mes compétences techniques et les projets que j'ai menés en informatique industrielle, en systèmes embarqués, en développement web et en création visuelle.

### Fonctionnalités

| Fonctionnalité | Description |
|---|---|
| **Design system sur mesure** | Thème sombre, variables CSS (`:root`), typographies *Bebas Neue*, *Instrument Serif* et *IBM Plex Mono* |
| **Section Hero** | Nom en grand format, texte de fond « BUILDER », photo, domaines d'expertise |
| **Parcours** | Frise chronologique (formation, autoformation, certifications) |
| **Compétences** | Cartes par domaine avec barres de progression animées au défilement |
| **Projets filtrables** | Grille de projets avec filtres *Web / POO / Embarqué / Design* |
| **Animations** | Apparitions au scroll (`IntersectionObserver`), curseur personnalisé |
| **Contact** | Formulaire, liens Email / LinkedIn / GitHub, indicateur de disponibilité |
| **Responsive** | Mise en page adaptée aux écrans de moins de 768 px |

---

## 👤 Qui suis-je ?

Je suis **David BOCOSSA** (*Dav Bks*), étudiant en **3ᵉ année d'Informatique Industrielle et Maintenance (IIM3)** à l'**UCAO-UUC** (École de Génie Électrique et Informatique, Cotonou, Bénin).

Je me situe à la frontière entre le **hardware** et le **software** : je programme des automates et des microcontrôleurs, je conçois des interfaces web et des plateformes complètes, et je réalise des vidéos et des visuels pour présenter mon travail et celui des autres.

- **Formation** : Licence en Informatique Industrielle & Maintenance — UCAO-UUC
- **Baccalauréat** : Série C
- **Autoformation continue** : développement web (HTML/CSS, JavaScript, React, Node.js, PHP/Laravel, Python), montage vidéo, motion design, design graphique
- **Engagement** : Organisateur Adjoint et membre du Bureau Exécutif de l'association scientifique **UCAO-TECH**

---

## 🛠 Réalisations

### 🏆 Fintech & Bitcoin

#### AgroTrace-BTC — *1ʳᵉ place au hackathon Bitcoin MasterMinds 2026 (BMM26)*
Plateforme agri-fintech qui relie des **investisseurs de la diaspora** aux **coopératives agricoles de Malanville** grâce au réseau **Bitcoin Lightning**.
- Les investisseurs financent en BTC/Lightning via un portefeuille **LNBits**.
- Les fonds sont débloqués **par jalons**, uniquement après vérification des preuves dans un tableau de bord d'administration.
- Le remboursement est redistribué aux investisseurs en plusieurs tranches.
- Champ de géolocalisation React (GPS + Nominatim) pour localiser les coopératives.
- Webhooks via ngrok, WebLN, e-mails transactionnels, déploiement sur Railway.

`Laravel 12` `PHP` `React` `LNBits` `Lightning Network` `Vite` `Git`

#### SATS-PI — *Hackathon Dakar Bitcoin Days*
*« Receive sats from the world, spend FCFA at home. »*
Pont entre le **Bitcoin Lightning** et les paiements locaux de la zone **UEMOA** (Mobile Money, Orange Money, Wave) pour réduire le coût des transferts de la diaspora.
- Flux : lien de paiement → facture Lightning → conversion BTC/XOF → versement automatique.
- Vision : interopérabilité avec **PI-SPI** (BCEAO) ; versements actuels via **FedaPay**.
- Site web complet (inscription, connexion, parcours de paiement, FAQ) et vidéo explicative en motion design.
- Architecture monorepo : backend FastAPI conteneurisé sous Docker, front React (Vite) décliné en APK Android (Capacitor) et application desktop (Tauri).
- Rôle : Product Lead (interface, design, pitch), dans une équipe de 3.

`FastAPI` `Python` `React` `Vite` `Docker` `Capacitor` `Tauri` `Lightning` `FedaPay`

---

### 🔌 Systèmes embarqués & IoT

#### SmartHarvest — *Projet de soutenance*
Étude et réalisation d'un **système hybride de récolte d'énergie** : panneau photovoltaïque + **générateur triboélectrique (TENG) à gouttes de pluie**, avec suivi 2D (soleil / pluie).
- Alimente une **maquette de maison intelligente** (LED, moteur DC, capteurs).
- Supervision IoT par ESP32 et MQTT, avec une piste SCADA (Node-RED).
- Cahier des charges complet (priorisation MoSCoW, FreeRTOS, planning sur 12 semaines) et dossier en cycle en V.

`ESP32` `MQTT` `FreeRTOS` `TENG` `Photovoltaïque` `Node-RED`

#### SmartPark Radar — *Aide au stationnement*
Système d'aide au stationnement à **4 capteurs à ultrasons**, avec écran OLED et alerte sonore.
- Zones de proximité, compensation de température, journal d'événements, vue « voiture » en temps réel.
- Interface web hybride : temps réel hébergé sur l'ESP32, historique dans Firebase.

`ESP32` `HC-SR04` `OLED` `Firebase` `WebServer`

#### AquaNode — *Surveillance du niveau d'eau d'un réservoir*
Mesure du niveau d'eau par ultrasons avec signalisation par LED et **interface web temps réel en WebSocket**.
- Simulation sous **Wokwi**, schéma et PCB sous **KiCad** (vérification ERC).

`ESP32` `HC-SR04` `WebSocket` `KiCad` `Wokwi`

#### Feux tricolores intelligents — *Machine à états sur Arduino Mega*
Carrefour complet à 4 voies piloté par une **machine à états finis (FSM)**.
- 12 LED tricolores indépendantes, afficheurs 7 segments multiplexés par logiciel (décodeur HEF4511), capteur de luminosité (LDR), bouton piéton.
- Réalisé sans NE555, CD4017 ni transistors : toute la logique est dans le code.

`Arduino Mega 2560` `C/C++` `FSM` `Multiplexage`

#### Microcontrôleurs AVR & logique programmable
- Feux tricolores sur **ATmega328P** en mode **Timer1 CTC** avec interruptions, sans `_delay_ms()` (simulation Proteus).
- Exposé et TP **VHDL** sous Quartus II : compteur BCD 0–9 avec afficheur 7 segments.
- Girouette électronique sur **PAL22V10** programmée en **CUPL**.

`AVR` `ATmega328P` `Proteus` `VHDL` `Quartus II` `CUPL`

---

### 🤖 Robotique

#### WallBot Painter (Spider-V2) — *Robot peintre mural autonome*
Robot grimpeur conçu pour **peindre des murs de façon autonome**.
- Simulation sous **ROS 2 Jazzy** et **Gazebo** (modèle URDF), sous Ubuntu 24.04.
- Architecture électrique à deux rails : électronique (LiPo 4S, Raspberry Pi, LiDAR, caméra RGB-D, ESP32-S3) et puissance (moteurs DC à encodeur, drivers Cytron, turbine de pulvérisation brushless).
- Dépôt : [QUANTUM-SQUAD-WALLBOTPAINTER](https://github.com/Es2290/QUANTUM-SQUAD-WALLBOTPAINTER)

`ROS 2` `Gazebo` `Python` `Raspberry Pi` `ESP32-S3` `LiDAR`

---

### ⚙️ Automatisme & énergie

#### Irrigation et pisciculture automatisées — *Automate TSX Micro*
Programmation d'un **automate Schneider TSX Micro** pour piloter un système d'irrigation avec étang piscicole, bassin tampon et forage.
- Programme **Ladder** (temporisations, mémoires internes) et schéma de câblage.

`TSX Micro` `Ladder` `IEC 61131-3` `GRAFCET`

#### Dimensionnement solaire
- Audit énergétique et dimensionnement d'un **système solaire hybride 48 V DC / 230 V AC** pour une PME agricole isolée : bilan de puissance, champ PV, parc de batteries, onduleur.
- Étude d'un convertisseur 12 V → 19,5 V pour alimenter un PC portable à partir d'un kit solaire domestique.

---

### 🌐 Développement web

#### Portail scolaire — *CPEG ALTIUS (Cotonou)*
Plateforme web complète pour un collège-lycée privé.
- Site vitrine, actualités, **inscriptions et réinscriptions en ligne**.
- Espaces **administration / enseignant / élève / parent** avec gestion des rôles.
- Notes et évaluations, emploi du temps, absences, suivi des frais de scolarité.
- **Bulletins PDF** générés automatiquement, avec règles d'accès liées aux paiements.
- Version hors ligne (logiciel / APK) en préparation.

`Laravel 12` `Breeze` `Blade` `MySQL` `DomPDF`

#### Autres projets web
- **D-Market** : boutique de vêtements en ligne (catalogue interactif, panier en JavaScript).
- **AgriUnleash Hub** : portail pour les candidats du hackathon UNLEASH (UniPod Bénin) autour de l'agriculture intelligente.
- **ArduLab** : application d'apprentissage d'Arduino et d'ESP32 pour les étudiants, avec l'assistant **Volt** (indices, dépannage, quiz, voix en langues locales) *(cahier des charges rédigé)*.
- **Maquettes UI** : site sur le thème de la musique, plateforme **Bk's Design**.
- **Ce portfolio**.

`HTML` `CSS` `JavaScript` `React` `Node.js` `PHP`

---

### 🎬 Design & vidéo

- **Vidéo de la conférence du Club OHADA Bénin** (section UCAO-UUC) : annonce en motion design, format 9:16, voix off générée par IA, plusieurs versions livrées au client.
- **Vidéos pour UCAO-TECH** : annonce de la Journée de découverte 2026, bannières animées projetées pendant l'événement, teasers pour l'Olympiade de Robotique UCAO.
- **Script du spot publicitaire de l'UCAO-UUC** (environ 5 min, avec interviews).
- **Vidéo explicative de SATS-PI** en motion design.
- Logos, affiches, présentations et identités visuelles.

`CapCut` `Canva` `Figma` `Motion design` `ElevenLabs`

---

## 🧰 Compétences

| Domaine | Outils & technologies |
|---|---|
| **Programmation** | Python, Java (POO), C / C++, JavaScript, PHP, VHDL |
| **Embarqué & IoT** | Arduino, ESP32, ESP32-S3, Raspberry Pi, AVR (ATmega328P), FreeRTOS, MQTT, WebSocket, I2C, SPI |
| **Automatisme** | Automates TSX Micro, Ladder, GRAFCET, IEC 61131-3, régulation PID, Modbus |
| **Robotique** | ROS 2, Gazebo, URDF |
| **Web** | HTML/CSS, React, Node.js, Laravel, FastAPI, REST API, Firebase |
| **Fintech** | Bitcoin Lightning, LNBits, WebLN, API de paiement (FedaPay) |
| **Conception & simulation** | KiCad, Proteus, Wokwi, Quartus II |
| **Maintenance** | Maintenance préventive, AMDEC, MTBF / MTTR |
| **Outils** | Git / GitHub, Docker, Linux (Ubuntu), XAMPP, ngrok |
| **Création** | Montage vidéo, motion design, Figma, Canva, design graphique, UI/UX |

---

## 🤝 Vie associative & engagement

- **Organisateur Adjoint et membre du Bureau Exécutif** de l'association scientifique **UCAO-TECH** (EGEI, UCAO-UUC).
- Co-organisation de la **Journée de découverte UCAO-TECH 2026** (conférence et team building).
- Représentant du Bureau Exécutif à la conférence publique **« L'avenir de la robotique au Bénin »** (novembre 2026).
- Préparation de l'**Olympiade de Robotique UCAO**.
- Lauréat du **hackathon Bitcoin MasterMinds 2026** avec AgroTrace-BTC.

---

## 📁 Structure du dépôt

```
MonPortfolio/
├── index.html      # Structure de la page (sections Hero, Parcours, Compétences, Projets, Contact)
├── style.css       # Design system, mise en page, animations, responsive
├── script.js       # Curseur, animations au scroll, barres de compétences, filtres, formulaire
└── img/
    └── Dav.png     # Photo de profil
```

> ⚠️ Pour un déploiement sur GitHub Pages, la page d'accueil doit s'appeler **`index.html`** en minuscules.

---

## 🚀 Lancer le projet en local

Aucune installation n'est nécessaire.

```bash
git clone https://github.com/Es2290/MonPortfolio.git
cd MonPortfolio
```

Ouvrez ensuite `index.html` dans un navigateur, ou lancez un petit serveur local :

```bash
# Avec Python
python -m http.server 8000
# puis ouvrez http://localhost:8000
```

---

## 🌍 Déploiement

Le site est 100 % statique et peut être hébergé gratuitement :

- **GitHub Pages** : *Settings → Pages → Branch : `main` → `/ (root)`*
- **Netlify** ou **Vercel** : glisser-déposer le dossier, ou connecter le dépôt

---

## 🗺 Feuille de route

- [ ] Rendre le formulaire de contact fonctionnel (Web3Forms / Formspree)
- [ ] Remplacer les projets d'exemple par les réalisations ci-dessus, avec liens et captures
- [ ] Ajouter un menu burger pour mobile
- [ ] Optimiser les images (format WebP)
- [ ] Ajouter les balises SEO et Open Graph, et une favicon
- [ ] Ajouter une version anglaise

---

## 📬 Contact

- **Email** : [davidbocossa23@gmail.com](mailto:davidbocossa23@gmail.com)
- **LinkedIn** : [david-bocossa-b698b2353](https://linkedin.com/in/david-bocossa-b698b2353)
- **GitHub** : [@Es2290](https://github.com/Es2290)

📍 Cotonou, Bénin — *Disponible pour stages, projets freelance et collaborations techniques ou créatives.*

---

<div align="center">

© 2026 David BOCOSSA — Conçu et développé par **Dav Bks**.

</div>
