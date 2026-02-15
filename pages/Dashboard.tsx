
import React, { useMemo } from 'react';
import { TrendingUp, ShoppingBag, Receipt, IndianRupee, ArrowUpRight, ArrowDownRight, Trash2, Printer } from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar
} from 'recharts';
import { formatCurrency, calculateTotals } from '../utils/gstCalculator';
import { InvoiceData } from '../types';

interface DashboardProps {
  invoices: InvoiceData[];
  onDeleteInvoice: (invoiceNo: string) => void;
  onSave: (invoice: InvoiceData) => void;
  searchQuery: string;
}

const StatCard = ({ title, value, icon, change, isPositive }: any) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:border-primary/20 transition-all group">
    <div className="flex justify-between items-start mb-4">
      <div className={`p-3 rounded-2xl ${title.includes('GST') ? 'bg-accent/10 text-accent' : 'bg-primary/10 text-primary'}`}>
        {icon}
      </div>
      <div className={`flex items-center gap-1 text-xs font-bold ${isPositive ? 'text-success' : 'text-red-500'}`}>
        {isPositive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
        {change}%
      </div>
    </div>
    <p className="text-gray-500 text-sm font-medium">{title}</p>
    <h3 className="text-2xl font-display font-bold text-charcoal mt-1">{value}</h3>
  </div>
);

const Dashboard: React.FC<DashboardProps> = ({ invoices, onDeleteInvoice, searchQuery }) => {
  const stats = useMemo(() => {
    const todayStr = new Date().toISOString().split('T')[0];
    
    let todaySales = 0;
    let totalInvoices = invoices.length;
    let totalOrders = 0;
    let gstCollected = 0;
    let monthlyDataMap: Record<string, number> = {};

    invoices.forEach(inv => {
      const totals = calculateTotals(inv);
      const invDate = new Date(inv.invoiceDate);
      const monthKey = invDate.toLocaleString('default', { month: 'short' });
      
      monthlyDataMap[monthKey] = (monthlyDataMap[monthKey] || 0) + totals.grandTotal;
      
      if (inv.invoiceDate === todayStr) {
        todaySales += totals.grandTotal;
      }
      
      totalOrders += inv.items.reduce((acc, item) => acc + item.quantity, 0);
      gstCollected += (totals.cgst + totals.sgst + totals.igst);
    });

    const chartData = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map(m => ({
      name: m,
      revenue: monthlyDataMap[m] || 0
    })).filter((_, i) => i <= new Date().getMonth());

    return {
      todaySales,
      totalInvoices,
      totalOrders,
      gstCollected,
      chartData
    };
  }, [invoices]);

  const filteredInvoices = useMemo(() => {
    return invoices.filter(inv => 
      inv.invoiceNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inv.customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inv.customer.businessName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inv.customer.phone.includes(searchQuery)
    );
  }, [invoices, searchQuery]);

  const handlePrint = (inv: InvoiceData) => {
    alert(`Triggering Print for ${inv.invoiceNo}...`);
    window.print();
  };

  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Today's Sales" 
          value={formatCurrency(stats.todaySales)} 
          icon={<IndianRupee size={24} />} 
          change={stats.todaySales > 0 ? 100 : 0} 
          isPositive={true} 
        />
        <StatCard 
          title="Total Orders" 
          value={stats.totalOrders.toString()} 
          icon={<ShoppingBag size={24} />} 
          change={stats.totalOrders > 0 ? 10 : 0} 
          isPositive={true} 
        />
        <StatCard 
          title="Total Invoices" 
          value={stats.totalInvoices.toString()} 
          icon={<Receipt size={24} />} 
          change={stats.totalInvoices > 0 ? 5 : 0} 
          isPositive={true} 
        />
        <StatCard 
          title="Tax Revenue" 
          value={formatCurrency(stats.gstCollected)} 
          icon={<TrendingUp size={24} />} 
          change={2} 
          isPositive={true} 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-display font-bold text-charcoal">Monthly Revenue</h3>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={stats.chartData}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#7A1F1F" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#7A1F1F" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#9ca3af'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#9ca3af'}} />
                <Tooltip />
                <Area type="monotone" dataKey="revenue" stroke="#7A1F1F" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="font-display font-bold text-charcoal mb-6">Sales Distribution</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={[
                { name: 'Today', value: stats.todaySales },
                { name: 'Total', value: stats.chartData.reduce((a,b) => a+b.revenue, 0) },
              ]}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#9ca3af'}} />
                <YAxis hide />
                <Tooltip />
                <Bar dataKey="value" fill="#D4A017" radius={[6, 6, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-50 flex justify-between items-center">
          <h3 className="font-display font-bold text-charcoal">
            {searchQuery ? `Search Results for "${searchQuery}"` : 'Recent Invoices'}
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-[10px] uppercase tracking-wider text-gray-400 font-bold">
              <tr>
                <th className="px-6 py-4">Invoice No</th>
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Phone Number</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 text-sm">
              {filteredInvoices.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-gray-400 italic">
                    {searchQuery ? `No invoices found matching "${searchQuery}"` : 'No invoices generated yet.'}
                  </td>
                </tr>
              ) : (
                filteredInvoices.slice(0, 10).map((inv) => {
                  const totals = calculateTotals(inv);
                  return (
                    <tr key={inv.invoiceNo} className="hover:bg-gray-50/50 transition-all group">
                      <td className="px-6 py-4 font-bold text-primary">{inv.invoiceNo}</td>
                      <td className="px-6 py-4 text-charcoal font-medium">{inv.customer.businessName || inv.customer.name}</td>
                      <td className="px-6 py-4 text-gray-500">{inv.customer.phone || 'N/A'}</td>
                      <td className="px-6 py-4 font-bold text-charcoal">{formatCurrency(totals.grandTotal)}</td>
                      <td className="px-6 py-4 flex items-center gap-1">
                        <button 
                          onClick={() => handlePrint(inv)}
                          className="p-2 text-primary hover:bg-primary/10 rounded-lg transition-all"
                          title="Print"
                        >
                          <Printer size={16} />
                        </button>
                        <button 
                          onClick={() => onDeleteInvoice(inv.invoiceNo)}
                          className="p-2 text-red-400 hover:bg-red-50 rounded-lg transition-all"
                          title="Delete"
                        >
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
