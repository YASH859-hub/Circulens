import { useEffect, useState } from 'react';

interface MousePosition {
  x: number;
  y: number;
  clientX: number;
  clientY: number;
  progressX: number; // 0 to 1
  progressY: number; // 0 to 1
}

export function useMousePosition() {
  const [mousePosition, setMousePosition] = useState<MousePosition>({
    x: typeof window !== 'undefined' ? window.innerWidth / 2 : 0,
    y: typeof window !== 'undefined' ? window.innerHeight / 2 : 0,
    clientX: typeof window !== 'undefined' ? window.innerWidth / 2 : 0,
    clientY: typeof window !== 'undefined' ? window.innerHeight / 2 : 0,
    progressX: 0.5,
    progressY: 0.5,
  });

  useEffect(() => {
    const updateMousePosition = (ev: MouseEvent) => {
      setMousePosition({
        x: ev.pageX,
        y: ev.pageY,
        clientX: ev.clientX,
        clientY: ev.clientY,
        progressX: ev.clientX / window.innerWidth,
        progressY: ev.clientY / window.innerHeight,
      });

      // Update CSS variables on document root for global mask syncing
      document.documentElement.style.setProperty('--mouse-x', `${ev.clientX}px`);
      document.documentElement.style.setProperty('--mouse-y', `${ev.clientY}px`);
    };

    window.addEventListener('mousemove', updateMousePosition);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
    };
  }, []);

  return mousePosition;
}
