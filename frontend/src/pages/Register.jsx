import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authService } from '../services/api';
import { Flame } from 'lucide-react';

const Register = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    role: 'User'
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await authService.register(formData);
      navigate('/login');
    } catch (err) {
      console.error("Registration error:", err.response?.data);
      setError(err.response?.data?.message || err.response?.data?.error || 'Registration failed');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 px-4">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <Flame className="mx-auto h-12 w-12 text-red-600" />
        <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">Create Account</h2>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg">
          <form className="space-y-4" onSubmit={handleSubmit}>
            {error && <div className="text-red-600 text-sm text-center font-medium">{error}</div>}
            
            <div className="grid grid-cols-2 gap-4">
              <input type="text" placeholder="First Name" required className="border p-2 w-full rounded" value={formData.firstName} onChange={(e) => setFormData({...formData, firstName: e.target.value})} />
              <input type="text" placeholder="Last Name" required className="border p-2 w-full rounded" value={formData.lastName} onChange={(e) => setFormData({...formData, lastName: e.target.value})} />
            </div>
            
            <input type="email" placeholder="Email" required className="border p-2 w-full rounded" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} />
            <input type="password" placeholder="Password" required className="border p-2 w-full rounded" value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})} />
            
            <select className="border p-2 w-full rounded" value={formData.role} onChange={(e) => setFormData({...formData, role: e.target.value})}>
              <option value="User">User</option>
              <option value="Inspector">Inspector</option>
              <option value="Admin">Admin</option>
            </select>

            <button type="submit" className="w-full bg-red-600 text-white p-2 rounded hover:bg-red-700">Register</button>
          </form>
          
          <p className="mt-4 text-center text-sm">
            <Link to="/login" className="text-red-600 hover:text-red-500">Already have an account ? Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;  