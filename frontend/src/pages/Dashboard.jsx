import React, { useEffect, useState } from 'react';
import { extinguisherService, reportService } from '../services/api';
import { Plus, PenTool, ClipboardList, Trash2, LogOut, ShieldAlert } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const [extinguishers, setExtinguishers] = useState([]);
  const [count, setCount] = useState(0);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [listRes, countRes] = await Promise.all([
        extinguisherService.getAll(),
        reportService.getCount()
      ]);
      setExtinguishers(listRes.data);
      setCount(countRes.data.totalExtinguishers);
    } catch (err) {
      console.error('Error fetching data', err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this extinguisher?')) {
      try {
        await extinguisherService.delete(id);
        fetchData();
      } catch (err) {
        alert('Delete failed');
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow-sm px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-gray-800 flex items-center gap-2">
          <ShieldAlert className="text-red-600" /> FireSafe Admin
        </h1>
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-600">Role: <b className="text-red-600">{user.role}</b></span>
          <button 
            onClick={() => { logout(); navigate('/login'); }}
            className="flex items-center gap-1 text-sm text-gray-700 hover:text-red-600 transition-colors"
          >
            <LogOut size={18} /> Logout
          </button>
        </div>
      </nav>

      <main className="p-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-red-500">
            <p className="text-sm text-gray-500 font-medium">Total Extinguishers</p>
            <p className="text-3xl font-bold text-gray-900">{count}</p>
          </div>
          {/* Add more stats here */}
        </div>

        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-100 flex justify-between items-center">
            <h2 className="text-lg font-semibold text-gray-800">Inventory List</h2>
            <button 
              onClick={() => navigate('/add-extinguisher')}
              className="bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-red-700 transition-colors"
            >
              <Plus size={18} /> Add New
            </button>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 text-gray-600 text-sm uppercase font-semibold">
                <tr>
                  <th className="px-6 py-4">Serial No.</th>
                  <th className="px-6 py-4">Location</th>
                  <th className="px-6 py-4">Type</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-sm">
                {extinguishers.map((item) => (
                  <tr key={item._id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-gray-900">{item.serialNumber}</td>
                    <td className="px-6 py-4 text-gray-600">{item.location}</td>
                    <td className="px-6 py-4 text-gray-600">{item.type} ({item.size})</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        item.status === 'Active' ? 'bg-green-100 text-green-700' : 
                        item.status === 'Maintenance' ? 'bg-yellow-100 text-yellow-700' : 
                        'bg-red-100 text-red-700'
                      }`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right space-x-2">
                      <button 
                        onClick={() => navigate(`/maintenance/${item._id}`)}
                        className="text-blue-600 hover:text-blue-800 transition-colors"
                        title="Log Maintenance"
                      >
                        <PenTool size={18} />
                      </button>
                      <button 
                        onClick={() => handleDelete(item._id)}
                        className="text-red-500 hover:text-red-700 transition-colors"
                        title="Delete"
                      >
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
                {extinguishers.length === 0 && (
                  <tr>
                    <td colSpan="5" className="px-6 py-10 text-center text-gray-400 italic">
                      No extinguishers found in the inventory.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
