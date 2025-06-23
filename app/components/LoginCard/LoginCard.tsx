// 'use client';

// import { useState } from 'react';
// import Link from 'next/link';

// export const LoginCard = () => {
//   const [loading, setLoading] = useState(false);

//   const handleLogin = () => {
//     setLoading(true);
//     setTimeout(() => {
//       setLoading(false);
//       console.log('Iniciando sesión...');
//     }, 1000);
//   };

//   return (
//     <div className="z-10 bg-white rounded-lg shadow-lg p-4 sm:p-6 md:p-8 max-w-md w-full mx-auto">
//       <div className="flex flex-col sm:flex-row items-center sm:items-start mb-6">
//         <div className="flex flex-col items-center mb-4 sm:mb-0">
//           <div className="flex">
//             <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-red-500"></div>
//             <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-blue-600 -ml-2"></div>
//           </div>
//           <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-green-500 -mt-2"></div>
//         </div>
//         <div className="ml-0 sm:ml-4 text-center sm:text-left">
//           <h1 className="text-xl sm:text-2xl font-bold text-gray-800">
//             Bienvenid@ a<br className="hidden xs:block sm:block" /> Campus PLAi
//           </h1>
//           <p className="text-sm sm:text-base text-gray-500 mt-2">
//             Para acceder al contenido es necesario identificarse.
//           </p>
//         </div>
//       </div>

//       <div className="mb-6">
//         <div className="rounded-full bg-blue-600 py-2 sm:py-3 px-4 flex justify-center overflow-hidden">
//           <div className="h-8 sm:h-12 w-24 sm:w-32 bg-blue-300 rounded"></div>
//         </div>
//       </div>

//       <div>
//         <button
//           onClick={handleLogin}
//           className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm sm:text-base py-2 px-4 rounded-md transition-colors"
//           disabled={loading}
//         >
//           {loading ? 'Cargando...' : 'Iniciar sesión'}
//         </button>
//       </div>
//     </div>
//   );
// };

'use client';

import LoginButton from '../LoginButton';

export const LoginCard = () => {
  return (
    <div className="z-10 bg-white rounded-lg shadow-lg p-4 sm:p-6 md:p-8 max-w-md w-full mx-auto">
      {/* ... resto del código existente ... */}
      <div>
        <LoginButton/>
      </div>
    </div>
  );
};