import React, { useState, useMemo } from 'react';
import { useAllContext } from '../context/AppContext';
import QUIZZES_DATA, { QuizItem } from '../data/quizzes';
import { Play } from 'lucide-react';
import { H5RewardedAd } from './H5RewardedAd';

export const StartView: React.FC = () => {
  const { coins, updateCoins, navigateTo } = useAllContext();

  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [showLowCoinsModal, setShowLowCoinsModal] = useState<boolean>(false);
  const [rewardAdRequestId, setRewardAdRequestId] = useState<number | null>(null);

  // Compute categories array with 'All' first, then 'RBX', then alphabetical
  const categories = useMemo(() => {
    const rawCategories = Array.from(new Set(QUIZZES_DATA.map(q => q.category.toUpperCase()).filter(Boolean)));
    const hasRBX = rawCategories.includes('RBX');
    const filtered = rawCategories.filter(c => c !== 'RBX');
    return ['All', ...(hasRBX ? ['RBX', ...filtered] : rawCategories)];
  }, []);

  // Filter quizzes by selected category
  const filteredQuizzes = useMemo(() => {
    if (selectedCategory === 'All') {
      return QUIZZES_DATA;
    }
    return QUIZZES_DATA.filter(q => q.category.toUpperCase() === selectedCategory.toUpperCase());
  }, [selectedCategory]);

  const handlePlayClick = (quiz: QuizItem) => {
    if (coins < quiz.fees) {
      setShowLowCoinsModal(true);
      return;
    }

    // Deduct entry fee
    updateCoins(quiz.fees, 'debit');
    navigateTo('/quiz', quiz.quizId);
  };

  const handleWatchAdReward = () => {
    setRewardAdRequestId(previous => (previous ?? 0) + 1);
  };

  return (
    <div className="w-full flex flex-col gap-4">
      {/* Scrollable Category Tabs */}
      <div className="w-full flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
        {categories.map(cat => {
          const isActive = selectedCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`py-1.5 px-3.5 rounded-full text-xs font-bold whitespace-nowrap cursor-pointer transition-all duration-150 shrink-0 ${
                isActive
                  ? 'bg-[#ffb540] text-black shadow-md scale-102'
                  : 'bg-white/10 hover:bg-white/20 text-gray-300'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Quizzes List */}
      <div className="w-full flex flex-col gap-3">
        {filteredQuizzes.map(quiz => (
          <div
            key={quiz.quizId}
            className="w-full bg-white rounded-2xl p-2.5 flex justify-between items-center gap-3 shadow-md hover:shadow-lg transition-all"
          >
            {/* Category Icon / Quiz Image */}
            <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center overflow-hidden shrink-0">
              <img
                src={quiz.img}
                alt={quiz.quizName}
                width={48}
                height={48}
                className="w-full h-full object-cover"
                onError={e => {
                  (e.target as HTMLImageElement).src = '/images/categories/maths.png';
                }}
              />
            </div>

            {/* Quiz Info */}
            <div className="flex-1 min-w-0 flex flex-col justify-center">
              <span className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider truncate">
                {quiz.category}
              </span>
              <p className="w-full text-start truncate font-bold text-gray-900 text-sm">
                {quiz.quizName}
              </p>
              <div className="w-auto flex justify-start items-center py-0.5 px-2.5 rounded-full text-xs font-semibold gap-1 bg-gray-100 text-gray-700 mr-auto mt-1 border border-gray-200">
                <span>Entry Fee</span>
                <img width={14} height={14} alt="Coin" src="/images/coin.png" className="w-3.5 h-3.5 object-contain" />
                <span className="tabular-nums">{quiz.fees}</span>
              </div>
            </div>

            {/* Play Button */}
            <button
              onClick={() => handlePlayClick(quiz)}
              className="py-2 px-3.5 cursor-pointer rounded-xl bg-[#ffb540] hover:bg-[#ffb540]/90 active:scale-95 text-white font-bold flex justify-between items-center gap-1.5 shadow-sm transition-all shrink-0"
            >
              <Play size={15} className="fill-white" />
              <span className="text-xs uppercase tracking-wide">Play</span>
            </button>
          </div>
        ))}
      </div>

      {/* Insufficient Coins Modal */}
      {showLowCoinsModal && (
        <div className="model_set" onClick={() => setShowLowCoinsModal(false)}>
          <div className="model_content animate-scale-in" onClick={e => e.stopPropagation()}>
            <p className="text-sm md:text-base leading-relaxed text-gray-800">
              You don&apos;t have enough coins to play this contest. Click on video ad to get 100 reward coins.
            </p>
            <div className="btn_group">
              <button
                className="stop_btn"
                onClick={() => setShowLowCoinsModal(false)}
              >
                Cancel
              </button>
              <button
                className="cancel_btn"
                onClick={handleWatchAdReward}
              >
                Watch Ads
              </button>
            </div>
          </div>
        </div>
      )}
      <H5RewardedAd
        requestId={rewardAdRequestId}
        allowContinueWithoutAd={false}
        onComplete={() => {
          setRewardAdRequestId(null);
          updateCoins(100, 'credit');
          setShowLowCoinsModal(false);
        }}
        onDismiss={() => setRewardAdRequestId(null)}
      />
    </div>
  );
};
