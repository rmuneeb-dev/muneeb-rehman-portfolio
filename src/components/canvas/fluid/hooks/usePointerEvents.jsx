import { useEffect, useRef } from 'react';

import { Vector2 } from 'three';

const usePointerEvents = (mainRef, size, force) => {
  const splatStack = useRef([]);
  const lastMouse = useRef(new Vector2(0, 0));
  const hasMoved = useRef(false);

  useEffect(() => {
    const handlePointerMove = (event) => {
      if (event.pointerType === 'touch') return;

      const { clientX, clientY } = event;
      if (typeof clientX !== 'number' || typeof clientY !== 'number') return;

      if (!hasMoved.current) {
        hasMoved.current = true;
        lastMouse.current.set(clientX, clientY);
        return;
      }

      const deltaX = clientX - lastMouse.current.x;
      const deltaY = clientY - lastMouse.current.y;
      lastMouse.current.set(clientX, clientY);

      const maxVel = 220;
      const velocityX = Math.max(-maxVel, Math.min(maxVel, deltaX * force));
      const velocityY = Math.max(-maxVel, Math.min(maxVel, -deltaY * force));

      if (splatStack.current.length > 10) {
        splatStack.current.shift();
      }

      splatStack.current.push({
        mouseX: clientX / Math.max(1, size.width),
        mouseY: 1.0 - clientY / Math.max(1, size.height),
        velocityX,
        velocityY,
        strength: 10.0,
        radiusScale: 1.0,
      });
    };

    const handlePointerLeave = () => {
      hasMoved.current = false;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
    };
  }, [mainRef, size.width, size.height, force]);

  return { splatStack };
};

export default usePointerEvents;
