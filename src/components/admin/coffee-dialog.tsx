'use client';

import {upsertCoffee} from '@/app/actions/admin-coffees';
import {Button} from '@/components/ui/button';
import {Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger} from '@/components/ui/dialog';
import {Input} from '@/components/ui/input';
import {Label} from '@/components/ui/label';
import {Textarea} from '@/components/ui/textarea';
import {Loader2, Plus} from 'lucide-react';
import {useRouter} from 'next/navigation';
import React, {useState} from 'react';
import {toast} from 'sonner';

interface CoffeeDialogProps {
  coffee?: any;
  categories: any[];
  trigger?: React.ReactNode;
}

export function CoffeeDialog({coffee, categories, trigger}: CoffeeDialogProps) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const categoryIds = formData.getAll('categoryIds') as string[];

    const data = {
      id: coffee?.id,
      name_en: formData.get('name_en'),
      name_pt: formData.get('name_pt'),
      description_en: formData.get('description_en'),
      description_pt: formData.get('description_pt'),
      price: formData.get('price'),
      image_url: formData.get('image_url'),
      categoryIds,
    };

    const result = await upsertCoffee(data);
    setLoading(false);

    if (result.success) {
      setOpen(false);
      router.refresh();
      toast.success(coffee ? 'Produto atualizado com sucesso!' : 'Produto criado com sucesso!');
    } else {
      toast.error(result.error || 'Erro ao salvar produto');
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger || (
          <Button className="bg-purple-600 hover:bg-purple-700 text-white gap-2">
            <Plus size={18} />
            Add New Coffee
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px] bg-stone-800 border-stone-700 text-white">
        <DialogHeader>
          <DialogTitle className="font-baloo text-xl text-white">
            {coffee ? 'Edit Coffee' : 'Add New Coffee'}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="grid gap-6 py-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="name_en" className="text-stone-300">Name (EN)</Label>
              <Input id="name_en" name="name_en" defaultValue={coffee?.name_en} className="bg-stone-700 border-stone-600 text-white" required />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="name_pt" className="text-stone-300">Name (PT)</Label>
              <Input id="name_pt" name="name_pt" defaultValue={coffee?.name_pt} className="bg-stone-700 border-stone-600 text-white" required />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="description_en" className="text-stone-300">Description (EN)</Label>
            <Textarea id="description_en" name="description_en" defaultValue={coffee?.description_en} className="bg-stone-700 border-stone-600 text-white min-h-[80px]" required />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="description_pt" className="text-stone-300">Description (PT)</Label>
            <Textarea id="description_pt" name="description_pt" defaultValue={coffee?.description_pt} className="bg-stone-700 border-stone-600 text-white min-h-[80px]" required />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="price" className="text-stone-300">Price (R$)</Label>
              <Input id="price" name="price" type="number" step="0.01" defaultValue={Number(coffee?.price || 0)} className="bg-stone-700 border-stone-600 text-white" required />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="image_url" className="text-stone-300">Image URL (External Link)</Label>
              <Input id="image_url" name="image_url" placeholder="https://images.unsplash.com/..." defaultValue={coffee?.image_url} className="bg-stone-700 border-stone-600 text-white" required />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <Label className="text-stone-300">Categories</Label>
            <div className="flex flex-wrap gap-3 p-3 bg-stone-700/50 rounded-md border border-stone-600">
              {categories.map((cat) => (
                <div key={cat.id} className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id={`cat-${cat.id}`}
                    name="categoryIds"
                    value={cat.id}
                    defaultChecked={coffee?.categories?.some((c: any) => c.id === cat.id)}
                    className="w-4 h-4 rounded border-stone-500 bg-stone-700 text-purple-600"
                  />
                  <label htmlFor={`cat-${cat.id}`} className="text-sm text-stone-200 cursor-pointer">
                    {cat.name_en}
                  </label>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-stone-700">
            <Button type="button" variant="ghost" onClick={() => setOpen(false)} className="text-stone-300 hover:bg-stone-700">
              Cancel
            </Button>
            <Button type="submit" disabled={loading} className="bg-purple-600 hover:bg-purple-700 text-white min-w-[120px]">
              {loading ? <Loader2 className="animate-spin" size={18} /> : (coffee ? 'Save Changes' : 'Create Coffee')}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
