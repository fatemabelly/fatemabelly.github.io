// src/components/home/ProjectsSection.tsx
'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

interface Project {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  category: 'educational' | 'volunteering' | 'simulation' | 'research';
  imagePosition?: string;
}

const projects: Project[] = [
  {
    id: 'stem-education-research',
    title: 'STEM Education Research',
    description: 'Research on STEM teaching methodologies, high school science instruction, and student engagement through Challenger STEM Learning Center programming.',
    imageUrl: '/images/photos/steamagination.jpeg',
    category: 'research'
  },
  {
    id: 'kaibot',
    title: 'Robotics Volunteer Project',
    description: 'Teaching students programming and logic concepts using Kaibot.',
    imageUrl: '/images/photos/robotics_programming_kaibot.jpg',
    category: 'educational'
  },
  {
    id: 'eweek',
    title: 'CECS E-Week UTC Challenger',
    description: 'Showcasing CECS E-Week table hosting for UTC Challenger center.',
    imageUrl: '/images/photos/challenger_front.jpeg',
    category: 'volunteering'
  },
  {
    id: 'moon-phases',
    title: 'Moon Phases Simulation',
    description: 'Interactive simulation showing different moon phases and positions.',
    imageUrl: '/images/photos/program_lead_challenger.jpeg',
    category: 'simulation'
  },
  {
    id: 'rocket-propulsion',
    title: 'Rocket Propulsion',
    description: 'Explore the physics behind rocket propulsion with this interactive simulation.',
    imageUrl: '/images/photos/rockets_to_launch.jpeg',
    category: 'simulation'
  },
  {
    id: 'constellations',
    title: 'Constellation Explorer',
    description: 'Discover different constellations and their stories across the night sky.',
    imageUrl: '/images/photos/rocketry_challenger.jpeg',
    category: 'simulation',
    imagePosition: 'top'
  }
];

export default function ProjectsSection() {
  return (
    <div id="projects" className="py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <h2 className="space-title text-3xl font-bold mb-4">
          Projects & Activities
        </h2>
        <p className="text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
          Exploring the universe through interactive educational projects,
          volunteering initiatives, and licensed classroom teaching practice.
        </p>
      </motion.div>
      
      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            className="bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow-lg transition-transform duration-300 hover:transform hover:scale-105 group"
          >
            <div className="h-48 relative overflow-hidden">
              <Image
                src={project.imageUrl}
                alt={project.title}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-110"
                style={{ objectPosition: project.imagePosition || 'center' }}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            </div>
            <div className="p-6">
              <div className="uppercase tracking-wide text-sm text-indigo-500 font-semibold">
                {project.category}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mt-2">
                {project.title}
              </h3>
              <p className="mt-2 text-gray-500 dark:text-gray-300">
                {project.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
