import {deleteCategory} from '@/app/actions/admin-categories';
import {CategoryDialog} from '@/components/admin/category-dialog';
import {Button} from '@/components/ui/button';
import {Card, CardContent} from '@/components/ui/card';
import {Table, TableBody, TableCell, TableHead, TableHeader, TableRow} from '@/components/ui/table';
import {prisma} from '@/lib/prisma';
import {Edit, Trash2} from 'lucide-react';
import {getTranslations} from 'next-intl/server';

export default async function AdminCategoriesPage() {
  const t = await getTranslations('Admin');
  const categories = await prisma.category.findMany({
    orderBy: {name_en: 'asc'},
  });

  async function handleDelete(id: string) {
    'use server';
    await deleteCategory(id);
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-white font-baloo text-3xl font-bold">Categorias</h2>
          <p className="text-stone-400 text-sm">Gerencie as categorias dos produtos</p>
        </div>
        <CategoryDialog />
      </div>

      <Card className="bg-stone-800 border-stone-700/50">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="border-stone-700/50 hover:bg-transparent">
                <TableHead className="text-stone-300 font-semibold">Nome (EN)</TableHead>
                <TableHead className="text-stone-300 font-semibold">Nome (PT)</TableHead>
                <TableHead className="text-stone-300 font-semibold text-right w-[120px]">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {categories.map((category) => (
                <TableRow key={category.id} className="border-stone-700/50 hover:bg-stone-700/30 transition-colors">
                  <TableCell className="text-white">{category.name_en}</TableCell>
                  <TableCell className="text-white">{category.name_pt}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <CategoryDialog
                        category={category}
                        trigger={
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-stone-400 hover:text-purple-400 hover:bg-purple-400/10">
                            <Edit size={16} />
                          </Button>
                        }
                      />
                      <form action={handleDelete.bind(null, category.id)}>
                        <Button type="submit" variant="ghost" size="icon" className="h-8 w-8 text-stone-400 hover:text-red-400 hover:bg-red-400/10">
                          <Trash2 size={16} />
                        </Button>
                      </form>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
