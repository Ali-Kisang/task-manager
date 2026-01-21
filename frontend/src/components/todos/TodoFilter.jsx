import { motion } from 'framer-motion';
import { ListFilter } from 'lucide-react';

export default function TodoFilter({ filter, setFilter }) {
  const filters = [
    { id: 'all', label: 'All Todos' },
    { id: 'pending', label: 'Pending' },
    { id: 'completed', label: 'Completed' },
  ];

  return (
    <div className="flex items-center space-x-2">
      <ListFilter className="w-5 h-5 text-gray-400" />
      <div className="flex flex-wrap gap-2">
        {filters.map((filterItem) => (
          <motion.button
            key={filterItem.id}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setFilter(filterItem.id)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
              filter === filterItem.id
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {filterItem.label}
          </motion.button>
        ))}
      </div>
    </div>
  );
}