import React, { useState, useEffect } from 'react';
import { MapPin, Users, Clock, Monitor, ChevronLeft, ChevronRight } from 'lucide-react';
import Image from 'next/image';

// Interfaz para tipar los espacios
interface Space {
  id: number;
  name: string;
  description: string;
  capacity: number;
  schedule: string;
  theme: string;
  icon: React.ReactNode;
  imageUrl?: string;
  type?: string;
  equipamiento?: string[];
}

// Componente individual de tarjeta de espacio físico
interface SpaceCardProps {
  space: Space;
  onViewDetails: (space: Space) => void;
}
const SpaceCard: React.FC<SpaceCardProps> = ({ space, onViewDetails }) => {
  const getBackgroundGradient = (theme: string) => {
    const gradients: Record<string, string> = {
      purple: 'bg-gradient-to-br from-purple-600 to-pink-600',
      blue: 'bg-gradient-to-br from-blue-800 to-blue-900',
      dark: 'bg-gradient-to-br from-gray-800 to-gray-900',
      green: 'bg-gradient-to-br from-green-600 to-green-700',
      lightBlue: 'bg-gradient-to-br from-blue-400 to-blue-500',
      orange: 'bg-gradient-to-br from-orange-500 to-orange-600',
      teal: 'bg-gradient-to-br from-teal-500 to-teal-600',
      cyan: 'bg-gradient-to-br from-cyan-400 to-cyan-500',
      red: 'bg-gradient-to-br from-red-500 to-red-600'
    };
    return gradients[theme] || 'bg-gradient-to-br from-gray-600 to-gray-700';
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      {/* Imagen del espacio */}
      <div className={`h-40 ${getBackgroundGradient(space.theme)} flex items-center justify-center relative`}>
        <div className="text-white">
        </div>
        {space.imageUrl && (
          <Image 
            src={space.imageUrl} 
            alt={space.name}
            layout="fill"
            objectFit="cover"
          />
        )}
      </div>
      {/* Contenido de la tarjeta */}
      <div className="p-4">
        <div className="mb-3">
          <h3 className="text-lg font-semibold text-gray-800 mt-1">
            {space.name}
          </h3>
          <p className="text-sm text-gray-600 mt-1 line-clamp-4">
            {space.description}
          </p>
        </div>
        {/* Información básica */}
        <div className="space-y-2 mb-4">
          <div className="flex items-center text-sm text-gray-600">
            <Users className="w-4 h-4 mr-2 text-blue-500" />
            <span>Capacidad: {space.capacity} personas</span>
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <Clock className="w-4 h-4 mr-2 text-green-500" />
            <span>{space.schedule}</span>
          </div>
        </div>
        {/* Botón de acción */}
        <div className="flex gap-2">
          <button
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium py-2 px-4 rounded transition-colors duration-200"
            onClick={() => onViewDetails(space)}
          >
            Ver más
          </button>
        </div>
      </div>
    </div>
  );
};

// Componente de paginación (igual que el original)
type PaginationProps = {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  itemsPerPage: number;
  totalItems: number;
};
const Pagination = ({ currentPage, totalPages, onPageChange, itemsPerPage, totalItems }: PaginationProps) => {
  const getVisiblePages = () => {
    const delta = 2;
    const range = [];
    const rangeWithDots = [];

    for (let i = Math.max(2, currentPage - delta);
         i <= Math.min(totalPages - 1, currentPage + delta);
         i++) {
      range.push(i);
    }

    if (currentPage - delta > 2) {
      rangeWithDots.push(1, '...');
    } else {
      rangeWithDots.push(1);
    }

    rangeWithDots.push(...range);

    if (currentPage + delta < totalPages - 1) {
      rangeWithDots.push('...', totalPages);
    } else if (totalPages > 1) {
      rangeWithDots.push(totalPages);
    }

    return rangeWithDots;
  };

  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-8">
      <div className="text-sm text-gray-500">
        Mostrando {startItem} a {endItem} de {totalItems} espacios
      </div>

      <div className="flex items-center space-x-1">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className={`flex items-center px-3 py-2 text-sm font-medium rounded-md ${
            currentPage === 1
              ? 'text-gray-400 cursor-not-allowed'
              : 'text-blue-600 hover:text-blue-800 hover:bg-blue-50'
          }`}
        >
          <ChevronLeft className="w-4 h-4 mr-1" />
          Anterior
        </button>

        <div className="flex items-center space-x-1">
          {getVisiblePages().map((page, index) => (
            <React.Fragment key={index}>
              {page === '...' ? (
                <span className="px-3 py-2 text-sm text-gray-400">...</span>
              ) : (
                <button
                  onClick={() => typeof page === 'number' && onPageChange(page)}
                  className={`px-3 py-2 text-sm font-medium rounded-md ${
                    currentPage === page
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-700 hover:text-blue-600 hover:bg-blue-50'
                  }`}
                >
                  {page}
                </button>
              )}
            </React.Fragment>
          ))}
        </div>

        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className={`flex items-center px-3 py-2 text-sm font-medium rounded-md ${
            currentPage === totalPages
              ? 'text-gray-400 cursor-not-allowed'
              : 'text-blue-600 hover:text-blue-800 hover:bg-blue-50'
          }`}
        >
          Siguiente
          <ChevronRight className="w-4 h-4 ml-1" />
        </button>
      </div>
    </div>
  );
};

