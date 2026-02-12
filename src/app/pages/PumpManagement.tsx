import { Plus, Settings, Activity } from 'lucide-react';

const pumps = [
  { id: 1, name: 'Pump 01', status: 'Active', operator: 'Rajesh Kumar', reading: 125430, fuelType: 'Petrol', lastMaintenance: '2026-01-15' },
  { id: 2, name: 'Pump 02', status: 'Active', operator: 'Amit Singh', reading: 98765, fuelType: 'Diesel', lastMaintenance: '2026-01-20' },
  { id: 3, name: 'Pump 03', status: 'Maintenance', operator: '-', reading: 87654, fuelType: 'Petrol', lastMaintenance: '2026-02-01' },
  { id: 4, name: 'Pump 04', status: 'Active', operator: 'Priya Sharma', reading: 76543, fuelType: 'Diesel', lastMaintenance: '2026-01-25' },
  { id: 5, name: 'Pump 05', status: 'Active', operator: 'Vikram Patel', reading: 65432, fuelType: 'Petrol', lastMaintenance: '2026-01-18' },
  { id: 6, name: 'Pump 06', status: 'Offline', operator: '-', reading: 54321, fuelType: 'Kerosene', lastMaintenance: '2025-12-15' },
  { id: 7, name: 'Pump 07', status: 'Active', operator: 'Sanjay Gupta', reading: 43210, fuelType: 'Diesel', lastMaintenance: '2026-02-05' },
  { id: 8, name: 'Pump 08', status: 'Active', operator: 'Neha Reddy', reading: 32109, fuelType: 'Petrol', lastMaintenance: '2026-01-30' },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case 'Active':
      return 'bg-green-100 text-green-700 border-green-200';
    case 'Maintenance':
      return 'bg-orange-100 text-orange-700 border-orange-200';
    case 'Offline':
      return 'bg-red-100 text-red-700 border-red-200';
    default:
      return 'bg-gray-100 text-gray-700 border-gray-200';
  }
};

const getFuelTypeColor = (fuelType: string) => {
  switch (fuelType) {
    case 'Petrol':
      return 'bg-blue-50 text-blue-700';
    case 'Diesel':
      return 'bg-green-50 text-green-700';
    case 'Kerosene':
      return 'bg-orange-50 text-orange-700';
    default:
      return 'bg-gray-50 text-gray-700';
  }
};

export default function PumpManagement() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Pump Management</h1>
          <p className="text-gray-600 mt-1">Monitor and manage all fuel pumps</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/30">
          <Plus className="w-5 h-5" />
          Add New Pump
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="text-sm font-medium text-gray-600 mb-1">Total Pumps</div>
          <div className="text-3xl font-bold text-gray-900">8</div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="text-sm font-medium text-gray-600 mb-1">Active</div>
          <div className="text-3xl font-bold text-green-600">6</div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="text-sm font-medium text-gray-600 mb-1">Maintenance</div>
          <div className="text-3xl font-bold text-orange-600">1</div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="text-sm font-medium text-gray-600 mb-1">Offline</div>
          <div className="text-3xl font-bold text-red-600">1</div>
        </div>
      </div>

      {/* Pumps Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {pumps.map((pump) => (
          <div
            key={pump.id}
            className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-lg font-bold text-gray-900">{pump.name}</h3>
                <span className={`inline-block mt-2 px-3 py-1 rounded-lg text-xs font-semibold ${getFuelTypeColor(pump.fuelType)}`}>
                  {pump.fuelType}
                </span>
              </div>
              <span className={`px-3 py-1 rounded-lg text-xs font-semibold border ${getStatusColor(pump.status)}`}>
                {pump.status}
              </span>
            </div>

            <div className="space-y-3">
              <div>
                <div className="text-xs text-gray-500 mb-1">Current Reading</div>
                <div className="text-xl font-bold text-gray-900">{pump.reading.toLocaleString()} L</div>
              </div>

              <div>
                <div className="text-xs text-gray-500 mb-1">Operator</div>
                <div className="text-sm font-semibold text-gray-900">
                  {pump.operator || 'Not Assigned'}
                </div>
              </div>

              <div>
                <div className="text-xs text-gray-500 mb-1">Last Maintenance</div>
                <div className="text-sm text-gray-600">{pump.lastMaintenance}</div>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-100 flex gap-2">
              <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm font-medium">
                <Activity className="w-4 h-4" />
                Monitor
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors text-sm font-medium">
                <Settings className="w-4 h-4" />
                Settings
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
