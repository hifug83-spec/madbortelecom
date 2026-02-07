import React from 'react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import SupportChat from './SupportChat';

const App: React.FC = () => {
  return (
    <div className="app">
      <header>
        <h1>Madbor Telecom</h1>
      </header>
      <main>
        <SupportChat />
      </main>
      <SpeedInsights />
    </div>
  );
};

export default App;
