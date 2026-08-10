import { useState } from 'react';

/**
 * Generic media wrapper for Firefly or other cinematic assets.
 * Supports video (.mp4, .webm), image (.png, .webp), and inline SVG paths.
 */
export default function CinematicAsset({
  src,
  type = 'video',
  poster = null,
  alt = '',
  className = '',
  autoPlay = false,
  loop = true,
  muted = true,
  lazy = true,
  onError,
  children,
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return children ?? null;
  }

  const handleError = () => {
    setFailed(true);
    onError?.();
  };

  if (type === 'video') {
    return (
      <video
        className={`cinematic-asset cinematic-asset--video ${className}`}
        src={src}
        poster={poster ?? undefined}
        autoPlay={autoPlay}
        loop={loop}
        muted={muted}
        playsInline
        preload={lazy ? 'metadata' : 'auto'}
        aria-label={alt}
        onError={handleError}
      />
    );
  }

  if (type === 'svg') {
    return (
      <img
        className={`cinematic-asset cinematic-asset--svg ${className}`}
        src={src}
        alt={alt}
        loading={lazy ? 'lazy' : 'eager'}
        onError={handleError}
      />
    );
  }

  return (
    <img
      className={`cinematic-asset cinematic-asset--image ${className}`}
      src={src}
      alt={alt}
      loading={lazy ? 'lazy' : 'eager'}
      onError={handleError}
    />
  );
}
