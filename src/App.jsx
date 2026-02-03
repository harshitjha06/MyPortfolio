import { useState } from 'react';
import LandingPage from './components/LandingPage';
import MainPage from './components/MainPage';

function App() {
  const [showMain, setShowMain] = useState(false);

  return (
    <>
      {!showMain ? (
        <LandingPage onComplete={() => setShowMain(true)} />
      ) : (
        <MainPage />
      )}
    </>
  );
}

export default App;
