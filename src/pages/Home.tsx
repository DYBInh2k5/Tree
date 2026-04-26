import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Leaf, Sprout, ShieldCheck } from 'lucide-react';
import { plants } from '../data/plants';
import { PlantCard } from '../components/PlantCard';

export const Home = () => {
  const featuredPlants = plants.slice(0, 3);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden bg-green-900">
        <div className="absolute inset-0 opacity-40">
          <img 
            src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=2000&auto=format&fit=crop" 
            alt="Hero background" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 text-center px-6 max-w-4xl">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-bold text-white mb-6"
          >
            Hành trình khám phá <span className="text-green-400">Thế giới Xanh</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-stone-200 mb-10 leading-relaxed"
          >
            Tìm hiểu về các loài cây, cách chăm sóc và những lợi ích tuyệt vời mà chúng mang lại cho cuộc sống của bạn.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Link 
              to="/plants"
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-full font-bold text-lg inline-flex items-center space-x-2 transition-all hover:scale-105"
            >
              <span>Bắt đầu khám phá</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Leaf className="w-8 h-8 text-green-700" />
              </div>
              <h3 className="text-xl font-bold mb-4">Thông tin đa dạng</h3>
              <p className="text-stone-600">Thư viện phong phú với hàng trăm loài cây từ khắp nơi trên thế giới.</p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Sprout className="w-8 h-8 text-green-700" />
              </div>
              <h3 className="text-xl font-bold mb-4">Hướng dẫn chi tiết</h3>
              <p className="text-stone-600">Cách chăm sóc tỉ mỉ từ ánh sáng, nước tưới đến nhiệt độ phù hợp.</p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <ShieldCheck className="w-8 h-8 text-green-700" />
              </div>
              <h3 className="text-xl font-bold mb-4">Lợi ích sức khỏe</h3>
              <p className="text-stone-600">Khám phá công dụng thanh lọc không khí và cải thiện tâm trạng của cây xanh.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Plants Section */}
      <section className="py-24 px-6 bg-stone-50">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-4xl font-bold text-stone-900 mb-4">Cây tiêu biểu</h2>
              <p className="text-stone-600">Khám phá những loài cây được yêu thích nhất hiện nay.</p>
            </div>
            <Link to="/plants" className="text-green-700 font-bold hover:underline hidden md:block">
              Xem tất cả →
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredPlants.map(plant => (
              <PlantCard key={plant.id} plant={plant} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
