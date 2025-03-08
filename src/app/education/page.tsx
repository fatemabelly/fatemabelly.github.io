// src/app/education/page.tsx
export default function EducationPage() {
    return (
      <div className="py-16 md:py-24 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="space-title text-4xl font-bold mb-6">
              Education & Background
            </h1>
            <p className="text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              My academic journey and professional development in physics, education, 
              and STEM instruction that has prepared me for teaching the next generation.
            </p>
          </div>
          
          {/* Placeholder for future content */}
          <div className="text-center py-16">
            <p className="text-gray-500 dark:text-gray-400 italic">
              Detailed education content coming soon! This page will feature my academic 
              qualifications, teaching experience, and professional development.
            </p>
          </div>
        </div>
      </div>
    );
  }