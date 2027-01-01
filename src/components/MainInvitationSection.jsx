import { RoyalScrollOpening } from './InvitationCard/RoyalScrollOpening'

export function MainInvitationSection({ replayKey = 0, onScrollOpenedChange }) {
  return (
    <section
      id="invitation"
      className="relative overflow-hidden bg-transparent px-4 py-14 sm:px-6 sm:py-20"
    >
      <RoyalScrollOpening key={replayKey} onScrollOpenedChange={onScrollOpenedChange} />
    </section>
  )
}
