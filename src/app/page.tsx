// src/app/page.tsx
import HeroSection from '@/components/home/HeroSection';
import TeachingHighlights from '@/components/home/TeachingHighlights';
import CosmicTimeline from '@/components/home/CosmicTimeline';

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Main Hero Section */}
      <section className="relative bg-gradient-to-b from-white to-gray-50 dark:from-space-dark dark:to-space-darker py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <HeroSection />
        </div>
      </section>

      {/* Teaching Highlights Section */}
      <section className="bg-white dark:bg-space-darker py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <TeachingHighlights />
        </div>
      </section>

      {/* Experience Timeline Section */}
      <section className="bg-gray-50 dark:bg-space-dark py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <CosmicTimeline />
        </div>
      </section>
    </div>
  );
}