import { useEffect, useState } from 'react';

export default function useTypingEffect(text, speed = 20) {
  const [length, setLength] = useState(0);
  useEffect(() => {
    if (length >= text.length) return undefined;
    const t = setTimeout(() => setLength(length + 1), speed);
    return () => clearTimeout(t);
  }, [length, text, speed]);
  return text.slice(0, length);
}
