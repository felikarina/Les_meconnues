# APP_FLOW · Les méconnues

> Routes, écrans, et ce que fait chaque clic.

## 1. Plan des routes

| Route | Écran | Accès | Exigences |
| --- | --- | --- | --- |
| `/` | Liste des femmes (accueil) | Public | EX-01, EX-02, EX-04, EX-06 |
| `/femme/[id]/` | Détail d'une femme | Public | EX-03, EX-04 |
| `/proposition/?id=[id]` | Détail d'une proposition locale | Public, navigateur d'origine | EX-03, EX-04, EX-05 |
| `/proposer/` | Proposer une femme | Public | EX-05 |

> Sur GitHub Pages, les routes sont préfixées par le nom du dépôt (`base` configuré dans `astro.config.mjs`, TRD ADR-004). Les fiches de référence ont une page de détail générée au build depuis `femmes.json` (TRD ADR-001). Les propositions locales utilisent une page statique commune qui retrouve leur contenu dans le `localStorage` à partir de l'identifiant de l'URL ; leur lien ne fonctionne donc que dans le navigateur qui les a enregistrées (TRD ADR-012).

## 2. Parcours principaux

### 2.1 Découvrir et filtrer

1. La visiteuse ouvre l'app : elle voit la liste des femmes du JSON, le compteur de favoris et les filtres.
2. Elle filtre sur la catégorie « Sciences » et tape « marie » dans la recherche : la liste se restreint, le nombre de résultats est annoncé.
3. Elle ouvre la fiche d'une femme : page de détail avec son portrait, adresse partageable.
4. Elle ajoute la fiche à ses favoris : le compteur s'incrémente.
5. Après un rechargement : les filtres sont réinitialisés ; les favoris et leur compteur sont inchangés.

### 2.2 Proposer une femme

1. Elle ouvre « Proposer » depuis l'accueil.
2. Elle remplit nom, catégorie et portrait, puis valide.
3. La validation nettoie les espaces du nom et du portrait, vérifie les limites, la catégorie autorisée et l'absence de doublon (RD-01 à RD-05).
4. La proposition apparaît en tête de la liste de l'accueil, avec une carte et un bouton favori cohérents avec les fiches de référence.
5. « Découvrir le portrait » ouvre le détail de la proposition ; il reste disponible après rechargement dans le même navigateur (RM-02, EX-03, EX-04).

## 3. Écrans

### 3.1 Accueil · Liste des femmes

- **Rôle** : découvrir les femmes recensées et trouver des portraits (EX-01, EX-02).
- **Zones, dans l'ordre de lecture** :
  1. En-tête : `h1` « Les méconnues », sous-titre « Des femmes qu'on a oublié de raconter », compteur de favoris (EX-04).
  2. Filtres : recherche texte par nom (`nom` dans le JSON), sélection d'une catégorie présente dans le JSON de référence, case « Afficher uniquement les favoris », bouton « Réinitialiser » (EX-02, EX-04).
  3. Liste paginée des femmes : avec JavaScript actif, huit fiches au maximum sont présentes dans la liste à la fois; sans JavaScript, toutes les fiches statiques restent visibles. Les fiches du JSON de référence sont des cartes cliquables vers le détail ; les propositions locales reprennent la même carte et ouvrent leur détail par le bouton « Découvrir le portrait ». Chaque carte place le nom, la catégorie et la période en haut à gauche, un portrait local en haut à droite, puis le texte du portrait et ses sources. Si aucun portrait libre fiable n'existe, un emplacement indique qu'il est indisponible. Les liens de source et de crédit s'ouvrent dans un nouvel onglet. Toutes les fiches affichent catégorie et période si elle existe, et portent leur bouton favori (EX-04).
  4. Pagination nommée « Pagination des femmes », avec boutons « Précédente » et « Suivante » et le numéro de page courant. Elle apparaît lorsqu'il y a plus de huit résultats.
  5. Lien « Proposer une femme oubliée » vers `/proposer/` (EX-05).
  6. Zone de messages `role="status"`, partagée par toutes les actions et annonçant le nombre de correspondances et la page courante.

| Action | Résultat |
| --- | --- |
| Clic sur une fiche du JSON de référence | Navigation vers `/femme/[id]/` (EX-03) |
| Clic sur « Découvrir le portrait » d'une proposition locale | Navigation vers `/proposition/?id=[id]` ; le détail est chargé depuis le stockage local du navigateur (EX-03, EX-05) |
| Recherche texte ou changement de catégorie | Tous les portraits sont filtrés en combinant les critères (RM-04, RM-05), puis les correspondances sont paginées par huit ; la recherche repart sur la première page et le nombre total de résultats est annoncé |
| Activation de « Afficher uniquement les favoris » | Le critère est combiné à la recherche et à la catégorie sur l'ensemble des portraits ; les fiches non favorites sont exclues et la pagination revient à la première page |
| Clic sur « Précédente » ou « Suivante » | Affiche la page précédente ou suivante sans perdre les filtres ; le numéro de page est annoncé dans la région de statut ; le bouton indisponible est désactivé |
| Retrait du dernier favori pendant le filtre actif | La liste affiche aucune correspondance et le message dédié est annoncé |
| Clic sur « Réinitialiser » | Filtres vidés, liste complète réaffichée |
| Clic sur un bouton favori | Favori ajouté ou retiré, état du bouton annoncé (« Ajoutée aux favoris » / « Retirée des favoris »), compteur mis à jour (EX-04) |
| Clic sur une source ou un crédit | La ressource de référence s'ouvre dans un nouvel onglet |
| Liste vide au chargement | Message clair affiché (EX-01) |
| Filtre sans résultat | Message dédié affiché |

