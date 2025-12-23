import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';

export const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isAdmin, setIsAdmin] = useState(false);
  const { login } = useStore();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate login
    login({
      id: '123',
      name: isAdmin ? 'مدیر سیستم' : 'کاربر گرامی',
      email,
      role: isAdmin ? 'admin' : 'customer',
      avatar: 'https://i.pravatar.cc/150?u=123'
    });
    navigate(isAdmin ? '/admin' : '/');
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">ورود به حساب کاربری</h1>
          <p className="text-gray-500">خوش آمدید! لطفا اطلاعات خود را وارد کنید.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">ایمیل</label>
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 rounded-lg py-3 px-4 focus:ring-2 focus:ring-primary-200 focus:border-primary-400 outline-none text-left"
              placeholder="name@example.com"
              dir="ltr"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">رمز عبور</label>
            <input 
              type="password" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 rounded-lg py-3 px-4 focus:ring-2 focus:ring-primary-200 focus:border-primary-400 outline-none text-left"
              placeholder="••••••••"
              dir="ltr"
            />
          </div>

          <div className="flex items-center gap-2">
            <input 
              type="checkbox" 
              id="admin"
              checked={isAdmin}
              onChange={(e) => setIsAdmin(e.target.checked)}
              className="rounded text-primary-600 focus:ring-primary-500"
            />
            <label htmlFor="admin" className="text-sm text-gray-600">ورود به عنوان مدیر (دمو)</label>
          </div>

          <button type="submit" className="w-full bg-primary-600 text-white py-3 rounded-xl font-bold hover:bg-primary-700 transition-colors">
            ورود
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-gray-500">
          حساب کاربری ندارید؟ <span className="text-primary-600 font-bold cursor-pointer hover:underline">ثبت‌نام کنید</span>
        </div>
      </div>
    </div>
  );
};
