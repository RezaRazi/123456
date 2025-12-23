import React from 'react';
import { Instagram, Twitter, Linkedin, Phone, Mail, MapPin } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        
        <div className="space-y-4">
          <h3 className="text-2xl font-bold text-white mb-4">مستربرند<span className="text-primary-500">میکاپ</span></h3>
          <p className="text-sm leading-relaxed">
            مرجع تخصصی محصولات سالنی و مراقبت مو. نمایندگی رسمی برندهای AGI Max, EXILURE و VIVASH در ایران.
          </p>
          <div className="flex gap-4 pt-2">
            <a href="https://instagram.com/MrBrandMakeup" target="_blank" rel="noopener noreferrer" className="hover:text-primary-500 transition-colors flex items-center gap-2">
                <Instagram size={20} />
                <span className="text-xs">@MrBrandMakeup</span>
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">دسترسی سریع</h4>
          <ul className="space-y-3 text-sm">
            <li><a href="#" className="hover:text-primary-500 transition-colors">درباره ما</a></li>
            <li><a href="#" className="hover:text-primary-500 transition-colors">تماس با ما</a></li>
            <li><a href="#" className="hover:text-primary-500 transition-colors">محصولات AGI Max</a></li>
            <li><a href="#" className="hover:text-primary-500 transition-colors">محصولات VIVASH</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">خدمات مشتریان</h4>
          <ul className="space-y-3 text-sm">
            <li><a href="#" className="hover:text-primary-500 transition-colors">پیگیری سفارش</a></li>
            <li><a href="#" className="hover:text-primary-500 transition-colors">مشاوره رایگان</a></li>
            <li><a href="#" className="hover:text-primary-500 transition-colors">پرسش‌های متداول</a></li>
            <li><a href="#" className="hover:text-primary-500 transition-colors">حریم خصوصی</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">تماس با ما</h4>
          <ul className="space-y-4 text-sm">
            <li className="flex items-center gap-3">
              <Phone size={18} className="text-primary-500" />
              <span>۰۲۱-۱۲۳۴۵۶۷۸</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={18} className="text-primary-500" />
              <span>info@mrbrandmakeup.com</span>
            </li>
            <li className="flex items-start gap-3">
              <MapPin size={18} className="text-primary-500 mt-1" />
              <span>تهران، خیابان ولیعصر، بالاتر از میدان ونک</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 border-t border-gray-800 pt-8 text-center text-sm text-gray-500">
        <p>© ۱۴۰۳ تمامی حقوق برای فروشگاه مستر برند میکاپ محفوظ است.</p>
      </div>
    </footer>
  );
};
