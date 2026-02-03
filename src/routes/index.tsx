import { createFileRoute } from '@tanstack/react-router'
import Hero from '../components/Hero'

export const Route = createFileRoute('/')({
  component: Index,
})

function Index() {
  return (
    <>
      <Hero />
      {/* Additional sections can go here */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-16 underline decoration-primary decoration-4 underline-offset-8">
            Trusted by high-performance teams
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
            {/* Dummy logos */}
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="flex justify-center items-center h-12 text-xl font-bold">
                COMPANY {i}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
