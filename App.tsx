import React from 'react';
import { Analytics } from '@vercel/analytics/react';
import SupportChat from './SupportChat';

const App: React.FC = () => {
  return (
    <>
      <div className="app">
        <header>
          <h1>Madbor Telecom</h1>
        </header>
        <main>
          <SupportChat />
        </main>
      </div>
      <Analytics />
    </>
  );
};

export default App;
