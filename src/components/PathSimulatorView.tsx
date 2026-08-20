import React, { useState } from 'react';
import {
  Sliders,
  TrendingUp,
  Sparkles
} from 'lucide-react';
import { calculateSimulatedFinishDate } from '../engine/planner';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

interface PathSimulatorViewProps {
  totalHours: number;
  currentWeeklyHours: number;
  onApplyPace: (newWeeklyHours: number) => void;
}

export const PathSimulatorView: React.FC<PathSimulatorViewProps> = ({
  totalHours,
  currentWeeklyHours,
  onApplyPace
}) => {
  const [simulatedHours, setSimulatedHours] = useState<number>(currentWeeklyHours);

  const lightPace = calculateSimulatedFinishDate(totalHours, 4);
  const recommendedPace = calculateSimulatedFinishDate(totalHours, 8);
  const acceleratedPace = calculateSimulatedFinishDate(totalHours, 16);
  const selectedPace = calculateSimulatedFinishDate(totalHours, simulatedHours);

  const chartData = [
    { week: 'Week 0', hoursCompleted: 0, targetTotal: totalHours },
    { week: `Week ${Math.round(selectedPace.durationWeeks * 0.25)}`, hoursCompleted: Math.round(totalHours * 0.25), targetTotal: totalHours },
    { week: `Week ${Math.round(selectedPace.durationWeeks * 0.50)}`, hoursCompleted: Math.round(totalHours * 0.50), targetTotal: totalHours },
    { week: `Week ${Math.round(selectedPace.durationWeeks * 0.75)}`, hoursCompleted: Math.round(totalHours * 0.75), targetTotal: totalHours },
    { week: `Week ${selectedPace.durationWeeks}`, hoursCompleted: totalHours, targetTotal: totalHours }
  ];

  return (
    <div className="space-y-8 pb-20 pt-2">
      <div className="space-y-2 max-w-2xl">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-xs font-bold">
          <Sliders className="w-4 h-4 text-amber-600" />
          Interactive Path Simulator
        </div>
        <h2 className="font-display font-extrabold text-3xl text-fitDarkText">Simulate Timeline & Intensity</h2>
        <p className="text-sm text-fitSubText font-medium">
          Adjust your weekly study commitment to instantly compare projected completion dates, burn-up curves, and trade-offs.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-6 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 fit-card-shadow space-y-6">
          <div className="space-y-3">
            <div className="flex justify-between items-center font-bold">
              <label className="text-xs uppercase tracking-wider text-fitSubText">
                Weekly Study Capacity
              </label>
              <span className="font-display text-2xl text-fitPurple">
                {simulatedHours} Hours / Week
              </span>
            </div>

            <input
              type="range"
              min={2}
              max={30}
              step={1}
              value={simulatedHours}
              onChange={(e) => setSimulatedHours(Number(e.target.value))}
              className="w-full accent-fitPurple bg-slate-200 h-3 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[11px] font-bold text-fitSubText">
              <span>2 hrs/wk (Casual)</span>
              <span>8 hrs/wk (Recommended)</span>
              <span>30 hrs/wk (Bootcamp)</span>
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-fitLavender border border-purple-200 space-y-3">
            <div className="flex items-center justify-between font-bold text-xs">
              <span className="text-fitLavenderText uppercase">Simulated Finish Date</span>
              <span className="px-3 py-0.5 bg-white text-fitLavenderText rounded-full shadow-sm">
                {selectedPace.durationWeeks} Weeks
              </span>
            </div>
            <div className="font-display font-extrabold text-3xl text-fitDarkText">
              {selectedPace.finishDate}
            </div>
            <p className="text-xs text-fitDarkText font-medium leading-relaxed">
              At <strong className="text-fitPurple">{simulatedHours} hours/week</strong>, you will complete all {totalHours} curriculum hours and launch your capstone project by {selectedPace.finishDate}.
            </p>
          </div>

          <button
            onClick={() => onApplyPace(simulatedHours)}
            className="w-full py-4 rounded-2xl font-extrabold text-xs text-white bg-fitPurple hover:bg-fitPurpleDark fit-purple-glow transition-all flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            <span>Apply {simulatedHours} hrs/wk to Active Roadmap</span>
          </button>
        </div>

        <div className="lg:col-span-6 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 fit-card-shadow space-y-4">
          <h4 className="font-display font-bold text-sm text-fitDarkText uppercase tracking-wider flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-fitPurple" />
            Learning Hours Burn-Up Curve
          </h4>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorHours" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6c5ce7" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#6c5ce7" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="week" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#ffffff', borderColor: '#cbd5e1', borderRadius: '12px', fontSize: '12px' }}
                />
                <Area type="monotone" dataKey="hoursCompleted" stroke="#6c5ce7" strokeWidth={3} fillOpacity={1} fill="url(#colorHours)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 fit-card-shadow space-y-2">
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="text-fitSubText uppercase">Light Pace</span>
            <span className="text-fitSubText font-mono">4 hrs/wk</span>
          </div>
          <div className="font-display font-bold text-xl text-fitDarkText">{lightPace.finishDate}</div>
          <div className="text-xs text-fitSubText font-medium">{lightPace.durationWeeks} Weeks total effort</div>
        </div>

        <div className="bg-fitLavender p-6 rounded-3xl border border-purple-200 space-y-2 fit-card-shadow">
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="text-fitLavenderText uppercase">Recommended Pace</span>
            <span className="text-fitLavenderText font-mono">8 hrs/wk</span>
          </div>
          <div className="font-display font-extrabold text-xl text-fitDarkText">{recommendedPace.finishDate}</div>
          <div className="text-xs text-fitDarkText font-medium">{recommendedPace.durationWeeks} Weeks total effort</div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 fit-card-shadow space-y-2">
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="text-emerald-700 uppercase">Accelerated Pace</span>
            <span className="text-emerald-700 font-mono">16 hrs/wk</span>
          </div>
          <div className="font-display font-bold text-xl text-fitDarkText">{acceleratedPace.finishDate}</div>
          <div className="text-xs text-fitSubText font-medium">{acceleratedPace.durationWeeks} Weeks total effort</div>
        </div>
      </div>
    </div>
  );
};
