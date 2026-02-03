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
    organization: 'CHEPS, University of Tennessee Chattanooga',
    description: 'Conducting educational research on STEM teaching methodologies and student engagement',
    icon: FaFlask,
    category: 'research'
  },
  {
    year: 'Jan 2026 - May 2026',
    title: 'Student Teacher',
    organization: 'Normal Park Museum Magnet School',
    description: 'Teaching Middle and High School Science with focus on curriculum implementation, lesson planning, and activity design',
    icon: FaChalkboardTeacher,
    category: 'experience'
  },
  {
    year: '2024-Present',
    title: 'Graduate Assistant',
    organization: 'Challenger STEM Learning Center, UTC',
    description: 'Program Leader for Space Missions, Rockets, Stars and STEM initiatives',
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
    year: 'Jan 2025 - Sep 2025',
    title: 'Vice President',
    organization: 'Royal Bengal Student Association, UTC',
    description: 'Led initiatives for Bangladeshi students\' welfare and cultural integration',
    icon: FaUserAstronaut,
    category: 'leadership'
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
    year: '2022',
    title: 'Bachelor of Education',
    organization: 'Govt. Teachers\' Training College, Dhaka',
    description: 'Major in Mathematics & Physics (GPA: 3.54/4.00)',
    icon: FaGraduationCap,
    category: 'education'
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

export default function CosmicTimeline() {
  return (
    <div className="py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <h2 className="space-title text-3xl font-bold mb-4">
          Academic & Professional Journey
        </h2>
        <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          My educational background and professional experiences in teaching and leadership roles.
        </p>
      </motion.div>

      {/* Timeline with "cosmic" style */}
      <div className="relative max-w-4xl mx-auto">
        {/* Central timeline line with "cosmic" style */}
        <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-teaching-primary via-teaching-secondary to-teaching-accent opacity-50"></div>
        
        {/* Timeline entries */}
        {timelineData.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            className={`relative flex items-center mb-12 ${
              index % 2 === 0 ? 'flex-row-reverse' : 'flex-row'
            }`}
          >
            {/* Timeline center node */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-12 h-12 rounded-full bg-white dark:bg-space-dark border-4 border-teaching-primary dark:border-teaching-secondary flex items-center justify-center z-10">
              <item.icon className="w-5 h-5 text-teaching-primary dark:text-teaching-secondary" />
            </div>
            
            {/* Content card */}
            <div className={`w-5/12 ${index % 2 === 0 ? 'pr-16' : 'pl-16'}`}>
              <motion.div
                whileHover={{ scale: 1.02, y: -5 }}
                className="cosmic-card group"
              >
                <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-teaching-primary/10 text-teaching-primary dark:bg-teaching-primary/20 dark:text-teaching-secondary mb-2">
                  {item.year}
                </span>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                  {item.title}
                </h3>
                <p className="text-sm text-teaching-primary dark:text-teaching-secondary mb-2">
                  {item.organization}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  {item.description}
                </p>
                
                {/* Background glow effect - visible in dark mode */}
                <div className="absolute inset-0 bg-gradient-to-br from-teaching-primary/5 to-teaching-secondary/5 dark:from-teaching-primary/10 dark:to-teaching-secondary/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </motion.div>
            </div>
            
            {/* Empty space on the other side */}
            <div className="w-5/12"></div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}