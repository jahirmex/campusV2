// 'use client';

// import Image from 'next/image';

// export default function ControlView() {
//   const userInfo = {
//     name: 'Ricardo Daniel Zuñiga Villaseñor',
//     memberSince: 'May 9, 2023, 1:13 p.m.',
//     matricula: '2305004095',
//     status: 'Activo'
//   };

//   const courses = [
//     { name: 'Sostenibilidad y responsabilidad social', date: 'April 16, 2025, 2:35 p.m.' },
//     { name: 'Gestión de la tecnología e innovación con enfoque en gestión de proyectos tecnológicos', date: 'April 23, 2025, 2:40 p.m.' },
//     { name: 'Global Biomedical English', date: 'April 23, 2025, 2:49 p.m.' },
//     { name: 'Electrofisiología', date: 'April 28, 2025, 2:55 p.m.' },
//     { name: 'FreeCAD en Ingeniería biomédica', date: 'April 28, 2025, 5:05 p.m.' },
//     { name: 'Vive la realidad virtual en PLAi', date: 'April 28, 2025, 5:21 p.m.' },
//     { name: 'Fundamentos de animación 3D', date: 'April 28, 2025, 5:25 p.m.' },
//     { name: 'Robótica: entra a la era de la automatización', date: 'April 28, 2025, 5:47 p.m.' },
//     { name: 'Marketing digital: lo esencial', date: 'May 2, 2025, 12:47 p.m.' },
//     { name: '3 Habilidades para el trabajo de hoy', date: 'May 12, 2025, 5:04 p.m.' }
//   ];

//   return (
//     <div className="h-full flex flex-col">
//       {/* Header con breadcrumb */}
//       <div className="bg-gray-100 p-6">
//         <h1 className="text-2xl font-semibold text-gray-800">Control escolar</h1>
//         <div className="text-sm text-gray-500">Control escolar &gt; Inicio</div>
//       </div>

//       {/* Contenido principal */}
//       <div className="flex-1 p-6 bg-white m-6 rounded-lg shadow">
//         <div className="flex">
//           {/* Ilustración */}
//           <div className="w-1/3 flex items-center justify-center">
//             <div className="relative w-80 h-80">
//               <Image 
//                 src="/placeholder-illustration.png"
//                 alt="Ilustración"
//                 layout="fill"
//                 objectFit="contain"
//               />
//             </div>
//           </div>

//           {/* Información del usuario y cursos */}
//           <div className="w-2/3">
//             {/* Información del usuario */}
//             <div className="mb-8">
//               <div className="flex items-center mb-4">
//                 <div className="bg-green-100 text-green-800 rounded-full px-3 py-1 text-xs flex items-center">
//                   <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
//                   {userInfo.status}
//                 </div>
//               </div>
//               <h2 className="text-2xl font-bold text-gray-800">{userInfo.name}</h2>
//               <p className="text-gray-500">Miembro desde {userInfo.memberSince}</p>
//               <p className="text-gray-500">Matrícula: {userInfo.matricula}</p>
//             </div>

//             {/* Listado de cursos */}
//             <div>
//               <h3 className="text-lg font-semibold mb-4">Mis cursos</h3>
              
//               <div className="overflow-x-auto">
//                 <table className="w-full">
//                   <thead>
//                     <tr className="text-left">
//                       <th className="py-2 text-gray-600">Cursos</th>
//                       <th className="py-2 text-gray-600 text-right">Fecha de inscripción</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {courses.map((course, index) => (
//                       <tr key={index} className="border-t border-gray-200">
//                         <td className="py-3 text-gray-800">{course.name}</td>
//                         <td className="py-3 text-gray-800 text-right">{course.date}</td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

'use client';

import Image from 'next/image';

export default function ControlView() {
  const userInfo = {
    name: 'Ricardo Daniel Zuñiga Villaseñor',
    memberSince: 'May 9, 2023, 1:13 p.m.',
    matricula: '2305004095',
    status: 'Activo'
  };

  const courses = [
    { name: 'Sostenibilidad y responsabilidad social', date: 'April 16, 2025, 2:35 p.m.' },
    { name: 'Gestión de la tecnología e innovación con enfoque en gestión de proyectos tecnológicos', date: 'April 23, 2025, 2:40 p.m.' },
    { name: 'Global Biomedical English', date: 'April 23, 2025, 2:49 p.m.' },
    { name: 'Electrofisiología', date: 'April 28, 2025, 2:55 p.m.' },
    { name: 'FreeCAD en Ingeniería biomédica', date: 'April 28, 2025, 5:05 p.m.' },
    { name: 'Vive la realidad virtual en PLAi', date: 'April 28, 2025, 5:21 p.m.' },
    { name: 'Fundamentos de animación 3D', date: 'April 28, 2025, 5:25 p.m.' },
    { name: 'Robótica: entra a la era de la automatización', date: 'April 28, 2025, 5:47 p.m.' },
    { name: 'Marketing digital: lo esencial', date: 'May 2, 2025, 12:47 p.m.' },
    { name: '3 Habilidades para el trabajo de hoy', date: 'May 12, 2025, 5:04 p.m.' }
  ];

  return (
    <div className="p-6">
      {/* Header con breadcrumb */}
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-800">Control escolar</h1>
        <div className="text-sm text-gray-500">Control escolar &gt; Inicio</div>
      </div>

      {/* Contenido principal */}
      <div className="bg-white p-6 rounded-lg shadow">
        <div className="flex flex-col md:flex-row">
          {/* Ilustración */}
          <div className="w-full md:w-1/3 flex items-center justify-center mb-6 md:mb-0">
            <div className="relative w-64 h-64">
              <Image 
                src="/placeholder-illustration.png"
                alt="Ilustración"
                layout="fill"
                objectFit="contain"
              />
            </div>
          </div>

          {/* Información del usuario y cursos */}
          <div className="w-full md:w-2/3">
            {/* Información del usuario */}
            <div className="mb-8">
              <div className="flex items-center mb-4">
                <div className="bg-green-100 text-green-800 rounded-full px-3 py-1 text-xs flex items-center">
                  <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                  {userInfo.status}
                </div>
              </div>
              <h2 className="text-2xl font-bold text-gray-800">{userInfo.name}</h2>
              <p className="text-gray-500">Miembro desde {userInfo.memberSince}</p>
              <p className="text-gray-500">Matrícula: {userInfo.matricula}</p>
            </div>

            {/* Listado de cursos */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Mis cursos</h3>
              
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="text-left">
                      <th className="py-2 text-gray-600">Cursos</th>
                      <th className="py-2 text-gray-600 text-right">Fecha de inscripción</th>
                    </tr>
                  </thead>
                  <tbody>
                    {courses.map((course, index) => (
                      <tr key={index} className="border-t border-gray-200">
                        <td className="py-3 text-gray-800">{course.name}</td>
                        <td className="py-3 text-gray-800 text-right">{course.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}