import React from 'react';
import { AdminLayout } from '@/components/AdminLayout';
import { useOrders } from '@/hooks/use-orders';
import { format } from 'date-fns';

export default function AdminOrders() {
  const { data: orders, isLoading } = useOrders();

  return (
    <AdminLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold mb-2">Order Inquiries</h1>
        <p className="text-gray-500">View customer requests for handmade products.</p>
      </div>

      <div className="space-y-4">
        {isLoading ? (
          <div className="p-8 text-center text-gray-500">Loading orders...</div>
        ) : orders && orders.length > 0 ? (
          orders.map(order => (
            <div key={order.id} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col md:flex-row gap-6">
              <div className="flex-1">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-bold text-lg">{order.fullName}</h3>
                    <p className="text-sm text-gray-500 flex gap-4 mt-1">
                      <span>📞 {order.phone}</span>
                      <span>✉️ {order.email}</span>
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="px-3 py-1 bg-orange-100 text-orange-700 text-xs font-bold rounded-full uppercase tracking-wider">
                      {order.status}
                    </span>
                    <p className="text-xs text-gray-400 mt-2">{format(new Date(order.createdAt), 'MMM dd, yyyy HH:mm')}</p>
                  </div>
                </div>
                
                <div className="bg-gray-50 p-4 rounded-lg text-sm mb-4 whitespace-pre-wrap font-mono">
                  {order.items}
                </div>

                <div className="flex justify-between items-end border-t border-gray-100 pt-4 mt-4">
                  <div className="max-w-md">
                    <p className="text-xs text-gray-500 font-bold uppercase mb-1">Delivery Address</p>
                    <p className="text-sm text-gray-800">{order.address}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-500 font-bold uppercase mb-1">Total Estimated</p>
                    <p className="text-xl font-bold text-primary">₹{order.totalAmount}</p>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="bg-white p-12 text-center rounded-xl border border-dashed text-gray-500">
            No order inquiries yet.
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
