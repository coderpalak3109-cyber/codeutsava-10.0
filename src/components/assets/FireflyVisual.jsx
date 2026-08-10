import { getFireflyAsset, hasFireflyAsset } from '../../config/fireflyAssets';
import CinematicAsset from './CinematicAsset';

/**
 * Named Firefly asset slot. Renders configured media or the provided fallback.
 *
 * @param {string} slot — key in fireflyAssets (intro, hero, ewaste, energy, ecosystem)
 * @param {React.ReactNode} fallback — procedural/code visual shown when no asset is set
 */
export default function FireflyVisual({
  slot,
  fallback = null,
  className = '',
  autoPlay = false,
  loop = true,
}) {
  const asset = getFireflyAsset(slot);

  if (!hasFireflyAsset(slot)) {
    return fallback ? (
      <div className={`firefly-visual firefly-visual--fallback firefly-visual--${slot} ${className}`}>
        {fallback}
      </div>
    ) : null;
  }

  return (
    <div className={`firefly-visual firefly-visual--${slot} ${className}`}>
      <CinematicAsset
        src={asset.src}
        type={asset.type}
        poster={asset.poster}
        alt={asset.alt}
        className="firefly-visual__media"
        autoPlay={autoPlay}
        loop={loop}
        fallback={fallback}
      />
    </div>
  );
}
