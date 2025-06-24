import React from 'react';
import { useSession } from 'next-auth/react';

const WelcomeCard = () => {
  const { data: session } = useSession();
  const userName = session?.user?.name || '';
  return (
    <div 
      className="text-white p-6 rounded-lg shadow-md relative overflow-hidden"
      style={{
        background: 'linear-gradient(90deg, #BE1772, #D57E25, #A1BC3E, #186BA5, #BE1772)',
        backgroundSize: '400% 400%',
        animation: 'gradientFlow 8s ease infinite'
      }}
    >
      <h1 className="text-2xl font-bold mb-1 relative z-10">Bienvenid@</h1>
      {/* nombre */}
      <p className="text-white relative z-10">{userName}</p>

      {/* Definición de la animación directamente en el componente */}
      <style jsx global>{`
        @keyframes gradientFlow {
          0% { background-position: 0% 50% }
          50% { background-position: 100% 50% }
          100% { background-position: 0% 50% }
        }
      `}</style>
    </div>
  );
};

export default WelcomeCard;