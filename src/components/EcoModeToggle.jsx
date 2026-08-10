import { useEcoMode } from '../context/EcoModeContext';

export default function EcoModeToggle({ compact = false }) {
  const { ecoMode, setEcoMode } = useEcoMode();

  return (
    <button
      className={`eco-toggle ${compact ? 'eco-toggle--compact' : ''} ${ecoMode ? 'eco-toggle--active' : ''}`}
      onClick={() => setEcoMode(!ecoMode)}
      aria-pressed={ecoMode}
      aria-label={ecoMode ? 'Disable Eco Mode' : 'Enable Eco Mode'}
      type="button"
      title="Eco Mode reduces visual effects for better performance"
    >
      <span className="eco-toggle-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 22c4-4 8-7.5 8-12a8 8 0 1 0-16 0c0 4.5 4 8 8 12z" />
          <path d="M12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" />
        </svg>
      </span>
      {!compact && (
        <span className="eco-toggle-text">
          <span className="eco-toggle-label">Eco Mode</span>
          {ecoMode && <span className="eco-toggle-sublabel">Low Visual Activity</span>}
        </span>
      )}
    </button>
  );
}
