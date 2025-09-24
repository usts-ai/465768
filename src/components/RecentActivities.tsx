import React from 'react';
import { motion } from 'framer-motion';

interface Activity {
  id: string;
  type: 'maintenance' | 'invoice' | 'planning' | 'alert';
  title: string;
  description: string;
  time: string;
  priority: 'low' | 'medium' | 'high';
}

interface RecentActivitiesProps {
  activities: Activity[];
  delay?: number;
}

const RecentActivities: React.FC<RecentActivitiesProps> = ({ activities, delay = 0 }) => {
  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'maintenance': return '🔧';
      case 'invoice': return '📄';
      case 'planning': return '📅';
      case 'alert': return '⚠️';
      default: return '📝';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'maintenance': return 'from-orange-400 to-orange-600';
      case 'invoice': return 'from-green-400 to-green-600';
      case 'planning': return 'from-blue-400 to-blue-600';
      case 'alert': return 'from-red-400 to-red-600';
      default: return 'from-gray-400 to-gray-600';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getPriorityLabel = (priority: string) => {
    switch (priority) {
      case 'high': return 'Urgent';
      case 'medium': return 'Moyen';
      case 'low': return 'Faible';
      default: return 'Normal';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, delay }}
      className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100"
    >
      <motion.h3 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: delay + 0.2 }}
        className="text-xl font-bold text-gray-900 mb-6"
      >
        Activités Récentes
      </motion.h3>

      <div className="space-y-4 max-h-96 overflow-y-auto">
        {activities.map((activity, index) => (
          <motion.div
            key={activity.id}
            initial={{ opacity: 0, x: -50, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ 
              duration: 0.5, 
              delay: delay + 0.3 + index * 0.1,
              type: 'spring',
              stiffness: 100
            }}
            whileHover={{ 
              scale: 1.02,
              x: 10,
              transition: { duration: 0.2 }
            }}
            className="flex items-start space-x-4 p-4 rounded-xl bg-gradient-to-r from-gray-50 to-white border border-gray-100 hover:shadow-md transition-shadow duration-300 group"
          >
            {/* Type icon */}
            <motion.div
              whileHover={{ rotate: 360, scale: 1.2 }}
              transition={{ duration: 0.5 }}
              className={`w-12 h-12 bg-gradient-to-br ${getTypeColor(activity.type)} rounded-xl flex items-center justify-center shadow-lg shrink-0`}
            >
              <span className="text-white text-xl">{getTypeIcon(activity.type)}</span>
            </motion.div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between mb-2">
                <motion.h4 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: delay + 0.4 + index * 0.1 }}
                  className="font-semibold text-gray-900 group-hover:text-[#0D47A1] transition-colors duration-200"
                >
                  {activity.title}
                </motion.h4>
                
                <div className="flex items-center space-x-2 shrink-0">
                  <motion.span
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: delay + 0.5 + index * 0.1 }}
                    className={`px-2 py-1 rounded-full text-xs font-semibold border ${getPriorityColor(activity.priority)}`}
                  >
                    {getPriorityLabel(activity.priority)}
                  </motion.span>
                  
                  <motion.span 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: delay + 0.6 + index * 0.1 }}
                    className="text-xs text-gray-500 font-medium"
                  >
                    {activity.time}
                  </motion.span>
                </div>
              </div>
              
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: delay + 0.5 + index * 0.1 }}
                className="text-gray-600 text-sm leading-relaxed"
              >
                {activity.description}
              </motion.p>
            </div>

            {/* Animated side indicator */}
            <motion.div
              className={`w-1 h-full bg-gradient-to-b ${getTypeColor(activity.type)} rounded-full opacity-0 group-hover:opacity-100`}
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ delay: delay + 0.7 + index * 0.1, duration: 0.3 }}
            />
          </motion.div>
        ))}
      </div>

      {/* View all button */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: delay + 0.8 }}
        className="mt-6 text-center"
      >
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-6 py-2 bg-gradient-to-r from-[#0D47A1] to-[#C62828] text-white rounded-full font-semibold hover:shadow-lg transition-shadow duration-300"
        >
          Voir toutes les activités
        </motion.button>
      </motion.div>
    </motion.div>
  );
};

export default RecentActivities;
