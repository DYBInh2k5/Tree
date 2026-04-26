import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart } from 'lucide-react';
import type { Plant } from '../data/plants';
import { useFavorites } from '../hooks/useFavorites';

interface PlantCardProps {
  plant: Plant;
}

export const PlantCard = ({ plant }: PlantCardProps) => {
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorite = isFavorite(plant.id);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow group border border-stone-100 relative"
    >
      <div className="relative h-64 overflow-hidden">
        <img 
          src={plant.image} 
          alt={plant.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-4 left-4">
          <span className="bg-green-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            {plant.category}
          </span>
        </div>
        <button 
          onClick={() => toggleFavorite(plant.id)}
          className={`absolute top-4 right-4 p-2 rounded-full backdrop-blur-md transition-all ${
            favorite ? 'bg-red-500 text-white' : 'bg-white/70 text-stone-600 hover:bg-white'
          }`}
        >
          <Heart className={`w-5 h-5 ${favorite ? 'fill-current' : ''}`} />
        </button>
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-bold text-stone-900 mb-1">{plant.name}</h3>
        <p className="text-sm italic text-stone-500 mb-4">{plant.scientificName}</p>
        <p className="text-stone-600 line-clamp-2 mb-6 text-sm leading-relaxed">
          {plant.description}
        </p>
        
        <Link 
          to={`/plants/${plant.id}`}
          className="inline-flex items-center text-green-700 font-bold hover:text-green-800 transition-colors"
        >
          <span>Tìm hiểu thêm</span>
          <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </motion.div>
  );
};
