import {deleteCoffee} from '@/app/actions/admin-coffees';
import {CoffeeDialog} from '@/components/admin/coffee-dialog';
import {Badge} from '@/components/ui/badge';
import {Button} from '@/components/ui/button';
import {Table, TableBody, TableCell, TableHead, TableHeader, TableRow} from '@/components/ui/table';
import {prisma} from '@/lib/prisma';
import {Edit, Trash2} from 'lucide-react';
import Image from 'next/image';

export default async function AdminProductsPage() {
  const [coffees, categories] = await Promise.all([
    prisma.coffee.findMany({
      include: {
        categories: true,
      },
      orderBy: {
        name_en: 'asc',
      },
    }),
    prisma.category.findMany(),
  ]);

  async function handleDelete(id: string) {
    'use server';
    await deleteCoffee(id);
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-coffee-title font-baloo text-2xl font-bold">Coffee Catalog</h2>
          <p className="text-coffee-label text-sm">Manage your coffee products, prices and categories.</p>
        </div>
        <CoffeeDialog categories={categories} />
      </div>

      <div className="bg-coffee-card rounded-lg border border-coffee-input/20 overflow-hidden">
        <Table>
          <TableHeader className="bg-coffee-input/10">
            <TableRow className="border-coffee-input/20 hover:bg-transparent">
              <TableHead className="text-coffee-title font-bold w-[80px]">Image</TableHead>
              <TableHead className="text-coffee-title font-bold">Name</TableHead>
              <TableHead className="text-coffee-title font-bold">Categories</TableHead>
              <TableHead className="text-coffee-title font-bold text-right">Price</TableHead>
              <TableHead className="text-coffee-title font-bold text-right w-[120px]">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {coffees.map((coffee) => (
              <TableRow key={coffee.id} className="border-coffee-input/10 hover:bg-coffee-input/5 transition-colors">
                <TableCell>
                  <div className="w-12 h-12 relative">
                    <Image
                      src={coffee.image_url}
                      alt={coffee.name_en}
                      fill
                      className="object-contain"
                    />
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex flex-col">
                    <span className="text-coffee-title font-medium">{coffee.name_en}</span>
                    <span className="text-coffee-label text-xs italic">{coffee.name_pt}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex flex-wrap gap-1">
                    {coffee.categories.map((cat) => (
                      <Badge key={cat.id} variant="secondary" className="bg-coffee-purple-light/10 text-coffee-purple text-[10px] border-none uppercase">
                        {cat.name_en}
                      </Badge>
                    ))}
                  </div>
                </TableCell>
                <TableCell className="text-right text-coffee-subtitle font-bold">
                  R$ {Number(coffee.price).toLocaleString('pt-BR', {minimumFractionDigits: 2})}
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <CoffeeDialog
                      coffee={coffee}
                      categories={categories}
                      trigger={
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-coffee-label hover:text-coffee-purple hover:bg-coffee-purple-light/10">
                          <Edit size={16} />
                        </Button>
                      }
                    />

                    {/* Delete button wrapper for server action or simple client trigger */}
                    <form action={async () => {
                      'use server';
                      await deleteCoffee(coffee.id);
                    }}>
                      <Button type="submit" variant="ghost" size="icon" className="h-8 w-8 text-coffee-label hover:text-red-400 hover:bg-red-400/10">
                        <Trash2 size={16} />
                      </Button>
                    </form>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
