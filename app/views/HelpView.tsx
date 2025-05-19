'use client';

export default function HelpView() {
  const faqItems = [
    {
      question: '¿Cómo accedo a mis cursos?',
      answer: 'Puedes acceder a tus cursos desde la sección "Mis cursos" en el menú lateral. Ahí encontrarás todos los cursos en los que estás inscrito junto con tu progreso actual.'
    },
    {
      question: '¿Cómo obtengo mi constancia?',
      answer: 'Una vez completado un curso, puedes solicitar tu constancia desde la sección de "Control escolar". Verifica que hayas completado todos los requisitos para la emisión de la constancia.'
    },
    {
      question: '¿Puedo acceder al contenido después de finalizar el curso?',
      answer: 'Sí, tendrás acceso al contenido de los cursos que hayas completado durante un periodo de 6 meses después de su finalización.'
    },
    {
      question: '¿Cómo reservo un espacio físico?',
      answer: 'Puedes reservar espacios físicos a través de la sección "Espacios físicos". Selecciona el espacio que necesitas y completa el formulario de reserva con la fecha y hora requeridas.'
    },
    {
      question: '¿Cómo actualizo mi información personal?',
      answer: 'Para actualizar tu información personal, dirígete a la sección "Campus" y selecciona "Editar perfil". Allí podrás modificar tus datos personales y de contacto.'
    }
  ];

  return (
    <div className="h-full flex flex-col">
      {/* Header con breadcrumb */}
      <div className="bg-gray-100 p-6">
        <h1 className="text-2xl font-semibold text-gray-800">Ayuda</h1>
        <div className="text-sm text-gray-500">Ayuda &gt; Inicio</div>
      </div>

      {/* Contenido principal */}
      <div className="flex-1 p-6 bg-white m-6 rounded-lg shadow">
        <h2 className="text-xl font-semibold mb-6">Preguntas frecuentes</h2>
        
        <div className="space-y-6">
          {faqItems.map((item, index) => (
            <div key={index} className="border-b border-gray-200 pb-4">
              <h3 className="font-medium text-lg mb-2">{item.question}</h3>
              <p className="text-gray-600">{item.answer}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 p-4 bg-blue-50 rounded-lg">
          <h3 className="font-medium mb-2">¿Necesitas más ayuda?</h3>
          <p className="mb-4">Si no encuentras la respuesta a tu pregunta, contáctanos:</p>
          <div className="flex space-x-4">
            <button className="bg-blue-600 text-white px-4 py-2 rounded">
              Contactar soporte
            </button>
            <button className="border border-blue-600 text-blue-600 px-4 py-2 rounded">
              Ver tutoriales
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}