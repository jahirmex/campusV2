import React, { useState } from 'react';
import { MapPin, Users, Clock, Wifi, Monitor, Mic, ChevronLeft, ChevronRight, Calendar, Settings } from 'lucide-react';

// Componente individual de tarjeta de espacio físico
const SpaceCard = ({ space }) => {
  const getAvailabilityColor = (status) => {
    switch (status) {
      case 'disponible': return 'bg-green-400';
      case 'ocupado': return 'bg-red-400';
      case 'mantenimiento': return 'bg-yellow-400';
      default: return 'bg-gray-400';
    }
  };

  const getAvailabilityText = (status) => {
    switch (status) {
      case 'disponible': return 'Disponible';
      case 'ocupado': return 'Ocupado';
      case 'mantenimiento': return 'Mantenimiento';
      default: return 'No disponible';
    }
  };

  const getBackgroundGradient = (theme) => {
    const gradients = {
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
          {space.icon}
        </div>
        {space.imageUrl && (
          <img 
            src={space.imageUrl} 
            alt={space.name}
            className="w-full h-full object-cover"
          />
        )}
        {/* Badge de disponibilidad */}
        <div className="absolute top-3 right-3">
          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium text-white ${getAvailabilityColor(space.availability)}`}>
            {getAvailabilityText(space.availability)}
          </span>
        </div>
      </div>
      
      {/* Contenido de la tarjeta */}
      <div className="p-4">
        <div className="mb-3">
          <span className="text-xs text-gray-500 uppercase tracking-wide font-medium">
            {space.type}
          </span>
          <h3 className="text-lg font-semibold text-gray-800 mt-1">
            {space.name}
          </h3>
          <p className="text-sm text-gray-600 mt-1 line-clamp-2">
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
          <div className="flex items-center text-sm text-gray-600">
            <MapPin className="w-4 h-4 mr-2 text-red-500" />
            <span>{space.location}</span>
          </div>
        </div>

        {/* Equipamiento destacado */}
        {space.featuredEquipment && space.featuredEquipment.length > 0 && (
          <div className="mb-4">
            <h4 className="text-xs text-gray-500 uppercase tracking-wide font-medium mb-2">
              Equipamiento destacado
            </h4>
            <div className="flex flex-wrap gap-1">
              {space.featuredEquipment.slice(0, 3).map((equipment, index) => (
                <span key={index} className="inline-flex items-center px-2 py-1 rounded text-xs bg-blue-100 text-blue-800">
                  {equipment}
                </span>
              ))}
              {space.featuredEquipment.length > 3 && (
                <span className="inline-flex items-center px-2 py-1 rounded text-xs bg-gray-100 text-gray-600">
                  +{space.featuredEquipment.length - 3} más
                </span>
              )}
            </div>
          </div>
        )}
        
        {/* Botones de acción */}
        <div className="flex gap-2">
          <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium py-2 px-4 rounded transition-colors duration-200">
            Reservar
          </button>
          <button className="px-3 py-2 border border-gray-300 hover:border-gray-400 text-gray-700 text-sm font-medium rounded transition-colors duration-200">
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

// Componente de paginación (igual que el original)
const Pagination = ({ currentPage, totalPages, onPageChange, itemsPerPage, totalItems }) => {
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
                  onClick={() => onPageChange(page)}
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
  const [filterType, setFilterType] = useState('todos');
  const [filterAvailability, setFilterAvailability] = useState('todos');

  const spaces = [
    {
      id: 1,
      name: "Auditorio Principal",
      type: "Auditorio",
      description: "Espacio de uso masivo que cuenta con equipo especializado de sonido, proyección, traducción simultánea y streaming.",
      capacity: 200,
      schedule: "Lunes a Viernes, 10:00 am - 08:00 pm",
      location: "Edificio A, Planta Baja",
      availability: "disponible",
      theme: "purple",
      icon: <Monitor className="w-12 h-12" />,
      featuredEquipment: ["3 Proyectores 5000 lumens", "Smart TV 75\"", "Cabina de sonido", "Micrófonos", "Rampa accesible"]
    },
    {
      id: 2,
      name: "Sala de Conferencias Norte",
      type: "Sala de Conferencias",
      description: "Sala equipada para reuniones ejecutivas y presentaciones corporativas con tecnología de videoconferencia.",
      capacity: 25,
      schedule: "Lunes a Viernes, 08:00 am - 10:00 pm",
      location: "Edificio B, Piso 3",
      availability: "ocupado",
      theme: "blue",
      icon: <Users className="w-12 h-12" />,
      featuredEquipment: ["Smart TV 65\"", "Sistema videoconferencia", "Mesa redonda", "Aire acondicionado"]
    },
    {
      id: 3,
      name: "Laboratorio de Innovación",
      type: "Laboratorio",
      description: "Espacio colaborativo para desarrollo de proyectos de innovación y prototipado rápido.",
      capacity: 15,
      schedule: "Lunes a Sábado, 09:00 am - 06:00 pm",
      location: "Edificio C, Piso 2",
      availability: "disponible",
      theme: "teal",
      icon: <Settings className="w-12 h-12" />,
      featuredEquipment: ["Impresora 3D", "Estación de soldadura", "Herramientas básicas", "Computadoras"]
    },
    {
      id: 4,
      name: "Aula Magna",
      type: "Aula",
      description: "Aula principal para clases magistrales y conferencias académicas con capacidad media.",
      capacity: 80,
      schedule: "Lunes a Viernes, 07:00 am - 09:00 pm",
      location: "Edificio A, Piso 2",
      availability: "disponible",
      theme: "green",
      icon: <Monitor className="w-12 h-12" />,
      featuredEquipment: ["Proyector HD", "Sistema de audio", "Pizarra inteligente", "Aire acondicionado"]
    },
    {
      id: 5,
      name: "Sala de Juntas Ejecutiva",
      type: "Sala de Juntas",
      description: "Sala privada para reuniones ejecutivas y toma de decisiones estratégicas.",
      capacity: 12,
      schedule: "Lunes a Viernes, 08:00 am - 08:00 pm",
      location: "Edificio B, Piso 5",
      availability: "mantenimiento",
      theme: "dark",
      icon: <Users className="w-12 h-12" />,
      featuredEquipment: ["Mesa ejecutiva", "Videoconferencia 4K", "Sistema audio premium", "Catering"]
    },
    {
      id: 6,
      name: "Espacio Coworking",
      type: "Coworking",
      description: "Área de trabajo colaborativo con espacios flexibles para equipos multidisciplinarios.",
      capacity: 30,
      schedule: "24/7 para miembros registrados",
      location: "Edificio C, Piso 1",
      availability: "disponible",
      theme: "orange",
      icon: <Wifi className="w-12 h-12" />,
      featuredEquipment: ["WiFi alta velocidad", "Estaciones móviles", "Café ilimitado", "Lockers"]
    },
    {
      id: 7,
      name: "Teatro Experimental",
      type: "Teatro",
      description: "Espacio cultural para presentaciones artísticas, obras de teatro y eventos culturales.",
      capacity: 150,
      schedule: "Martes a Domingo, 04:00 pm - 11:00 pm",
      location: "Edificio D, Planta Baja",
      availability: "disponible",
      theme: "red",
      icon: <Monitor className="w-12 h-12" />,
      featuredEquipment: ["Iluminación escénica", "Sistema de sonido profesional", "Escenario móvil", "Camerinos"]
    },
    {
      id: 8,
      name: "Biblioteca Digital",
      type: "Biblioteca",
      description: "Espacio de estudio silencioso con acceso a recursos digitales y físicos especializados.",
      capacity: 40,
      schedule: "Lunes a Viernes, 06:00 am - 12:00 am",
      location: "Edificio A, Piso 1",
      availability: "disponible",
      theme: "cyan",
      icon: <Monitor className="w-12 h-12" />,
      featuredEquipment: ["Computadoras", "Base de datos", "Cubículos privados", "Scanner profesional"]
    },
    {
      id: 9,
      name: "Gimnasio Corporativo",
      type: "Gimnasio",
      description: "Facilidad deportiva para bienestar y actividad física de colaboradores y visitantes.",
      capacity: 35,
      schedule: "Lunes a Viernes, 06:00 am - 10:00 pm",
      location: "Edificio E, Sótano",
      availability: "disponible",
      theme: "lightBlue",
      icon: <Users className="w-12 h-12" />,
      featuredEquipment: ["Equipos cardiovasculares", "Pesas libres", "Regaderas", "Lockers"]
    },
    {
      id: 10,
      name: "Terraza de Eventos",
      type: "Terraza",
      description: "Espacio al aire libre ideal para eventos sociales, networking y celebraciones corporativas.",
      capacity: 100,
      schedule: "Todos los días, 10:00 am - 11:00 pm",
      location: "Edificio B, Azotea",
      availability: "ocupado",
      theme: "green",
      icon: <MapPin className="w-12 h-12" />,
      featuredEquipment: ["Mobiliario exterior", "Iluminación ambiental", "Sistema de sonido", "Parrillas"]
    }
  ];

  // Filtros
  const spaceTypes = ['todos', ...new Set(spaces.map(space => space.type))];
  const availabilityOptions = ['todos', 'disponible', 'ocupado', 'mantenimiento'];

  const filteredSpaces = spaces.filter(space => {
    const typeMatch = filterType === 'todos' || space.type === filterType;
    const availabilityMatch = filterAvailability === 'todos' || space.availability === filterAvailability;
    return typeMatch && availabilityMatch;
  });

  // Cálculos de paginación
  const totalPages = Math.ceil(filteredSpaces.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentSpaces = filteredSpaces.slice(startIndex, endIndex);

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleItemsPerPageChange = (newItemsPerPage) => {
    setItemsPerPage(newItemsPerPage);
    setCurrentPage(1);
  };

  const handleFilterChange = () => {
    setCurrentPage(1);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header con controles */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8 gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-800 mb-2">Espacios Físicos</h1>
            <p className="text-gray-600">Reserva y gestiona los espacios disponibles</p>
          </div>
          
          {/* Controles y filtros */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            {/* Filtros */}
            <div className="flex items-center space-x-2">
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
            </div>

            <div className="flex items-center space-x-2">
              <label className="text-sm text-gray-600">Estado:</label>
              <select
                value={filterAvailability}
                onChange={(e) => {
                  setFilterAvailability(e.target.value);
                  handleFilterChange();
                }}
                className="border border-gray-300 rounded px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {availabilityOptions.map(option => (
                  <option key={option} value={option}>
                    {option === 'todos' ? 'Todos los estados' : 
                     option === 'disponible' ? 'Disponible' :
                     option === 'ocupado' ? 'Ocupado' : 'Mantenimiento'}
                  </option>
                ))}
              </select>
            </div>
            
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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 min-h-[600px]">
          {currentSpaces.map((space) => (
            <SpaceCard key={space.id} space={space} />
          ))}
        </div>
        
        {/* Mensaje cuando no hay resultados */}
        {filteredSpaces.length === 0 && (
          <div className="text-center py-12">
            <MapPin className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No se encontraron espacios</h3>
            <p className="text-gray-500">Intenta ajustar los filtros para ver más resultados.</p>
          </div>
        )}
        
        {/* Paginación */}
        {filteredSpaces.length > 0 && (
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