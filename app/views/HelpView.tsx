'use client';

import Chatbot from "../components/Chatbot/Chatbot";

export default function HelpView() {
  return (
    <div>
      <h1 className="text-2xl lg:text-3xl font-bold mb-4 text-gray-900">Centro de Ayuda</h1>
      <div className="space-y-6">

        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-lg text-gray-700 font-semibold mb-2">Asistente virtual</h3>
          <p className="text-base text-gray-700 mb-2">¿Tienes dudas? Nuestro chatbot está disponible para ayudarte las 24 horas del día.</p>
          <p className="text-base text-gray-700 mb-2">A través del asistente virtual puedes:</p>
          <ul className="list-disc list-inside text-base text-gray-700 space-y-1 mb-2">
            <li>Resolver preguntas frecuentes sobre el uso de la plataforma.</li>
            <li>Obtener información relevante sobre procesos, requisitos, accesos y más.</li>
            <li>Acceder a guías rápidas y recursos útiles para navegar la plataforma con facilidad.</li>
          </ul>
          <p className="text-base text-gray-700 mb-2">Haz clic en el ícono del chat en la esquina inferior derecha y comienza a escribir tu consulta. El chatbot te guiará paso a paso o te dirigirá a la información que necesitas.</p>
          <p className="text-base text-gray-700">Si tu pregunta no puede ser resuelta por el chatbot, no te preocupes, siempre puedes escribirnos un correo para <span className="font-bold">Atención y ayuda a usuarios PLAi</span>.</p>
          <Chatbot />
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-lg text-gray-700 font-semibold mb-2">Atención y ayuda a usuarios PLAi</h3>
          <p className="text-base text-gray-700 mb-1">Si enfrentas algún problema técnico o deseas solicitar asistencia, estamos aquí para ayudarte.</p>
          <p className="text-base text-gray-700 mb-2">Puedes reportar incidencias o enviar tus solicitudes de apoyo escribiéndonos al siguiente correo electrónico:</p>
          <div className="flex flex-col items-center mb-2">
            <a
              href="mailto:plai.ayuda@plai.mx"
              className="text-blue-600 text-xl font-bold underline hover:text-blue-800 transition-colors text-center break-all"
            >
              plai.ayuda@plai.mx
            </a>
            <span className="text-xs text-gray-500">Haz clic para enviar un correo</span>
          </div>
          <p className="text-base text-gray-700 mb-1">Incluye en tu mensaje lo siguiente:</p>
          <ul className="list-disc list-inside text-base text-gray-700 space-y-1 mb-1">
            <li>Una descripción detallada del problema.</li>
            <li>Adjunta capturas de pantalla si es posible.</li>
            <li>Agrega tus datos de contacto para que podamos brindarte una mejor atención.</li>
          </ul>
          <p className="text-base text-gray-700">Nuestro equipo de soporte revisará tu caso y te responderá a la brevedad.</p>
        </div>
      </div>
    </div>
  );
}