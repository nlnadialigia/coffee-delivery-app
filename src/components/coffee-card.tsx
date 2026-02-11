'use client';

import {Badge} from '@/components/ui/badge';
import {Button} from '@/components/ui/button';
import {Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle} from '@/components/ui/card';
import {useCart} from '@/contexts/cart-context';
import {Minus, Plus, ShoppingCart} from 'lucide-react';
import {useTranslations} from 'next-intl';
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
  const t = useTranslations('HomePage');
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
    setQuantity(1);
  };

  return (
    <Card className="w-full max-w-sm hover:shadow-2xl transition-all duration-300 bg-stone-800 border-stone-700 shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:shadow-[0_20px_60px_rgb(0,0,0,0.3)] hover:-translate-y-1">
      <CardHeader className="flex flex-col items-center space-y-4 pb-4">
        {/* Circular Image with embossed effect */}
        <div className="relative w-32 h-32 rounded-full overflow-hidden bg-gradient-to-br from-stone-700 to-stone-800 border-4 border-stone-700 shadow-[inset_0_2px_8px_rgba(0,0,0,0.3),0_4px_12px_rgba(0,0,0,0.4)]">
          <Image
            src={image}
            alt={name}
            fill
            className="object-cover"
          />
        </div>

        {/* Centered Badges - Fixed height */}
        <div className="flex gap-2 justify-center flex-wrap min-h-[24px]">
          {tags.map((tag) => (
            <Badge
              key={tag}
              variant="secondary"
              className="text-xs bg-stone-700 text-stone-200 border-stone-600"
            >
              {tag}
            </Badge>
          ))}
        </div>
      </CardHeader>

      <CardContent className="text-center space-y-2">
        <CardTitle className="text-xl text-white">{name}</CardTitle>
        <CardDescription className="text-sm text-stone-400 min-h-[40px] line-clamp-2">{description}</CardDescription>
      </CardContent>

      <CardFooter className="flex flex-col gap-4">
        <div className="text-center w-full">
          <span className="text-3xl font-bold text-purple-400">
            R$ {price.toLocaleString('pt-BR', {minimumFractionDigits: 2})}
          </span>
        </div>

        <div className="flex items-center justify-between w-full gap-3">
          {/* Quantity Controls */}
          <div className="flex items-center gap-2 border border-stone-600 rounded-md p-1 bg-stone-700/50">
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={handleDecrement}
              className="h-8 w-8 hover:bg-stone-600"
            >
              <Minus className="h-4 w-4" />
            </Button>
            <span className="w-8 text-center font-semibold text-white">
              {quantity}
            </span>
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={handleIncrement}
              className="h-8 w-8 hover:bg-stone-600"
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>

          {/* Add to Cart Button */}
          <Button
            onClick={handleAddToCart}
            className="flex-1 bg-purple-600 hover:bg-purple-700 shadow-lg hover:shadow-purple-900/50"
          >
            <ShoppingCart className="h-4 w-4 mr-2" />
            {t('addToCart')}
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
