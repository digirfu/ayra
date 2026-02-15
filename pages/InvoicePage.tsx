
import React, { useRef, useEffect } from 'react';
import {
  Plus, Trash2, Download, Save, Printer,
  Receipt, User, PackageSearch,
  ArrowLeft, Flower, ChevronDown
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { InvoiceData, InvoiceItem, Product } from '../types';
import { INDIAN_STATES } from '../constants';
import { calculateTotals, formatCurrency, numberToWords } from '../utils/gstCalculator';

interface InvoicePageProps {
  onSave: (invoice: InvoiceData) => void;
  invoice: InvoiceData;
  setInvoice: React.Dispatch<React.SetStateAction<InvoiceData>>;
  catalog: Product[];
  history: InvoiceData[];
}

const InvoicePage: React.FC<InvoicePageProps> = ({ onSave, invoice, setInvoice, catalog, history }) => {
  const navigate = useNavigate();
  const previewRef = useRef<HTMLDivElement>(null);
  const totals = calculateTotals(invoice);

  useEffect(() => {
    if (invoice.invoiceNo === 'AYRA-001' && history.length > 0) {
      const last = history[0].invoiceNo;
      const numMatch = last.match(/\d+/);
      if (numMatch) {
        const nextNum = parseInt(numMatch[0]) + 1;
        const formatted = `AYRA-${nextNum.toString().padStart(3, '0')}`;
        setInvoice(prev => ({ ...prev, invoiceNo: formatted }));
      }
    }
  }, [history, invoice.invoiceNo, setInvoice]);

  const handleInputChange = (section: string, field: string, value: any) => {
    setInvoice(prev => {
      if (section === 'top') return { ...prev, [field]: value };
      return {
        ...prev,
        [section]: {
          ...(prev as any)[section],
          [field]: value
        }
      };
    });
  };

  const addItem = () => {
    const newItem: InvoiceItem = {
      id: Math.random().toString(36).substr(2, 9),
      name: '',
      hsn: '',
      quantity: 0,
      unit: 'kg',
      rate: 0,
      amount: 0,
      gstRate: 5 // Default GST
    };
    setInvoice(prev => ({ ...prev, items: [...prev.items, newItem] }));
  };

  const removeItem = (id: string) => {
    if (invoice.items.length <= 1) return;
    setInvoice(prev => ({
      ...prev,
      items: prev.items.filter(item => item.id !== id)
    }));
  };

  const updateItem = (id: string, field: string, value: any) => {
    setInvoice(prev => {
      const newItems = prev.items.map(item => {
        if (item.id === id) {
          let updated = { ...item, [field]: value };

          if (field === 'name') {
            const found = catalog.find(p => p.name === value);
            if (found) {
              updated.hsn = found.hsn;
              updated.rate = found.rate;
              updated.unit = found.unit;
              updated.gstRate = found.gstRate || 5;
            }
          }

          if (field === 'quantity' || field === 'rate' || field === 'name' || field === 'gstRate') {
            updated.amount = (updated.quantity || 0) * (updated.rate || 0);
          }
          return updated;
        }
        return item;
      });
      return { ...prev, items: newItems };
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent, index: number, field: string) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const currentElement = e.target as HTMLElement;
      const row = currentElement.closest('.product-row');
      if (!row) return;

      const focusableSelectors = 'input, select';
      const inputs = Array.from(row.querySelectorAll(focusableSelectors)) as HTMLInputElement[];
      const currentIndex = inputs.indexOf(currentElement as HTMLInputElement);

      if (currentIndex !== -1 && currentIndex < inputs.length - 1) {
        inputs[currentIndex + 1].focus();
      } else if (currentIndex === inputs.length - 1) {
        if (index === invoice.items.length - 1) {
          addItem();
          setTimeout(() => {
            const nextRow = currentElement.closest('.product-row')?.nextElementSibling;
            const firstInput = nextRow?.querySelector('input');
            if (firstInput) (firstInput as HTMLElement).focus();
          }, 50);
        } else {
          const nextRow = currentElement.closest('.product-row')?.nextElementSibling;
          const firstInput = nextRow?.querySelector('input');
          if (firstInput) (firstInput as HTMLElement).focus();
        }
      }
    }
  };

  const handleSave = () => {
    onSave(invoice);
    alert(`Invoice ${invoice.invoiceNo} saved successfully!`);
    navigate('/');
  };

  const handlePrint = () => {
    window.print();
  };

  const handleExportPDF = () => {
    if (!previewRef.current) return;
    const element = previewRef.current;
    const opt = {
      margin: 0,
      filename: `${invoice.invoiceNo}_${invoice.customer.businessName || 'invoice'}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };
    // @ts-ignore
    html2pdf().set(opt).from(element).save();
    onSave(invoice);
  };

  return (
    <div className="flex flex-col lg:flex-row min-h-screen">
      <datalist id="product-list">
        {catalog.map(p => <option key={p.id} value={p.name} />)}
      </datalist>

      <div className="flex-1 p-4 sm:p-8 space-y-8 lg:max-w-2xl xl:max-w-3xl no-print overflow-y-auto custom-scroll h-screen bg-gray-50/50 border-r border-gray-200">
        <Link to="/" className="flex items-center gap-2 text-primary font-bold text-sm hover:translate-x-[-4px] transition-transform w-fit">
          <ArrowLeft size={16} /> Back to Dashboard
        </Link>

        {/* Invoice Info */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-4">
          <div className="flex items-center gap-2 text-primary border-b border-gray-50 pb-4 mb-4">
            <Receipt size={20} />
            <h3 className="font-display font-bold">Invoice Details</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold text-gray-400">Invoice Number</label>
              <input type="text" value={invoice.invoiceNo} onChange={(e) => handleInputChange('top', 'invoiceNo', e.target.value)} className="w-full px-4 py-2 bg-gray-50 border border-gray-100 rounded-xl outline-none" />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold text-gray-400">Invoice Date</label>
              <input type="date" value={invoice.invoiceDate} onChange={(e) => handleInputChange('top', 'invoiceDate', e.target.value)} className="w-full px-4 py-2 bg-gray-50 border border-gray-100 rounded-xl outline-none" />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold text-gray-400">Place of Supply</label>
              <select value={invoice.placeOfSupply} onChange={(e) => handleInputChange('top', 'placeOfSupply', e.target.value)} className="w-full px-4 py-2 bg-gray-50 border border-gray-100 rounded-xl outline-none">
                {INDIAN_STATES.map(state => <option key={state} value={state}>{state}</option>)}
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold text-gray-400">Payment Mode</label>
              <select value={invoice.paymentMode} onChange={(e) => handleInputChange('top', 'paymentMode', e.target.value)} className="w-full px-4 py-2 bg-gray-50 border border-gray-100 rounded-xl outline-none">
                <option value="Bank">Bank Transfer</option>
                <option value="UPI">UPI</option>
                <option value="Cash">Cash</option>
              </select>
            </div>
          </div>
        </div>

        {/* Customer Info */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-4">
          <div className="flex items-center gap-2 text-primary border-b border-gray-50 pb-4 mb-4">
            <User size={20} />
            <h3 className="font-display font-bold">Customer (Bill To)</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold text-gray-400">Customer Name</label>
              <input type="text" placeholder="Individual Name" value={invoice.customer.name} onChange={(e) => handleInputChange('customer', 'name', e.target.value)} className="w-full px-4 py-2 bg-gray-50 border border-gray-100 rounded-xl outline-none focus:ring-1 focus:ring-primary" />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold text-gray-400">Business Name</label>
              <input type="text" placeholder="Enterprise Pvt Ltd" value={invoice.customer.businessName} onChange={(e) => handleInputChange('customer', 'businessName', e.target.value)} className="w-full px-4 py-2 bg-gray-50 border border-gray-100 rounded-xl outline-none focus:ring-1 focus:ring-primary" />
            </div>
            <div className="space-y-1 sm:col-span-2">
              <label className="text-[10px] uppercase font-bold text-gray-400">Full Address</label>
              <textarea rows={2} placeholder="Street, City, Pin" value={invoice.customer.address} onChange={(e) => handleInputChange('customer', 'address', e.target.value)} className="w-full px-4 py-2 bg-gray-50 border border-gray-100 rounded-xl outline-none focus:ring-1 focus:ring-primary" />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold text-gray-400">State</label>
              <select value={invoice.customer.state} onChange={(e) => handleInputChange('customer', 'state', e.target.value)} className="w-full px-4 py-2 bg-gray-50 border border-gray-100 rounded-xl outline-none">
                {INDIAN_STATES.map(state => <option key={state} value={state}>{state}</option>)}
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold text-gray-400">Phone Number</label>
              <input type="text" placeholder="+91 00000 00000" value={invoice.customer.phone} onChange={(e) => handleInputChange('customer', 'phone', e.target.value)} className="w-full px-4 py-2 bg-gray-50 border border-gray-100 rounded-xl outline-none focus:ring-1 focus:ring-primary" />
            </div>
          </div>
        </div>

        {/* Product List */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-4">
          <div className="flex justify-between items-center border-b border-gray-50 pb-4 mb-4">
            <div className="flex items-center gap-2 text-primary">
              <PackageSearch size={20} />
              <h3 className="font-display font-bold">Products</h3>
            </div>
            <button onClick={addItem} className="flex items-center gap-1.5 text-xs font-bold text-success bg-success/10 px-3 py-1.5 rounded-lg hover:bg-success/20 transition-all">
              <Plus size={14} /> Add Row
            </button>
          </div>

          <div className="space-y-4">
            {invoice.items.map((item, index) => (
              <div key={item.id} className="p-4 bg-gray-50 border border-gray-100 rounded-2xl relative group product-row">
                <button onClick={() => removeItem(item.id)} className="absolute -top-2 -right-2 p-1.5 bg-red-100 text-red-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-10 hover:bg-red-200 shadow-sm"><Trash2 size={14} /></button>
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                  <div className="sm:col-span-5 space-y-1 relative">
                    <label className="text-[9px] uppercase font-bold text-gray-400">Description</label>
                    <div className="relative">
                      <input
                        list="product-list"
                        type="text"
                        value={item.name}
                        onChange={(e) => updateItem(item.id, 'name', e.target.value)}
                        onKeyDown={(e) => handleKeyDown(e, index, 'name')}
                        placeholder="Spice name..."
                        className="w-full bg-white border border-gray-200 pl-3 pr-8 py-1.5 rounded-lg text-sm focus:border-primary outline-none focus:ring-1 focus:ring-primary/20"
                      />
                      <ChevronDown size={14} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                    </div>
                  </div>
                  <div className="sm:col-span-2 space-y-1">
                    <label className="text-[9px] uppercase font-bold text-gray-400">HSN</label>
                    <input type="text" value={item.hsn} onChange={(e) => updateItem(item.id, 'hsn', e.target.value)} onKeyDown={(e) => handleKeyDown(e, index, 'hsn')} className="w-full bg-white border border-gray-200 px-3 py-1.5 rounded-lg text-sm outline-none" />
                  </div>
                  <div className="sm:col-span-2 space-y-1">
                    <label className="text-[9px] uppercase font-bold text-gray-400">GST %</label>
                    <select value={item.gstRate} onChange={(e) => updateItem(item.id, 'gstRate', Number(e.target.value))} onKeyDown={(e) => handleKeyDown(e, index, 'gstRate')} className="w-full bg-white border border-gray-200 px-3 py-1.5 rounded-lg text-sm outline-none">
                      <option value="0">0%</option>
                      <option value="5">5%</option>
                      <option value="12">12%</option>
                      <option value="18">18%</option>
                      <option value="28">28%</option>
                    </select>
                  </div>
                  <div className="sm:col-span-3 space-y-1">
                    <label className="text-[9px] uppercase font-bold text-gray-400">Unit</label>
                    <select value={item.unit} onChange={(e) => updateItem(item.id, 'unit', e.target.value)} onKeyDown={(e) => handleKeyDown(e, index, 'unit')} className="w-full bg-white border border-gray-200 px-3 py-1.5 rounded-lg text-sm outline-none">
                      <option value="kg">kg</option>
                      <option value="g">g</option>
                      <option value="pack">pack</option>
                    </select>
                  </div>

                  <div className="sm:col-span-4 space-y-1">
                    <label className="text-[9px] uppercase font-bold text-gray-400">Qty</label>
                    <input type="number" value={item.quantity || ''} placeholder="0" onChange={(e) => updateItem(item.id, 'quantity', parseFloat(e.target.value) || 0)} onKeyDown={(e) => handleKeyDown(e, index, 'quantity')} className="w-full bg-white border border-gray-200 px-3 py-1.5 rounded-lg text-sm outline-none focus:ring-1 focus:ring-primary/20" />
                  </div>
                  <div className="sm:col-span-4 space-y-1">
                    <label className="text-[9px] uppercase font-bold text-gray-400">Rate (₹)</label>
                    <input type="number" value={item.rate || ''} placeholder="0.00" onChange={(e) => updateItem(item.id, 'rate', parseFloat(e.target.value) || 0)} onKeyDown={(e) => handleKeyDown(e, index, 'rate')} className="w-full bg-white border border-gray-200 px-3 py-1.5 rounded-lg text-sm outline-none focus:ring-1 focus:ring-primary/20" />
                  </div>
                  <div className="sm:col-span-4 space-y-1">
                    <label className="text-[9px] uppercase font-bold text-gray-400">Subtotal</label>
                    <div className="px-3 py-1.5 font-bold text-primary text-sm">{formatCurrency(item.amount)}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-6">
          <div className="bg-warmBg/50 p-6 rounded-2xl border border-accent/20">
            <div className="flex justify-between items-center py-4 px-4 bg-primary rounded-xl text-white shadow-lg">
              <span className="font-display font-bold text-sm">Grand Total Payable</span>
              <span className="text-xl font-display font-black text-accent">{formatCurrency(totals.grandTotal)}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-4 pb-12">
          <button onClick={handleSave} className="flex-1 flex items-center justify-center gap-2 bg-success text-white py-4 rounded-2xl font-bold hover:bg-success/90 transition-all shadow-lg shadow-success/20 min-w-[150px]"><Save size={20} /> Save</button>
          <button onClick={handlePrint} className="flex-1 flex items-center justify-center gap-2 bg-charcoal text-white py-4 rounded-2xl font-bold hover:bg-black transition-all shadow-lg min-w-[150px]"><Printer size={20} /> Print Invoice</button>
          <button onClick={handleExportPDF} className="flex-1 flex items-center justify-center gap-2 bg-primary text-white py-4 rounded-2xl font-bold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 min-w-[150px]"><Download size={20} /> PDF</button>
        </div>
      </div>

      <div className="flex-1 bg-charcoal p-4 sm:p-8 flex items-start justify-center overflow-y-auto custom-scroll h-screen sticky top-0 no-print">
        <div ref={previewRef} className="a4-page shadow-2xl flex flex-col scale-[0.5] sm:scale-75 md:scale-90 lg:scale-100 origin-top">
          <div className="flex justify-between items-start mb-8">
            <div className="flex items-start gap-8">
              <img
                src="./logo.jpeg"
                alt={invoice.company.name}
                className="h-24 w-auto object-contain"
              />
              <div className="flex-1 space-y-4">
                <p className="text-[12px] text-gray-600 leading-snug font-medium max-w-[250px] whitespace-pre-line">
                  {invoice.company.address}
                </p>
                <div className="space-y-2 text-[11px]">
                  <div>
                    <p className="font-black text-charcoal uppercase tracking-tighter">GSTIN:</p>
                    <p className="text-gray-600 font-medium">{invoice.company.gstin}</p>
                  </div>
                  <div className="flex gap-1">
                    <p className="font-black text-charcoal uppercase tracking-tighter">MOB:</p>
                    <p className="text-gray-600 font-medium">{invoice.company.phone}</p>
                  </div>
                  <div>
                    <p className="font-black text-charcoal uppercase tracking-tighter">EMAIL:</p>
                    <p className="text-gray-600 font-medium lowercase">{invoice.company.email}</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="text-right">
              <h2 className="text-3xl font-display font-black text-primary/10 tracking-widest uppercase mb-4">Tax Invoice</h2>
              <div className="space-y-1 text-sm">
                <p><span className="text-gray-400">Invoice No:</span> <span className="font-bold text-charcoal">{invoice.invoiceNo}</span></p>
                <p><span className="text-gray-400">Date:</span> <span className="font-bold text-charcoal">{new Date(invoice.invoiceDate).toLocaleDateString('en-IN')}</span></p>
              </div>
            </div>
          </div>

          <div className="h-[1px] bg-gray-100 w-full mb-8"></div>

          <div className="grid grid-cols-2 gap-12 mb-10">
            <div>
              <p className="text-[10px] uppercase font-black text-accent tracking-widest mb-3">Bill To</p>
              <h4 className="font-bold text-charcoal text-lg mb-1">{invoice.customer.businessName || invoice.customer.name || 'Customer Name'}</h4>
              <p className="text-xs text-gray-500 leading-relaxed mb-2 whitespace-pre-wrap">{invoice.customer.address || 'Address Details'}</p>
              <div className="text-[10px] space-y-1">
                <p><span className="font-bold text-charcoal uppercase">Phone:</span> {invoice.customer.phone || 'N/A'}</p>
              </div>
            </div>
            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
              <p className="text-[10px] uppercase font-black text-accent tracking-widest mb-3">Supply Details</p>
              <div className="space-y-2 text-sm">
                <p><span className="text-gray-400">Place:</span> <span className="font-bold text-charcoal">{invoice.placeOfSupply}</span></p>
                <p><span className="text-gray-400">Mode:</span> <span className="font-bold text-charcoal">{invoice.paymentMode}</span></p>
              </div>
            </div>
          </div>

          <div className="flex-1 min-h-[400px]">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-primary text-white text-[10px] uppercase tracking-wider font-bold">
                  <th className="px-4 py-3 rounded-tl-xl w-8">#</th>
                  <th className="px-4 py-3">Description</th>
                  <th className="px-4 py-3 text-center">HSN</th>
                  <th className="px-4 py-3 text-center">Qty</th>
                  <th className="px-4 py-3 text-center">Unit</th>
                  <th className="px-4 py-3 text-right">Rate</th>
                  <th className="px-4 py-3 text-right rounded-tr-xl">Total</th>
                </tr>
              </thead>
              <tbody className="text-sm divide-y divide-gray-50">
                {invoice.items.map((item, idx) => (
                  <tr key={item.id}>
                    <td className="px-4 py-4 text-gray-400">{idx + 1}</td>
                    <td className="px-4 py-4 font-bold text-charcoal">{item.name || 'Spice Item'}</td>
                    <td className="px-4 py-4 text-center text-gray-500">{item.hsn}</td>
                    <td className="px-4 py-4 text-center font-medium">{item.quantity}</td>
                    <td className="px-4 py-4 text-center font-medium">{item.unit}</td>
                    <td className="px-4 py-4 text-right text-gray-500">{formatCurrency(item.rate)}</td>
                    <td className="px-4 py-4 text-right font-bold text-charcoal">{formatCurrency(item.amount)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-2 gap-8 items-start mb-10 border-t border-gray-100 pt-8">
            <div className="bg-accent/5 p-4 rounded-2xl border border-accent/10">
              <p className="text-[9px] uppercase font-black text-accent tracking-wider mb-1">Amount in Words</p>
              <p className="text-[11px] font-bold text-primary italic leading-tight capitalize">{numberToWords(totals.grandTotal)}</p>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-gray-500">Taxable Amount</span>
                <span className="font-bold text-charcoal">{formatCurrency(totals.subtotal)}</span>
              </div>

              {totals.isInterstate ? (
                <div className="flex justify-between text-xs">
                  <span className="text-gray-500">IGST</span>
                  <span className="font-bold text-charcoal">{formatCurrency(totals.igst)}</span>
                </div>
              ) : (
                <>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-500">CGST</span>
                    <span className="font-bold text-charcoal">{formatCurrency(totals.cgst)}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-500">SGST</span>
                    <span className="font-bold text-charcoal">{formatCurrency(totals.sgst)}</span>
                  </div>
                </>
              )}

              <div className="flex justify-between items-center py-4 px-4 bg-primary rounded-xl text-white mt-4">
                <span className="text-[10px] uppercase font-black tracking-widest opacity-70">Final Payable</span>
                <span className="text-xl font-display font-black text-accent">{formatCurrency(totals.grandTotal)}</span>
              </div>
            </div>
          </div>

          <div className="mt-auto pt-10 border-t border-gray-100 flex justify-between items-end">
            <p className="text-xs font-display font-bold text-primary italic">"Purely handmade, heartfully delivered."</p>
            <div className="text-center w-[180px]">
              <div className="h-12 w-full border-b border-dashed border-gray-300 mb-2"></div>
              <p className="text-[10px] uppercase font-black text-gray-400 tracking-widest">Authorized Signatory</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InvoicePage;
