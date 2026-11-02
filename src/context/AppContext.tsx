import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import QUIZZES_DATA, { QuizItem } from '../data/quizzes';

interface AppContextType {
  coins: number;
  updateCoins: (amount: number, type: 'credit' | 'debit') => void;
  threshold: number;
  updateThreshold: (newThreshold: number) => void;
  firstTime: boolean;
  updateFirstUserStatus: (status: boolean) => void;
  activeQuiz: QuizItem | null;
  setActiveQuizId: (quizId: string) => void;
  currentRoute: string;
  navigateTo: (route: string, quizId?: string) => void;
  claimRewardAd: (onSuccess?: () => void) => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const AppContext = createContext<AppContextType | null>(null);

const getInitialRoute = () => {
  const pathname = window.location.pathname;
  if (pathname === '/start') return '/start';
  if (pathname === '/privacyPolicy') return '/privacyPolicy';
  if (pathname === '/quiz' || /^\/\d+\/?$/.test(pathname)) return '/quiz';
  return '/quiz';
};

const getInitialQuizId = () => {
  if (/^\/\d+\/?$/.test(window.location.pathname)) return 'rbx';

  const quizId = new URLSearchParams(window.location.search).get('quizId');
  return quizId && QUIZZES_DATA.some(quiz => quiz.quizId === quizId) ? quizId : 'rbx';
};

export const AppContextProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [coins, setCoins] = useState<number>(100);
  const [threshold, setThreshold] = useState<number>(50);
  const [firstTime, setFirstTime] = useState<boolean>(true);
  const [currentRoute, setCurrentRoute] = useState<string>(getInitialRoute);
  const [activeQuizId, setActiveQuizIdState] = useState<string>(getInitialQuizId);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(prev => (prev === msg ? null : prev));
    }, 2800);
  }, []);

  // Initialize from localStorage
  useEffect(() => {
    try {
      const storedFirst = localStorage.getItem('first');
      const isFirst = storedFirst === null || storedFirst === 'true';
      const storedCoins = localStorage.getItem('coins');
      const storedThreshold = localStorage.getItem('threshold');

      if (isFirst || !storedCoins) {
        localStorage.setItem('coins', '100');
        localStorage.setItem('first', 'false');
        localStorage.setItem('threshold', '50');
        setCoins(100);
        setThreshold(50);
        setFirstTime(false);
      } else {
        setCoins(parseInt(storedCoins, 10) || 100);
        setThreshold(storedThreshold ? JSON.parse(storedThreshold) : 50);
        setFirstTime(false);
      }
    } catch {
      setCoins(100);
    }
  }, []);

  const updateCoins = useCallback((amount: number, type: 'credit' | 'debit') => {
    setCoins(prev => {
      let next = prev;
      if (type === 'credit') {
        next = prev + amount;
        showToast(`+${amount} Coins added!`);
      } else if (type === 'debit') {
        next = Math.max(0, prev - amount);
      }
      try {
        localStorage.setItem('coins', next.toString());
      } catch {
        // ignore
      }
      return next;
    });
  }, [showToast]);

  const updateThreshold = useCallback((newThreshold: number) => {
    setThreshold(newThreshold);
    try {
      localStorage.setItem('threshold', JSON.stringify(newThreshold));
    } catch {
      // ignore
    }
  }, []);

  const updateFirstUserStatus = useCallback((status: boolean) => {
    setFirstTime(status);
    try {
      localStorage.setItem('first', JSON.stringify(status));
    } catch {
      // ignore
    }
  }, []);

  const navigateTo = useCallback((route: string, quizId?: string) => {
    const nextRoute = route === '/' ? '/quiz' : route;
    const nextQuizId = route === '/' ? 'rbx' : quizId;
    if (nextQuizId) {
      setActiveQuizIdState(nextQuizId);
    }

    setCurrentRoute(nextRoute);
    if (nextRoute === '/quiz' && (nextQuizId || activeQuizId) === 'rbx') {
      window.history.pushState(null, '', '/1');
    } else if (nextRoute === '/quiz' && nextQuizId) {
      window.history.pushState(null, '', `/quiz?quizId=${encodeURIComponent(nextQuizId)}`);
    } else {
      window.history.pushState(null, '', nextRoute);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeQuizId]);

  const setActiveQuizId = useCallback((quizId: string) => {
    setActiveQuizIdState(quizId);
  }, []);

  useEffect(() => {
    if (window.location.pathname === '/') {
      window.history.replaceState(null, '', '/1');
    }

    const handlePopState = () => {
      const { pathname, search } = window.location;
      if (pathname === '/privacyPolicy') {
        setCurrentRoute('/privacyPolicy');
      } else if (pathname === '/start') {
        setCurrentRoute('/start');
      } else if (pathname === '/quiz' || /^\/\d+\/?$/.test(pathname)) {
        const quizId = /^\/\d+\/?$/.test(pathname)
          ? 'rbx'
          : new URLSearchParams(search).get('quizId');
        const validQuizId = quizId && QUIZZES_DATA.some(quiz => quiz.quizId === quizId)
          ? quizId
          : 'rbx';
        setActiveQuizIdState(validQuizId);
        setCurrentRoute('/quiz');
      } else {
        window.history.replaceState(null, '', '/1');
        setActiveQuizIdState('rbx');
        setCurrentRoute('/quiz');
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const claimRewardAd = useCallback((onSuccess?: () => void) => {
    // Mimic the rewarded ad completion: awards 100 coins
    updateCoins(100, 'credit');
    if (onSuccess) onSuccess();
  }, [updateCoins]);

  const activeQuiz = QUIZZES_DATA.find(q => q.quizId === activeQuizId) || QUIZZES_DATA[42] || QUIZZES_DATA[0];

  return (
    <AppContext.Provider
      value={{
        coins,
        updateCoins,
        threshold,
        updateThreshold,
        firstTime,
        updateFirstUserStatus,
        activeQuiz,
        setActiveQuizId,
        currentRoute,
        navigateTo,
        claimRewardAd,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAllContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAllContext must be used within an AppContextProvider');
  }
  return context;
};
