// src/app/projects/page.tsx
export default function ProjectsPage() {
    return (
      <div className="py-16 md:py-24 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="space-title text-4xl font-bold mb-6">
              Projects & Activities
            </h1>
            <p className="text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Exploring the universe through interactive educational projects, 
              volunteering initiatives, and innovative teaching methods.
            </p>
          </div>
          
          {/* Placeholder for future content */}
          <div className="text-center py-16">
            <p className="text-gray-500 dark:text-gray-400 italic">
              Detailed projects content coming soon! This page will feature robotics programming, 
              First Lego League volunteering, and other STEM education projects.
            </p>
          </div>
        </div>
      </div>
    );
  }