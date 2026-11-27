# PRD · Les méconnues

> Product Requirements Document : le *quoi* et le *pourquoi*. **Source de vérité pour les règles métier.**  
> On ne le modifie qu'après une décision, notée au §11.

## 1. Contexte

L'histoire a surtout été écrite par et sur des hommes. Beaucoup de femmes ont inventé, résisté, exploré, soigné, créé, mais leurs noms ont disparu des manuels et des musées. Des applications et sites existent, mais ils sont souvent des blogs statiques, sans navigation claire ni accessibilité soignée.

## 2. Problème à résoudre

On ne connaît pas ces femmes, et quand on veut les découvrir, les informations sont dispersées, difficiles à parcourir, à filtrer et à partager.

## 3. Utilisateurs


| Profil                       | Besoin principal                                                                  | Contexte d'usage                                      |
| ---------------------------- | --------------------------------------------------------------------------------- | ----------------------------------------------------- |
| Personne curieuse d'histoire | Parcourir une liste de femmes oubliées et lire leur portrait, en quelques minutes | Sur mobile ou ordinateur, lors de visites ponctuelles |
| Enseignante ou médiatrice    | Trouver des portraits par catégorie pour préparer un atelier ou un cours          | Sur ordinateur, avant une séance                      |


## 4. Périmètre

### 4.1 Dans la V1

- Afficher la liste des femmes issues du fichier JSON, avec message clair si la liste est vide.
- Filtrer par catégorie et par recherche texte, avec le nombre de résultats annoncé.
- Voir la page de détail de chaque femme, partageable et bien référencée.
- Gérer des favoris persistants, avec un compteur.
- Proposer une femme via un formulaire validé de façon accessible.
- Publier l'app en ligne, avec l'adresse dans le README.

### 4.2 Hors périmètre

- Compte utilisateur et synchronisation entre appareils : pas de backend.
- Modération collaborative en ligne des propositions.
- Carte interactive, frise chronologique et contenus audio ou vidéo.

## 5. Exigences

### 5.1 Règles métier


| ID    | Règle                                                                                                                                                       | Exemple                                                                         |
| ----- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| RM-01 | La liste de référence est le fichier JSON embarqué dans l'app ; la liste affichée en est issue directement                                                  | JSON de 20 femmes : 20 fiches affichées                                         |
| RM-02 | Une proposition validée par le formulaire est ajoutée à la liste affichée et stockée localement ; elle disparaît si les données du navigateur sont effacées | Proposée ce matin, encore visible après un rechargement                         |
| RM-03 | Un favori est un marqueur personnel, par femme, stocké dans le navigateur ; il ne modifie pas la fiche elle-même                                            | Femme ajoutée aux favoris, badge visible dans la liste et le détail             |
| RM-04 | Les filtres se combinent : catégorie ET recherche texte s'appliquent ensemble                                                                               | Catégorie « Sciences » + recherche « marie » = seulement les Marie des sciences |
| RM-05 | La recherche ignore la casse et les accents                                                                                                                 | « marie curie » et « Marie Curie » donnent le même résultat                     |


### 5.2 Règles de données et de validation


| ID    | Donnée                        | Règle                                                                                                                  |
| ----- | ----------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| RD-01 | Nom de la femme               | Obligatoire, 80 caractères maximum, espaces en début et fin retirés                                                    |
| RD-02 | Catégorie                     | Obligatoire, choisie dans la liste fixe du JSON (par exemple Sciences, Arts, Résistance, Exploration, Médecine, Sport) |
| RD-03 | Portrait (description courte) | Obligatoire, 500 caractères maximum                                                                                    |
| RD-04 | Année ou période              | Optionnel, texte libre de 20 caractères maximum                                                                        |
| RD-05 | Doublons                      | Interdits : deux femmes ne peuvent pas avoir le même nom, sans tenir compte de la casse                                |
| RD-06 | Fichier JSON                  | Chaque entrée a au minimum : `id`, `nom`, `categorie`, `portrait` ; le champ `periode` est optionnel                   |


### 5.3 Exigences fonctionnelles


