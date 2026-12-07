---
title: Formater dates et montants Next.js avec Intl : le guide
description: Formater dates et montants Next.js sans bug : Intl.NumberFormat, DateTimeFormat, fuseaux horaires, centimes et pièges de parsing, avec du code à copier.
date: 2026-12-07
tags: [Next.js, Intl, TypeScript, i18n]
category: nextjs-react
keyword: formater dates et montants Next.js
related: [internationalisation-nextjs-fr-en, garde-fous-ci-traductions]
draft: false
---

Pour **formater dates et montants Next.js** correctement, l'API `Intl` du navigateur et de Node.js suffit : inutile d'ajouter une bibliothèque. Encore faut-il l'utiliser avec méthode, car la plupart des bugs d'affichage viennent de trois erreurs : une locale prise au mauvais endroit, un fuseau horaire implicite et des montants stockés en nombres à virgule. Ce guide complète l'[article sur l'internationalisation Next.js](/blog/internationalisation-nextjs-fr-en) et donne le code que j'utilise au quotidien.

## Formater dates et montants Next.js : les trois règles

Avant le code, trois règles qui évitent l'essentiel des problèmes :

1. **Une seule source pour la locale.** Le formatage ne devine jamais la langue : il la reçoit. Le principe est détaillé dans la section [poser le socle de la langue](/blog/internationalisation-nextjs-fr-en#poser-le-socle-une-seule-source-de-verite-pour-la-langue) de l'article pilier.
2. **Un fuseau horaire explicite.** Sans lui, le résultat dépend de la machine qui exécute le code : le serveur, le navigateur, un conteneur en UTC.
3. **Des montants en unités mineures.** On stocke et on calcule en centimes (des entiers), et on ne divise qu'au moment d'afficher.

## Les montants avec Intl.NumberFormat

`Intl.NumberFormat` gère le séparateur décimal, le séparateur de milliers, la position du symbole et l'espacement, pour chaque langue. Voici ma fonction de base :

```ts
// lib/format.ts
export function formatMoney(amountInMinorUnits: number, locale: string, currency = "EUR"): string {
  const formatter = new Intl.NumberFormat(locale, { style: "currency", currency });
  // JPY has no decimals, TND has three: ask Intl instead of assuming "divide by 100".
  const fractionDigits = formatter.resolvedOptions().maximumFractionDigits ?? 2;

  return formatter.format(amountInMinorUnits / 10 ** fractionDigits);
}

formatMoney(123456, "fr-FR"); // "1 234,56 €"
formatMoney(123456, "en-US"); // "€1,234.56"
```

Deux options utiles : `currencyDisplay: "narrowSymbol"` pour un symbole plus court, et `notation: "compact"` pour des tableaux de bord (« 1,2 k € »). Pour un montant négatif ou un remboursement, `signDisplay: "always"` affiche explicitement le signe.

Un détail à connaître : le format français place des espaces insécables, dont une fine, entre les milliers et avant le symbole. C'est correct à l'écran, mais certaines polices de PDF ne savent pas les dessiner. Le correctif tient en une ligne et il est expliqué dans l'[article pilier](/blog/internationalisation-nextjs-fr-en#hors-de-react-pdf-emails-exports-et-toasts).

## Les dates avec Intl.DateTimeFormat et les fuseaux horaires

Pour les dates, la même logique s'applique : on donne la locale, le style et le fuseau.

```ts
export function formatDate(value: Date | string, locale: string, timeZone: string): string {
  return new Intl.DateTimeFormat(locale, { dateStyle: "long", timeZone }).format(new Date(value));
}

export function formatDateTime(value: Date | string, locale: string, timeZone: string): string {
  return new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeStyle: "short", timeZone }).format(new Date(value));
}
```

Deux pièges reviennent sans cesse :

- **Les dates sans heure.** `new Date("2026-12-07")` est interprétée à minuit UTC. Affichée dans un fuseau en retard sur UTC, comme New York, elle devient le 6 décembre. Pour une date « calendaire » (une date de naissance, une date d'échéance), formate avec `timeZone: "UTC"`. C'est exactement ce que fait le blog que tu lis pour afficher les dates de publication.
- **Le décalage entre serveur et navigateur.** Formater une date dans un composant client sans fuseau explicite peut produire un texte différent côté serveur et côté navigateur, et React signale alors une erreur d'hydratation. Un fuseau explicite supprime le problème.

Côté choix du fuseau, stocke tout en UTC, puis affiche dans le fuseau de l'utilisateur ou celui de son entreprise. L'important est que ce choix soit écrit quelque part, et que le fuseau du serveur ne s'applique jamais par défaut.

## Lire la locale du contexte avec next-intl

Dans une application Next.js qui utilise next-intl, deux approches fonctionnent. La première consiste à passer par `useFormatter`, qui lit la locale du contexte et applique des formats nommés :

```tsx
"use client";
import { useFormatter } from "next-intl";

export function DepositAmount({ amountInCents, createdAt }: { amountInCents: number; createdAt: string }) {
  const format = useFormatter();

  return (
    <p>
      {format.number(amountInCents / 100, { style: "currency", currency: "EUR" })} ·{" "}
      {format.dateTime(new Date(createdAt), { dateStyle: "medium", timeZone: "Europe/Paris" })}
    </p>
  );
}
```

La seconde approche garde tes propres fonctions et les enveloppe dans des hooks :

```tsx
"use client";
import { useLocale } from "next-intl";
import { formatMoney } from "../lib/format";

export function useFormatMoney() {
  const locale = useLocale();
  return (amountInCents: number, currency = "EUR") => formatMoney(amountInCents, locale, currency);
}
```

Je préfère la seconde dès que l'application génère aussi des PDF, des emails ou des exports : les mêmes fonctions servent partout, y compris hors de React. Quel que soit ton choix, évite les `toLocaleString()` isolés dans les composants, qui contournent la source unique de locale.

## Pluriels, listes et dates relatives

`Intl` ne s'arrête pas aux nombres et aux dates. Trois outils méritent d'être connus :

```ts
new Intl.ListFormat("fr", { style: "long", type: "conjunction" }).format(["voiture", "van", "bateau"]);
// "voiture, van et bateau"

new Intl.RelativeTimeFormat("fr", { numeric: "auto" }).format(-1, "day");
// "hier"

new Intl.PluralRules("fr").select(2); // "other"
```

Pour les pluriels dans les textes, ne code pas les règles à la main : utilise la syntaxe de messages ICU, que next-intl comprend, par exemple `{count, plural, one {# jour} other {# jours}}`. L'anglais et le français n'ont pas les mêmes règles, et d'autres langues en ont davantage.

## Tester le formatage sans fausse alerte

Un test de formatage doit comparer du texte exact, mais il doit aussi neutraliser les espaces insécables, sinon il échoue pour de mauvaises raisons :

```ts
import { describe, expect, it } from "vitest";
import { formatMoney } from "../lib/format";

const normalizeSpaces = (value: string) => value.replace(/[  ]/g, " ");

describe("formatMoney", () => {
  it("formats euros in French", () => {
    expect(normalizeSpaces(formatMoney(123456, "fr-FR"))).toBe("1 234,56 €");
  });

  it("formats euros in English", () => {
    expect(formatMoney(123456, "en-US")).toBe("€1,234.56");
  });
});
```

Si ce test passe sur ta machine et échoue en intégration continue, le problème vient presque toujours de l'environnement : consulte l'article sur les [données ICU de Node.js](/blog/donnees-icu-nodejs-dates-production). Pour empêcher que ces vérifications se perdent avec le temps, regarde aussi les [garde-fous CI pour les traductions](/blog/garde-fous-ci-traductions).

## Checklist pour formater dates et montants Next.js

1. La locale est reçue en paramètre ou lue dans le contexte, jamais devinée.
2. Les montants sont stockés en unités mineures, avec le nombre de décimales demandé à `Intl`.
3. Chaque date est formatée avec un fuseau explicite.
4. Les dates sans heure sont formatées en UTC.
5. Les pluriels passent par des messages ICU, pas par des conditions écrites à la main.
6. Les tests neutralisent les espaces insécables.
7. Aucun `toLocaleString()` isolé : tout passe par les mêmes fonctions.

## Pour aller plus loin

Le formatage est une brique d'un chantier plus large, que je détaille dans l'[article sur l'internationalisation Next.js](/blog/internationalisation-nextjs-fr-en). Tu retrouveras les autres sujets dans la catégorie [Next.js et React](/blog/categorie/nextjs-react). Si tu prépares une application multilingue et que tu veux un regard extérieur, [contacte-moi](/#contact).
