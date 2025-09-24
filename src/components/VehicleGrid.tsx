import React from 'react';
import { motion } from 'framer-motion';

interface Vehicle {
  id: string;
  model: string;
  plate: string;
  status: 'available' | 'in_use' | 'maintenance';
  mileage: number;
  nextMaintenance: string;
  image: string;
}

interface VehicleGridProps {
  vehicles: Vehicle[];
  delay?: number;
}

const VehicleGrid: React.FC<VehicleGridProps> = ({ vehicles, delay = 0 }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available': return 'bg-green-100 text-green-800 border-green-200';
      case 'in_use': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'maintenance': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'available': return 'Disponible';
      case 'in_use': return 'En service';
      case 'maintenance': return 'Maintenance';
      default: return 'Inconnu';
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
        Parc Automobile
      </motion.h3>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {vehicles.map((vehicle, index) => (
          <motion.div
            key={vehicle.id}
            initial={{ opacity: 0, y: 50, rotateY: -15 }}
            animate={{ opacity: 1, y: 0, rotateY: 0 }}
            transition={{ 
              duration: 0.6, 
              delay: delay + 0.3 + index * 0.1,
              type: "spring",
              stiffness: 100
            }}
            whileHover={{ 
              scale: 1.05,
              rotateY: 5,
              z: 50,
              transition: { duration: 0.3 }
            }}
            className="bg-gradient-to-br from-white to-gray-50 rounded-xl p-4 border border-gray-200 shadow-sm hover:shadow-lg transition-shadow duration-300 relative overflow-hidden group"
          >
            {/* Background animation on hover */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#0D47A1]/5 to-[#C62828]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            
            {/* Vehicle image */}
            <div className="relative mb-4 overflow-hidden rounded-lg">
              <motion.img
                src={vehicle.image}
                alt={vehicle.model}
                className="w-full h-32 object-cover"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.3 }}
              />
              
              {/* Status badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: delay + 0.5 + index * 0.1 }}
                className={`absolute top-2 right-2 px-2 py-1 rounded-full text-xs font-semibold border ${getStatusColor(vehicle.status)}`}
              >
                {getStatusLabel(vehicle.status)}
              </motion.div>
            </div>

            {/* Vehicle info */}
            <div className="relative z-10">
              <motion.h4 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: delay + 0.4 + index * 0.1 }}
                className="font-bold text-gray-900 text-lg mb-1"
              >
                {vehicle.model}
              </motion.h4>
              
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: delay + 0.5 + index * 0.1 }}
                className="text-gray-600 text-sm font-mono mb-3"
              >
                {vehicle.plate}
              </motion.p>

              <div className="space-y-2">
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: delay + 0.6 + index * 0.1 }}
                  className="flex justify-between items-center"
                >
                  <span className="text-gray-500 text-sm">Kilométrage:</span>
                  <span className="font-semibold text-gray-900">{vehicle.mileage.toLocaleString()} km</span>
                </motion.div>
                
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: delay + 0.7 + index * 0.1 }}
                  className="flex justify-between items-center"
                >
                  <span className="text-gray-500 text-sm">Prochaine révision:</span>
                  <span className="font-semibold text-gray-900">{vehicle.nextMaintenance}</span>
                </motion.div>
              </div>
            </div>

            {/* Animated bottom border */}
            <motion.div
              className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-[#C62828] to-[#0D47A1]"
              initial={{ width: 0 }}
              animate={{ width: '100%' }}
              transition={{ delay: delay + 0.8 + index * 0.1, duration: 0.8 }}
            />
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default VehicleGrid;
