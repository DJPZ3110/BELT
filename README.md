# BELT — Site de présentation des codes promotionnels partagés par le pronostiqueur BELT

BELT désigne l’identité du pronostiqueur, et non un code unique ou le nom d’un bookmaker. Cette version conserve l’identité visuelle du site fourni (thèmes clair/sombre, typographies, tickets, animations, préchargeur, navigation, FAQ et styles) et rend les différentes zones promotionnelles réutilisables.

## Structure

- `index.html` : sections et structure générale du site.
- `css/style.css` : styles du site et règles complémentaires des carrousels, du catalogue et des réseaux sociaux.
- `js/main.js` : interactions, génération des tickets, carrousels, copie des codes et affichage du catalogue en grille fixe.
- `js/promos.js` : données à modifier pour ajouter des codes et configurer les réseaux sociaux.
- `preview.jpg` : aperçu d'origine conservé.

## Ajouter un bookmaker / code promotionnel

1. Ouvrez `js/promos.js`.
2. Dans `window.BELT_PROMOS`, copiez un objet complet déjà présent, de l'accolade ouvrante à l'accolade fermante.
3. Collez-le comme nouvel élément du tableau, en séparant les objets par une virgule.
4. Modifiez au minimum `id`, `bookmaker`, `initials`, `code`, `offer`, `description`, `conditions` et `signupUrl`.
5. Modifiez également `ticketRows`, `note` et `finePrint` si vous souhaitez personnaliser les tickets principal et inférieur.
6. Enregistrez et rechargez le site.

Chaque objet ajouté apparaît automatiquement :

- dans le carrousel principal ;
- dans les boutons d'inscription et de copie synchronisés avec le ticket actif ;
- dans le catalogue, en mode grille et en mode liste ;
- dans le carrousel situé vers le bas de la page.

Le même code est utilisé partout pour un bookmaker donné. Le bouton « Copier » copie donc le code de la fiche affichée et le lien « S'inscrire » utilise son propre `signupUrl`.

### Exemple de modèle à dupliquer

```js
{
  id: "identifiant-unique",
  bookmaker: "NOM DU BOOKMAKER",
  initials: "XX",
  code: "VOTRE_CODE",
  offer: "Résumé exact de l'offre",
  description: "Description vérifiée de l'offre.",
  conditions: "Conditions vérifiées auprès du bookmaker.",
  signupUrl: "https://URL-OFFICIELLE-OU-LIEN-AFFILIE",
  status: "Disponible",
  details: "Catégories ou informations utiles",
  note: "Note courte affichée sous les boutons du grand carrousel.",
  ticketRows: [
    { label: "Information 1", value: "Valeur 1" },
    { label: "Information 2", value: "Valeur 2", highlight: true }
  ],
  finePrint: "Conditions courtes affichées dans le ticket inférieur."
}
```

Ne publiez que des codes, liens, bonus et conditions que vous avez réellement vérifiés. Les valeurs de démonstration de ce modèle doivent être remplacées.

## Modifier les réseaux sociaux

Dans le même fichier `js/promos.js`, repérez `window.BELT_SOCIALS` :

- `whatsapp` : le lien du canal WhatsApp ; le lien déjà présent dans le site a été conservé.
- `tiktok` : remplacez `url: ""` par l'adresse de votre profil TikTok.
- `telegram` : remplacez `url: ""` par l'adresse de votre canal ou profil Telegram.

Les icônes sont déjà intégrées. Tant qu'une URL est vide, le bouton correspondant reste visuellement désactivé et ne mène nulle part.

## Grille et liste

- **Grille** : les fiches sont présentées côte à côte en colonnes.
- **Liste** : chaque bookmaker apparaît sur une ligne horizontale avec ses informations et ses boutons regroupés.

Les deux affichages sont générés depuis `window.BELT_PROMOS` : il n'est pas nécessaire de copier manuellement du HTML pour chaque nouvelle fiche.

## Informations à vérifier

Le code `BELT7`, le lien 1XBET et les informations de l'offre déjà présentes dans le ZIP reçu ont été conservés pour la fiche 1XBET. Aucune autre offre ni aucun autre code n'a été inventé. Vérifiez toujours les conditions et les liens avant publication.


## Ajouter des tickets promotionnels

Ouvrez `js/promos.js`, puis cherchez `window.BELT_PROMOS`. La liste contient
quatre entrées : le premier ticket et trois modèles à personnaliser. Les
modèles 2, 3 et 4 utilisent des valeurs neutres de démonstration : remplacez-les
avant publication.

- Pour ajouter un cinquième ticket : copiez un objet complet entre `{` et `}`,
  collez-le avant le `];` final de `BELT_PROMOS`, puis donnez-lui un `id` unique.
- Ne copiez pas les crochets `[` et `]` qui entourent toute la liste.
- Une virgule sépare deux objets : `},` entre deux fiches.
- Il n'est pas nécessaire de modifier `index.html` ni `main.js` pour ajouter
  une fiche qui utilise les mêmes champs.

Le carrousel principal, le carrousel inférieur et le catalogue sont alimentés
automatiquement depuis cette liste. La grille affiche deux colonnes sur grand
écran et une colonne sur téléphone. Le mode liste empile les fiches verticalement.