**États à prévoir**

- Liste vide (JSON vide et aucune proposition) : « Aucune femme recensée pour l'instant. »
- Filtre sans résultat : « Aucune femme ne correspond à cette recherche. »
- Stockage indisponible : l'app fonctionne, et une note discrète indique que favoris et propositions ne seront pas conservés.

**Accessibilité**

- Un seul `h1`, puis `h2` pour « Filtrer » et « Les femmes ».
- Ordre de tabulation : filtres, liste, lien « Proposer ».
- Chaque bouton favori a un nom accessible contenant le nom de la femme : « Ajouter Alice Guy aux favoris ».
- Le nombre de résultats est annoncé dans une région `role="status"` (EX-02).
- La pagination utilise des boutons natifs nommés, accessibles au clavier, de taille minimale 44 px ; ses boutons précédent/suivant sont désactivés aux limites. Le changement de page est annoncé dans la région de statut existante.

### 3.2 Détail d'une femme

- **Rôle** : lire le portrait d'une femme et le partager (EX-03).
- **Zones, dans l'ordre de lecture** :
  1. Fil d'Ariane : accueil puis nom de la femme.
  2. `h1` : nom de la femme ; catégorie et période en dessous.
  3. Portrait complet.
  4. Bouton favori, cohérent avec l'état vu dans la liste (EX-04).
  5. Lien de retour vers la liste.

| Action | Résultat |
| --- | --- |
| Ouverture directe de l'URL | La page existe statiquement, avec un `title` « [Nom] · Les méconnues » et une meta description tirée du portrait (EX-03) |
| Clic sur le bouton favori | Ajout ou retrait annoncé, compteur cohérent au retour sur l'accueil (EX-04) |
| Identifiant inconnu (fiche retirée du JSON) | Page 404 du site avec un lien de retour à l'accueil |

**Accessibilité**

- Le fil d'Ariane est balisé (`aria-label="Fil d'Ariane"`), la page courante en `aria-current="page"`.
- Un seul `h1` par page, le nom de la femme.

La page `/proposition/?id=[id]` présente les propositions locales avec la même composition. La route est une page statique commune : le navigateur lit la proposition dans son `localStorage`, met à jour le titre et la description de la page, et affiche un message explicite si l'identifiant est absent ou si la donnée n'est plus disponible. Comme la donnée ne quitte pas le navigateur, le lien ne permet pas de partager le contenu avec une autre personne ou un autre navigateur.

### 3.3 Proposer une femme

- **Rôle** : enrichir la liste avec une femme oubliée (EX-05).
- **Zones, dans l'ordre de lecture** :
  1. Fil d'Ariane : accueil puis « Proposer ».
  2. `h1` « Proposer une femme oubliée ».
  3. Formulaire : Nom (RD-01), Catégorie (liste déroulante, RD-02), Portrait (zone de texte, RD-03), Période (facultatif, RD-04), bouton « Envoyer la proposition ».
  4. Zone de messages `role="status"`.

| Action | Résultat |
| --- | --- |
| Envoi avec un champ invalide | Erreur sous chaque champ fautif, reliée par `aria-describedby` et `aria-invalid`, focus sur le premier champ en erreur ; les erreurs sont recalculées pendant la correction |
| Saisie du portrait | Compteur de caractères annoncé, sur 500 maximum |
| Envoi valide | Proposition ajoutée au stockage local, ajoutée en tête de la liste de l'accueil, message « Proposition enregistrée », redirection vers l'accueil |
| Lien « Annuler » | Retour à l'accueil sans enregistrer |

**États à prévoir**

- Stockage indisponible : l'app reste utilisable ; la proposition validée est conservée uniquement en mémoire dans la page courante et affichée comme temporaire. Un message précise qu'elle ne peut pas survivre au rechargement ni apparaître sur l'accueil sans stockage.
- Doublon de nom (RD-05) : erreur sous le champ nom, « Une fiche porte déjà ce nom ».

**Accessibilité**

- Chaque champ a un label visible ; les champs obligatoires sont indiqués dans le label, pas par la seule couleur.
- Le compteur de caractères du portrait est annoncé (500 maximum).
- Un seul `h1`, puis `h2` par groupe de champs si le formulaire s'étoffe.