import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Droplets, Sun, Thermometer, CheckCircle2, Sprout, Mountain, Calendar, Zap } from 'lucide-react';
import { plants } from '../data/plants';

export const PlantDetails = () => {
  const { id } = useParams();
  const plant = plants.find(p => p.id === id);

  if (!plant) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Không tìm thấy cây!</h2>
          <Link to="/plants" className="text-green-600 font-bold hover:underline">
            Quay lại danh sách
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-50 pb-24">
      {/* Hero Header */}
      <div className="relative h-[60vh] overflow-hidden">
        <img 
          src={plant.image} 
          alt={plant.name} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-12">
          <div className="max-w-7xl mx-auto">
            <Link 
              to="/plants"
              className="inline-flex items-center text-white/80 hover:text-white mb-6 transition-colors"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              <span>Quay lại danh sách</span>
            </Link>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <span className="bg-green-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-4 inline-block">
                {plant.category}
              </span>
              <h1 className="text-5xl font-bold text-white mb-2">{plant.name}</h1>
              <p className="text-2xl italic text-green-300">{plant.scientificName}</p>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 -mt-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Info */}
          <div className="lg:col-span-2 space-y-12">
            <motion.section 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white p-10 md:p-12 rounded-3xl shadow-sm border border-stone-100"
            >
              <h2 className="text-2xl font-bold mb-6 text-stone-900 flex items-center">
                <CheckCircle2 className="w-6 h-6 text-green-600 mr-2" />
                Giới thiệu
              </h2>
              <p className="text-stone-600 text-lg leading-relaxed">
                {plant.description}
              </p>
            </motion.section>

            {/* Planting Section */}
            <motion.section 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white p-10 md:p-12 rounded-3xl shadow-sm border border-stone-100"
            >
              <h2 className="text-2xl font-bold mb-8 text-stone-900 flex items-center">
                <Sprout className="w-6 h-6 text-green-600 mr-2" />
                Hướng dẫn cách trồng
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="space-y-3">
                  <div className="flex items-center text-green-700 font-bold mb-2">
                    <Mountain className="w-5 h-5 mr-2" />
                    <span>Đất trồng</span>
                  </div>
                  <p className="text-stone-600 leading-relaxed">{plant.planting.soil}</p>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center text-green-700 font-bold mb-2">
                    <Zap className="w-5 h-5 mr-2" />
                    <span>Phương pháp</span>
                  </div>
                  <p className="text-stone-600 leading-relaxed">{plant.planting.method}</p>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center text-green-700 font-bold mb-2">
                    <Calendar className="w-5 h-5 mr-2" />
                    <span>Thời vụ</span>
                  </div>
                  <p className="text-stone-600 leading-relaxed">{plant.planting.season}</p>
                </div>
              </div>
            </motion.section>

            <motion.section 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white p-10 md:p-12 rounded-3xl shadow-sm border border-stone-100"
            >
              <h2 className="text-2xl font-bold mb-8 text-stone-900 flex items-center">
                <Zap className="w-6 h-6 text-green-600 mr-2" />
                Lợi ích mang lại
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {plant.benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle2 className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                    <span className="text-stone-700 text-lg">{benefit}</span>
                  </div>
                ))}
              </div>
            </motion.section>
          </div>

          {/* Sidebar - Care Info */}
          <div className="space-y-8">
            <motion.section 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-green-900 text-white p-10 rounded-3xl shadow-xl sticky top-28"
            >
              <h2 className="text-2xl font-bold mb-8 flex items-center">
                <Droplets className="w-6 h-6 text-green-400 mr-2" />
                Cách chăm sóc
              </h2>
              <div className="space-y-8">
                <div className="flex items-start space-x-4">
                  <div className="bg-green-800 p-3 rounded-2xl">
                    <Droplets className="w-6 h-6 text-green-400" />
                  </div>
                  <div>
                    <h3 className="font-bold text-green-400 mb-1">Tưới nước</h3>
                    <p className="text-green-100/80 text-sm leading-relaxed">{plant.care.water}</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="bg-green-800 p-3 rounded-2xl">
                    <Sun className="w-6 h-6 text-yellow-400" />
                  </div>
                  <div>
                    <h3 className="font-bold text-yellow-400 mb-1">Ánh sáng</h3>
                    <p className="text-green-100/80 text-sm leading-relaxed">{plant.care.light}</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="bg-green-800 p-3 rounded-2xl">
                    <Thermometer className="w-6 h-6 text-orange-400" />
                  </div>
                  <div>
                    <h3 className="font-bold text-orange-400 mb-1">Nhiệt độ</h3>
                    <p className="text-green-100/80 text-sm leading-relaxed">{plant.care.temperature}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-green-800 p-3 rounded-2xl">
                    <Sprout className="w-6 h-6 text-blue-400" />
                  </div>
                  <div>
                    <h3 className="font-bold text-blue-400 mb-1">Bón phân</h3>
                    <p className="text-green-100/80 text-sm leading-relaxed">{plant.care.fertilizer}</p>
                  </div>
                </div>
              </div>
            </motion.section>
            
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-stone-100 text-center">
              <h3 className="font-bold text-stone-900 mb-4">Bạn cần tư vấn thêm?</h3>
              <p className="text-stone-500 text-sm mb-6">Đội ngũ chuyên gia của chúng tôi luôn sẵn sàng hỗ trợ bạn.</p>
              <button className="w-full bg-stone-900 text-white py-4 rounded-2xl font-bold hover:bg-stone-800 transition-colors shadow-lg shadow-stone-200">
                Gửi câu hỏi ngay
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
