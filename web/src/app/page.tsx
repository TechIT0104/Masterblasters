'use client';

import { useState } from 'react';
import LandingPage from '@/components/LandingPage';
import MainApp from '@/components/MainApp';

export default function Home() {
  const [showLanding, setShowLanding] = useState(true);

  return (
    <>
      {showLanding && <LandingPage onEnter={() => setShowLanding(false)} />}
      <MainApp isVisible={!showLanding} />
    </>
  );
}
