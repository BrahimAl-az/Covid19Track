import { Download, Search, Filter, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';

const transactions = [
  { id: 'TXN001234', date: '2026-02-11 14:23', pumpNo: 1, fuelType: 'Petrol', quantity: 45, pricePerLiter: 95.50, total: 4297.50, operator: 'Rajesh Kumar', paymentMode: 'Card' },
  { id: 'TXN001233', date: '2026-02-11 14:15', pumpNo: 4, fuelType: 'Diesel', quantity: 60, pricePerLiter: 87.30, total: 5238.00, operator: 'Priya Sharma', paymentMode: 'Cash' },
  { id: 'TXN001232', date: '2026-02-11 14:08', pumpNo: 2, fuelType: 'Diesel', quantity: 35, pricePerLiter: 87.30, total: 3055.50, operator: 'Amit Singh', paymentMode: 'UPI' },
  { id: 'TXN001231', date: '2026-02-11 13:55', pumpNo: 5, fuelType: 'Petrol', quantity: 25, pricePerLiter: 95.50, total: 2387.50, operator: 'Vikram Patel', paymentMode: 'Card' },
  { id: 'TXN001230', date: '2026-02-11 13:42', pumpNo: 7, fuelType: 'Diesel', quantity: 80, pricePerLiter: 87.30, total: 6984.00, operator: 'Sanjay Gupta', paymentMode: 'Cash' },
  { id: 'TXN001229', date: '2026-02-11 13:30', pumpNo: 8, fuelType: 'Petrol', quantity: 40, pricePerLiter: 95.50, total: 3820.00, operator: 'Neha Reddy', paymentMode: 'UPI' },
  { id: 'TXN001228', date: '2026-02-11 13:18', pumpNo: 1, fuelType: 'Petrol', quantity: 30, pricePerLiter: 95.50, total: 2865.00, operator: 'Rajesh Kumar', paymentMode: 'Card' },
  { id: 'TXN001227', date: '2026-02-11 13:05', pumpNo: 4, fuelType: 'Diesel', quantity: 55, pricePerLiter: 87.30, total: 4801.50, operator: 'Priya Sharma', paymentMode: 'Cash' },
  { id: 'TXN001226', date: '2026-02-11 12:50', pumpNo: 2, fuelType: 'Diesel', quantity: 42, pricePerLiter: 87.30, total: 3666.60, operator: 'Amit Singh', paymentMode: 'UPI' },
  { id: 'TXN001225', date: '2026-02-11 12:35', pumpNo: 5, fuelType: 'Petrol', quantity: 38, pricePerLiter: 95.50, total: 3629.00, operator: 'Vikram Patel', paymentMode: 'Card' },
];

const getFuelTypeColor = (fuelType: string) => {
  switch (fuelType) {
    case 'Petrol':
      return 'bg-blue-100 text-blue-700';
    case 'Diesel':
      return 'bg-green-100 text-green-700';
    case 'Kerosene':
      return 'bg-orange-100 text-orange-700';
    default:
      return 'bg-gray-100 text-gray-700';
  }
};

const getPaymentModeColor = (mode: string) => {
  switch (mode) {
    case 'Cash':
      return 'bg-emerald-100 text-emerald-700';
    case 'Card':
      return 'bg-purple-100 text-purple-700';
    case 'UPI':
      return 'bg-indigo-100 text-indigo-700';
    default:
      return 'bg-gray-100 text-gray-700';
  }
};

export default function Transactions() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTransactions = transactions.filter(txn =>
    txn.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    txn.operator.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Sales Transactions</h1>
          <p className="text-gray-600 mt-1">View and manage all fuel sales transactions</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-colors shadow-lg shadow-green-600/30">
          <Download className="w-5 h-5" />
          Export Report
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="text-sm font-medium text-gray-600 mb-1">Today's Transactions</div>
          <div className="text-3xl font-bold text-gray-900">247</div>
          <div className="text-sm text-green-600 font-medium mt-2">↑ 12% from yesterday</div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="text-sm font-medium text-gray-600 mb-1">Total Revenue</div>
          <div className="text-3xl font-bold text-gray-900">₹38,745</div>
          <div className="text-sm text-green-600 font-medium mt-2">↑ 8% from yesterday</div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="text-sm font-medium text-gray-600 mb-1">Average Sale</div>
          <div className="text-3xl font-bold text-gray-900">₹4,156</div>
          <div className="text-sm text-gray-500 font-medium mt-2">Per transaction</div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="text-sm font-medium text-gray-600 mb-1">Total Liters Sold</div>
          <div className="text-3xl font-bold text-gray-900">1,245</div>
          <div className="text-sm text-blue-600 font-medium mt-2">Today</div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by transaction ID or operator..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div className="flex gap-3">
            <select className="px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>All Fuel Types</option>
              <option>Petrol</option>
              <option>Diesel</option>
              <option>Kerosene</option>
            </select>
            <select className="px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>All Payment Modes</option>
              <option>Cash</option>
              <option>Card</option>
              <option>UPI</option>
            </select>
            <button className="flex items-center gap-2 px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl hover:bg-gray-100 transition-colors">
              <Filter className="w-5 h-5 text-gray-600" />
              More Filters
            </button>
          </div>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">Transaction ID</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">Date & Time</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">Pump</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">Fuel Type</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">Quantity</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">Price/L</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">Total</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">Operator</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">Payment</th>
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.map((txn) => (
                <tr key={txn.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                  <td className="py-4 px-6">
                    <span className="font-mono text-sm font-semibold text-blue-600">{txn.id}</span>
                  </td>
                  <td className="py-4 px-6 text-sm text-gray-600">{txn.date}</td>
                  <td className="py-4 px-6">
                    <span className="inline-flex items-center justify-center w-8 h-8 bg-gray-100 text-gray-700 rounded-lg font-semibold text-sm">
                      {txn.pumpNo}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <span className={`inline-block px-3 py-1 rounded-lg text-sm font-medium ${getFuelTypeColor(txn.fuelType)}`}>
                      {txn.fuelType}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-sm font-semibold text-gray-900">{txn.quantity} L</td>
                  <td className="py-4 px-6 text-sm text-gray-600">₹{txn.pricePerLiter}</td>
                  <td className="py-4 px-6 text-sm font-bold text-gray-900">₹{txn.total.toLocaleString()}</td>
                  <td className="py-4 px-6 text-sm text-gray-600">{txn.operator}</td>
                  <td className="py-4 px-6">
                    <span className={`inline-block px-3 py-1 rounded-lg text-sm font-medium ${getPaymentModeColor(txn.paymentMode)}`}>
                      {txn.paymentMode}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-6 py-4 bg-gray-50 border-t border-gray-200">
          <div className="text-sm text-gray-600">
            Showing <span className="font-semibold">1-10</span> of <span className="font-semibold">247</span> transactions
          </div>
          <div className="flex gap-2">
            <button className="p-2 border border-gray-200 rounded-lg hover:bg-white transition-colors">
              <ChevronLeft className="w-5 h-5 text-gray-600" />
            </button>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold">1</button>
            <button className="px-4 py-2 border border-gray-200 rounded-lg hover:bg-white transition-colors">2</button>
            <button className="px-4 py-2 border border-gray-200 rounded-lg hover:bg-white transition-colors">3</button>
            <button className="p-2 border border-gray-200 rounded-lg hover:bg-white transition-colors">
              <ChevronRight className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
