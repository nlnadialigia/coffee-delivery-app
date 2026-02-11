import {updateOrderStatus} from '@/app/actions/admin-orders';
import {Badge} from '@/components/ui/badge';
import {Button} from '@/components/ui/button';
import {Table, TableBody, TableCell, TableHead, TableHeader, TableRow} from '@/components/ui/table';
import {prisma} from '@/lib/prisma';
import {cn} from "@/lib/utils";
import {Clock, Eye, Truck} from 'lucide-react';

export default async function AdminOrdersPage() {
  const orders = await prisma.order.findMany({
    include: {
      items: {
        include: {
          coffee: true,
        },
      },
    },
    orderBy: {
      created_at: 'desc',
    },
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20';
      case 'paid': return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
      case 'delivered': return 'bg-green-500/10 text-green-500 border-green-500/20';
      default: return 'bg-coffee-label/10 text-coffee-label border-coffee-label/20';
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h2 className="text-coffee-title font-baloo text-2xl font-bold">Orders Management</h2>
        <p className="text-coffee-label text-sm">Track and update the status of customer purchases.</p>
      </div>

      <div className="bg-coffee-card rounded-lg border border-coffee-input/20 overflow-hidden">
        <Table>
          <TableHeader className="bg-coffee-input/10">
            <TableRow className="border-coffee-input/20 hover:bg-transparent">
              <TableHead className="text-coffee-title font-bold">Order ID</TableHead>
              <TableHead className="text-coffee-title font-bold">Date</TableHead>
              <TableHead className="text-coffee-title font-bold">Customer Info</TableHead>
              <TableHead className="text-coffee-title font-bold">Items</TableHead>
              <TableHead className="text-coffee-title font-bold">Status</TableHead>
              <TableHead className="text-coffee-title font-bold text-right">Total</TableHead>
              <TableHead className="text-coffee-title font-bold text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orders.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-20 text-coffee-label italic">
                  No orders found.
                </TableCell>
              </TableRow>
            ) : (
              orders.map((order) => (
                <TableRow key={order.id} className="border-coffee-input/10 hover:bg-coffee-input/5 transition-colors">
                  <TableCell className="font-mono text-xs text-coffee-purple">
                    #{order.id.slice(-8).toUpperCase()}
                  </TableCell>
                  <TableCell className="text-coffee-text text-xs">
                    {new Date(order.created_at).toLocaleDateString()} {new Date(order.created_at).toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'})}
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col">
                      <span className="text-coffee-subtitle text-sm font-medium">{order.city}, {order.state}</span>
                      <span className="text-coffee-label text-xs">{order.street}, {order.number}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-coffee-text text-sm">
                    {order.items.length} {order.items.length === 1 ? 'item' : 'items'}
                  </TableCell>
                  <TableCell>
                    <Badge className={cn("border uppercase text-[10px] font-bold", getStatusColor(order.status))}>
                      {order.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right text-coffee-subtitle font-bold whitespace-nowrap">
                    R$ {Number(order.total).toLocaleString('pt-BR', {minimumFractionDigits: 2})}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      {order.status === 'pending' && (
                        <form action={async () => {
                          'use server';
                          await updateOrderStatus(order.id, 'paid');
                        }}>
                          <Button type="submit" variant="ghost" size="icon" className="h-8 w-8 text-coffee-label hover:text-blue-500 hover:bg-blue-500/10" title="Mark as Paid">
                            <Clock size={16} />
                          </Button>
                        </form>
                      )}
                      {order.status === 'paid' && (
                        <form action={async () => {
                          'use server';
                          await updateOrderStatus(order.id, 'delivered');
                        }}>
                          <Button type="submit" variant="ghost" size="icon" className="h-8 w-8 text-coffee-label hover:text-green-500 hover:bg-green-500/10" title="Mark as Delivered">
                            <Truck size={16} />
                          </Button>
                        </form>
                      )}
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-coffee-label hover:text-coffee-purple hover:bg-coffee-purple-light/10" title="View Details">
                        <Eye size={16} />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
