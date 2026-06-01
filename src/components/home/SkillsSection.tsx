// src/components/home/SkillsSection.tsx
'use client';

import { motion } from 'framer-motion';
import React from 'react';
import { FaLaptopCode, FaChalkboardTeacher, FaLanguage } from 'react-icons/fa';

interface SkillCategory {
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  skills: string[];
  color: string;
}

const skillCategories: SkillCategory[] = [
  {
    title: 'Technical Skills',
    icon: FaLaptopCode,
    skills: [
      'Microsoft Office Suite',
      'Educational Technology Tools',
      'Data Analysis',
      'Presentation Software',
    ],
    color: 'from-blue-500 to-cyan-500',
  },
  {
    title: 'Teaching Skills',
    icon: FaChalkboardTeacher,
    skills: [
      'Licensed High School Teaching',
      'High School Science & Physics Instruction',
      'STEM Curriculum Development',
      'Classroom Management',
      'Student Assessment',
      'Differentiated Instruction',
    ],
    color: 'from-purple-500 to-pink-500',
  },
  {
    title: 'Languages',
    icon: FaLanguage,
    skills: ['English', 'Bengali'],
    color: 'from-green-500 to-teal-500',
  },
];

export default function SkillsSection() {
  return (
    <div id="skills" className="py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <h2 className="space-title text-3xl font-bold mb-4">Skills & Expertise</h2>
        <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          A combination of licensed high school teaching, technical proficiency, and multilingual abilities.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {skillCategories.map((category, index) => (
          <motion.div
            key={category.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            className="cosmic-card group relative overflow-hidden"
          >
            {/* Background gradient */}
            <div
              className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
            />

            {/* Icon */}
            <div
              className={`w-12 h-12 rounded-full bg-gradient-to-r ${category.color} flex items-center justify-center mb-4`}
            >
              <category.icon className="w-6 h-6 text-white" />
            </div>

            {/* Title */}
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              {category.title}
            </h3>

            {/* Skills list */}
            <ul className="space-y-2">
              {category.skills.map((skill) => (
                <li
                  key={skill}
                  className="flex items-center text-gray-600 dark:text-gray-300"
                >
                  <span
                    className={`w-2 h-2 rounded-full bg-gradient-to-r ${category.color} mr-3`}
                  />
                  {skill}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
