/* src/components/AdminPortal.tsx */
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BarChart3, 
  Users, 
  Car, 
  Calendar, 
  Settings, 
  LogOut, 
  ChevronRight, 
  CheckCircle2, 
  Clock, 
  XCircle,
  MoreVertical,
  Search,
  Filter,
  ArrowUpRight,
  TrendingUp,
  MapPin,
  Smartphone
} from 'lucide-react';
import { cn } from '../lib/utils';
import Logo from './Logo';

interface Booking {
  id: string;
  pickup: string;
  destination: string;
  date: string;
  time: string;
  passengers: string;
  carModel: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  fare: number;
  customerName?: string;
}

export default function AdminPortal() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState(false);
  const [activeTab, setActiveTab] = useState('bookings');
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'confirmed' | 'completed' | 'cancelled'>('all');

  useEffect(() => {
    // Check if previously authenticated in this session
    const authStatus = sessionStorage.getItem('admin_auth');
    if (authStatus === 'true') setIsAuthenticated(true);

    // Load mock or local bookings
    const loadBookings = () => {
      const savedBookings = localStorage.getItem('ab_cab_bookings');
      if (savedBookings) {
        setBookings(JSON.parse(savedBookings));
      } else {
        // Mock data if none exists
        const mockBookings: Booking[] = [
          {
            id: 'BK-001',
            pickup: 'Vesu, Surat',
            destination: 'Surat Airport',
            date: '2026-05-10',
            time: '14:30',
            passengers: '2 Passengers',
            carModel: 'sedan',
            status: 'confirmed',
            fare: 450,
            customerName: 'Ankit Sharma'
          },
          {
            id: 'BK-002',
            pickup: 'Adajan, Surat',
            destination: 'Railway Station',
            date: '2026-05-10',
            time: '16:00',
            passengers: '3 Passengers',
            carModel: 'suv',
            status: 'pending',
            fare: 750,
            customerName: 'Riya Patel'
          },
          {
            id: 'BK-003',
            pickup: 'Dumas Road',
            destination: 'VR Mall',
            date: '2026-05-11',
            time: '11:00',
            passengers: '1 Passenger',
            carModel: 'luxury',
            status: 'completed',
            fare: 1200,
            customerName: 'Vikram Mehta'
          },
          {
            id: 'BK-004',
            pickup: 'City Light',
            destination: 'Airport',
            date: '2026-05-08',
            time: '09:00',
            passengers: '4 Passengers',
            carModel: 'suv',
            status: 'cancelled',
            fare: 800,
            customerName: 'Rahul Verma'
          }
        ];
        setBookings(mockBookings);
        localStorage.setItem('ab_cab_bookings', JSON.stringify(mockBookings));
      }
    };

    loadBookings();
    
    // Listen for local storage changes (if user books in another tab)
    window.addEventListener('storage', loadBookings);
    return () => window.removeEventListener('storage', loadBookings);
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'admin123') {
      setIsAuthenticated(true);
      sessionStorage.setItem('admin_auth', 'true');
      setLoginError(false);
    } else {
      setLoginError(true);
      setTimeout(() => setLoginError(false), 2000);
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('admin_auth');
  };

  const updateBookingStatus = (id: string, newStatus: Booking['status']) => {
    const updated = bookings.map(b => b.id === id ? { ...b, status: newStatus } : b);
    setBookings(updated);
    localStorage.setItem('ab_cab_bookings', JSON.stringify(updated));
  };

  const filteredBookings = bookings.filter(b => 
    filterStatus === 'all' ? true : b.status === filterStatus
  );

  const stats = {
    total: bookings.length,
    active: bookings.filter(b => b.status === 'confirmed' || b.status === 'pending').length,
    revenue: bookings.reduce((acc, b) => b.status === 'completed' ? acc + b.fare : acc, 0),
    efficiency: '98.2%'
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-matte-black flex items-center justify-center p-6 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.05)_0%,transparent_70%)]">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-panel w-full max-w-md p-10 rounded-[3rem] border-white/5 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-gold/10 blur-[100px] -translate-y-1/2 translate-x-1/2 rounded-full"></div>
          
          <div className="flex flex-col items-center mb-10">
            <Logo className="mb-8" />
            <div className="h-px w-20 bg-gold/30 mb-8" />
            <h2 className="text-2xl font-display font-bold tracking-tight uppercase">Admin Login</h2>
            <p className="text-white/40 text-[10px] uppercase tracking-widest mt-2 font-bold">Secure Access Portal</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] uppercase font-bold text-gold tracking-widest ml-1">Master Password</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={cn(
                  "w-full bg-white/5 border rounded-xl py-4 px-4 focus:outline-none transition-all text-sm",
                  loginError ? "border-red-500/50" : "border-white/10 focus:border-gold/50"
                )}
                placeholder="••••••••"
              />
              {loginError && (
                <motion.p 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="text-[10px] text-red-400 font-bold ml-1"
                >
                  Access Denied. Invalid Authorization.
                </motion.p>
              )}
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-gold text-matte-black font-black py-4 rounded-xl gold-glow text-sm uppercase tracking-widest"
            >
              Authorize Entry
            </motion.button>
          </form>

          <p className="text-center mt-8 text-[9px] text-white/20 uppercase tracking-[0.3em]">
            Protocol v4.2.0 • Encrypted Connection
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-matte-black text-white flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-72 bg-black border-r border-white/5 flex flex-col p-8 z-20">
        <Logo className="mb-12" />
        
        <nav className="flex-grow space-y-2">
          {[
            { id: 'bookings', label: 'Bookings', icon: Calendar },
            { id: 'fleet', label: 'Fleet Status', icon: Car },
            { id: 'users', label: 'Customers', icon: Users },
            { id: 'analytics', label: 'Analytics', icon: BarChart3 },
            { id: 'settings', label: 'Settings', icon: Settings },
          ].map(item => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                "w-full flex items-center gap-4 px-6 py-4 rounded-2xl text-sm font-bold tracking-tight transition-all",
                activeTab === item.id 
                  ? "bg-gold text-matte-black shadow-[0_10px_20px_rgba(212,175,55,0.15)]" 
                  : "text-white/40 hover:text-white hover:bg-white/5"
              )}
            >
              <item.icon size={20} />
              {item.label}
              {activeTab === item.id && <motion.div layoutId="active" className="ml-auto"><ChevronRight size={16} /></motion.div>}
            </button>
          ))}
        </nav>

        <button 
          onClick={handleLogout}
          className="mt-auto flex items-center gap-4 px-6 py-4 rounded-2xl text-sm font-bold text-red-400 hover:bg-red-400/10 transition-all"
        >
          <LogOut size={20} />
          Terminate Session
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-grow overflow-y-auto p-6 md:p-12 relative bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.03)_0%,transparent_50%)]">
        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
          <div>
            <h1 className="text-4xl font-display font-bold uppercase tracking-tight">
              {activeTab.replace('_', ' ')} <span className="text-gold">Commander</span>
            </h1>
            <p className="text-white/40 text-[10px] uppercase tracking-widest mt-2 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              Live Operations Monitoring Control
            </p>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={18} />
              <input 
                type="text" 
                placeholder="Search resources..."
                className="bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-6 focus:outline-none focus:border-gold/50 transition-all text-xs w-64"
              />
            </div>
            <button className="p-3 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all">
              <Filter size={18} className="text-gold" />
            </button>
          </div>
        </header>

        {activeTab === 'bookings' && (
          <div className="space-y-8">
            {/* Stats Bar */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { label: 'Intelligence Log', value: stats.total, delta: 'Missions', icon: Calendar },
                { label: 'Active Deployments', value: stats.active, delta: 'Live', icon: Car },
                { label: 'Projected Revenue', value: `₹${stats.revenue.toLocaleString()}`, delta: 'Cleared', icon: TrendingUp },
                { label: 'Operational Health', value: stats.efficiency, delta: 'Optimal', icon: Users },
              ].map((stat, i) => (
                <div key={i} className="glass-panel p-6 rounded-3xl border-white/5 relative overflow-hidden group">
                  <div className="absolute -right-4 -bottom-4 text-white/[0.03] group-hover:text-gold/[0.05] transition-colors">
                    <stat.icon size={80} />
                  </div>
                  <p className="text-[10px] uppercase font-bold text-white/30 tracking-widest mb-2">{stat.label}</p>
                  <div className="flex items-end gap-3">
                    <span className="text-3xl font-display font-bold whitespace-nowrap">{stat.value}</span>
                    <span className="text-[10px] font-bold text-gold mb-1 flex items-center uppercase tracking-tighter">{stat.delta}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Bookings Table/List */}
            <div className="glass-panel rounded-[3rem] border-white/5 overflow-hidden">
              <div className="p-8 border-b border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                  <h3 className="text-lg font-bold uppercase tracking-tight">Mission Operations Log</h3>
                  <p className="text-[10px] text-white/30 uppercase tracking-[0.2em] font-bold mt-1">Real-time vector tracking</p>
                </div>
                
                <div className="flex items-center gap-2 bg-white/5 p-1 rounded-2xl border border-white/5">
                  {(['all', 'pending', 'confirmed', 'completed', 'cancelled'] as const).map((status) => (
                    <button
                      key={status}
                      onClick={() => setFilterStatus(status)}
                      className={cn(
                        "px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all",
                        filterStatus === status ? "bg-gold text-black shadow-lg" : "text-white/40 hover:text-white"
                      )}
                    >
                      {status}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-4">
                  <button 
                    onClick={() => {
                      const data = localStorage.getItem('ab_cab_bookings');
                      if (data) setBookings(JSON.parse(data));
                    }}
                    className="text-[10px] font-bold text-white/40 uppercase tracking-[0.2em] hover:text-gold transition-colors"
                  >
                    Resync
                  </button>
                  <button className="text-[10px] font-bold text-gold uppercase tracking-[0.2em] hover:opacity-70 transition-opacity">Export</button>
                </div>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-white/[0.02] text-[10px] font-bold uppercase tracking-widest text-white/30">
                      <th className="px-8 py-6">ID</th>
                      <th className="px-8 py-6">Intelligence</th>
                      <th className="px-8 py-6">Vector Class</th>
                      <th className="px-8 py-6">Path Map</th>
                      <th className="px-8 py-6">Intel/Time</th>
                      <th className="px-8 py-6">Deployment Stats</th>
                      <th className="px-8 py-6">Status</th>
                      <th className="px-8 py-6 text-right">Ops</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {filteredBookings.map((booking) => (
                      <motion.tr 
                        key={booking.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="group hover:bg-white/[0.01] transition-colors"
                      >
                        <td className="px-8 py-6">
                          <span className="font-mono text-gold text-xs font-bold">{booking.id}</span>
                        </td>
                        <td className="px-8 py-6">
                          <div>
                            <p className="text-sm font-bold">{booking.customerName || 'Guest User'}</p>
                            <p className="text-[10px] text-white/30 uppercase tracking-tighter">Verified VIP Access</p>
                          </div>
                        </td>
                        <td className="px-8 py-6">
                           <div className="flex items-center gap-3">
                            <div className="p-2 rounded-lg bg-gold/10 text-gold">
                              <Car size={14} />
                            </div>
                            <span className="text-xs uppercase font-bold tracking-tight">{booking.carModel}</span>
                           </div>
                        </td>
                        <td className="px-8 py-6">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2 text-[10px]">
                              <div className="w-1.5 h-1.5 rounded-full bg-gold" />
                              <span className="text-white/60 truncate max-w-[150px]">{booking.pickup}</span>
                            </div>
                            <div className="flex items-center gap-2 text-[10px]">
                              <div className="w-1.5 h-1.5 rounded-full border border-gold" />
                              <span className="text-white/60 truncate max-w-[150px]">{booking.destination}</span>
                            </div>
                          </div>
                        </td>
                        <td className="px-8 py-6">
                          <div className="text-xs">
                            <p className="font-bold">{booking.date}</p>
                            <p className="text-white/40">{booking.time}</p>
                          </div>
                        </td>
                        <td className="px-8 py-6">
                          <div className="text-xs">
                            <p className="font-bold">{booking.passengers}</p>
                            <p className="text-gold font-display font-bold">₹{booking.fare.toLocaleString()}</p>
                          </div>
                        </td>
                        <td className="px-8 py-6">
                          <span className={cn(
                            "px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest inline-flex items-center gap-2",
                            booking.status === 'confirmed' ? "bg-green-500/10 text-green-400 border border-green-500/20" :
                            booking.status === 'pending' ? "bg-yellow-500/10 text-yellow-500 border border-yellow-500/20" :
                            booking.status === 'completed' ? "bg-blue-500/10 text-blue-400 border border-blue-500/20" :
                            "bg-red-500/10 text-red-500 border border-red-500/20"
                          )}>
                            <div className={cn(
                              "w-1 h-1 rounded-full",
                              booking.status === 'confirmed' ? "bg-green-400" :
                              booking.status === 'pending' ? "bg-yellow-500" :
                              booking.status === 'completed' ? "bg-blue-400" :
                              "bg-red-500"
                            )}></div>
                            {booking.status}
                          </span>
                        </td>
                        <td className="px-8 py-6 text-right">
                          <div className="flex items-center justify-end gap-2">
                             <button 
                               onClick={() => updateBookingStatus(booking.id, 'confirmed')}
                               className="p-2 hover:bg-green-500/10 text-green-400 rounded-lg transition-all" 
                               title="Authorize"
                             >
                               <CheckCircle2 size={16} />
                             </button>
                             <button 
                               onClick={() => updateBookingStatus(booking.id, 'completed')}
                               className="p-2 hover:bg-blue-500/10 text-blue-400 rounded-lg transition-all" 
                               title="Archive"
                             >
                               <Clock size={16} />
                             </button>
                             <button 
                               onClick={() => updateBookingStatus(booking.id, 'cancelled')}
                               className="p-2 hover:bg-red-500/10 text-red-400 rounded-lg transition-all" 
                               title="Abort"
                             >
                               <XCircle size={16} />
                             </button>
                          </div>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              <div className="p-8 bg-black/40 flex items-center justify-between">
                <p className="text-[10px] text-white/20 uppercase font-bold tracking-widest">Logged {filteredBookings.length} assignments in current sector</p>
                <div className="flex gap-2">
                  <button className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-[10px] font-bold uppercase tracking-widest hover:bg-white/10 transition-all disabled:opacity-30" disabled>Vector Down</button>
                  <button className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-[10px] font-bold uppercase tracking-widest hover:bg-white/10 transition-all disabled:opacity-30" disabled>Vector Up</button>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'fleet' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: 'Mercedes-Benz S-Class', id: 'MB-001', status: 'Active', driver: 'Rajesh K.', health: 98 },
              { name: 'BMW 7 Series', id: 'BMW-042', status: 'Active', driver: 'Suresh M.', health: 94 },
              { name: 'Toyota Innova Crysta', id: 'TOY-112', status: 'Maintenance', driver: 'N/A', health: 45 },
              { name: 'Audi A8 L', id: 'AUDI-005', status: 'Active', driver: 'Vikram S.', health: 91 },
              { name: 'Mercedes-Benz V-Class', id: 'MB-V22', status: 'Available', driver: 'Pending', health: 100 },
            ].map((car, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="glass-panel p-8 rounded-[2rem] border-white/5 relative group"
              >
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h4 className="font-bold text-lg">{car.name}</h4>
                    <p className="text-[10px] font-mono text-gold font-bold uppercase tracking-widest">{car.id}</p>
                  </div>
                  <div className={cn(
                    "px-3 py-1 rounded-full text-[8px] font-bold uppercase tracking-widest",
                    car.status === 'Active' ? "bg-green-500/10 text-green-400" :
                    car.status === 'Maintenance' ? "bg-red-500/10 text-red-500" :
                    "bg-blue-500/10 text-blue-400"
                  )}>
                    {car.status}
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between text-xs">
                    <span className="text-white/40">Driver Assigned</span>
                    <span className="font-bold">{car.driver}</span>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                      <span className="text-white/40">Vehicle Health</span>
                      <span className={cn("font-bold", car.health < 50 ? "text-red-400" : "text-green-400")}>{car.health}%</span>
                    </div>
                    <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${car.health}%` }}
                        className={cn("h-full", car.health < 50 ? "bg-red-400" : "bg-gold")}
                      />
                    </div>
                  </div>
                </div>

                <button className="w-full mt-8 py-3 rounded-xl border border-white/10 text-[10px] font-bold uppercase tracking-widest group-hover:bg-gold group-hover:text-black transition-all">
                  Open Diagnostics
                </button>
              </motion.div>
            ))}
          </div>
        )}

        {activeTab === 'users' && (
          <div className="glass-panel rounded-[3rem] border-white/5 overflow-hidden">
            <div className="p-8 border-b border-white/5">
              <h3 className="text-lg font-bold uppercase tracking-tight">VIP Client Directory</h3>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-white/[0.02] text-[10px] font-bold uppercase tracking-widest text-white/30">
                      <th className="px-8 py-6">Client Name</th>
                      <th className="px-8 py-6">Engagement</th>
                      <th className="px-8 py-6">Total Spend</th>
                      <th className="px-8 py-6">Tier</th>
                      <th className="px-8 py-6 text-right">Profile</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {[
                      { name: 'Ankit Sharma', email: 'ankit@example.com', rides: 42, spend: '₹24,500', tier: 'Diamond' },
                      { name: 'Riya Patel', email: 'riya@example.com', rides: 12, spend: '₹8,200', tier: 'Gold' },
                      { name: 'Vikram Mehta', email: 'vikram@example.com', rides: 85, spend: '₹62,000', tier: 'Elite' },
                      { name: 'Neha Gupta', email: 'neha@example.com', rides: 5, spend: '₹2,100', tier: 'Silver' },
                    ].map((user, i) => (
                      <tr key={i} className="hover:bg-white/[0.01] transition-colors">
                        <td className="px-8 py-6">
                          <div>
                            <p className="text-sm font-bold">{user.name}</p>
                            <p className="text-[10px] text-white/30">{user.email}</p>
                          </div>
                        </td>
                        <td className="px-8 py-6">
                           <span className="text-xs font-bold">{user.rides} Assignments</span>
                        </td>
                        <td className="px-8 py-6">
                           <span className="text-xs font-bold font-display">{user.spend}</span>
                        </td>
                        <td className="px-8 py-6">
                           <span className={cn(
                             "px-3 py-1 rounded-full text-[8px] font-bold uppercase tracking-widest",
                             user.tier === 'Elite' ? "bg-gold text-black gold-glow" :
                             user.tier === 'Diamond' ? "bg-blue-500/10 text-blue-400 border border-blue-500/20" :
                             "bg-white/5 text-white/40 border border-white/10"
                           )}>
                             {user.tier}
                           </span>
                        </td>
                        <td className="px-8 py-6 text-right">
                           <button className="text-[10px] font-bold text-gold hover:underline">VIEW INTEL</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
            </div>
          </div>
        )}

        {(activeTab === 'analytics' || activeTab === 'settings') && (
          <div className="h-[400px] flex flex-col items-center justify-center glass-panel rounded-[3rem] border-white/5 border-dashed">
            <div className="w-20 h-20 rounded-full bg-gold/5 flex items-center justify-center mb-6 border border-gold/10">
              <Settings className="text-gold opacity-30 animate-spin-slow" size={32} />
            </div>
            <h3 className="text-xl font-bold uppercase tracking-tighter text-white/50">{activeTab.replace('_', ' ')} Module Offline</h3>
            <p className="text-[10px] text-white/20 uppercase tracking-[0.3em] mt-4">Module under tactical maintenance</p>
          </div>
        )}

      </main>

      {/* Global CSS for spin-slow */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 12s linear infinite;
        }
      `}} />
    </div>
  );
}
