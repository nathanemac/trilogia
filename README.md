# Trilogia

Site vitrine du groupe, en HTML / CSS / JavaScript sans build, publié avec GitHub Pages depuis la branche `main`.

## Modifier le site

| Quoi | Où |
|---|---|
| Concerts | `concerts.js` |
| Textes | `index.html` |
| Photos | fichiers dans `images/`, puis balises `<img>` dans la section `photos` |
| Audio | MP3 dans `media/`, puis balise `<audio>` dans la section `ecouter` |
| Vidéo | YouTube, puis balise `<iframe>` dans la section `ecouter` |
| Couleurs | variables au début de `style.css` |

Compresser les photos avant de les ajouter (environ 1600 px de large). Le dépôt est public.

## Activer le formulaire

1. Créer un compte sur [formspree.io](https://formspree.io) avec l'adresse qui doit recevoir les messages.
2. Créer un formulaire et copier son identifiant.
3. Remplacer `VOTRE_ID` dans `index.html`.

## Mise en ligne

`git push` : le site se met à jour en une à deux minutes.

Quand le contenu est définitif, retirer la balise `<meta name="robots" content="noindex">` de `index.html`.

## Aperçu local

```sh
python3 -m http.server
```
