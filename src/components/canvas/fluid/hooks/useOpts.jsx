import { useMemo } from 'react';

const useOpts = () => {
  const isMobile = typeof window !== 'undefined' ? window.innerWidth < 812 : false;
  const OPTS = useMemo(
    () => ({
      intensity: 5,
      force: 1,
      curl: 1,
      radius: isMobile ? 0.22 : 0.28,
      swirl: 3,

      pressure: 0.0,
      densityDissipation: isMobile ? 0.96 : 0.965,
      velocityDissipation: 0.93,

      fluidColor: '#d7d7d4',
      backgroundColor: '#000000',

      showBackground: false,

      dyeRes: isMobile ? 128 : 256,
      simRes: isMobile ? 32 : 50,
    }),
    [isMobile],
  );
  return OPTS;
};

export default useOpts;
