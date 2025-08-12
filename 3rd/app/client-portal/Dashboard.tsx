'use client';

import { useState } from 'react';

interface User {
  name: string;
  email: string;
}

interface DashboardProps {
  user: User | null;
  onLogout: () => void;
}

export default function Dashboard({ user, onLogout }: DashboardProps) {
  const [activeSection, setActiveSection] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'ri-dashboard-line' },
    { id: 'order-tracking', label: 'Order Tracking', icon: 'ri-truck-line' },
    { id: 'new-order', label: 'New Order', icon: 'ri-add-circle-line' },
    { id: 'reorder', label: 'Reorder', icon: 'ri-repeat-line' },
    { id: 'document-vault', label: 'Document Vault', icon: 'ri-folder-line' },
    { id: 'reports', label: 'Reports', icon: 'ri-bar-chart-line' },
    { id: 'place-order', label: 'Place New Order', icon: 'ri-shopping-cart-line' },
  ];

  const renderContent = () => {
    switch (activeSection) {
      case 'dashboard':
        return <DashboardContent user={user} />;
      case 'order-tracking':
        return <OrderTrackingContent />;
      case 'new-order':
      case 'place-order':
        return <NewOrderContent />;
      case 'reorder':
        return <ReorderContent />;
      case 'document-vault':
        return <DocumentVaultContent />;
      case 'reports':
        return <ReportsContent />;
      default:
        return <DashboardContent user={user} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex items-center justify-between h-16 px-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-800">Client Portal</h2>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-gray-500 hover:text-gray-700"
          >
            <i className="ri-close-line w-6 h-6 flex items-center justify-center"></i>
          </button>
        </div>
        
        <nav className="mt-6 px-3">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveSection(item.id);
                setSidebarOpen(false);
              }}
              className={`w-full flex items-center px-3 py-3 mb-2 text-left rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                activeSection === item.id
                  ? 'bg-blue-50 text-blue-600 border-r-2 border-blue-600'
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              <i className={`${item.icon} w-5 h-5 flex items-center justify-center mr-3`}></i>
              {item.label}
            </button>
          ))}
          
          <button
            onClick={onLogout}
            className="w-full flex items-center px-3 py-3 text-left text-red-600 hover:bg-red-50 rounded-lg transition-colors mt-6 whitespace-nowrap cursor-pointer"
          >
            <i className="ri-logout-box-line w-5 h-5 flex items-center justify-center mr-3"></i>
            Logout
          </button>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 lg:ml-0">
        {/* Top Bar */}
        <div className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden text-gray-500 hover:text-gray-700 mr-4"
              >
                <i className="ri-menu-line w-6 h-6 flex items-center justify-center"></i>
              </button>
              <h1 className="text-2xl font-semibold text-gray-900">
                Welcome, {user?.name || 'Client'}
              </h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center text-sm text-gray-600">
                <i className="ri-user-line w-4 h-4 flex items-center justify-center mr-2"></i>
                {user?.email}
              </div>
            </div>
          </div>
        </div>

        {/* Page Content */}
        <div className="p-6">
          {renderContent()}
        </div>
      </div>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}
    </div>
  );
}

// Dashboard Content Components
function DashboardContent({ user }: { user: User | null }) {
  const stats = [
    { label: 'Active Orders', value: '12', icon: 'ri-shopping-bag-line', color: 'text-blue-600 bg-blue-100' },
    { label: 'Completed Orders', value: '89', icon: 'ri-check-circle-line', color: 'text-green-600 bg-green-100' },
    { label: 'In Production', value: '5', icon: 'ri-settings-line', color: 'text-orange-600 bg-orange-100' },
    { label: 'Pending Approval', value: '3', icon: 'ri-time-line', color: 'text-purple-600 bg-purple-100' },
  ];

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
            <div className="flex items-center">
              <div className={`p-3 rounded-lg ${stat.color}`}>
                <i className={`${stat.icon} w-6 h-6 flex items-center justify-center`}></i>
              </div>
              <div className="ml-4">
                <p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
                <p className="text-sm text-gray-600">{stat.label}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Orders */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Recent Orders</h3>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {[
              { id: 'ORD-2024-001', product: "Men's Cotton T-Shirts", quantity: '500 pcs', status: 'In Production', date: '2024-01-15' },
              { id: 'ORD-2024-002', product: "Women's Summer Dresses", quantity: '300 pcs', status: 'Quality Check', date: '2024-01-12' },
              { id: 'ORD-2024-003', product: "Kids' School Uniforms", quantity: '200 pcs', status: 'Shipped', date: '2024-01-10' },
            ].map((order) => (
              <div key={order.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-semibold text-gray-900">{order.id}</p>
                  <p className="text-sm text-gray-600">{order.product} - {order.quantity}</p>
                </div>
                <div className="text-right">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap ${
                    order.status === 'Shipped' ? 'bg-green-100 text-green-800' :
                    order.status === 'In Production' ? 'bg-orange-100 text-orange-800' :
                    'bg-blue-100 text-blue-800'
                  }`}>
                    {order.status}
                  </span>
                  <p className="text-xs text-gray-500 mt-1">{order.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function OrderTrackingContent() {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-6">Order Tracking</h3>
      <p className="text-gray-600">Track your orders in real-time and view delivery status.</p>
    </div>
  );
}

function NewOrderContent() {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-6">Place New Order</h3>
      <p className="text-gray-600">Create a new order with your specifications and requirements.</p>
    </div>
  );
}

function ReorderContent() {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-6">Reorder</h3>
      <p className="text-gray-600">Quickly reorder previous items with the same specifications.</p>
    </div>
  );
}

function DocumentVaultContent() {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-6">Document Vault</h3>
      <p className="text-gray-600">Access and manage your important documents, contracts, and certificates.</p>
    </div>
  );
}

function ReportsContent() {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-6">Reports</h3>
      <p className="text-gray-600">View detailed reports on your orders, spending, and performance metrics.</p>
    </div>
  );
}