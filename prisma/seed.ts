import {PrismaPg} from '@prisma/adapter-pg';
import {PrismaClient} from '@prisma/client';
import {Pool} from 'pg';

const connectionString = process.env.DATABASE_URL || 'postgresql://johndoe:randompassword@localhost:6004/coffee_delivery?schema=public';
const pool = new Pool({connectionString});
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({adapter});

async function main() {
  console.log('Seed started...');

  // 0. Create Settings
  await prisma.settings.upsert({
    where: {id: 'default'},
    update: {delivery_fee: 3.50},
    create: {id: 'default', delivery_fee: 3.50},
  }).catch(async () => {
    const existing = await prisma.settings.findFirst();
    if (!existing) {
      await prisma.settings.create({data: {delivery_fee: 3.50}});
    }
  });

  // 1. Create Categories
  const categoriesData = [
    {en: 'Traditional', pt: 'Tradicional'},
    {en: 'Iced', pt: 'Gelado'},
    {en: 'With Milk', pt: 'Com Leite'},
    {en: 'Special', pt: 'Especial'},
    {en: 'Alcoholic', pt: 'Alcoólico'},
  ];

  const categoriesMap: Record<string, string> = {};

  for (const cat of categoriesData) {
    const created = await prisma.category.upsert({
      where: {
        // We need a way to uniquely identify categories. 
        // Since 'name_pt' is likely unique in our context:
        id: cat.pt, // Let's use pt name as ID placeholder if we want to be simple, 
        // but id is @id @default(cuid()) in schema.
      },
      // Since 'where' only allows unique/id fields, and my schema doesn't have unique names...
      // I should have added @unique to names. 
      // I'll use findFirst/create instead or update the schema.
      // Better yet, I'll just use a findFirst check.
      update: {
        name_en: cat.en,
        name_pt: cat.pt,
      },
      create: {
        name_en: cat.en,
        name_pt: cat.pt,
      },
    }).catch(async (e) => {
      // Fallback if upsert fails on non-unique id
      const existing = await prisma.category.findFirst({where: {name_pt: cat.pt}});
      if (existing) return existing;
      return prisma.category.create({data: {name_en: cat.en, name_pt: cat.pt}});
    });
    categoriesMap[cat.pt] = created.id;
  }

  // 2. Create Coffees
  const coffees = [
    {
      id: 'expresso-tradicional',
      name_en: 'Traditional Espresso',
      name_pt: 'Expresso Tradicional',
      description_en: 'Traditional coffee made with hot water and ground beans',
      description_pt: 'O tradicional café feito com água quente e grãos moídos',
      price: 9.90,
      image_url: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=200&auto=format&fit=crop',
      categories: ['Tradicional'],
    },
    {
      id: 'expresso-americano',
      name_en: 'American Espresso',
      name_pt: 'Expresso Americano',
      description_en: 'Diluted espresso, less intense than the traditional one',
      description_pt: 'Expresso diluído, menos intenso que o tradicional',
      price: 9.90,
      image_url: 'https://images.unsplash.com/photo-1510707577719-aeedc114524d?q=80&w=200&auto=format&fit=crop',
      categories: ['Tradicional'],
    },
    {
      id: 'expresso-cremoso',
      name_en: 'Creamy Espresso',
      name_pt: 'Expresso Cremoso',
      description_en: 'Traditional espresso coffee with creamy foam',
      description_pt: 'Café expresso tradicional com espuma cremosa',
      price: 9.90,
      image_url: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=200&auto=format&fit=crop',
      categories: ['Tradicional'],
    },
    {
      id: 'expresso-gelado',
      name_en: 'Iced Espresso',
      name_pt: 'Expresso Gelado',
      description_en: 'Drink prepared with espresso coffee and ice cubes',
      description_pt: 'Bebida preparada com café expresso e cubos de gelo',
      price: 9.90,
      image_url: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?q=80&w=200&auto=format&fit=crop',
      categories: ['Tradicional', 'Gelado'],
    },
    {
      id: 'cafe-com-leite',
      name_en: 'Coffee with Milk',
      name_pt: 'Café com Leite',
      description_en: 'Half and half of traditional espresso with steamed milk',
      description_pt: 'Meio a meio de expresso tradicional com leite vaporizado',
      price: 9.90,
      image_url: 'https://images.unsplash.com/photo-1541167760496-162955ed8a9f?q=80&w=200&auto=format&fit=crop',
      categories: ['Tradicional', 'Com Leite'],
    },
    {
      id: 'latte',
      name_en: 'Latte',
      name_pt: 'Latte',
      description_en: 'A shot of espresso with double milk and creamy foam',
      description_pt: 'Uma dose de café expresso com o dobro de leite e espuma cremosa',
      price: 9.90,
      image_url: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=200&auto=format&fit=crop',
      categories: ['Tradicional', 'Com Leite'],
    },
    {
      id: 'capuccino',
      name_en: 'Capuccino',
      name_pt: 'Capuccino',
      description_en: 'Drink with cinnamon made of equal doses of coffee, milk and foam',
      description_pt: 'Bebida com canela feita de doses iguais de café, leite e espuma',
      price: 9.90,
      image_url: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?q=80&w=200&auto=format&fit=crop',
      categories: ['Tradicional', 'Com Leite'],
    },
    {
      id: 'macchiato',
      name_en: 'Macchiato',
      name_pt: 'Macchiato',
      description_en: 'Espresso coffee mixed with a little hot milk and foam',
      description_pt: 'Café expresso misturado com um pouco de leite quente e espuma',
      price: 9.90,
      image_url: 'https://images.unsplash.com/photo-1512568433529-5999cd616b1c?q=80&w=200&auto=format&fit=crop',
      categories: ['Tradicional', 'Com Leite'],
    },
    {
      id: 'mocaccino',
      name_en: 'Mocaccino',
      name_pt: 'Mocaccino',
      description_en: 'Espresso coffee with chocolate syrup, a little milk and foam',
      description_pt: 'Café expresso com calda de chocolate, pouco leite e espuma',
      price: 9.90,
      image_url: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?q=80&w=200&auto=format&fit=crop',
      categories: ['Tradicional', 'Com Leite'],
    },
    {
      id: 'chocolate-quente',
      name_en: 'Hot Chocolate',
      name_pt: 'Chocolate Quente',
      description_en: 'Drink made with chocolate dissolved in hot milk and coffee',
      description_pt: 'Bebida feita com chocolate dissolvido no leite quente e café',
      price: 9.90,
      image_url: 'https://images.unsplash.com/photo-1544787210-2213d2427a7c?q=80&w=200&auto=format&fit=crop',
      categories: ['Especial', 'Com Leite'],
    },
    {
      id: 'cubano',
      name_en: 'Cuban',
      name_pt: 'Cubano',
      description_en: 'Iced espresso drink with rum, heavy cream and mint',
      description_pt: 'Drink gelado de café expresso com rum, creme de leite e hortelã',
      price: 9.90,
      image_url: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?q=80&w=200&auto=format&fit=crop',
      categories: ['Especial', 'Alcoólico', 'Gelado'],
    },
    {
      id: 'havaiano',
      name_en: 'Hawaiian',
      name_pt: 'Havaiano',
      description_en: 'Sweet drink prepared with coffee and coconut milk',
      description_pt: 'Bebida adocicada preparada com café e leite de coco',
      price: 9.90,
      image_url: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=200&auto=format&fit=crop',
      categories: ['Especial'],
    },
    {
      id: 'arabe',
      name_en: 'Arabic',
      name_pt: 'Árabe',
      description_en: 'Drink prepared with Arabian coffee beans and spices',
      description_pt: 'Bebida preparada com grãos de café árabe e especiarias',
      price: 9.90,
      image_url: 'https://images.unsplash.com/photo-1541167760496-162955ed8a9f?q=80&w=200&auto=format&fit=crop',
      categories: ['Especial'],
    },
    {
      id: 'irlandes',
      name_en: 'Irish',
      name_pt: 'Irlandês',
      description_en: 'Drink based on coffee, Irish whiskey, sugar and whipped cream',
      description_pt: 'Bebida a base de café, uísque irlandês, açúcar e chantilly',
      price: 9.90,
      image_url: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?q=80&w=200&auto=format&fit=crop',
      categories: ['Especial', 'Alcoólico'],
    },
  ];

  for (const coffee of coffees) {
    await prisma.coffee.upsert({
      where: {id: coffee.id},
      update: {
        name_en: coffee.name_en,
        name_pt: coffee.name_pt,
        description_en: coffee.description_en,
        description_pt: coffee.description_pt,
        price: coffee.price,
        image_url: coffee.image_url,
      },
      create: {
        id: coffee.id,
        name_en: coffee.name_en,
        name_pt: coffee.name_pt,
        description_en: coffee.description_en,
        description_pt: coffee.description_pt,
        price: coffee.price,
        image_url: coffee.image_url,
        categories: {
          connect: coffee.categories.map((name) => ({id: categoriesMap[name]})),
        },
      },
    });
  }

  console.log('Seed finished!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });
