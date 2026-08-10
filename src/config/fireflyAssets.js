/**
 * Firefly Asset Manifest
 * ----------------------
 * Drop Adobe Firefly exports into src/assets/firefly/{category}/
 * then set the `src` path below. Supported types: video, image, svg.
 *
 * Example after adding a file:
 *   intro: { src: '/src/assets/firefly/intro/boot-sequence.webm', type: 'video', poster: null }
 *
 * Leave `src` as null to use the procedural/code fallback defined per slot.
 */

export const fireflyAssets = {
  intro: {
    src: null,
    type: 'video',
    poster: null,
    alt: 'CodeUtsava intro — circuit to ecosystem transformation',
  },
  hero: {
    src: null,
    type: 'video',
    poster: null,
    alt: 'Green Tech Ecosystem environment',
  },
  ewaste: {
    src: null,
    type: 'video',
    poster: null,
    alt: 'Electronic waste lifecycle transformation',
  },
  energy: {
    src: null,
    type: 'video',
    poster: null,
    alt: 'Renewable energy flowing into computing nodes',
  },
  ecosystem: {
    src: null,
    type: 'image',
    poster: null,
    alt: 'Complete digital ecosystem',
  },
};

/** Resolve a slot key to its config object. */
export function getFireflyAsset(slot) {
  return fireflyAssets[slot] ?? null;
}

/** True when a real media file is configured for the slot. */
export function hasFireflyAsset(slot) {
  const asset = getFireflyAsset(slot);
  return Boolean(asset?.src);
}
