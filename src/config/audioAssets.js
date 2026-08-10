/**
 * Audio Asset Manifest
 * --------------------
 * Add paths when ambient/transition audio files are available.
 * Leave null to keep sound controls present but silent.
 *
 * Example:
 *   ambient: '/src/assets/audio/ambient-ecosystem.webm'
 */

export const audioAssets = {
  /** Looping background ambience — electronic + subtle natural tone */
  ambient: null,
  /** Short clip on intro → hero transition */
  introTransition: null,
  /** Short clip when energy nodes activate */
  energyPulse: null,
};

export function hasAudioAsset(key) {
  return Boolean(audioAssets[key]);
}

export function getAudioAsset(key) {
  return audioAssets[key] ?? null;
}
