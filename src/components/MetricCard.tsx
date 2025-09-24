import React from 'react';
import { motion } from 'framer-motion';

interface MetricCardProps {
  title: string;
  value: string;
  change: string;
  isPositive: boolean;
  icon: string;
  gradient: string;
  delay?: number;
}

const MetricCard: React.FC<MetricCardProps> = ({ 
  title, 
  value, 
  change, 
  isPositive, 
  icon, 
  gradient,
  delay = 0 
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ 
        duration: 0.6, 
        delay,
        type: "spring",
        stiffness: 100
      }}
      whileHover={{ 
        scale: 1.05,
        rotateY: 10,
        transition: { duration: 0.3 }
      }}
      className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 relative overflow-hidden group"
    >
      {/* Gradient background on hover */}
      <div className={`absolute inset-0 ${gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
      
      {/* Icon */}
      <div className="flex items-center justify-between mb-4">
        <motion.div 
          whileHover={{ rotate: 360 }}
          transition={{ duration: 0.8 }}
          className={`w-12 h-12 ${gradient} rounded-xl flex items-center justify-center shadow-lg`}
        >
          <span className="text-white text-2xl">{icon}</span>
        </motion.div>
        
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: delay + 0.3, type: "spring" }}
          className={`px-3 py-1 rounded-full text-sm font-semibold ${
            isPositive 
              ? 'bg-green-100 text-green-700' 
              : 'bg-red-100 text-red-700'
          }`}
        >
          {isPositive ? '↗' : '↘'} {change}
        </motion.div>
      </div>

      {/* Content */}
      <div className="relative z-10">
        <motion.h3 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: delay + 0.2 }}
          className="text-gray-600 text-sm font-medium mb-2"
        >
          {title}
        </motion.h3>
        
        <motion.p 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: delay + 0.4, type: "spring" }}
          className="text-3xl font-bold text-gray-900"
        >
          {value}
        </motion.p>
      </div>

      {/* Animated border */}
      <motion.div
        className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-[#C62828] to-[#0D47A1] rounded-full"
        initial={{ width: 0 }}
        animate={{ width: '100%' }}
        transition={{ delay: delay + 0.6, duration: 0.8 }}
      />
    </motion.div>
  );
};

export default MetricCard;
