import { motion, AnimatePresence } from 'framer-motion';
import TodoItem from './TodoItem';
import { Loader2 } from 'lucide-react';

export default function TodoList({ todos, onDelete, onToggleComplete, loading }) {
  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="w-8 h-8 text-blue-600 animate-spin mr-3" />
        <span className="text-gray-600">Loading todos...</span>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <AnimatePresence>
        {todos.map((todo, index) => (
          <motion.div
            key={todo.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.2, delay: index * 0.05 }}
          >
            <TodoItem
              todo={todo}
              onDelete={onDelete}
              onToggleComplete={onToggleComplete}
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}