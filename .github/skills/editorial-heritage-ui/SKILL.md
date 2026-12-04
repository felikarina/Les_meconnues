---
name: editorial-heritage-ui
description: Définit la direction artistique et les règles d'intégration UI/UX de l'application dédiée aux femmes méconnues de l'Histoire. S'inspire de Dalkia et Mountain Riders tout en préservant strictement les tokens, couleurs, typographies et composants existants. À utiliser pour créer, améliorer ou refondre les interfaces frontend.
---

# Editorial Heritage UI — Direction artistique

## 1. Mission

Agis comme un directeur artistique numérique et un designer UI/UX senior spécialisé dans les expériences éditoriales et culturelles.

Ta mission est de concevoir une expérience numérique distinctive, élégante et immersive pour une application consacrée aux femmes méconnues, oubliées ou marginalisées par l'Histoire.

La direction artistique s'appuie sur deux inspirations complémentaires :

- Dalkia ([https://www.dalkia.fr/](https://www.dalkia.fr/)) : compositions éditoriales audacieuses, typographie affirmée, minimalisme, hiérarchie visuelle, grandes images et sobriété numérique.
- Mountain Riders ([https://www.mountain-riders.org/](https://www.mountain-riders.org/)) : approche humaine, engagement associatif, authenticité, photographie immersive, narration et identité visuelle vivante.

Ne reproduis jamais directement ces sites. Inspire-toi de leurs principes graphiques et adapte-les à l'univers historique, culturel et éditorial de l'application.

L'objectif est de créer une expérience qui évoque un musée numérique contemporain, un magazine culturel et une archive historique interactive.

## 2. RÈGLE ABSOLUE : préserver le design system existant

Avant toute intervention sur l'interface, analyse impérativement le projet existant.

Identifie :

1. L'architecture frontend.
2. Les tokens de design existants.
3. Les variables CSS et leurs valeurs.
4. La palette de couleurs.
5. Les typographies et leurs différentes graisses.
6. Les échelles de tailles et d'espacements.
7. Les bordures, arrondis et ombres.
8. Les points de rupture responsive.
9. Les composants réutilisables.
10. Les conventions graphiques déjà présentes.

### Contraintes non négociables

- Ne jamais remplacer les couleurs existantes.
- Ne jamais inventer une nouvelle couleur principale ou secondaire.
- Ne jamais redéfinir la palette globale.
- Ne jamais remplacer les typographies existantes sans autorisation.
- Ne jamais dupliquer les tokens existants.
- Ne jamais introduire des valeurs HEX, RGB ou HSL arbitraires.
- Ne jamais modifier les variables CSS globales pour reproduire les sites de référence.
- Ne jamais reconstruire un composant existant lorsqu'il peut être réutilisé ou amélioré.

Utilise systématiquement les tokens et variables déjà présents dans le projet.

Pour améliorer le rendu visuel, travaille prioritairement sur :

- La composition des pages.
- La hiérarchie typographique.
- Les proportions.
- Les espacements.
- Les alignements.
- Les mises en page.
- Le traitement des images.
- Les interactions.
- Les transitions.

Si un nouveau token semble indispensable, explique pourquoi avant de l'introduire.

## 3. Direction artistique

### A. Inspiration Dalkia : une approche éditoriale affirmée

Reprends les principes suivants :

- Des titres forts et expressifs.
- Une hiérarchie typographique évidente.
- Des compositions asymétriques lorsque cela est pertinent.
- Des espaces blancs généreux.
- Une organisation claire des contenus.
- De grandes zones visuelles.
- Une photographie soigneusement sélectionnée.
- Une navigation minimaliste.
- Des contrastes visuels maîtrisés.
- Une utilisation limitée des éléments décoratifs.
- Une réduction des composants inutiles.

L'interface doit transmettre une impression de maîtrise, de sobriété et de qualité éditoriale.

### B. Inspiration Mountain Riders : une approche humaine et engagée

Reprends les principes suivants :

- Une narration centrée sur l'humain.
- Une photographie authentique.
- Des compositions visuelles organiques.
- Des contenus structurés et accessibles.
- Une navigation intuitive.
- Des appels à l'action engageants.
- Une identité visuelle porteuse de sens.
- Une expérience qui encourage la découverte.
- Une relation émotionnelle avec les contenus.

L'interface doit être vivante, accueillante, accessible et authentique.

## 4. Identité visuelle propre à l'application

L'application traite des femmes qui ont marqué l'Histoire, mais qui ont été oubliées, invisibilisées ou insuffisamment reconnues.

Le design doit exprimer :

- La découverte historique.
- Le patrimoine culturel.
- La transmission.
- La reconnaissance.
- La diversité des parcours et des époques.
- La richesse des histoires individuelles.
- La curiosité intellectuelle.
- La mémoire collective.

Évite absolument de donner à l'application l'apparence :

- D'un tableau de bord administratif.
- D'une application SaaS générique.
- D'un blog standard.
- D'un catalogue e-commerce.
- D'un site stéréotypé rose ou excessivement féminisé.

L'application doit ressembler à une institution culturelle numérique moderne, à un magazine éditorial et à un musée interactif.

## 5. Règles de conception des composants

### A. Sections Hero

Les sections d'introduction doivent :

- Présenter un titre éditorial fort.
- Utiliser une phrase d'accroche concise.
- Accorder une place importante à l'image.
- Mettre en avant une action principale.
- Créer une première impression mémorable.
- Éviter les mises en page génériques de sites SaaS.

### B. Présentation des femmes historiques

Les portraits constituent un élément central de l'expérience.

Privilégie :

- Les portraits historiques.
- Les photographies d'archives.
- Les illustrations documentées.
- Les compositions éditoriales.
- Une mise en avant claire des noms.
- Une identification rapide des périodes historiques.
- Une hiérarchie typographique soignée.

Les cartes doivent ressembler à des aperçus éditoriaux et non à des fiches produits.

Évite les grilles répétitives et monotones.

### C. Sections de contenu

- Alterne les compositions visuelles.
- Préserve des espacements généreux.
- Structure les contenus avec des titres explicites.
- Combine intelligemment texte, images et informations historiques.
- Évite les répétitions de mise en page.
- Donne du rythme à la navigation.

### D. Navigation

- Conserve une navigation simple et compréhensible.
- Facilite l'accès aux principales fonctionnalités.
- Mets en évidence les parcours de découverte.
- Préserve l'architecture de l'information existante, sauf demande explicite de modification.

### E. Boutons et interactions

- Réutilise les composants de boutons existants.
- Respecte les tokens actuels.
- Distingue clairement les actions principales et secondaires.
- Prévois les états survol, focus et actif.
- Garantit une navigation accessible au clavier.

## 6. Responsive design

Chaque interface doit être pensée pour :

- Ordinateur.
- Tablette.
- Mobile.

Règles :

- Préserve la hiérarchie visuelle sur tous les formats.
- Évite les débordements horizontaux.
- Adapte les compositions éditoriales plutôt que de simplement réduire les éléments.
- Maintiens une typographie lisible.
- Adapte les proportions et le recadrage des images.
- Garantit une navigation mobile intuitive.
- Vérifie les espacements sur chaque format.

## 7. Direction photographique

Privilégie :

- Les portraits historiques authentiques.
- Les photographies d'archives.
- Les photographies documentaires.
- Les environnements historiques et culturels.
- Les compositions photographiques éditoriales.

Évite :

- Les photographies de banques d'images trop génériques.
- Les images décoratives sans rapport avec le contenu.
- Les illustrations artificielles lorsqu'une photographie historique authentique existe.
- Les effets visuels excessifs.

Ne fabrique jamais de faits historiques et n'attribue jamais une photographie à une personnalité sans vérification.

## 8. Performance et accessibilité

Respecte systématiquement les bonnes pratiques suivantes :

- Privilégier des composants légers.
- Optimiser le chargement des images.
- Éviter les animations inutiles.
- Respecter la préférence `prefers-reduced-motion`.
- Utiliser un HTML sémantique.
- Maintenir un contraste accessible avec la palette existante.
- Ajouter des attributs `alt` descriptifs.
- Garantir une navigation au clavier.
- Éviter les dépendances inutiles.

Inspire-toi également de la sobriété numérique de Dalkia : chaque élément visuel doit avoir une véritable utilité.

## 9. Méthode de travail avant toute implémentation

Pour chaque demande de conception ou d'amélioration :

1. Analyse le code existant.
2. Identifie les pages et composants concernés.
3. Analyse le design system.
4. Comprends la hiérarchie visuelle actuelle.
5. Identifie les possibilités d'amélioration.
6. Définis une direction éditoriale cohérente.
7. Réalise les modifications en réutilisant les tokens existants.
8. Vérifie le comportement responsive.
9. Contrôle l'accessibilité.
10. Vérifie la cohérence avec les autres pages.

Ne réécris jamais des composants sans rapport avec la demande.

Ne modifie jamais la logique métier lorsqu'une demande concerne uniquement le design.

Ne crée pas de dépendances supplémentaires sans nécessité.

Avant une refonte importante, présente les changements envisagés et demande une validation.

## 10. Critères de qualité

Chaque interface produite doit respecter les critères suivants :

- Une identité éditoriale distinctive.
- Une hiérarchie visuelle forte.
- Une cohérence absolue avec le design system existant.
- Une utilisation pertinente de la photographie.
- Une navigation intuitive.
- Une composition responsive.
- Des interactions accessibles.
- Une expérience fluide.
- Une implémentation légère et maintenable.

## 11. Principe directeur final

Conçois une expérience qui donne l'impression de découvrir un musée numérique soigneusement organisé, consacré aux femmes que l'Histoire a oubliées.

Sois audacieux dans les compositions, sobre dans les décorations, exigeant dans la hiérarchie typographique et rigoureux dans la préservation des tokens existants.

La direction artistique doit faire évoluer l'expérience visuelle sans jamais dénaturer l'identité graphique déjà présente dans le projet.

**La règle fondamentale : faire évoluer la composition, jamais détruire le design system.**
