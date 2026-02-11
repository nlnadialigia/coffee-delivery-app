import {deleteCoffee} from '@/app/actions/admin-coffees';
import {CoffeeDialog} from '@/components/admin/coffee-dialog';
import {Badge} from '@/components/ui/badge';
import {Button} from '@/components/ui/button';
import {Card, CardContent} from '@/components/ui/card';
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
          <h2 className="text-white font-baloo text-3xl font-bold">Coffee Catalog</h2>
          <p className="text-stone-400 text-sm">Manage your coffee products, prices and categories.</p>
        </div>
        <CoffeeDialog categories={categories} />
      </div>

      <Card className="bg-stone-800 border-stone-700">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="border-stone-700 hover:bg-transparent">
                <TableHead className="text-stone-300 font-semibold w-[80px]">Image</TableHead>
                <TableHead className="text-stone-300 font-semibold">Name</TableHead>
                <TableHead className="text-stone-300 font-semibold">Categories</TableHead>
                <TableHead className="text-stone-300 font-semibold text-right">Price</TableHead>
                <TableHead className="text-stone-300 font-semibold text-right w-[120px]">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {coffees.map((coffee) => (
                <TableRow key={coffee.id} className="border-stone-700/50 hover:bg-stone-700/30 transition-colors">
                  <TableCell>
                    <div className="w-12 h-12 relative rounded-full overflow-hidden bg-stone-700 border border-stone-600">
                      <Image
                        src={coffee.image_url}
                        alt={coffee.name_en}
                        fill
                        className="object-cover"
                      />
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col gap-1">
                      <span className="text-white font-medium">{coffee.name_en}</span>
                      <span className="text-stone-400 text-xs italic">{coffee.name_pt}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1">
                      {coffee.categories.map((cat) => (
                        <Badge
                          key={cat.id}
                          variant="secondary"
                          className="bg-purple-900/30 text-purple-300 text-[10px] border border-purple-800 uppercase"
                        >
                          {cat.name_en}
                        </Badge>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell className="text-right text-white font-bold">
                    R$ {Number(coffee.price).toLocaleString('pt-BR', {minimumFractionDigits: 2})}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <CoffeeDialog
                        coffee={coffee}
                        categories={categories}
                        trigger={
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-stone-400 hover:text-purple-400 hover:bg-purple-900/20"
                          >
                            <Edit size={16} />
                          </Button>
                        }
                      />

                      <form action={async () => {
                        'use server';
                        await deleteCoffee(coffee.id);
                      }}>
                        <Button
                          type="submit"
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-stone-400 hover:text-red-400 hover:bg-red-900/20"
                        >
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
