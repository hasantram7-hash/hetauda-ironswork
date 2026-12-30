import { useEffect, useRef, useState } from 'react';

export const useCustomCursor = () => {
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const cursor = document.createElement('div');
    cursor.style.cssText = \
      position: fixed;
      width: 32px;
      height: 32px;
      border-radius: 50%;
      pointer-events: none;
      z-index: 9999;
      transform: translate(-50%, -50%);
      transition: opacity 0.2s ease-out;
    \;
    cursor.id = 'custom-cursor';
    document.body.appendChild(cursor);
    
    const handleMouseMove = (e: MouseEvent) => {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
    };

    window.addEventListener('mousemove', handleMouseMove);

    const handleMouseEnter = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.matches('a, button, [data-forge-interactive]')) {
        setIsActive(true);
        document.documentElement.setAttribute('data-forge-cursor', 'on');
      }
    };

    const handleMouseLeave = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.matches('a, button, [data-forge-interactive]')) {
        setIsActive(false);
        document.documentElement.removeAttribute('data-forge-cursor');
      }
    };

    document.addEventListener('mouseenter', handleMouseEnter);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.body.removeChild(cursor);
    };
  }, []);

  return isActive;
};
