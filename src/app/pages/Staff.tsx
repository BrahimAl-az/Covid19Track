import { UserPlus, Clock, TrendingUp, Award } from 'lucide-react';

const staff = [
  {
    id: 1,
    name: 'Rajesh Kumar',
    role: 'Pump Operator',
    shift: 'Morning (6 AM - 2 PM)',
    assignedPump: 1,
    performance: 95,
    salesToday: 45000,
    transactionsToday: 42,
    status: 'Active',
  },
  {
    id: 2,
    name: 'Amit Singh',
    role: 'Pump Operator',
    shift: 'Morning (6 AM - 2 PM)',
    assignedPump: 2,
    performance: 88,
    salesToday: 38000,
    transactionsToday: 35,
    status: 'Active',
  },
  {
    id: 3,
    name: 'Priya Sharma',
    role: 'Pump Operator',
    shift: 'Afternoon (2 PM - 10 PM)',
    assignedPump: 4,
    performance: 92,
    salesToday: 52000,
    transactionsToday: 48,
    status: 'Active',
  },
  {
    id: 4,
    name: 'Vikram Patel',
    role: 'Pump Operator',
    shift: 'Morning (6 AM - 2 PM)',
    assignedPump: 5,
    performance: 85,
    salesToday: 41000,
    transactionsToday: 38,
    status: 'Active',
  },
  {
    id: 5,
    name: 'Sanjay Gupta',
    role: 'Pump Operator',
    shift: 'Night (10 PM - 6 AM)',
    assignedPump: 7,
    performance: 78,
    salesToday: 28000,
    transactionsToday: 25,
    status: 'On Break',
  },
  {
    id: 6,
    name: 'Neha Reddy',
    role: 'Pump Operator',
    shift: 'Afternoon (2 PM - 10 PM)',
    assignedPump: 8,
    performance: 90,
    salesToday: 47000,
    transactionsToday: 44,
    status: 'Active',
  },
];

const getPerformanceColor = (score: number) => {
  if (score >= 90) return 'text-green-600 bg-green-50';
  if (score >= 80) return 'text-blue-600 bg-blue-50';
  if (score >= 70) return 'text-orange-600 bg-orange-50';
  return 'text-red-600 bg-red-50';
};

const getStatusColor = (status: string) => {
  switch (status) {
    case 'Active':
      return 'bg-green-100 text-green-700 border-green-200';
    case 'On Break':
      return 'bg-orange-100 text-orange-700 border-orange-200';
    case 'Off Duty':
      return 'bg-gray-100 text-gray-700 border-gray-200';
    default:
      return 'bg-gray-100 text-gray-700 border-gray-200';
  }
};

export default function Staff() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Staff Management</h1>
          <p className="text-gray-600 mt-1">Manage operators, shifts, and performance</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/30">
          <UserPlus className="w-5 h-5" />
          Add Staff Member
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-medium text-gray-600 mb-1">Total Staff</div>
              <div className="text-3xl font-bold text-gray-900">12</div>
            </div>
            <div className="p-3 bg-blue-100 rounded-xl">
              <Award className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-medium text-gray-600 mb-1">On Duty</div>
              <div className="text-3xl font-bold text-green-600">8</div>
            </div>
            <div className="p-3 bg-green-100 rounded-xl">
              <Clock className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-medium text-gray-600 mb-1">Avg Performance</div>
              <div className="text-3xl font-bold text-blue-600">88%</div>
            </div>
            <div className="p-3 bg-purple-100 rounded-xl">
              <TrendingUp className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-medium text-gray-600 mb-1">Top Performer</div>
              <div className="text-lg font-bold text-gray-900">Rajesh K.</div>
              <div className="text-sm text-green-600 font-medium">95% rating</div>
            </div>
            <div className="p-3 bg-yellow-100 rounded-xl">
              <Award className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Staff Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {staff.map((member) => (
          <div
            key={member.id}
            className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center text-white text-xl font-bold">
                  {member.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{member.name}</h3>
                  <p className="text-sm text-gray-600">{member.role}</p>
                </div>
              </div>
              <span className={`px-3 py-1 rounded-lg text-xs font-semibold border ${getStatusColor(member.status)}`}>
                {member.status}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <div className="text-xs text-gray-500 mb-1">Assigned Pump</div>
                <div className="text-sm font-bold text-gray-900">Pump {member.assignedPump}</div>
              </div>
              <div>
                <div className="text-xs text-gray-500 mb-1">Shift</div>
                <div className="text-sm font-semibold text-gray-900">{member.shift}</div>
              </div>
            </div>

            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-gray-500">Performance Score</span>
                <span className={`text-sm font-bold px-2 py-1 rounded-lg ${getPerformanceColor(member.performance)}`}>
                  {member.performance}%
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-500 to-blue-600 rounded-full"
                  style={{ width: `${member.performance}%` }}
                ></div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100">
              <div>
                <div className="text-xs text-gray-500 mb-1">Sales Today</div>
                <div className="text-lg font-bold text-gray-900">₹{member.salesToday.toLocaleString()}</div>
              </div>
              <div>
                <div className="text-xs text-gray-500 mb-1">Transactions</div>
                <div className="text-lg font-bold text-gray-900">{member.transactionsToday}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Shift Schedule */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Shift Schedule</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-4 bg-blue-50 rounded-xl border-l-4 border-blue-500">
            <h3 className="font-bold text-gray-900 mb-2">Morning Shift</h3>
            <p className="text-sm text-gray-600 mb-3">6:00 AM - 2:00 PM</p>
            <div className="space-y-2">
              <div className="text-sm text-gray-700">• Rajesh Kumar (Pump 1)</div>
              <div className="text-sm text-gray-700">• Amit Singh (Pump 2)</div>
              <div className="text-sm text-gray-700">• Vikram Patel (Pump 5)</div>
            </div>
          </div>
          <div className="p-4 bg-green-50 rounded-xl border-l-4 border-green-500">
            <h3 className="font-bold text-gray-900 mb-2">Afternoon Shift</h3>
            <p className="text-sm text-gray-600 mb-3">2:00 PM - 10:00 PM</p>
            <div className="space-y-2">
              <div className="text-sm text-gray-700">• Priya Sharma (Pump 4)</div>
              <div className="text-sm text-gray-700">• Neha Reddy (Pump 8)</div>
            </div>
          </div>
          <div className="p-4 bg-purple-50 rounded-xl border-l-4 border-purple-500">
            <h3 className="font-bold text-gray-900 mb-2">Night Shift</h3>
            <p className="text-sm text-gray-600 mb-3">10:00 PM - 6:00 AM</p>
            <div className="space-y-2">
              <div className="text-sm text-gray-700">• Sanjay Gupta (Pump 7)</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
