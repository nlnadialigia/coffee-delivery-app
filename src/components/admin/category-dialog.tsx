'use client';

import {upsertCategory} from '@/app/actions/admin-categories';
import {Button} from '@/components/ui/button';
import {Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger} from '@/components/ui/dialog';
import {Input} from '@/components/ui/input';
import {Label} from '@/components/ui/label';
import {Loader2, Plus} from 'lucide-react';
import {useRouter} from 'next/navigation';
import {useState} from 'react';
import {toast} from 'sonner';

interface CategoryDialogProps {
  category?: any;
  trigger?: React.ReactNode;
}

export function CategoryDialog({category, trigger}: CategoryDialogProps) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const data = {
      id: category?.id,
      name_en: formData.get('name_en'),
      name_pt: formData.get('name_pt'),
    };

    const result = await upsertCategory(data);
    setLoading(false);

    if (result.success) {
      setOpen(false);
      router.refresh();
      toast.success(category ? 'Categoria atualizada!' : 'Categoria criada!');
    } else {
      toast.error(result.error || 'Erro ao salvar categoria');
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger || (
          <Button className="bg-purple-600 hover:bg-purple-700 text-white gap-2">
            <Plus size={18} />
            Nova Categoria
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px] bg-stone-800 border-stone-700 text-white">
        <DialogHeader>
          <DialogTitle className="font-baloo text-xl text-white">
            {category ? 'Editar Categoria' : 'Nova Categoria'}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="grid gap-4 py-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="name_en" className="text-stone-300">Nome (EN)</Label>
            <Input id="name_en" name="name_en" defaultValue={category?.name_en} className="bg-stone-700 border-stone-600 text-white" required />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="name_pt" className="text-stone-300">Nome (PT)</Label>
            <Input id="name_pt" name="name_pt" defaultValue={category?.name_pt} className="bg-stone-700 border-stone-600 text-white" required />
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <Button type="button" variant="ghost" onClick={() => setOpen(false)} className="text-stone-300 hover:bg-stone-700">
              Cancelar
            </Button>
            <Button type="submit" disabled={loading} className="bg-purple-600 hover:bg-purple-700 text-white min-w-[120px]">
              {loading ? <Loader2 className="animate-spin" size={18} /> : (category ? 'Salvar' : 'Criar')}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
