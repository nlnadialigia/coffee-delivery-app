'use client';

import {deleteCoffee} from '@/app/actions/admin-coffees';
import {Button} from '@/components/ui/button';
import {Trash2} from 'lucide-react';
import {useRouter} from 'next/navigation';
import {toast} from 'sonner';

export function DeleteCoffeeButton({coffeeId}: {coffeeId: string}) {
  const router = useRouter();

  const handleDelete = async () => {
    const result = await deleteCoffee(coffeeId);
    if (result.success) {
      toast.success('Produto excluído com sucesso!');
      router.refresh();
    } else {
      toast.error('Erro ao excluir produto');
    }
  };

  return (
    <Button
      onClick={handleDelete}
      variant="ghost"
      size="icon"
      className="h-8 w-8 text-stone-400 hover:text-red-400 hover:bg-red-900/20"
    >
      <Trash2 size={16} />
    </Button>
  );
}
