import {Badge} from '@/components/ui/badge';
import {Button} from '@/components/ui/button';
import {prisma} from '@/lib/prisma';
import {cn} from '@/lib/utils';
import {ArrowLeft} from 'lucide-react';
import {getTranslations} from 'next-intl/server';
import Link from 'next/link';
import {notFound} from 'next/navigation';

export default async function OrderDetailsPage({params}: {params: Promise<{id: string; locale: string}>}) {
  const t = await getTranslations('Admin');
  const {id, locale} = await params;
  const order = await prisma.order.findUnique({
    where: {id},
    include: {
      items: {
        include: {
          coffee: true,
        },
      },
    },
  });

  if (!order) notFound();

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20';
      case 'paid': return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
      case 'delivered': return 'bg-green-500/10 text-green-500 border-green-500/20';
      case 'cancelled': return 'bg-red-500/10 text-red-500 border-red-500/20';
      default: return 'bg-coffee-label/10 text-coffee-label border-coffee-label/20';
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-4">
        <Link href="/admin/orders">
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <ArrowLeft size={20} />
          </Button>
        </Link>
        <div className="flex flex-col gap-1">
          <h2 className="text-coffee-title font-baloo text-2xl font-bold">
            {t('order')} #{order.id.slice(-8).toUpperCase()}
          </h2>
          <p className="text-coffee-label text-sm">
            {new Date(order.created_at).toLocaleDateString()} at {new Date(order.created_at).toLocaleTimeString()}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Order Info */}
        <div className="lg:col-span-2 bg-stone-800 rounded-lg border border-stone-700/50 p-6 space-y-6">
          <div>
            <h3 className="text-coffee-subtitle font-bold mb-4">{t('orderItems')}</h3>
            <div className="space-y-3">
              {order.items.map((item) => (
                <div key={item.id} className="flex items-center gap-4 p-3 bg-stone-700/30 rounded-lg">
                  <div className="flex-1">
                    <p className="text-coffee-subtitle font-medium break-words">
                      {locale === 'pt-br' ? item.coffee?.name_pt : item.coffee?.name_en}
                    </p>
                    <p className="text-coffee-label text-sm">{t('quantity')}: {item.quantity}</p>
                  </div>
                  <p className="text-coffee-subtitle font-bold whitespace-nowrap">
                    R$ {(Number(item.price) * item.quantity).toLocaleString('pt-BR', {minimumFractionDigits: 2})}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {order.delivery_type === 'delivery' && (
            <div>
              <h3 className="text-coffee-subtitle font-bold mb-4">{t('deliveryAddress')}</h3>
              <div className="bg-stone-700/30 rounded-lg p-4 space-y-2">
                <p className="text-coffee-text">{order.street}, {order.number}</p>
                {order.complement && <p className="text-coffee-label text-sm">{order.complement}</p>}
                <p className="text-coffee-text">{order.neighborhood}</p>
                <p className="text-coffee-text">{order.city}, {order.state}</p>
                <p className="text-coffee-label text-sm">CEP: {order.zip_code}</p>
              </div>
            </div>
          )}

          {order.delivery_type === 'pickup' && (
            <div>
              <h3 className="text-coffee-subtitle font-bold mb-4">{t('pickup')}</h3>
              <div className="bg-stone-700/30 rounded-lg p-4">
                <p className="text-coffee-text">{t('pickupMessage')}</p>
              </div>
            </div>
          )}
        </div>

        {/* Order Summary */}
        <div className="bg-stone-800 rounded-lg border border-stone-700/50 p-6 space-y-4 h-fit">
          <h3 className="text-coffee-subtitle font-bold">{t('orderSummary')}</h3>
          
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-coffee-label">{t('status')}:</span>
              <Badge className={cn("border uppercase text-[10px] font-bold", getStatusColor(order.status))}>
                {order.status}
              </Badge>
            </div>
            
            <div className="flex justify-between text-sm">
              <span className="text-coffee-label">{t('payment')}:</span>
              <span className="text-coffee-text capitalize">{order.payment_method.replace('_', ' ')}</span>
            </div>

            <div className="flex justify-between text-sm">
              <span className="text-coffee-label">{t('delivery')}:</span>
              <span className="text-coffee-text capitalize">{order.delivery_type}</span>
            </div>
          </div>

          <div className="border-t border-stone-700 pt-4">
            <div className="flex justify-between">
              <span className="text-coffee-subtitle font-bold">{t('total')}:</span>
              <span className="text-coffee-subtitle font-bold text-lg">
                R$ {Number(order.total).toLocaleString('pt-BR', {minimumFractionDigits: 2})}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
