'use client'; // Indica que este componente se renderizará en el cliente (Next.js 13+).

import React from 'react'; // Importa React para poder crear componentes funcionales.


// Lista de vacantes disponibles (simulación de datos estáticos)
const jobListings = [
  {
    id: 1, // ID único de la vacante
    company: 'Cisco', // Nombre de la empresa
    title: 'Test Technician', // Título del puesto
    location: 'Guadalajara, Jalisco, México', // Ubicación de la vacante
    posted: 'hace 4 días', // Fecha de publicación
    applicants: '29 personas han hecho clic en «Solicitar»', // Cantidad de interesados
    modality: 'Presencial', // Modalidad de trabajo
    skills: ['Equipo de ensayos', 'Osciloscopio', 'Multímetro', 'Soldadura'], // Habilidades requeridas
  },
  {
    id: 2,
    company: 'Cisco',
    title: 'Test Development Engineer',
    location: 'Guadalajara, Jalisco, México',
    posted: 'Publicado de nuevo hace 2 días',
    applicants: 'Más de 100 personas han hecho clic en «Solicitar»',
    modality: 'Presencial',
    skills: ['Desarrollo de pruebas', 'Ingeniería de pruebas', 'Python', 'LabVIEW'],
  },
  {
    id: 3,
    company: 'HP',
    title: 'Software Engineer',
    location: 'Ciudad de México, México',
    posted: 'hace 1 semana',
    applicants: '15 personas han hecho clic en «Solicitar»',
    modality: 'Híbrido',
    skills: ['Desarrollo de software', 'Java', 'Spring Boot', 'Bases de datos SQL'],
  },
  {
    id: 4,
    company: 'Google',
    title: 'Data Analyst',
    location: 'Monterrey, Nuevo León, México',
    posted: 'hace 3 días',
    applicants: '50 personas han hecho clic en «Solicitar»',
    modality: 'Remoto',
    skills: ['Análisis de datos', 'Python', 'SQL', 'Tableau'],
  },
];


// Componente principal que renderiza la vista de vacantes
export default function RedView() {
  return (
    // Contenedor principal con fondo claro y espaciado interno
    <div style={{ backgroundColor: '#f9f9fb' }} className="min-h-screen px-6 py-10">
      
      {/* Título principal */}
      <h1 className="text-3xl font-bold mb-6 text-left text-black">
        Vacantes sugeridas según tu perfil
      </h1>

      {/* Grid de tarjetas: 1 columna en móviles, 2 en pantallas medianas */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Recorre la lista de vacantes y renderiza una tarjeta por cada una */}
        {jobListings.map((job) => (
          <div 
            key={job.id} 
            className="bg-white rounded-lg shadow-md p-5 hover:shadow-lg transition"
          >
            
            {/* Encabezado de la tarjeta con nombre de empresa e íconos */}
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                {/* Logo de la empresa */}
                <img
                  src={
                    job.company === 'Cisco'
                      ? '/images/Cisco_White.png'
                      : job.company === 'HP'
                      ? '/images/hpemxlogo.webp'
                      : job.company === 'Google'
                      ? '/images/googlelogo.png'
                      : '/images/default_logo.png'
                  }
                  alt={job.company}
                  className="w-8 h-8"
                />
                {/* Nombre de la empresa */}
                <span className="text-base font-semibold text-gray-800">{job.company}</span>
              </div>

              {/* Íconos de acción (flecha y menú) */}
              <div className="flex items-center space-x-3 text-gray-500 text-sm">
                <i className="fa-solid fa-arrow-right cursor-pointer hover:text-gray-700"></i>
                <i className="fa-solid fa-ellipsis cursor-pointer hover:text-gray-700"></i>
              </div>
            </div>

            {/* Título del puesto */}
            <h2 className="text-lg font-semibold text-gray-800">{job.title}</h2>

            {/* Información de ubicación, fecha y postulantes */}
            <p className="text-sm text-gray-500 leading-tight mt-1">
              {job.location} · {job.posted} · {job.applicants}
            </p>

            {/* Modalidad de trabajo (con icono de maletín) */}
            <p className="mt-2 text-sm font-medium text-gray-700">
              <span className="inline-flex items-center bg-blue-100 text-blue-800 px-2 py-1 rounded mr-2">
                <i className="fa-solid fa-briefcase mr-1"></i>
                {job.modality}
              </span>
            </p>

            {/* Lista resumida de habilidades */}
            <p className="mt-3 text-sm text-gray-600 flex items-center">
              <i className="fa-solid fa-list-check mr-2"></i>
              Aptitudes: {job.skills.slice(0, 2).join(', ')} y {job.skills.length - 2} más
            </p>

            {/* Botón para solicitar la vacante */}
            <button className="mt-4 px-4 py-1 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition text-sm font-medium">
                Solicitar
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}