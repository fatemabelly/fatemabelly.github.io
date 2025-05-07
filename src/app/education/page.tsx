// src/app/education/page.tsx
import EducationTimeline from '@/components/education/EducationTimeline';

export default function EducationPage() {
    return (
      <div className="py-16 md:py-24 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Education Timeline */}
          <EducationTimeline />
        </div>
      </div>
    );
  }