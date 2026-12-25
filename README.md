# Trilogia

Site vitrine du groupe, en HTML / CSS / JavaScript sans build, publié avec GitHub Pages depuis la branche `main`.

## Modifier le site

| Quoi | Où |
|---|---|
| Concerts | `concerts.js` |
| Textes | `index.html` |
| Photos | fichiers dans `images/`, puis réactiver la section `photos` dans `index.html` |
| Audio | MP3 dans `media/`, puis un `<li>` dans la section `ecouter` |
| Vidéo | YouTube, puis balise `<iframe>` (en commentaire) dans la section `ecouter` |
| Couleurs | variables au début de `style.css` |

Compresser les photos avant de les ajouter (environ 1600 px de large). Le dépôt est public.

## Formulaire de contact

Les messages passent par [Formspree](https://formspree.io). L'adresse de réception se règle sur leur site, pas dans ce dépôt.

## Mise en ligne

`git push` : le site se met à jour en une à deux minutes.

Quand le contenu est définitif, retirer la balise `<meta name="robots" content="noindex">` de `index.html`.

## Aperçu local

```sh
python3 -m http.server
```
