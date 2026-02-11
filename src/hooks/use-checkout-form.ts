'use client';

import {createOrder} from '@/app/actions/checkout';
import {createStripeCheckoutSession} from '@/app/actions/stripe';
import {useCart} from '@/contexts/cart-context';
import {useRouter} from '@/i18n/routing';
import {zodResolver} from '@hookform/resolvers/zod';
import {useLocale} from 'next-intl';
import {useForm} from 'react-hook-form';
import {z} from 'zod';

const checkoutFormSchema = z.object({
  cep: z.string().min(8, 'CEP obrigatório'),
  street: z.string().min(1, 'Rua obrigatória'),
  number: z.string().min(1, 'Número obrigatório'),
  complement: z.string().optional(),
  neighborhood: z.string().min(1, 'Bairro obrigatório'),
  city: z.string().min(1, 'Cidade obrigatória'),
  uf: z.string().min(2, 'UF obrigatória').max(2),
  paymentMethod: z.enum(['credit', 'debit', 'cash']),
});

export type CheckoutFormData = z.infer<typeof checkoutFormSchema>;

export function useCheckoutForm() {
  const router = useRouter();
  const {clearCart, cart, totalPrice} = useCart();
  const locale = useLocale();

  const form = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutFormSchema),
    defaultValues: {
      paymentMethod: 'credit',
      complement: '',
    },
  });

  const handleSubmitOrder = async (data: CheckoutFormData) => {
    if (cart.length === 0) return;

    if (data.paymentMethod === 'credit' || data.paymentMethod === 'debit') {
      const result = await createStripeCheckoutSession(cart, data, totalPrice);
      if (result.success && result.url) {
        window.location.href = result.url;
        return;
      } else {
        alert('Erro ao iniciar pagamento com Stripe. Verifique suas chaves no .env.');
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
      alert('Erro ao processar pedido. Tente novamente.');
    }
  };

  return {
    form,
    handleSubmitOrder: form.handleSubmit(handleSubmitOrder),
  };
}