// Componente principal del grid de espacios físicos
const SpacesGrid = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(8);
  // const [filterType, setFilterType] = useState('todos');
  const [filterType ] = useState('todos');
  const [spaces, setSpaces] = useState<Space[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedSpace, setSelectedSpace] = useState<Space | null>(null);

  useEffect(() => {
    const fetchSpaces = async () => {
      setLoading(true);
      try {
        const API_URL = process.env.NEXT_PUBLIC_ADMINPLAI_URL;
        const API_TOKEN = process.env.NEXT_PUBLIC_ADMINPLAI_TOKEN;
        const res = await fetch(`${API_URL}/items/Espacios_Fisicos?fields=*,Imagen_Espacio.filename_disk`, {
          headers: { 'Authorization': `Bearer ${API_TOKEN}` }
        });
        const data = await res.json();
        // Definir tipo para los items de la API
        interface ApiSpaceItem {
          id: number;
          Nombre: string;
          Descripcion: string;
          Capacidad: number;
          Horario: string;
          Tema?: string;
          Imagen_Espacio?: { filename_disk?: string };
          Tipo?: string;
          Equipamiento?: string[];
        }
        // Mapear los datos para que sean compatibles con SpaceCard
        const mapped = (data.data || []).map((item: ApiSpaceItem) => ({
          id: item.id,
          name: item.Nombre,
          description: item.Descripcion,
          capacity: item.Capacidad,
          schedule: item.Horario,
          theme: item.Tema || 'blue',
          icon: <Monitor className="w-12 h-12" />, // Puedes mejorar esto si tienes info de icono
          imageUrl: item.Imagen_Espacio?.filename_disk
            ? `${API_URL}/assets/${item.Imagen_Espacio.filename_disk}`
            : undefined,
          type: item.Tipo || undefined,
          equipamiento: item.Equipamiento || [],
        }));
        setSpaces(mapped);
      } catch {
        setSpaces([]);
      } finally {
        setLoading(false);
      }
    };
    fetchSpaces();
  }, []);

  // Filtros
  // const spaceTypes = ['todos', ...new Set(spaces.map(space => space.type).filter(Boolean))];

  const filteredSpaces = spaces.filter(space => {
    const typeMatch = filterType === 'todos' || space.type === filterType;
    return typeMatch;
  });

  // Cálculos de paginación
  const totalPages = Math.ceil(filteredSpaces.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentSpaces = filteredSpaces.slice(startIndex, endIndex);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleItemsPerPageChange = (newItemsPerPage: number) => {
    setItemsPerPage(newItemsPerPage);
    setCurrentPage(1);
  };

  // const handleFilterChange = () => {
  //   setCurrentPage(1);
  // };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header con controles */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8 gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-800 mb-2">Espacios Físicos</h1>
            <p className="text-gray-600">Espacios fisicos en las instalaciones PLAi</p>
          </div>
          {/* Controles y filtros */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            {/* Filtros */}
            {/* <div className="flex items-center space-x-2">
              <label className="text-sm text-gray-600">Tipo:</label>
              <select
                value={filterType}
                onChange={(e) => {
                  setFilterType(e.target.value);
                  handleFilterChange();
                }}
                className="border border-gray-300 rounded px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {spaceTypes.map(type => (
                  <option key={type} value={type}>
                    {type === 'todos' ? 'Todos los tipos' : type}
                  </option>
                ))}
              </select>
            </div> */}
            {/* Selector de elementos por página */}
            <div className="flex items-center space-x-2">
              <label htmlFor="itemsPerPage" className="text-sm text-gray-600">
                Mostrar:
              </label>
              <select
                id="itemsPerPage"
                value={itemsPerPage}
                onChange={(e) => handleItemsPerPageChange(Number(e.target.value))}
                className="border border-gray-300 rounded px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value={8}>8 por página</option>
                <option value={12}>12 por página</option>
                <option value={16}>16 por página</option>
              </select>
            </div>
          </div>
        </div>
        {/* Grid de espacios */}
        {loading ? (
          <div className="text-center py-12 text-gray-500">Cargando espacios...</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 ">
            {currentSpaces.map((space) => (
              <SpaceCard key={space.id} space={space} onViewDetails={setSelectedSpace} />
            ))}
          </div>
        )}
        {/* Modal de detalles del espacio */}
        {selectedSpace && (
          <>
            {/* Overlay blur solo en pantallas grandes */}
            <div className="hidden lg:block fixed inset-0 z-40 backdrop-blur-sm transition-all duration-300" aria-hidden="true"></div>
            <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
              <div className="bg-white rounded-lg shadow-2xl max-w-lg w-full p-6 relative animate-fade-in pointer-events-auto">
                <button
                  className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
                  onClick={() => setSelectedSpace(null)}
                  aria-label="Cerrar"
                >
                  <span aria-hidden className='text-2xl'>×</span>
                </button>
                <div className="mb-4">
                  <h2 className="text-2xl font-bold text-gray-800 mb-2">{selectedSpace.name}</h2>
                  {selectedSpace.imageUrl && (
                    <div className="w-full h-48 mb-4 relative rounded-lg overflow-hidden">
                      <Image src={selectedSpace.imageUrl} alt={selectedSpace.name} layout="fill" objectFit="cover" />
                    </div>
                  )}
                  <p className="text-gray-700 mb-2"><span className="font-semibold">Descripción:</span> {selectedSpace.description}</p>
                  <p className="text-gray-700 mb-2"><span className="font-semibold">Capacidad:</span> {selectedSpace.capacity} personas</p>
                  <p className="text-gray-700 mb-2"><span className="font-semibold">Horario:</span> {selectedSpace.schedule}</p>
                  {selectedSpace.type && <p className="text-gray-700 mb-2"><span className="font-semibold">Tipo:</span> {selectedSpace.type}</p>}
                  {selectedSpace.equipamiento && selectedSpace.equipamiento.length > 0 && (
                    <div className="text-gray-700 mb-2">
                      <span className="font-semibold">Equipamiento:</span>
                      <ul className="list-disc list-inside mt-1">
                        {selectedSpace.equipamiento.map((eq, idx) => (
                          <li key={idx}>{eq}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {/* Botón Reservar */}
                  <div className="mt-6 flex justify-end">
                    <a
                      href="https://docs.google.com/forms/d/e/1FAIpQLSdp3kWY3eIRJzwcw2GAUsaZukqW3pT9m3K2XvyNGOqZW23U9Q/viewform"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded transition-colors duration-200 shadow"
                    >
                      Reservar
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
        {/* Mensaje cuando no hay resultados */}
        {!loading && filteredSpaces.length === 0 && (
          <div className="text-center py-12">
            <MapPin className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No se encontraron espacios</h3>
            <p className="text-gray-500">Intenta ajustar los filtros para ver más resultados.</p>
          </div>
        )}
        {/* Paginación */}
        {!loading && filteredSpaces.length > 0 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
            itemsPerPage={itemsPerPage}
            totalItems={filteredSpaces.length}
          />
        )}
      </div>
    </div>
  );
};

export default SpacesGrid;