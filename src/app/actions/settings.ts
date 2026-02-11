'use server';

import {prisma} from '@/lib/prisma';
import {revalidatePath} from 'next/cache';

export async function getSettings() {
  const settings = await prisma.settings.findFirst();
  if (!settings) return null;
  return {
    ...settings,
    delivery_fee: Number(settings.delivery_fee),
  };
}

export async function updateSettings(deliveryFee: number) {
  const settings = await prisma.settings.findFirst();
  
  if (settings) {
    await prisma.settings.update({
      where: {id: settings.id},
      data: {delivery_fee: deliveryFee},
    });
  } else {
    await prisma.settings.create({
      data: {delivery_fee: deliveryFee},
    });
  }
  
  revalidatePath('/admin/settings');
  revalidatePath('/checkout');
  return {success: true};
}
