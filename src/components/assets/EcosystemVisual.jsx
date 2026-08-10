import FireflyVisual from './FireflyVisual';

/**
 * Ecosystem-specific Firefly wrapper.
 * Defaults to the `ecosystem` slot; accepts any valid slot name.
 */
export default function EcosystemVisual({
  slot = 'ecosystem',
  fallback = null,
  className = '',
  variant = 'default',
}) {
  return (
    <FireflyVisual
      slot={slot}
      className={`ecosystem-visual ecosystem-visual--${variant} ${className}`}
      fallback={fallback}
      autoPlay
      loop
    />
  );
}
