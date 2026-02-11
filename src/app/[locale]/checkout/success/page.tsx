'use client';

import {CheckoutFormData} from '@/hooks/use-checkout-form';
import {DollarSign, MapPin, Timer} from 'lucide-react';
import {useTranslations} from 'next-intl';
import Image from 'next/image';
import {useEffect, useState} from 'react';

import {finalizeOrderFromSession} from '@/app/actions/finalize-order';
import {useSearchParams} from 'next/navigation';

export default function SuccessPage() {
  const t = useTranslations('SuccessPage');
  const searchParams = useSearchParams();
  const sessionId = searchParams.get('session_id');

  const [address, setAddress] = useState<CheckoutFormData | null>(null);
  const [loading, setLoading] = useState(!!sessionId);

  useEffect(() => {
    if (sessionId) {
      finalizeOrderFromSession(sessionId).then((result) => {
        if (result.success && result.address) {
          setAddress(result.address);
        }
        setLoading(false);
      });
    } else {
      const savedAddress = sessionStorage.getItem('coffee-delivery:order-address');
      if (savedAddress) {
        setAddress(JSON.parse(savedAddress));
      }
    }
  }, [sessionId]);

  if (loading) return (
    <div className="max-w-7xl mx-auto px-4 py-20 flex items-center justify-center">
      <p className="text-xl text-coffee-subtitle animate-pulse">Confirming payment...</p>
    </div>
  );

  if (!address) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 py-20 flex flex-col gap-10">
      <div className="flex flex-col gap-1">
        <h1 className="font-baloo text-[32px] font-extrabold text-coffee-yellow-dark">
          {t('title')}
        </h1>
        <p className="text-xl text-coffee-subtitle">
          {t('subtitle')}
        </p>
      </div>

      <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
        <div className="p-[1px] bg-gradient-to-br from-coffee-yellow to-coffee-purple rounded-tl-md rounded-tr-[36px] rounded-bl-[36px] rounded-br-md w-full lg:max-w-[526px]">
          <div className="bg-coffee-card p-10 rounded-tl-[inherit] rounded-tr-[inherit] rounded-bl-[inherit] rounded-br-[inherit] flex flex-col gap-8">
            {/* Address Info */}
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-coffee-purple flex items-center justify-center text-white">
                <MapPin size={16} fill="currentColor" />
              </div>
              <div className="text-coffee-text leading-[130%]">
                <p>
                  {t('deliveryText')} <strong>{address.street}, {address.number}</strong>
                </p>
                <p>
                  {address.neighborhood} - {address.city}, {address.uf}
                </p>
              </div>
            </div>

            {/* Timer Info */}
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-coffee-yellow flex items-center justify-center text-white">
                <Timer size={16} fill="currentColor" />
              </div>
              <div className="text-coffee-text leading-[130%]">
                <p>{t('timerTitle')}</p>
                <p><strong>20 min - 30 min</strong></p>
              </div>
            </div>

            {/* Payment Info */}
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-coffee-yellow-dark flex items-center justify-center text-white">
                <DollarSign size={16} />
              </div>
              <div className="text-coffee-text leading-[130%]">
                <p>{t('paymentTitle')}</p>
                <p><strong>{t(`payment_${address.paymentMethod}`)}</strong></p>
              </div>
            </div>
          </div>
        </div>

        <Image
          src="/illustration.png"
          alt="Delivery Success Illustration"
          width={492}
          height={293}
          className="flex-shrink-0"
        />
      </div>
    </div>
  );
}
