import { Product } from '../types';

export const products: Product[] = [
  {
    id: '1',
    name: 'کراتین مو AGI Max',
    description: 'پک کراتین برزیلی AGI Max برای صافی و احیای ۱۰۰٪ موهای آسیب دیده. شامل شامپو قبل، مواد کراتین و ماسک تثبیت کننده.',
    price: 4500000,
    category: 'haircare',
    image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&q=80&w=600',
    rating: 5.0,
    isFeatured: true,
  },
  {
    id: '2',
    name: 'شامپو فری سولفات VIVASH',
    description: 'شامپو تخصصی ویواش فاقد سولفات و پارابن، مناسب برای موهای کراتین شده و رنگ شده.',
    price: 380000,
    category: 'haircare',
    image: 'https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?auto=format&fit=crop&q=80&w=600',
    rating: 4.8,
    isNew: true,
  },
  {
    id: '3',
    name: 'ماسک موی EXILURE',
    description: 'ماسک موی داخل حمام اگزیلور، آبرسان قوی و ترمیم کننده ساقه مو با روغن آرگان.',
    price: 450000,
    category: 'haircare',
    image: 'https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?auto=format&fit=crop&q=80&w=600',
    rating: 4.7,
  },
  {
    id: '4',
    name: 'روغن آرگان خالص AGI Max',
    description: 'روغن آرگان خالص برای از بین بردن وز مو و ایجاد درخشندگی فوق‌العاده.',
    price: 890000,
    category: 'haircare',
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=600',
    rating: 4.9,
    isFeatured: true,
  },
  {
    id: '5',
    name: 'کیت رنگ موی VIVASH',
    description: 'رنگ موی حرفه‌ای ویواش با پوشش دهی کامل سفیدی و حاوی کراتین.',
    price: 250000,
    category: 'haircolor',
    image: 'https://images.unsplash.com/photo-1608248597279-f99d160bfbc8?auto=format&fit=crop&q=80&w=600',
    rating: 4.6,
  },
  {
    id: '6',
    name: 'سرم دوفاز EXILURE',
    description: 'سرم دوفاز محافظ حرارت، مناسب برای استفاده قبل از سشوار و اتو مو.',
    price: 320000,
    category: 'haircare',
    image: 'https://images.unsplash.com/photo-1629198688000-71f23e745b6e?auto=format&fit=crop&q=80&w=600',
    rating: 4.5,
    isNew: true,
  },
];

export const categories = [
  { id: 'all', name: 'همه محصولات' },
  { id: 'haircare', name: 'مراقبت مو' },
  { id: 'haircolor', name: 'رنگ مو' },
  { id: 'treatment', name: 'تراپی و احیا' },
];
