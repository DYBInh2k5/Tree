import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, Heart } from 'lucide-react';
import { plants } from '../data/plants';
import { PlantCard } from '../components/PlantCard';
import { useFavorites } from '../hooks/useFavorites';

export const PlantList = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Tất cả');
  const { favorites } = useFavorites();

  const categories = ['Tất cả', 'Yêu thích', ...new Set(plants.map(p => p.category))];

  const filteredPlants = plants.filter(plant => {
    const matchesSearch = plant.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         plant.scientificName.toLowerCase().includes(searchTerm.toLowerCase());
    
    let matchesCategory = false;
    if (selectedCategory === 'Tất cả') {
      matchesCategory = true;
    } else if (selectedCategory === 'Yêu thích') {
      matchesCategory = favorites.includes(plant.id);
    } else {
      matchesCategory = plant.category === selectedCategory;
    }

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="py-12 px-6 min-h-screen bg-stone-50">
      <div className="max-w-7xl mx-auto">
        <header className="mb-12">
          <h1 className="text-4xl font-bold text-stone-900 mb-4">Danh sách các loài cây</h1>
          <p className="text-stone-600">Tìm kiếm và lọc các loài cây theo tên hoặc danh mục.</p>
        </header>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-6 mb-12">
          <div className="relative flex-grow">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400 w-5 h-5" />
            <input 
              type="text"
              placeholder="Tìm tên cây hoặc tên khoa học..."
              className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white border border-stone-200 focus:ring-2 focus:ring-green-500 outline-none transition-all shadow-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="flex items-center space-x-2 overflow-x-auto pb-2 md:pb-0">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-4 rounded-2xl font-medium whitespace-nowrap transition-all shadow-sm flex items-center ${
                  selectedCategory === category 
                    ? 'bg-green-600 text-white' 
                    : 'bg-white text-stone-600 hover:bg-green-50'
                }`}
              >
                {category === 'Yêu thích' && <Heart className={`w-4 h-4 mr-2 ${selectedCategory === 'Yêu thích' ? 'fill-current' : 'text-red-500'}`} />}
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Results */}
        {filteredPlants.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPlants.map((plant, index) => (
              <motion.div
                key={plant.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <PlantCard plant={plant} />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-24 bg-white rounded-3xl border border-dashed border-stone-300">
            <Filter className="w-16 h-16 text-stone-300 mx-auto mb-4" />
            <p className="text-stone-500 text-lg">Không tìm thấy loài cây nào phù hợp.</p>
          </div>
        )}
      </div>
    </div>
  );
};
