import { AlertCircle, TrendingUp, Package } from 'lucide-react';

const inventory = [
  {
    id: 1,
    fuelType: 'Petrol',
    available: 8500,
    capacity: 10000,
    reorderLevel: 3000,
    supplier: 'Bharat Petroleum',
    lastRefill: '2026-02-08',
    costPerLiter: 95.50,
  },
  {
    id: 2,
    fuelType: 'Diesel',
    available: 7200,
    capacity: 10000,
    reorderLevel: 3000,
    supplier: 'Indian Oil',
    lastRefill: '2026-02-07',
    costPerLiter: 87.30,
  },
  {
    id: 3,
    fuelType: 'Kerosene',
    available: 1200,
    capacity: 5000,
    reorderLevel: 2000,
    supplier: 'Hindustan Petroleum',
    lastRefill: '2026-01-28',
    costPerLiter: 52.20,
  },
];

const recentDeliveries = [
  { date: '2026-02-08', fuelType: 'Petrol', quantity: 5000, supplier: 'Bharat Petroleum' },
  { date: '2026-02-07', fuelType: 'Diesel', quantity: 4000, supplier: 'Indian Oil' },
  { date: '2026-02-05', fuelType: 'Petrol', quantity: 3000, supplier: 'Bharat Petroleum' },
  { date: '2026-02-03', fuelType: 'Diesel', quantity: 5000, supplier: 'Indian Oil' },
];

export default function Inventory() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Inventory Management</h1>
          <p className="text-gray-600 mt-1">Track fuel stock levels and manage suppliers</p>
        </div>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/30">
          Request Refill
        </button>
      </div>

      {/* Inventory Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {inventory.map((item) => {
          const percentage = (item.available / item.capacity) * 100;
          const needsReorder = item.available <= item.reorderLevel;

          return (
            <div
              key={item.id}
              className={`bg-white rounded-2xl p-6 shadow-sm border-2 transition-all ${
                needsReorder
                  ? 'border-orange-300 bg-orange-50/30'
                  : 'border-gray-100 hover:shadow-md'
              }`}
            >
              {needsReorder && (
                <div className="flex items-center gap-2 mb-4 p-3 bg-orange-100 rounded-xl">
                  <AlertCircle className="w-5 h-5 text-orange-600" />
                  <span className="text-sm font-semibold text-orange-700">
                    Low Stock - Reorder Required
                  </span>
                </div>
              )}

              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{item.fuelType}</h3>
                  <p className="text-sm text-gray-500 mt-1">Supplier: {item.supplier}</p>
                </div>
                <div className="p-3 bg-blue-100 rounded-xl">
                  <Package className="w-6 h-6 text-blue-600" />
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-600">Stock Level</span>
                    <span className="text-sm font-bold text-gray-900">
                      {item.available.toLocaleString()} / {item.capacity.toLocaleString()} L
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${
                        percentage > 50
                          ? 'bg-green-500'
                          : percentage > 30
                          ? 'bg-orange-500'
                          : 'bg-red-500'
                      }`}
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                  <div className="mt-1 text-xs text-gray-500">
                    {percentage.toFixed(1)}% capacity
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Reorder Level</div>
                    <div className="text-sm font-semibold text-gray-900">
                      {item.reorderLevel.toLocaleString()} L
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Cost/Liter</div>
                    <div className="text-sm font-semibold text-gray-900">₹{item.costPerLiter}</div>
                  </div>
                </div>

                <div>
                  <div className="text-xs text-gray-500 mb-1">Last Refill</div>
                  <div className="text-sm text-gray-900">{item.lastRefill}</div>
                </div>

                <div className="pt-3 border-t border-gray-200">
                  <div className="text-xs text-gray-500 mb-1">Total Value</div>
                  <div className="text-lg font-bold text-gray-900">
                    ₹{(item.available * item.costPerLiter).toLocaleString()}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Deliveries */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-900">Recent Deliveries</h2>
          <button className="text-blue-600 hover:text-blue-700 text-sm font-semibold">
            View All
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Date</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Fuel Type</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Quantity</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Supplier</th>
              </tr>
            </thead>
            <tbody>
              {recentDeliveries.map((delivery, index) => (
                <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 text-sm text-gray-900">{delivery.date}</td>
                  <td className="py-3 px-4">
                    <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 rounded-lg text-sm font-medium">
                      {delivery.fuelType}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-sm font-semibold text-gray-900">
                    {delivery.quantity.toLocaleString()} L
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-600">{delivery.supplier}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
