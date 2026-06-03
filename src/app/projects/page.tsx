"use client";
import { useState } from 'react';

interface Project {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  category: 'educational' | 'volunteering' | 'simulation' | 'research';
}

export default function ProjectsPage() {
    const [selectedProject, setSelectedProject] = useState<string | null>(null);
    
    const projects: Project[] = [
      {
        id: 'stem-education-research',
        title: 'STEM Education Research',
        description: 'Research on STEM teaching methodologies, high school science instruction, and student engagement through Challenger STEM Learning Center programming.',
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

    const handleTileClick = (projectId: string) => {
      setSelectedProject(selectedProject === projectId ? null : projectId);
    };

    return (
      <div className="py-16 md:py-24 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="space-title text-4xl font-bold mb-6">
              Projects & Activities
            </h1>
            <p className="text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Exploring the universe through interactive educational projects,
              volunteering initiatives, and licensed classroom teaching practice.
            </p>
          </div>
          
          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <div 
                key={project.id} 
                className="bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow-lg transition-transform duration-300 hover:transform hover:scale-105 cursor-pointer"
                onClick={() => handleTileClick(project.id)}
              >
                <div className="h-48 relative">
                  {/* Replace with actual images later */}
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-blue-600 flex items-center justify-center">
                    <span className="text-2xl text-white">{project.title.charAt(0)}</span>
                  </div>
                  {/* Uncomment when images are available */}
                  {/* <Image 
                    src={project.imageUrl} 
                    alt={project.title}
                    fill
                    className="object-cover"
                  /> */}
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
                  <div className="mt-4 flex items-center text-sm text-indigo-500">
                    <span>Explore project</span>
                    <svg className="ml-2 w-4 h-4" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {/* Project Detail Modal/Section */}
          {selectedProject && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
              <div className="bg-white dark:bg-gray-800 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
                <div className="p-6">
                  <div className="flex justify-between items-center mb-4">
                    <h2 className="text-2xl font-bold">
                      {projects.find(p => p.id === selectedProject)?.title}
                    </h2>
                    <button 
                      onClick={() => setSelectedProject(null)}
                      className="text-gray-500 hover:text-gray-700"
                    >
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                  
                  <div className="mt-4">
                    <p className="text-gray-600 dark:text-gray-300">
                      {projects.find(p => p.id === selectedProject)?.description}
                    </p>
                    <p className="mt-4 text-gray-500 italic">
                      Detailed content for this project will be implemented soon. This section will contain either detailed information or interactive elements.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }
