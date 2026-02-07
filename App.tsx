import React from 'react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import SupportChat from './SupportChat';
import PaymentWizard from './PaymentWizard';
import ThreeScene from './ThreeScene';

const App: React.FC = () => {
  return (
    <div className="app">
      <header>
        <h1>MadBor Telecom</h1>
      </header>
      <main>
        <ThreeScene />
        <PaymentWizard />
        <SupportChat />
      </main>
      <SpeedInsights />
    </div>
  );
};

export default App;
