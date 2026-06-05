// L'URL de l'API provient de la variable d'environnement NG_APP_API_URL,
// injectée AU BUILD par @ngx-env/builder (process.env.NG_APP_*).
// Le Dockerfile fournit cette valeur via un ARG -> ENV avant `ng build`.
// Aucune URL n'est hardcodée dans le code.
export const environment = {
  apiUrl: process.env['NG_APP_API_URL'] as string,
};
