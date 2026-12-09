# Tayssir Abdallah — Portfolio

Portfolio personnel statique en français, conçu pour fonctionner directement avec GitHub Pages.

## Contenu

- Accueil et présentation
- Portrait, danse, bénévolat et centres d’intérêt
- Projet Aura avec capture et lien vers la démo
- Formation, projet CRM, expérience associative, compétences et langues
- Idées de projets futurs
- Contact, GitHub et LinkedIn
- Téléchargement du CV original et impression du CV intégré en PDF

## Prévisualiser localement

Ouvrir `index.html` dans un navigateur. Pour un aperçu via un serveur local :

```bash
python3 -m http.server 8000
```

Puis ouvrir `http://localhost:8000`.

## Publier sur GitHub Pages

1. Se connecter au compte GitHub `2fgbpmttb9-arch`.
2. Créer un dépôt public nommé exactement `2fgbpmttb9-arch.github.io`.
3. Placer tous les fichiers de ce projet à la racine du dépôt : `index.html`, `src/`, `assets/`, `.nojekyll` et ce README.
4. Valider les fichiers sur la branche `main`.
5. Dans **Settings → Pages**, choisir **Deploy from a branch**, puis **main / (root)** si GitHub ne l’a pas déjà configuré automatiquement.
6. Après la génération, le site sera accessible à l’adresse :

```text
https://2fgbpmttb9-arch.github.io/
```

## Structure

```text
index.html                 Contenu et structure du portfolio
src/styles.css             Design responsive et styles d’impression
src/main.js                Navigation mobile et interactions
assets/aura-chatbot.webp   Capture optimisée du projet Aura
assets/tayssir-portrait.webp    Portrait professionnel optimisé
assets/CV-Tayssir-Abdallah.pdf  CV E-Business téléchargeable
assets/fonts/              Polices locales et licences SIL OFL
```

Aucune clé API ni information secrète n’est nécessaire pour afficher ce portfolio.

## Polices

Manrope et Instrument Serif sont distribuées sous licence SIL Open Font License. Les licences sont incluses dans `assets/fonts/`.
