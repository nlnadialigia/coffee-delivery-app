'use client';

import {getSettings, updateSettings} from '@/app/actions/settings';
import {Button} from '@/components/ui/button';
import {Input} from '@/components/ui/input';
import {Label} from '@/components/ui/label';
import {useTranslations} from 'next-intl';
import {useEffect, useState} from 'react';
import {toast} from 'sonner';

export default function SettingsPage() {
  const t = useTranslations('Admin');
  const [deliveryFee, setDeliveryFee] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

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
    setSaving(true);
    await updateSettings(parseFloat(deliveryFee));
    setSaving(false);
    toast.success('Configurações atualizadas!');
  };

  if (loading) return <div>Carregando...</div>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6 text-coffee-title">{t('settings')}</h1>
      <form onSubmit={handleSubmit} className="max-w-md space-y-4">
        <div>
          <Label htmlFor="deliveryFee" className="text-coffee-subtitle">{t('deliveryFee')}</Label>
          <Input
            id="deliveryFee"
            type="number"
            step="0.01"
            value={deliveryFee}
            onChange={(e) => setDeliveryFee(e.target.value)}
            required
            className="bg-coffee-input/5 border-coffee-input/10 text-coffee-text"
          />
        </div>
        <Button type="submit" disabled={saving} className="bg-purple-600 hover:bg-purple-700 text-white border-0">
          {saving ? 'Salvando...' : t('save')}
        </Button>
      </form>
    </div>
  );
}
