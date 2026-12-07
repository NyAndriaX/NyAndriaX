---
title: Sauvegarder un site WordPress en SFTP sans accès SSH
description: Sauvegarder un site WordPress en SFTP quand l'hébergeur n'offre pas de SSH : fichiers à récupérer, export de la base, commandes et pièges à éviter.
date: 2026-12-07
tags: [WordPress, SFTP, Sauvegarde]
category: wordpress-securite
keyword: sauvegarder un site WordPress en SFTP
related: [nettoyer-site-wordpress-pirate, detecter-une-backdoor-wordpress]
draft: false
---

Il arrive qu'il faille **sauvegarder un site WordPress en SFTP** parce que l'hébergeur ne propose pas de vrai accès SSH. C'est fréquent sur les offres mutualisées : le serveur répond « ce service n'autorise que les connexions SFTP », et il n'y a ni shell, ni WP-CLI. La sauvegarde reste possible, à condition de savoir quoi récupérer et comment exporter la base de données autrement. Voici la méthode que j'utilise, dans le cadre d'une intervention pour [nettoyer un site WordPress piraté](/blog/nettoyer-site-wordpress-pirate).

## Savoir d'abord si tu as un vrai shell

Avant de choisir une méthode, teste ce que l'hébergeur autorise vraiment. Les identifiants se trouvent en général dans le panneau de l'hébergeur, rubrique FTP et SSH : serveur, identifiant, chemin du dossier personnel. Essaie ensuite :

```bash
ssh identifiant@serveur
```

Si une session s'ouvre, tu as un shell : utilise-le, c'est bien plus rapide. Si le serveur répond qu'il n'accepte que le SFTP, tu es dans le cas de cet article. Sur certains hébergements, un seul accès couvre tout l'espace, et plusieurs sites peuvent y cohabiter en domaines additionnels : confirme avec le propriétaire quel dossier correspond à quel site avant de rien supposer.

## Sauvegarder un site WordPress en SFTP : ce qu'il faut récupérer

On ne télécharge pas tout. L'objectif est de récupérer le code, là où se cachent les problèmes, sans le poids des médias :

- `wp-config.php` : la configuration, avec les identifiants de la base ;
- `wp-includes` : le cœur de WordPress ;
- `wp-content/plugins` : les extensions ;
- `wp-content/themes` : les thèmes ;
- `wp-content/mu-plugins` : les extensions « must-use » (ce dossier peut ne pas exister, ce qui est normal).

Le dossier `uploads` est laissé de côté : il est volumineux, et ce n'est pas là que vivent les fichiers légitimes. Il faut tout de même vérifier qu'aucun fichier `.php` n'y traîne, ce que le scanner fait automatiquement s'il est inclus dans le périmètre analysé.

## Les commandes SFTP qui accélèrent le téléchargement

Un téléchargement fichier par fichier est lent à cause du grand nombre de petits fichiers. L'option `-R` de la commande `sftp` envoie des requêtes en parallèle, ce qui accélère beaucoup le transfert :

```bash
sftp -R 64 identifiant@serveur
```

Une fois connecté, on se place dans le dossier du site et on prépare la destination locale :

```
cd www
!mkdir -p "./copie-du-site"
lcd "./copie-du-site"
get wp-config.php
get -r wp-includes
get -r wp-content/plugins
get -r wp-content/themes
get -r wp-content/mu-plugins
```

Le dossier racine du site s'appelle `www` chez certains hébergeurs, et autrement chez d'autres : regarde avec `ls`. Si `mu-plugins` n'existe pas, la commande renvoie « not found » et tu peux l'ignorer.

## Exporter la base de données sans SSH

La base ne se récupère pas en SFTP : les identifiants de `wp-config.php` n'ouvrent généralement pas d'accès réseau direct à MySQL depuis l'extérieur. Il faut passer par le panneau de l'hébergeur :

1. Ouvre la rubrique « Bases de données », puis phpMyAdmin.
2. Sélectionne la base du site.
3. Choisis **Exporter**, le format SQL, puis exécute.
4. Enregistre le fichier `.sql` dans le même dossier que la copie du site.

Vérifie que le fichier n'est pas vide et qu'il se termine normalement : un export interrompu par une limite de temps est une erreur classique sur les grosses bases.

## Quand tu as un vrai shell : une archive suffit

Avec un accès SSH, tout est plus simple et plus rapide. Une seule commande crée l'archive et la rapatrie :

```bash
tar czf - wp-content wp-includes wp-config.php | ssh identifiant@serveur > sauvegarde.tar.gz
```

Si WP-CLI est disponible, `wp db export` exporte la base directement. Tu peux alors aussi lancer sur place les commandes de vérification décrites dans l'article pour [détecter une backdoor WordPress](/blog/detecter-une-backdoor-wordpress).

## Avant toute action destructive : noter la zone DNS

Un détail qui sauve des heures : avant de toucher au site, à l'hébergement ou au nom de domaine, note la zone DNS actuelle (enregistrements, serveurs de messagerie, redirections). Si une opération tourne mal, ou si le propriétaire change d'hébergeur, tu pourras tout reconstituer. Cette précaution coûte cinq minutes et fait partie des règles décrites dans l'article pour [nettoyer un site WordPress piraté](/blog/nettoyer-site-wordpress-pirate).

## Pièges à éviter

- **Travailler sur la seule copie.** Garde une archive intacte, et analyse une autre copie.
- **Oublier de nommer et de dater la sauvegarde** : avec plusieurs sites, on mélange vite.
- **Mélanger deux sites** qui ont le même nom de dossier ou le même hébergement partagé.
- **Télécharger `uploads`** par réflexe : c'est long et rarement utile pour un contrôle de sécurité.
- **Ne pas tester l'export de la base** avant de s'en servir.

## Checklist pour sauvegarder un site WordPress en SFTP

1. Vérifier si l'hébergeur donne un vrai shell ou seulement du SFTP.
2. Confirmer avec le propriétaire quel dossier correspond au site.
3. Récupérer `wp-config.php`, `wp-includes`, les extensions, les thèmes et `mu-plugins`.
4. Utiliser `sftp -R 64` pour accélérer le transfert.
5. Exporter la base depuis le panneau de l'hébergeur, au format SQL, et vérifier le fichier.
6. Noter la zone DNS avant toute action destructive.
7. Garder une copie intacte et travailler sur une autre.

## Pour aller plus loin

Cette sauvegarde est la première étape d'une méthode complète : voir l'article pour [nettoyer un site WordPress piraté](/blog/nettoyer-site-wordpress-pirate). Les autres sujets sont dans la catégorie [WordPress et sécurité](/blog/categorie/wordpress-securite). Si tu dois intervenir sur un hébergement limité et que tu veux de l'aide, [contacte-moi](/#contact).
