
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import InvoicePage from './pages/InvoicePage';
import { InvoiceData, Product, CompanyDetails, PaymentDetails } from './types';
import { INITIAL_INVOICE, DEFAULT_COMPANY, DEFAULT_PAYMENT, INDIAN_STATES } from './constants';
import { Plus, Trash2, Save, Building2, CreditCard, Flower } from 'lucide-react';

const SPICE_HSN_CODES = [
  { code: '0910', desc: 'Ginger, Saffron, Turmeric, Curry, Spices' },
  { code: '0904', desc: 'Pepper of the genus Piper' },
  { code: '0907', desc: 'Cloves (whole fruit, cloves and stems)' },
  { code: '0908', desc: 'Nutmeg, mace and cardamoms' },
  { code: '0909', desc: 'Seeds of anise, badian, fennel, coriander' }
];

const GST_RATES = [0, 5, 12, 18, 28];

const GstSettingsPage = ({ company, payment, onSave }: { company: CompanyDetails, payment: PaymentDetails, onSave: (c: CompanyDetails, p: PaymentDetails) => void }) => {
  const [cForm, setCForm] = useState(company);
  const [pForm, setPForm] = useState(payment);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(cForm, pForm);
    alert("GST & Company Information updated successfully!");
  };

  return (
    <div className="p-8 max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4">
      <div className="flex items-center justify-between">
        <h3 className="text-2xl font-display font-bold text-charcoal">GST & Company Settings</h3>
        <button onClick={handleSubmit} className="flex items-center gap-2 bg-success text-white px-6 py-2.5 rounded-xl font-bold shadow-lg shadow-success/20 hover:bg-success/90 transition-all">
          <Save size={18} /> Save Settings
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm space-y-6">
          <div className="flex items-center gap-3 text-primary border-b border-gray-50 pb-4">
            <Building2 size={22} />
            <h4 className="font-bold text-lg">Business Identity</h4>
          </div>
          <div className="space-y-4">
            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold text-gray-400">Business Name</label>
              <input value={cForm.name} onChange={e => setCForm({ ...cForm, name: e.target.value })} className="w-full p-2.5 bg-gray-50 border rounded-xl outline-none focus:ring-1 focus:ring-primary" />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold text-gray-400">Full Address</label>
              <textarea rows={3} value={cForm.address} onChange={e => setCForm({ ...cForm, address: e.target.value })} className="w-full p-2.5 bg-gray-50 border rounded-xl outline-none focus:ring-1 focus:ring-primary" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-gray-400">GSTIN</label>
                <input value={cForm.gstin} onChange={e => setCForm({ ...cForm, gstin: e.target.value })} className="w-full p-2.5 bg-gray-50 border rounded-xl outline-none focus:ring-1 focus:ring-primary" />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-gray-400">Phone</label>
                <input value={cForm.phone} onChange={e => setCForm({ ...cForm, phone: e.target.value })} className="w-full p-2.5 bg-gray-50 border rounded-xl outline-none focus:ring-1 focus:ring-primary" />
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold text-gray-400">State</label>
              <select value={cForm.state} onChange={e => setCForm({ ...cForm, state: e.target.value })} className="w-full p-2.5 bg-gray-50 border rounded-xl outline-none focus:ring-1 focus:ring-primary">
                {INDIAN_STATES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm space-y-6">
          <div className="flex items-center gap-3 text-primary border-b border-gray-50 pb-4">
            <CreditCard size={22} />
            <h4 className="font-bold text-lg">Bank & Payment</h4>
          </div>
          <div className="space-y-4">
            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold text-gray-400">Bank Name</label>
              <input value={pForm.bankName} onChange={e => setPForm({ ...pForm, bankName: e.target.value })} className="w-full p-2.5 bg-gray-50 border rounded-xl outline-none focus:ring-1 focus:ring-primary" />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold text-gray-400">Account Number</label>
              <input value={pForm.accountNumber} onChange={e => setPForm({ ...pForm, accountNumber: e.target.value })} className="w-full p-2.5 bg-gray-50 border rounded-xl outline-none focus:ring-1 focus:ring-primary" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-gray-400">IFSC Code</label>
                <input value={pForm.ifsc} onChange={e => setPForm({ ...pForm, ifsc: e.target.value })} className="w-full p-2.5 bg-gray-50 border rounded-xl outline-none focus:ring-1 focus:ring-primary" />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-gray-400">UPI ID</label>
                <input value={pForm.upiId} onChange={e => setPForm({ ...pForm, upiId: e.target.value })} className="w-full p-2.5 bg-gray-50 border rounded-xl outline-none focus:ring-1 focus:ring-primary" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ProductsPage = ({ products, onAdd, onDelete, searchQuery }: { products: Product[], onAdd: (p: Product) => void, onDelete: (id: string) => void, searchQuery: string }) => {
  const [showAdd, setShowAdd] = useState(false);
  const [newP, setNewP] = useState<Partial<Product>>({ unit: 'kg', hsn: '0910', gstRate: 5 });

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.hsn.includes(searchQuery) ||
    p.id.includes(searchQuery)
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newP.name && newP.hsn) {
      onAdd({
        id: (Date.now()).toString(),
        name: newP.name,
        hsn: newP.hsn,
        rate: Number(newP.rate) || 0,
        unit: (newP.unit as any) || 'kg',
        gstRate: Number(newP.gstRate) || 0
      });
      setNewP({ unit: 'kg', hsn: '0910', gstRate: 5 });
      setShowAdd(false);
    }
  };

  return (
    <div className="p-8 space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-2xl font-display font-bold text-charcoal">Product Catalog</h3>
        <button
          onClick={() => setShowAdd(!showAdd)}
          className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-xl text-sm font-bold shadow-lg hover:bg-primary/90 transition-all"
        >
          <Plus size={18} /> Add New Product
        </button>
      </div>

      {showAdd && (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl shadow-sm border border-accent/20 grid grid-cols-1 md:grid-cols-5 gap-4 animate-in fade-in slide-in-from-top-4">
          <div className="flex flex-col gap-1">
            <label className="text-[10px] uppercase font-bold text-gray-400">Name</label>
            <input placeholder="Garam Masala" className="p-2 bg-gray-50 border rounded-lg focus:ring-1 focus:ring-primary outline-none text-sm" value={newP.name || ''} onChange={e => setNewP({ ...newP, name: e.target.value })} required />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-[10px] uppercase font-bold text-gray-400">HSN Code</label>
            <select className="p-2 bg-gray-50 border rounded-lg outline-none text-sm" value={newP.hsn} onChange={e => setNewP({ ...newP, hsn: e.target.value })} required>
              {SPICE_HSN_CODES.map(h => (
                <option key={h.code} value={h.code}>{h.code}</option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-[10px] uppercase font-bold text-gray-400">Base Rate</label>
            {/* Fix: Converted e.target.value to Number to resolve type error on line 160 */}
            <input placeholder="450" type="number" className="p-2 bg-gray-50 border rounded-lg outline-none text-sm" value={newP.rate || ''} onChange={e => setNewP({ ...newP, rate: Number(e.target.value) })} required />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-[10px] uppercase font-bold text-gray-400">GST %</label>
            <select className="p-2 bg-gray-50 border rounded-lg outline-none text-sm" value={newP.gstRate} onChange={e => setNewP({ ...newP, gstRate: Number(e.target.value) })}>
              {GST_RATES.map(r => <option key={r} value={r}>{r}%</option>)}
            </select>
          </div>
          <div className="flex items-end gap-2">
            <div className="flex flex-col gap-1 flex-1">
              <label className="text-[10px] uppercase font-bold text-gray-400">Unit</label>
              <select className="p-2 bg-gray-50 border rounded-lg outline-none text-sm" value={newP.unit} onChange={e => setNewP({ ...newP, unit: e.target.value as any })}>
                <option value="kg">kg</option>
                <option value="g">g</option>
                <option value="pack">pack</option>
              </select>
            </div>
            <button type="submit" className="bg-success text-white px-4 py-2 h-[38px] rounded-lg font-bold hover:bg-success/90 transition-all shadow-sm text-sm">Add</button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map((p) => (
          <div key={p.id} className="p-6 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow group relative">
            <button onClick={() => onDelete(p.id)} className="absolute top-4 right-4 p-2 text-red-400 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-50 rounded-full"><Trash2 size={16} /></button>
            <div className="flex justify-between items-start mb-1">
              <div className="text-xs font-black text-accent uppercase tracking-widest">SKU: {p.id.slice(-4)}</div>
              <div className="text-[10px] font-bold bg-primary/5 text-primary px-2 py-0.5 rounded-full border border-primary/10">GST: {p.gstRate}%</div>
            </div>
            <p className="font-bold text-lg text-primary mb-1">{p.name}</p>
            <p className="text-sm text-gray-500 font-medium">HSN: {p.hsn}</p>
            <div className="mt-4 pt-4 border-t border-gray-50 flex justify-between items-center">
              <span className="text-xl font-display font-bold text-charcoal">₹{p.rate}</span>
              <span className="text-xs bg-gray-100 px-2 py-1 rounded-md text-gray-400 font-bold uppercase">{p.unit}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

import LoginPage from './pages/LoginPage';
import ProtectedRoute from './components/ProtectedRoute';

const App: React.FC = () => {
  const [invoices, setInvoices] = useState<InvoiceData[]>([]);
  const [companyDetails, setCompanyDetails] = useState<CompanyDetails>(DEFAULT_COMPANY);
  const [paymentDetails, setPaymentDetails] = useState<PaymentDetails>(DEFAULT_PAYMENT);
  const [draftInvoice, setDraftInvoice] = useState<InvoiceData>({ ...INITIAL_INVOICE, company: DEFAULT_COMPANY, payment: DEFAULT_PAYMENT });
  const [searchQuery, setSearchQuery] = useState('');
  const [products, setProducts] = useState<Product[]>([
    { id: '1', name: 'Turmeric Powder', hsn: '0910', rate: 450, unit: 'kg', gstRate: 5 },
    { id: '2', name: 'Red Chili Powder', hsn: '0904', rate: 520, unit: 'kg', gstRate: 5 },
    { id: '3', name: 'Garam Masala', hsn: '0910', rate: 120, unit: 'pack', gstRate: 12 },
  ]);

  useEffect(() => {
    const savedInv = localStorage.getItem('ayra_invoices');
    if (savedInv) setInvoices(JSON.parse(savedInv));
    const savedProd = localStorage.getItem('ayra_products');
    if (savedProd) setProducts(JSON.parse(savedProd));
    const savedComp = localStorage.getItem('ayra_company');
    if (savedComp) setCompanyDetails(JSON.parse(savedComp));
    const savedPay = localStorage.getItem('ayra_payment');
    if (savedPay) setPaymentDetails(JSON.parse(savedPay));
  }, []);

  const handleUpdateCompany = (c: CompanyDetails, p: PaymentDetails) => {
    setCompanyDetails(c);
    setPaymentDetails(p);
    localStorage.setItem('ayra_company', JSON.stringify(c));
    localStorage.setItem('ayra_payment', JSON.stringify(p));
    setDraftInvoice(prev => ({ ...prev, company: c, payment: p }));
  };

  const handleNewInvoice = () => {
    const nextNo = "AYRA-" + (invoices.length + 1).toString().padStart(3, '0');
    setDraftInvoice({
      ...INITIAL_INVOICE,
      company: companyDetails,
      payment: paymentDetails,
      invoiceNo: nextNo,
      invoiceDate: new Date().toISOString().split('T')[0],
      items: [{ id: Math.random().toString(36).substr(2, 9), name: '', hsn: '', quantity: 0, unit: 'kg', rate: 0, amount: 0, gstRate: 5 }]
    });
  };

  const addInvoice = (invoice: InvoiceData) => {
    const newList = [invoice, ...invoices];
    setInvoices(newList);
    localStorage.setItem('ayra_invoices', JSON.stringify(newList));
    handleNewInvoice();
  };

  const deleteInvoice = (invoiceNo: string) => {
    if (window.confirm(`Are you sure you want to delete invoice ${invoiceNo}?`)) {
      const newList = invoices.filter(inv => inv.invoiceNo !== invoiceNo);
      setInvoices(newList);
      localStorage.setItem('ayra_invoices', JSON.stringify(newList));
    }
  };

  const addProduct = (p: Product) => {
    const newList = [...products, p];
    setProducts(newList);
    localStorage.setItem('ayra_products', JSON.stringify(newList));
  };

  const deleteProduct = (id: string) => {
    if (window.confirm("Delete this product?")) {
      const newList = products.filter(p => p.id !== id);
      setProducts(newList);
      localStorage.setItem('ayra_products', JSON.stringify(newList));
    }
  };

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/*"
          element={
            <ProtectedRoute>
              <div className="min-h-screen bg-warmBg flex">
                <Sidebar />
                <div className="flex-1 md:ml-64 flex flex-col min-h-screen">
                  <Header onNewInvoice={handleNewInvoice} searchQuery={searchQuery} onSearchChange={setSearchQuery} />
                  <main className="flex-1 overflow-x-hidden">
                    <Routes>
                      <Route path="/" element={<Dashboard invoices={invoices} onDeleteInvoice={deleteInvoice} onSave={addInvoice} searchQuery={searchQuery} />} />
                      <Route path="/invoice" element={<InvoicePage onSave={addInvoice} invoice={draftInvoice} setInvoice={setDraftInvoice} catalog={products} history={invoices} />} />
                      <Route path="/products" element={<ProductsPage products={products} onAdd={addProduct} onDelete={deleteProduct} searchQuery={searchQuery} />} />
                      <Route path="/settings" element={<GstSettingsPage company={companyDetails} payment={paymentDetails} onSave={handleUpdateCompany} />} />
                      <Route path="*" element={<Navigate to="/" />} />
                    </Routes>
                  </main>
                </div>
              </div>
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
};

export default App;
