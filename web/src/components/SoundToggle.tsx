import { useLang } from '../lib/i18n';
import { play, useSound } from '../lib/audio';

// A plain speaker, no badge and no label: the switch belongs beside the
// language, both of them settings for the reader rather than for the room.
// Turning it on gives one quiet tick, so the reader hears what was switched on.
export function SoundToggle() {
  const { t } = useLang();
  const { on, toggle } = useSound();
  return (
    <button
      type="button"
      className={`sound${on ? '' : ' off'}`}
      aria-pressed={on}
      aria-label={t.sound}
      title={on ? t.soundOn : t.soundOff}
      onClick={() => { const next = !on; toggle(); if (next) play('tick'); }}
    >
      <svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 6.2h2.1L8.6 3.2v9.6L5.1 9.8H3z" />
        {on ? (
          <>
            <path d="M10.6 6.1q1 1.9 0 3.8" />
            <path d="M12.2 4.6q1.9 3.4 0 6.8" />
          </>
        ) : (
          <path d="M10.8 6.1l3 3.8M13.8 6.1l-3 3.8" />
        )}
      </svg>
    </button>
  );
}
