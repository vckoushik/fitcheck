// Auth0 Configuration
export const auth0Config = {
  domain: import.meta.env.VITE_AUTH0_DOMAIN || "",
  clientId: import.meta.env.VITE_AUTH0_CLIENT_ID || "",
  redirectUri: import.meta.env.VITE_AUTH0_REDIRECT_URI || window.location.origin,
};
