# Recevoir les feedbacks dans un Google Sheet

Sans ce réglage, l'app marche déjà : les feedbacks restent sur le téléphone, et le bouton
**Envoyer le rapport** (Réglages) ouvre le menu Partager de l'iPhone.
Avec ce réglage, chaque feedback arrive tout seul dans un tableau, et le rapport part par e-mail.

Compte : environ 10 minutes, sur ordinateur.

## 1. Créer le tableau
1. Ouvrir [sheets.new](https://sheets.new) avec le compte Google qui doit recevoir les e-mails.
2. Le nommer, par exemple « Xué feedbacks ».

## 2. Coller le script
1. Dans le tableau : **Extensions** › **Apps Script**.
2. Effacer le contenu de `Code.gs`, puis coller tout le fichier `apps-script/Code.gs` de ce dépôt.
3. Cliquer sur l'icône disquette pour enregistrer.

## 3. Publier le script
1. En haut à droite : **Déployer** › **Nouveau déploiement**.
2. Roue dentée › **Application Web**.
3. **Exécuter en tant que** : Moi. **Qui a accès** : Tout le monde.
4. **Déployer**, puis **Autoriser l'accès** et choisir son compte.
   Google affiche « Google n'a pas validé cette application » : cliquer sur **Paramètres avancés**,
   puis **Accéder à … (non sécurisé)**. C'est normal pour un script personnel.
5. Copier l'**URL de l'application Web** (elle se termine par `/exec`).

## 4. Brancher l'app
Donner cette URL à Claude, ou la coller dans `src/config.ts` :

```ts
export const FEEDBACK_URL = 'https://script.google.com/macros/s/…/exec'
```

L'URL n'est pas secrète : elle permet seulement d'ajouter des lignes (100 par jour au plus)
et de déclencher le rapport (5 par jour au plus). Elle ne permet pas de lire le tableau.

## Au quotidien
- Une ligne par feedback. La colonne **contexte** contient tout ce que l'app a noté.
- Écrire **corrigé** ou **ignoré** dans la colonne **statut** : le feedback ne sera plus dans les rapports.
- Le rapport est envoyé à l'adresse du compte Google qui a publié le script.

## Si le script change
Après avoir recollé une nouvelle version : **Déployer** › **Gérer les déploiements** › crayon ›
Version : **Nouvelle version** › **Déployer**. L'URL reste la même.
