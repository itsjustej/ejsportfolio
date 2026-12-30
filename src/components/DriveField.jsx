import React, { useEffect, useState } from 'react';
import { drive, graduation, years } from '../data';

// The field is a timeline: goal line to goal line is August 2023 to August 2027.
const MONTHS = 48;
const END_ZONE = 9; // percent of the field at each end
const spot = (month) => `${END_ZONE + (month / MONTHS) * (100 - END_ZONE * 2)}%`;
const at = (month) => ({ '--p': spot(month) });

const NOW = drive.length - 2; // the latest job; the last stop is the end zone

const Football = () => (
  <svg viewBox="0 0 44 28" className="h-7 w-11 drop-shadow-md" aria-hidden="true">
    <path d="M1 14C7 1 37 1 43 14 37 27 7 27 1 14Z" fill="#8A4B22" stroke="#fff" strokeWidth="2" />
    <path d="M14 14h16M18 11v6M22 11v6M26 11v6" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const DriveField = () => {
  const [play, setPlay] = useState(NOW);
  const [kickedOff, setKickedOff] = useState(false);

  // On load the ball drives once from the first job to the latest one
  useEffect(() => {
    const timer = setTimeout(() => setKickedOff(true), 500);
    return () => clearTimeout(timer);
  }, []);

  const goTo = (i) => {
    setKickedOff(true);
    setPlay(i);
  };

  const current = drive[play];
  const scored = play === drive.length - 1;
  const ball = kickedOff ? current : drive[0];
  const ballAt = scored && kickedOff ? { '--p': `${100 - END_ZONE / 2}%` } : at(ball.month);

  return (
    <div>
      <div className="field" role="group" aria-label="My career as a football drive, from August 2023 to August 2027">
        {Array.from({ length: MONTHS / 3 + 1 }, (_, i) => (
          <span key={i} className="yard-line" style={at(i * 3)} aria-hidden="true" />
        ))}
        {years.map((y) => (
          <span key={y.label} className="year" style={at(y.month)} aria-hidden="true">{y.label}</span>
        ))}

        <div className="end-zone end-zone-start bg-aggie" aria-hidden="true"><span>Aggies</span></div>
        <button
          type="button"
          onClick={() => goTo(drive.length - 1)}
          aria-pressed={scored}
          aria-label="End zone: full-time role, August 2027"
          className={`end-zone end-zone-finish transition-colors duration-300 ${
            scored ? 'scored bg-gold text-ink' : 'bg-aggie hover:bg-ink'
          }`}
        >
          <span>{scored ? 'TD' : 'Full-time'}</span>
        </button>

        <div className="first-down" style={at(graduation.month)}>
          <span>{graduation.label}</span>
        </div>

        <span className="drive-line" style={ballAt} aria-hidden="true" />
        {drive.slice(0, -1).map((stop, i) => (
          <button
            key={stop.company}
            type="button"
            onClick={() => goTo(i)}
            aria-pressed={play === i}
            className={`stop ${i === 0 ? 'stop-first' : ''}`}
            style={at(stop.month)}
          >
            <span className="stop-label">{stop.company}</span>
            <span className="stop-dot" aria-hidden="true" />
          </button>
        ))}
        <span className="ball" style={ballAt}><Football /></span>
      </div>

      <div className="wrap flex flex-col gap-5 py-7 md:min-h-[8.5rem] md:flex-row md:items-center md:justify-between md:gap-12">
        <div aria-live="polite" className="min-h-[8rem] md:min-h-0">
          <p className="text-lg font-bold">{current.company}, {current.period}</p>
          <p className="mt-1 max-w-[62ch]">
            {current.play}
            {scored && (
              <>
                {' '}
                <a href="#contact" className="font-semibold underline decoration-gold decoration-2 underline-offset-4">
                  Get in touch
                </a>
              </>
            )}
          </p>
        </div>
        <button
          type="button"
          onClick={() => goTo((play + 1) % drive.length)}
          className="btn-outline shrink-0 self-start md:self-auto"
        >
          {scored ? 'Replay the drive' : 'Run the next play'}
        </button>
      </div>
    </div>
  );
};

export default DriveField;
