// src/app/page.tsx
import HeroSection from '@/components/home/HeroSection';
import CosmicTimeline from '@/components/home/CosmicTimeline';
import SkillsSection from '@/components/home/SkillsSection';
import TeachingHighlights from '@/components/teaching/TeachingHighlights';
import EducationTimeline from '@/components/education/EducationTimeline';
import ProjectsSection from '@/components/home/ProjectsSection';

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Main Hero Section */}
      <section id="home" className="relative bg-gradient-to-b from-white to-gray-50 dark:from-space-dark dark:to-space-darker py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <HeroSection />
        </div>
      </section>

      {/* Experience Timeline Section */}
      <section id="experience" className="bg-gray-50 dark:bg-space-dark py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <CosmicTimeline />
        </div>
      </section>

      {/* Teaching Section */}
      <section id="teaching" className="bg-white dark:bg-space-darker py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <TeachingHighlights />
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="bg-gray-50 dark:bg-space-dark py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <EducationTimeline />
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="bg-white dark:bg-space-darker py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ProjectsSection />
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="bg-gray-50 dark:bg-space-dark py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SkillsSection />
        </div>
      </section>
    </div>
  );
}