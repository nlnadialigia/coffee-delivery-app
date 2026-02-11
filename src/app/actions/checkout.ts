'use server';

import {CheckoutFormData} from '@/hooks/use-checkout-form';
import {prisma} from '@/lib/prisma';
import {Prisma} from '@prisma/client';

export async function createOrder(data: CheckoutFormData, items: any[], totalPrice: number) {
  try {
    const order = await prisma.order.create({
      data: {
        payment_method: data.paymentMethod,
        total: new Prisma.Decimal(totalPrice + 3.5), // Including delivery fee
        zip_code: data.cep,
        street: data.street,
        number: data.number,
        complement: data.complement,
        neighborhood: data.neighborhood,
        city: data.city,
        state: data.uf,
        status: 'pending',
        items: {
          create: items.map((item) => ({
            quantity: item.quantity,
            price: new Prisma.Decimal(item.price),
            coffee_id: item.id,
          })),
        },
      },
    });

    return {success: true, orderId: order.id};
  } catch (error) {
    console.error('Failed to create order:', error);
    return {success: false, error: 'Failed to create order'};
  }
}
