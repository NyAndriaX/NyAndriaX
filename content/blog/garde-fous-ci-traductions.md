---
title: Garde-fous CI traductions : lint, parité et termes interdits
description: Garde-fous CI traductions : règle ESLint anti-textes en dur, parité des clés et des variables FR/EN, termes interdits. Scripts et workflow à copier.
date: 2026-12-07
tags: [CI, ESLint, i18n, Next.js]
category: nextjs-react
keyword: garde-fous CI traductions
related: [internationalisation-nextjs-fr-en, formater-dates-montants-nextjs-intl]
draft: false
---

Traduire une application ne dure qu'un temps : sans **garde-fous CI traductions**, les textes en dur reviennent dès la première nouvelle fonctionnalité et l'anglais prend du retard sur le français. Cet article détaille les trois contrôles que je place en intégration continue : un lint contre les textes en dur, la parité des clés et des variables entre les langues, et une liste de termes interdits. Il prolonge l'[article sur l'internationalisation Next.js](/blog/internationalisation-nextjs-fr-en), où ces contrôles sont présentés dans leur contexte.

## Pourquoi des garde-fous CI traductions plutôt que de la vigilance

La relecture humaine ne tient pas dans la durée. Une pull request de plus de 500 lignes cache facilement un texte français écrit en dur, et personne ne remarque qu'une clé existe en français mais pas en anglais, jusqu'au jour où un client la voit. Un contrôle automatique, lui, ne se fatigue pas : il échoue au moment où le problème est introduit, quand il est le moins cher à corriger.

Les trois contrôles ci-dessous représentent une centaine de lignes au total. Ils attrapent la grande majorité des oublis, et ils servent de mémoire à l'équipe : une règle écrite dans la CI n'a pas besoin d'être rappelée en revue de code.

## Garde-fou 1 : interdire les textes en dur avec ESLint

La règle `react/jsx-no-literals` du plugin `eslint-plugin-react` signale les textes écrits directement dans le JSX. En configuration plate (flat config) :

```js
// eslint.config.mjs (extract)
import react from "eslint-plugin-react";

export default [
  {
    files: ["app/**/*.tsx"],
    plugins: { react },
    rules: {
      "react/jsx-no-literals": [
        "error",
        { noStrings: true, allowedStrings: ["/", "·", "—"], ignoreProps: true },
      ],
    },
  },
];
```

`noStrings: true` signale aussi les chaînes écrites entre accolades dans le JSX, `allowedStrings` tolère les séparateurs purement graphiques, et `ignoreProps` laisse de côté les attributs comme `className`. Cette règle a une limite : elle ne voit ni les messages passés à une fonction (`toast.error("...")`), ni les erreurs levées avec un texte. Pour ces cas, un petit script complète le lint :

```js
// scripts/check-hardcoded-messages.mjs
import fs from "node:fs";
import path from "node:path";

const PATTERN = /\b(toast\.(?:error|success|info)|alert)\(\s*["'`]/;
const offenders = [];

function scan(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) scan(fullPath);
    else if (/\.(ts|tsx)$/.test(entry.name) && PATTERN.test(fs.readFileSync(fullPath, "utf8"))) offenders.push(fullPath);
  }
}

scan("app");
if (offenders.length) {
  console.error("Hardcoded user messages found:\n" + offenders.join("\n"));
  process.exit(1);
}
```

## Garde-fou 2 : la parité des clés et des variables

Vérifier que chaque clé existe dans les deux langues est le contrôle le plus rentable. Il faut aller un cran plus loin : vérifier aussi que les **variables** d'un message sont les mêmes. Une traduction qui oublie `{name}` ou qui renomme `{count}` casse l'affichage sans aucune erreur.

```js
// scripts/check-messages-parity.mjs
import frMessages from "../messages/fr.json" with { type: "json" };
import enMessages from "../messages/en.json" with { type: "json" };

const flatten = (object, prefix = "") =>
  Object.entries(object).flatMap(([key, value]) =>
    typeof value === "object" && value !== null
      ? flatten(value, `${prefix}${key}.`)
      : [[`${prefix}${key}`, String(value)]],
  );

