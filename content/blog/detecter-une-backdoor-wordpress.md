---
title: Détecter une backdoor WordPress : indices et commandes
description: Détecter une backdoor WordPress : comptes admin cachés, faux plugins, PHP dans uploads, code obfusqué. Commandes WP-CLI et recherches à lancer en premier.
date: 2026-12-07
tags: [WordPress, Sécurité, WP-CLI]
category: wordpress-securite
keyword: détecter une backdoor WordPress
related: [nettoyer-site-wordpress-pirate, durcir-wordpress-apres-piratage]
draft: false
---

Pour **détecter une backdoor WordPress**, il faut savoir où elles se cachent : un attaquant qui prend le contrôle d'un site cherche à y revenir même après un nettoyage. Il laisse donc un accès de secours, souvent discret : un compte administrateur créé en douce, un faux plugin, un fichier PHP déguisé dans les médias. Cet article liste les indices que je contrôle en premier, avec les commandes pour le faire. Il fait partie de la méthode complète pour [nettoyer un site WordPress piraté](/blog/nettoyer-site-wordpress-pirate).

Toutes les commandes s'exécutent sur une **copie** du site, jamais en modifiant le site en ligne.

## Détecter une backdoor WordPress : où elles se cachent

Les emplacements qui reviennent le plus souvent :

- **`wp-content/uploads`** : on n'y met que des médias. Un fichier `.php` y est toujours suspect.
- **`wp-content/mu-plugins`** : les extensions « must-use » se chargent automatiquement, sans activation, ce qui en fait un abri apprécié.
- **Les faux plugins** : un dossier dont l'auteur est un nom générique comme « WordPress », qui se masque lui-même des listes d'extensions.
- **Les thèmes inactifs** : personne ne les regarde, mais leur code est présent sur le serveur.
- **Les fichiers du cœur modifiés**, et `wp-config.php`.
- **Les comptes administrateurs** et les tâches planifiées de la base de données.

## Vérifier l'intégrité du cœur et des extensions

WP-CLI compare les fichiers installés avec les sommes de contrôle officielles. C'est le test le plus rapide, et il ne demande aucun scanner :

```bash
wp core verify-checksums
wp plugin verify-checksums --all
```

La première commande signale tout fichier du cœur modifié ou ajouté. La seconde fait de même pour les extensions publiées sur le dépôt officiel de WordPress : une extension qui n'y figure pas (payante, ou faite sur mesure) ne peut pas être vérifiée ainsi. Un fichier signalé n'est pas forcément malveillant, mais chaque écart doit être expliqué.

## Chercher du PHP là où il n'a pas à être

Dans le dossier des médias, aucun fichier PHP n'est légitime :

```bash
find wp-content/uploads -type f -name "*.php"
find wp-content/uploads -type f \( -name "*.phtml" -o -name "*.phar" \)
ls -la wp-content/mu-plugins
```

Pour repérer ce qui a changé récemment, utile quand on connaît la date approximative de l'incident :

```bash
find . -type f -name "*.php" -mtime -14 -not -path "./wp-content/cache/*"
```

Garde en tête qu'une date de modification peut être falsifiée : c'est un indice, pas une preuve. Mais un fichier récent dans un dossier censé être figé mérite toujours un regard.

## Repérer le code obfusqué

Les backdoors cachent leur code pour échapper aux recherches simples : texte encodé, compressé, assemblé morceau par morceau, puis exécuté. Une première recherche des fonctions typiques :

```bash
grep -rEl "(eval|assert|gzinflate|str_rot13|base64_decode)\s*\(" wp-content --include="*.php"
```

Attention aux faux positifs : des bibliothèques légitimes (chiffrement, décompression, constructeurs de pages) utilisent ces fonctions. Ne conclus rien sur la seule présence d'un mot. Regarde le contexte : un `eval` appliqué à du texte décodé depuis une longue chaîne illisible est bien plus inquiétant qu'une fonction appelée par une bibliothèque connue. Les identifiants cachés sont souvent encodés en hexadécimal, en Base64 ou en ROT13 : un bon détecteur les décode avant d'analyser.

