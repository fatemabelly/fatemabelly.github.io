import TeachingHighlights from '@/components/teaching/TeachingHighlights'

// src/app/teaching/page.tsx
export default function TeachingPage() {
  return (
    <main className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8 text-center">
        Teaching Experience
      </h1>
      
      {/* Teaching Specialties component */}
      <TeachingHighlights />
      
      {/* You can add more teaching-related components here */}
    </main>
  )
}