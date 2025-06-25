'use client';
import { Header } from './components/Header';
import { LoginCard } from './components/LoginCard';
import { Footer } from './components/Footer';
import Image from 'next/image';
import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';
import { authOptions } from './lib/auth';
import { useSession } from 'next-auth/react';

export default function Home() {
  // const session = await getServerSession(authOptions);
  const { data: session, status } = useSession();

  if (session) {
    redirect('/home');
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <div className="flex-grow flex items-center justify-center relative">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/FondoInicio.png"
            alt="Fondo Campus PLAi"
            fill
            priority
            quality={80}
            className="object-cover"
            style={{
              objectFit: 'cover',
              width: '100%',
              height: '100%',
            }}
          />
        </div>
        
        <LoginCard />
      </div>

      <Footer />
    </div>
  );
}