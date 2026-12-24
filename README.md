# BELT --- PRONOS

Site vitrine de BELT dédié à la présentation des codes promotionnels,
des offres associées et des liens d'inscription des bookmakers.

L'interface propose une expérience responsive avec navigation par
sections, thèmes clair/sombre, tickets promotionnels dynamiques,
catalogue de codes, tutoriel vidéo, FAQ et accès aux canaux sociaux.

## Aperçu du projet

-   **Interface :** HTML5, CSS3 et JavaScript vanilla.
-   **Thèmes :** clair et sombre, avec détection du thème système.
-   **Promotions :** données centralisées dans `js/promos.js`.
-   **Catalogue :** affichage des fiches en grille ou en liste.
-   **Interactions :** carrousels, copie des codes, navigation mobile,
    FAQ et notifications.
-   **Tutoriel :** vidéo locale d'inscription aux bookmakers.
-   **Réseaux :** WhatsApp, TikTok, Telegram et Fluxer.

## Structure des fichiers

``` text
BELT/
├── index.html
├── README.md
├── preview.jpg
├── css/
│   └── style.css
├── js/
│   ├── main.js
│   └── promos.js
└── assets/
    └── videos/
        └── inscription-bookmakers.mp4
```

## Lancer le site

Le projet est un site front-end statique. Aucun serveur applicatif ni
base de données n'est nécessaire.

1.  Téléchargez ou clonez le dépôt.
2.  Conservez la structure des dossiers.
3.  Ouvrez `index.html` dans un navigateur.

Pour un aperçu local plus proche d'un hébergement web, lancez le dossier
avec l'extension **Live Server** de VS Code ou avec un serveur statique
équivalent.

> La vidéo du tutoriel est chargée depuis
> `assets/videos/inscription-bookmakers.mp4`. Gardez ce fichier à cet
> emplacement et veillez à ce qu'il soit bien inclus lors de la mise en
> ligne.

## Gérer les codes promotionnels

Toutes les fiches sont regroupées dans `js/promos.js`, dans le tableau
`window.BELT_PROMOS`.

Pour ajouter une fiche :

1.  Ouvrez `js/promos.js`.
2.  Repérez `window.BELT_PROMOS`.
3.  Copiez un objet complet existant.
4.  Collez-le comme nouvel élément du tableau, en le séparant du
    précédent par une virgule.
5.  Attribuez-lui un `id` unique et adaptez les champs à la nouvelle
    fiche.
6.  Enregistrez puis rechargez le site.

### Champs d'une fiche

  Champ           Rôle
  --------------- ---------------------------------------------
  `id`            Identifiant unique de la fiche.
  `bookmaker`     Nom du bookmaker affiché.
  `initials`      Initiales utilisées dans le repère visuel.
  `code`          Code affiché et copié par les boutons.
  `offer`         Résumé de l'offre affiché sur le ticket.
  `description`   Texte de présentation de la fiche.
  `conditions`    Conditions associées à l'offre.
  `signupUrl`     Lien d'inscription propre à cette fiche.
  `status`        Statut affiché sur la fiche.
  `details`       Informations ou catégories complémentaires.
  `note`          Note courte associée au ticket principal.
  `ticketRows`    Lignes d'informations du ticket principal.
  `finePrint`     Mention courte au bas du ticket secondaire.

### Modèle à dupliquer

``` js
{
  id: "identifiant-unique",
  bookmaker: "NOM DU BOOKMAKER",
  initials: "XX",
  code: "CODE_PROMO",
  offer: "Résumé de l’offre",
  description: "Texte de présentation.",
  conditions: "Conditions de l’offre.",
  signupUrl: "https://exemple.com/inscription",
  status: "Fiche disponible",
  details: "Sport · E-sport · Casino",
  note: "Note associée au ticket.",
  ticketRows: [
    { label: "Information 1", value: "Valeur 1" },
    { label: "Information 2", value: "Valeur 2", highlight: true }
  ],
  finePrint: "Mention affichée au bas du ticket."
}
```

Les fiches ajoutées au tableau alimentent automatiquement les zones
promotionnelles prévues dans le site : carrousel principal, catalogue,
boutons d'inscription et de copie, ainsi que le carrousel inférieur.
Pour une fiche utilisant les mêmes champs, il n'est pas nécessaire de
créer manuellement une nouvelle carte dans `index.html`.

**Important :** donnez un `id` différent à chaque objet, y compris
lorsque plusieurs fiches concernent le même bookmaker.

## Gérer les réseaux sociaux

Dans `js/promos.js`, modifiez le tableau `window.BELT_SOCIALS`.

Chaque entrée utilise les champs suivants :

-   `id` : identifiant du réseau ;
-   `label` : nom affiché ;
-   `url` : adresse de destination ;
-   `color` : classe visuelle de l'icône.

Les entrées prévues dans la version actuelle sont `whatsapp`, `tiktok`,
`telegram` et `fluxer`. Renseignez l'URL correspondante dans le champ
`url`. Une URL vide laisse le bouton concerné désactivé.

## Modifier le contenu et l'apparence

-   **Textes, sections et structure :** `index.html`.
-   **Couleurs, typographies, espacements, responsive et animations :**
    `css/style.css`.
-   **Interactions, carrousels, catalogue, FAQ, menu mobile et copie des
    codes :** `js/main.js`.
-   **Codes, offres, liens et réseaux :** `js/promos.js`.
-   **Vidéo du tutoriel :** `assets/videos/inscription-bookmakers.mp4`.

Le catalogue propose deux présentations : une grille de fiches et une
vue en liste. Les deux affichages utilisent les données de
`window.BELT_PROMOS`.

## Tutoriel vidéo

La section « Guide d'inscription » utilise une vidéo HTML5 locale. Pour
la remplacer, gardez le chemin
`assets/videos/inscription-bookmakers.mp4`, ou modifiez la valeur de
`src` dans `index.html` si vous choisissez un autre emplacement.

## Mise en ligne

Le site peut être hébergé sur GitHub Pages ou sur tout hébergement
acceptant les fichiers statiques.

Pour GitHub Pages :

1.  Envoyez le contenu du dossier du site dans le dépôt.
2.  Dans les paramètres du dépôt, ouvrez **Pages**.
3.  Sélectionnez la branche et le dossier contenant `index.html`
    (généralement `/root` si les fichiers sont à la racine).
4.  Enregistrez, puis attendez la publication du site.

Veillez à conserver les chemins relatifs des fichiers CSS, JavaScript et
vidéo.

## Personnalisation de l'aperçu de partage

Le fichier `preview.jpg` est utilisé comme visuel d'aperçu dans les
métadonnées Open Graph et Twitter/X définies dans `index.html`. Si vous
remplacez ce visuel, conservez le nom `preview.jpg` ou mettez à jour les
métadonnées `og:image` et `twitter:image`.

------------------------------------------------------------------------

**BELT --- PRONOS**\
Site de présentation des codes promotionnels et des ressources
d'inscription.
