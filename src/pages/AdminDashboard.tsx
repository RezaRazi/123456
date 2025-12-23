import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Package, Users, DollarSign, TrendingUp } from 'lucide-react';

const data = [
  { name: 'شنبه', sales: 4000 },
  { name: 'یکشنبه', sales: 3000 },
  { name: 'دوشنبه', sales: 2000 },
  { name: 'سه‌شنبه', sales: 2780 },
  { name: 'چهارشنبه', sales: 1890 },
  { name: 'پنجشنبه', sales: 2390 },
  { name: 'جمعه', sales: 3490 },
];

const StatCard = ({ title, value, icon: Icon, color }: any) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
    <div>
      <p className="text-gray-500 text-sm mb-1">{title}</p>
      <h3 className="text-2xl font-bold text-gray-800">{value}</h3>
    </div>
    <div className={`p-3 rounded-xl ${color}`}>
      <Icon className="w-6 h-6 text-white" />
    </div>
  </div>
);

export const AdminDashboard = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">داشبورد مدیریت</h1>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="فروش کل" value="۱۲۵,۰۰۰,۰۰۰" icon={DollarSign} color="bg-green-500" />
        <StatCard title="سفارشات جدید" value="۴۸" icon={Package} color="bg-blue-500" />
        <StatCard title="مشتریان" value="۱,۲۴۰" icon={Users} color="bg-purple-500" />
        <StatCard title="نرخ رشد" value="+۱۲٪" icon={TrendingUp} color="bg-primary-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="font-bold text-lg mb-6">نمودار فروش هفتگی</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    cursor={{ fill: '#f9fafb' }}
                />
                <Bar dataKey="sales" fill="#ec4899" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Orders */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="font-bold text-lg mb-6">سفارشات اخیر</h3>
          <div className="space-y-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex items-center justify-between pb-4 border-b border-gray-50 last:border-0 last:pb-0">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 font-bold">
                    {i}
                  </div>
                  <div>
                    <p className="font-bold text-sm text-gray-800">سفارش #{1000 + i}</p>
                    <p className="text-xs text-gray-500">۲ دقیقه پیش</p>
                  </div>
                </div>
                <span className="text-sm font-bold text-green-600">پرداخت شده</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
