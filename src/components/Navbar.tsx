import { Link } from 'react-router-dom';
import { Leaf, Search } from 'lucide-react';

export const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 glass-morphism px-6 py-4 shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-2 text-green-700 font-bold text-2xl">
          <Leaf className="w-8 h-8" />
          <span>Vườn Xanh</span>
        </Link>
        
        <div className="hidden md:flex items-center space-x-8">
          <Link to="/" className="text-stone-600 hover:text-green-600 transition-colors font-medium">Trang Chủ</Link>
          <Link to="/plants" className="text-stone-600 hover:text-green-600 transition-colors font-medium">Danh Sách Cây</Link>
          <Link to="/tips" className="text-stone-600 hover:text-green-600 transition-colors font-medium">Cẩm Nang</Link>
          <Link to="/about" className="text-stone-600 hover:text-green-600 transition-colors font-medium">Liên Hệ</Link>
          <button className="p-2 hover:bg-green-50 rounded-full transition-colors text-stone-600">
            <Search className="w-5 h-5" />
          </button>
        </div>
      </div>
    </nav>
  );
};
