'use server';

import {prisma} from '@/lib/prisma';

export async function getLatestOrder() {
  try {
    const order = await prisma.order.findFirst({
      orderBy: {created_at: 'desc'},
      include: {
        items: {
          include: {
            coffee: true,
          },
        },
      },
    });

    if (!order) return {success: false, order: null};

    // Convert Decimal to number for client component
    const serializedOrder = {
      ...order,
      total: Number(order.total),
      items: order.items.map(item => ({
        ...item,
        price: Number(item.price),
        coffee: {
          ...item.coffee,
          price: Number(item.coffee.price),
        },
      })),
    };

    return {success: true, order: serializedOrder};
  } catch (error) {
    console.error('Failed to get latest order:', error);
    return {success: false, order: null};
  }
}
