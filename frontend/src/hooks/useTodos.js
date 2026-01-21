import { useState, useEffect, useCallback } from 'react';
import { todosAPI } from '../api';

export const useTodos = () => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchTodos = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await todosAPI.get('/todos');
      setTodos(response.data);
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to fetch todos');
      console.error('Error fetching todos:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  const createTodo = async (todoData) => {
    try {
      setLoading(true);
      const response = await todosAPI.post('/todos', todoData);
      setTodos(prev => [response.data, ...prev]);
      return response.data;
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to create todo');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateTodo = async (id, todoData) => {
    try {
      setLoading(true);
      const response = await todosAPI.put(`/todos/${id}`, todoData);
      setTodos(prev => prev.map(todo => 
        todo.id === id ? response.data : todo
      ));
      return response.data;
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to update todo');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteTodo = async (id) => {
    try {
      setLoading(true);
      await todosAPI.delete(`/todos/${id}`);
      setTodos(prev => prev.filter(todo => todo.id !== id));
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to delete todo');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const toggleTodoComplete = async (id, completed) => {
    return updateTodo(id, { is_completed: completed });
  };

  const getTodoById = (id) => {
    return todos.find(todo => todo.id === id);
  };

  const getStats = () => {
    const total = todos.length;
    const completed = todos.filter(todo => todo.is_completed).length;
    const pending = total - completed;
    const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

    return {
      total,
      completed,
      pending,
      completionRate
    };
  };

  return {
    todos,
    loading,
    error,
    fetchTodos,
    createTodo,
    updateTodo,
    deleteTodo,
    toggleTodoComplete,
    getTodoById,
    getStats
  };
};