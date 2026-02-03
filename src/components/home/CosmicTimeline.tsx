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

// Helper to determine position in spiral layout
// Pattern: Row 0: left-to-right (0,1), Row 1: right-to-left (3,2), Row 2: left-to-right (4,5), etc.
const getGridPosition = (index: number) => {
  const row = Math.floor(index / 2);
  const isEvenRow = row % 2 === 0;
  const posInRow = index % 2;
  
  // For even rows (0, 2, 4...): left to right
  // For odd rows (1, 3, 5...): right to left
  const col = isEvenRow ? posInRow : (1 - posInRow);
  
  return { row, col, isEvenRow };
};

export default function CosmicTimeline() {
  // Group items into rows of 2
  const rows: typeof timelineData[] = [];
  for (let i = 0; i < timelineData.length; i += 2) {
    rows.push(timelineData.slice(i, i + 2));
  }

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

      {/* Horizontal Spiral Timeline */}
      <div className="relative max-w-6xl mx-auto">
        {rows.map((rowItems, rowIndex) => {
          const isEvenRow = rowIndex % 2 === 0;
          const orderedItems = isEvenRow ? rowItems : [...rowItems].reverse();
          
          return (
            <div key={rowIndex} className="relative">
              {/* Row of cards */}
              <div className={`flex ${isEvenRow ? 'flex-row' : 'flex-row-reverse'} gap-8 mb-4`}>
                {orderedItems.map((item, itemIndex) => {
                  const globalIndex = rowIndex * 2 + (isEvenRow ? itemIndex : (rowItems.length - 1 - itemIndex));
                  
                  return (
                    <motion.div
                      key={globalIndex}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: globalIndex * 0.1, duration: 0.5 }}
                      className="flex-1 relative"
                    >
                      {/* Timeline node */}
                      <div className="flex items-center justify-center mb-4">
                        <div className="w-12 h-12 rounded-full bg-white dark:bg-space-dark border-4 border-teaching-primary dark:border-teaching-secondary flex items-center justify-center z-10 shadow-lg">
                          <item.icon className="w-5 h-5 text-teaching-primary dark:text-teaching-secondary" />
                        </div>
                      </div>
                      
                      {/* Content card */}
                      <motion.div
                        whileHover={{ scale: 1.02, y: -5 }}
                        className="cosmic-card group h-full"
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
                        
                        {/* Background glow effect */}
                        <div className="absolute inset-0 bg-gradient-to-br from-teaching-primary/5 to-teaching-secondary/5 dark:from-teaching-primary/10 dark:to-teaching-secondary/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      </motion.div>
                    </motion.div>
                  );
                })}
              </div>
              
              {/* Connecting line to next row */}
              {rowIndex < rows.length - 1 && (
                <div className={`flex ${isEvenRow ? 'justify-end' : 'justify-start'} mb-4`}>
                  <div className="w-1 h-8 bg-gradient-to-b from-teaching-primary to-teaching-secondary opacity-50"></div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}