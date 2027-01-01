import { WeddingCeremonies } from './WeddingCeremonies/WeddingCeremonies'

/**
 * Wedding Ceremonies Section (#celebrations)
 * Hosts the isolated Royal Wedding Celebration Garden experience.
 */
export function CelebrationsSection() {
  return (
    <section
      id="celebrations"
      className="relative overflow-x-clip bg-transparent px-3 py-12 sm:px-6 sm:py-16"
    >
      <WeddingCeremonies />
    </section>
  )
}
