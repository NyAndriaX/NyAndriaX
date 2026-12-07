---
title: Durcir WordPress après un piratage : 6 réglages essentiels
description: Durcir WordPress après un piratage : bloquer le PHP dans uploads, désactiver l'éditeur de fichiers, forcer HTTPS, changer les clés. Dans le bon ordre.
date: 2026-12-07
tags: [WordPress, Sécurité, Apache, WP-CLI]
category: wordpress-securite
keyword: durcir WordPress
related: [nettoyer-site-wordpress-pirate, detecter-une-backdoor-wordpress]
draft: false
---

Pour **durcir WordPress** après un piratage, il faut d'abord être sûr que le site est propre : durcir un site encore infecté ne sert à rien, et mettre à jour trop tôt peut laisser une porte dérobée intacte. Une fois la compromission éliminée, six réglages ferment les accès les plus utilisés par les attaquants. Cet article les détaille avec leurs pièges, et il prolonge la méthode pour [nettoyer un site WordPress piraté](/blog/nettoyer-site-wordpress-pirate).

## Durcir WordPress : dans quel ordre procéder

L'ordre compte autant que les réglages eux-mêmes :

1. Chasser les indices de compromission, jusqu'au bout (voir l'article pour [détecter une backdoor WordPress](/blog/detecter-une-backdoor-wordpress)).
2. **Ensuite seulement**, mettre à jour le cœur, les extensions et les thèmes.
3. Changer les secrets.
4. Confirmer que le site est propre avec une nouvelle passe.
5. Remettre le site en ligne.

Mettre à jour avant d'avoir fini l'investigation écraserait des fichiers qui constituent des indices, et laisserait en place un éventuel webshell déjà planté. Les réglages ci-dessous s'appliquent aux étapes 2 et 3.

## 1. Bloquer l'exécution de PHP dans uploads

C'est le réglage le plus rentable : le dossier des médias ne doit contenir que des médias, jamais du code exécutable. Sur un serveur Apache, un fichier `.htaccess` placé dans `wp-content/uploads` suffit :

```apache
# wp-content/uploads/.htaccess
<Files *.php>
  Require all denied
</Files>
```

Sur Nginx, on ajoute une règle dans la configuration du site :

```nginx
location ~* ^/wp-content/uploads/.*\.php$ {
  deny all;
}
```

Avant d'écraser un `.htaccess` existant à cet endroit, regarde ce qu'il contient avec `ls -la wp-content/uploads/.htaccess` : il peut déjà porter des règles utiles.

## 2. Désactiver l'éditeur de fichiers de l'administration

Par défaut, un administrateur peut modifier le code des thèmes et des extensions depuis l'interface. Quiconque vole une session d'administrateur peut alors injecter du PHP sans accès au serveur. On désactive cette fonction dans `wp-config.php` :

```php
define( 'DISALLOW_FILE_EDIT', true );
```

Avec WP-CLI, la même chose en une commande : `wp config set DISALLOW_FILE_EDIT true --raw`.

## 3. Forcer HTTPS sur l'administration

Les identifiants et les cookies de session de l'administration ne doivent jamais circuler en clair :

```php
define( 'FORCE_SSL_ADMIN', true );
```

Vérifie d'abord si ce réglage est redondant avec une redirection globale de HTTP vers HTTPS déjà configurée sur le serveur. Dans ce cas, il ne fait pas de mal, mais il n'est pas indispensable. Teste ensuite la connexion à l'administration pour t'assurer qu'aucune boucle de redirection n'apparaît.

## 4. Changer les clés et les sels de sécurité

Les clés et sels de `wp-config.php` servent à signer les cookies de session. Après une compromission, un attaquant peut encore posséder des sessions valides : renouveler ces valeurs les invalide toutes, et chaque utilisateur doit se reconnecter. Avec WP-CLI :

```bash
wp config shuffle-salts
```

Sans WP-CLI, génère de nouvelles valeurs avec le service officiel `https://api.wordpress.org/secret-key/1.1/salt/` et remplace les huit lignes concernées.

## 5. Révoquer tout ce qui donnait accès

Les clés ne suffisent pas. Un attaquant a pu récupérer d'autres accès, que tu dois renouveler :

- les mots de passe de tous les administrateurs, et la suppression des comptes inconnus ;
- les **mots de passe d'application** de chaque utilisateur (page de profil), qui permettent d'utiliser l'API sans connexion ;
- les identifiants SFTP et du panneau de l'hébergeur ;
- le mot de passe de la base de données, à modifier aussi dans `wp-config.php` ;
- les clés d'API stockées dans le site (courrier, paiement, services externes).

Garde cette liste dans un document : elle sert aussi de preuve de ce qui a été fait.

## 6. Mettre à jour et réduire la surface d'attaque

Une fois les secrets changés, mets à jour le cœur de WordPress, les extensions et les thèmes. Avec WP-CLI, `wp core update`, `wp plugin update --all` et `wp theme update --all`. Puis supprime tout ce qui ne sert pas : chaque extension ou thème inactif est du code de plus à maintenir et à surveiller. Une extension abandonnée depuis des années est l'un des points d'entrée les plus courants.

## Après chaque modification de wp-config.php, recharge le site

`wp-config.php` est le fichier le plus critique du site : une faute de frappe provoque une erreur fatale et un site inaccessible. Deux habitudes qui évitent les mauvaises surprises : télécharger la version actuelle du fichier avant de l'éditer plutôt que de t'appuyer sur ce que tu crois y trouver, et recharger le site immédiatement après chaque changement pour confirmer qu'il répond encore.

## Les outils que j'ai écartés

Pour la surveillance, j'ai comparé plusieurs outils et j'en ai écarté certains. Un scanner connu impose une licence gratuite réservée à l'usage non commercial, avec un quota quotidien trop bas dès que l'on gère plusieurs sites. Un service de vulnérabilités propose gratuitement une base consultable, mais sa protection active est payante. Mon critère : un outil doit rester utilisable pour plusieurs sites, sans contourner sa licence.

## Checklist pour durcir WordPress

1. Site confirmé propre avant tout durcissement.
2. PHP bloqué dans `uploads` (Apache ou Nginx).
3. Éditeur de fichiers désactivé avec `DISALLOW_FILE_EDIT`.
4. HTTPS forcé sur l'administration, après vérification de l'existant.
5. Clés et sels renouvelés, sessions invalidées.
6. Mots de passe, mots de passe d'application, accès SFTP, base de données et clés d'API renouvelés.
7. Cœur, extensions et thèmes mis à jour, éléments inutiles supprimés.
8. Site rechargé après chaque modification de configuration.

## Pour aller plus loin

Le durcissement est la dernière étape d'une méthode complète : retrouve-la dans l'article pour [nettoyer un site WordPress piraté](/blog/nettoyer-site-wordpress-pirate), ou la détection en détail dans l'article pour [détecter une backdoor WordPress](/blog/detecter-une-backdoor-wordpress). D'autres sujets t'attendent dans la catégorie [WordPress et sécurité](/blog/categorie/wordpress-securite). Si tu veux sécuriser un site après un incident, [contacte-moi](/#contact).
