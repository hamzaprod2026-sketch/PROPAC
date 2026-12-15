# PROPAC — Site web vitrine

Site multipage en HTML5, CSS3 et JavaScript ES6+, avec Tailwind CSS via CDN, GSAP/ScrollTrigger, Swiper.js et Lucide.

## Lancer en local
Depuis le dossier du projet :
```bash
python -m http.server 8000
```
Ouvrir http://localhost:8000

Un serveur local est recommandé pour éviter les restrictions de chargement des ressources.

## Structure
- `index.html` : accueil
- `pages/` : à propos, services, EPC, expertises, ressources, qualité & sécurité, clients & partenaires, nos projets, carrières, contact
- `assets/css/style.css` : identité visuelle et responsive
- `assets/js/main.js` : navigation, animations, formulaires mailto
- `assets/js/config.js` : configuration des visuels
- `robots.txt`, `sitemap.xml`

## Technologies
- HTML5 / CSS3 / JavaScript ES6+
- GSAP 3 + ScrollTrigger
- Swiper 11
- Lucide (chargé via CDN)
- Google Fonts
- Tailwind CSS est chargé via CDN pour les utilitaires ; les composants visuels principaux sont stylés en CSS dédié. Pour une production optimisée, remplacer le CDN par une compilation Tailwind CLI.

## Configuration avant publication
1. Remplacer les photographies génériques Unsplash par des photos PROPAC autorisées, téléchargées et optimisées en WebP/AVIF. Les visuels actuels illustrent le secteur et ne sont pas présentés comme des chantiers PROPAC.
2. Confirmer le statut, la validité et le périmètre du certificat ISO 9001:2015.
3. Confirmer la nature des relations avec Samsung C&T, Mitsui-Daewoo Consortium, Daewoo E&C et Sterling & Wilson, ainsi que les autorisations de mention et de logo.
4. Confirmer le numéro de téléphone et de fax (identiques dans le brief).
5. Vérifier l'adresse exacte et le point cartographique.
6. Les formulaires ouvrent un email `mailto:`. Pour une réception directe, connecter un service de formulaire ou un backend sécurisé. Pour le CV, le visiteur doit joindre le fichier manuellement dans son logiciel email.
7. Vérifier les mentions légales, politique de confidentialité et consentement cookies selon les besoins de l'entreprise.

## Déploiement GitHub + Vercel
1. Créer un dépôt GitHub et y pousser le contenu de ce dossier.
2. Dans Vercel, importer le dépôt.
3. Framework Preset : Other ; Build Command : vide ; Output Directory : `.`.
4. Déployer le site statique, puis connecter le domaine PROPAC.
5. Mettre à jour les URLs de `sitemap.xml` si le domaine final diffère de `https://www.propac.ma`.

## Notes de contenu
Aucune date de création, donnée de performance, nombre de projets, effectif, chiffre d'affaires, nouveau client, norme technique ou capacité matérielle non fournis n'a été inventé.
