// src/components/home/CosmicTimeline.tsx
'use client';

import { motion } from 'framer-motion';
import React from 'react';
import { FaGraduationCap, FaChalkboardTeacher, FaUserAstronaut, FaFlask } from 'react-icons/fa';

// Timeline data based on Fatema's resume
const timelineData = [
  {
    year: 'Jan 2026 - May 2026',
    title: 'Research Assistant',
    organization: 'CHEPS, UTC',
    description: 'Educational research on STEM teaching methodologies',
    icon: FaFlask,
    category: 'research'
  },
  {
    year: 'Jan 2026 - May 2026',
    title: 'Student Teacher',
    organization: 'Normal Park Museum Magnet',
    description: 'Middle & High School Science teaching',
    icon: FaChalkboardTeacher,
    category: 'experience'
  },
  {
    year: '2024-Present',
    title: 'Graduate Assistant',
    organization: 'Challenger STEM Center, UTC',
    description: 'Program Leader for Space Missions & STEM',
    icon: FaUserAstronaut,
    category: 'experience'
  },
  {
    year: '2024 - May 2026',
    title: 'Master in Education',
    organization: 'University of Tennessee Chattanooga',
    description: 'Expected May 2026 | GPA: 4.00/4.00',
    icon: FaGraduationCap,
    category: 'education'
  },
  {
    year: 'Jan - Sep 2025',
    title: 'Vice President',
    organization: 'Royal Bengal Student Association',
    description: 'Led student welfare initiatives',
    icon: FaUserAstronaut,
    category: 'leadership'
  },
  {
    year: '2022',
    title: 'Teaching Practice',
    organization: 'Kamrunnesa Govt. Girls High School',
    description: 'Taught Physics, Math & Science',
    icon: FaChalkboardTeacher,
    category: 'experience'
  },
  {
    year: '2022',
    title: 'Bachelor of Education',
    organization: 'Govt. Teachers\' Training College',
    description: 'Major: Mathematics & Physics',
    icon: FaGraduationCap,
    category: 'education'
  },
  {
    year: '2018',
    title: 'BSc. in Physics',
    organization: 'University of Dhaka',
    description: 'GPA: 3.22/4.00',
    icon: FaGraduationCap,
    category: 'education'
  }
];

