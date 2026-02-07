import React from 'react';
import { Analytics } from '@vercel/analytics/react';
import SupportChat from './SupportChat';

const App: React.FC = () => {
  return (
    <div>
      <header>
        <h1>Madbor Telecom</h1>
      </header>
      <main>
        <SupportChat />
      </main>
      <Analytics />
    </div>
  );
};

export default App;
