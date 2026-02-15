
import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  FilePlus,
  Package,
  Settings,
  LogOut
} from 'lucide-react';

const Sidebar: React.FC = () => {
  const menuItems = [
    { icon: <LayoutDashboard size={20} />, label: 'Dashboard', path: '/' },
    { icon: <FilePlus size={20} />, label: 'Create Invoice', path: '/invoice' },
    { icon: <Package size={20} />, label: 'Products', path: '/products' },
    { icon: <Settings size={20} />, label: 'GST Info', path: '/settings' },
  ];

  return (
    <div className="w-64 bg-primary h-screen flex flex-col fixed left-0 top-0 text-warmBg shadow-xl z-50 no-print hidden md:flex">
      {/* Logo Section - Branding from Uploaded Image */}
      <div className="p-4 border-b border-white/10">
        <div className="bg-white p-4 rounded-2xl flex items-center justify-center shadow-inner overflow-hidden border border-white/20">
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
      </div>

      {/* Navigation */}
      <nav className="flex-1 mt-4 px-4 space-y-2">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${isActive
                ? 'bg-accent text-primary font-semibold shadow-md translate-x-1'
                : 'hover:bg-white/10 text-white/70 hover:text-white'
              }`
            }
          >
            <span className="group-hover:scale-110 transition-transform">{item.icon}</span>
            <span className="text-sm font-medium">{item.label}</span>
          </NavLink>
        ))}

        <button
          onClick={() => {
            if (window.confirm('Are you sure you want to logout?')) {
              localStorage.removeItem('isAuthenticated');
              window.location.href = '/login';
            }
          }}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group hover:bg-red-500/20 text-white/70 hover:text-white mt-auto"
        >
          <span className="group-hover:scale-110 transition-transform"><LogOut size={20} /></span>
          <span className="text-sm font-medium">Logout</span>
        </button>
      </nav>

      {/* Footer Branding */}
      <div className="p-6 border-t border-white/10 text-center">
        <p className="text-[10px] text-accent/50 font-bold uppercase tracking-widest">Natural and Healthy</p>
      </div>
    </div>
  );
};

export default Sidebar;
