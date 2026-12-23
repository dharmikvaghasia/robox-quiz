import React, { useState, useEffect } from 'react';
import { useAllContext } from '../context/AppContext';
import { QuizItem } from '../data/quizzes';
import { ChevronRight, RotateCcw, Home, Star, XCircle, Award, Sparkles, ImageOff } from 'lucide-react';
import { GoogleAd } from './GoogleAd';
import { H5RewardedAd } from './H5RewardedAd';

interface QuizViewProps {
  quiz: QuizItem;
}

interface QuizOptionImageProps {
  imageUrl: string;
  fallbackUrl: string;
  alt: string;
  fallbackAlt: string;
}

const QuizOptionImage: React.FC<QuizOptionImageProps> = ({ imageUrl, fallbackUrl, alt, fallbackAlt }) => {
  const [showFallback, setShowFallback] = useState(false);
  const [fallbackUnavailable, setFallbackUnavailable] = useState(false);

  if (fallbackUnavailable) {
    return (
      <div
        role="img"
        aria-label={`${alt} image unavailable`}
        className="max-h-14 w-full flex flex-col items-center justify-center gap-1 text-white/60"
      >
        <ImageOff size={24} aria-hidden="true" />
        <span className="text-xs">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={showFallback ? fallbackUrl : imageUrl}
      alt={showFallback ? fallbackAlt : alt}
      className="max-h-14 w-auto object-contain filter drop-shadow-md"
      onError={() => {
        if (showFallback) {
          setFallbackUnavailable(true);
        } else {
          setShowFallback(true);
        }
      }}
    />
  );
};

export const QuizView: React.FC<QuizViewProps> = ({ quiz }) => {
  const { updateCoins, threshold, updateThreshold, navigateTo } = useAllContext();

  const isRbxQuiz = quiz?.category.toUpperCase() === 'RBX';
  const [currentIndex, setCurrentIndex] = useState<number>(() => {
    if (!isRbxQuiz) return 0;
    const pathIndex = Number(window.location.pathname.match(/^\/(\d+)\/?$/)?.[1]);
    return Number.isInteger(pathIndex) && pathIndex >= 1 && pathIndex <= 10 ? pathIndex - 1 : 0;
  });
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState<boolean>(false);
  const [totalSessionCoins, setTotalSessionCoins] = useState<number>(0);
  const [coinsForThisQuestion, setCoinsForThisQuestion] = useState<number>(0);
  const [answersMap, setAnswersMap] = useState<Record<string, string>>({});

  const [isFinished, setIsFinished] = useState<boolean>(false);
  const [correctCount, setCorrectCount] = useState<number>(0);
  const [wrongCount, setWrongCount] = useState<number>(0);
  const [accuracyRate, setAccuracyRate] = useState<number>(0);
  const [isNiceTry, setIsNiceTry] = useState<boolean | null>(null);

  const [coinsDoubledNotice, setCoinsDoubledNotice] = useState<boolean>(false);
  const [canDoubleCoins, setCanDoubleCoins] = useState<boolean>(false);
  const [doubleCoinsAdRequestId, setDoubleCoinsAdRequestId] = useState<number | null>(null);
  const doubleCoinsAdRequestCounter = React.useRef(0);
  const [optionAdRequestId, setOptionAdRequestId] = useState<number | null>(null);
  const pendingOptionIdRef = React.useRef<string | null>(null);
  const optionAdRequestCounter = React.useRef(0);

  const questions = isRbxQuiz ? (quiz?.questions || []).slice(0, 10) : (quiz?.questions || []);
  const currentQuestion = questions[currentIndex];
  const totalQuestions = questions.length;

  const isAnswerMatch = (optId: string | null, ans: string | string[] | undefined): boolean => {
    if (!optId || !ans) return false;
    if (Array.isArray(ans)) {
      return ans.includes(optId);
    }
    return ans.toLowerCase() === optId.toLowerCase();
  };

  const getCorrectText = (options: { id: string; text: string }[], ans: string | string[]): string => {
    if (Array.isArray(ans)) {
      return options.filter(o => ans.includes(o.id)).map(o => o.text).join(', ');
    }
    return options.find(o => o.id.toLowerCase() === ans.toLowerCase())?.text || String(ans);
  };

  // Auto-advance if wrong answer after brief delay (authentic to original code)
  useEffect(() => {
    if (isAnswerSubmitted && selectedOptionId && currentQuestion && !isAnswerMatch(selectedOptionId, currentQuestion.answer)) {
      const timer = setTimeout(() => {
        handleNextQuestion();
      }, 1400);
      return () => clearTimeout(timer);
    }
  }, [isAnswerSubmitted, selectedOptionId, currentQuestion]);

  useEffect(() => {
    if (!isRbxQuiz) return;

    const pathIndex = Number(window.location.pathname.match(/^\/(\d+)\/?$/)?.[1]);
    if (!Number.isInteger(pathIndex) || pathIndex < 1 || pathIndex > totalQuestions) {
      window.history.replaceState(null, '', '/1');
      setCurrentIndex(0);
    }

    const handlePopState = () => {
      const nextPathIndex = Number(window.location.pathname.match(/^\/(\d+)\/?$/)?.[1]);
      if (!Number.isInteger(nextPathIndex) || nextPathIndex < 1 || nextPathIndex > totalQuestions) return;
      setCurrentIndex(nextPathIndex - 1);
      setSelectedOptionId(null);
      setIsAnswerSubmitted(false);
      setIsFinished(false);
      setCanDoubleCoins(false);
      setOptionAdRequestId(null);
      pendingOptionIdRef.current = null;
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [isRbxQuiz, totalQuestions]);

  if (!quiz || !questions.length) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="w-16 h-16 border-4 border-[#F59E0B] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const submitOption = (optionId: string) => {
    setSelectedOptionId(optionId);
    setAnswersMap(prev => ({ ...prev, [currentQuestion.id]: optionId }));
    setIsAnswerSubmitted(true);

    if (isAnswerMatch(optionId, currentQuestion.answer)) {
      const win = currentQuestion.winCoins || 100;
      setTotalSessionCoins(prev => prev + win);
      setCoinsForThisQuestion(win);
      setCanDoubleCoins(true);
      // Dynamically add coins immediately in real time
      updateCoins(win, 'credit');
    } else {
      setCoinsForThisQuestion(0);
      setCanDoubleCoins(false);
    }
  };

  const handleSelectOption = (optionId: string) => {
    if (isAnswerSubmitted || pendingOptionIdRef.current !== null) return;

    if ([0, 2, 4].includes(currentIndex)) {
      pendingOptionIdRef.current = optionId;
      setSelectedOptionId(optionId);
      setAnswersMap(prev => ({ ...prev, [currentQuestion.id]: optionId }));
      optionAdRequestCounter.current += 1;
      setOptionAdRequestId(optionAdRequestCounter.current);
      return;
    }

    submitOption(optionId);
  };

  const handleNextQuestion = () => {
    if (!isAnswerSubmitted || !selectedOptionId || pendingOptionIdRef.current !== null) return;

    setSelectedOptionId(null);
    setIsAnswerSubmitted(false);
    setCoinsForThisQuestion(0);
    setCoinsDoubledNotice(false);
    setCanDoubleCoins(false);

    if (currentIndex < totalQuestions - 1) {
      if (isRbxQuiz) {
        window.history.pushState(null, '', `/${currentIndex + 2}`);
      }
      setCurrentIndex(prev => prev + 1);
    } else {
      // Calculate final stats
      setIsFinished(true);
      let correct = 0;
      questions.forEach(q => {
        if (isAnswerMatch(answersMap[q.id], q.answer)) {
          correct += 1;
        }
      });
      // also include current if just answered
      if (selectedOptionId && isAnswerMatch(selectedOptionId, currentQuestion.answer) && !isAnswerMatch(answersMap[currentQuestion.id], currentQuestion.answer)) {
        correct += 1;
      }
      const wrong = totalQuestions - correct;
      const accuracy = Math.round((correct / totalQuestions) * 100);

      setCorrectCount(correct);
      setWrongCount(wrong);
      setAccuracyRate(accuracy);
      setIsNiceTry(accuracy < threshold);
    }
  };

  const handleDoubleCoins = () => {
    if (!canDoubleCoins || doubleCoinsAdRequestId !== null) return;
    doubleCoinsAdRequestCounter.current += 1;
    setDoubleCoinsAdRequestId(doubleCoinsAdRequestCounter.current);
  };

  const handleTryAgain = () => {
    updateThreshold(accuracyRate);
    if (isRbxQuiz) {
      window.history.replaceState(null, '', '/1');
    }
    setCurrentIndex(0);
    setAnswersMap({});
    setSelectedOptionId(null);
    setIsAnswerSubmitted(false);
    setTotalSessionCoins(0);
    setIsFinished(false);
    setCorrectCount(0);
    setWrongCount(0);
    setAccuracyRate(0);
    setIsNiceTry(null);
    setCoinsDoubledNotice(false);
    setCanDoubleCoins(false);
    setDoubleCoinsAdRequestId(null);
    setOptionAdRequestId(null);
    pendingOptionIdRef.current = null;
  };

  return (
    <div className="w-full flex flex-col gap-2">
      <div className="w-full flex flex-col justify-center items-center gap-1.5 z-10">
        {/* {isRbxQuiz && (
          <div className="w-full flex flex-col items-center gap-2 px-1">
            <p className="text-xs font-semibold text-white/70">
              {isFinished ? 'Result · Path 10' : `Path ${currentIndex + 1} of 10`}
            </p>
            <div
              className="relative w-full flex items-center justify-between"
              aria-label={`Quiz path: ${isFinished ? 10 : currentIndex + 1} of 10`}
              role="progressbar"
              aria-valuemin={1}
              aria-valuemax={10}
              aria-valuenow={isFinished ? 10 : currentIndex + 1}
            >
              <div className="absolute left-[5%] right-[5%] top-3 h-1 rounded-full bg-white/15">
                <div
                  className="h-full rounded-full bg-[#ffb540] transition-all duration-300"
                  style={{ width: `${(Math.min(currentIndex, 9) / 9) * 100}%` }}
                />
              </div>
              {Array.from({ length: 10 }, (_, index) => {
                const isComplete = isFinished || index < currentIndex;
                const isCurrent = !isFinished && index === currentIndex;

                return (
                  <div
                    key={index}
                    className={`relative z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-[10px] font-bold transition-colors ${
                      isComplete
                        ? 'border-[#ffb540] bg-[#ffb540] text-black'
                        : isCurrent
                          ? 'border-[#ffb540] bg-[#191923] text-[#ffb540]'
                          : 'border-white/25 bg-[#191923] text-white/50'
                    }`}
                    aria-current={isCurrent ? 'step' : undefined}
                  >
                    {index + 1}
                  </div>
                );
              })}
            </div>
          </div>
        )} */}
        {!isFinished ? (
          <>
            {/* Question Counter Badge */}
            <div className="w-auto bg-white/20 backdrop-blur-sm rounded-lg py-0.5 px-3 text-white font-medium text-sm flex items-center gap-2 shadow">
              <span>
                Question : {currentIndex + 1} / {totalQuestions}
              </span>
            </div>

            {/* Quiz Category & Name Pill */}
            <div className="text-[10px] text-gray-400 font-medium">
              <span>{quiz.category.toUpperCase()}</span> · <span>{quiz.quizName}</span>
            </div>

            {/* Question Statement */}
            <p className="text-white text-center font-medium text-base px-2 leading-snug flex items-center justify-center">
              {currentQuestion.question}
            </p>

            {/* 2x2 Options Grid */}
            <div className="mx-auto mt-0.5 grid w-full max-w-[300px] grid-cols-2 gap-2">
              {currentQuestion.options.map(opt => {
                const isSelected = opt.id === selectedOptionId;
                const isCorrect = isAnswerMatch(opt.id, currentQuestion.answer);
                const isWrong = isSelected && !isCorrect;
                const showRevealedCorrect = selectedOptionId && isCorrect;

                let cardBg = 'bg-transparent';
                if (isSelected && isCorrect) cardBg = 'bg-[#142d2a]';
                else if (isSelected && !isCorrect) cardBg = 'bg-[#2a1115]';
                else if (showRevealedCorrect) cardBg = 'bg-[#142d2a]';

                return (
                  <div
                    key={opt.id}
                    onClick={() => handleSelectOption(opt.id)}
                    className={`aspect-square min-w-0 w-full rounded-xl p-2 flex flex-col justify-center items-center gap-2 border border-white/20 relative overflow-hidden transition-all duration-150 ${
                      selectedOptionId ? '' : 'cursor-pointer hover:border-white/40 active:scale-98'
                    } ${cardBg}`}
                  >
                    {/* Optional Image */}
                    {opt.imageUrl ? (
                      <div className="w-full h-14 flex justify-center items-center rounded-lg bg-black/5 rays-bg overflow-hidden p-1">
                        <QuizOptionImage
                          key={opt.imageUrl}
                          imageUrl={opt.imageUrl}
                          fallbackUrl={quiz.img}
                          alt={opt.text}
                          fallbackAlt={`${quiz.quizName} image`}
                        />
                      </div>
                    ) : null}

                    {/* Text Label */}
                    <p className="w-full text-center text-white font-bold z-10 text-xs leading-tight break-words">
                      {opt.text}
                    </p>

                    {/* Gradient glow at bottom */}
                    {selectedOptionId ? (
                      isSelected ? (
                        isCorrect ? (
                          <div className="absolute w-full h-12 defaultGradientForRightOption bottom-0 opacity-95 pointer-events-none" />
                        ) : (
                          <div className="absolute w-full h-12 defaultGradientForWrongOption bottom-0 opacity-95 pointer-events-none" />
                        )
                      ) : showRevealedCorrect ? (
                        <div className="absolute w-full h-12 defaultGradientForRightOption bottom-0 opacity-95 pointer-events-none" />
                      ) : (
                        <div className="absolute w-full h-12 defaultGradientForOption bottom-0 opacity-95 pointer-events-none" />
                      )
                    ) : (
                      <div className="absolute w-full h-12 defaultGradientForOption bottom-0 opacity-95 pointer-events-none" />
                    )}
                  </div>
                );
              })}
            </div>

            {/* Feedback Message Pill */}
            {isAnswerSubmitted && selectedOptionId && (
              <div
                className={`w-full flex justify-center items-center gap-2 rounded-full p-1.5 mt-2 font-normal text-sm overflow-hidden animate-fade-in ${
                  isAnswerMatch(selectedOptionId, currentQuestion.answer)
                    ? 'border border-[#00C950]/40 bg-[#00C950]/20 text-[#05DF72]'
                    : 'border border-[#FF6467]/40 bg-[#FF6467]/20 text-[#FF3B30]'
                }`}
              >
                <span>{isAnswerMatch(selectedOptionId, currentQuestion.answer) ? '🎉' : '❌'}</span>
                <span>
                  {isAnswerMatch(selectedOptionId, currentQuestion.answer)
                    ? `Correct! +${coinsForThisQuestion || 100} coins earned!`
                    : `Wrong Answer! The correct answer was: ${getCorrectText(currentQuestion.options, currentQuestion.answer)}`}
                </span>
              </div>
            )}

            {/* Coins Doubled Message */}
            {coinsDoubledNotice && (
              <div className="w-full flex justify-center items-center gap-2 rounded-full p-2 mt-2 font-medium text-sm border border-[#00C950]/40 bg-[#00C950]/20 text-[#05DF72]">
                <span>🎉</span>
                <span>Coins doubled! +{coinsForThisQuestion} coins credited</span>
              </div>
            )}

            {/* NEXT Button */}
            <button
              disabled={!isAnswerSubmitted || !selectedOptionId || pendingOptionIdRef.current !== null}
              onClick={handleNextQuestion}
              className={`w-full flex justify-center items-center p-2 gap-1.5 text-white rounded-lg font-bold uppercase transition-all shadow-md ${
                !isAnswerSubmitted || !selectedOptionId || pendingOptionIdRef.current !== null
                  ? 'greenGradientWithShadowDisabled'
                  : 'greenGradientWithShadow cursor-pointer active:scale-98'
              } ${isAnswerSubmitted ? 'mt-1' : 'mt-2'}`}
            >
              <span>{currentIndex === totalQuestions - 1 ? 'Finish Quiz' : 'Next'}</span>
              <ChevronRight size={20} />
            </button>

            <GoogleAd key={`${quiz.quizId}-${currentQuestion.id}`} />

            {/* Double The Coins Button */}
            {canDoubleCoins && (
              <button
                onClick={handleDoubleCoins}
                className="w-full flex justify-center items-center gap-3 rounded-lg p-2.5 bg-[#E50041] text-white font-bold cursor-pointer hover:bg-[#E50041]/80 active:scale-98 transition-all shadow-lg mt-2"
              >
                <img src="/images/coin.png" width={28} height={28} alt="Coin" className="w-7 h-7 object-contain" />
                <span>Double The Coins</span>
              </button>
            )}
          </>
        ) : (
          /* Results / Score Screen */
          <div className="w-full flex flex-col gap-4">
            {/* Banner with sparkling effects */}
            <div className="w-full h-48 flex flex-col justify-center items-center relative rounded-2xl wellDoneContainer shadow-xl overflow-hidden">
              <img
                src="/images/sparkling.png"
                width={30}
                height={10}
                className="absolute top-10 left-8 object-contain"
                alt="Sparkling"
              />
              <img
                src="/images/sparklingStar.png"
                width={36}
                height={10}
                className="absolute top-12 right-8 object-contain"
                alt="Sparkling star"
              />

              {isNiceTry ? (
                <>
                  <img
                    src="/images/handShoulder.png"
                    width={80}
                    height={80}
                    alt="Hand Shoulder"
                    className="h-20 w-auto object-contain mb-1"
                  />
                  <h3 className="text-white text-2xl font-bold tracking-tight">NICE TRY!</h3>
                  <p className="text-white/80 text-base font-medium">Practice Makes Perfect!</p>
                </>
              ) : (
                <>
                  <img
                    src="/images/trophy.png"
                    width={130}
                    height={100}
                    alt="Trophy"
                    className="h-24 w-auto object-contain mb-1 filter drop-shadow-lg"
                  />
                  <h3 className="text-white text-2xl font-bold tracking-tight">Well Done!</h3>
                  <p className="text-white/80 text-base font-medium">Good Job, Keep Learning!</p>
                </>
              )}
            </div>

            {/* Total Coins Earned Card */}
            <div className="w-full p-4 flex flex-col gap-2 justify-center items-center relative rounded-2xl bg-black/60 border border-white/10 shadow-lg">
              <p className="w-full text-center text-[#99A1AF] font-medium text-sm">Total Coins Earned</p>
              <div className="w-full flex justify-center items-center gap-3">
                <img src="/images/coin.png" width={44} height={44} alt="Coin" className="w-11 h-11 object-contain" />
                <p className="text-white font-bold text-4xl tabular-nums">{totalSessionCoins}</p>
              </div>
              <p className="w-full text-center text-[#FF8904] font-medium text-xs">Keep it up to earn more!</p>
            </div>

            {/* 3 Stats Columns */}
            <div className="w-full grid grid-cols-3 gap-3">
              {/* Correct */}
              <div className="w-full p-3.5 flex flex-col justify-center items-center gap-2 rounded-xl border-2 border-[#22C55E]/20 bg-[#22C55E]/5 shadow-sm">
                <div className="w-auto p-2.5 rounded-2xl bg-gradient-to-br from-[#05DF72] to-[#00A63E] text-white shadow">
                  <Star size={24} className="fill-white stroke-white" />
                </div>
                <p className="w-full text-center text-xl text-white font-bold tabular-nums">{correctCount}</p>
                <p className="text-[#05DF72] font-semibold text-xs">Correct</p>
              </div>

              {/* Wrong */}
              <div className="w-full p-3.5 flex flex-col justify-center items-center gap-2 rounded-xl border-2 border-[#EF4444]/20 bg-[#EF4444]/5 shadow-sm">
                <div className="w-auto p-2.5 rounded-2xl bg-gradient-to-br from-[#FF6467] to-[#E7000B] text-white shadow">
                  <XCircle size={24} className="stroke-white" />
                </div>
                <p className="w-full text-center text-xl text-white font-bold tabular-nums">{wrongCount}</p>
                <p className="text-[#FF6467] font-semibold text-xs">Wrong</p>
              </div>

              {/* Accuracy */}
              <div className="w-full p-3.5 flex flex-col justify-center items-center gap-2 rounded-xl border-2 border-[#A855F7]/20 bg-[#A855F7]/5 shadow-sm">
                <div className="w-auto p-2.5 rounded-2xl bg-gradient-to-br from-[#C27AFF] to-[#9810FA] text-white shadow">
                  <Award size={24} className="stroke-white" />
                </div>
                <p className="w-full text-center text-xl text-white font-bold tabular-nums">{accuracyRate}%</p>
                <p className="text-[#C27AFF] font-semibold text-xs">Accuracy</p>
              </div>
            </div>

            {/* Motivational message pill */}
            <div className="w-full flex justify-center items-center gap-2 rounded-full text-white bg-[#141414F2] border border-white/10 py-2 px-3 shadow">
              <Sparkles size={18} className="text-[#FF8904]" />
              <p className="text-[#D1D5DC] font-medium text-xs text-center">
                {isNiceTry
                  ? "Don't give up! Try again to improve your score!"
                  : 'Nice job! Keep playing to learn more!'}
              </p>
              <Sparkles size={18} className="text-[#FF8904]" />
            </div>

            {/* Action Buttons */}
            <button
              onClick={handleTryAgain}
              className="w-full flex justify-center items-center gap-2 rounded-xl text-white font-bold p-3 orangeGradientButton cursor-pointer active:scale-98 transition-all shadow-md"
            >
              <RotateCcw size={18} />
              <span className="text-sm tracking-wide uppercase">Try Again</span>
            </button>

            <button
              onClick={() => {
                navigateTo('/start');
              }}
              className="w-full flex justify-center items-center gap-2 rounded-xl text-white font-bold p-3 bg-[#323232]/90 hover:bg-[#323232] border border-white/10 cursor-pointer active:scale-98 transition-all shadow-md"
            >
              <Home size={18} />
              <span className="text-sm tracking-wide uppercase">Back To Home</span>
            </button>
          </div>
        )}
      </div>
      <H5RewardedAd
        requestId={doubleCoinsAdRequestId}
        allowContinueWithoutAd={false}
        onComplete={() => {
          setDoubleCoinsAdRequestId(null);
          updateCoins(coinsForThisQuestion, 'credit');
          setTotalSessionCoins(prev => prev + coinsForThisQuestion);
          setCanDoubleCoins(false);
          setCoinsDoubledNotice(true);
        }}
        onDismiss={() => setDoubleCoinsAdRequestId(null)}
      />
      <H5RewardedAd
        requestId={optionAdRequestId}
        onComplete={() => {
          const optionId = pendingOptionIdRef.current || selectedOptionId;
          pendingOptionIdRef.current = null;
          setOptionAdRequestId(null);
          if (optionId) submitOption(optionId);
        }}
        onDismiss={() => {
          setOptionAdRequestId(null);
          pendingOptionIdRef.current = null;
        }}
      />
    </div>
  );
};
