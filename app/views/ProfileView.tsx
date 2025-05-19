// 'use client';

// export default function ProfileView() {
//   return (
//     <div className="h-full flex flex-col">
//       {/* Header con breadcrumb */}
//       <div className="bg-gray-100 p-6">
//         <h1 className="text-2xl font-semibold text-gray-800">Campus</h1>
//         <div className="text-sm text-gray-500">Campus &gt; Inicio</div>
//       </div>

//       {/* Contenido principal */}
//       <div className="flex-1 p-6 bg-white m-6 rounded-lg shadow">
//         <h2 className="text-xl font-semibold">Bienvenido a tu Campus</h2>
//         <p className="mt-4">
//           Aquí podrás acceder a toda la información relacionada con tu perfil y actividades en la plataforma.
//         </p>
//       </div>
//     </div>
//   );
// }

'use client';

export default function ProfileView() {
  return (
    <div className="p-6">
      {/* Header con breadcrumb */}
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-800">Campus</h1>
        <div className="text-sm text-gray-500">Campus &gt; Inicio</div>
      </div>

      {/* Contenido principal */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-xl font-semibold">Bienvenido a tu Campus</h2>
        <p className="mt-4">
          Aquí podrás acceder a toda la información relacionada con tu perfil y actividades en la plataforma.
        </p>
      </div>
    </div>
  );
}