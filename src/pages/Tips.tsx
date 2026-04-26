import { motion } from 'framer-motion';
import { tips } from '../data/tips';
import { Calendar, Tag, ChevronRight } from 'lucide-react';

export const Tips = () => {
  return (
    <div className="py-12 px-6 min-h-screen bg-stone-50">
      <div className="max-w-7xl mx-auto">
        <header className="mb-16 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-stone-900 mb-6"
          >
            Cẩm nang <span className="text-green-600">Yêu Cây</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-stone-600 max-w-2xl mx-auto"
          >
            Nơi chia sẻ kiến thức, kinh nghiệm và những bí quyết giúp bạn chăm sóc khu vườn nhỏ của mình luôn xanh tốt mỗi ngày.
          </motion.p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tips.map((tip, index) => (
            <motion.article
              key={tip.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all group border border-stone-100 flex flex-col"
            >
              <div className="relative h-56 overflow-hidden">
                <img 
                  src={tip.image} 
                  alt={tip.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-white/90 backdrop-blur-sm text-green-700 text-xs font-bold px-3 py-1 rounded-full flex items-center shadow-sm">
                    <Tag className="w-3 h-3 mr-1" />
                    {tip.category}
                  </span>
                </div>
              </div>
              
              <div className="p-8 flex-grow flex flex-col">
                <div className="flex items-center text-stone-400 text-xs mb-4">
                  <Calendar className="w-4 h-4 mr-1" />
                  <span>{tip.date}</span>
                </div>
                
                <h2 className="text-xl font-bold text-stone-900 mb-4 group-hover:text-green-700 transition-colors">
                  {tip.title}
                </h2>
                
                <p className="text-stone-600 mb-6 line-clamp-3 text-sm leading-relaxed">
                  {tip.excerpt}
                </p>
                
                <div className="mt-auto">
                  <button className="text-green-700 font-bold flex items-center text-sm group-hover:translate-x-2 transition-transform">
                    Đọc tiếp <ChevronRight className="w-4 h-4 ml-1" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Newsletter Signup */}
        <motion.section 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-24 bg-green-900 rounded-[3rem] p-12 md:p-20 text-center text-white relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-green-800 rounded-full -translate-y-1/2 translate-x-1/2 opacity-20" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-green-700 rounded-full translate-y-1/2 -translate-x-1/2 opacity-20" />
          
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Đăng ký nhận tin</h2>
            <p className="text-green-100/80 mb-10 text-lg">
              Nhận ngay những mẹo chăm sóc cây hữu ích và thông tin về các loài cây mới nhất qua email hàng tuần.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <input 
                type="email" 
                placeholder="Email của bạn..." 
                className="flex-grow px-8 py-4 rounded-2xl bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-green-400"
              />
              <button className="bg-green-500 hover:bg-green-400 text-white px-10 py-4 rounded-2xl font-bold transition-colors shadow-lg shadow-green-900/50">
                Đăng ký ngay
              </button>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
};
