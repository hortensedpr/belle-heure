# Belle Heure

Activités, jeux et groupes pensés pour les personnes d'environ 90 ans, et pour les animateurs qui les accompagnent.

<p><img src="docs/captures/belleheure-desk-fr.jpg" width="62%" alt="Capture ordinateur"> <img src="docs/captures/belleheure-m2-fr.jpg" width="20%" alt="Capture téléphone"></p>

**Démo :** https://belle-heure.vercel.app

## Ce que fait l'appli
- **19 activités** dans 8 catégories (mémoire, musique, mouvement assis, création, souvenirs, culture et débats, nature…), classées selon les goûts et les capacités de la personne : vue, audition, mains, mobilité, fatigue.
- **3 jeux jouables à l'écran**, chacun en trois niveaux (classique, connaisseur, expert) : paires savantes (peintres, écrivains, inventeurs…), proverbes et origine des expressions, loto annoncé à voix haute pour toute la salle.
- **Sécurité :** les activités debout sont masquées si la personne reste assise, une liste « avant de commencer » doit être cochée pour les activités physiques, un bouton « je veux m'arrêter » est présent à chaque étape et un bouton d'aide est visible partout (15 / 112).
- **Groupes :** séances en salle ou à distance, invitation d'un proche, petits signes au groupe.
- **Espace animateur :** tableau de bord d'engagement (participation, achèvement, humeur avant/après, arrêts) et modèle de rapport mensuel.
- **Mode d'emploi intégré :** à quoi sert l'appli, comment elle marche et comment l'installer sur l'écran d'accueil.

## Choix de conception
Texte de 21 à 25 px (police Atkinson Hyperlegible), boutons de 64 px minimum, mode très contrasté noir et jaune, lecture à voix haute, une action par écran, aucun chronomètre. Le ton s'adresse à des adultes, avec des contenus exigeants : on adapte l'outil, pas l'ambition.

## Technique
Une page HTML/CSS/JavaScript (plus la fenêtre « Mode d'emploi » : `guide.js`, `guide.css`), sans dépendance ni serveur. Le profil et l'historique restent dans le navigateur (localStorage). Synthèse vocale native (Web Speech API).

Prototype : la visio et l'alerte à l'aidant sont simulées.

---
*Activities, games and groups for people around 90, with an engagement dashboard for care staff. Single-page web app, accessibility-first (large type, high contrast, text-to-speech).*
