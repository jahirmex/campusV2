// 'use client';

// import { useEffect, useState } from 'react';
// import { useRouter } from 'next/navigation';
// import Dashboard from '../components/Dashboard/Dashboard';
// import {Header} from '../components/Header/Header'

// export default function DashboardPage() {
//   const router = useRouter();
//   const [isLoading, setIsLoading] = useState(true);
//   const [isAuthenticated, setIsAuthenticated] = useState(false);

//   // Simulación de verificación de autenticación
//   useEffect(() => {
//     // Aquí puedes implementar tu lógica real de autenticación usando next-auth
//     // Por ahora, simulamos que el usuario está autenticado después de 1 segundo
//     const checkAuth = setTimeout(() => {
//       const authenticated = true; // Simular autenticación exitosa
//       setIsAuthenticated(authenticated);
//       setIsLoading(false);
      
//       if (!authenticated) {
//         router.push('/login'); // Redirigir al login si no está autenticado
//       }
//     }, 1000);
    
//     return () => clearTimeout(checkAuth);
//   }, [router]);

//   if (isLoading) {
//     return (
//       <div className="h-screen flex items-center justify-center">
//         <div className="text-center">
//           <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
//           <p className="mt-4 text-gray-600">Cargando...</p>
//         </div>
//       </div>
//     );
//   }

//   return isAuthenticated ? <Dashboard /> : null;
// }

'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import Dashboard from '../components/Dashboard/Dashboard';

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.replace('/');
    }
  }, [status, router]);

  if (status === 'loading') {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-gray-600">Cargando...</p>
        </div>
      </div>
    );
  }

  if (!session) {
    return null;
  }

  return <Dashboard />;
}