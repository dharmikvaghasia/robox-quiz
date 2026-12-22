import React from 'react';
import { AppContextProvider, useAllContext } from './context/AppContext';
import { QuizView } from './components/QuizView';
import { StartView } from './components/StartView';
import { PrivacyPolicyView } from './components/PrivacyPolicyView';
import { Coins } from 'lucide-react';

const MainLayout: React.FC = () => {
  const { currentRoute, activeQuiz, toastMessage } = useAllContext();

  

  return (
    <div className="w-full min-h-screen bg-[url('/images/background/background.png')] bg-center bg-repeat flex justify-center items-start py-0 sm:py-4">
      {/* Phone/Container Card Frame */}
      <div className="w-full max-w-md min-h-screen sm:min-h-[92vh] sm:my-auto bg-[#191923] relative mx-auto shadow-2xl sm:rounded-3xl overflow-hidden border border-white/10 flex flex-col">
        {/* Radial color gradient overlay */}
        <div className="w-full h-full absolute top-0 left-0 gradient-bg z-0 pointer-events-none" />

        {/* Floating Toast Notification */}
        {toastMessage && (
          <div className="fixed sm:absolute top-5 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 bg-[#ffb540] text-black px-4 py-2 rounded-full font-bold text-sm shadow-xl animate-bounce">
            <Coins size={18} className="fill-black" />
            <span>{toastMessage}</span>
          </div>
        )}

        {/* Content Body */}
        <div className="w-full flex-1 flex flex-col p-4 sm:p-5 relative z-10">
          <main className="w-full flex-1 flex flex-col">
            {currentRoute === '/start' && <StartView />}
            {currentRoute === '/quiz' && activeQuiz && <QuizView quiz={activeQuiz} />}
            {currentRoute === '/privacyPolicy' && <PrivacyPolicyView />}
          </main>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  return (
    <AppContextProvider>
      <MainLayout />
    </AppContextProvider>
  );
}
