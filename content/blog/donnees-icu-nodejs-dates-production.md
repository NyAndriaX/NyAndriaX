---
title: Données ICU Node.js : pourquoi vos dates sont fausses en prod
description: Données ICU Node.js : pourquoi dates et montants sortent faux en production, comment le diagnostiquer dans Docker et le corriger (Alpine, NODE_ICU_DATA).
date: 2026-12-07
tags: [Node.js, Docker, Intl, i18n]
category: backend-donnees
keyword: données ICU Node.js
related: [internationalisation-nextjs-fr-en, formater-dates-montants-nextjs-intl]
draft: false
---

Si ton application affiche des dates en anglais ou des montants mal formatés uniquement en production, les **données ICU Node.js** sont une piste sérieuse. `Intl`, l'API de formatage de Node.js, dépend de données de langue installées avec Node.js ou avec le système. Quand elles sont partielles, ton code reste correct, mais le résultat change d'un environnement à l'autre. Voici comment le diagnostiquer et le corriger. Cet article complète l'[article sur l'internationalisation Next.js](/blog/internationalisation-nextjs-fr-en), où j'ai rencontré ce piège.

## Ce que sont les données ICU dans Node.js

ICU (International Components for Unicode) est la bibliothèque qui connaît les noms des mois, les séparateurs décimaux, les règles de pluriel et les formats de date de chaque langue. Node.js s'en sert pour toute l'API `Intl` : `Intl.DateTimeFormat`, `Intl.NumberFormat`, `Intl.PluralRules`, `toLocaleString()` et les méthodes qui en dépendent.

Depuis Node.js 13, les versions officielles embarquent les données complètes, pour toutes les langues. Avant cela, Node.js livrait seulement les données de l'anglais, et il fallait ajouter un paquet à part. Le problème est donc revenu par un autre chemin : les images et les distributions qui ne reprennent pas le binaire officiel. C'est le cas d'un Node.js installé par le gestionnaire de paquets de certaines distributions Linux, qui s'appuie sur l'ICU du système, ou d'une version compilée avec des données réduites.

Le résultat est trompeur : rien ne plante. Les formats retombent simplement sur l'anglais, ou sur une variante approximative.

## Reconnaître le symptôme en cinq minutes

Les signes typiques d'un `Intl` privé de ses données :

- des mois ou des jours en anglais dans un texte censé être en français ;
- des montants avec un séparateur de milliers différent de celui attendu ;
- un format correct sur ta machine, faux dans le conteneur ;
- des tests de formatage qui passent en local et échouent en intégration continue.

Trois commandes, à lancer **dans le conteneur** et pas sur ta machine, donnent la réponse :

```bash
node -p "process.versions.icu"
node -p "Intl.DateTimeFormat.supportedLocalesOf(['fr-FR', 'de-DE', 'ja-JP'])"
node -p "new Intl.DateTimeFormat('fr-FR', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(0))"
```

La deuxième commande liste les locales réellement disponibles : si elle renvoie un tableau vide ou incomplet, les données sont partielles. La troisième doit afficher une date en français. Cette méthode évite de chercher dans le code un bug qui n'y est pas.

## Corriger les données ICU Node.js dans Docker

Les images officielles `node:*` embarquent les données complètes : si tu les utilises sans les modifier, ce problème ne devrait pas t'atteindre. Il apparaît quand l'image est construite autrement, par exemple en installant `nodejs` avec le gestionnaire de paquets d'Alpine, qui utilise l'ICU du système. Dans ce cas, il faut installer les données de langue complètes :

```dockerfile
FROM alpine:3.20
RUN apk add --no-cache nodejs icu-data-full
```

Selon la distribution, le paquet porte un autre nom, mais l'idée reste la même : installer les données complètes en plus du binaire. Deux autres leviers existent. La variable `NODE_ICU_DATA` (ou l'option `--icu-data-dir`) indique à Node.js où trouver un jeu de données externe. L'ancien paquet npm `full-icu`, lui, ne sert que pour les très anciennes versions de Node.js, avant la 13.

Quand tu changes l'image, relance les trois commandes de diagnostic dans le conteneur reconstruit pour confirmer la correction.

## Empêcher le retour du problème : une vérification qui échoue vite

Corriger une fois ne suffit pas : une mise à jour de l'image de base, un changement de distribution, et le problème revient en silence. La parade la plus simple est un script qui échoue si les langues attendues ne sont pas disponibles, exécuté pendant la construction de l'image :

```js
// scripts/check-intl.mjs
const REQUIRED_LOCALES = ["fr-FR", "en-US"];
const supported = Intl.DateTimeFormat.supportedLocalesOf(REQUIRED_LOCALES);

if (supported.length !== REQUIRED_LOCALES.length) {
  console.error(`Incomplete ICU data (ICU ${process.versions.icu}). Supported: ${supported.join(", ") || "none"}`);
  process.exit(1);
}
```

```dockerfile
COPY scripts/check-intl.mjs ./scripts/check-intl.mjs
RUN node scripts/check-intl.mjs
```

Avec cette ligne, une image dont les données de langue sont incomplètes ne se construit simplement pas. C'est le même esprit que les [garde-fous CI pour les traductions](/blog/garde-fous-ci-traductions) : transformer un bug de production silencieux en échec visible avant le déploiement.

## Le fuseau horaire du serveur, l'autre différence d'environnement

Une seconde source de dates fausses se cache dans l'environnement : le fuseau horaire. Beaucoup de conteneurs tournent en UTC, ta machine tourne dans ton fuseau local, et un code qui formate des dates sans fuseau explicite donne deux résultats différents. Ne dépends jamais du fuseau du serveur : passe toujours `timeZone` à `Intl.DateTimeFormat`, comme expliqué dans le guide pour [formater dates et montants avec Intl](/blog/formater-dates-montants-nextjs-intl). Les exports, qui s'exécutent souvent côté serveur, sont les premiers touchés : j'ai vu un export dont les dates n'avaient le mauvais format qu'en production, ce qui illustre bien cette famille de problèmes où le résultat dépend de l'environnement.

## Les PDF, une troisième surprise liée au formatage

Même avec des données ICU complètes, le format français insère des espaces insécables que certaines polices de PDF ne savent pas dessiner. Ce n'est pas un problème d'ICU, mais il se manifeste au même moment : un texte correct à l'écran et cassé dans le document. La solution est décrite dans l'[article pilier sur l'internationalisation Next.js](/blog/internationalisation-nextjs-fr-en#hors-de-react-pdf-emails-exports-et-toasts).

## Checklist des données ICU Node.js

1. Lancer les commandes de diagnostic dans le conteneur de production, pas en local.
2. Utiliser l'image officielle de Node.js, ou installer les données ICU complètes.
3. Ajouter un script de vérification des locales dans la construction de l'image.
4. Passer un fuseau horaire explicite à tout formatage de date.
5. Tester le formatage dans l'environnement de la CI, qui doit ressembler à la production.
6. Neutraliser les espaces insécables dans les PDF.

## Pour aller plus loin

Le sujet fait partie d'un chantier plus large, présenté dans l'[article sur l'internationalisation Next.js](/blog/internationalisation-nextjs-fr-en). Tu retrouveras les autres sujets liés aux serveurs et aux données dans la catégorie [Backend et données](/blog/categorie/backend-donnees). Si une application chez toi affiche des formats différents entre l'environnement local et la production, [contacte-moi](/#contact).
