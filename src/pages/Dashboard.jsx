import React from 'react';
const statsData = [
    { id: 1, title: 'Total Revenue', value: "₹10000", change: 12.5, icon: '💰' },
    { id: 2, title: 'New Deals', value: "100", change: 8.2, icon: '📊' },
    { id: 3, title: 'Active Conatcts', value: '700', change: 1, icon: '👥' },
    { id: 4, title: 'Conversion Rate', value: "20%", change: 5.6, icon: '📈' }
];

const recentActivities = [
    { id: 1, user: "Harsh", action: "craeted a new deal", time: "10min ago", type: "deal" },
    { id: 2, user: "Gani", action: "Updated contact info", time: "25 min ago", type: "conatct" },
    { id: 3, user: "Adhi", action: "closed a sale", time: "15 min ago", type: "sale", amount: "₹10000" },
    { id: 4, user: "Shahs", action: "Schedule Meeting", time: "1 hour ago", type: "meeting" },
    { id: 5, user: "Mani", action: "Added a new deal", time: "2 hour ago", type: "lead" }
];

const salesData = [
    { month: "Jan", value: 10000, deals: 30 },
    { month: "Feb", value: 20000, deals: 25 },
    { month: "March", value: 15000, deals: 15 },
    { month: "Apr", value: 10000, deals: 10 }

];

const StatsCard = ({ title, value, change, icon }) => {
    const isPositive = change >= 0;
    return (
        <div className='bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow '>
            <div className='flex justify-between items-start'>
                <div>
                    <p className="text-sm font-medium text-gray-500">{title}</p>
                    <h3 className="text-2xl font-bold mt-2 text-gray-900">{value}</h3>
                </div>
                <span className="text-2xl ml-4 bg-gray-50 p-2 rounded-lg">{icon}</span>
            </div>
            <div className='flex items-center mt-4 text-sm'>
                <span className={`font-medium ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
                    {isPositive ? '+' : ''}{change}%
                </span>
                <span className="text-gray-500 ml-2">from last month</span>
            </div>
        </div>
    );
};

const Dashboard = () => {
    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-800">Dashboard Overview</h1>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {statsData.map((stat) => (
                    <StatsCard key={stat.id} {...stat} />
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Recent Activities */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                    <h2 className="text-lg font-bold text-gray-800 mb-4">Recent Activities</h2>
                    <div className="space-y-4">
                        {recentActivities.map((activity) => (
                            <div key={activity.id} className="flex items-center justify-between pb-4 border-b border-gray-100 last:border-0 last:pb-0">
                                <div className="flex items-start gap-4">
                                    <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-sm">
                                        {activity.user.charAt(0)}
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-gray-900">{activity.user} <span className="text-gray-500 font-normal">{activity.action}</span></p>
                                        <p className="text-xs text-gray-400 mt-1">{activity.time}</p>
                                    </div>
                                </div>
                                {activity.amount && (
                                    <span className="text-sm font-medium text-green-600">{activity.amount}</span>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Sales Overview (Placeholder for now since we don't have a chart lib yet) */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                    <h2 className="text-lg font-bold text-gray-800 mb-4">Sales Overview</h2>
                    <div className="space-y-4">
                        {salesData.map((data, index) => (
                            <div key={index} className="flex items-center justify-between">
                                <span className="text-gray-600">{data.month}</span>
                                <div className="flex-1 mx-4 h-2 bg-gray-100 rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-blue-500 rounded-full"
                                        style={{ width: `${(data.value / 20000) * 100}%` }}
                                    />
                                </div>
                                <span className="text-sm font-medium text-gray-900">₹{data.value}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};
export default Dashboard;