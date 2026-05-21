/**
 * @file admin-dashboard.jsx
 * @description Comprehensive administrative dashboard providing catalog CRUD, order dispatch systems, and customer databases
 */

import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts, createProduct, updateProduct, deleteProduct } from '../redux/slices/productSlice';
import { fetchAllOrders, updateOrderStatus } from '../redux/slices/orderSlice';
import api from '../utils/api';
import AdminSidebar from '../components/admin/admin-sidebar';
import StatCard from '../components/admin/stat-card';
import LoadingSpinner from '../components/common/loading-spinner';
import { Button } from '../components/common/button';
import { Input } from '../components/common/input';
import { DollarSign, ShoppingBag, Plus, Trash2, Edit3, X, User, CheckCircle, Package } from 'lucide-react';

const AdminDashboard = () => {
  const dispatch = useDispatch();

  const { products, loading: productsLoading } = useSelector((state) => state.products);
  const { adminOrders, loading: ordersLoading } = useSelector((state) => state.orders);

  const [activeTab, setActiveTab] = useState('dashboard');
  const [users, setUsers] = useState([]);
  const [usersLoading, setUsersLoading] = useState(false);

  // Modals & Form states
  const [showProductModal, setShowProductModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [productForm, setProductForm] = useState({
    name: '',
    description: '',
    price: '',
    imageUrl: '',
    category: 'Electronics',
    stock: ''
  });

  // Fetch initial data
  useEffect(() => {
    dispatch(fetchProducts());
    dispatch(fetchAllOrders());
    
    // Fetch users (Admin endpoint)
    const fetchUsersData = async () => {
      setUsersLoading(true);
      try {
        const response = await api.get('/users');
        setUsers(response.data.data);
      } catch (err) {
        console.error('Failed to fetch users list:', err.message);
      } finally {
        setUsersLoading(false);
      }
    };
    fetchUsersData();
  }, [dispatch]);

  // Sync edit form fields
  useEffect(() => {
    if (editingProduct) {
      setProductForm({
        name: editingProduct.name,
        description: editingProduct.description,
        price: editingProduct.price,
        imageUrl: editingProduct.imageUrl,
        category: editingProduct.category,
        stock: editingProduct.stock
      });
    } else {
      setProductForm({
        name: '',
        description: '',
        price: '',
        imageUrl: '',
        category: 'Electronics',
        stock: ''
      });
    }
  }, [editingProduct]);

  // Compute stat totals
  const totalSales = adminOrders
    .filter(o => o.paymentStatus === 'paid' || o.status !== 'cancelled')
    .reduce((sum, o) => sum + Number(o.totalAmount), 0);
  
  const pendingOrders = adminOrders.filter(o => o.status === 'pending').length;

  const handleProductSubmit = async (e) => {
    e.preventDefault();
    if (!productForm.name || !productForm.description || !productForm.price || !productForm.imageUrl || !productForm.stock) {
      return alert('All fields are required');
    }

    const payload = {
      ...productForm,
      price: Number(productForm.price),
      stock: parseInt(productForm.stock, 10)
    };

    if (editingProduct) {
      // Update
      await dispatch(updateProduct({ id: editingProduct.id, productData: payload })).unwrap();
    } else {
      // Create
      await dispatch(createProduct(payload)).unwrap();
    }

    setShowProductModal(false);
    setEditingProduct(null);
  };

  const handleProductDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      dispatch(deleteProduct(id));
    }
  };

  const handleStatusUpdate = async (id, status, paymentStatus) => {
    const payload = {};
    if (status) payload.status = status;
    if (paymentStatus) payload.paymentStatus = paymentStatus;

    dispatch(updateOrderStatus({ id, statusData: payload }));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-28 sm:px-6 lg:px-8">
      
      {/* Title */}
      <div className="border-b border-dark-900 pb-8 mb-12">
        <h1 className="text-3xl font-extrabold tracking-tight text-white">Admin Control Panel</h1>
        <p className="text-xs text-dark-400">Configure catalog lists, manage checkouts, and inspect system logs</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-10 items-start">
        
        {/* Sidebar tabs */}
        <div className="lg:col-span-1">
          <AdminSidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        </div>

        {/* Tab content panel */}
        <div className="lg:col-span-3">
          
          {/* TAB 1: DASHBOARD STATS */}
          {activeTab === 'dashboard' && (
            <div className="space-y-10 animate-fade-in">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <StatCard
                  title="Total Revenue"
                  value={`$${totalSales.toFixed(2)}`}
                  icon={<DollarSign size={20} />}
                  color="secondary"
                />
                <StatCard
                  title="Active Orders"
                  value={adminOrders.length}
                  icon={<ShoppingBag size={20} />}
                  color="primary"
                />
                <StatCard
                  title="Pending Dispatch"
                  value={pendingOrders}
                  icon={<Package size={20} />}
                  color="accent"
                />
              </div>

              {/* Graphical mock box */}
              <div className="glass-panel rounded-3xl p-6 space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-white">Sales Logs Overview</h4>
                <div className="h-44 bg-dark-950/60 rounded-2xl border border-dark-900/60 flex items-end p-6 gap-3">
                  {/* Visual simulated graph bars */}
                  {[45, 60, 30, 80, 50, 75, 90, 65, 40, 85].map((h, i) => (
                    <div key={i} className="flex-grow flex flex-col items-center gap-2">
                      <div
                        style={{ height: `${h}%` }}
                        className="w-full bg-gradient-to-t from-primary-600 to-primary-500 rounded-md shadow-lg shadow-primary-900/10 min-h-[10%]"
                      />
                      <span className="text-[8px] text-dark-500 font-bold uppercase">W{i+1}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: MANAGE PRODUCTS */}
          {activeTab === 'products' && (
            <div className="space-y-6 animate-fade-in">
              <div className="flex justify-between items-center bg-dark-900/20 border border-dark-900 p-6 rounded-3xl">
                <div className="space-y-0.5">
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider">Catalog Inventory</h3>
                  <p className="text-xs text-dark-500">Edit features or adjust stock levels</p>
                </div>
                <Button
                  onClick={() => {
                    setEditingProduct(null);
                    setShowProductModal(true);
                  }}
                  variant="primary"
                  className="flex items-center space-x-2"
                >
                  <Plus size={16} />
                  <span>Add Product</span>
                </Button>
              </div>

              {productsLoading ? (
                <LoadingSpinner message="Checking inventory..." />
              ) : (
                <div className="glass-panel rounded-3xl overflow-hidden border-dark-800/80 overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs min-w-[600px]">
                    <thead>
                      <tr className="bg-dark-950/80 border-b border-dark-850 text-dark-400 font-bold uppercase tracking-wider">
                        <th className="p-4 pl-6">Product details</th>
                        <th className="p-4">Category</th>
                        <th className="p-4">Price</th>
                        <th className="p-4">Stock</th>
                        <th className="p-4 pr-6 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-dark-900/60">
                      {products.map((p) => (
                        <tr key={p.id} className="hover:bg-dark-900/10 transition-colors">
                          <td className="p-4 pl-6 flex items-center space-x-3">
                            <img src={p.imageUrl} alt={p.name} className="h-10 w-10 object-cover rounded-lg bg-dark-950" />
                            <span className="font-semibold text-white">{p.name}</span>
                          </td>
                          <td className="p-4 text-dark-300">{p.category}</td>
                          <td className="p-4 font-bold text-white">${Number(p.price).toFixed(2)}</td>
                          <td className="p-4 font-semibold text-dark-400">{p.stock} units</td>
                          <td className="p-4 pr-6 text-right space-x-2">
                            <button
                              onClick={() => {
                                setEditingProduct(p);
                                setShowProductModal(true);
                              }}
                              className="p-2 bg-dark-950 hover:bg-dark-800 border border-dark-850 text-dark-400 hover:text-white rounded-lg transition-all"
                            >
                              <Edit3 size={12} />
                            </button>
                            <button
                              onClick={() => handleProductDelete(p.id)}
                              className="p-2 bg-dark-950 hover:bg-red-950/20 border border-dark-850 text-dark-400 hover:text-red-400 rounded-lg transition-all"
                            >
                              <Trash2 size={12} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: MANAGE ORDERS */}
          {activeTab === 'orders' && (
            <div className="space-y-6 animate-fade-in">
              <div className="px-6 py-4 bg-dark-900/20 border border-dark-900 rounded-3xl">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">Transaction Dispatch System</h3>
                <p className="text-xs text-dark-500">Coordinate client parcels and mark completed collections</p>
              </div>

              {ordersLoading ? (
                <LoadingSpinner message="Checking dispatch records..." />
              ) : (
                <div className="glass-panel rounded-3xl overflow-hidden border-dark-800/80 overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs min-w-[700px]">
                    <thead>
                      <tr className="bg-dark-950/80 border-b border-dark-850 text-dark-400 font-bold uppercase tracking-wider">
                        <th className="p-4 pl-6">Order ID</th>
                        <th className="p-4">Customer</th>
                        <th className="p-4">Date</th>
                        <th className="p-4">Amount</th>
                        <th className="p-4">Payment</th>
                        <th className="p-4">Shipment Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-dark-900/60">
                      {adminOrders.map((o) => (
                        <tr key={o.id} className="hover:bg-dark-900/10 transition-colors">
                          <td className="p-4 pl-6 font-bold text-white">#{o.id}</td>
                          <td className="p-4">
                            <div className="flex flex-col">
                              <span className="font-semibold text-white">{o.User?.name}</span>
                              <span className="text-[10px] text-dark-500">{o.User?.email}</span>
                            </div>
                          </td>
                          <td className="p-4 text-dark-400">{new Date(o.createdAt).toLocaleDateString()}</td>
                          <td className="p-4 font-extrabold text-white">${Number(o.totalAmount).toFixed(2)}</td>
                          <td className="p-4">
                            <select
                              value={o.paymentStatus}
                              onChange={(e) => handleStatusUpdate(o.id, null, e.target.value)}
                              className="bg-dark-950 border border-dark-800 rounded-md py-1 px-2 text-xs font-semibold focus:outline-none text-white capitalize cursor-pointer"
                            >
                              <option value="pending">Pending</option>
                              <option value="paid">Paid</option>
                              <option value="failed">Failed</option>
                            </select>
                          </td>
                          <td className="p-4">
                            <select
                              value={o.status}
                              onChange={(e) => handleStatusUpdate(o.id, e.target.value, null)}
                              className="bg-dark-950 border border-dark-800 rounded-md py-1 px-2 text-xs font-semibold focus:outline-none text-white capitalize cursor-pointer"
                            >
                              <option value="pending">Pending</option>
                              <option value="processing">Processing</option>
                              <option value="shipped">Shipped</option>
                              <option value="delivered">Delivered</option>
                              <option value="cancelled">Cancelled</option>
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* TAB 4: REGISTERED USERS */}
          {activeTab === 'users' && (
            <div className="space-y-6 animate-fade-in">
              <div className="px-6 py-4 bg-dark-900/20 border border-dark-900 rounded-3xl">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">Customer Database</h3>
                <p className="text-xs text-dark-500">Review register files and account classifications</p>
              </div>

              {usersLoading ? (
                <LoadingSpinner message="Checking user index..." />
              ) : (
                <div className="glass-panel rounded-3xl overflow-hidden border-dark-800/80 overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs min-w-[600px]">
                    <thead>
                      <tr className="bg-dark-950/80 border-b border-dark-850 text-dark-400 font-bold uppercase tracking-wider">
                        <th className="p-4 pl-6">User ID</th>
                        <th className="p-4">Name</th>
                        <th className="p-4">Email Address</th>
                        <th className="p-4">Account Role</th>
                        <th className="p-4 pr-6">Date Registered</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-dark-900/60">
                      {users.map((u) => (
                        <tr key={u.id} className="hover:bg-dark-900/10 transition-colors">
                          <td className="p-4 pl-6 text-dark-500">#{u.id}</td>
                          <td className="p-4 font-semibold text-white">{u.name}</td>
                          <td className="p-4 text-dark-300">{u.email}</td>
                          <td className="p-4">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase border ${
                              u.role === 'admin' 
                                ? 'bg-primary-950/40 border-primary-500/20 text-primary-400' 
                                : 'bg-dark-900 border-dark-800 text-dark-400'
                            }`}>
                              {u.role}
                            </span>
                          </td>
                          <td className="p-4 pr-6 text-dark-400">{new Date(u.createdAt).toLocaleDateString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

        </div>

      </div>

      {/* Product ADD / EDIT Modal Dialog */}
      {showProductModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark-950/70 backdrop-blur-sm animate-fade-in">
          <div className="glass-panel w-full max-w-lg rounded-3xl border-dark-800 relative overflow-hidden">
            
            <div className="p-6 border-b border-dark-800 flex justify-between items-center bg-dark-900/10">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                {editingProduct ? 'Edit Catalog Product' : 'Add New Product'}
              </h3>
              <button
                onClick={() => {
                  setShowProductModal(false);
                  setEditingProduct(null);
                }}
                className="p-2 bg-dark-900 hover:bg-dark-800 border border-dark-800 rounded-xl text-dark-400"
              >
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleProductSubmit} className="p-6 space-y-4">
              <Input
                label="Product Name"
                value={productForm.name}
                onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
              />

              <div className="flex flex-col space-y-1.5 w-full">
                <label className="text-xs font-semibold uppercase tracking-wider text-dark-400">Description</label>
                <textarea
                  value={productForm.description}
                  onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                  rows={3}
                  className="w-full px-4 py-3 bg-dark-900 border border-dark-800 focus:ring-primary-500/20 focus:border-primary-500/70 rounded-xl text-xs text-dark-100 placeholder-dark-500 focus:outline-none focus:ring-4 transition-all"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Price ($)"
                  type="number"
                  step="0.01"
                  value={productForm.price}
                  onChange={(e) => setProductForm({ ...productForm, price: e.target.value })}
                />
                <Input
                  label="Stock Units"
                  type="number"
                  value={productForm.stock}
                  onChange={(e) => setProductForm({ ...productForm, stock: e.target.value })}
                />
              </div>

              <Input
                label="Image URL"
                value={productForm.imageUrl}
                onChange={(e) => setProductForm({ ...productForm, imageUrl: e.target.value })}
              />

              <div className="flex flex-col space-y-1.5 w-full">
                <label className="text-xs font-semibold uppercase tracking-wider text-dark-400">Category</label>
                <select
                  value={productForm.category}
                  onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                  className="w-full px-4 py-3 bg-dark-900 border border-dark-800 rounded-xl text-xs text-white focus:outline-none focus:border-primary-500 transition-all cursor-pointer"
                >
                  <option value="Electronics">Electronics</option>
                  <option value="Accessories">Accessories</option>
                  <option value="Furniture">Furniture</option>
                  <option value="Home Decor">Home Decor</option>
                </select>
              </div>

              <div className="pt-4 flex space-x-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setShowProductModal(false);
                    setEditingProduct(null);
                  }}
                  className="flex-grow"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="primary"
                  className="flex-grow"
                >
                  {editingProduct ? 'Save Changes' : 'Publish Product'}
                </Button>
              </div>
            </form>

          </div>
        </div>
      )}

    </div>
  );
};

export default AdminDashboard;
export { AdminDashboard };
