'use client';

import {getSettings, updateSettings} from '@/app/actions/settings';
import {Button} from '@/components/ui/button';
import {Input} from '@/components/ui/input';
import {Label} from '@/components/ui/label';
import {useEffect, useState} from 'react';
import {toast} from 'sonner';

export default function SettingsPage() {
  const [deliveryFee, setDeliveryFee] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getSettings().then((settings) => {
      if (settings) {
        setDeliveryFee(settings.delivery_fee.toString());
      }
      setLoading(false);
    });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateSettings(parseFloat(deliveryFee));
    toast.success('Configurações atualizadas!');
  };

  if (loading) return <div>Carregando...</div>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Configurações</h1>
      <form onSubmit={handleSubmit} className="max-w-md space-y-4">
        <div>
          <Label htmlFor="deliveryFee">Taxa de Entrega (R$)</Label>
          <Input
            id="deliveryFee"
            type="number"
            step="0.01"
            value={deliveryFee}
            onChange={(e) => setDeliveryFee(e.target.value)}
            required
          />
        </div>
        <Button type="submit">Salvar</Button>
      </form>
    </div>
  );
}
