import React, { useState } from 'react';
import { 
  DollarSign, ShoppingBag, Users, TrendingUp, ArrowUpRight, ArrowDownRight, 
  Clock, CheckCircle2, Search, Bell, User, LogOut, ChevronDown, X, Lock, Mail, ArrowLeft, Shield, Key
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// ក្រាប
const chartData = [
  { name: 'Mon', revenue: 1200 },
  { name: 'Tue', revenue: 2100 },
  { name: 'Wed', revenue: 1800 },
  { name: 'Thu', revenue: 2400 },
  { name: 'Fri', revenue: 2800 },
  { name: 'Sat', revenue: 3200 },
  { name: 'Sun', revenue: 3800 },
];

// Orders
const initialOrders = [
  { id: '#ORD-092', customer: 'Sokha N.', amount: '$25.00', status: 'Completed', icon: CheckCircle2, color: 'bg-green-50 text-green-700' },
  { id: '#ORD-093', customer: 'Minea K.', amount: '$18.00', status: 'Pending', icon: Clock, color: 'bg-amber-50 text-amber-700' },
  { id: '#ORD-094', customer: 'Rath T.', amount: '$35.50', status: 'Processing', icon: Clock, color: 'bg-blue-50 text-blue-700' },
  { id: '#ORD-095', customer: 'Dara P.', amount: '$42.00', status: 'Completed', icon: CheckCircle2, color: 'bg-green-50 text-green-700' },
];

// Products
const initialProducts = [
  { name: 'Facial Cleanser', sales: '142 orders', price: '$15.00', color: 'bg-amber-100 text-amber-600' },
  { name: 'Vitamin C Serum', sales: '98 orders', price: '$22.00', color: 'bg-orange-100 text-orange-600' },
  { name: 'Moisturizing Cream', sales: '84 orders', price: '$18.50', color: 'bg-rose-100 text-rose-600' },
  { name: 'Sunscreen SPF 50+', sales: '56 orders', price: '$16.00', color: 'bg-yellow-100 text-yellow-600' }
];

const StatCard = ({ title, value, icon, trend, trendValue }) => (
    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1 hover:border-amber-200 transition-all duration-300 relative overflow-hidden group cursor-pointer">
        <div className="absolute -right-6 -top-6 text-gray-50 opacity-40 group-hover:opacity-70 group-hover:scale-110 group-hover:text-amber-100 transition-all duration-500 scale-[2.5] p-6">
            {icon}
        </div>
        <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center text-amber-600 group-hover:bg-amber-500 group-hover:text-white transition-colors duration-300 shadow-sm">
                    {icon}
                </div>
                {trend && (
                    <div className={`flex items-center gap-1 text-sm font-semibold px-2.5 py-1 rounded-full transition-transform duration-300 group-hover:scale-105 ${trend === 'up' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                        {trend === 'up' ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
                        {trendValue}%
                    </div>
                )}
            </div>
            <h3 className="text-3xl font-bold text-gray-900 mb-1 tracking-tight group-hover:text-amber-600 transition-colors duration-300">{value}</h3>
            <p className="text-sm font-medium text-gray-500">{title}</p>
        </div>
    </div>
);

const Dashboard = () => {
    // States
    const [activeTab, setActiveTab] = useState('dashboard');
    const [searchQuery, setSearchQuery] = useState('');
    const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
    const [showAlert, setShowAlert] = useState(false);
    const [loginEmail, setLoginEmail] = useState('admin@seanskin.com');
    const [loginPassword, setLoginPassword] = useState('••••••••');

    // Handle Login Action
    const handleLoginSubmit = (e) => {
        e.preventDefault();
        setIsLoginModalOpen(false); 
        setShowAlert(true);       

        setTimeout(() => {
            setShowAlert(false);
        }, 4000);
    };

    // Filter
    const filteredOrders = initialOrders.filter(order => 
        order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.customer.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const filteredProducts = initialProducts.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="bg-gray-50/50 min-h-screen pb-12 relative">
            
            {/* ==================== ALERT SUCCESS NOTIFICATION ==================== */}
            {showAlert && (
                <div className="fixed top-5 right-5 z-50 bg-emerald-600 text-white px-5 py-3.5 rounded-2xl shadow-xl flex items-center gap-3 animate-bounce">
                    <CheckCircle2 size={22} className="text-emerald-200" />
                    <div>
                        <h5 className="font-bold text-sm">Login Successful!</h5>
                        <p className="text-xs text-emerald-100">Welcome back, SEAN Admin.</p>
                    </div>
                    <button onClick={() => setShowAlert(false)} className="ml-2 text-emerald-200 hover:text-white">
                        <X size={16} />
                    </button>
                </div>
            )}

            {/* ==================== LOGIN MODAL ==================== */}
            {isLoginModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
                    <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl relative animate-in fade-in zoom-in duration-200">
                        <button 
                            onClick={() => setIsLoginModalOpen(false)}
                            className="absolute top-5 right-5 text-gray-400 hover:text-gray-600 p-1 rounded-full hover:bg-gray-100"
                        >
                            <X size={20} />
                        </button>

                        <div className="text-center mb-6">
                            <div className="w-14 h-14 bg-amber-500 rounded-2xl flex items-center justify-center text-white font-black text-2xl shadow-lg mx-auto mb-3">
                                S
                            </div>
                            <h2 className="text-2xl font-bold text-gray-900">SEAN SKIN</h2>
                            <p className="text-xs text-gray-500 mt-1">Please sign in to access admin dashboard</p>
                        </div>

                        <form onSubmit={handleLoginSubmit} className="space-y-4">
                            <div>
                                <label className="block text-xs font-semibold text-gray-700 mb-1">Email Address</label>
                                <div className="relative">
                                    <Mail size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                                    <input 
                                        type="email" 
                                        required
                                        value={loginEmail}
                                        onChange={(e) => setLoginEmail(e.target.value)}
                                        className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-amber-500 focus:bg-white"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-gray-700 mb-1">Password</label>
                                <div className="relative">
                                    <Lock size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                                    <input 
                                        type="password" 
                                        required
                                        value={loginPassword}
                                        onChange={(e) => setLoginPassword(e.target.value)}
                                        className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-amber-500 focus:bg-white"
                                    />
                                </div>
                            </div>

                            <button 
                                type="submit" 
                                className="w-full py-3 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-xl shadow-md transition-all duration-200 cursor-pointer mt-2"
                            >
                                Login
                            </button>
                        </form>
                    </div>
                </div>
            )}

            {/* ==================== ADMIN HEADER / LOGIN BAR ==================== */}
            <header className="bg-white border-b border-gray-100 sticky top-0 z-30 shadow-sm mb-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
                    {/*Logo Title */}
                    <div 
                        onClick={() => setActiveTab('dashboard')}
                        className="flex items-center gap-3 cursor-pointer"
                    >
                        <div className="w-9 h-9 bg-amber-500 rounded-xl flex items-center justify-center text-white font-black text-xl shadow-sm">
                            S
                        </div>
                        <span className="font-bold text-gray-900 text-lg hidden sm:inline-block tracking-wide">SEAN SKIN</span>
                    </div>

                    {/* Functional Search Bar */}
                    <div className="flex-1 max-w-md">
                        <div className="relative">
                            <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                            <input 
                                type="text" 
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Search orders, customers, items..." 
                                className="w-full pl-10 pr-10 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-amber-500 focus:bg-white transition-all duration-200"
                            />
                            {searchQuery && (
                                <button 
                                    onClick={() => setSearchQuery('')}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                >
                                    <X size={16} />
                                </button>
                            )}
                        </div>
                    </div>

                    {/* Admin Profile */}
                    <div className="flex items-center gap-3 sm:gap-4">
                        <button className="relative p-2.5 text-gray-500 hover:text-amber-600 hover:bg-amber-50 rounded-xl transition-all duration-200 cursor-pointer">
                            <Bell size={20} />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-amber-500 rounded-full ring-2 ring-white"></span>
                        </button>

                        <div className="h-6 w-px bg-gray-200 hidden sm:block"></div>

                        <div className="relative group">
                            <button className="flex items-center gap-3 p-1.5 pl-2 rounded-xl hover:bg-gray-50 transition-colors duration-200 cursor-pointer border border-transparent hover:border-gray-200">
                                <div className="w-9 h-9 bg-amber-100 text-amber-700 rounded-xl font-bold flex items-center justify-center overflow-hidden border border-amber-200 shadow-sm">
                                    <User size={20} />
                                </div>
                                <div className="text-left hidden sm:block">
                                    <h4 className="text-sm font-bold text-gray-900 leading-tight">SEAN Admin</h4>
                                    <p className="text-xs text-gray-500 font-medium">Super Admin</p>
                                </div>
                                <ChevronDown size={16} className="text-gray-400 group-hover:text-amber-600 group-hover:rotate-180 transition-all duration-300" />
                            </button>

                            {/* Dropdown Menu */}
                            <div className="absolute right-0 mt-1 w-48 bg-white rounded-2xl border border-gray-100 shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 p-1.5 space-y-1">
                                <button 
                                    onClick={() => setActiveTab('profile')}
                                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium text-gray-700 hover:bg-amber-50 hover:text-amber-600 transition-colors text-left cursor-pointer"
                                >
                                    <User size={16} /> Account Profile
                                </button>
                                <div className="h-px bg-gray-100 my-1"></div>
                                
                                <button 
                                    onClick={() => setIsLoginModalOpen(true)}
                                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-semibold text-red-600 hover:bg-red-50 transition-colors text-left cursor-pointer"
                                >
                                    <LogOut size={16} /> Logout
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            {/* ==================== MAIN CONTENT ==================== */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6">
                {activeTab === 'dashboard' ? (
                    <div className="space-y-8">
                        <div className="flex justify-between items-center">
                            <div>
                                <h1 className="text-2xl font-bold text-gray-900">Dashboard Overview</h1>
                                <p className="text-sm text-gray-500 mt-1">
                                    {searchQuery ? `Showing search results for "${searchQuery}"` : "Welcome back to SEAN SKIN! Here is what's happening today."}
                                </p>
                            </div>
                        </div>
                        
                        {/* Stats Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            <StatCard title="Total Revenue" value="$4,850.00" icon={<DollarSign size={24} />} trend="up" trendValue="12.5" />
                            <StatCard title="Total Orders" value="156" icon={<ShoppingBag size={24} />} trend="up" trendValue="8.2" />
                            <StatCard title="Total Products" value="24" icon={<TrendingUp size={24} />} trend="up" trendValue="2.4" />
                            <StatCard title="Total Customers" value="89" icon={<Users size={24} />} trend="down" trendValue="1.5" />
                        </div>

                        {/* Chart Section */}
                        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300 p-6">
                            <h2 className="text-lg font-bold text-gray-900 mb-6">Revenue Overview (Last 7 Days)</h2>
                            <div className="h-80">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                                        <defs>
                                            <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.4}/>
                                                <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} dy={10} />
                                        <YAxis axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} tickFormatter={(value) => `$${value}`} />
                                        <Tooltip 
                                            contentStyle={{ borderRadius: '12px', border: '1px solid #fef3c7', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', padding: '10px 14px' }}
                                            formatter={(value) => [`$${value}`, 'Revenue']}
                                            cursor={{ stroke: '#f59e0b', strokeWidth: 1, strokeDasharray: '4 4' }}
                                        />
                                        <Area 
                                            type="monotone" 
                                            dataKey="revenue" 
                                            stroke="#f59e0b" 
                                            strokeWidth={3} 
                                            fillOpacity={1} 
                                            fill="url(#colorRevenue)"
                                            activeDot={{ r: 6, fill: '#f59e0b', stroke: '#ffffff', strokeWidth: 2 }}
                                        />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            {/* Recent Orders Table */}
                            <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300 p-6">
                                <div className="flex justify-between items-center mb-6">
                                    <h2 className="text-lg font-bold text-gray-900">Recent Orders</h2>
                                    <button className="text-sm font-semibold text-amber-600 hover:text-amber-700 hover:underline transition-all duration-200 cursor-pointer">
                                        View All
                                    </button>
                                </div>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left">
                                        <thead>
                                            <tr className="border-b border-gray-100 text-sm text-gray-400">
                                                <th className="pb-3 font-medium">Order ID</th>
                                                <th className="pb-3 font-medium">Customer</th>
                                                <th className="pb-3 font-medium">Amount</th>
                                                <th className="pb-3 font-medium">Status</th>
                                            </tr>
                                        </thead>
                                        <tbody className="text-sm divide-y divide-gray-50">
                                            {filteredOrders.length > 0 ? (
                                                filteredOrders.map((order) => {
                                                    const StatusIcon = order.icon;
                                                    return (
                                                        <tr key={order.id} className="hover:bg-amber-50/40 transition-colors duration-200 cursor-pointer group">
                                                            <td className="py-4 font-semibold text-gray-900 group-hover:text-amber-600 transition-colors">{order.id}</td>
                                                            <td className="py-4 text-gray-600">{order.customer}</td>
                                                            <td className="py-4 font-semibold text-gray-900">{order.amount}</td>
                                                            <td className="py-4">
                                                                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold group-hover:scale-105 transition-transform duration-200 ${order.color}`}>
                                                                    <StatusIcon size={14} /> {order.status}
                                                                </span>
                                                            </td>
                                                        </tr>
                                                    );
                                                })
                                            ) : (
                                                <tr>
                                                    <td colSpan={4} className="py-8 text-center text-gray-400 font-medium">
                                                        No orders found matching "{searchQuery}"
                                                    </td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                            {/* Top Selling Items */}
                            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300 p-6">
                                <h2 className="text-lg font-bold text-gray-900 mb-6">Top Selling Items</h2>
                                <div className="space-y-3">
                                    {filteredProducts.length > 0 ? (
                                        filteredProducts.map((item, index) => (
                                            <div key={item.name} className="flex items-center justify-between p-2.5 rounded-xl hover:bg-amber-50/50 transition-colors duration-200 cursor-pointer group">
                                                <div className="flex items-center gap-4">
                                                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-lg ${item.color} group-hover:scale-105 transition-transform duration-200`}>
                                                        #{index + 1}
                                                    </div>
                                                    <div>
                                                        <h4 className="font-bold text-gray-900 text-sm group-hover:text-amber-600 transition-colors duration-200">{item.name}</h4>
                                                        <p className="text-xs text-gray-500 font-medium">{item.sales}</p>
                                                    </div>
                                                </div>
                                                <span className="font-bold text-sm text-gray-900 group-hover:scale-105 transition-transform duration-200">{item.price}</span>
                                            </div>
                                        ))
                                    ) : (
                                        <p className="py-8 text-center text-gray-400 text-sm font-medium">
                                            No products found
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                ) : (
                    /* Account Profile View */
                    <div className="space-y-6 max-w-4xl mx-auto animate-in fade-in duration-300">
                        <button 
                            onClick={() => setActiveTab('dashboard')}
                            className="flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-amber-600 transition-colors cursor-pointer mb-4"
                        >
                            <ArrowLeft size={18} /> Back to Dashboard
                        </button>

                        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8">
                            <div className="flex flex-col sm:flex-row items-center gap-6 pb-8 border-b border-gray-100">
                                <div className="w-24 h-24 bg-amber-100 text-amber-700 rounded-2xl font-bold flex items-center justify-center text-3xl border-2 border-amber-300 shadow-inner">
                                    <User size={48} />
                                </div>
                                <div className="text-center sm:text-left">
                                    <h2 className="text-2xl font-bold text-gray-900">SEAN Admin</h2>
                                    <p className="text-sm text-gray-500 font-medium">Super Administrator</p>
                                    <span className="inline-block mt-2 px-3 py-1 bg-amber-50 text-amber-700 rounded-full text-xs font-semibold">
                                        System Manager
                                    </span>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                                <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                                    <div className="flex items-center gap-3 text-amber-600 mb-2">
                                        <Mail size={18} />
                                        <span className="font-bold text-sm text-gray-900">Email Address</span>
                                    </div>
                                    <p className="text-sm text-gray-600 font-medium pl-7">admin@seanskin.com</p>
                                </div>

                                <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                                    <div className="flex items-center gap-3 text-amber-600 mb-2">
                                        <Shield size={18} />
                                        <span className="font-bold text-sm text-gray-900">Account Role</span>
                                    </div>
                                    <p className="text-sm text-gray-600 font-medium pl-7">Super Admin (Full Access)</p>
                                </div>

                                <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                                    <div className="flex items-center gap-3 text-amber-600 mb-2">
                                        <Key size={18} />
                                        <span className="font-bold text-sm text-gray-900">Security</span>
                                    </div>
                                    <p className="text-sm text-gray-600 font-medium pl-7">2-Factor Authentication Enabled</p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
};

export default Dashboard;