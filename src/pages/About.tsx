import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, MessageCircle } from 'lucide-react';

export const About = () => {
  return (
    <div className="bg-stone-50 min-h-screen">
      {/* Hero Section */}
      <section className="relative py-24 px-6 bg-green-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img 
            src="https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?q=80&w=2000&auto=format&fit=crop" 
            alt="Garden background" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold mb-8"
          >
            Về chúng tôi & <span className="text-green-400">Sứ mệnh Xanh</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-green-100/80 leading-relaxed"
          >
            Vườn Xanh ra đời với mong muốn kết nối con người với thiên nhiên, chia sẻ kiến thức về các loài thực vật và truyền cảm hứng về một lối sống xanh, bền vững.
          </motion.p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white p-12 rounded-[3rem] shadow-sm border border-stone-100"
          >
            <h2 className="text-3xl font-bold text-stone-900 mb-8 flex items-center">
              <MessageCircle className="w-8 h-8 text-green-600 mr-4" />
              Liên hệ với chúng tôi
            </h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-stone-700 ml-1">Họ tên</label>
                  <input type="text" placeholder="Nguyễn Văn A" className="w-full px-6 py-4 rounded-2xl bg-stone-50 border border-stone-200 focus:ring-2 focus:ring-green-500 outline-none transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-stone-700 ml-1">Email</label>
                  <input type="email" placeholder="example@gmail.com" className="w-full px-6 py-4 rounded-2xl bg-stone-50 border border-stone-200 focus:ring-2 focus:ring-green-500 outline-none transition-all" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-stone-700 ml-1">Chủ đề</label>
                <input type="text" placeholder="Tôi cần tư vấn về..." className="w-full px-6 py-4 rounded-2xl bg-stone-50 border border-stone-200 focus:ring-2 focus:ring-green-500 outline-none transition-all" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-stone-700 ml-1">Tin nhắn</label>
                <textarea rows={5} placeholder="Nhập nội dung tin nhắn của bạn..." className="w-full px-6 py-4 rounded-2xl bg-stone-50 border border-stone-200 focus:ring-2 focus:ring-green-500 outline-none transition-all resize-none"></textarea>
              </div>
              <button className="w-full bg-green-600 hover:bg-green-700 text-white py-5 rounded-2xl font-bold text-lg flex items-center justify-center space-x-2 transition-all shadow-lg shadow-green-100">
                <span>Gửi tin nhắn</span>
                <Send className="w-5 h-5" />
              </button>
            </form>
          </motion.div>

          {/* Contact Info & Stats */}
          <div className="space-y-12">
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <h2 className="text-3xl font-bold text-stone-900">Thông tin kết nối</h2>
              <p className="text-stone-600 text-lg">
                Chúng tôi luôn lắng nghe và sẵn sàng giải đáp mọi thắc mắc của bạn về cây xanh và kỹ thuật chăm sóc.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center space-x-4 p-6 bg-white rounded-3xl border border-stone-100 shadow-sm">
                  <div className="bg-green-100 p-4 rounded-2xl text-green-700">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm text-stone-500">Email hỗ trợ</p>
                    <p className="text-lg font-bold text-stone-900">hello@vuonxanh.vn</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4 p-6 bg-white rounded-3xl border border-stone-100 shadow-sm">
                  <div className="bg-green-100 p-4 rounded-2xl text-green-700">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm text-stone-500">Hotline</p>
                    <p className="text-lg font-bold text-stone-900">1900 1234 56</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4 p-6 bg-white rounded-3xl border border-stone-100 shadow-sm">
                  <div className="bg-green-100 p-4 rounded-2xl text-green-700">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm text-stone-500">Địa chỉ văn phòng</p>
                    <p className="text-lg font-bold text-stone-900">Tầng 12, Tòa nhà Xanh, Quận 1, TP.HCM</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-green-50 p-8 rounded-3xl text-center">
                <p className="text-4xl font-bold text-green-700 mb-2">500+</p>
                <p className="text-sm font-bold text-stone-600 uppercase tracking-wider">Loài cây</p>
              </div>
              <div className="bg-green-50 p-8 rounded-3xl text-center">
                <p className="text-4xl font-bold text-green-700 mb-2">10k+</p>
                <p className="text-sm font-bold text-stone-600 uppercase tracking-wider">Thành viên</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
