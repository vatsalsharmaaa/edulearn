import React, { useState, useEffect } from 'react';
import {
  Trophy,
  Clock,
  CheckCircle2,
  ExternalLink,
  Flame,
  ArrowRight,
  BookOpen,
  Star,
  Users
} from 'lucide-react';
import type { SundayRegistration, SundayLeaderboardEntry, LearnerProfile } from '../types';
import { GENUINE_COURSES, SUNDAY_QUIZ_QUESTIONS, SUNDAY_LEADERBOARD_INITIAL } from '../data/mockData';
import { SundayRegisterModal } from './SundayRegisterModal';
import { useLanguage } from '../context/LanguageContext';

interface SundayArenaViewProps {
  userProfile: LearnerProfile | null;
  registration: SundayRegistration | null;
  onSaveRegistration: (reg: SundayRegistration) => void;
  onOpenAuth: () => void;
}

export const SundayArenaView: React.FC<SundayArenaViewProps> = ({
  userProfile,
  registration,
  onSaveRegistration,
  onOpenAuth: _onOpenAuth
}) => {
  const { language: _language, t } = useLanguage();
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);

  // Live Countdown Clock to Next Sunday 10:00 AM IST
  const getNextSunday = () => {
    const now = new Date();
    const result = new Date(now);
    const day = now.getDay();
    const diff = (7 - day) % 7; // days until next Sunday
    result.setDate(now.getDate() + (diff === 0 ? 7 : diff));
    result.setHours(10, 0, 0, 0);
    return result;
  };

  const [targetDate] = useState<Date>(getNextSunday());
  const [timeLeft, setTimeLeft] = useState<{ days: number; hours: number; minutes: number; seconds: number }>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date();
      const diff = targetDate.getTime() - now.getTime();
      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);
      setTimeLeft({ days, hours, minutes, seconds });
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  // Quiz Engine State
  const [isQuizActive, setIsQuizActive] = useState(false);
  const [quizTimeSeconds, setQuizTimeSeconds] = useState(600); // 10 minutes timer
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, number>>({});
  const [isQuizCompleted, setIsQuizCompleted] = useState(false);
  const [finalScore, setFinalScore] = useState<{ pct: number; timeSec: number; xp: number } | null>(null);

  // Leaderboard State
  const [leaderboard, setLeaderboard] = useState<SundayLeaderboardEntry[]>(() => {
    try {
      const saved = localStorage.getItem('edulearn_sunday_leaderboard');
      return saved ? JSON.parse(saved) : SUNDAY_LEADERBOARD_INITIAL;
    } catch (e) {
      return SUNDAY_LEADERBOARD_INITIAL;
    }
  });

  // Timed Quiz Countdown
  useEffect(() => {
    let timer: any;
    if (isQuizActive && quizTimeSeconds > 0 && !isQuizCompleted) {
      timer = setInterval(() => {
        setQuizTimeSeconds(prev => {
          if (prev <= 1) {
            handleCompleteQuiz();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isQuizActive, quizTimeSeconds, isQuizCompleted]);

  const questions = SUNDAY_QUIZ_QUESTIONS;
  const currentQ = questions[currentQIndex];

  const handleStartQuiz = () => {
    setIsQuizActive(true);
    setQuizTimeSeconds(600);
    setCurrentQIndex(0);
    setUserAnswers({});
    setIsQuizCompleted(false);
    setFinalScore(null);
  };

  const handleSelectAnswer = (optIndex: number) => {
    if (userAnswers[currentQ.id] !== undefined) return;
    setUserAnswers(prev => ({ ...prev, [currentQ.id]: optIndex }));
  };

  const handleCompleteQuiz = () => {
    let correct = 0;
    questions.forEach(q => {
      if (userAnswers[q.id] === q.correctAnswerIndex) correct++;
    });
    const pct = Math.round((correct / questions.length) * 100);
    const timeSpentSec = 600 - quizTimeSeconds;
    const xp = Math.round((pct * 10) + (100 - Math.min(timeSpentSec, 100)));

    const result = { pct, timeSec: timeSpentSec, xp };
    setFinalScore(result);
    setIsQuizCompleted(true);
    setIsQuizActive(false);

    // Insert user into Leaderboard
    const userName = registration?.userName || userProfile?.name || 'Jerome';
    const collegeName = registration?.collegeName || userProfile?.college || 'University Scholar';

    const newEntry: SundayLeaderboardEntry = {
      rank: 0,
      name: userName,
      college: collegeName,
      track: registration?.registeredTrack === 'uiux-track' ? 'UI/UX & Product Design' : 'Software Engineering OOPS',
      scorePercentage: pct,
      timeTakenSeconds: timeSpentSec,
      xpEarned: xp,
      avatarEmoji: '⚡',
      isCurrentUser: true
    };

    setLeaderboard(prev => {
      const filtered = prev.filter(e => !e.isCurrentUser);
      const updated = [...filtered, newEntry].sort((a, b) => {
        if (b.scorePercentage !== a.scorePercentage) return b.scorePercentage - a.scorePercentage;
        return a.timeTakenSeconds - b.timeTakenSeconds;
      });
      // Re-rank
      const reRanked = updated.map((item, idx) => ({ ...item, rank: idx + 1 }));
      try {
        localStorage.setItem('edulearn_sunday_leaderboard', JSON.stringify(reRanked));
      } catch (e) {
        console.warn('Error saving leaderboard:', e);
      }
      return reRanked;
    });
  };

  const formatTimer = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const remainingSec = sec % 60;
    return `${mins.toString().padStart(2, '0')}:${remainingSec.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-8 sm:space-y-10 pb-20 pt-1 sm:pt-2">

      {/* Hero Banner with Live Countdown Clock */}
      <section className="bg-gradient-to-r from-slate-900 via-indigo-950 to-purple-950 rounded-3xl p-5 sm:p-10 text-white border border-indigo-900/60 shadow-2xl space-y-6 sm:space-y-8 relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-extrabold uppercase tracking-wider">
              <Flame className="w-4 h-4 text-amber-400 animate-pulse" />
              <span>{t('sundayArena.title', 'Sunday Weekly Quiz Challenge & Sprint Arena')}</span>
            </div>

            <h1 className="font-display font-extrabold text-2xl sm:text-4xl leading-tight">
              Every Sunday National Sprint <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-purple-300 to-indigo-300">
                10-Minute Timed Quiz & Live Leaderboard
              </span>
            </h1>

            <p className="text-xs sm:text-sm text-slate-300 font-medium leading-relaxed max-w-xl">
              {t('sundayArena.subtitle', 'Weekly National Competition held every Sunday at 10:00 AM. Register your seat, solve real-time track questions under a 10-minute timer, and climb the live Sunday Leaderboard!')}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              {!registration?.isRegistered ? (
                <button
                  onClick={() => setIsRegisterModalOpen(true)}
                  className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs sm:text-sm shadow-xl shadow-amber-500/20 transition-all cursor-pointer group"
                >
                  <Trophy className="w-4 h-4" />
                  <span>{t('sundayArena.registerBtn', 'Register for Sunday Challenge')}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              ) : (
                <div className="flex items-center gap-3 bg-emerald-500/20 border border-emerald-500/40 px-4 py-2.5 rounded-2xl">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  <div>
                    <span className="text-xs font-extrabold text-emerald-300 block">
                      {t('sundayArena.registeredBadge', 'Reserved Seat Registered for Upcoming Sunday')}
                    </span>
                    <span className="text-[11px] text-slate-300 font-mono">
                      Ticket #{registration.ticketId} • Track: {registration.registeredTrack}
                    </span>
                  </div>
                </div>
              )}

              <button
                onClick={handleStartQuiz}
                disabled={isQuizActive}
                className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-fitPurple hover:bg-purple-600 text-white font-extrabold text-xs sm:text-sm shadow-xl shadow-purple-500/30 transition-all cursor-pointer disabled:opacity-50"
              >
                <Clock className="w-4 h-4" />
                <span>{t('sundayArena.startQuiz', 'Start Live Sunday Timed Challenge')}</span>
              </button>
            </div>
          </div>

          {/* Live Countdown Timer Clock Box */}
          <div className="bg-white/10 backdrop-blur-md p-5 sm:p-6 rounded-3xl border border-white/20 text-center space-y-3 shrink-0 w-full md:w-72">
            <div className="flex items-center justify-center gap-2 text-amber-300 font-extrabold text-xs uppercase tracking-wider">
              <Clock className="w-4 h-4 animate-spin" />
              <span>{t('sundayArena.countdownTitle', 'Next Sunday Sprint Live In:')}</span>
            </div>

            <div className="grid grid-cols-4 gap-2 pt-1">
              <div className="bg-slate-900/80 p-2 sm:p-3 rounded-2xl border border-white/10">
                <span className="font-display font-extrabold text-xl sm:text-2xl text-amber-400 block">{timeLeft.days}</span>
                <span className="text-[9px] uppercase font-bold text-slate-400">Days</span>
              </div>
              <div className="bg-slate-900/80 p-2 sm:p-3 rounded-2xl border border-white/10">
                <span className="font-display font-extrabold text-xl sm:text-2xl text-amber-400 block">{timeLeft.hours}</span>
                <span className="text-[9px] uppercase font-bold text-slate-400">Hrs</span>
              </div>
              <div className="bg-slate-900/80 p-2 sm:p-3 rounded-2xl border border-white/10">
                <span className="font-display font-extrabold text-xl sm:text-2xl text-amber-400 block">{timeLeft.minutes}</span>
                <span className="text-[9px] uppercase font-bold text-slate-400">Mins</span>
              </div>
              <div className="bg-slate-900/80 p-2 sm:p-3 rounded-2xl border border-white/10">
                <span className="font-display font-extrabold text-xl sm:text-2xl text-amber-400 block">{timeLeft.seconds}</span>
                <span className="text-[9px] uppercase font-bold text-slate-400">Secs</span>
              </div>
            </div>

            <p className="text-[10px] text-indigo-200 font-medium pt-1">
              Contest Window: Sunday 10:00 AM – 10:15 AM IST
            </p>
          </div>
        </div>
      </section>

      {/* Active Timed Quiz Arena Engine */}
      {isQuizActive && currentQ && (
        <section className="bg-white dark:bg-slate-900 p-5 sm:p-8 rounded-3xl border-2 border-fitPurple shadow-2xl space-y-6 animate-popIn">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 bg-purple-100 dark:bg-purple-950/60 text-fitPurple dark:text-purple-300 rounded-full font-extrabold text-xs">
                Sunday Sprint • Q{currentQIndex + 1} of {questions.length}
              </span>
              <span className="text-xs font-bold px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300">
                {currentQ.difficulty}
              </span>
            </div>

            {/* Timed Counter Bar */}
            <div className="flex items-center gap-2 bg-slate-900 text-amber-400 px-4 py-2 rounded-2xl font-mono font-extrabold text-lg shadow-md">
              <Clock className="w-5 h-5 text-amber-400 animate-pulse" />
              <span>{formatTimer(quizTimeSeconds)}</span>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-display font-extrabold text-base sm:text-xl text-fitDarkText dark:text-white leading-snug">
              {currentQ.question}
            </h3>

            {currentQ.codeSnippet && (
              <pre className="bg-slate-900 text-slate-100 p-4 rounded-2xl text-xs font-mono overflow-x-auto border border-slate-800">
                <code>{currentQ.codeSnippet}</code>
              </pre>
            )}

            <div className="space-y-3 pt-2">
              {currentQ.options.map((opt, idx) => {
                const isSelected = userAnswers[currentQ.id] === idx;
                return (
                  <button
                    key={idx}
                    onClick={() => handleSelectAnswer(idx)}
                    className={`w-full text-left p-4 rounded-2xl text-xs sm:text-sm font-bold border transition-all flex items-center justify-between cursor-pointer ${
                      isSelected
                        ? 'bg-fitPurple text-white border-fitPurple shadow-md'
                        : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-fitDarkText dark:text-white hover:border-purple-300'
                    }`}
                  >
                    <span>{opt}</span>
                    {isSelected && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-800">
            <button
              onClick={() => setCurrentQIndex(prev => Math.max(0, prev - 1))}
              disabled={currentQIndex === 0}
              className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold disabled:opacity-40"
            >
              Previous
            </button>

            {currentQIndex < questions.length - 1 ? (
              <button
                onClick={() => setCurrentQIndex(prev => prev + 1)}
                className="px-6 py-2.5 rounded-xl bg-fitPurple text-white text-xs font-extrabold shadow-md hover:bg-purple-600 cursor-pointer"
              >
                Next Question
              </button>
            ) : (
              <button
                onClick={handleCompleteQuiz}
                className="px-6 py-2.5 rounded-xl bg-emerald-500 text-white text-xs font-extrabold shadow-md hover:bg-emerald-600 cursor-pointer"
              >
                Submit Contest Answers
              </button>
            )}
          </div>
        </section>
      )}

      {/* Quiz Completion Summary */}
      {isQuizCompleted && finalScore && (
        <div className="bg-emerald-50 dark:bg-emerald-950/40 p-6 sm:p-8 rounded-3xl border border-emerald-200 dark:border-emerald-800 text-center space-y-4 animate-popIn">
          <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500 text-white flex items-center justify-center font-extrabold text-2xl shadow-lg">
            🏆
          </div>
          <h3 className="font-display font-extrabold text-2xl text-emerald-950 dark:text-emerald-200">
            Sunday Sprint Submitted Successfully!
          </h3>
          <div className="flex justify-center items-center gap-6 text-sm font-bold text-emerald-900 dark:text-emerald-300">
            <div>Score: <strong className="text-xl text-fitPurple">{finalScore.pct}%</strong></div>
            <div>Time Taken: <strong className="text-xl text-fitPurple">{finalScore.timeSec}s</strong></div>
            <div>XP Earned: <strong className="text-xl text-amber-500">+{finalScore.xp} XP</strong></div>
          </div>
          <p className="text-xs text-emerald-800 dark:text-emerald-400 font-medium">
            Your results have been posted to the National Sunday Leaderboard below!
          </p>
        </div>
      )}

      {/* Sunday Leaderboard Section */}
      <section className="space-y-6">
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
          <div>
            <div className="flex items-center gap-2">
              <Trophy className="w-6 h-6 text-amber-500" />
              <h2 className="font-display font-extrabold text-xl text-fitDarkText dark:text-white">
                {t('sundayArena.leaderboardTitle', 'Sunday National Leaderboard Rankings')}
              </h2>
            </div>
            <p className="text-xs text-fitSubText dark:text-slate-400 font-medium">
              Live national student rankings for Sunday Sprint #42
            </p>
          </div>
          <span className="px-3 py-1 bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 text-xs font-bold rounded-full">
            Live Verified Rankings
          </span>
        </div>

        {/* Podium Top 3 Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {leaderboard.slice(0, 3).map((item) => (
            <div
              key={item.rank}
              className={`p-5 rounded-3xl border-2 text-center space-y-3 relative overflow-hidden fit-card-hover ${
                item.rank === 1
                  ? 'border-amber-400 bg-gradient-to-b from-amber-50 to-white dark:from-amber-950/40 dark:to-slate-900 shadow-xl'
                  : item.rank === 2
                  ? 'border-slate-300 bg-gradient-to-b from-slate-100 to-white dark:from-slate-800 dark:to-slate-900 shadow-lg'
                  : 'border-amber-600/40 bg-gradient-to-b from-amber-900/10 to-white dark:to-slate-900 shadow-md'
              }`}
            >
              <div className="w-12 h-12 mx-auto rounded-2xl bg-white dark:bg-slate-800 shadow-md flex items-center justify-center font-extrabold text-2xl">
                {item.rank === 1 ? '🥇' : item.rank === 2 ? '🥈' : '🥉'}
              </div>

              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                  Rank #{item.rank}
                </span>
                <h4 className="font-extrabold text-base text-fitDarkText dark:text-white mt-1.5">{item.name}</h4>
                <p className="text-xs text-fitSubText dark:text-slate-400 font-semibold">{item.college}</p>
              </div>

              <div className="pt-2 border-t border-slate-200/80 dark:border-slate-800 flex justify-around text-xs font-bold">
                <div>
                  <span className="block opacity-70 text-[9px] uppercase">Score</span>
                  <span className="text-fitPurple dark:text-indigo-400 text-sm">{item.scorePercentage}%</span>
                </div>
                <div>
                  <span className="block opacity-70 text-[9px] uppercase">Speed</span>
                  <span className="text-slate-700 dark:text-slate-300 text-sm">{item.timeTakenSeconds}s</span>
                </div>
                <div>
                  <span className="block opacity-70 text-[9px] uppercase">XP</span>
                  <span className="text-amber-500 text-sm">+{item.xpEarned}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Full Leaderboard Table */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 overflow-hidden fit-card-shadow">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800/80 text-fitSubText dark:text-slate-400 font-extrabold uppercase tracking-wider border-b border-slate-200 dark:border-slate-800">
                  <th className="py-3.5 px-4 text-center">Rank</th>
                  <th className="py-3.5 px-4">Learner</th>
                  <th className="py-3.5 px-4">University / College</th>
                  <th className="py-3.5 px-4">Contest Track</th>
                  <th className="py-3.5 px-4 text-center">Score</th>
                  <th className="py-3.5 px-4 text-center">Speed</th>
                  <th className="py-3.5 px-4 text-right">XP Earned</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-semibold">
                {leaderboard.map((row) => (
                  <tr
                    key={row.rank}
                    className={`transition-colors ${
                      row.isCurrentUser
                        ? 'bg-purple-50 dark:bg-purple-950/60 font-extrabold text-fitPurple dark:text-purple-300'
                        : 'hover:bg-slate-50 dark:hover:bg-slate-800/50 text-fitDarkText dark:text-slate-200'
                    }`}
                  >
                    <td className="py-3.5 px-4 text-center font-extrabold">
                      {row.rank === 1 ? '🥇 1' : row.rank === 2 ? '🥈 2' : row.rank === 3 ? '🥉 3' : `#${row.rank}`}
                    </td>
                    <td className="py-3.5 px-4 flex items-center gap-2">
                      <span className="text-base">{row.avatarEmoji}</span>
                      <span>{row.name}</span>
                      {row.isCurrentUser && (
                        <span className="px-2 py-0.5 text-[9px] bg-fitPurple text-white rounded-full">YOU</span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-slate-500 dark:text-slate-400">{row.college}</td>
                    <td className="py-3.5 px-4">{row.track}</td>
                    <td className="py-3.5 px-4 text-center font-bold text-emerald-600 dark:text-emerald-400">{row.scorePercentage}%</td>
                    <td className="py-3.5 px-4 text-center font-mono">{row.timeTakenSeconds}s</td>
                    <td className="py-3.5 px-4 text-right font-extrabold text-amber-500">+{row.xpEarned} XP</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Real-Time Structured Genuine Courses Section */}
      <section className="space-y-6 pt-4">
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
          <div>
            <div className="flex items-center gap-2">
              <BookOpen className="w-6 h-6 text-fitPurple dark:text-purple-400" />
              <h2 className="font-display font-extrabold text-xl text-fitDarkText dark:text-white">
                Verified Genuine University & Professional Courses
              </h2>
            </div>
            <p className="text-xs text-fitSubText dark:text-slate-400 font-medium">
              Curated official courses from Harvard CS50, MIT OpenCourseWare, Stanford, Google, and Meta.
            </p>
          </div>
          <span className="px-3 py-1 bg-purple-100 dark:bg-purple-950/60 text-fitPurple dark:text-purple-300 text-xs font-bold rounded-full">
            Official Curriculum Data
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {GENUINE_COURSES.map((course) => (
            <div
              key={course.id}
              className="bg-white dark:bg-slate-900 rounded-3xl p-5 sm:p-6 border border-slate-200/80 dark:border-slate-800 fit-card-hover space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 bg-purple-50 dark:bg-purple-950/60 text-fitPurple dark:text-purple-300 text-[10px] font-extrabold rounded-full">
                    {course.institution}
                  </span>
                  <div className="flex items-center gap-1 text-xs font-extrabold text-amber-500">
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                    <span>{course.rating}</span>
                  </div>
                </div>

                <h3 className="font-display font-extrabold text-base text-fitDarkText dark:text-white leading-snug">
                  {course.title}
                </h3>

                <p className="text-xs text-fitSubText dark:text-slate-400 font-medium line-clamp-3">
                  {course.description}
                </p>

                <div className="flex items-center gap-3 text-xs font-bold text-slate-500 dark:text-slate-400 pt-1">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-fitPurple" /> {course.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-emerald-500" /> {course.studentsEnrolled}
                  </span>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
                <a
                  href={course.url}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-2.5 px-4 rounded-xl bg-fitPurple hover:bg-purple-600 text-white font-extrabold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <span>Access Course Syllabus & Official Portal</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Sunday Register Modal */}
      <SundayRegisterModal
        isOpen={isRegisterModalOpen}
        onClose={() => setIsRegisterModalOpen(false)}
        userProfile={userProfile}
        registration={registration}
        onSaveRegistration={onSaveRegistration}
      />
    </div>
  );
};
