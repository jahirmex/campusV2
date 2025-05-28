// 'use client';

// export default function SpacesView() {
//   const spaces = [
//     { name: 'Auditorio Principal', location: 'Planta Baja', capacity: 200 },
//     { name: 'Sala de Conferencias A', location: 'Primer Piso', capacity: 50 },
//     { name: 'Laboratorio de Innovación', location: 'Segundo Piso', capacity: 30 },
//     { name: 'Área de Coworking', location: 'Tercer Piso', capacity: 80 },
//     { name: 'Sala de Proyectos', location: 'Cuarto Piso', capacity: 20 }
//   ];

//   return (
//     <div className="h-full flex flex-col">
//       {/* Header con breadcrumb */}
//       <div className="bg-gray-100 p-6">
//         <h1 className="text-2xl font-semibold text-gray-800">Espacios físicos</h1>
//        </div>

//       {/* Contenido principal */}
//       <div className="flex-1 p-6 bg-white m-6 rounded-lg shadow">
//         <h2 className="text-xl font-semibold mb-6">Espacios disponibles</h2>
        
//         <div className="overflow-x-auto">
//           <table className="w-full">
//             <thead>
//               <tr className="bg-gray-50">
//                 <th className="px-4 py-3 text-left text-gray-600">Nombre del espacio</th>
//                 <th className="px-4 py-3 text-left text-gray-600">Ubicación</th>
//                 <th className="px-4 py-3 text-left text-gray-600">Capacidad</th>
//                 <th className="px-4 py-3 text-left text-gray-600">Acciones</th>
//               </tr>
//             </thead>
//             <tbody>
//               {spaces.map((space, index) => (
//                 <tr key={index} className="border-t border-gray-200">
//                   <td className="px-4 py-3">{space.name}</td>
//                   <td className="px-4 py-3">{space.location}</td>
//                   <td className="px-4 py-3">{space.capacity} personas</td>
//                   <td className="px-4 py-3">
//                     <button className="bg-blue-600 text-white px-3 py-1 rounded text-sm">
//                       Reservar
//                     </button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// }

'use client';

function SpaceItem({ space, index }) {
  return (
    <>
      {/* Vista de escritorio - tabla */}
      <tr className="hidden md:table-row hover:bg-gray-50">
        <td className="px-4 lg:px-6 py-4 whitespace-nowrap">
          <div className="text-sm font-medium text-gray-900">{space.name}</div>
        </td>
        <td className="px-4 lg:px-6 py-4 whitespace-nowrap text-sm text-gray-500">
          {space.location}
        </td>
        <td className="px-4 lg:px-6 py-4 whitespace-nowrap text-sm text-gray-500">
          {space.capacity} personas
        </td>
        <td className="px-4 lg:px-6 py-4 whitespace-nowrap">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-sm transition-colors">
            Reservar
          </button>
        </td>
      </tr>

      {/* Vista móvil - cards */}
      <tr className="md:hidden">
        <td colSpan="4" className="p-0">
          <div className="p-4 border-b border-gray-200 hover:bg-gray-50">
            <div className="space-y-3">
              <div className="font-medium text-gray-900">{space.name}</div>
              <div className="space-y-1">
                <div className="text-sm text-gray-500">
                  <span className="font-medium">Ubicación:</span> {space.location}
                </div>
                <div className="text-sm text-gray-500">
                  <span className="font-medium">Capacidad:</span> {space.capacity} personas
                </div>
              </div>
              <div className="pt-2">
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm transition-colors w-full sm:w-auto">
                  Reservar
                </button>
              </div>
            </div>
          </div>
        </td>
      </tr>
    </>
  );
}

export default function SpacesView() {
  const spaces = [
    { name: 'Auditorio Principal', location: 'Planta Baja', capacity: 200 },
    { name: 'Sala de Conferencias A', location: 'Primer Piso', capacity: 50 },
    { name: 'Laboratorio de Innovación', location: 'Segundo Piso', capacity: 30 },
    { name: 'Área de Coworking', location: 'Tercer Piso', capacity: 80 },
    { name: 'Sala de Proyectos', location: 'Cuarto Piso', capacity: 20 }
  ];

  return (
    <div className="h-full flex flex-col">
      {/* Header con breadcrumb - Responsivo */}
      <div className="bg-gray-100 p-4 sm:p-6">
        <h1 className="text-xl sm:text-2xl font-semibold text-gray-800">Espacios físicos</h1>
      </div>

      {/* Contenido principal - Responsivo */}
      <div className="flex-1 p-4 sm:p-6">
        <div className="bg-white rounded-lg shadow overflow-hidden">
          {/* Header del contenido */}
          <div className="px-4 sm:px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg sm:text-xl font-semibold text-gray-900">Espacios disponibles</h2>
          </div>
          
          {/* Tabla responsiva */}
          <div className="overflow-x-auto">
            <table className="w-full">
              {/* Header solo visible en desktop */}
              <thead className="bg-gray-50 hidden md:table-header-group">
                <tr>
                  <th className="px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Nombre del espacio
                  </th>
                  <th className="px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Ubicación
                  </th>
                  <th className="px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Capacidad
                  </th>
                  <th className="px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Acciones
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200 md:divide-y-0">
                {spaces.map((space, index) => (
                  <SpaceItem key={index} space={space} index={index} />
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}