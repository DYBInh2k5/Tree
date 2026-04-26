import { Leaf, Mail, Phone, MapPin } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-stone-900 text-stone-300 py-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        <div>
          <div className="flex items-center space-x-2 text-white font-bold text-xl mb-4">
            <Leaf className="w-6 h-6 text-green-500" />
            <span>Vườn Xanh</span>
          </div>
          <p className="text-stone-400">
            Khám phá và học hỏi về thế giới thực vật đa dạng xung quanh chúng ta. Hãy cùng nhau xây dựng một tương lai xanh hơn.
          </p>
        </div>
        
        <div>
          <h3 className="text-white font-bold mb-4">Liên Hệ</h3>
          <ul className="space-y-3">
            <li className="flex items-center space-x-3">
              <Mail className="w-4 h-4 text-green-500" />
              <span>contact@vuonxanh.vn</span>
            </li>
            <li className="flex items-center space-x-3">
              <Phone className="w-4 h-4 text-green-500" />
              <span>0123 456 789</span>
            </li>
            <li className="flex items-center space-x-3">
              <MapPin className="w-4 h-4 text-green-500" />
              <span>Hà Nội, Việt Nam</span>
            </li>
          </ul>
        </div>
        
        <div>
          <h3 className="text-white font-bold mb-4">Theo Dõi</h3>
          <p className="text-stone-400 mb-4">Đăng ký để nhận thông tin mới nhất về các loài cây.</p>
          <div className="flex space-x-2">
            <input 
              type="email" 
              placeholder="Email của bạn" 
              className="bg-stone-800 border-none rounded px-4 py-2 flex-grow focus:ring-2 focus:ring-green-500 outline-none"
            />
            <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded transition-colors">
              Gửi
            </button>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto border-t border-stone-800 mt-12 pt-8 text-center text-stone-500 text-sm">
        &copy; {new Date().getFullYear()} Vườn Xanh. Tất cả quyền được bảo lưu.
      </div>
    </footer>
  );
};
