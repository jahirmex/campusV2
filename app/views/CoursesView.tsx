// 'use client';

// export default function CoursesView() {
//   const courses = [
//     { name: 'Sostenibilidad y responsabilidad social', progress: 65 },
//     { name: 'Gestión de la tecnología e innovación con enfoque en gestión de proyectos tecnológicos', progress: 42 },
//     { name: 'Global Biomedical English', progress: 78 },
//     { name: 'Electrofisiología', progress: 23 },
//     { name: 'FreeCAD en Ingeniería biomédica', progress: 55 },
//     { name: 'Vive la realidad virtual en PLAi', progress: 10 },
//     { name: 'Fundamentos de animación 3D', progress: 30 },
//     { name: 'Robótica: entra a la era de la automatización', progress: 15 },
//     { name: 'Marketing digital: lo esencial', progress: 90 },
//     { name: '3 Habilidades para el trabajo de hoy', progress: 5 }
//   ];

//   return (
//     <div className="h-full flex flex-col">
//       {/* Header con breadcrumb */}
//       <div className="bg-gray-100 p-6">
//         <h1 className="text-2xl font-semibold text-gray-800">Mis cursos</h1>
//         <div className="text-sm text-gray-500">Mis cursos &gt; Inicio</div>
//       </div>

//       {/* Contenido principal */}
//       <div className="flex-1 p-6 bg-white m-6 rounded-lg shadow">
//         <h2 className="text-xl font-semibold mb-6">Cursos en progreso</h2>
        
//         <div className="grid grid-cols-1 gap-4">
//           {courses.map((course, index) => (
//             <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
//               <h3 className="font-medium mb-2">{course.name}</h3>
//               <div className="w-full bg-gray-200 rounded-full h-2.5">
//                 <div 
//                   className="bg-blue-600 h-2.5 rounded-full" 
//                   style={{ width: `${course.progress}%` }}
//                 ></div>
//               </div>
//               <div className="text-right text-sm text-gray-500 mt-1">{course.progress}% completado</div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }

'use client';

export default function CoursesView() {
  const courses = [
    { name: 'Sostenibilidad y responsabilidad social', progress: 65 },
    { name: 'Gestión de la tecnología e innovación con enfoque en gestión de proyectos tecnológicos', progress: 42 },
    { name: 'Global Biomedical English', progress: 78 },
    { name: 'Electrofisiología', progress: 23 },
    { name: 'FreeCAD en Ingeniería biomédica', progress: 55 },
    { name: 'Vive la realidad virtual en PLAi', progress: 10 },
    { name: 'Fundamentos de animación 3D', progress: 30 },
    { name: 'Robótica: entra a la era de la automatización', progress: 15 },
    { name: 'Marketing digital: lo esencial', progress: 90 },
    { name: '3 Habilidades para el trabajo de hoy', progress: 5 }
  ];

  return (
    <div className="p-6">
      {/* Header con breadcrumb */}
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-800">Mis cursos</h1>
        <div className="text-sm text-gray-500">Mis cursos &gt; Inicio</div>
      </div>

      {/* Contenido principal */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-xl font-semibold mb-6">Cursos en progreso</h2>
        
        <div className="grid grid-cols-1 gap-4">
          {courses.map((course, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
              <h3 className="font-medium mb-2">{course.name}</h3>
              <div className="w-full bg-gray-200 rounded-full h-2.5">
                <div 
                  className="bg-blue-600 h-2.5 rounded-full" 
                  style={{ width: `${course.progress}%` }}
                ></div>
              </div>
              <div className="text-right text-sm text-gray-500 mt-1">{course.progress}% completado</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}