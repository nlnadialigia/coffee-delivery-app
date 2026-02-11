'use client';

import {Badge} from '@/components/ui/badge';
import {Button} from '@/components/ui/button';
import {Card, CardContent, CardFooter, CardHeader} from '@/components/ui/card';
import {useCart} from '@/contexts/cart-context';
import {Minus, Plus, ShoppingCart} from 'lucide-react';
import Image from 'next/image';
import {useState} from 'react';

export interface CoffeeCardProps {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  tags: string[];
}

export function CoffeeCard({id, name, description, price, image, tags}: CoffeeCardProps) {
  const [quantity, setQuantity] = useState(1);
  const {addToCart} = useCart();

  const handleIncrement = () => setQuantity((prev) => prev + 1);
  const handleDecrement = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

  const handleAddToCart = () => {
    addToCart({
      id,
      name,
      price,
      quantity,
      image,
    });
    setQuantity(1); // Reset quantity after adding
  };

  return (
    <Card className="w-[256px] bg-coffee-card border-none rounded-tl-lg rounded-tr-[36px] rounded-bl-[36px] rounded-br-lg flex flex-col items-center text-center p-5 pt-0 group transition-all hover:scale-105">
      <CardHeader className="p-0 -mt-5">
        <Image
          src={image}
          alt={name}
          width={120}
          height={120}
          className="mb-3 object-contain"
        />
        <div className="flex gap-1 justify-center flex-wrap">
          {tags.map((tag) => (
            <Badge
              key={tag}
              variant="secondary"
              className="bg-coffee-yellow-light text-coffee-yellow-dark hover:bg-coffee-yellow-light uppercase font-bold text-[10px] px-2 py-1 rounded-full"
            >
              {tag}
            </Badge>
          ))}
        </div>
      </CardHeader>

      <CardContent className="p-0 mt-4 flex flex-col gap-2">
        <h3 className="font-baloo text-xl font-bold text-coffee-title leading-tight">
          {name}
        </h3>
        <p className="text-sm text-coffee-label px-1">
          {description}
        </p>
      </CardContent>

      <CardFooter className="p-0 mt-8 w-full flex items-center justify-between">
        <div className="flex items-baseline gap-1 text-coffee-text">
          <span className="text-sm font-normal">R$</span>
          <span className="text-2xl font-extrabold font-baloo">
            {price.toLocaleString('pt-BR', {minimumFractionDigits: 2})}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 bg-coffee-purple-light/20 p-2 rounded-md">
            <button
              onClick={handleDecrement}
              className="text-coffee-purple hover:text-coffee-purple-dark transition-colors"
            >
              <Minus size={14} />
            </button>
            <span className="text-coffee-text w-5 font-bold text-sm">
              {quantity}
            </span>
            <button
              onClick={handleIncrement}
              className="text-coffee-purple hover:text-coffee-purple-dark transition-colors"
            >
              <Plus size={14} />
            </button>
          </div>

          <Button
            onClick={handleAddToCart}
            size="icon"
            className="bg-coffee-purple-dark hover:bg-coffee-purple text-white transition-all"
          >
            <ShoppingCart size={22} fill="currentColor" />
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
