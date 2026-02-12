import { Download, Calendar, FileText, TrendingUp, DollarSign } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const monthlyData = [
  { month: 'Jan', petrol: 145000, diesel: 125000, kerosene: 35000 },
  { month: 'Feb', petrol: 158000, diesel: 132000, kerosene: 38000 },
  { month: 'Mar', petrol: 162000, diesel: 145000, kerosene: 42000 },
  { month: 'Apr', petrol: 175000, diesel: 155000, kerosene: 45000 },
  { month: 'May', petrol: 182000, diesel: 168000, kerosene: 48000 },
  { month: 'Jun', petrol: 178000, diesel: 165000, kerosene: 46000 },
];

const reportTypes = [
  {
    title: 'Daily Sales Report',
    description: 'Complete breakdown of today\'s sales by fuel type and pump',
    date: '2026-02-11',
    totalSales: '₹386,450',
    icon: FileText,
    color: 'blue',
  },
  {
    title: 'Weekly Summary',
    description: 'Sales, inventory, and performance metrics for the week',
    date: 'Feb 5 - Feb 11, 2026',
    totalSales: '₹2,456,780',
    icon: TrendingUp,
    color: 'green',
  },
  {
    title: 'Monthly Report',
    description: 'Comprehensive financial and operational report for the month',
    date: 'January 2026',
    totalSales: '₹9,872,340',
    icon: Calendar,
    color: 'purple',
  },
  {
    title: 'Inventory Audit',
    description: 'Stock levels, deliveries, and consumption patterns',
    date: '2026-02-11',
    totalSales: '24,900 L',
    icon: FileText,
    color: 'orange',
  },
];

const getColorClasses = (color: string) => {
  const colors: { [key: string]: { bg: string; text: string; border: string } } = {
    blue: { bg: 'bg-blue-50', text: 'text-blue-600', border: 'border-blue-200' },
    green: { bg: 'bg-green-50', text: 'text-green-600', border: 'border-green-200' },
    purple: { bg: 'bg-purple-50', text: 'text-purple-600', border: 'border-purple-200' },
    orange: { bg: 'bg-orange-50', text: 'text-orange-600', border: 'border-orange-200' },
  };
  return colors[color] || colors.blue;
};

export default function Reports() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Reports & Analytics</h1>
          <p className="text-gray-600 mt-1">Generate and download comprehensive business reports</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/30">
          <Download className="w-5 h-5" />
          Export All
        </button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <DollarSign className="w-8 h-8 opacity-80" />
            <span className="text-sm opacity-80">Today</span>
          </div>
          <div className="text-3xl font-bold">₹386K</div>
          <div className="text-sm opacity-90 mt-1">Total Revenue</div>
        </div>
        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <TrendingUp className="w-8 h-8 opacity-80" />
            <span className="text-sm opacity-80">This Week</span>
          </div>
          <div className="text-3xl font-bold">₹2.4M</div>
          <div className="text-sm opacity-90 mt-1">Weekly Revenue</div>
        </div>
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <Calendar className="w-8 h-8 opacity-80" />
            <span className="text-sm opacity-80">This Month</span>
          </div>
          <div className="text-3xl font-bold">₹9.8M</div>
          <div className="text-sm opacity-90 mt-1">Monthly Revenue</div>
        </div>
        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <FileText className="w-8 h-8 opacity-80" />
            <span className="text-sm opacity-80">All Time</span>
          </div>
          <div className="text-3xl font-bold">1,247</div>
          <div className="text-sm opacity-90 mt-1">Reports Generated</div>
        </div>
      </div>

      {/* Revenue Trends */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">Monthly Revenue Trends</h2>
          <select className="px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option>Last 6 Months</option>
            <option>Last 12 Months</option>
            <option>This Year</option>
          </select>
        </div>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={monthlyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="month" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" />
            <Tooltip
              contentStyle={{
                backgroundColor: '#fff',
                border: '1px solid #e2e8f0',
                borderRadius: '12px',
                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
              }}
            />
            <Legend />
            <Bar dataKey="petrol" fill="#3b82f6" name="Petrol" radius={[8, 8, 0, 0]} />
            <Bar dataKey="diesel" fill="#10b981" name="Diesel" radius={[8, 8, 0, 0]} />
            <Bar dataKey="kerosene" fill="#f59e0b" name="Kerosene" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Report Types */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {reportTypes.map((report) => {
          const colors = getColorClasses(report.color);
          return (
            <div
              key={report.title}
              className={`bg-white rounded-2xl p-6 shadow-sm border-2 ${colors.border} hover:shadow-md transition-shadow`}
            >
              <div className="flex items-start gap-4">
                <div className={`p-4 ${colors.bg} rounded-xl`}>
                  <report.icon className={`w-8 h-8 ${colors.text}`} />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-gray-900 mb-1">{report.title}</h3>
                  <p className="text-sm text-gray-600 mb-3">{report.description}</p>
                  <div className="flex items-center gap-4 mb-4">
                    <div>
                      <div className="text-xs text-gray-500">Period</div>
                      <div className="text-sm font-semibold text-gray-900">{report.date}</div>
                    </div>
                    <div className="h-8 w-px bg-gray-200"></div>
                    <div>
                      <div className="text-xs text-gray-500">Total</div>
                      <div className="text-sm font-semibold text-gray-900">{report.totalSales}</div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors text-sm font-semibold">
                      <Download className="w-4 h-4" />
                      Download PDF
                    </button>
                    <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors text-sm font-semibold">
                      View
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Custom Report Generator */}
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-8 text-white">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-2xl font-bold mb-2">Custom Report Generator</h2>
            <p className="text-slate-300 mb-6">Create customized reports with specific date ranges and metrics</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Start Date</label>
                <input
                  type="date"
                  className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  defaultValue="2026-02-01"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">End Date</label>
                <input
                  type="date"
                  className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  defaultValue="2026-02-11"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Report Type</label>
                <select className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option>Sales Summary</option>
                  <option>Inventory Report</option>
                  <option>Staff Performance</option>
                  <option>Financial Statement</option>
                </select>
              </div>
            </div>
            <button className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors font-semibold shadow-lg">
              <FileText className="w-5 h-5" />
              Generate Custom Report
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
