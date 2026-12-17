// Réglages de l'app que l'on peut changer sans toucher au reste du code.

/**
 * Adresse du script Google qui reçoit les feedbacks (voir apps-script/LISEZMOI.md).
 * Vide : les feedbacks restent sur le téléphone et le rapport part par le menu Partager.
 * Cette adresse n'est pas secrète : elle permet seulement d'ajouter des lignes au tableau.
 */
export const FEEDBACK_URL =
  'https://script.google.com/macros/s/AKfycbzBKDo8UpqQs-tNuJdC3SyGi_5NgqbKPvuSAlVjyCOphGjtc457g_M7NoE0pdPscd8AtQ/exec'

/**
 * Laissez-passer Azure pour noter la prononciation (10 minutes), donné par le même script Google.
 * En local (npm run dev), il vient de azure.env (voir vite.config.ts). La clé n'est jamais dans l'app.
 */
export const JETON_URL = import.meta.env.DEV ? '/__jeton' : FEEDBACK_URL ? `${FEEDBACK_URL}?action=jeton` : ''
