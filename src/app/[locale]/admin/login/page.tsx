'use client';

import {Button} from '@/components/ui/button';
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from '@/components/ui/card';
import {Chrome, Coffee} from 'lucide-react';
import {signIn} from 'next-auth/react';
import {useState} from 'react';

export default function LoginPage() {
  const [loading, setLoading] = useState(false);

  const handleGoogleLogin = () => {
    setLoading(true);
    signIn('google', {callbackUrl: '/admin'});
  };

  return (
    <div className="min-h-screen bg-coffee-background flex items-center justify-center p-4">
      <Card className="w-full max-w-md bg-coffee-card border-coffee-input/10">
        <CardHeader className="text-center">
          <div className="mx-auto bg-coffee-purple-light/20 w-16 h-16 rounded-full flex items-center justify-center mb-4">
            <Coffee className="text-coffee-purple w-8 h-8" />
          </div>
          <CardTitle className="font-baloo text-2xl font-bold text-coffee-title">Login Administrativo</CardTitle>
          <CardDescription>Acesse com sua conta autorizada</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <Button
            onClick={handleGoogleLogin}
            disabled={loading}
            variant="outline"
            className="w-full flex items-center justify-center gap-3 py-6 bg-coffee-input/10 border-coffee-input text-coffee-text hover:bg-coffee-input/20 transition-all"
          >
            <Chrome className="w-5 h-5" />
            {loading ? 'Redirecionando...' : 'Entrar com Google'}
          </Button>

          <p className="text-[10px] text-coffee-label text-center px-4">
            Acesso restrito apenas para o e-mail administrador configurado.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
