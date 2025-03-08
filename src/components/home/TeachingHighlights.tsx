// src/components/home/TeachingHighlights.tsx
'use client';

import { motion } from 'framer-motion';
import { 
  FaRocket,
  FaSatellite,
  FaStar,
  FaRobot,
  FaAtom,
  FaGlobe // Replaced FaPlanet with FaGlobe
} from 'react-icons/fa';

const highlights = [
  {
    icon: FaRocket,
    title: 'Space Missions',
    description: 'Program Leader for immersive space mission simulations at Challenger STEM Learning Center'
  },
  {
    icon: FaStar,
    title: 'Stellar Exploration',
    description: 'Teaching students about stars, galaxies, and cosmic phenomena through interactive sessions'
  },
  {
    icon: FaRobot,
    title: 'Robotics Programming',
    description: 'Instructing KaiBot programming with interactive problem-solving methods'
  },
  {
    icon: FaGlobe, // Changed from FaPlanet to FaGlobe
    title: 'Planetary Science',
    description: 'Creating engaging curriculum about our solar system and exoplanets'
  },
  {
    icon: FaAtom,
    title: 'Physics Education',
    description: 'Teaching physics concepts through hands-on experiments and theoretical instruction'
  },
  {
    icon: FaSatellite,
    title: 'Educational Technology',
    description: 'Implementing innovative technologies for effective STEM classroom management'
  }
];

export default function TeachingHighlights() {
  return (
    <div className="py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center mb-12"
      >
        <h2 className="space-title text-3xl font-bold mb-4">
          Teaching Specialties
        </h2>
        <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          Creating immersive learning experiences that inspire curiosity and 
          scientific discovery in the next generation of explorers.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {highlights.map((item, index) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            whileHover={{ scale: 1.03, y: -5 }}
            className="cosmic-card group"
          >
            <div className="relative z-10">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 rounded-full bg-teaching-primary/10 dark:bg-teaching-primary/20 flex items-center justify-center mr-4 group-hover:bg-teaching-primary/20 dark:group-hover:bg-teaching-primary/30 transition-colors duration-300">
                  <item.icon className="w-6 h-6 text-teaching-primary dark:text-teaching-secondary" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white group-hover:text-teaching-primary dark:group-hover:text-teaching-secondary transition-colors duration-300">
                  {item.title}
                </h3>
              </div>
              <p className="text-gray-600 dark:text-gray-300">
                {item.description}
              </p>
            </div>
            
            {/* Background glow effect - visible in dark mode */}
            <div className="absolute inset-0 bg-gradient-to-br from-teaching-primary/5 to-teaching-secondary/5 dark:from-teaching-primary/10 dark:to-teaching-secondary/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}