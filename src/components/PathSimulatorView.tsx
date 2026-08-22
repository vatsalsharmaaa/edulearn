import React, { useState } from 'react';
import {
  Sliders,
  TrendingUp
} from 'lucide-react';
import { calculateSimulatedFinishDate } from '../engine/planner';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import type { RoadmapVersion, GoalContract } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface PathSimulatorViewProps {
  totalHours?: number;
  currentWeeklyHours?: number;
  onApplyPace?: (newWeeklyHours: number) => void;
  roadmapVersion?: RoadmapVersion;
  currentGoalContract?: GoalContract;
}

export const PathSimulatorView: React.FC<PathSimulatorViewProps> = ({
  totalHours: propTotalHours,
  currentWeeklyHours: propWeeklyHours,
  onApplyPace: _onApplyPace,
  roadmapVersion,
  currentGoalContract
}) => {
  const { language, t } = useLanguage();
  const calculatedTotalHours = propTotalHours || (roadmapVersion ? roadmapVersion.steps.reduce((acc, s) => acc + s.primaryResource.durationHours, 0) : 48);
  const initialWeeklyHours = propWeeklyHours || roadmapVersion?.weeklyHours || currentGoalContract?.weeklyHours || 8;

  const [simulatedHours, setSimulatedHours] = useState<number>(initialWeeklyHours);

  const selectedPace = calculateSimulatedFinishDate(calculatedTotalHours, simulatedHours);

  const chartData = [
    { week: 'W 0', hoursCompleted: 0, targetTotal: calculatedTotalHours },
    { week: `W ${Math.round(selectedPace.durationWeeks * 0.25)}`, hoursCompleted: Math.round(calculatedTotalHours * 0.25), targetTotal: calculatedTotalHours },
    { week: `W ${Math.round(selectedPace.durationWeeks * 0.50)}`, hoursCompleted: Math.round(calculatedTotalHours * 0.50), targetTotal: calculatedTotalHours },
    { week: `W ${Math.round(selectedPace.durationWeeks * 0.75)}`, hoursCompleted: Math.round(calculatedTotalHours * 0.75), targetTotal: calculatedTotalHours },
    { week: `W ${selectedPace.durationWeeks}`, hoursCompleted: calculatedTotalHours, targetTotal: calculatedTotalHours }
  ];

  return (
    <div className="space-y-6 sm:space-y-8 pb-20 pt-1 sm:pt-2">
      <div className="space-y-2 max-w-2xl">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800 text-amber-700 dark:text-amber-300 text-xs font-bold">
          <Sliders className="w-4 h-4 text-amber-600 dark:text-amber-400" />
          <span>{t('simulator.title', 'What-If Path Simulator')}</span>
        </div>
        <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-fitDarkText dark:text-white">
          {language === 'hi' ? 'समय सीमा और गति का सिमुलेशन करें' : language === 'mr' ? 'कालावधी आणि गतीचे सिम्युलेशन करा' : 'Simulate Timeline & Intensity'}
        </h2>
        <p className="text-xs sm:text-sm text-fitSubText dark:text-slate-400 font-medium leading-relaxed">
          {t('simulator.subtitle', 'Simulate changes in your weekly commitment or skipped topics to project your estimated completion date.')}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
        <div className="lg:col-span-6 bg-white dark:bg-slate-900 p-5 sm:p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800 fit-card-shadow space-y-5 sm:space-y-6">
          <div className="space-y-3">
            <div className="flex justify-between items-center font-bold gap-2">
              <label className="text-[11px] sm:text-xs uppercase tracking-wider text-fitSubText dark:text-slate-400">
                {t('simulator.adjustHours', 'Simulated Weekly Commitment')}
              </label>
              <span className="font-display text-xl sm:text-2xl text-fitPurple dark:text-purple-300 shrink-0">
                {simulatedHours} {t('common.hrsWeek', 'hrs/week')}
              </span>
            </div>

            <input
              type="range"
              min={2}
              max={30}
              step={1}
              value={simulatedHours}
              onChange={(e) => setSimulatedHours(Number(e.target.value))}
              className="w-full accent-fitPurple h-3 bg-slate-200 dark:bg-slate-800 rounded-lg cursor-pointer"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 pt-3 border-t border-slate-100 dark:border-slate-800">
            <div className="bg-purple-50 dark:bg-purple-950/40 p-4 rounded-2xl border border-purple-100 dark:border-purple-900/40 space-y-1">
              <span className="text-[10px] sm:text-[11px] font-bold text-fitSubText dark:text-slate-400 uppercase">
                {t('simulator.projectedTimeline', 'Projected Timeline')}
              </span>
              <p className="font-display text-xl sm:text-2xl font-extrabold text-fitPurple dark:text-purple-300">
                {selectedPace.durationWeeks} {t('common.weeks', 'Weeks')}
              </p>
            </div>

            <div className="bg-emerald-50 dark:bg-emerald-950/40 p-4 rounded-2xl border border-emerald-100 dark:border-emerald-900/40 space-y-1">
              <span className="text-[10px] sm:text-[11px] font-bold text-emerald-800 dark:text-emerald-300 uppercase">
                {t('simulator.estimatedCompletion', 'Completion Date')}
              </span>
              <p className="font-display text-base sm:text-lg font-extrabold text-emerald-700 dark:text-emerald-300 truncate">
                {selectedPace.finishDate}
              </p>
            </div>
          </div>
        </div>

        {/* Burn-Up Chart */}
        <div className="lg:col-span-6 bg-white dark:bg-slate-900 p-5 sm:p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800 fit-card-shadow space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display font-bold text-base sm:text-lg text-fitDarkText dark:text-white flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-fitPurple dark:text-indigo-400" />
              <span>Simulated Velocity</span>
            </h3>
            <span className="text-xs font-bold text-fitSubText dark:text-slate-400 shrink-0">Total: {calculatedTotalHours} Hours</span>
          </div>

          <div className="h-56 sm:h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.1} />
                <XAxis dataKey="week" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={11} />
                <Tooltip />
                <Area type="monotone" dataKey="hoursCompleted" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.2} strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
