# Portfolio — Data Analyst freelance

Site vitrine statique en HTML, CSS et JavaScript, sans dépendance ni étape de compilation. Tous les textes et principaux réglages sont regroupés dans `content.js`.

## Fichiers

- `index.html` : page d’accueil et formulaire.
- `mentions-legales.html` : mentions légales et politique de confidentialité à compléter.
- `content.js` : textes, expériences, projets, liens et configuration du formulaire.
- `main.js` : rendu des contenus, navigation mobile et données structurées.
- `styles.css` : présentation responsive et styles des deux pages.
- `robots.txt` et `sitemap.xml` : fichiers SEO, à mettre à jour avec le vrai domaine.
- `images/photo.jpg` : photo professionnelle à ajouter (carré ou portrait, idéalement optimisée en WebP/JPEG).

## Personnaliser les contenus

Ouvrez `content.js` et remplacez les champs entre crochets ainsi que les valeurs d’exemple :

1. `site.name`, `site.email`, `site.domain`, `site.availableFrom`.
2. `site.profiles.malt` et `site.profiles.linkedin` avec vos URL de profil. Les liens génériques sont masqués automatiquement.
3. `about.copy`, les trois chiffres clés et les éléments de `skills.items`.
4. Les services, études de cas, expériences et formations. N’indiquez que des résultats réels, et anonymisez les clients si nécessaire.
5. Ajoutez les témoignages dans `testimonials.items` avec les champs `quote`, `author` et éventuellement `role`. La section reste masquée tant que la liste est vide.
6. Ajoutez vos certifications dans `experience.certifications`. Le bloc reste masqué tant que la liste est vide.
7. Remplacez les informations de `legal` par vos informations légales exactes.

Les principales chaînes affichées sur le site proviennent de ce fichier de données. Le balisage HTML reste dans `index.html` et les styles dans `styles.css`.

### Remplacer la photo

Ajoutez votre portrait à `images/photo.jpg` (idéalement 800 × 1000 px ou plus, optimisé et compressé). L’image porte un texte alternatif généré à partir de votre nom. En l’absence du fichier, un bloc de remplacement avec vos initiales s’affiche.

## Configurer le formulaire

Le formulaire utilise Formspree, compatible avec GitHub Pages et Netlify :

1. Créez un formulaire sur [formspree.io](https://formspree.io/) et validez l’adresse de réception.
2. Copiez l’URL d’envoi qui ressemble à `https://formspree.io/f/xxxxxxxx`.
3. Collez-la dans `site.formspreeEndpoint` dans `content.js`.
4. Faites un envoi de test après publication et vérifiez la réception.

Tant que cette URL n’est pas renseignée, le formulaire bloque l’envoi et invite le visiteur à utiliser le lien e-mail. Les champs nom, e-mail et message sont obligatoires. Le formulaire comprend une case de consentement ; indiquez dans les mentions légales le prestataire et la durée de conservation applicables à votre configuration. Formspree peut traiter les données en tant que sous-traitant : vérifiez ses conditions et adaptez votre information RGPD à votre situation.

## Rendez-vous, e-mail et avis

- Ajoutez l’URL complète de votre page Calendly (ou équivalent) dans `site.calendarUrl`. Le bouton « Prendre rendez-vous » apparaît uniquement quand une URL est renseignée.
- Remplacez `site.email` par votre adresse professionnelle ; le lien mailto est généré automatiquement.
- Renseignez vos véritables URL Malt et LinkedIn dans `site.profiles`.
- Les cas clients, logos, chiffres, témoignages et diplômes sont à fournir et à vérifier avant publication.

## Publier gratuitement

### GitHub Pages

1. Envoyez les fichiers du projet dans un dépôt GitHub.
2. Dans **Settings → Pages**, choisissez **Deploy from a branch**, sélectionnez `main` et le dossier `/ (root)`, puis enregistrez.
3. Attendez la publication et ouvrez l’URL `https://<utilisateur>.github.io/<depot>/`.
4. GitHub Pages publie le contenu statique. Le formulaire Formspree doit être configuré séparément.

### Netlify

1. Importez le dépôt dans Netlify ou glissez-déposez le dossier du site.
2. Pour un site sans build, laissez la commande de build vide et indiquez le dossier de publication `.` (racine).
3. Configurez le domaine dans **Domain management** et activez le HTTPS proposé.
4. Configurez Formspree comme indiqué plus haut ; aucun traitement serveur Netlify n’est inclus.

## Connecter un nom de domaine

1. Achetez ou utilisez un domaine chez le registrar de votre choix.
2. Dans les réglages de domaine de GitHub Pages ou Netlify, ajoutez le domaine personnalisé. Suivez les valeurs DNS affichées par l’hébergeur ; en général, un domaine racine utilise des enregistrements A/ALIAS et `www` un CNAME.
3. Chez le registrar, ajoutez ces enregistrements DNS et attendez leur propagation. Activez ensuite le HTTPS dans l’hébergeur.
4. Remplacez `site.domain` par l’URL canonique HTTPS, par exemple `https://www.mondomaine.fr`.
5. Mettez à jour le domaine dans `robots.txt` et les deux URL du `sitemap.xml`.

N’utilisez pas les exemples `exemple.fr` en production. Une fois le domaine renseigné dans `content.js`, les balises canonical/Open Graph et les données structurées sont générées avec cette adresse.

## À fournir avant la mise en ligne

- Votre nom complet, e-mail professionnel, date de disponibilité et URL du domaine.
- Une photo professionnelle optimisée (ou un portrait alternatif autorisé).
- Le texte À propos personnalisé, secteurs d’activité et façon de travailler.
- Le nombre exact de projets et secteurs, ainsi que 2 à 3 cas documentés avec résultats vérifiables.
- Vos expériences, dates, réalisations, formation et certifications.
- La liste de vos outils réellement maîtrisés.
- Vos URL Malt, LinkedIn et Calendly.
- Les mentions légales exactes : identité, statut, SIRET, adresse professionnelle, directeur de publication et hébergeur.
- L’URL Formspree et les informations exactes sur le traitement, la conservation et le prestataire des données du formulaire.