## Les comptes administrateurs cachés

Un attaquant crée souvent un compte administrateur pour revenir quand il le souhaite, ou change le mot de passe d'un compte existant. Dans le code malveillant, on retrouve typiquement les fonctions `wp_create_user` suivie d'un changement de rôle vers administrateur, ou `wp_set_password` appliquée à un compte existant. Le plus simple est de lister les administrateurs et de comparer avec ceux que tu attends :

```bash
wp user list --role=administrator --fields=ID,user_login,user_email,user_registered
```

Un compte au nom inhabituel n'est pas forcément malveillant : vérifie avec le propriétaire du site. Une fois un compte confirmé légitime, ajoute-le à une liste blanche pour qu'il ne remonte plus à chaque contrôle. Cette liste ne doit jamais cacher un vrai indicateur : si un compte vérifié porte aussi un signe de compromission, il reste signalé.

Pense aussi aux tâches planifiées, qu'une backdoor utilise pour recréer ses fichiers :

```bash
wp cron event list
```

## Les faux plugins et les points d'entrée sans authentification

Deux motifs reviennent dans les compromissions que j'ai analysées :

- **Le faux plugin** : un auteur générique (« WordPress »), une description vague, et du code qui retire l'extension des listes de l'administration en s'accrochant à des filtres comme `all_plugins` ou `plugin_action_links`. L'extension fonctionne, mais tu ne la vois pas dans l'écran des extensions. Une comparaison entre la liste de l'administration et les dossiers réels de `wp-content/plugins` la révèle.
- **Le point d'entrée sans authentification** : un point d'entrée AJAX accessible à tout visiteur (`wp_ajax_nopriv_*`), protégé seulement par une clé écrite en dur dans le fichier. Ce mécanisme existe légitimement dans WordPress, mais une clé fixe qui donne accès à des actions sensibles est un signal d'alarme.

## Compléter avec un scanner de signatures

Un scanner indépendant apporte un second avis, avec une base de signatures que tu n'as pas à maintenir. Wordfence CLI, par exemple, s'installe en Python et analyse un dossier :

```bash
pip install wordfence
wordfence configure --default --workers 4 --accept-terms
wordfence malware-scan ./copie-du-site
```

Une licence gratuite est nécessaire pour l'utiliser. Je ne m'en sers jamais seul : il croise les résultats de mes contrôles, il ne les remplace pas. Aucun outil ne détecte tout, et le recoupement entre plusieurs approches est ce qui réduit le plus les angles morts.

## Que faire quand tu trouves quelque chose

Ne supprime rien dans la foulée. Note le chemin, le contenu, la date, et ce qui déclenche l'alerte. Prépare une proposition d'action pour le propriétaire du site, et attends son accord. Le fichier suspect t'aidera aussi à comprendre comment l'attaquant est entré, ce qui compte autant que de le faire partir. La suite (ordre des opérations, mises à jour, secrets) est décrite dans l'article pour [nettoyer un site WordPress piraté](/blog/nettoyer-site-wordpress-pirate).

## Checklist pour détecter une backdoor WordPress

1. Travailler sur une copie, jamais sur le site en ligne.
2. Vérifier le cœur et les extensions avec `wp core verify-checksums` et `wp plugin verify-checksums --all`.
3. Chercher tout fichier `.php` dans `uploads` et lister `mu-plugins`.
4. Rechercher le code obfusqué, en jugeant le contexte et pas seulement les mots.
5. Lister les administrateurs et les tâches planifiées, et comparer à l'attendu.
6. Comparer la liste des extensions de l'administration avec les dossiers réels.
7. Croiser avec un scanner de signatures.
8. Documenter et proposer, sans rien supprimer sans accord.

## Pour aller plus loin

Une fois la compromission identifiée, il faut fermer les portes : voir l'article pour [durcir WordPress après un piratage](/blog/durcir-wordpress-apres-piratage). Les autres sujets de la catégorie sont dans [WordPress et sécurité](/blog/categorie/wordpress-securite). Si tu veux un regard extérieur sur un site que tu soupçonnes d'être compromis, [contacte-moi](/#contact).
