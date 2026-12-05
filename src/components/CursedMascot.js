'use client';

import { useState, useEffect, useRef } from 'react';

export default function CursedMascot({ chaseCount, flipped, cursedMode, likeCount, commentCount }) {
  const [pupil, setPupil] = useState({ x: 0, y: 0 });
  const [mood, setMood] = useState('idle');
  const [line, setLine] = useState('hey! try catching that coins button');
  const [minimized, setMinimized] = useState(false);
  const mascotRef = useRef(null);
  const prevChase = useRef(chaseCount);
  const prevLikes = useRef(likeCount);
  const prevComments = useRef(commentCount);

  useEffect(() => {
    function onMouseMove(e) {
      const el = mascotRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const angle = Math.atan2(e.clientY - cy, e.clientX - cx);
      const dist = Math.min(4.5, Math.hypot(e.clientX - cx, e.clientY - cy) / 45);
      setPupil({
        x: Math.round(Math.cos(angle) * dist * 10) / 10,
        y: Math.round(Math.sin(angle) * dist * 10) / 10
      });
    }
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, [minimized]);

  useEffect(() => {
    if (chaseCount > prevChase.current) {
      prevChase.current = chaseCount;
      const lines = [
        'nice try lol',
        'too slow!',
        'you really thought you had it',
        'that button does not want to be clicked',
        'keep chasing, maybe at 100 tries'
      ];
      setMood('smirk');
      setLine(lines[chaseCount % lines.length]);
    }
  }, [chaseCount]);

  useEffect(() => {
    if (flipped) {
      setMood('dizzy');
      setLine('wait why is everything upside down?!');
    } else if (mood === 'dizzy') {
      setMood('idle');
      setLine('phew, back to normal');
    }
  }, [flipped]);

  useEffect(() => {
    if (cursedMode) {
      setMood('cursed');
      setLine('cursed mode on!! now everything is crooked');
    } else if (mood === 'cursed') {
      setMood('idle');
      setLine('back to polite mode');
    }
  }, [cursedMode]);

  useEffect(() => {
    if (likeCount > prevLikes.current) {
      prevLikes.current = likeCount;
      if (likeCount === 10) {
        setMood('shock');
        setLine('bro stop liking your own post');
      } else if (likeCount > 10) {
        setMood('smirk');
        setLine(`still clicking? (${likeCount})`);
      }
    }
  }, [likeCount]);

  useEffect(() => {
    if (commentCount > prevComments.current) {
      prevComments.current = commentCount;
      setMood('happy');
      setLine('ooh nice comment');
    }
  }, [commentCount]);

  function handlePoke() {
    setMood('shock');
    setLine('hey! watch where you poke');
    try {
      const audio = new Audio('/boing.mp3');
      audio.volume = 0.4;
      audio.play().catch(() => {});
    } catch {}
  }

  if (minimized) {
    return (
      <button
        type="button"
        className="mascot-restore-btn"
        onClick={() => setMinimized(false)}
      >
        show buddy
      </button>
    );
  }

  return (
    <div className="mascot-dock" aria-live="polite">
      <div className="mascot-bubble">
        <span>{line}</span>
        <button
          type="button"
          className="mascot-close"
          onClick={() => setMinimized(true)}
          aria-label="Hide mascot"
        >
          x
        </button>
      </div>

      <button
        ref={mascotRef}
        type="button"
        className={`mascot-body mascot-${mood}`}
        onClick={handlePoke}
        aria-label="Cursed Socials Mascot"
      >
        <svg viewBox="0 0 80 76" width="68" height="64" aria-hidden="true">
          <path
            d="M16 32 L4 22 M14 42 L2 44 M18 52 L6 62 M64 32 L76 22 M66 42 L78 44 M62 52 L74 62"
            stroke="#ec3750"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <ellipse cx="40" cy="40" rx="24" ry="22" fill="#181224" stroke="#ec3750" strokeWidth="3" />
          <circle cx="31" cy="36" r="7.5" fill="#ffffff" />
          <circle cx="49" cy="36" r="7.5" fill="#ffffff" />
          <circle cx={31 + pupil.x} cy={36 + pupil.y} r="3.4" fill="#111111" />
          <circle cx={49 + pupil.x} cy={36 + pupil.y} r="3.4" fill="#111111" />
          {mood === 'shock' || mood === 'dizzy' ? (
            <ellipse cx="40" cy="51" rx="4.5" ry="5.5" fill="#ec3750" />
          ) : mood === 'smirk' || mood === 'cursed' ? (
            <path d="M31 49 Q40 56 50 47" fill="none" stroke="#ec3750" strokeWidth="2.8" strokeLinecap="round" />
          ) : (
            <path d="M33 49 Q40 53 47 49" fill="none" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />
          )}
        </svg>
      </button>
    </div>
  );
}
