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

## 5. Noter la prononciation avec Azure (facultatif)
Le même script donne à l'app un laissez-passer Azure de 10 minutes. La clé reste dans le script :
elle n'est jamais dans le code ni dans l'app.
1. Dans Apps Script, à gauche : **Paramètres du projet** (roue dentée).
2. En bas, **Propriétés du script** › **Ajouter une propriété de script** :
   - `AZURE_SPEECH_KEY` : la clé Azure (la même que dans `azure.env`) ;
   - `AZURE_SPEECH_REGION` : `francecentral`.
3. **Enregistrer les propriétés du script**.
4. Recoller `Code.gs` s'il a changé, puis redéployer (voir « Si le script change » plus bas).
   Google redemande l'autorisation : le script appelle maintenant Azure (« se connecter à un service externe »).
5. Autoriser l'appel à Azure. Google ne le demande pas toujours seul : d'abord, **Paramètres du projet** ›
   cocher **Afficher le fichier manifeste "appsscript.json"**, puis remplacer ce fichier par `apps-script/appsscript.json`
   (la liste des droits du script). Ensuite, en haut de l'éditeur, choisir la fonction **tester**, puis **Exécuter**.
   Si l'écran d'autorisation montre des cases, les cocher toutes.
   Accepter l'autorisation (« Paramètres avancés » › « Accéder à … »). Le journal doit afficher `ok: true`.
6. Redéployer une nouvelle version, puis vérifier : l'adresse du script suivie de `?action=jeton` doit afficher `{"ok":true,…}`.

Sans ce réglage, l'app marche quand même : l'oral passe par la reconnaissance du téléphone.
Au plus 500 laissez-passer par jour. L'enregistrement de la voix part chez Microsoft (Azure) pour être noté.

## 6. Sauvegardes en ligne
Rien à régler : l'onglet **Sauvegardes** se crée tout seul au premier envoi. Une ligne par téléphone,
remplacée à chaque sauvegarde : le code du téléphone, la date, la taille, puis les données en morceaux
(entourés de « x »). Ne rien modifier à la main dans cet onglet : une sauvegarde changée ne se relit plus.
Le code s'affiche dans les Réglages de l'app, partie « Sauvegarde ». Il sert à tout récupérer sur un autre téléphone.

## Au quotidien
- Une ligne par feedback. La colonne **contexte** contient tout ce que l'app a noté.
- Écrire **corrigé** ou **ignoré** dans la colonne **statut** : le feedback ne sera plus dans les rapports.
- Le rapport est envoyé à l'adresse du compte Google qui a publié le script.

## Si le script change
Après avoir recollé une nouvelle version : **Déployer** › **Gérer les déploiements** › crayon ›
Version : **Nouvelle version** › **Déployer**. L'URL reste la même.
