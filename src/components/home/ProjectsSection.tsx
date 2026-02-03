// src/components/home/ProjectsSection.tsx
'use client';

import { motion } from 'framer-motion';

interface Project {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  category: 'educational' | 'volunteering' | 'simulation' | 'research';
}

const projects: Project[] = [
  {
    id: 'cheps-research',
    title: 'STEM Education Research',
    description: 'Research on STEM teaching methodologies and student engagement at CHEPS, University of Tennessee Chattanooga.',
    imageUrl: '/images/projects/research.jpg',
    category: 'research'
  },
  {
    id: 'kaibot',
    title: 'Robotics Volunteer Project',
    description: 'Teaching students programming and logic concepts using Kaibot.',
    imageUrl: '/images/projects/robotics.jpg',
    category: 'educational'
  },
  {
    id: 'eweek',
    title: 'CECS E-Week UTC Challenger',
    description: 'Showcasing CECS E-Week table hosting for UTC Challenger center.',
    imageUrl: '/images/projects/challenger.jpg',
    category: 'volunteering'
  },
  {
    id: 'moon-phases',
    title: 'Moon Phases Simulation',
    description: 'Interactive simulation showing different moon phases and positions.',
    imageUrl: '/images/projects/moon.jpg',
    category: 'simulation'
  },
  {
    id: 'rocket-propulsion',
    title: 'Rocket Propulsion',
    description: 'Explore the physics behind rocket propulsion with this interactive simulation.',
    imageUrl: '/images/projects/rocket.jpg',
    category: 'simulation'
  },
  {
    id: 'constellations',
    title: 'Constellation Explorer',
    description: 'Discover different constellations and their stories across the night sky.',
    imageUrl: '/images/projects/constellation.jpg',
    category: 'simulation'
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
          volunteering initiatives, and innovative teaching methods.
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
            className="bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow-lg transition-transform duration-300 hover:transform hover:scale-105"
          >
            <div className="h-48 relative">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-blue-600 flex items-center justify-center">
                <span className="text-2xl text-white">{project.title.charAt(0)}</span>
              </div>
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