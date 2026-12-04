# Secret Santa

Site statique (GitHub Pages) : chaque participant entre son code et découvre la personne à qui il offre un cadeau.

## Fichiers
- `index.html` : page des participants
- `admin.html` : page d'administration (participants, interdictions, obligations, tirage)
- `data.json` : tirage chiffré (à remplacer après chaque tirage)

## Utilisation
1. Ouvre `admin.html` (en local ou sur ton site) et ajoute les participants.
2. Ajoute les interdictions (A ne tombe pas sur B) et obligations (A doit offrir à B).
3. Clique sur « Lancer le tirage », puis « Télécharger data.json ».
4. Remplace `data.json` dans le dépôt, commit et push.
5. Envoie à chacun son code (bouton « Imprimer les codes » pour découper des papiers).

## Mise en ligne
Dépôt GitHub > Settings > Pages > Branch `main`, dossier `/ (root)`.

## Sécurité
Le résultat de chaque personne est chiffré (AES-GCM, clé dérivée du code via PBKDF2).
Sans le code, `data.json` ne révèle rien. Mais un code court peut être deviné par force brute :
garde les codes générés (6 caractères) plutôt que des codes de 3 chiffres.
