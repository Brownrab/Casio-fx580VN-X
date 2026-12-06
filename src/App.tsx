import React from 'react';
import { CalculatorShell } from './components/CalculatorShell';

export const App: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4">
      <CalculatorShell />
    </div>
  );
};

export default App;
