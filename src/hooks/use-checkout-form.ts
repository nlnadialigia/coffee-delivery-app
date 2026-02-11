'use client';

import {createOrder} from '@/app/actions/checkout';
import {createStripeCheckoutSession} from '@/app/actions/stripe';
import {useCart} from '@/contexts/cart-context';
import {useRouter} from '@/i18n/routing';
import {zodResolver} from '@hookform/resolvers/zod';
import {useLocale} from 'next-intl';
import {useForm} from 'react-hook-form';
import {toast} from 'sonner';
import {z} from 'zod';

const checkoutFormSchema = z.object({
  deliveryType: z.enum(['pickup', 'delivery']),
  cep: z.string().optional(),
  street: z.string().optional(),
  number: z.string().optional(),
  complement: z.string().optional(),
  neighborhood: z.string().optional(),
  city: z.string().optional(),
  uf: z.string().optional(),
  paymentMethod: z.enum(['credit_card', 'debit_card', 'pix']),
}).refine((data) => {
  if (data.deliveryType === 'delivery') {
    return data.cep && data.street && data.number && data.neighborhood && data.city && data.uf;
  }
  return true;
}, {message: 'Preencha todos os campos de endereço para entrega'});

export type CheckoutFormData = z.infer<typeof checkoutFormSchema>;

export function useCheckoutForm() {
  const router = useRouter();
  const {clearCart, cart, totalPrice} = useCart();
  const locale = useLocale();

  const form = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutFormSchema),
    defaultValues: {
      deliveryType: 'delivery',
      paymentMethod: 'credit_card',
      complement: '',
    },
  });

  const handleSubmitOrder = async (data: CheckoutFormData) => {
    if (cart.length === 0) return;

    if (data.paymentMethod === 'credit_card' || data.paymentMethod === 'debit_card') {
      const result = await createStripeCheckoutSession(cart, data, totalPrice);
      if (result.success && result.url) {
        window.location.href = result.url;
        return;
      } else {
        toast.error('Erro ao iniciar pagamento com Stripe. Verifique suas chaves no .env.');
        return;
      }
    }

    const result = await createOrder(data, cart, totalPrice);

    if (result.success) {
      // Save order address to sessionStorage for the success page
      sessionStorage.setItem('coffee-delivery:order-address', JSON.stringify(data));

      clearCart();
      router.push('/checkout/success');
    } else {
      toast.error('Erro ao processar pedido. Tente novamente.');
    }
  };

  return {
    form,
    handleSubmitOrder: form.handleSubmit(handleSubmitOrder),
  };
}
