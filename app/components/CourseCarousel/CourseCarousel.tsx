import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Clock, Users, Star, Play } from 'lucide-react';

const API_URL = process.env.NEXT_PUBLIC_DIRECTUS_URL || 'https://devcontrolescolar.plai.mx';
const API_TOKEN = process.env.NEXT_PUBLIC_DIRECTUS_TOKEN;

interface Tutor {
  nombre_completo: string;
}

interface Titulo {
  titulo: string;
  fecha_inicio: string;
  fecha_fin: string;
}

interface ImagenCurso {
  filename_disk: string;
}

interface Curso {
  id: number;
  eje_tematico: string;
  Titulo: Titulo;
  imagen_curso: ImagenCurso | null;
  tutores: { Tutores_id: Tutor }[];
}

const CoursesCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [courses, setCourses] = useState<Curso[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCourses = async () => {
      setLoading(true);
      try {
        const res = await fetch(`${API_URL}/items/cursos?fields=*,imagen_curso.filename_disk,Titulo.*,tutores.Tutores_id.*`, {
          headers: {
            'Authorization': `Bearer ${API_TOKEN}`
          }
        });
        const data = await res.json();
        setCourses(data.data || []);
      } catch (error) {
        setCourses([]);
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % courses.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + courses.length) % courses.length);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  useEffect(() => {
    if (!isAutoPlaying || courses.length === 0) return;
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, courses.length]);

  const handleMouseEnter = () => setIsAutoPlaying(false);
  const handleMouseLeave = () => setIsAutoPlaying(true);

  function formatDate(dateString?: string) {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('es-MX', { year: 'numeric', month: 'short', day: 'numeric' });
  }

  if (loading) {
    return <div className="p-8 text-center text-gray-500">Cargando cursos...</div>;
  }

  if (!courses.length) {
    return <div className="p-8 text-center text-gray-500">No hay cursos disponibles.</div>;
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-4">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-1">Cursos disponibles</h3>
      </div>
      <div 
        className="relative overflow-hidden rounded-xl shadow-sm"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {/* Carrusel principal */}
        <div 
          className="flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {courses.map((course, index) => {
            // Construir la URL de la imagen si existe filename_disk
            const imageUrl = course.imagen_curso?.filename_disk
              ? `${API_URL}/assets/${course.imagen_curso.filename_disk}`
              : undefined;
            return (
              <div key={course.id} className="w-full flex-shrink-0">
                <div className="relative h-64 overflow-hidden rounded-xl">
                  {/* Imagen de fondo */}
                  <div 
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: imageUrl ? `url(${imageUrl})` : undefined }}
                  />
                  {/* Overlay con gradiente */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-cyan-500 opacity-80" />
                  {/* Contenido */}
                  <div className="relative h-full flex flex-col justify-between p-4 text-white">
                    <div>
                      <div className="mb-2">
                        <span className="inline-block bg-pink-700 bg-opacity-20 backdrop-blur-sm rounded-full px-2 py-1 text-xs font-medium">
                          {course.eje_tematico}
                        </span>
                      </div>
                      <h4 className="text-xl font-bold mb-1 leading-tight">
                        {course.Titulo?.titulo}
                      </h4>
                      <p className="text-xs mb-2 opacity-90">
                        Inicio: {formatDate(course.Titulo?.fecha_inicio)} - Fin: {formatDate(course.Titulo?.fecha_fin)}
                      </p>
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center space-x-1">
                            <Users className="w-3 h-3" />
                            <span>{course.tutores?.map(t => t.Tutores_id?.nombre_completo).join(', ')}</span>
                          </div>
                        </div>
                      </div>
                      <button className="w-full bg-white text-gray-800 px-4 py-2 rounded-lg text-sm font-medium hover:bg-opacity-90 transition-all duration-200">
                        Consultar oferta
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        {/* Controles de navegación */}
        <button
          onClick={prevSlide}
          className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-20 backdrop-blur-sm hover:bg-opacity-30 text-gray-700 p-1.5 rounded-full transition-all duration-200"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-20 backdrop-blur-sm hover:bg-opacity-30 text-gray-700 p-1.5 rounded-full transition-all duration-200"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
      {/* Indicadores de páginas */}
      <div className="flex justify-center space-x-1 mt-3">
        {courses.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`h-1.5 rounded-full transition-all duration-200 ${
              index === currentSlide 
                ? 'w-6 bg-blue-600' 
                : 'w-1.5 bg-gray-300 hover:bg-gray-400'
            }`}
          />
        ))}
      </div>
      {/* Información adicional */}
      <div className="mt-3 text-center">
        <p className="text-gray-500 text-xs">
          {currentSlide + 1} de {courses.length} cursos disponibles
        </p>
      </div>
    </div>
  );
};

export default CoursesCarousel;