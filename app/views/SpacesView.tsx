'use client';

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
      {/* Header con breadcrumb */}
      <div className="bg-gray-100 p-6">
        <h1 className="text-2xl font-semibold text-gray-800">Espacios físicos</h1>
        <div className="text-sm text-gray-500">Espacios físicos &gt; Inicio</div>
      </div>

      {/* Contenido principal */}
      <div className="flex-1 p-6 bg-white m-6 rounded-lg shadow">
        <h2 className="text-xl font-semibold mb-6">Espacios disponibles</h2>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-4 py-3 text-left text-gray-600">Nombre del espacio</th>
                <th className="px-4 py-3 text-left text-gray-600">Ubicación</th>
                <th className="px-4 py-3 text-left text-gray-600">Capacidad</th>
                <th className="px-4 py-3 text-left text-gray-600">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {spaces.map((space, index) => (
                <tr key={index} className="border-t border-gray-200">
                  <td className="px-4 py-3">{space.name}</td>
                  <td className="px-4 py-3">{space.location}</td>
                  <td className="px-4 py-3">{space.capacity} personas</td>
                  <td className="px-4 py-3">
                    <button className="bg-blue-600 text-white px-3 py-1 rounded text-sm">
                      Reservar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}