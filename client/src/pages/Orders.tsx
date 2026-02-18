import { useOrders } from "@/hooks/use-orders";
import { Package, Clock, CheckCircle } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function Orders() {
  const { data: orders, isLoading } = useOrders();

  if (isLoading) {
    return <div className="container mx-auto px-4 py-12">Loading orders...</div>;
  }

  if (!orders || orders.length === 0) {
    return (
      <div className="container mx-auto px-4 py-24 text-center">
        <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
          <Package className="w-10 h-10 text-muted-foreground" />
        </div>
        <h1 className="text-2xl font-bold mb-4">No orders yet</h1>
        <Button asChild>
          <Link href="/products">Start Shopping</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold font-display mb-8">Order History</h1>

      <div className="space-y-6">
        {orders.map((order) => (
          <div key={order.id} className="bg-card border rounded-2xl p-6 shadow-sm">
            <div className="flex flex-col md:flex-row justify-between md:items-center mb-6 gap-4">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Order #{order.id}</p>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-lg">
                    ${Number(order.totalAmount).toFixed(2)}
                  </span>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium border
                    ${order.status === 'completed' ? 'bg-green-100 text-green-700 border-green-200' : 
                      order.status === 'pending' ? 'bg-yellow-100 text-yellow-700 border-yellow-200' :
                      'bg-gray-100 text-gray-700'}`
                  }>
                    {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                  </span>
                </div>
              </div>
              <div className="text-sm text-muted-foreground flex items-center gap-2">
                <Clock className="w-4 h-4" />
                {new Date(order.createdAt!).toLocaleDateString(undefined, {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </div>
            </div>
            
            {/* We could expand this to show order items if the API returned them nested */}
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="rounded-lg">
                View Details
              </Button>
              <Button variant="outline" size="sm" className="rounded-lg">
                Track Order
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
