import { useState } from 'react';
import { LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Package, TrendingUp, DollarSign, AlertCircle, LogOut, Menu, X, Search } from 'lucide-react';

const App = () => {
  const [user, setUser] = useState(null);
  const [currentPage, setCurrentPage] = useState('home');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  if (!user) {
    return <LoginPage setUser={setUser} />;
  }

  return (
    <div className="flex h-screen w-screen bg-gray-50">
      <Sidebar open={sidebarOpen} user={user} currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <div className="flex-1 flex flex-col">
        <Header user={user} sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} setUser={setUser} />
        <main className="flex-1 overflow-y-auto p-8">
          {currentPage === 'home' && <Dashboard user={user} />}
          {currentPage === 'procurement' && <Procurement />}
          {currentPage === 'sales' && <Sales />}
          {currentPage === 'stock' && <Stock />}
          {currentPage === 'credit' && <Credit />}
          {currentPage === 'reports' && <Reports />}
          {currentPage === 'analytics' && <Analytics />}
        </main>
      </div>
    </div>
  );
};

const LoginPage = ({ setUser }: any) => {
  const [step, setStep] = useState('role');
  const [selectedRole, setSelectedRole] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const roles = [
    { id: 'CEO', label: 'CEO', desc: 'Full system access' },
    { id: 'Manager', label: 'Manager', desc: 'Procurement & Stock' },
    { id: 'Sales Agent', label: 'Sales Agent', desc: 'Sales only' },
  ];

  const handleRoleSelect = (roleId: string) => {
    setSelectedRole(roleId);
    setStep('login');
  };

  const handleLogin = (e: any) => {
    e.preventDefault();
    if (email && password) {
      setUser({
        id: 1,
        name: email.split('@')[0],
        email,
        role: selectedRole,
      });
    }
  };

  if (step === 'role') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-400 to-green-700 flex items-center justify-center p-4">
        <div className="w-full max-w-4xl">
          <div className="text-center mb-16">
            <div className="inline-block bg-white p-4 rounded-full mb-6 shadow-lg">
              <Package className="w-12 h-12 text-green-600" />
            </div>
            <h1 className="text-5xl font-bold text-white mb-2">GCDL Management</h1>
            <p className="text-xl text-green-100">Golden Crop Distributors Ltd.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {roles.map((role) => (
              <button
                key={role.id}
                onClick={() => handleRoleSelect(role.id)}
                className="bg-white rounded-2xl p-8 hover:shadow-2xl hover:scale-105 transition transform text-center"
              >
                <div className="text-5xl mb-4">{role.id === 'CEO' ? '👔' : role.id === 'Manager' ? '📊' : '🛒'}</div>
                <h3 className="text-2xl font-bold text-gray-800">{role.label}</h3>
                <p className="text-gray-600 mt-2">{role.desc}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-400 to-green-700 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-10 w-full max-w-md">
        <button
          onClick={() => setStep('role')}
          className="text-blue-600 hover:text-blue-800 mb-6 font-semibold"
        >
          ← Back to roles
        </button>
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Login</h2>
        <p className="text-gray-600 mb-8">Logging in as <span className="font-bold text-green-600">{selectedRole}</span></p>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-green-500 focus:outline-none"
              placeholder="Enter your email"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-green-500 focus:outline-none"
              placeholder="Enter your password"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 font-bold transition"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

const Sidebar = ({ open, user, currentPage, setCurrentPage }: any) => {
  const menuItems: any = {
    CEO: [
      { id: 'home', label: 'Home', icon: '🏠' },
      { id: 'procurement', label: 'Procurement', icon: '📦' },
      { id: 'sales', label: 'Sales', icon: '🛒' },
      { id: 'stock', label: 'Stock', icon: '📊' },
      { id: 'credit', label: 'Credit Sales', icon: '💳' },
      { id: 'reports', label: 'Reports', icon: '📄' },
      { id: 'analytics', label: 'Analytics', icon: '📈' },
    ],
    Manager: [
      { id: 'home', label: 'Home', icon: '🏠' },
      { id: 'procurement', label: 'Procurement', icon: '📦' },
      { id: 'stock', label: 'Stock', icon: '📊' },
      { id: 'reports', label: 'Reports', icon: '📄' },
    ],
    'Sales Agent': [
      { id: 'home', label: 'Home', icon: '🏠' },
      { id: 'sales', label: 'Sales', icon: '🛒' },
    ],
  };

  const items = menuItems[user.role] || [];

  return (
    <div className={`${open ? 'w-72' : 'w-0'} bg-gray-900 text-white transition-all duration-300 overflow-hidden h-screen flex flex-col shadow-xl`}>
      <div className="p-6 border-b border-gray-700">
        <h2 className="text-2xl font-bold">GCDL</h2>
        <p className="text-sm text-gray-400">{user.role}</p>
      </div>
      <nav className="flex-1 overflow-y-auto p-4 space-y-2">
        {items.map((item: any) => (
          <button
            key={item.id}
            onClick={() => setCurrentPage(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${
              currentPage === item.id
                ? 'bg-green-600 text-white'
                : 'text-gray-300 hover:bg-gray-800'
            }`}
          >
            <span className="text-xl">{item.icon}</span>
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
};

const Header = ({ user, sidebarOpen, setSidebarOpen, setUser }: any) => {
  return (
    <header className="bg-white shadow-lg border-b-2 border-gray-200 px-6 py-5 flex justify-between items-center">
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="p-2 hover:bg-gray-100 rounded-lg transition"
      >
        {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>
      <div className="flex items-center gap-4">
        <div className="text-right hidden sm:block">
          <p className="font-bold text-lg">{user.name}</p>
          <p className="text-sm text-gray-600">{user.role}</p>
        </div>
        <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center text-white font-bold">
          {user.name.charAt(0).toUpperCase()}
        </div>
        <button
          onClick={() => setUser(null)}
          className="ml-4 p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
          title="Logout"
        >
          <LogOut className="w-6 h-6" />
        </button>
      </div>
    </header>
  );
};

const Dashboard = ({ user }: any) => {
  const salesData = [
    { month: 'Jan', sales: 4000000, profit: 1200000 },
    { month: 'Feb', sales: 3500000, profit: 1050000 },
    { month: 'Mar', sales: 5200000, profit: 1560000 },
    { month: 'Apr', sales: 4800000, profit: 1440000 },
  ];

  const produceData = [
    { name: 'Beans', value: 35, color: '#10b981' },
    { name: 'Maize', value: 25, color: '#3b82f6' },
    { name: 'Rice', value: 20, color: '#f59e0b' },
    { name: 'G-nuts', value: 15, color: '#ef4444' },
    { name: 'Others', value: 5, color: '#8b5cf6' },
  ];

  return (
    <div className="space-y-8">
      <h1 className="text-4xl font-bold text-gray-800">
        {user.role === 'CEO' ? 'Executive Dashboard' : user.role === 'Manager' ? 'Manager Dashboard' : 'Sales Dashboard'}
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard
          title="Total Sales"
          value="UGX 45.7M"
          icon={DollarSign}
          change="+12.5%"
          color="green"
        />
        <KPICard
          title="Total Profit"
          value="UGX 12.3M"
          icon={TrendingUp}
          change="+8.2%"
          color="blue"
        />
        {user.role !== 'Sales Agent' && (
          <KPICard
            title="Stock Value"
            value="UGX 23.5M"
            icon={Package}
            change="-3.1%"
            color="purple"
          />
        )}
        {user.role === 'CEO' && (
          <KPICard
            title="Credit Due"
            value="UGX 5.7M"
            icon={AlertCircle}
            change="+5.4%"
            color="red"
          />
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-xl shadow-lg">
          <h3 className="text-2xl font-bold mb-6">Sales & Profit Trends</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="sales" stroke="#10b981" strokeWidth={2} />
              <Line type="monotone" dataKey="profit" stroke="#3b82f6" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white p-8 rounded-xl shadow-lg">
          <h3 className="text-2xl font-bold mb-6">Produce Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={produceData} cx="50%" cy="50%" outerRadius={100} dataKey="value">
                {produceData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

const KPICard = ({ title, value, icon: Icon, change, color }: any) => {
  const colors: any = {
    green: 'bg-green-100 text-green-600',
    blue: 'bg-blue-100 text-blue-600',
    purple: 'bg-purple-100 text-purple-600',
    red: 'bg-red-100 text-red-600',
  };

  return (
    <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition">
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-lg ${colors[color]}`}>
          <Icon className="w-8 h-8" />
        </div>
        <span className={`text-sm font-bold ${change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
          {change}
        </span>
      </div>
      <p className="text-gray-600 text-sm">{title}</p>
      <p className="text-3xl font-bold text-gray-800 mt-1">{value}</p>
    </div>
  );
};

const Procurement = () => (
  <div className="space-y-6">
    <h1 className="text-4xl font-bold text-gray-800">Procurement Management</h1>
    <div className="bg-white p-8 rounded-xl shadow-lg">
      <p className="text-gray-600">Procurement module - coming soon</p>
    </div>
  </div>
);

const Sales = () => (
  <div className="space-y-6">
    <h1 className="text-4xl font-bold text-gray-800">Sales Management</h1>
    <div className="bg-white p-8 rounded-xl shadow-lg">
      <p className="text-gray-600">Sales module - coming soon</p>
    </div>
  </div>
);

const Stock = () => (
  <div className="space-y-6">
    <h1 className="text-4xl font-bold text-gray-800">Stock Management</h1>
    <div className="bg-white p-8 rounded-xl shadow-lg">
      <p className="text-gray-600">Stock module - coming soon</p>
    </div>
  </div>
);

const Credit = () => (
  <div className="space-y-6">
    <h1 className="text-4xl font-bold text-gray-800">Credit Sales</h1>
    <div className="bg-white p-8 rounded-xl shadow-lg">
      <p className="text-gray-600">Credit Sales module - coming soon</p>
    </div>
  </div>
);

const Reports = () => (
  <div className="space-y-6">
    <h1 className="text-4xl font-bold text-gray-800">Reports</h1>
    <div className="bg-white p-8 rounded-xl shadow-lg">
      <p className="text-gray-600">Reports module - coming soon</p>
    </div>
  </div>
);

const Analytics = () => (
  <div className="space-y-6">
    <h1 className="text-4xl font-bold text-gray-800">Analytics</h1>
    <div className="bg-white p-8 rounded-xl shadow-lg">
      <p className="text-gray-600">Analytics module - coming soon</p>
    </div>
  </div>
);

export default App;
