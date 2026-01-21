import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="bg-white border-t border-gray-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <div className="flex items-center space-x-2">
              <div className="w-6 h-6 bg-blue-600 rounded"></div>
              <span className="text-lg font-bold text-gray-900">TaskManager</span>
            </div>
            <p className="mt-2 text-gray-600 text-sm">
              Organize your work and boost productivity
            </p>
          </div>
          
          <div className="flex space-x-6">
            <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors duration-200">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors duration-200">
              Terms of Service
            </a>
            <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors duration-200">
              Contact
            </a>
          </div>
          
          <div className="mt-4 md:mt-0 text-gray-600 text-sm">
            © {new Date().getFullYear()} TaskManager Demo with python and PostgreSQL. All rights reserved.
          </div>
        </div>
      </div>
    </motion.footer>
  );
}