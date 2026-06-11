import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { maintenanceService, extinguisherService } from '../services/api';
import { ArrowLeft, CheckCircle } from 'lucide-react';

const LogMaintenance = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [extinguisher, setExtinguisher] = useState(null);
  const [formData, setFormData] = useState({
    actions: '',
    date: new Date().toISOString().split('T')[0],
    conditions: 'Good'
  });

  useEffect(() => {
    fetchExtinguisher();
  }, [id]);

  const fetchExtinguisher = async () => {
    try {
      const response = await extinguisherService.getById(id);
      setExtinguisher(response.data);
    } catch (err) {
      alert('Error fetching extinguisher details');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await maintenanceService.logMaintenance({ ...formData, extinguisherId: id });
      alert('Maintenance logged successfully');
      navigate('/dashboard');
    } catch (err) {
      alert('Failed to log maintenance');
    }
  };

  if (!extinguisher) return <div className="p-6">Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-2xl mx-auto">
        <button 
          onClick={() => navigate('/dashboard')}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 transition-colors"
        >
          <ArrowLeft size={20} /> Back to Dashboard
        </button>

        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-100">
            <h1 className="text-xl font-bold text-gray-800">Log Maintenance</h1>
            <p className="text-sm text-gray-500">Device: {extinguisher.serialNumber} - {extinguisher.location}</p>
          </div>
          
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Actions Taken</label>
              <textarea
                required
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 min-h-[100px]"
                placeholder="Describe the maintenance performed..."
                value={formData.actions}
                onChange={(e) => setFormData({ ...formData, actions: e.target.value })}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Date</label>
                <input
                  type="date"
                  required
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Condition After</label>
                <select
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                  value={formData.conditions}
                  onChange={(e) => setFormData({ ...formData, conditions: e.target.value })}
                >
                  <option value="Good">Good</option>
                  <option value="Repair Needed">Repair Needed</option>
                  <option value="Replace Soon">Replace Soon</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-green-600 text-white py-2 rounded-lg font-medium flex items-center justify-center gap-2 hover:bg-green-700 transition-colors"
            >
              <CheckCircle size={18} /> Complete Log
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LogMaintenance;
