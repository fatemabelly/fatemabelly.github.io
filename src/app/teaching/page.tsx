// src/app/teaching/page.tsx
export default function TeachingPage() {
    return (
      <div className="py-16 md:py-24 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="space-title text-4xl font-bold mb-6">
              Teaching & STEM Programs
            </h1>
            <p className="text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Guided by my expertise in space education, I create immersive learning 
              experiences at the Challenger STEM Learning Center to inspire the next 
              generation of scientists, engineers, and explorers.
            </p>
          </div>
          
          {/* Placeholder for future content */}
          <div className="text-center py-16">
            <p className="text-gray-500 dark:text-gray-400 italic">
              Detailed teaching content coming soon! This page will feature space 
              missions, rocket programs, and other STEM education activities.
            </p>
          </div>
        </div>
      </div>
    );
  }