'use server';

import {stripe} from '@/lib/stripe';
import {getLocale} from 'next-intl/server';

export async function createStripeCheckoutSession(items: any[], addressData: any, totalPrice: number) {
  try {
    const locale = await getLocale();
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

    // 1. Create Order in Pending status (storing address and items)
    // We already have a createOrder action, but for Stripe we might want to link it.
    // However, to keep it simple and premium, we'll create the session with metadata.

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: items.map((item) => ({
        price_data: {
          currency: 'brl',
          product_data: {
            name: item.name,
            images: [item.image ? `${baseUrl}${item.image}` : ''],
          },
          unit_amount: Math.round(item.price * 100), // Stripe expects cents
        },
        quantity: item.quantity,
      })),
      mode: 'payment',
      success_url: `${baseUrl}/${locale}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${baseUrl}/${locale}/checkout`,
      metadata: {
        address: JSON.stringify(addressData),
        items: JSON.stringify(items.map(i => ({id: i.id, quantity: i.quantity}))),
      },
    });

    return {success: true, url: session.url};
  } catch (error) {
    console.error('Stripe session creation failed:', error);
    return {success: false, error: 'Failed to initialize payment'};
  }
}
