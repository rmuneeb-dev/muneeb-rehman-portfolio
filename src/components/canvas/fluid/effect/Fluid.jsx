import { forwardRef, useEffect, useMemo } from 'react';

import FluidEffect from '@src/components/canvas/fluid/effect/FluidEffect';
import { useIsomorphicLayoutEffect } from '@src/hooks/useIsomorphicLayoutEffect';

const FluidEffectWrapper = forwardRef(({ tFluid, intensity, fluidColor, backgroundColor }, ref) => {
  const effect = useMemo(
    () =>
      new FluidEffect({
        tFluid,
        intensity,
        fluidColor,
        backgroundColor,
      }),
    // Create the post-processing effect once and update its state in place
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  useEffect(() => {
    effect.state.tFluid = tFluid;
    effect.state.intensity = intensity;
    effect.state.fluidColor = fluidColor;
    effect.state.backgroundColor = backgroundColor;
  }, [effect, tFluid, intensity, fluidColor, backgroundColor]);

  useIsomorphicLayoutEffect(
    () => () => {
      if (effect) effect.dispose();
    },
    [effect],
  );

  return <primitive ref={ref} object={effect} />;
});

FluidEffectWrapper.defaultProps = {
  intensity: 1.0,
  fluidColor: '#28282b',
  backgroundColor: '#000000',
};

export default FluidEffectWrapper;
