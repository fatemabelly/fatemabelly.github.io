// src/components/education/EducationTimeline.tsx
'use client';

import { motion } from 'framer-motion';
import React from 'react';
import { FaGraduationCap, FaChalkboardTeacher } from 'react-icons/fa';

// Timeline data based on Fatema's resume
const timelineData = [
  {
    year: 'Aug 2024 - May 2026',
    title: 'Master in Education',
    organization: 'University of Tennessee Chattanooga',
    description: 'Completed May 2026 | GPA: 4.00/4.00 | Licensed High School Teacher',
    icon: FaGraduationCap,
    category: 'education'
  },
  {
    year: '2022',
    title: 'Bachelor of Education',
    organization: 'Govt. Teachers\' Training College, Dhaka',
    description: 'Major in Mathematics & Physics (GPA: 3.54/4.00)',
    icon: FaGraduationCap,
    category: 'education'
  },
  {
    year: '2022',
    title: 'Teaching Practice',
    organization: 'Kamrunnesa Govt. Girls High School',
    description: 'Taught Physics, Mathematics, and Science to classes of 60 students',
    icon: FaChalkboardTeacher,
    category: 'experience'
  },
  {
    year: '2018',
    title: 'BSc. in Physics',
    organization: 'University of Dhaka (Eden Mahila College)',
    description: 'GPA: 3.22/4.00',
    icon: FaGraduationCap,
    category: 'education'
  }
];

export default function EducationTimeline() {
  return (
    <div className="pt-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center mb-10"
      >
        <h2 className="space-title text-3xl font-bold mb-4">
          Academic Timeline
        </h2>
        <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          My educational background and teaching experiences that shape my approach to STEM education.
        </p>
      </motion.div>

      {/* Horizontal Timeline (md and larger screens) */}
      <div className="hidden md:block relative max-w-6xl mx-auto">
        {/* Horizontal timeline line with "cosmic" style */}
        <div className="absolute top-16 left-4 right-4 h-1.5 bg-gradient-to-r from-teaching-primary via-teaching-secondary to-teaching-accent opacity-60"></div>
        
        {/* Timeline entries - horizontal layout */}
        <div className="flex justify-between px-4">
          {timelineData.map((item, index) => (
            <motion.div
              key={`horizontal-${index}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="relative flex flex-col items-center w-1/4 px-2"
            >
              {/* Timeline center node with enhanced border */}
              <div className="absolute top-16 transform -translate-y-1/2 w-10 h-10 rounded-full bg-white dark:bg-space-dark border-4 border-teaching-primary dark:border-teaching-accent shadow-lg shadow-teaching-primary/20 dark:shadow-teaching-accent/20 flex items-center justify-center z-10">
                <item.icon className="w-4 h-4 text-teaching-primary dark:text-teaching-secondary" />
              </div>
              
              {/* Year indicator above the line */}
              <div className="mb-10">
                <span className="inline-block px-2 py-1 rounded-full text-xs font-medium bg-teaching-primary/10 text-teaching-primary dark:bg-teaching-primary/20 dark:text-teaching-secondary border border-teaching-primary/20 dark:border-teaching-secondary/20">
                  {item.year}
                </span>
              </div>
              
              {/* Content card below the line */}
              <motion.div
                whileHover={{ scale: 1.03, y: -3 }}
                className="cosmic-card group mt-10 h-[160px] w-full border border-teaching-primary/10 dark:border-teaching-secondary/10 shadow-sm hover:shadow-md hover:border-teaching-primary/20 dark:hover:border-teaching-secondary/20 transition-all duration-300"
              >
                <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-1">
                  {item.title}
                </h3>
                <p className="text-xs text-teaching-primary dark:text-teaching-secondary mb-2">
                  {item.organization}
                </p>
                <p className="text-xs text-gray-600 dark:text-gray-300">
                  {item.description}
                </p>
                
                {/* Background glow effect - visible in dark mode */}
                <div className="absolute inset-0 bg-gradient-to-br from-teaching-primary/5 to-teaching-secondary/5 dark:from-teaching-primary/10 dark:to-teaching-secondary/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Vertical Timeline (small screens) */}
      <div className="md:hidden relative max-w-md mx-auto">
        {/* Central timeline line with "cosmic" style */}
        <div className="absolute left-4 top-0 bottom-0 w-1.5 bg-gradient-to-b from-teaching-primary via-teaching-secondary to-teaching-accent opacity-60"></div>
        
        {/* Timeline entries - vertical layout */}
        {timelineData.map((item, index) => (
          <motion.div
            key={`vertical-${index}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            className="relative flex items-start mb-8 pl-12"
          >
            {/* Timeline center node with enhanced border */}
            <div className="absolute left-4 top-4 transform -translate-x-1/2 w-10 h-10 rounded-full bg-white dark:bg-space-dark border-4 border-teaching-primary dark:border-teaching-accent shadow-lg shadow-teaching-primary/20 dark:shadow-teaching-accent/20 flex items-center justify-center z-10">
              <item.icon className="w-4 h-4 text-teaching-primary dark:text-teaching-secondary" />
            </div>
            
            {/* Content card */}
            <motion.div
              whileHover={{ scale: 1.02, x: 3 }}
              className="cosmic-card group w-full border border-teaching-primary/10 dark:border-teaching-secondary/10 shadow-sm hover:shadow-md hover:border-teaching-primary/20 dark:hover:border-teaching-secondary/20 transition-all duration-300"
            >
              <span className="inline-block px-2 py-1 rounded-full text-xs font-medium bg-teaching-primary/10 text-teaching-primary dark:bg-teaching-primary/20 dark:text-teaching-secondary border border-teaching-primary/20 dark:border-teaching-secondary/20 mb-2">
                {item.year}
              </span>
              <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-1">
                {item.title}
              </h3>
              <p className="text-xs text-teaching-primary dark:text-teaching-secondary mb-2">
                {item.organization}
              </p>
              <p className="text-xs text-gray-600 dark:text-gray-300">
                {item.description}
              </p>
              
              {/* Background glow effect - visible in dark mode */}
              <div className="absolute inset-0 bg-gradient-to-br from-teaching-primary/5 to-teaching-secondary/5 dark:from-teaching-primary/10 dark:to-teaching-secondary/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
