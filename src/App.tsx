import React, { useState, useEffect, useRef } from 'react';
import { GameMode, PlayerStats, Snail, TriviaQuestion, QuestionPack } from './types';
import { HomeScreen } from './components/HomeScreen';
import { CollectionScreen } from './components/CollectionScreen';
import { PacksScreen } from './components/PacksScreen';
import { EndScreen } from './components/EndScreen';
import { RaceTrack } from './components/RaceTrack';
import { TriviaPanel } from './components/TriviaPanel';
import { SNAILS, QUESTION_PACKS, TRIVIA_QUESTIONS } from './data';
import { playBubblePop, playSuccessBeep, playFailBeep, playCelebrationFanfare } from './utils/audio';
import { LogOut, Volume2, ShieldAlert, Sparkles, Navigation, Award, RotateCcw, AlertTriangle } from 'lucide-react';

export default function App() {
  // Navigation State
  const [mode, setMode] = useState<GameMode>('home');

  // Player configurations
  const [p1SnailId, setP1SnailId] = useState<string>('garden_snail');
  const [p2SnailId, setP2SnailId] = useState<string>('strawberry_snail');
  const [p1Name, setP1Name] = useState<string>('Penny Scurry');
  const [p2Name, setP2Name] = useState<string>('Berry Bullet');
  const [activePackId, setActivePackId] = useState<string>('cozy_garden');
  const [bgMusicEnabled, setBgMusicEnabled] = useState<boolean>(true);

  // Active Snail Objects lookup
  const p1Snail = SNAILS.find(s => s.id === p1SnailId) || SNAILS[0];
  const p2Snail = SNAILS.find(s => s.id === p2SnailId) || SNAILS[1];

  // In-Game Racing Real-time States
  const [p1Stats, setP1Stats] = useState<PlayerStats | null>(null);
  const [p2Stats, setP2Stats] = useState<PlayerStats | null>(null);
  
  const [p1ActiveQuestion, setP1ActiveQuestion] = useState<TriviaQuestion | null>(null);
  const [p2ActiveQuestion, setP2ActiveQuestion] = useState<TriviaQuestion | null>(null);

  const [p1Cooldown, setP1Cooldown] = useState<number>(0);
  const [p2Cooldown, setP2Cooldown] = useState<number>(0);

  // Countdown & Elapsed State
  const [raceCountdown, setRaceCountdown] = useState<number | null>(null);
  const elapsedRef = useRef<number>(0);

  // Used questions tracking to prevent duplication across players
  const [usedQuestionIds, setUsedQuestionIds] = useState<string[]>([]);
  const usedQuestionIdsRef = useRef<string[]>([]);

  // AI dynamic question states
  const [isGeneratingQuestions, setIsGeneratingQuestions] = useState<boolean>(false);
  const [generationError, setGenerationError] = useState<string | null>(null);
  const [customPackQuestions, setCustomPackQuestions] = useState<TriviaQuestion[]>([]);

  useEffect(() => {
    usedQuestionIdsRef.current = usedQuestionIds;
  }, [usedQuestionIds]);

  const p1CooldownRef = useRef<number>(0);
  const p2CooldownRef = useRef<number>(0);

  useEffect(() => {
    p1CooldownRef.current = p1Cooldown;
  }, [p1Cooldown]);

  useEffect(() => {
    p2CooldownRef.current = p2Cooldown;
  }, [p2Cooldown]);

  // Refs to read latest stats inside the game loop safely
  const p1StatsRef = useRef<PlayerStats | null>(null);
  const p2StatsRef = useRef<PlayerStats | null>(null);

  useEffect(() => {
    p1StatsRef.current = p1Stats;
  }, [p1Stats]);

  useEffect(() => {
    p2StatsRef.current = p2Stats;
  }, [p2Stats]);

  // Generate a random question that does not match any already used question
  const grabNextQuestion = (excludeIds: string[]): TriviaQuestion => {
    const packQuestions = customPackQuestions.length > 0
      ? customPackQuestions
      : (TRIVIA_QUESTIONS[activePackId] || TRIVIA_QUESTIONS.cozy_garden);
    
    // First, try to get questions that have not been asked at all during this race
    let filtered = packQuestions.filter(q => !excludeIds.includes(q.id));
    
    if (filtered.length === 0) {
      // If we depleted all questions in the pack, fallback and allow reusing questions that are NOT currently shown on screen in FIFO order
      const currentlyOnScreen: string[] = [];
      if (p1ActiveQuestion) currentlyOnScreen.push(p1ActiveQuestion.id);
      if (p2ActiveQuestion) currentlyOnScreen.push(p2ActiveQuestion.id);
      
      const offScreenQuestions = packQuestions.filter(q => !currentlyOnScreen.includes(q.id));
      
      if (offScreenQuestions.length > 0) {
        // Sort off-screen questions by when they were used.
        // Index representing chronological usage in 'excludeIds' tells us who was asked longest ago
        offScreenQuestions.sort((a, b) => {
          const indexA = excludeIds.indexOf(a.id);
          const indexB = excludeIds.indexOf(b.id);
          return indexA - indexB; // earliest matches go first
        });
        filtered = [offScreenQuestions[0]];
      } else {
        filtered = packQuestions;
      }
    }
    
    const originalItem = filtered[Math.floor(Math.random() * filtered.length)] || packQuestions[0];
    
    // Create a copy of the question to avoid mutating the core data template directly
    const item = { ...originalItem };
    
    // Shuffling the options randomly so the correct answer is not always the first one
    const shuffledOptions = [...item.options];
    for (let i = shuffledOptions.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffledOptions[i], shuffledOptions[j]] = [shuffledOptions[j], shuffledOptions[i]];
    }
    item.options = shuffledOptions;
    
    return item;
  };

  // Sound triggering triggers
  const triggerAudio = (type: 'pop' | 'correct' | 'fail' | 'win') => {
    if (type === 'pop') playBubblePop(bgMusicEnabled);
    if (type === 'correct') playSuccessBeep(bgMusicEnabled);
    if (type === 'fail') playFailBeep(bgMusicEnabled);
    if (type === 'win') playCelebrationFanfare(bgMusicEnabled);
  };

  // Setup actual game racing stats using selected dynamic/static questions list
  const runRaceInitialization = (questionsOverride: TriviaQuestion[]) => {
    elapsedRef.current = 0;
    
    const p1BaseSpeed = 1.2 + p1Snail.traits.speed * 0.12;
    const p2BaseSpeed = 1.2 + p2Snail.traits.speed * 0.12;

    const initialP1: PlayerStats = {
      snailId: p1SnailId,
      name: p1Name,
      currentSpeed: p1BaseSpeed,
      progress: 0,
      streak: 0,
      maxStreak: 0,
      correctAnswers: 0,
      totalQuestions: 0,
      boostsEarned: 0,
      finishTime: null,
      lastAccuracyResult: null,
      selectedOptionIndex: null,
      speedMultiplier: 1.0,
      speedMessage: '',
    };

    const initialP2: PlayerStats = {
      snailId: p2SnailId,
      name: p2Name,
      currentSpeed: p2BaseSpeed,
      progress: 0,
      streak: 0,
      maxStreak: 0,
      correctAnswers: 0,
      totalQuestions: 0,
      boostsEarned: 0,
      finishTime: null,
      lastAccuracyResult: null,
      selectedOptionIndex: null,
      speedMultiplier: 1.0,
      speedMessage: '',
    };

    setP1Stats(initialP1);
    setP2Stats(initialP2);

    const initialUsed: string[] = [];
    
    // Safe fetch references
    const packQuestions = questionsOverride.length > 0 
      ? questionsOverride 
      : (TRIVIA_QUESTIONS[activePackId] || TRIVIA_QUESTIONS.cozy_garden);

    const grabLocal = (exclude: string[]): TriviaQuestion => {
      let filtered = packQuestions.filter(q => !exclude.includes(q.id));
      if (filtered.length === 0) {
        filtered = packQuestions;
      }
      const baseQ = filtered[Math.floor(Math.random() * filtered.length)] || packQuestions[0];
      const copied = { ...baseQ };
      const shuffled = [...copied.options];
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }
      copied.options = shuffled;
      return copied;
    };

    const q1 = grabLocal(initialUsed);
    initialUsed.push(q1.id);
    const q2 = grabLocal(initialUsed);
    initialUsed.push(q2.id);
    
    usedQuestionIdsRef.current = initialUsed;
    setUsedQuestionIds(initialUsed);

    setP1ActiveQuestion(q1);
    setP2ActiveQuestion(q2);

    setP1Cooldown(0);
    setP2Cooldown(0);

    setRaceCountdown(3);
    setMode('race');
  };

  // Dynamic async pipeline to load fresh AI-generated questions from the server on race start
  const startRaceWithAIGeneratedQuestions = async () => {
    setIsGeneratingQuestions(true);
    setGenerationError(null);
    triggerAudio('pop');

    const currentPack = QUESTION_PACKS.find(p => p.id === activePackId) || QUESTION_PACKS[0];

    try {
      const response = await fetch('/api/generate-questions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          packId: currentPack.id,
          packName: currentPack.name,
          packDifficulty: currentPack.difficulty,
          packDescription: currentPack.description,
        }),
      });

      if (!response.ok) {
        throw new Error('API server returned error code ' + response.status);
      }

      const data = await response.json();
      if (data.success && Array.isArray(data.questions) && data.questions.length > 0) {
        setCustomPackQuestions(data.questions);
        runRaceInitialization(data.questions);
      } else {
        throw new Error('Malformed questions array response');
      }
    } catch (err: any) {
      console.warn("AI Question generation failed. Falling back to offline question banks.", err);
      // Whimsical child-friendly error message indicating fallback is underway
      setGenerationError("The garden portals are busy talking to the snails! 🐌 Falling back to standard question decks...");
      setTimeout(() => {
        setCustomPackQuestions([]);
        setGenerationError(null);
        runRaceInitialization([]);
      }, 3500);
    } finally {
      setIsGeneratingQuestions(false);
    }
  };

  // Initialize a fresh race (this triggers the dynamic async generator)
  const initializeRace = () => {
    startRaceWithAIGeneratedQuestions();
  };

  // Countdown timer effect
  useEffect(() => {
    if (raceCountdown === null) return;
    if (raceCountdown > 0) {
      const timer = setTimeout(() => {
        triggerAudio('pop');
        setRaceCountdown(raceCountdown - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => {
        triggerAudio('correct');
        setRaceCountdown(null); // start
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [raceCountdown]);

  // Main high-frequency game loop ticker (Runs every 100ms when race is live and countdown finished)
  useEffect(() => {
    if (mode !== 'race' || raceCountdown !== null) return;

    const interval = setInterval(() => {
      // 1. Tick elapsed timer
      elapsedRef.current += 0.1;

      // 2. Fetch latest stats
      const p1 = p1StatsRef.current;
      const p2 = p2StatsRef.current;
      if (!p1 || !p2) return;

      // 3. Update speed decay, recovery and progress for Player 1
      const p1BaseSpeed = 1.0 + p1Snail.traits.speed * 0.12;
      const p2BaseSpeed = 1.0 + p2Snail.traits.speed * 0.12;

      let p1NextSpeed = p1.currentSpeed;
      if (p1NextSpeed > p1BaseSpeed && p1.finishTime === null) {
        // Slow decay on high speeds
        p1NextSpeed = Math.max(p1BaseSpeed, p1NextSpeed - 0.22);
      }

      // Progress accumulation
      let p1NextProgress = p1.progress;
      let p1NextFinishTime = p1.finishTime;
      if (p1NextFinishTime === null) {
        // scale progression so it takes about 25-35 seconds
        p1NextProgress = Math.min(100, p1NextProgress + p1NextSpeed * 0.042 * (1 + p1Snail.traits.speed * 0.02));
        if (p1NextProgress >= 100) {
          p1NextFinishTime = elapsedRef.current;
          triggerAudio('win');
          setP1ActiveQuestion(null); // clear question
        }
      }

      // 4. Update speed decay, recovery and progress for Player 2
      let p2NextSpeed = p2.currentSpeed;
      if (p2NextSpeed > p2BaseSpeed && p2.finishTime === null) {
        p2NextSpeed = Math.max(p2BaseSpeed, p2NextSpeed - 0.22);
      }

      let p2NextProgress = p2.progress;
      let p2NextFinishTime = p2.finishTime;
      if (p2NextFinishTime === null) {
        p2NextProgress = Math.min(100, p2NextProgress + p2NextSpeed * 0.042 * (1 + p2Snail.traits.speed * 0.02));
        if (p2NextProgress >= 100) {
          p2NextFinishTime = elapsedRef.current;
          triggerAudio('win');
          setP2ActiveQuestion(null);
        }
      }

      // Check if BOTH players completed the sprint. If so, wait 1.8 seconds and go to results!
      if (p1NextFinishTime !== null && p2NextFinishTime !== null) {
        clearInterval(interval);
        setTimeout(() => {
          setMode('results');
        }, 1800);
      }

      // Update stat states
      setP1Stats(prev => prev ? {
        ...prev,
        currentSpeed: p1NextSpeed,
        progress: p1NextProgress,
        finishTime: p1NextFinishTime,
      } : null);

      setP2Stats(prev => prev ? {
        ...prev,
        currentSpeed: p2NextSpeed,
        progress: p2NextProgress,
        finishTime: p2NextFinishTime,
      } : null);

      // 5. Tick down cooldowns for loading next trivia question and fetch unique questions
      let nextP1Cooldown = p1CooldownRef.current;
      if (nextP1Cooldown > 0) {
        nextP1Cooldown = parseFloat((nextP1Cooldown - 0.1).toFixed(1));
        setP1Cooldown(nextP1Cooldown);
      } else {
        if (p1.selectedOptionIndex !== null && p1NextFinishTime === null) {
          setP1Stats(s => s ? { ...s, selectedOptionIndex: null, lastAccuracyResult: null, speedMessage: '' } : null);
          const nextQ = grabNextQuestion(usedQuestionIdsRef.current);
          usedQuestionIdsRef.current.push(nextQ.id);
          setUsedQuestionIds([...usedQuestionIdsRef.current]);
          setP1ActiveQuestion(nextQ);
        }
      }

      let nextP2Cooldown = p2CooldownRef.current;
      if (nextP2Cooldown > 0) {
        nextP2Cooldown = parseFloat((nextP2Cooldown - 0.1).toFixed(1));
        setP2Cooldown(nextP2Cooldown);
      } else {
        if (p2.selectedOptionIndex !== null && p2NextFinishTime === null) {
          setP2Stats(s => s ? { ...s, selectedOptionIndex: null, lastAccuracyResult: null, speedMessage: '' } : null);
          const nextQ = grabNextQuestion(usedQuestionIdsRef.current);
          usedQuestionIdsRef.current.push(nextQ.id);
          setUsedQuestionIds([...usedQuestionIdsRef.current]);
          setP2ActiveQuestion(nextQ);
        }
      }

    }, 100);

    return () => clearInterval(interval);
  }, [mode, raceCountdown, p1SnailId, p2SnailId, activePackId, p1ActiveQuestion, p2ActiveQuestion]);

  // Answer Submission central logical block
  const handleSubmission = (playerIndex: number, optionIndex: number) => {
    if (mode !== 'race' || raceCountdown !== null) return;

    const isP1 = playerIndex === 0;
    const stats = isP1 ? p1Stats : p2Stats;
    const activeQuestion = isP1 ? p1ActiveQuestion : p2ActiveQuestion;
    const snail = isP1 ? p1Snail : p2Snail;

    if (!stats || !activeQuestion || stats.selectedOptionIndex !== null || stats.finishTime !== null) {
      return;
    }

    const answerChosen = activeQuestion.options[optionIndex];
    const isCorrect = answerChosen === activeQuestion.correctAnswer;

    if (isCorrect) {
      triggerAudio('correct');
      const nextStreak = stats.streak + 1;
      const streakBooster = Math.max(1, nextStreak * 1.5);
      
      // Compute speedy surge based on snail statistics
      const accelerationFactor = 2.0 + (snail.traits.acceleration * 0.4);
      const randomBonus = (snail.traits.luck * 0.25) * Math.random();
      
      // Speeds triggers forward
      const finalSpeedSurge = stats.currentSpeed + accelerationFactor + streakBooster + randomBonus;
      const cappedSpeed = Math.min(22.0, finalSpeedSurge);

      const levelMessage = nextStreak >= 3 ? `SUPER STREAK! 🔥` : `CORRECT! +${accelerationFactor.toFixed(1)} cm/s`;

      if (isP1) {
        setP1Stats(prev => prev ? {
          ...prev,
          correctAnswers: prev.correctAnswers + 1,
          totalQuestions: prev.totalQuestions + 1,
          streak: nextStreak,
          maxStreak: Math.max(prev.maxStreak, nextStreak),
          boostsEarned: prev.boostsEarned + 1,
          selectedOptionIndex: optionIndex,
          lastAccuracyResult: 'correct',
          currentSpeed: cappedSpeed,
          speedMessage: levelMessage,
        } : null);
        setP1Cooldown(4.0); // 4-second review window & speed burst duration
      } else {
        setP2Stats(prev => prev ? {
          ...prev,
          correctAnswers: prev.correctAnswers + 1,
          totalQuestions: prev.totalQuestions + 1,
          streak: nextStreak,
          maxStreak: Math.max(prev.maxStreak, nextStreak),
          boostsEarned: prev.boostsEarned + 1,
          selectedOptionIndex: optionIndex,
          lastAccuracyResult: 'correct',
          currentSpeed: cappedSpeed,
          speedMessage: levelMessage,
        } : null);
        setP2Cooldown(4.0);
      }
    } else {
      // Incorrect choice: slow them down immediately
      triggerAudio('fail');
      
      if (isP1) {
        setP1Stats(prev => prev ? {
          ...prev,
          totalQuestions: prev.totalQuestions + 1,
          streak: 0,
          selectedOptionIndex: optionIndex,
          lastAccuracyResult: 'wrong',
          currentSpeed: 0.8, // severe delay
          speedMessage: 'BONKED! Snail is shell-shocked! 🐌💥',
        } : null);
        setP1Cooldown(4.0);
      } else {
        setP2Stats(prev => prev ? {
          ...prev,
          totalQuestions: prev.totalQuestions + 1,
          streak: 0,
          selectedOptionIndex: optionIndex,
          lastAccuracyResult: 'wrong',
          currentSpeed: 0.8,
          speedMessage: 'BONKED! Snail is shell-shocked! 🐌💥',
        } : null);
        setP2Cooldown(4.0);
      }
    }
  };

  // Simultaneous Keyboard handler
  useEffect(() => {
    const handleGlobalKeys = (e: KeyboardEvent) => {
      if (mode !== 'race' || raceCountdown !== null) return;
      const code = e.code;

      // Player 1 Hotkeys: KeyA or KeyQ [0], KeyS or KeyW [1], KeyD or KeyE [2]
      if (code === 'KeyQ' || code === 'KeyA') {
        handleSubmission(0, 0);
      } else if (code === 'KeyW' || code === 'KeyS') {
        handleSubmission(0, 1);
      } else if (code === 'KeyE' || code === 'KeyD') {
        handleSubmission(0, 2);
      }

      // Player 2 Hotkeys: KeyI or KeyJ [0], KeyO or KeyK [1], KeyP or KeyL [2]
      if (code === 'KeyI' || code === 'KeyJ') {
        handleSubmission(1, 0);
      } else if (code === 'KeyO' || code === 'KeyK') {
        handleSubmission(1, 1);
      } else if (code === 'KeyP' || code === 'KeyL') {
        handleSubmission(1, 2);
      }
    };

    window.addEventListener('keydown', handleGlobalKeys);
    return () => window.removeEventListener('keydown', handleGlobalKeys);
  }, [mode, raceCountdown, p1Stats, p2Stats, p1ActiveQuestion, p2ActiveQuestion]);

  // Navigate back to menu
  const navigateTo = (nextMode: GameMode) => {
    triggerAudio('pop');
    if (nextMode === 'race') {
      initializeRace();
    } else {
      setMode(nextMode);
    }
  };

  return (
    <div className="absolute inset-0 bg-[#718355] flex items-center justify-center overflow-hidden">
      
      {/* Outer Game Console Wrapper Frame */}
      <div className="w-full h-full max-w-6xl max-h-[820px] bg-[#E9F5DB] flex flex-col relative overflow-hidden md:rounded-3xl md:shadow-[0_16px_0_0_#4A5D23] border-8 border-[#8B5E3C]">
        
        {/* Top universal minimal console shelf bar */}
        <div className="bg-[#C1DFAD] px-5 py-2.5 flex items-center justify-between border-b-4 border-[#8B5E3C]/30 text-xs font-display font-black text-[#8B5E3C] tracking-wide select-none">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigateTo('home')}>
            <span className="text-xl">🐌</span>
            <span className="font-black text-[#8B5E3C] text-sm md:text-base">Snail Sprint</span>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setBgMusicEnabled(!bgMusicEnabled)}
              title="Toggle sound synthesizer"
              className="hover:scale-105 p-2 rounded-xl transition-all border-2 border-[#8B5E3C] bg-white text-[#8B5E3C] active:translate-y-[1px] cursor-pointer animate-none"
            >
              <Volume2 className={`w-4 h-4 ${bgMusicEnabled ? 'text-[#718355]' : 'text-slate-400'}`} />
            </button>
          </div>
        </div>

        {/* Dynamic Display Panels router */}
        <div className="flex-1 relative overflow-hidden">
          
          {/* AI Question Generation Loading Overlays */}
          {isGeneratingQuestions && (
            <div className="absolute inset-0 bg-[#E9F5DB] flex flex-col items-center justify-center p-8 text-center select-none z-[200]">
              <div className="relative flex flex-col items-center">
                <div className="flex gap-4 mb-6">
                  <span className="text-4xl animate-bounce" style={{ animationDelay: '100ms' }}>🐌</span>
                  <span className="text-4xl animate-bounce" style={{ animationDelay: '200ms' }}>✨</span>
                  <span className="text-4xl animate-bounce" style={{ animationDelay: '300ms' }}>🐌</span>
                </div>
                
                <h3 className="font-display font-black text-[#588157] text-2xl tracking-tight mb-2">
                  Gemini is Hatching Live Trivia!
                </h3>
                
                <p className="font-sans font-medium text-xs text-[#718355] max-w-sm mb-6 leading-relaxed">
                  {activePackId === 'cozy_garden' && "Watering the knowledge seedlings and plants..."}
                  {activePackId === 'mini_beasts' && "Chatting with ladybugs, beetles, and butterflies..."}
                  {activePackId === 'mystical_fungi' && "Extracting educational spores of ancient botanical logic..."}
                  {activePackId === 'math_sprint' && "Configuring math formulas to speed up garden sprinters..."}
                  {!['cozy_garden', 'mini_beasts', 'mystical_fungi', 'math_sprint'].includes(activePackId) && "Gathering fresh garden stories..."}
                </p>

                <div className="w-48 bg-[#C1DFAD]/50 h-3.5 rounded-full border-2 border-[#8B5E3C] overflow-hidden relative shadow-inner flex items-center justify-start p-0.5 mb-2">
                  <div className="h-full bg-[#588157] rounded-full animate-pulse w-full"></div>
                </div>

                <span className="font-mono text-[9px] text-[#8B5E3C] mt-2 uppercase tracking-widest leading-none font-black">
                  Syncing with AI mind portals...
                </span>
              </div>
            </div>
          )}

          {!isGeneratingQuestions && generationError && (
            <div className="absolute inset-0 bg-[#FCEADE] flex flex-col items-center justify-center p-8 text-center select-none z-[200]">
              <div className="relative flex flex-col items-center">
                <span className="text-5xl mb-4 animate-bounce">🐌🎒</span>
                
                <h3 className="font-display font-black text-[#6F4E37] text-xl tracking-tight mb-2">
                  Snail-Mail Fallback Activated
                </h3>
                
                <p className="font-sans font-medium text-xs text-[#8B5E3C] max-w-sm mb-6 leading-relaxed">
                  {generationError}
                </p>

                <div className="font-mono text-[9px] bg-white border border-[#DDB892] rounded-lg px-3 py-1 text-[#8B5E3C] uppercase tracking-wider font-bold">
                  Loading standard garden cards...
                </div>
              </div>
            </div>
          )}

          {mode === 'home' && (
            <HomeScreen
              onNavigate={navigateTo}
              p1Name={p1Name}
              p2Name={p2Name}
              setP1Name={setP1Name}
              setP2Name={setP2Name}
              bgMusicEnabled={bgMusicEnabled}
              setBgMusicEnabled={setBgMusicEnabled}
            />
          )}

          {mode === 'collection' && (
            <CollectionScreen
              onBack={() => navigateTo('home')}
              p1SnailId={p1SnailId}
              p2SnailId={p2SnailId}
              setP1SnailId={setP1SnailId}
              setP2SnailId={setP2SnailId}
            />
          )}

          {mode === 'packs' && (
            <PacksScreen
              onBack={() => navigateTo('home')}
              activePackId={activePackId}
              setActivePackId={setActivePackId}
            />
          )}

          {mode === 'results' && p1Stats && p2Stats && (
            <EndScreen
              p1Stats={p1Stats}
              p2Stats={p2Stats}
              p1Snail={p1Snail}
              p2Snail={p2Snail}
              onRaceAgain={initializeRace}
              onNewRun={() => navigateTo('collection')}
              onReturnHome={() => navigateTo('home')}
            />
          )}

          {/* Active Race Split Screen Canvas */}
          {mode === 'race' && p1Stats && p2Stats && (
            <div className="absolute inset-0 flex flex-col h-full bg-[#ecf3ec] select-none">
              
              {/* Escape exit hatch - return home mid-flight */}
              <div className="absolute top-1/2 left-3 z-[100] -translate-y-1/2">
                <button
                  onClick={() => navigateTo('home')}
                  title="Forfeit race & return home"
                  className="bg-white hover:bg-rose-50 text-slate-500 hover:text-rose-600 border border-slate-200 shadow-md p-2 rounded-full cursor-pointer transition-all flex items-center justify-center"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>

              {/* Player 1 Row Layout - Splits screen horizontally */}
              <div className="flex-1 flex flex-col sm:flex-row border-b-4 border-amber-200 overflow-hidden relative">
                {/* Embedded dynamic tracks visual mesh */}
                <RaceTrack stats={p1Stats} snail={p1Snail} isActive={true} playerIndex={0} />
                
                {/* Connected side Interactive Trivia Panel */}
                <TriviaPanel
                  stats={p1Stats}
                  activeQuestion={p1ActiveQuestion}
                  cooldownRemaining={p1Cooldown}
                  playerIndex={0}
                  onAnswer={(index) => handleSubmission(0, index)}
                />
              </div>

              {/* Playful Divider Belt between lanes */}
              <div className="bg-[#C1DFAD] border-y-4 border-[#8B5E3C]/20 py-2 text-center font-display text-[9px] font-black text-[#4A5D23] select-none uppercase tracking-widest leading-none flex justify-center items-center gap-6">
                <span>P1 KEYS: [A, S, D] / [Q, W, E]</span>
                <span className="text-[12px]">🐌 VS 🐌</span>
                <span>P2 KEYS: [J, K, L] / [I, O, P]</span>
              </div>

              {/* Player 2 Row Layout */}
              <div className="flex-1 flex flex-col sm:flex-row overflow-hidden relative">
                <RaceTrack stats={p2Stats} snail={p2Snail} isActive={true} playerIndex={1} />
                
                <TriviaPanel
                  stats={p2Stats}
                  activeQuestion={p2ActiveQuestion}
                  cooldownRemaining={p2Cooldown}
                  playerIndex={1}
                  onAnswer={(index) => handleSubmission(1, index)}
                />
              </div>

              {/* Bouncy Start Overlay Countdown */}
              {raceCountdown !== null && (
                <div className="absolute inset-0 bg-[#718355]/40 backdrop-blur-xs flex items-center justify-center z-[150]">
                  <div className="text-center bg-white border-4 border-[#8B5E3C] px-8 py-6 rounded-3xl shadow-[0_6px_0_0_#8B5E3C] max-w-xs animate-scale">
                    {raceCountdown > 0 ? (
                      <div>
                        <div className="text-xs font-display font-black text-[#8B5E3C] uppercase tracking-widest">
                          Get Ready, Snails!
                        </div>
                        <div className="text-6xl font-display font-black text-amber-500 mt-2 animate-bounce">
                          {raceCountdown}
                        </div>
                      </div>
                    ) : (
                      <div className="animate-scale flex flex-col items-center">
                        <span className="text-4xl animate-pulse">🌱✨</span>
                        <div className="text-3xl font-display font-black text-[#588157] mt-1 uppercase tracking-tight">
                          SPRINT!
                        </div>
                      </div>
                    )}
                    <p className="text-[10px] text-[#718355] mt-3 font-display font-bold">
                      Ready your fingers for rapid-fire trivia.
                    </p>
                  </div>
                </div>
              )}

            </div>
          )}

        </div>

      </div>

    </div>
  );
}
