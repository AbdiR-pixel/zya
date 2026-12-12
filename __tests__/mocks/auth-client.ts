/** Client d'auth factice pour Jest : pas de serveur, pas de session. */
export const API_URL = '';
export const accountsEnabled = false;
export const authClient = {
  getCookie: async () => '',
  useSession: () => ({ data: null, isPending: false }),
};
