import React from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import MetricCard from '../components/MetricCard';
import Chart from '../components/Chart';
import VehicleGrid from '../components/VehicleGrid';
import RecentActivities from '../components/RecentActivities';

const Dashboard: React.FC = () => {
  // Mock data
  const metrics = [
    {
      title: 'Chiffre d\'affaires mensuel',
      value: '45 320 €',
      change: '+12.5%',
      isPositive: true,
      icon: '💰',
      gradient: 'bg-gradient-to-br from-green-400 to-green-600'
    },
    {
      title: 'Véhicules en service',
      value: '23/28',
      change: '+2',
      isPositive: true,
      icon: '🚛',
      gradient: 'bg-gradient-to-br from-blue-400 to-blue-600'
    },
    {
      title: 'Chauffeurs actifs',
      value: '18',
      change: '-1',
      isPositive: false,
      icon: '👨‍💼',
      gradient: 'bg-gradient-to-br from-purple-400 to-purple-600'
    },
    {
      title: 'Coût moyen/km',
      value: '1.25 €',
      change: '-5.2%',
      isPositive: true,
      icon: '📊',
      gradient: 'bg-gradient-to-br from-orange-400 to-orange-600'
    }
  ];

  const revenueData = [
    { name: 'Jan', value: 32000, color: '#0D47A1' },
    { name: 'Fév', value: 38000, color: '#1565C0' },
    { name: 'Mar', value: 35000, color: '#1976D2' },
    { name: 'Avr', value: 42000, color: '#1E88E5' },
    { name: 'Mai', value: 45320, color: '#C62828' }
  ];

  const expensesData = [
    { name: 'Carburant', value: 15000, color: '#C62828' },
    { name: 'Maintenance', value: 8500, color: '#D32F2F' },
    { name: 'Assurance', value: 5200, color: '#F44336' },
    { name: 'Péages', value: 3800, color: '#EF5350' },
    { name: 'Autres', value: 2100, color: '#FFCDD2' }
  ];

  const vehicles = [
    {
      id: '1',
      model: 'Mercedes Sprinter',
      plate: 'AB-123-CD',
      status: 'available' as const,
      mileage: 125000,
      nextMaintenance: '15 Nov',
      image: 'https://images.unsplash.com/photo-1558618666-c4c8b7e14d4b?w=400&h=300&fit=crop'
    },
    {
      id: '2',
      model: 'Iveco Daily',
      plate: 'EF-456-GH',
      status: 'in_use' as const,
      mileage: 89000,
      nextMaintenance: '22 Nov',
      image: 'https://images.unsplash.com/photo-1601362840469-51e4d8d58785?w=400&h=300&fit=crop'
    },
    {
      id: '3',
      model: 'Renault Master',
      plate: 'IJ-789-KL',
      status: 'maintenance' as const,
      mileage: 156000,
      nextMaintenance: 'En cours',
      image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=400&h=300&fit=crop'
    }
  ];

  const activities = [
    {
      id: '1',
      type: 'maintenance' as const,
      title: 'Révision véhicule AB-123-CD',
      description: 'Révision complète effectuée chez Mercedes Brest',
      time: 'Il y a 2h',
      priority: 'medium' as const
    },
    {
      id: '2',
      type: 'invoice' as const,
      title: 'Facture client Transport Plus',
      description: 'Facturation livraison Brest-Paris du 18 novembre',
      time: 'Il y a 4h',
      priority: 'high' as const
    },
    {
      id: '3',
      type: 'alert' as const,
      title: 'Permis chauffeur expirant',
      description: 'Le permis poids lourd de Jean Martin expire dans 30 jours',
      time: 'Il y a 6h',
      priority: 'high' as const
    },
    {
      id: '4',
      type: 'planning' as const,
      title: 'Nouvelle mission planifiée',
      description: 'Transport exceptionnel Nantes-Toulouse prévu demain',
      time: 'Il y a 1j',
      priority: 'low' as const
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-gray-100">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Banner */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-gradient-to-r from-[#0D47A1] via-[#1565C0] to-[#C62828] rounded-3xl p-8 mb-8 text-white relative overflow-hidden"
        >
          <motion.div
            animate={{ 
              backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
            }}
            transition={{ 
              duration: 10, 
              repeat: Infinity, 
              ease: "linear" 
            }}
            className="absolute inset-0 bg-gradient-to-r from-white/10 via-transparent to-white/10"
          />
          
          <div className="relative z-10">
            <motion.h1 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="text-3xl md:text-4xl font-bold mb-2"
            >
              Bonjour Jean ! 👋
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
              className="text-xl opacity-90"
            >
              Voici un aperçu de votre activité transport aujourd'hui
            </motion.p>
          </div>
          
          {/* Decorative truck illustration */}
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="absolute right-8 top-4 text-6xl opacity-20"
          >
            🚛
          </motion.div>
        </motion.div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {metrics.map((metric, index) => (
            <MetricCard
              key={metric.title}
              {...metric}
              delay={0.5 + index * 0.1}
            />
          ))}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <Chart
            title="Évolution du chiffre d'affaires"
            data={revenueData}
            type="line"
            delay={0.9}
          />
          <Chart
            title="Répartition des coûts"
            data={expensesData}
            type="bar"
            delay={1.1}
          />
        </div>

        {/* Vehicle Grid */}
        <div className="mb-8">
          <VehicleGrid vehicles={vehicles} delay={1.3} />
        </div>

        {/* Recent Activities */}
        <RecentActivities activities={activities} delay={1.5} />

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.7 }}
          className="mt-8 bg-white rounded-2xl shadow-lg p-6 border border-gray-100"
        >
          <h3 className="text-xl font-bold text-gray-900 mb-6">Actions Rapides</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Nouvelle facture', icon: '📄', color: 'from-green-400 to-green-600' },
              { label: 'Planifier mission', icon: '📅', color: 'from-blue-400 to-blue-600' },
              { label: 'Ajouter véhicule', icon: '🚛', color: 'from-purple-400 to-purple-600' },
              { label: 'Rapport mensuel', icon: '📊', color: 'from-orange-400 to-orange-600' }
            ].map((action, index) => (
              <motion.button
                key={action.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.8 + index * 0.1, type: 'spring' }}
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                className="p-4 rounded-xl bg-gradient-to-br from-gray-50 to-white border border-gray-200 hover:shadow-lg transition-shadow duration-300 group"
              >
                <div className={`w-12 h-12 bg-gradient-to-br ${action.color} rounded-xl flex items-center justify-center mb-3 mx-auto group-hover:scale-110 transition-transform duration-200`}>
                  <span className="text-white text-2xl">{action.icon}</span>
                </div>
                <span className="text-sm font-medium text-gray-700 group-hover:text-gray-900">
                  {action.label}
                </span>
              </motion.button>
            ))}
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default Dashboard;
