// Typage minimal pour les variables d'env injectées au build par @ngx-env/builder.
// (évite de dépendre de @types/node juste pour process.env)
declare const process: {
  env: {
    NG_APP_API_URL: string;
    [key: string]: string | undefined;
  };
};