| ID    | Besoin                                                                         | Critères d'acceptation                                                                                                                                                                | Priorité |
| ----- | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| EX-01 | En tant que visiteuse, je veux voir la liste des femmes, afin de les découvrir | La page d'accueil affiche les éléments du fichier JSON ; si la liste est vide, un message clair s'affiche (« Aucune femme recensée pour l'instant »)                                  | Haute    |
| EX-02 | Je veux filtrer la liste, afin de trouver des portraits qui m'intéressent      | Au moins deux filtres combinables (une catégorie et une recherche texte) ; le nombre de résultats est annoncé aux lecteurs d'écran ; un filtre sans résultat affiche un message dédié | Haute    |
| EX-03 | Je veux voir le détail d'une femme, afin d'apprendre son histoire              | Chaque élément a sa page de détail, avec une adresse partageable, un titre et une description propres (attributs de la page, par exemple `title` et meta description)                 | Haute    |
| EX-04 | Je veux garder mes favoris, afin de retrouver mes portraits préférés           | Ajouter ou retirer un favori ; les favoris restent après un rechargement ; un compteur les affiche                                                                                    | Haute    |
| EX-05 | Je veux proposer une femme oubliée, afin d'enrichir la liste                   | Un formulaire d'au moins trois champs, validé de façon accessible (erreurs sous les champs, focus conservé) ; l'élément proposé apparaît dans la liste et reste après un rechargement | Moyenne  |
| EX-06 | Je veux utiliser l'app sur tous les écrans, où que je sois                     | Utilisable de 320 px à 1440 px de large, sans perte de contenu ni défilement horizontal                                                                                               | Moyenne  |
| EX-07 | Je veux consulter l'app en ligne, sans rien installer                          | L'app est publiée (GitHub Pages ou un autre hébergement gratuit) et le README donne son adresse                                                                                       | Haute    |


> Une exigence = un identifiant stable. Le code, les commits et le plan d'implémentation y renvoient.

## 6. Exigences non fonctionnelles


| Domaine        | Exigence                                                                                                                                                                  |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Accessibilité  | RGAA : labels visibles, tout au clavier avec focus visible, contraste du texte d'au moins 4,5:1, messages de statut annoncés (`role="status"`, `aria-live`), un seul `h1` |
| Éco-conception | Aucune dépendance, images limitées ou absentes ; poids total de la page inférieur à 150 Ko                                                                                |
| Responsive     | Utilisable de 320 px à 1440 px de large, zones tactiles de 44 px minimum                                                                                                  |
| Sécurité       | Les textes saisis sont affichés avec `textContent`, jamais `innerHTML`                                                                                                    |
| RGPD           | Les données restent dans le navigateur ; rien n'est envoyé à un serveur                                                                                                   |


## 7. Indicateurs de succès

- L'app est en ligne sur GitHub Pages à la fin de la journée, l'adresse figure dans le README.
- Score d'accessibilité Lighthouse d'au moins 95.

## 8. Hypothèses

- Une seule personne utilise l'app par navigateur.
- Le fichier JSON de référence est rédigé à l'avance et embarqué dans le dépôt.

## 9. Risques


| Risque                                                                                                  | Probabilité | Parade                                                                                 |
| ------------------------------------------------------------------------------------------------------- | ----------- | -------------------------------------------------------------------------------------- |
| Les propositions stockées localement disparaissent si l'utilisatrice vide les données de son navigateur | Moyenne     | Accepté en V1 (voir §11) ; l'app le signale discrètement                               |
| Contenus inexacts dans les fiches                                                                       | Moyenne     | Citer les sources des portraits dans le JSON ; relire avant publication                |
| Pages de détail non partageables si l'hébergement ne réécrit pas les URLs                               | Moyenne     | Utiliser des URLs à fragment ou un routage côté client qui fonctionne sur GitHub Pages |


## 10. Questions ouvertes

- [ ] Faut-il un champ « sources » visible sur chaque fiche ? Par défaut : oui, si les données existent dans le JSON.
- [ ] Faut-il permettre le tri alphabétique ou chronologique ? Par défaut : non en V1.

## 11. Journal des décisions


| Date       | Décision                                                                                                          | Pourquoi                                                                 | Impacts                                      |
| ---------- | ----------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ | -------------------------------------------- |
| 2026-11-27 | Pas de backend : liste de référence dans un fichier JSON embarqué, favoris et propositions dans le `localStorage` | Livrer la V1 en une journée, publier sur GitHub Pages                    | `BACKEND_SCHEMA.md` décrit le stockage local |
| 2026-11-27 | Pas de modération en ligne des propositions                                                                       | Réduire le périmètre ; les propositions restent locales à la navigatrice | —                                            |


## Pour aller plus loin (si vous êtes en avance)

- EX-08 : afficher une frise chronologique des femmes de la liste.
- EX-09 : partager une fiche via un lien copié dans le presse-papiers.
- EX-10 : exporter ses favoris en fichier texte.