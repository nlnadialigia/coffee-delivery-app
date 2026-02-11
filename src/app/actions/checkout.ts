'use server';

import {CheckoutFormData} from '@/hooks/use-checkout-form';
import {prisma} from '@/lib/prisma';
import {Prisma} from '@prisma/client';

export async function createOrder(data: CheckoutFormData, items: any[], totalPrice: number) {
  try {
    const settings = await prisma.settings.findFirst();
    const deliveryFee = data.deliveryType === 'delivery' ? Number(settings?.delivery_fee || 0) : 0;

    const order = await prisma.order.create({
      data: {
        payment_method: data.paymentMethod,
        delivery_type: data.deliveryType,
        total: new Prisma.Decimal(totalPrice + deliveryFee),
        zip_code: data.deliveryType === 'delivery' ? data.cep : null,
        street: data.deliveryType === 'delivery' ? data.street : null,
        number: data.deliveryType === 'delivery' ? data.number : null,
        complement: data.deliveryType === 'delivery' ? data.complement : null,
        neighborhood: data.deliveryType === 'delivery' ? data.neighborhood : null,
        city: data.deliveryType === 'delivery' ? data.city : null,
        state: data.deliveryType === 'delivery' ? data.uf : null,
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

export async function confirmPixPayment(orderId: string) {
  try {
    await prisma.order.update({
      where: {id: orderId},
      data: {status: 'paid'},
    });
    return {success: true};
  } catch (error) {
    console.error('Failed to confirm PIX payment:', error);
    return {success: false};
  }
}
