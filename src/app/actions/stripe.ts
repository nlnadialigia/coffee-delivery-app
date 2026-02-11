'use server';

import {prisma} from '@/lib/prisma';
import {stripe} from '@/lib/stripe';
import {getLocale} from 'next-intl/server';

export async function createStripeCheckoutSession(items: any[], addressData: any, totalPrice: number) {
  try {
    const locale = await getLocale();
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

    const settings = await prisma.settings.findFirst();
    const deliveryFee = addressData.deliveryType === 'delivery' ? Number(settings?.delivery_fee || 0) : 0;

    const lineItems = items.map((item) => ({
      price_data: {
        currency: 'brl',
        product_data: {
          name: item.name,
        },
        unit_amount: Math.round(item.price * 100),
      },
      quantity: item.quantity,
    }));

    if (deliveryFee > 0) {
      lineItems.push({
        price_data: {
          currency: 'brl',
          product_data: {
            name: 'Taxa de Entrega',
          },
          unit_amount: Math.round(deliveryFee * 100),
        },
        quantity: 1,
      });
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: lineItems,
      mode: 'payment',
      success_url: `${baseUrl}/${locale}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${baseUrl}/${locale}/checkout`,
      metadata: {
        address: JSON.stringify(addressData),
        items: JSON.stringify(items.map(i => ({id: i.id, quantity: i.quantity, price: i.price}))),
      },
      ui_mode: 'hosted',
      locale: locale === 'pt' ? 'pt-BR' : 'en',
    });

    return {success: true, url: session.url};
  } catch (error) {
    console.error('Stripe session creation failed:', error);
    return {success: false, error: 'Failed to initialize payment'};
  }
}
