'use client';

import {Button} from '@/components/ui/button';
import {Coffee, ArrowLeft} from 'lucide-react';
import {useRouter} from 'next/navigation';

export default function PixInfoPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-stone-900 text-stone-100 py-10">
      <div className="container mx-auto px-4 max-w-2xl">
        <div className="bg-stone-800 p-8 rounded-lg border border-stone-700">
          <div className="flex flex-col items-center gap-6 text-center">
            <Coffee className="text-green-500" size={64} />
            
            <h1 className="text-3xl font-bold text-white">
              Coffee Delivery - Projeto de Estudo
            </h1>

            <div className="bg-stone-700/50 p-6 rounded-lg w-full space-y-4">
              <p className="text-stone-300">
                Este é um <strong className="text-white">QR Code simulado</strong> para fins educacionais.
              </p>
              
              <p className="text-stone-300">
                O Coffee Delivery é uma aplicação full-stack desenvolvida com <strong className="text-white">Next.js 15</strong>, 
                <strong className="text-white"> TypeScript</strong>, <strong className="text-white">Prisma</strong> e 
                <strong className="text-white"> PostgreSQL</strong>.
              </p>

              <p className="text-stone-300">
                Nenhuma transação financeira real é processada nesta aplicação.
              </p>
            </div>

            <div className="w-full pt-4">
              <Button
                onClick={() => router.back()}
                className="w-full bg-green-600 hover:bg-green-700 text-white"
              >
                <ArrowLeft size={20} className="mr-2" />
                Voltar
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