const placeholders = (message) => [...message.matchAll(/\{(\w+)/g)].map((match) => match[1]).sort().join(",");

const fr = new Map(flatten(frMessages));
const en = new Map(flatten(enMessages));
const problems = [];

for (const [key, frMessage] of fr) {
  const enMessage = en.get(key);
  if (enMessage === undefined) problems.push(`Missing in en: ${key}`);
  else if (placeholders(frMessage) !== placeholders(enMessage)) problems.push(`Placeholders differ: ${key}`);
}
for (const key of en.keys()) if (!fr.has(key)) problems.push(`Missing in fr: ${key}`);

if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
```

Ce script lit aussi les messages au format ICU : l'expression `{count, plural, one {# jour} other {# jours}}` est comparée sur le nom de sa variable, `count`. Si ton application envoie aussi des emails traduits, applique la même vérification à leurs templates.

## Garde-fou 3 : une liste de termes interdits

Certains mots ne doivent jamais apparaître dans un texte destiné aux clients : le nom d'un prestataire technique, un terme interne, une formulation que l'équipe a décidé d'éviter. Une liste versionnée dans le dépôt et un script de quelques lignes suffisent :

```js
// scripts/check-banned-terms.mjs
import enMessages from "../messages/en.json" with { type: "json" };
import frMessages from "../messages/fr.json" with { type: "json" };
import bannedTerms from "./banned-terms.json" with { type: "json" };

const values = (object) =>
  Object.values(object).flatMap((value) => (typeof value === "object" && value !== null ? values(value) : [String(value)]));

const found = [...values(frMessages), ...values(enMessages)].filter((message) =>
  bannedTerms.some((term) => message.toLowerCase().includes(term.toLowerCase())),
);

if (found.length) {
  console.error("Banned terms found in messages:\n" + found.join("\n"));
  process.exit(1);
}
```

Le fichier `banned-terms.json` est une simple liste de chaînes. Chaque fois qu'un terme indésirable passe en production, tu l'ajoutes à la liste : il ne reviendra plus.

## Brancher les garde-fous dans la CI

On regroupe les scripts sous une seule commande, puis on l'appelle depuis la CI :

```json
{
  "scripts": {
    "i18n:check": "node scripts/check-messages-parity.mjs && node scripts/check-banned-terms.mjs && node scripts/check-hardcoded-messages.mjs"
  }
}
```

```yaml
# .github/workflows/i18n.yml
name: i18n-checks
on: pull_request

jobs:
  i18n:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: yarn
      - run: yarn install --frozen-lockfile
      - run: yarn lint
      - run: yarn i18n:check
```

Une pull request qui oublie l'anglais, casse une variable ou réintroduit un terme interdit ne peut plus être fusionnée.

## Introduire les garde-fous sur un projet existant

Sur une application qui contient déjà des centaines de textes en dur, activer la règle en mode `error` bloque tout le monde dès le premier jour. La méthode qui fonctionne :

1. Passer la règle ESLint en `warn` et compter les occurrences.
2. Corriger zone par zone, en petites pull requests, en commençant par les écrans les plus vus.
3. Passer la règle en `error` pour un dossier dès qu'il est propre, puis étendre.
4. Activer la parité des clés tout de suite : elle est rapide à satisfaire et évite que le retard se creuse.

L'important est que le compteur ne remonte jamais : chaque nouvelle pull request doit laisser le projet au moins aussi propre qu'elle l'a trouvé.

## Checklist des garde-fous CI traductions

1. Un lint signale les textes écrits en dur dans le JSX.
2. Un script signale ceux qui passent par `toast`, `alert` ou les erreurs.
3. Les clés sont identiques dans toutes les langues.
4. Les variables de chaque message sont identiques dans toutes les langues.
5. Une liste versionnée de termes interdits est vérifiée.
6. Tout est branché sur une seule commande, appelée par la CI.
7. Sur un projet existant, la règle monte en puissance dossier par dossier.

## Pour aller plus loin

Ces contrôles protègent le texte. Le format des dates et des montants a ses propres pièges, détaillés dans le guide pour [formater dates et montants avec Intl](/blog/formater-dates-montants-nextjs-intl), et certains problèmes ne viennent pas du code mais du serveur : voir l'article sur les [données ICU de Node.js](/blog/donnees-icu-nodejs-dates-production). Retrouve le tableau d'ensemble dans l'[article pilier sur l'internationalisation Next.js](/blog/internationalisation-nextjs-fr-en), et d'autres sujets dans la catégorie [Next.js et React](/blog/categorie/nextjs-react). Pour mettre ces contrôles en place sur ton projet, [contacte-moi](/#contact).
