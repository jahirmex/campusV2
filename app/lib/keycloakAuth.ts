// lib/keycloakAuth.ts
import { signIn, signOut } from "next-auth/react";

/**
 * Servicio para manejar la autenticación con Keycloak
 */
export const KeycloakAuthService = {
  /**
   * Inicia sesión usando el proveedor de Keycloak
   */
  login: () => {
    return signIn('keycloak');
  },

  /**
   * Cierra sesión tanto en Keycloak como en NextAuth
   * @param session La sesión actual con los tokens necesarios
   */
  logout: async (session: { idToken?: string }) => {
    try {
      // Configuración de Keycloak
      const KEYCLOAK_URL = process.env.NEXT_PUBLIC_KEYCLOAK_URL;
      const KEYCLOAK_REALM = process.env.NEXT_PUBLIC_KEYCLOAK_REALM;
      const KEYCLOAK_LOGOUT_URL = `${KEYCLOAK_URL}/realms/${KEYCLOAK_REALM}/protocol/openid-connect/logout`;

      // Obtener información para el logout
      const idToken = session?.idToken as string;
      const clientId = process.env.NEXT_PUBLIC_KEYCLOAK_CLIENT_ID;
      const clientSecret = process.env.NEXT_PUBLIC_KEYCLOAK_CLIENT_SECRET;

      // Verificar que tengamos todos los datos necesarios
      if (!idToken || !clientId) {
        throw new Error('Missing tokens for logout');
      }

      // Preparar datos para el logout
      const logoutData = new URLSearchParams({
        id_token_hint: idToken,
        post_logout_redirect_uri: window.location.origin,
        client_id: clientId,
      });

      // Si hay un secreto de cliente, añadirlo correctamente
      if (clientSecret) {
        logoutData.append('client_secret', clientSecret);
      }

      // Realizar solicitud POST de logout
      const logoutResponse = await fetch(KEYCLOAK_LOGOUT_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: logoutData,
      });

      // Verificar la respuesta del logout
      if (!logoutResponse.ok) {
        console.error('Keycloak logout failed', await logoutResponse.text());
      }
    } catch (error) {
      console.error('Keycloak logout error:', error);
    } finally {
      // Siempre cerrar la sesión de NextAuth, incluso si falla el logout de Keycloak
      return signOut({ 
        redirect: true,
        callbackUrl: '/' 
      });
    }
  }
};