/**
 * @file admin-sidebar.jsx
 * @description Sidebar panel menu for dashboard navigation and administrative functions
 */

import React from 'react';
import { LayoutDashboard, ShoppingCart, Users, PackagePlus } from 'lucide-react';

/**
 * Admin Sidebar component
 * @param {Object} props
 * @param {'dashboard'|'products'|'orders'|'users'} props.activeTab - Active tab state
 * @param {Function} props.setActiveTab - State handler to switch tabs
 */
const AdminSidebar = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Stats Overview', icon: LayoutDashboard },
    { id: 'products', label: 'Manage Products', icon: PackagePlus },
    { id: 'orders', label: 'Manage Orders', icon: ShoppingCart },
    { id: 'users', label: 'Registered Users', icon: Users }
  ];

  return (
    <div className="glass-panel rounded-3xl p-6 flex flex-col space-y-2 h-full">
      <div className="px-3 py-2.5 border-b border-dark-800/80 mb-4">
        <h3 className="text-xs font-bold uppercase tracking-wider text-dark-500">Management</h3>
      </div>

      {menuItems.map((item) => {
        const IconComponent = item.icon;
        const isActive = activeTab === item.id;
        
        return (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center space-x-3.5 px-4 py-3 text-sm font-semibold rounded-xl transition-all duration-150 ${
              isActive
                ? 'bg-primary-900/60 border border-primary-500/20 text-primary-400'
                : 'text-dark-400 hover:bg-dark-800/40 hover:text-white border border-transparent'
            }`}
          >
            <IconComponent size={18} />
            <span>{item.label}</span>
          </button>
        );
      })}
    </div>
  );
};

export default AdminSidebar;
export { AdminSidebar };
