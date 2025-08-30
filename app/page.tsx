import { Suspense } from "react"
import { EnhancedHeader } from "@/components/enhanced-header"
import { OptimizedMobileHero } from "@/components/optimized-mobile-hero"
import { AboutSection } from "@/components/about-section"
import { EnhancedSkills } from "@/components/enhanced-skills"
import { MobileOptimizedProjects } from "@/components/mobile-optimized-projects"
import { CompactContactSection } from "@/components/compact-contact-section"
import { EnhancedFooter } from "@/components/enhanced-footer"
import { CircleLoaderComponent } from "@/components/circle-loader"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Suspense
        fallback={
          <div className="h-16 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 flex items-center justify-center">
            <CircleLoaderComponent />
          </div>
        }
      >
        <EnhancedHeader />
      </Suspense>
      <main>
        <OptimizedMobileHero />
        <AboutSection />
        <EnhancedSkills />
        <MobileOptimizedProjects />
        <CompactContactSection />
      </main>
      <EnhancedFooter />
    </div>
  )
}
