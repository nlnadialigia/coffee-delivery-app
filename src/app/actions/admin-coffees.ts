'use server';

import {prisma} from '@/lib/prisma';
import {Prisma} from '@prisma/client';
import {revalidatePath} from 'next/cache';

export async function upsertCoffee(data: any) {
  try {
    const {id, name_en, name_pt, description_en, description_pt, price, image_url, categoryIds} = data;

    if (id) {
      // Update
      await prisma.coffee.update({
        where: {id},
        data: {
          name_en,
          name_pt,
          description_en,
          description_pt,
          price: new Prisma.Decimal(price),
          image_url,
          categories: {
            set: categoryIds.map((cid: string) => ({id: cid})),
          },
        },
      });
    } else {
      // Create
      await prisma.coffee.create({
        data: {
          name_en,
          name_pt,
          description_en,
          description_pt,
          price: new Prisma.Decimal(price),
          image_url,
          categories: {
            connect: categoryIds.map((cid: string) => ({id: cid})),
          },
        },
      });
    }

    revalidatePath('/[locale]/admin/products', 'page');
    return {success: true};
  } catch (error) {
    console.error('Failed to upsert coffee:', error);
    return {success: false, error: 'Failed to save coffee'};
  }
}

export async function deleteCoffee(id: string) {
  try {
    await prisma.coffee.delete({
      where: {id},
    });
    revalidatePath('/[locale]/admin/products', 'page');
    return {success: true};
  } catch (error) {
    console.error('Failed to delete coffee:', error);
    return {success: false, error: 'Failed to delete coffee'};
  }
}
