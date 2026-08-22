import React, { useState } from 'react';
import {
  X,
  Play,
  Pause,
  Volume2,
  Maximize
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
  const [playbackSpeed, setPlaybackSpeed] = useState<string>('1.0x');

  const activeChapter = course.chapters[activeChapterIndex] || course.chapters[0];

  const handleCompleteLesson = () => {
    try {
      confetti({
        particleCount: 90,
        spread: 80,
        origin: { y: 0.6 }
      });
    } catch (e) {
      console.warn('Confetti error:', e);
    }
    if (onCompleteCourse) onCompleteCourse(course.id);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-5xl max-h-[92vh] overflow-hidden bg-slate-900 text-white rounded-3xl border border-slate-800 shadow-2xl flex flex-col">

        {/* Top Header */}
        <div className="p-4 px-6 bg-slate-900 border-b border-slate-800 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-fitPurple text-white flex items-center justify-center font-bold">
              <Play className="w-4 h-4 fill-white" />
            </div>
            <div>
              <h3 className="font-display font-bold text-base text-white">{course.title}</h3>
              <p className="text-xs text-slate-400 font-medium">
                {course.instructor} • {course.duration} ({course.modulesCount} Modules)
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Video & Main Workspace Body */}
        <div className="flex-1 overflow-y-auto grid grid-cols-1 lg:grid-cols-12 gap-0">
          {/* Left Column: Interactive Video Player */}
          <div className="lg:col-span-8 bg-black p-4 flex flex-col justify-between space-y-4 min-h-[340px]">
            <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 group">
              <img
                src={course.thumbnailUrl}
                alt={course.title}
                className="w-full h-full object-cover opacity-80"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-between p-4">
                <div className="flex justify-between items-center">
                  <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-xs font-bold text-white border border-white/10">
                    Chapter {activeChapterIndex + 1}: {activeChapter.title}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-fitPurple/80 backdrop-blur-md text-xs font-bold text-white">
                    HD 1080p
                  </span>
                </div>

                <div className="flex items-center justify-center">
                  <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="w-16 h-16 rounded-full bg-fitPurple/90 hover:bg-fitPurple text-white flex items-center justify-center shadow-2xl transition-all hover:scale-110 cursor-pointer"
                  >
                    {isPlaying ? <Pause className="w-8 h-8 fill-white" /> : <Play className="w-8 h-8 fill-white ml-1" />}
                  </button>
                </div>

                <div className="space-y-2">
                  <div className="w-full bg-white/20 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-fitPurple h-full w-2/3" />
                  </div>

                  <div className="flex items-center justify-between text-xs font-bold text-slate-300">
                    <div className="flex items-center gap-3">
                      <button onClick={() => setIsPlaying(!isPlaying)} className="hover:text-white">
                        {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                      </button>
                      <Volume2 className="w-4 h-4" />
                      <span>08:45 / {activeChapter.duration}</span>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => setPlaybackSpeed(s => s === '1.0x' ? '1.25x' : s === '1.25x' ? '1.5x' : '1.0x')}
                        className="px-2 py-0.5 rounded bg-white/10 hover:bg-white/20"
                      >
                        {playbackSpeed}
                      </button>
                      <Maximize className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <p className="text-xs text-slate-400 font-medium">
                {course.description}
              </p>
              <button
                onClick={handleCompleteLesson}
                className="px-5 py-2.5 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold text-xs shadow-lg transition-all shrink-0 cursor-pointer"
              >
                Mark Course Completed
              </button>
            </div>
          </div>

          {/* Right Column: Chapters & Tabs */}
          <div className="lg:col-span-4 bg-slate-900 border-l border-slate-800 p-4 space-y-4 flex flex-col">
            <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
              <button
                onClick={() => setActiveTab('chapters')}
                className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
                  activeTab === 'chapters' ? 'bg-fitPurple text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                Chapters
              </button>
              <button
                onClick={() => setActiveTab('quiz')}
                className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
                  activeTab === 'quiz' ? 'bg-fitPurple text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                Knowledge Check
              </button>
            </div>

            {activeTab === 'chapters' && (
              <div className="space-y-2 overflow-y-auto max-h-[350px]">
                {course.chapters.map((ch, idx) => (
                  <button
                    key={ch.id}
                    onClick={() => setActiveChapterIndex(idx)}
                    className={`w-full p-3 rounded-2xl border text-left text-xs font-semibold transition-all flex items-center justify-between cursor-pointer ${
                      activeChapterIndex === idx
                        ? 'border-fitPurple bg-purple-950/40 text-white font-bold'
                        : 'border-slate-800 bg-slate-950/40 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-slate-800 flex items-center justify-center text-[10px]">
                        {idx + 1}
                      </span>
                      <span className="truncate max-w-[180px]">{ch.title}</span>
                    </div>
                    <span className="text-[11px] opacity-70">{ch.duration}</span>
                  </button>
                ))}
              </div>
            )}

            {activeTab === 'quiz' && course.quizQuestion && (
              <div className="space-y-4 text-xs">
                <h4 className="font-bold text-sm text-white">{course.quizQuestion.question}</h4>
                <div className="space-y-2">
                  {course.quizQuestion.options.map((opt, oIdx) => (
                    <button
                      key={oIdx}
                      onClick={() => setSelectedQuizIndex(oIdx)}
                      className={`w-full p-3 rounded-2xl border text-left font-semibold transition-all cursor-pointer ${
                        selectedQuizIndex === oIdx
                          ? 'border-fitPurple bg-fitPurple/30 text-white'
                          : 'border-slate-800 bg-slate-950/40 text-slate-300'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
