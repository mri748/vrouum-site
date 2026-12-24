# Site vitrine Vrouum

Site statique (HTML, CSS, un peu de JS), sans framework ni service externe : polices et images hébergées sur place, aucun traceur.

- `index.html` : la page d'accueil
- `confidentialite/` : politique de confidentialité (lien à donner à Play et à l'App Store)
- `supprimer-mon-compte/` : page de suppression de compte exigée par Play
- `assets/` : styles, script, polices, captures (fausses données)

## À compléter avant la mise en ligne
- Adresse de contact : réglée dans `const CONTACT` en haut de `assets/site.js`.

## Mise en ligne (GitHub Pages, gratuit)
1. Créer un dépôt public, par exemple `vrouum-site`, et y pousser le contenu de ce dossier.
2. Settings > Pages > Deploy from a branch > `main` / racine.
3. Le site est servi sur `https://vrouum.fr` (domaine chez OVH, fichier `CNAME`).
