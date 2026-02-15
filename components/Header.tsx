
import React from 'react';
import { Search, ChevronDown, Bell, Plus } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';

interface HeaderProps {
  onNewInvoice: () => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

const Header: React.FC<HeaderProps> = ({ onNewInvoice, searchQuery, onSearchChange }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const getPageTitle = () => {
    switch (location.pathname) {
      case '/': return 'Dashboard Overview';
      case '/invoice': return 'Tax Invoice Generator';
      case '/products': return 'Inventory & Products';
      case '/settings': return 'GST Information';
      default: return 'Ayra Billing';
    }
  };

  const handleNewInvoiceClick = () => {
    onNewInvoice();
    navigate('/invoice');
  };

  return (
    <header className="h-24 bg-white/95 backdrop-blur-md border-b border-gray-100 flex items-center justify-between px-8 sticky top-0 z-40 no-print">
      <div className="flex items-center gap-6">
        {/* Consistent Branding Logo in Header */}
        <div className="h-16 flex items-center bg-gray-50 px-4 rounded-xl border border-gray-100 shadow-sm">
          <img
            src="./logo.jpeg"
            alt="Ayra Health Mix"
            className="h-12 w-auto object-contain"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
              const parent = e.currentTarget.parentElement;
              if (parent) {
                parent.innerHTML =
                  '<div class="text-primary font-bold text-sm tracking-tight">Ayra Health Mix</div>';
              }
            }}
          />

        </div>
        <div className="h-8 w-[1px] bg-gray-100 mx-2 hidden lg:block"></div>
        <div className="flex flex-col hidden sm:flex">
          <h2 className="text-lg font-display font-bold text-charcoal">{getPageTitle()}</h2>
          <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="hidden lg:flex items-center bg-gray-50 border border-gray-100 px-4 py-2 rounded-2xl w-64 group focus-within:border-accent transition-all">
          <Search size={16} className="text-gray-400 group-focus-within:text-accent" />
          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent border-none focus:outline-none ml-3 text-sm w-full"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={handleNewInvoiceClick}
            className="flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-2xl text-sm font-semibold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20"
          >
            <Plus size={18} />
            New Invoice
          </button>

          <button className="p-2.5 text-gray-400 hover:text-accent hover:bg-accent/10 rounded-2xl transition-all relative">
            <Bell size={20} />
            <span className="absolute top-2.5 right-2.5 w-1.5 h-1.5 bg-red-500 rounded-full border border-white"></span>
          </button>

          <div className="h-10 w-[1px] bg-gray-100"></div>

          <button className="flex items-center gap-3 p-1.5 pr-3 hover:bg-gray-50 rounded-2xl transition-all">
            <div className="w-8 h-8 rounded-xl bg-accent/20 flex items-center justify-center text-accent">
              <span className="font-bold text-xs">A</span>
            </div>
            <ChevronDown size={14} className="text-gray-400" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
