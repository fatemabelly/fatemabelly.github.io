// src/components/layout/Footer.tsx
import Link from 'next/link';
import { FiMail } from 'react-icons/fi';
import { FaLinkedin } from 'react-icons/fa';

// Simple constellation pattern SVG
const ConstellationSVG = () => (
  <svg 
    className="absolute inset-0 w-full h-full opacity-10" 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 800 100"
  >
    <circle cx="100" cy="50" r="1.5" fill="currentColor" />
    <circle cx="200" cy="30" r="1.5" fill="currentColor" />
    <circle cx="300" cy="70" r="1.5" fill="currentColor" />
    <circle cx="400" cy="20" r="1.5" fill="currentColor" />
    <circle cx="500" cy="80" r="1.5" fill="currentColor" />
    <circle cx="600" cy="50" r="1.5" fill="currentColor" />
    <circle cx="700" cy="30" r="1.5" fill="currentColor" />
    
    <line x1="100" y1="50" x2="200" y2="30" stroke="currentColor" strokeWidth="0.5" />
    <line x1="200" y1="30" x2="300" y2="70" stroke="currentColor" strokeWidth="0.5" />
    <line x1="300" y1="70" x2="400" y2="20" stroke="currentColor" strokeWidth="0.5" />
    <line x1="400" y1="20" x2="500" y2="80" stroke="currentColor" strokeWidth="0.5" />
    <line x1="500" y1="80" x2="600" y2="50" stroke="currentColor" strokeWidth="0.5" />
    <line x1="600" y1="50" x2="700" y2="30" stroke="currentColor" strokeWidth="0.5" />
  </svg>
);

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-b from-white to-gray-100 dark:from-space-dark dark:to-space-darker text-gray-700 dark:text-gray-300 overflow-hidden">
      <ConstellationSVG />
      <div className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4 dark:text-space-cosmic-blue">Contact</h3>
            <p className="text-gray-600 dark:text-gray-400">Email: akter.fatema.sb@gmail.com</p>
            <p className="text-gray-600 dark:text-gray-400">UTC: fcf616@mocs.utc.edu</p>
            <div className="flex space-x-4 mt-4">
              <a 
                href="mailto:akter.fatema.sb@gmail.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-600 dark:text-gray-400 hover:text-teaching-primary dark:hover:text-space-cosmic-blue transition-colors"
                aria-label="Email"
              >
                <FiMail className="h-6 w-6" />
              </a>
              <a 
                href="https://www.linkedin.com/in/fatema-akter-belly" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-600 dark:text-gray-400 hover:text-teaching-primary dark:hover:text-space-cosmic-blue transition-colors"
                aria-label="LinkedIn"
              >
                <FaLinkedin className="h-6 w-6" />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4 dark:text-space-cosmic-blue">About</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Educator and STEM Program Leader at the Challenger STEM Learning Center, specializing in space education and interactive learning experiences.
            </p>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-800">
          <p className="text-center text-gray-500 dark:text-gray-500">
            © {new Date().getFullYear()} Fatema Akter Belly. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}