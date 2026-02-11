'use client';

import {Button} from '@/components/ui/button';
import {useCart} from '@/contexts/cart-context';
import {Link, usePathname, useRouter} from '@/i18n/routing';
import {Coffee, MapPin, ShoppingCart} from 'lucide-react';
import {useLocale} from 'next-intl';

export function Header() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const {totalItems} = useCart();

  const toggleLanguage = () => {
    const nextLocale = locale === 'en' ? 'pt-br' : 'en';
    router.replace(pathname, {locale: nextLocale});
  };

  return (
    <header className="min-h-24 pt-4 sticky top-0 z-50 w-full border-b border-stone-800 bg-stone-900/95 backdrop-blur supports-[backdrop-filter]:bg-stone-900/80">
      <div className="max-w-7xl mx-auto px-4 flex h-16 items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <Coffee className="h-8 w-8 text-purple-500" />
          <span className="font-baloo text-2xl font-bold text-white">Coffee Delivery</span>
        </Link>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {/* Location */}
          <div className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-md bg-purple-900/30 text-purple-300 text-sm font-medium border border-purple-800">
            <MapPin className="h-4 w-4" />
            <span>Peruíbe, SP</span>
          </div>

          {/* Cart */}
          <Link href="/checkout">
            <Button variant="outline" size="icon" className="relative border-stone-700 hover:bg-stone-800">
              <ShoppingCart className="h-5 w-5" />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-purple-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Button>
          </Link>

          {/* Language Toggle */}
          <Button
            onClick={toggleLanguage}
            variant="outline"
            size="sm"
            className="uppercase font-semibold border-stone-700 hover:bg-stone-800"
          >
            {locale === 'en' ? 'PT' : 'EN'}
          </Button>
        </div>
      </div>
    </header>
  );
}
