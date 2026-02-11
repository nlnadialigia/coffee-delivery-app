'use server';

import {prisma} from '@/lib/prisma';
import {revalidatePath} from 'next/cache';

export async function upsertCategory(data: any) {
  try {
    if (data.id) {
      await prisma.category.update({
        where: {id: data.id},
        data: {
          name_en: data.name_en,
          name_pt: data.name_pt,
        },
      });
    } else {
      await prisma.category.create({
        data: {
          name_en: data.name_en,
          name_pt: data.name_pt,
        },
      });
    }
    revalidatePath('/admin/categories');
    return {success: true};
  } catch (error) {
    return {success: false, error: 'Failed to save category'};
  }
}

export async function deleteCategory(id: string) {
  try {
    await prisma.category.delete({where: {id}});
    revalidatePath('/admin/categories');
    return {success: true};
  } catch (error) {
    return {success: false, error: 'Failed to delete category'};
  }
}
