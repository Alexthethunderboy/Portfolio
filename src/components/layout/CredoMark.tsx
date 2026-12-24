/** The Aperture Beam mark, as strokes so it can draw itself. Geometry from the CredoReach logo master. */
export default function CredoMark({ ring, beam, className = "" }: { ring: string; beam: string; className?: string }) {
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true" className={`credo-mark ${className}`} fill="none" strokeLinecap="round">
      <path className="credo-ring" pathLength={1} d="M 88.3 31.7 A 40 40 0 1 0 88.3 88.3" stroke={ring} strokeWidth="13" />
      <line className="credo-beam" pathLength={1} x1="60" y1="60" x2="84.5" y2="35.5" stroke={beam} strokeWidth="9" />
      <circle cx="60" cy="60" r="6" fill={beam} />
    </svg>
  );
}
