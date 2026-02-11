'use client';

import {useEffect, useState} from 'react';
import {useRouter, useSearchParams} from 'next/navigation';
import {Copy, Check} from 'lucide-react';
import {Button} from '@/components/ui/button';
import {toast} from 'sonner';
import {useCart} from '@/contexts/cart-context';
import {QRCodeSVG} from 'qrcode.react';
import {confirmPixPayment} from '@/app/actions/checkout';

export default function PixPaymentPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const orderId = searchParams.get('orderId');
  const {clearCart} = useCart();
  const [copied, setCopied] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const pixKey = 'coffee-delivery-fake-key-123';
  
  // URL completa para o QR Code
  const pixInfoUrl = typeof window !== 'undefined' 
    ? `${window.location.origin}/pix-info` 
    : '';

  useEffect(() => {
    if (!orderId) {
      router.push('/checkout');
    }
  }, [orderId, router]);

  const handleCopyPixKey = () => {
    navigator.clipboard.writeText(pixKey);
    setCopied(true);
    toast.success('Chave PIX copiada!');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleConfirmPayment = async () => {
    if (!orderId) return;
    
    setConfirming(true);
    const result = await confirmPixPayment(orderId);
    
    if (result.success) {
      clearCart();
      router.push('/checkout/success');
    } else {
      toast.error('Erro ao confirmar pagamento');
      setConfirming(false);
    }
  };

  if (!orderId) return null;

  return (
    <div className="min-h-screen bg-stone-900 text-stone-100 py-10">
      <div className="container mx-auto px-4 max-w-2xl">
        <div className="bg-stone-800 p-8 rounded-lg border border-stone-700">
          <h1 className="text-2xl font-bold text-white mb-6 text-center">
            Pagamento via PIX
          </h1>

          <div className="flex flex-col items-center gap-6">
            {/* QR Code real */}
            <div className="bg-white p-4 rounded-lg">
              {pixInfoUrl && (
                <QRCodeSVG 
                  value={pixInfoUrl}
                  size={256}
                  level="H"
                  includeMargin={true}
                />
              )}
            </div>

            {/* Chave PIX */}
            <div className="w-full">
              <p className="text-stone-400 text-sm mb-2 text-center">
                Ou copie a chave PIX:
              </p>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={pixKey}
                  readOnly
                  className="flex-1 bg-stone-700 border border-stone-600 rounded px-4 py-2 text-white font-mono text-sm"
                />
                <Button
                  onClick={handleCopyPixKey}
                  variant="outline"
                  size="icon"
                  className="bg-stone-700 border-stone-600 hover:bg-stone-600"
                >
                  {copied ? <Check className="text-green-500" size={20} /> : <Copy size={20} />}
                </Button>
              </div>
            </div>

            {/* Instruções */}
            <div className="bg-stone-700/50 p-4 rounded-lg w-full">
              <p className="text-stone-300 text-sm text-center">
                Este é um pagamento simulado. Escaneie o QR Code para ver mais informações ou clique no botão abaixo para confirmar.
              </p>
            </div>

            {/* Botão de confirmação */}
            <Button
              onClick={handleConfirmPayment}
              disabled={confirming}
              className="w-full bg-green-600 hover:bg-green-700 text-white disabled:opacity-50"
            >
              {confirming ? 'Confirmando...' : 'Confirmar Pagamento (Simulado)'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
