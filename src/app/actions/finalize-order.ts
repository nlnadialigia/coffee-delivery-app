'use server';

import {prisma} from '@/lib/prisma';
import {stripe} from '@/lib/stripe';
import {Prisma} from '@prisma/client';

export async function finalizeOrderFromSession(sessionId: string) {
  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId);

    if (session.payment_status !== 'paid') {
      return {success: false, error: 'Payment not completed'};
    }

    const {address, items} = session.metadata || {};
    if (!address || !items) {
      return {success: false, error: 'Missing metadata'};
    }

    const addressData = JSON.parse(address);
    const itemsData = JSON.parse(items);

    // Check if order already exists (to avoid duplicates on refresh)
    // We can use session_id as a unique reference if we add it to the schema,
    // or just rely on metadata check.

    const existingOrder = await prisma.order.findFirst({
      where: {
        zip_code: addressData.cep,
        street: addressData.street,
        number: addressData.number,
        total: new Prisma.Decimal(session.amount_total! / 100),
      },
    });

    if (existingOrder) {
      return {
        success: true,
        order: {
          ...existingOrder,
          total: Number(existingOrder.total),
        },
        address: addressData,
      };
    }

    const order = await prisma.order.create({
      data: {
        payment_method: 'credit', // Stored as 'credit' for Stripe
        delivery_type: addressData.deliveryType || 'delivery',
        total: new Prisma.Decimal(session.amount_total! / 100),
        zip_code: addressData.cep,
        street: addressData.street,
        number: addressData.number,
        complement: addressData.complement,
        neighborhood: addressData.neighborhood,
        city: addressData.city,
        state: addressData.uf,
        status: 'paid',
        items: {
          create: itemsData.map((item: any) => ({
            quantity: item.quantity,
            price: new Prisma.Decimal(item.price),
            coffee_id: item.id,
          })),
        },
      },
    });

    return {
      success: true,
      order: {
        ...order,
        total: Number(order.total),
      },
      address: addressData,
    };
  } catch (error) {
    console.error('Failed to finalize order:', error);
    return {success: false, error: 'Failed to finalize order'};
  }
}
