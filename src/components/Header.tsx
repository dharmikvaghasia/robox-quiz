import React from 'react';
import { useAllContext } from '../context/AppContext';
import { PlusCircle, Compass, Gamepad2, Shield } from 'lucide-react';

export const Header: React.FC = () => {
  const { coins, currentRoute, activeQuiz, navigateTo } = useAllContext();
  const isFeaturedQuiz = currentRoute === '/quiz' && activeQuiz?.quizId === 'rbx';
  const [isCoinPopping, setIsCoinPopping] = React.useState<boolean>(false);
  const [floatingBonus, setFloatingBonus] = React.useState<number | null>(null);
  const prevCoinsRef = React.useRef<number>(coins);

  React.useEffect(() => {
    if (coins > prevCoinsRef.current) {
      const diff = coins - prevCoinsRef.current;
      setFloatingBonus(diff);
      setIsCoinPopping(true);
      const timer = setTimeout(() => {
        setIsCoinPopping(false);
        setFloatingBonus(null);
      }, 1500);
      return () => clearTimeout(timer);
    }
    prevCoinsRef.current = coins;
  }, [coins]);

  return (
    <header className="w-full flex flex-col gap-2 z-50">
      <div className="w-full flex justify-between items-center">
        <button
          onClick={() => navigateTo('/')}
          className="text-left group flex items-center gap-2 cursor-pointer bg-transparent border-0 p-0"
          title="All quizzes"
        >
          <h1 className="font-bold text-2xl text-[#ffb540] tracking-tight group-hover:brightness-110 transition-all">
            Robox quiz
          </h1>
        </button>

        {/* Dynamic Coin badge indicator */}
        <div className="relative">
          <div
            className={`relative border-2 border-[#ffb540] bg-[#1a1b26]/90 backdrop-blur-sm rounded-full py-1 px-4 select-none text-white font-bold flex justify-center items-center gap-2 shadow-md transition-all duration-300 ${
              isCoinPopping
                ? 'scale-110 border-yellow-300 shadow-[0_0_20px_rgba(255,181,64,0.6)] ring-2 ring-yellow-400/40'
                : ''
            }`}
          >
            <img
              src="/images/coin.png"
              width={20}
              height={20}
              alt="Coin"
              className={`w-5 h-5 object-contain transition-transform duration-300 ${
                isCoinPopping ? 'rotate-12 scale-125' : ''
              }`}
            />
            <span className="tabular-nums tracking-wide text-sm">{coins ?? 0}</span>
            <span className="text-[#ffb540] absolute top-1/2 -translate-y-1/2 -left-2.5 bg-black rounded-full flex items-center justify-center shadow">
              <PlusCircle size={20} className="fill-black stroke-[#ffb540]" />
            </span>
          </div>

          {/* Floating +100 text animation */}
          {floatingBonus !== null && (
            <div className="absolute -bottom-6 right-2 text-xs font-black text-[#05DF72] bg-black/80 px-2 py-0.5 rounded-full border border-[#05DF72]/40 shadow-lg animate-bounce pointer-events-none whitespace-nowrap z-50">
              +{floatingBonus} COINS!
            </div>
          )}
        </div>
      </div>

      {/* Quick navigation pill bar */}
      <div className="flex items-center justify-between gap-1 p-1 bg-black/40 border border-white/10 rounded-xl text-xs font-semibold text-gray-300">
        <button
          onClick={() => navigateTo('/quiz', 'rbx')}
          className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg transition-all ${
            isFeaturedQuiz
              ? 'bg-[#ffb540] text-black shadow-sm font-bold'
              : 'hover:text-white hover:bg-white/5'
          }`}
        >
          <Gamepad2 size={14} />
          <span>Home</span>
        </button>
        <button
          onClick={() => navigateTo('/')}
          className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg transition-all ${
            currentRoute === '/' || currentRoute === '/start'
              ? 'bg-[#ffb540] text-black shadow-sm font-bold'
              : 'hover:text-white hover:bg-white/5'
          }`}
        >
          <Compass size={14} />
          <span>All Quizzes</span>
        </button>
        <button
          onClick={() => navigateTo('/privacyPolicy')}
          className={`flex items-center justify-center gap-1 py-1.5 px-2 rounded-lg transition-all ${
            currentRoute === '/privacyPolicy'
              ? 'bg-[#ffb540] text-black shadow-sm font-bold'
              : 'hover:text-white hover:bg-white/5'
          }`}
          title="Privacy Policy"
        >
          <Shield size={14} />
          <span className="hidden sm:inline">Privacy</span>
        </button>
      </div>
    </header>
  );
};
