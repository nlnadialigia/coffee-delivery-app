'use client';

import {CheckoutFormData} from '@/hooks/use-checkout-form';
import {useCart} from '@/contexts/cart-context';
import {DollarSign, MapPin, Timer, Package} from 'lucide-react';
import {useTranslations, useLocale} from 'next-intl';
import {useEffect, useState} from 'react';
import {finalizeOrderFromSession} from '@/app/actions/finalize-order';
import {getLatestOrder} from '@/app/actions/get-order';
import {useSearchParams} from 'next/navigation';

interface OrderData {
  id: string;
  total: number;
  delivery_type: string;
  items: Array<{
    id: string;
    quantity: number;
    price: number;
    coffee: {
      name_en: string;
      name_pt: string;
    };
  }>;
}

export default function SuccessPage() {
  const t = useTranslations('SuccessPage');
  const locale = useLocale();
  const searchParams = useSearchParams();
  const sessionId = searchParams.get('session_id');
  const {clearCart} = useCart();

  const savedAddress = !sessionId ? sessionStorage.getItem('coffee-delivery:order-address') : null;
  const [address, setAddress] = useState<CheckoutFormData | null>(
    savedAddress ? JSON.parse(savedAddress) : null
  );
  const [order, setOrder] = useState<OrderData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    clearCart();
    
    const loadData = async () => {
      if (sessionId) {
        const result = await finalizeOrderFromSession(sessionId);
        if (result.success && result.address) {
          setAddress(result.address);
        }
      }
      
      const orderResult = await getLatestOrder();
      if (orderResult.success && orderResult.order) {
        setOrder(orderResult.order as OrderData);
      }
      
      setLoading(false);
    };
    
    loadData();
  }, [sessionId, clearCart]);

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

      <div className="flex flex-col lg:flex-row items-start justify-between gap-10">
        <div className="p-[1px] bg-gradient-to-br from-coffee-yellow to-coffee-purple rounded-tl-md rounded-tr-[36px] rounded-bl-[36px] rounded-br-md w-full lg:max-w-[526px]">
          <div className="bg-coffee-card p-10 rounded-tl-[inherit] rounded-tr-[inherit] rounded-bl-[inherit] rounded-br-[inherit] flex flex-col gap-8">
            {address.deliveryType === 'delivery' && (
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
            )}

            {address.deliveryType === 'delivery' && (
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-coffee-yellow flex items-center justify-center text-white">
                  <Timer size={16} fill="currentColor" />
                </div>
                <div className="text-coffee-text leading-[130%]">
                  <p>{t('timerTitle')}</p>
                  <p><strong>20 min - 30 min</strong></p>
                </div>
              </div>
            )}

            {address.deliveryType === 'pickup' && (
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-coffee-purple flex items-center justify-center text-white">
                  <MapPin size={16} fill="currentColor" />
                </div>
                <div className="text-coffee-text leading-[130%]">
                  <p><strong>{t('pickupTitle')}</strong></p>
                  <p>{t('pickupMessage')}</p>
                </div>
              </div>
            )}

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

        {/* Order Summary */}
        {order && (
          <div className="bg-stone-800 rounded-lg border border-stone-700 p-6 w-full lg:max-w-[526px]">
            <div className="flex items-center gap-2 mb-6">
              <Package className="text-coffee-yellow" size={24} />
              <h2 className="text-coffee-subtitle font-baloo text-xl font-bold">
                {t('order')} #{order.id.slice(-8).toUpperCase()}
              </h2>
            </div>

            <div className="space-y-3 mb-6">
              {order.items.map((item) => (
                <div key={item.id} className="flex items-center justify-between gap-4 p-3 bg-stone-700/30 rounded-lg">
                  <div className="flex-1">
                    <p className="text-coffee-subtitle font-medium text-sm break-words">
                      {locale === 'pt-br' ? item.coffee.name_pt : item.coffee.name_en}
                    </p>
                    <p className="text-coffee-label text-xs">{t('quantity')}: {item.quantity}</p>
                  </div>
                  <p className="text-coffee-subtitle font-bold text-sm whitespace-nowrap">
                    R$ {(Number(item.price) * item.quantity).toLocaleString('pt-BR', {minimumFractionDigits: 2})}
                  </p>
                </div>
              ))}
            </div>

            <div className="border-t border-stone-700 pt-4 space-y-2">
              {order.delivery_type === 'delivery' && (() => {
                const itemsTotal = order.items.reduce((sum, item) => sum + (Number(item.price) * item.quantity), 0);
                const deliveryFee = Number(order.total) - itemsTotal;
                
                return deliveryFee > 0 ? (
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-coffee-label">{t('deliveryFee')}:</span>
                    <span className="text-coffee-text">
                      R$ {deliveryFee.toLocaleString('pt-BR', {minimumFractionDigits: 2})}
                    </span>
                  </div>
                ) : null;
              })()}
              
              <div className="flex justify-between items-center">
                <span className="text-coffee-subtitle font-bold">{t('total')}:</span>
                <span className="text-coffee-yellow-dark font-bold text-2xl">
                  R$ {Number(order.total).toLocaleString('pt-BR', {minimumFractionDigits: 2})}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
