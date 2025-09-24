import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface ChartProps {
  title: string;
  data: { name: string; value: number; color: string }[];
  type: 'bar' | 'line';
  delay?: number;
}

const Chart: React.FC<ChartProps> = ({ title, data, type, delay = 0 }) => {
  const [animatedData, setAnimatedData] = useState(data.map(d => ({ ...d, animatedValue: 0 })));

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedData(data.map(d => ({ ...d, animatedValue: d.value })));
    }, delay * 1000 + 500);

    return () => clearTimeout(timer);
  }, [data, delay]);

  const maxValue = Math.max(...data.map(d => d.value));

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100"
    >
      <motion.h3 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: delay + 0.2 }}
        className="text-xl font-bold text-gray-900 mb-6"
      >
        {title}
      </motion.h3>

      {type === 'bar' ? (
        <div className="space-y-4">
          {animatedData.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: delay + 0.3 + index * 0.1 }}
              className="relative"
            >
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-700">{item.name}</span>
                <span className="text-sm font-bold text-gray-900">{item.value}</span>
              </div>
              
              <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{ backgroundColor: item.color }}
                  initial={{ width: 0 }}
                  animate={{ width: `${(item.animatedValue / maxValue) * 100}%` }}
                  transition={{ 
                    duration: 1.5, 
                    delay: delay + 0.5 + index * 0.2,
                    ease: "easeOut"
                  }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="relative h-64">
          <svg className="w-full h-full" viewBox="0 0 400 200">
            {/* Grid lines */}
            {[0, 1, 2, 3, 4].map(i => (
              <motion.line
                key={i}
                x1="0"
                y1={i * 40 + 20}
                x2="400"
                y2={i * 40 + 20}
                stroke="#f3f4f6"
                strokeWidth="1"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.8, delay: delay + 0.3 }}
              />
            ))}

            {/* Line chart */}
            <motion.polyline
              points={animatedData.map((item, index) => 
                `${(index * 80) + 40},${180 - (item.animatedValue / maxValue) * 140}`
              ).join(' ')}
              fill="none"
              stroke="url(#gradient)"
              strokeWidth="3"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, delay: delay + 0.5, ease: "easeInOut" }}
            />

            {/* Gradient definition */}
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" style={{ stopColor: '#C62828', stopOpacity: 1 }} />
                <stop offset="100%" style={{ stopColor: '#0D47A1', stopOpacity: 1 }} />
              </linearGradient>
            </defs>

            {/* Data points */}
            {animatedData.map((item, index) => (
              <motion.circle
                key={index}
                cx={(index * 80) + 40}
                cy={180 - (item.animatedValue / maxValue) * 140}
                r="6"
                fill={item.color}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ 
                  duration: 0.5, 
                  delay: delay + 0.7 + index * 0.1,
                  type: "spring",
                  stiffness: 200
                }}
                whileHover={{ scale: 1.5 }}
              />
            ))}

            {/* Labels */}
            {data.map((item, index) => (
              <motion.text
                key={index}
                x={(index * 80) + 40}
                y="195"
                textAnchor="middle"
                className="text-xs fill-gray-600"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: delay + 0.8 + index * 0.1 }}
              >
                {item.name}
              </motion.text>
            ))}
          </svg>
        </div>
      )}
    </motion.div>
  );
};

export default Chart;
