'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import Sidebar from './components/Sidebar';
import { NextPage } from 'next';

const MapWithNoSSR = dynamic(() => import('./components/Map'), {
  ssr: false,
});

const Home: NextPage = () => {
  const [selectedZone, setSelectedZone] = useState<string | null>(null);

  const handleZoneClick = (zoneName: string) => {
    setSelectedZone(zoneName);
  };

  return (
    <main className="flex h-screen">
      <div className="w-2/3 h-full">
        <MapWithNoSSR onZoneClick={handleZoneClick} />
      </div>
      <Sidebar selectedZone={selectedZone} />
    </main>
  );
};

export default Home;