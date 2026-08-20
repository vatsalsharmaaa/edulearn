import React, { useState } from 'react';
import {
  X,
  Play,
  Pause,
  Volume2,
  Maximize,
  CheckCircle2,
  BookOpen,
  HelpCircle,
  Sparkles,
  Award
} from 'lucide-react';
import confetti from 'canvas-confetti';

export interface VideoCourseInfo {
  id: string;
  title: string;
  category: string;
  duration: string;
  modulesCount: number;
  instructor: string;
  videoUrl?: string;
  thumbnailUrl: string;
  description: string;
  chapters: {
    id: string;
    title: string;
    duration: string;
    isCompleted: boolean;
  }[];
  quizQuestion?: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
}

interface CourseVideoModalProps {
  course: VideoCourseInfo | null;
  onClose: () => void;
  onCompleteCourse?: (courseId: string) => void;
}

export const CourseVideoModal: React.FC<CourseVideoModalProps> = ({
  course,
  onClose,
  onCompleteCourse
}) => {
  if (!course) return null;

  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<'chapters' | 'quiz' | 'notes'>('chapters');
  const [activeChapterIndex, setActiveChapterIndex] = useState<number>(0);
  const [selectedQuizIndex, setSelectedQuizIndex] = useState<number | null>(null);
  const [isQuizSubmitted, setIsQuizSubmitted] = useState<boolean>(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<string>('1.0x');

  const activeChapter = course.chapters[activeChapterIndex] || course.chapters[0];

  const handleQuizSubmit = () => {
    if (selectedQuizIndex === null) return;
    setIsQuizSubmitted(true);
    if (course.quizQuestion && selectedQuizIndex === course.quizQuestion.correctIndex) {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
      if (onCompleteCourse) onCompleteCourse(course.id);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/70 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto bg-white rounded-4xl border border-slate-100 shadow-2xl space-y-0 text-fitDarkText flex flex-col">

        {/* Modal Header */}
        <div className="p-5 sm:px-8 border-b border-slate-100 flex items-center justify-between bg-slate-50/80 rounded-t-4xl">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-fitPurple text-white flex items-center justify-center font-bold text-sm shadow-md">
              <Play className="w-5 h-5 fill-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-purple-100 text-fitPurple rounded-full">
                  {course.category}
                </span>
                <span className="text-xs text-fitSubText font-medium">{course.instructor}</span>
              </div>
              <h3 className="font-display font-extrabold text-xl text-fitDarkText">{course.title}</h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2.5 rounded-full bg-slate-200/60 text-slate-500 hover:text-slate-800 transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Video & Interactive Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 flex-1">

          {/* Left Column: Interactive Video Player */}
          <div className="lg:col-span-8 p-6 space-y-4 bg-slate-950 text-white flex flex-col justify-between relative overflow-hidden min-h-[360px] sm:min-h-[420px]">
            <div className="relative flex-1 flex flex-col items-center justify-center rounded-2xl overflow-hidden group bg-slate-900 border border-slate-800">
              <img
                src={course.thumbnailUrl}
                alt={course.title}
                className={`w-full h-full object-cover transition-all duration-700 ${isPlaying ? 'opacity-80 scale-105' : 'opacity-40'}`}
              />

              <div className="absolute top-4 left-4 z-10 flex items-center gap-2 bg-slate-900/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-slate-700/80 text-xs font-bold">
                <Sparkles className="w-3.5 h-3.5 text-fitCoral" />
                <span>Chapter {activeChapterIndex + 1}: {activeChapter.title}</span>
              </div>

              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="absolute z-20 w-16 h-16 rounded-full bg-fitPurple text-white flex items-center justify-center shadow-xl shadow-fitPurple/50 hover:scale-110 transition-transform"
              >
                {isPlaying ? <Pause className="w-7 h-7 fill-white" /> : <Play className="w-7 h-7 fill-white ml-1" />}
              </button>

              <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-slate-950 via-slate-900/90 to-transparent space-y-2 z-10">
                <div className="w-full bg-slate-700/80 h-1.5 rounded-full overflow-hidden cursor-pointer group-hover:h-2 transition-all">
                  <div className="bg-fitPurple h-full w-2/3 rounded-full relative">
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-white shadow-md" />
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs font-semibold text-slate-300">
                  <div className="flex items-center gap-3">
                    <button onClick={() => setIsPlaying(!isPlaying)} className="hover:text-white">
                      {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    </button>
                    <div className="flex items-center gap-1 hover:text-white">
                      <Volume2 className="w-4 h-4" />
                    </div>
                    <span className="font-mono text-[11px]">14:20 / {course.duration}</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => {
                        const speeds = ['1.0x', '1.25x', '1.5x', '2.0x'];
                        const nextIdx = (speeds.indexOf(playbackSpeed) + 1) % speeds.length;
                        setPlaybackSpeed(speeds[nextIdx]);
                      }}
                      className="px-2 py-0.5 rounded bg-slate-800 text-[11px] font-mono hover:bg-slate-700 text-fitCoral font-bold"
                    >
                      {playbackSpeed}
                    </button>
                    <button className="hover:text-white">
                      <Maximize className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-slate-400 font-medium pt-1">
              <span>Course Progress: {Math.round(((activeChapterIndex + 1) / course.chapters.length) * 100)}%</span>
              <span className="text-emerald-400 font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> EduLearn Verified HD Lesson
              </span>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-4 p-6 bg-slate-50 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-slate-200/80 space-y-4">
            <div className="space-y-4">

              <div className="flex items-center gap-1 bg-slate-200/70 p-1 rounded-2xl text-xs font-bold">
                <button
                  onClick={() => setActiveTab('chapters')}
                  className={`flex-1 py-2 rounded-xl text-center transition-all ${
                    activeTab === 'chapters' ? 'bg-white text-fitPurple shadow-sm' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Lessons ({course.chapters.length})
                </button>
                <button
                  onClick={() => setActiveTab('quiz')}
                  className={`flex-1 py-2 rounded-xl text-center transition-all ${
                    activeTab === 'quiz' ? 'bg-white text-fitPurple shadow-sm' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Quiz Check
                </button>
                <button
                  onClick={() => setActiveTab('notes')}
                  className={`flex-1 py-2 rounded-xl text-center transition-all ${
                    activeTab === 'notes' ? 'bg-white text-fitPurple shadow-sm' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Notes
                </button>
              </div>

              {activeTab === 'chapters' && (
                <div className="space-y-2 max-h-[320px] overflow-y-auto pr-1">
                  {course.chapters.map((chap, idx) => {
                    const isActive = idx === activeChapterIndex;

                    return (
                      <div
                        key={chap.id}
                        onClick={() => setActiveChapterIndex(idx)}
                        className={`p-3.5 rounded-2xl border cursor-pointer transition-all flex items-center justify-between gap-3 ${
                          isActive
                            ? 'bg-fitPurple text-white border-fitPurple shadow-md'
                            : 'bg-white border-slate-200/80 text-fitDarkText hover:bg-purple-50/50'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                            isActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-fitPurple'
                          }`}>
                            {idx + 1}
                          </div>
                          <div>
                            <h5 className="font-bold text-xs leading-tight">{chap.title}</h5>
                            <span className={`text-[10px] font-mono ${isActive ? 'text-white/80' : 'text-fitSubText'}`}>
                              {chap.duration}
                            </span>
                          </div>
                        </div>

                        {idx < activeChapterIndex ? (
                          <CheckCircle2 className={`w-4 h-4 ${isActive ? 'text-white' : 'text-emerald-500'}`} />
                        ) : (
                          <Play className={`w-3.5 h-3.5 ${isActive ? 'fill-white text-white' : 'text-slate-400'}`} />
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              {activeTab === 'quiz' && course.quizQuestion && (
                <div className="space-y-4 bg-white p-4 rounded-2xl border border-slate-200/80">
                  <div className="space-y-1">
                    <span className="text-[10px] font-extrabold uppercase text-fitPurple flex items-center gap-1">
                      <HelpCircle className="w-3.5 h-3.5" /> Concept Check
                    </span>
                    <h5 className="font-bold text-xs text-fitDarkText leading-snug">
                      {course.quizQuestion.question}
                    </h5>
                  </div>

                  <div className="space-y-2">
                    {course.quizQuestion.options.map((opt, idx) => {
                      const isSelected = selectedQuizIndex === idx;
                      let btnStyle = 'bg-slate-50 border-slate-200 text-fitDarkText hover:bg-slate-100';

                      if (isQuizSubmitted) {
                        if (idx === course.quizQuestion?.correctIndex) {
                          btnStyle = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-bold';
                        } else if (isSelected) {
                          btnStyle = 'bg-red-50 border-red-400 text-red-900 font-bold';
                        }
                      } else if (isSelected) {
                        btnStyle = 'bg-purple-50 border-fitPurple text-fitPurple font-bold';
                      }

                      return (
                        <button
                          key={idx}
                          onClick={() => !isQuizSubmitted && setSelectedQuizIndex(idx)}
                          className={`w-full text-left p-3 rounded-xl border text-xs transition-all ${btnStyle}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>

                  {!isQuizSubmitted ? (
                    <button
                      onClick={handleQuizSubmit}
                      disabled={selectedQuizIndex === null}
                      className="w-full py-2.5 rounded-xl font-bold text-xs text-white bg-fitPurple hover:bg-fitPurpleDark transition-all disabled:opacity-50"
                    >
                      Submit Answer
                    </button>
                  ) : (
                    <div className="p-3 bg-indigo-50 border border-indigo-100 rounded-xl text-xs space-y-1">
                      <span className="font-bold text-fitPurple block">Explanation:</span>
                      <p className="text-fitDarkText">{course.quizQuestion.explanation}</p>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'notes' && (
                <div className="space-y-3 bg-white p-4 rounded-2xl border border-slate-200/80 text-xs">
                  <h5 className="font-bold text-fitDarkText flex items-center gap-1.5">
                    <BookOpen className="w-4 h-4 text-fitPurple" /> Key Takeaways
                  </h5>
                  <ul className="space-y-2 text-fitSubText list-disc pl-4 leading-relaxed font-medium">
                    <li>Object-Oriented Programming models real-world concepts into state (fields) and behavior (methods).</li>
                    <li>Encapsulation prevents illegal mutations by keeping data private and providing controlled getters/setters.</li>
                    <li>Polymorphism lets child classes override base implementations while adhering to unified contracts.</li>
                  </ul>
                </div>
              )}

            </div>

            <div className="pt-2">
              <button
                onClick={() => {
                  if (onCompleteCourse) onCompleteCourse(course.id);
                  onClose();
                }}
                className="w-full py-3 rounded-2xl font-extrabold text-xs text-white bg-fitPurple hover:bg-fitPurpleDark fit-purple-glow transition-all flex items-center justify-center gap-2"
              >
                <Award className="w-4 h-4 text-amber-300" />
                <span>Mark Lesson Complete & Claim Passport Badge</span>
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
