import NextAuth from "next-auth";
import KeycloakProvider from "next-auth/providers/keycloak";

export const authOptions = {
  providers: [
    KeycloakProvider({
      clientId: process.env.NEXT_PUBLIC_KEYCLOAK_CLIENT_ID!,
      clientSecret: process.env.NEXT_PUBLIC_KEYCLOAK_CLIENT_SECRET!,
      issuer: process.env.NEXT_PUBLIC_KEYCLOAK_ISSUER,
      
      // Solicitar scopes adicionales para obtener más información
      authorization: { 
        params: { 
          scope: "openid profile email" 
        } 
      },
    }),
  ],
  callbacks: {

    async redirect({ url, baseUrl }: { url: string; baseUrl: string }) {
      return baseUrl;
    },
    // Modificamos el callback de JWT para guardar todos los tokens
    async jwt({ token, account, user }: { token: any; account?: any; user?: any }) {
      // Si es un nuevo inicio de sesión, guardar todos los tokens
      if (account) {
        return {
          ...token,
          accessToken: account.access_token,
          idToken: account.id_token,
          refreshToken: account.refresh_token,
          expiresAt: account.expires_at,
        };
      }

      // Verificar si el token ha expirado y necesita renovación
      // Esta lógica dependerá de tu implementación específica de refresco de token
      return token;
    },

    // Pasar los tokens a la sesión
    async session({ session, token }: { session: any; token: any }) {
      // Añadir tokens a la sesión
      session.accessToken = token.accessToken;
      session.idToken = token.idToken;
      session.refreshToken = token.refreshToken;
      
      return session;
    },
  },
  
  // Configuraciones adicionales para manejar tokens
  events: {
    async signOut(message: any) {
      console.log('Logout event', message);
    },
  },
  
  // Habilitar debug en desarrollo
  debug: process.env.NODE_ENV === 'production',
  
  // Configuración de secreto
  secret: process.env.NEXTAUTH_SECRET,
};

export const GET = NextAuth(authOptions);
export const POST = NextAuth(authOptions);
