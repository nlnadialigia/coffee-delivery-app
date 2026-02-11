import {CoffeeCard} from '@/components/coffee-card';
import {prisma} from '@/lib/prisma';
import {Coffee as CoffeeIcon, Package, ShoppingCart, Timer} from 'lucide-react';
import {getLocale, getTranslations} from 'next-intl/server';

export default async function HomePage() {
  const t = await getTranslations('HomePage');
  const locale = await getLocale();

  const coffees = await prisma.coffee.findMany({
    include: {
      categories: true,
    },
  });

  const infoItems = [
    {
      icon: ShoppingCart,
      text: t('delivery'),
      iconBg: 'bg-amber-500',
    },
    {
      icon: Package,
      text: t('package'),
      iconBg: 'bg-stone-600',
    },
    {
      icon: Timer,
      text: t('timer'),
      iconBg: 'bg-amber-400',
    },
    {
      icon: CoffeeIcon,
      text: t('coffee'),
      iconBg: 'bg-purple-600',
    },
  ];

  return (
    <main className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative py-16 bg-gradient-to-b from-purple-900/20 to-stone-900">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white">
              {t('title')}
            </h1>
            <p className="text-lg md:text-xl text-stone-300 max-w-2xl mx-auto">
              {t('subtitle')}
            </p>

            {/* Info Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8">
              {infoItems.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div key={index} className="flex flex-col items-center gap-2 text-stone-200">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white ${item.iconBg}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-sm font-medium text-center">{item.text}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Coffee List Section */}
      <section className="container mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-white mb-8">
          {t('listTitle')}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {coffees.map((coffee) => (
            <CoffeeCard
              key={coffee.id}
              {...{
                id: coffee.id,
                name: locale === 'pt-br' ? coffee.name_pt : coffee.name_en,
                description: locale === 'pt-br' ? coffee.description_pt : coffee.description_en,
                price: Number(coffee.price),
                image: coffee.image_url,
                tags: coffee.categories.map(c => locale === 'pt-br' ? c.name_pt : c.name_en)
              }}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
