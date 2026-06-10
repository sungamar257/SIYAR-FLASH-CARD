import { useState, useEffect, useMemo } from 'react';
import { 
  BookOpen, 
  RotateCw, 
  Shuffle, 
  Dices, 
  CheckCircle2, 
  Star, 
  Search, 
  ChevronLeft, 
  ChevronRight, 
  Bookmark, 
  Award, 
  X, 
  Check, 
  HelpCircle,
  FileText,
  RefreshCw,
  Sparkles,
  Info,
  Smartphone,
  Wifi,
  Battery,
  Clock,
  Compass,
  Fingerprint,
  Layers,
  Trash2
} from 'lucide-react';
import { FLASHCARDS, CATEGORIES, DIFFICULTIES } from './data';
import { Flashcard } from './types';

export default function App() {
  // --- States ---
  const [currentId, setCurrentId] = useState<number>(1);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('All');
  
  // UI Companion States
  const [activeTab, setActiveTab ] = useState<'cards' | 'browse' | 'selector' | 'insights'>('cards');
  const [hapticRipple, setHapticRipple] = useState<string | null>(null);
  const isFullscreen = true;

  // Random Selection options
  const [randomScope, setRandomScope] = useState<'all' | 'same-category'>('all');
  const [isShuffling, setIsShuffling] = useState<boolean>(false);
  const [shuffleDisplayQuestion, setShuffleDisplayQuestion] = useState<string>('');

  // Siyar Literature context popup view
  const [showInfoModal, setShowInfoModal] = useState<boolean>(false);

  // Retrieve current active card
  const activeCard = useMemo(() => {
    return FLASHCARDS.find(card => card.id === currentId) || FLASHCARDS[0];
  }, [currentId]);

  // Keep search & filter computations
  const filteredCards = useMemo(() => {
    return FLASHCARDS.filter(card => {
      const matchesSearch = 
        card.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        card.answer.toLowerCase().includes(searchQuery.toLowerCase()) ||
        card.source?.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCategory = selectedCategory === 'All' || card.category === selectedCategory;
      const matchesDifficulty = selectedDifficulty === 'All' || card.difficulty === selectedDifficulty;
      
      return matchesSearch && matchesCategory && matchesDifficulty;
    });
  }, [searchQuery, selectedCategory, selectedDifficulty]);

  // Simulated mechanical trigger response
  const triggerHaptic = (type: string) => {
    setHapticRipple(type);
    setTimeout(() => {
      setHapticRipple(null);
    }, 400);
  };

  // Navigate manual previous
  const handlePrev = () => {
    setIsFlipped(false);
    triggerHaptic('navigation');
    setTimeout(() => {
      const currentIndexInFiltered = filteredCards.findIndex(c => c.id === currentId);
      if (currentIndexInFiltered > 0) {
        setCurrentId(filteredCards[currentIndexInFiltered - 1].id);
      } else if (filteredCards.length > 0) {
        setCurrentId(filteredCards[filteredCards.length - 1].id);
      } else {
        const prevId = currentId === 1 ? FLASHCARDS.length : currentId - 1;
        setCurrentId(prevId);
      }
    }, 150);
  };

  // Navigate manual next
  const handleNext = () => {
    setIsFlipped(false);
    triggerHaptic('navigation');
    setTimeout(() => {
      const currentIndexInFiltered = filteredCards.findIndex(c => c.id === currentId);
      if (currentIndexInFiltered !== -1 && currentIndexInFiltered < filteredCards.length - 1) {
        setCurrentId(filteredCards[currentIndexInFiltered + 1].id);
      } else if (filteredCards.length > 0) {
        setCurrentId(filteredCards[0].id);
      } else {
        const nextId = currentId === FLASHCARDS.length ? 1 : currentId + 1;
        setCurrentId(nextId);
      }
    }, 150);
  };

  // Trigger random card selection selector
  const handleRandomSelector = () => {
    if (isShuffling) return;

    // Determine target pool 
    let pool: Flashcard[] = [];

    if (randomScope === 'same-category') {
      pool = FLASHCARDS.filter(card => card.category === activeCard.category && card.id !== activeCard.id);
      if (pool.length === 0) {
        pool = FLASHCARDS.filter(card => card.category === activeCard.category);
      }
    } else {
      pool = FLASHCARDS.filter(card => card.id !== activeCard.id);
      if (pool.length === 0) pool = FLASHCARDS;
    }

    setIsFlipped(false);
    setIsShuffling(true);
    triggerHaptic('shuffling');

    // Rapid numbers rolling/ticking animation
    let count = 0;
    const intervalTime = 60; 
    const totalDuration = 700; 
    const steps = totalDuration / intervalTime;

    const shuffleInterval = setInterval(() => {
      const tempRandomCard = FLASHCARDS[Math.floor(Math.random() * FLASHCARDS.length)];
      setShuffleDisplayQuestion(tempRandomCard.question);
      count++;

      if (count >= steps) {
        clearInterval(shuffleInterval);
        const finalRandomCard = pool[Math.floor(Math.random() * pool.length)];
        setCurrentId(finalRandomCard.id);
        setIsShuffling(false);
        // Instantly focus cards tab so they see the result immediately!
        setActiveTab('cards');
      }
    }, intervalTime);
  };

  // Jump from browser list item to cards tab
  const handleSelectCardDirectly = (id: number) => {
    setIsFlipped(false);
    triggerHaptic('selected');
    setTimeout(() => {
      setCurrentId(id);
      setActiveTab('cards');
    }, 150);
  };

  return (
    <div className="min-h-screen bg-[#070708] text-[#E0DCCF] font-sans antialiased selection:bg-[#C5A059] selection:text-black flex flex-col lg:flex-row">
      
      {/* 1. LEFT SIDEBAR: Scholarly Editorial Desk (Desktop Only) */}
      <aside className="hidden lg:flex flex-col justify-between w-full lg:w-[420px] xl:w-[480px] bg-[#0C0B0A] border-r border-[#C5A059]/15 p-8 gap-6 h-screen sticky top-0 shrink-0 overflow-y-auto">
        <div className="space-y-6">
          
          {/* Main Scholar Logo block */}
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 border-2 border-[#C5A059]/80 bg-[#161618] flex items-center justify-center rotate-45 shadow-xl select-none flex-none">
              <span className="-rotate-45 font-serif text-2xl font-bold text-[#C5A059] tracking-tight">S</span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono tracking-[0.2em] text-[#C5A059] font-bold uppercase py-0.5 px-2 bg-[#C5A059]/10 rounded border border-[#C5A059]/20">
                  Siyar Companion
                </span>
                <span className="text-[8px] font-mono text-[#8E8E8E] uppercase tracking-wider">v4.2.1</span>
              </div>
              <h1 className="text-sm tracking-[0.16em] uppercase font-bold text-white mt-1">
                Islamic International Law
              </h1>
            </div>
          </div>

          <div className="h-0.5 w-full bg-gradient-to-r from-[#C5A059]/30 via-amber-600/10 to-transparent"></div>

          {/* Siyar Academic Overview description */}
          <div className="space-y-4">
            <h2 className="font-serif text-[#C5A059] text-base font-semibold italic flex items-center gap-2">
              <Award className="h-4.5 w-4.5" />
              Siyar Classical Jurisprudence
            </h2>
            <p className="text-xs text-[#A29E94] leading-relaxed">
              <b>Siyar (سِيَر)</b> is the specialized sub-discipline of classical Islamic jurisprudence (Fiqh) governing international relations. It addresses host treaties, military rules of engagement, treatment of non-combatants, prisoner ethics, and diplomatic statecraft.
            </p>
            <p className="text-xs text-[#8E8E8E] leading-relaxed">
              This interactive training deck details <b>30 authoritative legal inquiries</b> compiled under themes from Dr. Muhammad Hamidullah's masterwork <i>"Muslim Conduct of State"</i>.
            </p>
          </div>

          {/* Desktop study tips guidance */}
          <div className="bg-[#1A1918]/60 border border-[#8E8E8E]/10 rounded p-4 text-[11px] text-[#8E8E8E] leading-relaxed flex items-start gap-2.5">
            <Bookmark className="h-4 w-4 text-[#C5A059] shrink-0 mt-0.5" />
            <p>
              Use the **integrated study companion deck** on the right. Tap between bottom tabs (Cards, Search, Dial, Insights) to navigate and learn classical jurisprudence entries seamlessly!
            </p>
          </div>

        </div>

        {/* Desktop Sidebar Footer */}
        <div className="text-[9px] uppercase tracking-[0.2em] text-[#8E8E8E] space-y-1.5 pt-4 border-t border-[#8E8E8E]/10">
          <div>Islamic Legal History Fellowship // 2026</div>
          <div className="font-serif italic capitalize text-[#C5A059]/80 tracking-normal text-[11px]">
            "Seek wisdom even if it requires long journeys"
          </div>
        </div>
      </aside>

      {/* 2. RIGHT SECTION: Responsive full viewport companion */}
      <section className="flex-1 flex flex-col bg-[#0E0E10] text-[#E0DCCF] relative lg:h-screen min-h-screen overflow-hidden">
        
        <div className="w-full h-full flex flex-col flex-grow justify-between relative overflow-hidden" id="applet-viewport-frame">
          
            <div className="w-full h-full flex flex-col flex-grow justify-between relative">

                {/* B. SIYAR COMPANION TOP APP HEADER */}
                <header className="bg-[#141416] border-b border-[#C5A059]/15 px-5 py-3 flex items-center justify-between shrink-0 z-20 shadow-md">
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 border border-[#C5A059]/60 rotate-45 flex items-center justify-center bg-black/40">
                      <span className="-rotate-45 text-[10px] font-bold text-[#C5A059]">S</span>
                    </div>
                    <div>
                      <h3 className="text-[10px] font-mono tracking-[0.2em] font-semibold text-[#C5A059] uppercase leading-none">
                        Siyar Companion
                      </h3>
                      <p className="text-[8px] font-sans text-[#8E8E8E] mt-0.5 tracking-wide">
                        Muslim Conduct of State
                      </p>
                    </div>
                  </div>

                  {/* Top quick state togglers inside the screen app bar */}
                  <div className="flex items-center gap-1.5">
                    {/* Information Modal trigger */}
                    <button 
                      onClick={() => {
                        setShowInfoModal(true);
                        triggerHaptic('info-modal');
                      }}
                      className="p-1 px-1.5 bg-[#1B1917]/80 rounded border border-[#C5A059]/10 text-[9px] uppercase tracking-wider font-mono font-bold text-[#C5A059] active:scale-95 focus:outline-none"
                    >
                      Ref
                    </button>
                  </div>
                </header>

                {/* C. ACTIVE TAB VIEWER PANELS (Content Frame) */}
                <div className="flex-1 overflow-y-auto px-4.5 py-4 scrollbar-none flex flex-col justify-start">
                  
                  {/* --- TAB 1: CARDS MAIN VIEW --- */}
                  {activeTab === 'cards' && (
                    <div className={`flex-1 flex flex-col justify-between gap-3 h-full ${isFullscreen ? 'max-w-3xl mx-auto w-full' : ''}`}>
                      
                      {/* Sub-Header ID indicator bar */}
                      <div className="flex items-center justify-between text-[11px] bg-black/40 border border-[#C5A059]/10 p-2 rounded-md">
                        <div className="font-mono text-xs text-[#C5A059] font-bold">
                          Inquiry No. {activeCard.id === 1 ? '01' : activeCard.id < 10 ? `0${activeCard.id}` : activeCard.id} <span className="opacity-40">/ 30</span>
                        </div>
                        <span className="text-[9px] font-mono uppercase bg-[#C5A059]/10 text-[#C5A059] px-2 py-0.5 rounded border border-[#C5A059]/20 font-bold">
                          {activeCard.difficulty || 'Jurisprudence'}
                        </span>
                      </div>

                      {/* FLIPPABLE CARD BODY (Tap to Flip) */}
                      <div className={`relative w-full perspective-1000 my-2 ${isFullscreen ? 'h-[360px] md:h-[420px]' : 'h-[320px] md:h-[350px]'}`} id="android-carousel-box">
                        <div
                          id="interactive_flashcard"
                          onClick={() => {
                            if (!isShuffling) {
                              setIsFlipped(!isFlipped);
                              triggerHaptic('flip');
                            }
                          }}
                          className={`w-full h-full duration-500 transform-style-3d relative cursor-pointer group ${
                            isFlipped ? 'rotate-y-180' : ''
                          }`}
                        >
                          
                          {/* FRONTSIDE (Question view) */}
                          <div className="absolute inset-0 w-full h-full bg-[#18181A] rounded-2xl border-2 border-[#C5A059]/30 hover:border-[#C5A059] flex flex-col justify-between p-6 shadow-2xl backface-hidden transition-all duration-300">
                            
                            {/* Visual design embellishments inside simulated screen */}
                            <div className="absolute top-0 left-0 w-8 h-8 border-l-2 border-t-2 border-[#C5A059]/20 m-3 pointer-events-none rounded-tl"></div>
                            <div className="absolute bottom-0 right-0 w-8 h-8 border-r-2 border-b-2 border-[#C5A059]/20 m-3 pointer-events-none rounded-br"></div>
                            
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.015] pointer-events-none select-none text-center">
                              <span className="text-6xl font-serif italic uppercase leading-none tracking-widest block font-bold">SIYAR</span>
                            </div>

                            <div className="relative z-10 pt-2 space-y-2">
                              <span className="text-[9px] font-mono uppercase tracking-[0.25em] text-[#C5A059] block font-bold">
                                {activeCard.category}
                              </span>
                              <h2 className="text-base md:text-lg font-serif font-semibold text-[#F2F0EA] leading-relaxed italic pr-2">
                                {isShuffling ? (
                                  <span className="text-[#C5A059] animate-pulse">
                                    "{shuffleDisplayQuestion}"
                                  </span>
                                ) : (
                                  `"${activeCard.question}"`
                                )}
                              </h2>
                            </div>

                            {/* Card Footer tags wrapper */}
                            <div className="relative z-10 flex items-center justify-between text-[10px] text-[#8E8E8E] border-t border-[#8E8E8E]/10 pt-3">
                              <div className="flex items-center gap-1 font-mono text-[9px] text-[#A29E94]">
                                <FileText className="w-3 h-3 text-[#C5A059]/40" />
                                Ref: <span>{activeCard.source}</span>
                              </div>
                              {!isShuffling && (
                                <span className="inline-flex items-center gap-1 text-[#C5A059] font-mono text-[9px] uppercase tracking-widest font-bold group-hover:-translate-y-0.5 transition-transform">
                                  Tap to flip <RotateCw className="w-2.5 h-2.5" />
                                </span>
                              )}
                            </div>
                          </div>

                          {/* BACKSIDE (Answer view) */}
                          <div className="absolute inset-0 w-full h-full bg-[#151517] rounded-2xl border-2 border-emerald-900/40 hover:border-[#C5A059]/50 flex flex-col justify-between p-6 shadow-2xl rotate-y-180 backface-hidden">
                            
                            <div className="absolute top-0 left-0 w-8 h-8 border-l-2 border-t-2 border-emerald-500/10 m-3 pointer-events-none"></div>
                            <div className="absolute bottom-0 right-0 w-8 h-8 border-r-2 border-b-2 border-emerald-500/10 m-3 pointer-events-none"></div>

                            <div className="relative z-10 pt-2 space-y-2">
                              <span className="text-[9px] font-mono uppercase tracking-[0.25em] text-emerald-400 block font-semibold">
                                Legal Resolution
                              </span>
                              <p className="text-sm md:text-base font-serif text-[#F2F0EA] leading-relaxed">
                                {activeCard.answer}
                              </p>
                            </div>

                            {/* Backside utility togglers */}
                            <div className="relative z-10 border-t border-[#8E8E8E]/10 pt-3">
                              <div className="text-center font-mono text-[9px] text-[#8E8E8E] uppercase tracking-wider">
                                Tap on Card to Flip Question
                              </div>
                            </div>
                          </div>

                        </div>
                      </div>

                      {/* MANUAL NAVIGATIONAL SYSTEM */}
                      <div className="flex items-center justify-between gap-3 pt-2">
                        <button
                          onClick={handlePrev}
                          className="flex items-center justify-center gap-1 p-2 bg-[#161514] border border-stone-800 hover:border-[#C5A059]/30 rounded-lg text-xs font-semibold uppercase tracking-wider text-[#E0DCCF] transition-all w-16"
                          title="Previous Inquiry"
                        >
                          <ChevronLeft className="w-4 h-4 text-[#C5A059]" />
                        </button>

                        <button
                          onClick={() => {
                            setIsFlipped(!isFlipped);
                            triggerHaptic('flip-reveal');
                          }}
                          disabled={isShuffling}
                          className="flex-1 py-2.5 bg-gradient-to-r from-[#C5A059] to-amber-600 text-black font-extrabold text-[10px] tracking-[0.15em] uppercase rounded-lg shadow-lg active:scale-98 disabled:opacity-50"
                        >
                          Reveal Answer
                        </button>

                        <button
                          onClick={handleNext}
                          className="flex items-center justify-center gap-1 p-2 bg-[#161514] border border-stone-800 hover:border-[#C5A059]/30 rounded-lg text-xs font-semibold uppercase tracking-wider text-[#E0DCCF] transition-all w-16"
                          title="Next Inquiry"
                        >
                          <ChevronRight className="w-4 h-4 text-[#C5A059]" />
                        </button>
                      </div>

                    </div>
                  )}

                  {/* --- TAB 2: ADVANCED SEARCH & BROWSE LIST --- */}
                  {activeTab === 'browse' && (
                    <div className={`flex flex-col gap-3.5 h-full ${isFullscreen ? 'max-w-3xl mx-auto w-full' : ''}`}>
                      
                      {/* Material Design styled search bar */}
                      <div className="relative">
                        <input
                          type="text"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder="Search queries, legal concepts..."
                          className="w-full pl-9 pr-9 py-2 bg-black border border-[#C5A059]/25 rounded-lg text-xs text-[#E0DCCF] focus:outline-none focus:ring-1 focus:ring-[#C5A059] placeholder:text-[#5E5B53]"
                        />
                        <Search className="absolute left-3 top-2.5 w-3.5 h-3.5 text-[#C5A059]" />
                        {searchQuery && (
                          <button
                            onClick={() => setSearchQuery('')}
                            className="absolute right-3 top-2 p-0.5 rounded-full hover:bg-stone-800 text-stone-400"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        )}
                      </div>

                      {/* Two-Column Filter Selector */}
                      <div className="grid grid-cols-2 gap-2 text-[10px]">
                        <div>
                          <label className="block text-[#8E8E8E] mb-1 font-mono uppercase tracking-widest">Theme Segment</label>
                          <select
                            value={selectedCategory}
                            onChange={(e) => setSelectedCategory(e.target.value)}
                            className="w-full py-1.5 px-2 bg-black border border-stone-800 rounded text-[10px] text-[#E0DCCF] font-semibold"
                          >
                            <option value="All">All Topics ({CATEGORIES.length})</option>
                            {CATEGORIES.map(cat => (
                              <option key={cat} value={cat}>{cat}</option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-[#8E8E8E] mb-1 font-mono uppercase tracking-widest">Jurisprudence Type</label>
                          <select
                            value={selectedDifficulty}
                            onChange={(e) => setSelectedDifficulty(e.target.value)}
                            className="w-full py-1.5 px-2 bg-black border border-stone-800 rounded text-[10px] text-[#E0DCCF] font-semibold"
                          >
                            <option value="All">All Formats ({DIFFICULTIES.length})</option>
                            {DIFFICULTIES.map(diff => (
                              <option key={diff} value={diff}>{diff}</option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {/* Results display scroll block */}
                      <div className="flex items-center justify-between text-[11px] font-mono text-[#8E8E8E] border-b border-[#C5A059]/10 pb-1 pt-1">
                        <span>Database Matches ({filteredCards.length})</span>
                        {searchQuery || selectedCategory !== 'All' || selectedDifficulty !== 'All' ? (
                          <button
                            onClick={() => {
                              setSearchQuery('');
                              setSelectedCategory('All');
                              setSelectedDifficulty('All');
                            }}
                            className="text-[#C5A059] underline hover:text-white"
                          >
                            Reset filters
                          </button>
                        ) : null}
                      </div>

                      <div className={`space-y-2 overflow-y-auto pr-1 scrollbar-none ${isFullscreen ? 'max-h-[500px] md:max-h-[calc(100vh-360px)]' : 'max-h-[340px]'}`}>
                        {filteredCards.length === 0 ? (
                          <div className="text-center py-10">
                            <HelpCircle className="w-8 h-8 text-[#C5A059]/30 mx-auto mb-2 animate-bounce" />
                            <p className="text-xs text-[#E0DCCF] font-serif">No inquiry matches found</p>
                            <p className="text-[10px] text-[#8E8E8E] mt-1">Try relaxing terms</p>
                          </div>
                        ) : (
                          filteredCards.map(card => {
                            const isActive = card.id === currentId;

                            return (
                              <div
                                key={card.id}
                                onClick={() => handleSelectCardDirectly(card.id)}
                                className={`w-full text-left p-2.5 rounded border text-xs cursor-pointer flex gap-2 items-start transition-all ${
                                  isActive
                                    ? 'bg-[#C5A059]/10 border-[#C5A059] text-white'
                                    : 'bg-black/30 border-stone-900 hover:bg-[#1A1A1C]/50'
                                }`}
                              >
                                <span className={`text-[9px] px-1 rounded font-mono font-bold shrink-0 mt-0.5 ${
                                  isActive ? 'bg-[#C5A059] text-black' : 'bg-stone-800 text-[#8E8E8E]'
                                }`}>
                                  {card.id}
                                </span>

                                <div className="flex-1 min-w-0">
                                  <span className="block text-[8px] font-mono uppercase text-[#C5A059] leading-none mb-0.5">
                                    {card.category}
                                  </span>
                                  <p className="text-[11px] leading-tight text-[#E0DCCF]/90 font-sans line-clamp-2">
                                    {card.question}
                                  </p>
                                </div>
                              </div>
                            );
                          })
                        )}
                      </div>

                    </div>
                  )}

                  {/* --- TAB 3: RANDOM DIALS & Retention Selector --- */}
                  {activeTab === 'selector' && (
                    <div className={`flex flex-col gap-4 h-full ${isFullscreen ? 'max-w-3xl mx-auto w-full justify-center md:py-8' : ''}`}>
                      
                      <div className="text-center space-y-1">
                        <h4 className="font-serif font-bold text-sm text-[#C5A059]">Analytical Random Selector</h4>
                        <p className="text-[10px] text-[#8E8E8E]">Bypass bias to trigger retainment queries</p>
                      </div>

                      {/* Mini Rotating Dial Center graphic */}
                      <div className="flex justify-center items-center py-2 relative">
                        <div className={`w-28 h-28 rounded-full border-4 border-dashed border-[#C5A059]/30 flex items-center justify-center relative ${
                          isShuffling ? 'animate-spin' : ''
                        }`}>
                          <div className="absolute inset-2 rounded-full border border-[#C5A059]/10 bg-black/40 flex items-center justify-center text-center p-3">
                            <Dices className={`w-8 h-8 text-[#C5A059]/80 ${isShuffling ? 'scale-110 text-white' : ''}`} />
                          </div>
                          
                          {/* Inner ticking pointers */}
                          <div className="absolute top-0 w-1.5 h-3 bg-amber-500 rounded-b"></div>
                          <div className="absolute bottom-0 w-1.5 h-3 bg-amber-500 rounded-t"></div>
                        </div>

                        {/* Interactive dynamic ribbon indicating target list size */}
                        <div className="absolute bottom-[-5px] bg-[#1C1A18] border border-[#C5A059]/25 text-[9px] font-mono px-2 py-0.5 rounded text-white">
                          Pool Size: {
                            randomScope === 'same-category'
                              ? FLASHCARDS.filter(c => c.category === activeCard.category).length
                              : 30
                          } Syllabus Cards
                        </div>
                      </div>

                      {/* Randomizer Range Choose tags */}
                      <div className="space-y-1.5">
                        <span className="block text-[8px] font-mono uppercase tracking-widest text-[#8E8E8E] mb-1">Select Randomizer Range</span>
                        <div className="grid grid-cols-2 gap-1.5 bg-[#080809] p-1 border border-stone-800 rounded-lg">
                          
                          <button
                            onClick={() => setRandomScope('same-category')}
                            className={`p-1.5 rounded text-left transition-all ${
                              randomScope === 'same-category'
                                ? 'bg-[#C5A059]/15 border border-[#C5A059]/30 text-[#C5A059]'
                                : 'border-transparent text-[#8E8E8E] hover:text-[#E0DCCF]'
                            }`}
                          >
                            <span className="block text-[7px] font-mono uppercase opacity-50">Themed</span>
                            <span className="text-[10px] font-bold line-clamp-1">Category</span>
                          </button>

                          <button
                            onClick={() => setRandomScope('all')}
                            className={`p-1.5 rounded text-left transition-all ${
                              randomScope === 'all'
                                ? 'bg-[#C5A059]/15 border border-[#C5A059]/30 text-[#C5A059]'
                                : 'border-transparent text-[#8E8E8E] hover:text-[#E0DCCF]'
                            }`}
                          >
                            <span className="block text-[7px] font-mono uppercase opacity-50">Absolute</span>
                            <span className="text-[10px] font-bold">Full Pool</span>
                          </button>

                        </div>
                      </div>

                      {/* BIG TRIGGER DIAL ACTION */}
                      <button
                        onClick={handleRandomSelector}
                        disabled={isShuffling}
                        className="w-full flex items-center justify-center gap-2 py-3.5 bg-gradient-to-r from-amber-600 via-[#C5A059] to-amber-500 text-black font-extrabold rounded-xl text-xs tracking-[0.16em] uppercase shadow-lg shadow-[#DF8022]/10 active:scale-98 disabled:opacity-60 cursor-pointer"
                      >
                        {isShuffling ? (
                          <>
                            <RefreshCw className="w-4.5 h-4.5 animate-spin" />
                            <span>Rotating Dial...</span>
                          </>
                        ) : (
                          <>
                            <Sparkles className="w-4 h-4" />
                            <span>Spin & Select</span>
                          </>
                        )}
                      </button>

                      {/* Brief helper card context */}
                      <div className="bg-[#141416] p-3 border border-[#C5A059]/10 rounded-lg text-[10px] text-[#8E8E8E] space-y-1">
                        <div className="font-semibold text-[#C5A059] font-serif">Selected Filter Criteria:</div>
                        <p className="leading-relaxed">
                          {randomScope === 'same-category'
                            ? `Narrows study inquiries to active theme "${activeCard.category}" to build targeted memory bonds.`
                            : "Selects cleanly from the entire collection of 30 legal debates inside the Hamidullah Muslim State compilation."
                          }
                        </p>
                      </div>

                    </div>
                  )}

                  {/* --- TAB 4: ENHANCED INSIGHTS & HISTORICAL PILLARS --- */}
                  {activeTab === 'insights' && (
                    <div className={`flex flex-col gap-3.5 text-xs text-[#A29E94] leading-relaxed overflow-y-auto scrollbar-none ${isFullscreen ? 'max-w-3xl mx-auto w-full max-h-[520px] md:max-h-[calc(100vh-320px)]' : 'max-h-[390px]'}`}>
                      
                      <div className="space-y-1">
                        <h4 className="font-serif font-bold text-sm text-[#C5A059] text-center">Historical Legal Origins</h4>
                        <p className="text-[10px] text-[#8E8E8E] text-center">Dr. Muhammad Hamidullah's Masterwork</p>
                      </div>

                      <div className="bg-black/40 border border-[#C5A059]/10 p-3 rounded-lg space-y-1">
                        <div className="text-white font-serif text-[11px] font-semibold">What is Siyar (سِيَر)?</div>
                        <p className="text-[10px] leading-relaxed text-[#8E8E8E]">
                          Siyar represents the sub-discipline of Islamic Fiqh regulating international borders, alliances, treatys, protective safe-conduct (Aman), treatment of war captives, diplomatic immunity, and correct municipal behaviors on and off active conflict parameters.
                        </p>
                      </div>

                      <div className="space-y-2">
                        <span className="text-[8px] font-mono text-white uppercase tracking-widest block border-b border-[#C5A059]/20 pb-0.5">Primary Legal Pillars</span>
                        
                        <div className="space-y-1.5 text-[10px]">
                          <div>
                            <span className="text-[#C5A059] font-bold">1. Prisoner Pathway Protections</span>
                            <p className="text-[#8E8E8E] leading-normal">
                              Captives receive compassionate provisions. For instance, the Battle of Badr established an educational treaty where prisoners earned freedom by teaching literacy.
                            </p>
                          </div>

                          <div>
                            <span className="text-[#C5A059] font-bold">2. Distinction of Citizens</span>
                            <p className="text-[#8E8E8E] leading-normal">
                              In newly annexed dominions, former subjects receive a one-year grace period block to freely settle allegiance or gain full citizen rights.
                            </p>
                          </div>

                          <div>
                            <span className="text-[#C5A059] font-bold">3. Military Field Identifications</span>
                            <p className="text-[#8E8E8E] leading-normal">
                              Commanders utilize physical symbols, vocal passwords, and unique tactical uniforms to protect alliances and prevent friendly casualties.
                            </p>
                          </div>
                        </div>
                      </div>



                    </div>
                  )}

                </div>

                {/* D. IMMERSIVE NATIVE ANDROID BOTTOM NAVBAR */}
                <div className="h-[72px] bg-[#111113] border-t border-[#8E8E8E]/10 flex items-center justify-around px-2 shrink-0 z-20">
                  
                  {/* Cards Tab button */}
                  <button 
                    onClick={() => {
                      setActiveTab('cards');
                      triggerHaptic('tab');
                    }}
                    className={`flex flex-col items-center gap-1 py-1.5 px-3 rounded-xl transition-all focus:outline-none ${
                      activeTab === 'cards' 
                        ? 'text-[#C5A059] scale-105' 
                        : 'text-[#8E8E8E] hover:text-[#E0DCCF]'
                    }`}
                  >
                    <Smartphone className="w-5 h-5" />
                    <span className="text-[9px] font-mono tracking-wider font-semibold">Cards</span>
                  </button>

                  {/* Browser Tab button */}
                  <button 
                    onClick={() => {
                      setActiveTab('browse');
                      triggerHaptic('tab');
                    }}
                    className={`flex flex-col items-center gap-1 py-1.5 px-3 rounded-xl transition-all focus:outline-none ${
                      activeTab === 'browse' 
                        ? 'text-[#C5A059] scale-105' 
                        : 'text-[#8E8E8E] hover:text-[#E0DCCF]'
                    }`}
                  >
                    <Search className="w-5 h-5" />
                    <span className="text-[9px] font-mono tracking-wider font-semibold">Search</span>
                  </button>

                  {/* Selector Tab button */}
                  <button 
                    onClick={() => {
                      setActiveTab('selector');
                      triggerHaptic('tab');
                    }}
                    className={`flex flex-col items-center gap-1 py-1.5 px-3 rounded-xl transition-all focus:outline-none ${
                      activeTab === 'selector' 
                        ? 'text-[#C5A059] scale-105' 
                        : 'text-[#8E8E8E] hover:text-[#E0DCCF]'
                    }`}
                  >
                    <Shuffle className="w-5 h-5" />
                    <span className="text-[9px] font-mono tracking-wider font-semibold">Dial</span>
                  </button>

                  {/* Insights Tab button */}
                  <button 
                    onClick={() => {
                      setActiveTab('insights');
                      triggerHaptic('tab');
                    }}
                    className={`flex flex-col items-center gap-1 py-1.5 px-3 rounded-xl transition-all focus:outline-none ${
                      activeTab === 'insights' 
                        ? 'text-[#C5A059] scale-105' 
                        : 'text-[#8E8E8E] hover:text-[#E0DCCF]'
                    }`}
                  >
                    <Compass className="w-5 h-5" />
                    <span className="text-[9px] font-mono tracking-wider font-semibold">Insights</span>
                  </button>

                </div>

                {/* Visual feedback haptic indicator overlay */}
                {hapticRipple && (
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 px-4 py-2 bg-[#C5A059] text-black font-mono font-bold text-[9px] uppercase tracking-widest rounded shadow-xl animate-ping opacity-60 z-50 pointer-events-none select-none">
                    • HAPTIC TACTILE VIBRATION •
                  </div>
                )}

              </div>

        </div>

      </section>

      {/* 3. OPTIONAL POP-UP SCHOLAR INFORMATION PANEL OVERLAY */}
      {showInfoModal && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#121213] border border-[#C5A059]/30 rounded-2xl w-full max-w-xl shadow-2xl relative overflow-hidden flex flex-col max-h-[85vh]">
            
            {/* Modal header */}
            <div className="p-5 border-b border-[#C5A059]/15 bg-[#161618] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5 text-[#C5A059]" />
                <h3 className="font-serif font-bold text-white text-lg">Historical Treatise Source</h3>
              </div>
              <button 
                onClick={() => setShowInfoModal(false)}
                className="p-1.5 text-[#8E8E8E] hover:text-white rounded-full bg-stone-900 cursor-pointer focus:outline-none"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Modal scrolling contents */}
            <div className="p-6 overflow-y-auto space-y-4 text-xs text-[#A29E94] leading-relaxed font-sans">
              <p>
                <b className="text-[#C5A059]">“Muslim Conduct of State”</b> is a foundational legal treatise on classical Islamic International Law (<i>Siyar</i>) authored by the esteemed 20th-century legal historian, jurist, and translator <b className="text-white">Dr. Muhammad Hamidullah</b> (1908–2002).
              </p>
              
              <div className="p-4 bg-stone-950/60 border border-[#C5A059]/15 rounded space-y-1.5">
                <div className="font-semibold text-[#C5A059] font-serif text-sm">Deciphering Fiqh Siyar (سِيَر)</div>
                <p className="text-[11px] text-[#8E8E8E] leading-relaxed">
                  Siyar constitutes the branches of Islamic law detailing how states, embassies, delegations, and militaries conduct affairs in peacetime and during state conflict. It lists explicit regulations preventing casualties among non-combatants, civilian properties, botanical resources, and treaties.
                </p>
              </div>

              <div className="space-y-1.5">
                <div className="font-semibold text-white">Syllabus Domains explored inside the 30 Inquiries:</div>
                <ul className="list-disc pl-5 space-y-1 text-[#8E8E8E]">
                  <li><b>Civilian Distinction:</b> Combat actions are strictly limited to active combat forces. Damage to orchards, housing, or churches is forbidden.</li>
                  <li><b>Ambassadors & Messengers:</b> Representatives receive complete safe-passage, safe-conduct, and political immunity.</li>
                  <li><b>Treaty Sincerity (Ahd):</b> Contracts and peace conditions bind state actors unconditionally, regardless of battlefield changes.</li>
                  <li><b>War Booty Ethics (Ghanimah):</b> Handled strictly under structured municipal frameworks (including terms like <i>Safiy</i>, <i>Tanfil</i>, and <i>Sarab</i>).</li>
                </ul>
              </div>

              <p className="text-[11px] text-[#8E8E8E] italic pt-3 border-t border-[#8E8E8E]/10">
                This academic training app represents cross-comparisons from the Shafi'i, Hanafi, Hanbali, and Maliki records compiled in Hamidullah's work.
              </p>
            </div>

            {/* Modal bottom action button */}
            <div className="p-4 border-t border-[#8E8E8E]/10 bg-[#151517] flex justify-end">
              <button
                onClick={() => setShowInfoModal(false)}
                className="px-6 py-2 bg-[#C5A059] hover:bg-white text-black font-bold text-xs tracking-wider uppercase rounded-lg transition-all"
              >
                Return to Companion
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
