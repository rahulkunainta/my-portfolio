import { useEffect, useState } from 'react';
import rows from '../../data/skills';

const wave = [[12], [7, 11, 13, 17], [6, 8, 10, 14, 16, 18], [2, 5, 9, 15, 19, 22], [1, 3, 4, 20, 21, 23], [0, 24]];
const offsets = rows.map((_, r) => rows.slice(0, r).flat().length);

export default function TechStack({ run }) {
  const [layers, setLayers] = useState(0);
  useEffect(() => {
    if (!run) return undefined;
    setLayers(0);
    const timers = wave.map((_, i) => setTimeout(() => setLayers(i + 1), i * 220));
    return () => timers.forEach(clearTimeout);
  }, [run]);
  const shown = new Set(wave.slice(0, layers).flat());

  return (
    <div className="tech-orbit-wrap-v3">
      {rows.map((row, r) => (
        <div className="tech-row-v3" key={r}>
          {row.map((icon, c) => {
            const n = offsets[r] + c;
            return (
              <div key={icon} className={`tech-box-v3${n === 0 ? ' tech-core-v3' : ''}${shown.has(n) ? ' show-wave' : ''}`}>
                <i className={icon}></i>
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}
