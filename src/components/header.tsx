'use client';

import {useCart} from '@/contexts/cart-context';
import {Link, usePathname, useRouter} from '@/i18n/routing';
import {MapPin, ShoppingCart} from 'lucide-react';
import {useLocale, useTranslations} from 'next-intl';
import Image from 'next/image';

export function Header() {
  const t = useTranslations('HomePage');
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const {totalItems} = useCart();

  const toggleLanguage = () => {
    const nextLocale = locale === 'en' ? 'pt-br' : 'en';
    router.replace(pathname, {locale: nextLocale});
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-sm py-8 px-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/">
          <Image src="/logo.svg" alt="Coffee Delivery" width={85} height={40} />
        </Link>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 p-2 rounded-md bg-coffee-purple-light text-coffee-purple-dark text-sm">
            <MapPin size={22} fill="currentColor" />
            <span>Porto Alegre, RS</span>
          </div>

          <Link href="/checkout" className="p-2 rounded-md bg-coffee-yellow-light text-coffee-yellow-dark relative">
            <ShoppingCart size={22} fill="currentColor" />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-coffee-yellow-dark text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Link>

          <button
            onClick={toggleLanguage}
            className="ml-4 px-3 py-1 rounded border border-coffee-purple text-coffee-purple hover:bg-coffee-purple hover:text-white transition-colors text-sm uppercase font-bold"
          >
            {locale === 'en' ? 'PT' : 'EN'}
          </button>
        </div>
      </div>
    </header>
  );
}
