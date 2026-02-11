import {Card, CardContent, CardHeader, CardTitle} from '@/components/ui/card';
import {prisma} from '@/lib/prisma';
import {Coffee, DollarSign, ShoppingBag, TrendingUp} from 'lucide-react';

export default async function AdminDashboardPage() {
  const [totalOrders, totalProducts, totalRevenue] = await Promise.all([
    prisma.order.count(),
    prisma.coffee.count(),
    prisma.order.aggregate({
      _sum: {
        total: true,
      },
    }),
  ]);

  const stats = [
    {
      title: 'Total Revenue',
      value: `R$ ${Number(totalRevenue._sum.total || 0).toLocaleString('pt-BR', {minimumFractionDigits: 2})}`,
      icon: DollarSign,
      color: 'text-green-500',
      bg: 'bg-green-500/10',
    },
    {
      title: 'Orders',
      value: totalOrders.toString(),
      icon: ShoppingBag,
      color: 'text-coffee-purple',
      bg: 'bg-coffee-purple/10',
    },
    {
      title: 'Products',
      value: totalProducts.toString(),
      icon: Coffee,
      color: 'text-coffee-yellow-dark',
      bg: 'bg-coffee-yellow-dark/10',
    },
    {
      title: 'Conversion Rate',
      value: '12.5%',
      icon: TrendingUp,
      color: 'text-blue-500',
      bg: 'bg-blue-500/10',
    },
  ];

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-1">
        <h2 className="text-coffee-title font-baloo text-2xl font-bold">Dashboard Overview</h2>
        <p className="text-coffee-label text-sm">Welcome back! Here is what is happening with your store today.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Card key={stat.title} className="bg-coffee-card border-coffee-input/20">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-coffee-label uppercase tracking-wider">
                {stat.title}
              </CardTitle>
              <div className={cn("p-2 rounded-md", stat.bg)}>
                <stat.icon className={stat.color} size={20} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-coffee-title">{stat.value}</div>
              <p className="text-xs text-coffee-label mt-1">
                <span className="text-green-500 font-medium">+12%</span> from last month
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Activity / Charts Placeholder */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 bg-coffee-card border-coffee-input/20">
          <CardHeader>
            <CardTitle className="text-coffee-title font-baloo">Sales Performance</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px] flex items-center justify-center border-t border-coffee-input/10">
            <p className="text-coffee-label italic text-sm text-center">
              Sales chart visualization would go here.<br />
              (Integrating libraries like Recharts for premium feel)
            </p>
          </CardContent>
        </Card>

        <Card className="bg-coffee-card border-coffee-input/20">
          <CardHeader>
            <CardTitle className="text-coffee-title font-baloo">Best Sellers</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4 border-t border-coffee-input/10 pt-6">
            <p className="text-coffee-label italic text-sm text-center py-10">
              List of top-performing products will be displayed here.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

// Helper to make cn available or import it
import {cn} from "@/lib/utils";
