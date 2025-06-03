import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Clock, Users, Star, Play } from 'lucide-react';

const CoursesCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const courses = [
    {
      id: 1,
      title: "ELECTROFISIOLOGÍA",
      subtitle: "Innovación y emprendimiento",
      category: "Electrofisiología",
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=250&fit=crop",
      duration: "12 semanas",
      students: 156,
      rating: 4.8,
      instructor: "Dr. María González",
      color: "from-blue-600 to-cyan-500"
    },
    {
      id: 2,
      title: "CARDIOLOGÍA MODERNA",
      subtitle: "Técnicas avanzadas de diagnóstico",
      category: "Cardiología",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=400&h=250&fit=crop",
      duration: "10 semanas",
      students: 89,
      rating: 4.7,
      instructor: "Dr. Carlos Mendoza",
      color: "from-red-500 to-pink-500"
    },
    {
      id: 3,
      title: "NEUROLOGÍA CLÍNICA",
      subtitle: "Diagnóstico y tratamiento",
      category: "Neurología",
      image: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=400&h=250&fit=crop",
      duration: "14 semanas",
      students: 203,
      rating: 4.9,
      instructor: "Dra. Ana López",
      color: "from-purple-600 to-indigo-600"
    },
    {
      id: 4,
      title: "RADIOLOGÍA DIGITAL",
      subtitle: "Interpretación de imágenes médicas",
      category: "Radiología",
      image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400&h=250&fit=crop",
      duration: "8 semanas",
      students: 124,
      rating: 4.6,
      instructor: "Dr. Roberto Silva",
      color: "from-green-500 to-teal-500"
    },
    {
      id: 5,
      title: "CIRUGÍA ROBÓTICA",
      subtitle: "Tecnología de vanguardia",
      category: "Cirugía",
      image: "https://images.unsplash.com/photo-1582719471383-f5d2b3fb3731?w=400&h=250&fit=crop",
      duration: "16 semanas",
      students: 67,
      rating: 4.9,
      instructor: "Dr. Luis Martínez",
      color: "from-orange-500 to-red-500"
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % courses.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + courses.length) % courses.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const handleMouseEnter = () => setIsAutoPlaying(false);
  const handleMouseLeave = () => setIsAutoPlaying(true);

  return (
    <div className="bg-white rounded-lg shadow-md p-4">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-1">Cursos disponibles</h3>
        {/* <p className="text-sm text-gray-600">Descubre nuestra oferta académica especializada</p> */}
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
          {courses.map((course, index) => (
            <div key={course.id} className="w-full flex-shrink-0">
              <div className="relative h-64 overflow-hidden rounded-xl">
                {/* Imagen de fondo */}
                <div 
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url(${course.image})` }}
                />
                
                {/* Overlay con gradiente */}
                <div className={`absolute inset-0 bg-gradient-to-br ${course.color} opacity-90`} />
                
                {/* Contenido */}
                <div className="relative h-full flex flex-col justify-between p-4 text-white">
                  <div>
                    <div className="mb-2">
                      <span className="inline-block bg-pink-700 bg-opacity-20 backdrop-blur-sm rounded-full px-2 py-1 text-xs font-medium">
                        {course.category}
                      </span>
                    </div>
                    
                    <h4 className="text-xl font-bold mb-1 leading-tight">
                      {course.title}
                    </h4>
                    
                    <p className="text-sm mb-3 opacity-90">
                      {course.subtitle}
                    </p>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-1">
                          <Clock className="w-3 h-3" />
                          <span>{course.duration.split(' ')[0]}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Users className="w-3 h-3" />
                          <span>{course.students}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Star className="w-3 h-3 fill-current" />
                          <span>{course.rating}</span>
                        </div>
                      </div>
                    </div>
                    
                    <p className="text-xs opacity-75">
                      {course.instructor}
                    </p>
                    
                    <button className="w-full bg-white text-gray-800 px-4 py-2 rounded-lg text-sm font-medium hover:bg-opacity-90 transition-all duration-200">
                      Consultar oferta
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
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