export default function CosmicTimeline() {
  // Split into rows of 4 for desktop
  const row1 = timelineData.slice(0, 4);
  const row2 = timelineData.slice(4, 8);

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
          Academic & Professional Journey
        </h2>
        <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          My educational background and professional experiences in teaching and leadership roles.
        </p>
      </motion.div>

      {/* Horizontal Timeline - Desktop (md and larger) */}
      <div className="hidden md:block relative max-w-6xl mx-auto">
        {/* Row 1: Left to Right */}
        <div className="relative mb-8">
          {/* Horizontal timeline line */}
          <div className="absolute top-16 left-4 right-4 h-1.5 bg-gradient-to-r from-teaching-primary via-teaching-secondary to-teaching-accent opacity-60"></div>
          
          {/* Timeline entries */}
          <div className="flex justify-between px-4">
            {row1.map((item, index) => (
              <motion.div
                key={`row1-${index}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="relative flex flex-col items-center w-1/4 px-2"
              >
                {/* Timeline node */}
                <div className="absolute top-16 transform -translate-y-1/2 w-10 h-10 rounded-full bg-white dark:bg-space-dark border-4 border-teaching-primary dark:border-teaching-accent shadow-lg flex items-center justify-center z-10">
                  <item.icon className="w-4 h-4 text-teaching-primary dark:text-teaching-secondary" />
                </div>
                
                {/* Year indicator above */}
                <div className="mb-10">
                  <span className="inline-block px-2 py-1 rounded-full text-xs font-medium bg-teaching-primary/10 text-teaching-primary dark:bg-teaching-primary/20 dark:text-teaching-secondary border border-teaching-primary/20">
                    {item.year}
                  </span>
                </div>
                
                {/* Content card below */}
                <motion.div
                  whileHover={{ scale: 1.03, y: -3 }}
                  className="cosmic-card group mt-10 h-[140px] w-full border border-teaching-primary/10 dark:border-teaching-secondary/10 shadow-sm hover:shadow-md transition-all duration-300"
                >
                  <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
                    {item.title}
                  </h3>
                  <p className="text-xs text-teaching-primary dark:text-teaching-secondary mb-1">
                    {item.organization}
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-300">
                    {item.description}
                  </p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Connecting vertical line on the right */}
        <div className="flex justify-end pr-8 mb-2">
          <div className="w-1.5 h-8 bg-gradient-to-b from-teaching-accent to-teaching-primary opacity-60"></div>
        </div>

        {/* Row 2: Right to Left (reversed order) */}
        <div className="relative">
          {/* Horizontal timeline line */}
          <div className="absolute top-16 left-4 right-4 h-1.5 bg-gradient-to-l from-teaching-primary via-teaching-secondary to-teaching-accent opacity-60"></div>
          
          {/* Timeline entries - reversed */}
          <div className="flex justify-between px-4 flex-row-reverse">
            {row2.map((item, index) => (
              <motion.div
                key={`row2-${index}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (index + 4) * 0.1, duration: 0.5 }}
                className="relative flex flex-col items-center w-1/4 px-2"
              >
                {/* Timeline node */}
                <div className="absolute top-16 transform -translate-y-1/2 w-10 h-10 rounded-full bg-white dark:bg-space-dark border-4 border-teaching-primary dark:border-teaching-accent shadow-lg flex items-center justify-center z-10">
                  <item.icon className="w-4 h-4 text-teaching-primary dark:text-teaching-secondary" />
                </div>
                
                {/* Year indicator above */}
                <div className="mb-10">
                  <span className="inline-block px-2 py-1 rounded-full text-xs font-medium bg-teaching-primary/10 text-teaching-primary dark:bg-teaching-primary/20 dark:text-teaching-secondary border border-teaching-primary/20">
                    {item.year}
                  </span>
                </div>
                
                {/* Content card below */}
                <motion.div
                  whileHover={{ scale: 1.03, y: -3 }}
                  className="cosmic-card group mt-10 h-[140px] w-full border border-teaching-primary/10 dark:border-teaching-secondary/10 shadow-sm hover:shadow-md transition-all duration-300"
                >
                  <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
                    {item.title}
                  </h3>
                  <p className="text-xs text-teaching-primary dark:text-teaching-secondary mb-1">
                    {item.organization}
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-300">
                    {item.description}
                  </p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Vertical Timeline - Mobile */}
      <div className="md:hidden relative max-w-md mx-auto">
        <div className="absolute left-4 top-0 bottom-0 w-1.5 bg-gradient-to-b from-teaching-primary via-teaching-secondary to-teaching-accent opacity-60"></div>
        
        {timelineData.map((item, index) => (
          <motion.div
            key={`mobile-${index}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            className="relative flex items-start mb-6 pl-12"
          >
            <div className="absolute left-4 top-4 transform -translate-x-1/2 w-10 h-10 rounded-full bg-white dark:bg-space-dark border-4 border-teaching-primary dark:border-teaching-accent shadow-lg flex items-center justify-center z-10">
              <item.icon className="w-4 h-4 text-teaching-primary dark:text-teaching-secondary" />
            </div>
            
            <motion.div
              whileHover={{ scale: 1.02, x: 3 }}
              className="cosmic-card group w-full border border-teaching-primary/10 shadow-sm"
            >
              <span className="inline-block px-2 py-1 rounded-full text-xs font-medium bg-teaching-primary/10 text-teaching-primary dark:bg-teaching-primary/20 dark:text-teaching-secondary mb-2">
                {item.year}
              </span>
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
                {item.title}
              </h3>
              <p className="text-xs text-teaching-primary dark:text-teaching-secondary mb-1">
                {item.organization}
              </p>
              <p className="text-xs text-gray-600 dark:text-gray-300">
                {item.description}
              </p>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}