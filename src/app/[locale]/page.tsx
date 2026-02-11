import {CoffeeCard} from '@/components/coffee-card';
import {prisma} from '@/lib/prisma';
import {Coffee as CoffeeIcon, Package, ShoppingCart, Timer} from 'lucide-react';
import {getLocale, getTranslations} from 'next-intl/server';
import Image from 'next/image';

export default async function HomePage() {
  const t = await getTranslations('HomePage');
  const locale = await getLocale();

  const coffees = await prisma.coffee.findMany({
    include: {
      categories: true,
    },
  });

  // Transform DB data to match CoffeeCard expected props if necessary, 
  // or update CoffeeCard to handle DB structure.
  // I'll update CoffeeCard to be more flexible.

  const infoItems = [
    {
      icon: <ShoppingCart size={16} fill="currentColor" />,
      text: t('delivery'),
      iconBg: 'bg-coffee-yellow-dark',
    },
    {
      icon: <Package size={16} fill="currentColor" />,
      text: t('package'),
      iconBg: 'bg-coffee-text',
    },
    {
      icon: <Timer size={16} fill="currentColor" />,
      text: t('timer'),
      iconBg: 'bg-coffee-yellow',
    },
    {
      icon: <CoffeeIcon size={16} fill="currentColor" />,
      text: t('coffee'),
      iconBg: 'bg-coffee-purple',
    },
  ];

  return (
    <main className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-coffee-background/50 blur-3xl -z-10" />
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col gap-10">
            <div className="flex flex-col gap-4">
              <h1 className="font-baloo text-5xl font-extrabold leading-[130%] text-coffee-title">
                {t('title')}
              </h1>
              <p className="text-xl leading-[130%] text-coffee-subtitle font-normal">
                {t('subtitle')}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-5 gap-x-10">
              {infoItems.map((item, index) => (
                <div key={index} className="flex items-center gap-3 text-coffee-text">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white ${item.iconBg}`}>
                    {item.icon}
                  </div>
                  <span className="leading-[130%]">{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <Image
              src="/Hero.png"
              alt="Coffee Delivery Hero"
              width={476}
              height={360}
              priority
              className="object-contain"
            />
          </div>
        </div>
      </section>

      {/* Coffee List Section */}
      <section className="max-w-7xl mx-auto px-4 py-8 flex flex-col gap-12">
        <h2 className="font-baloo text-[32px] font-extrabold text-coffee-subtitle">
          {t('listTitle')}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-10">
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
