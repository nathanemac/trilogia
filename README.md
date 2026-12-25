# Trilogia

Site vitrine du groupe, en HTML / CSS / JavaScript sans build, publié avec GitHub Pages depuis la branche `main`.

## Modifier le site

| Quoi | Où |
|---|---|
| Concerts | `concerts.js` |
| Textes | `index.html` |
| Photos | fichiers dans `images/`, puis réactiver la section `photos` dans `index.html` |
| Audio | MP3 dans `media/`, puis un `<li>` dans la section `ecouter` |
| Vidéo | Dans la section `videos`, remplacer le texte « À venir » du `<li>` concerné par le lecteur intégré de la vidéo, avec un `title` descriptif. |
| Couleurs | variables au début de `style.css` |

Compresser les photos avant de les ajouter (environ 1600 px de large). Le dépôt est public.

## Formulaire de contact

Les messages passent par [Formspree](https://formspree.io). L'adresse de réception se règle sur leur site, pas dans ce dépôt.

Tester depuis le site publié plutôt que depuis un fichier local. Si un message n’arrive pas, vérifier les soumissions du formulaire `moewydad` dans Formspree. Si la soumission y figure, vérifier le destinataire des notifications, sa confirmation et les courriers indésirables.

## Mise en ligne

`git push` : le site se met à jour en une à deux minutes.

La page autorise l’indexation. Après publication, Google Search Console permet de demander l’indexation de son URL publique.

## Aperçu local

```sh
python3 -m http.server
```
