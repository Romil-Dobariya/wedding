import { RoyalScrollOpening } from './InvitationCard/RoyalScrollOpening'

export function MainInvitationSection({ replayKey = 0, onScrollOpenedChange }) {
  return (
    <section
      id="invitation"
      className="relative flex min-h-[82svh] flex-col items-center justify-center overflow-hidden bg-transparent px-1 py-10 sm:px-4 sm:py-16"
    >
      <RoyalScrollOpening key={replayKey} onScrollOpenedChange={onScrollOpenedChange} />
    </section>
  )
}
