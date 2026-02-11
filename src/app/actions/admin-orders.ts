'use server';

import {prisma} from '@/lib/prisma';
import {revalidatePath} from 'next/cache';

export async function updateOrderStatus(id: string, status: string) {
  try {
    await prisma.order.update({
      where: {id},
      data: {status},
    });
    revalidatePath('/[locale]/admin/orders', 'page');
    return {success: true};
  } catch (error) {
    console.error('Failed to update order status:', error);
    return {success: false, error: 'Failed to update order status'};
  }
}
