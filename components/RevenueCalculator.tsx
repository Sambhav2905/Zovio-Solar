import React, { useState, useMemo } from 'react';
import { Section } from './ui/Section';
import { CalculatorState } from '../types';
import { Activity, AlertTriangle, DollarSign, Sun } from 'lucide-react';
import { CountUp } from './ui/CountUp';
import { TiltCard } from './ui/TiltCard';

interface RevenueCalculatorProps {
  onOpenContact: () => void;
}

export const RevenueCalculator: React.FC<RevenueCalculatorProps> = ({ onOpenContact }) => {
  
  const [state, setState] = useState<CalculatorState>({
    monthlyLeads: 200,
    profitPerInstall: 5000,
    noShowRate: 40,
  });

  const calculationResult = useMemo(() => {
    // Assumptions for Solar Industry
    const AVG_BOOKING_RATE = 0.15; // 15% of leads get booked
    const AVG_CLOSE_RATE_ON_SIT = 0.30; // 30% closing rate on sat appointments

    // Formula:
    // 1. Calculate how many appointments are booked
    const bookedAppointments = state.monthlyLeads * AVG_BOOKING_RATE;
    
    // 2. Calculate how many are LOST due to No-Shows
    const lostSits = bookedAppointments * (state.noShowRate / 100);

    // 3. Calculate how many of those lost sits WOULD have closed
    const lostDeals = lostSits * AVG_CLOSE_RATE_ON_SIT;

    // 4. Calculate Revenue
    const monthlyLost = lostDeals * state.profitPerInstall;

    return {
      val: Math.floor(monthlyLost),
      label: "MONTHLY REVENUE LOST ON EMPTY SEATS"
    };
  }, [state]);

  const handleSliderChange = (key: keyof CalculatorState, value: string) => {
    setState(prev => ({ ...prev, [key]: Number(value) }));
  };

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);
  };

  return (
    <div className="bg-slate-950 py-24 relative overflow-hidden">
        {/* Animated Background Line */}
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent"></div>

      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Controls Panel */}
          <div className="lg:col-span-7 space-y-10">
            <div>
              <div className="flex items-center gap-3 mb-4">
                 <Activity className="text-emerald-500 animate-pulse" />
                 <span className="text-emerald-500 font-mono text-sm tracking-widest">SIT_RATE_CALCULATOR</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                Calculate Your Lost Installs
              </h2>
              
              <p className="text-slate-400 border-l-2 border-slate-700 pl-4 py-2">
                See exactly how much revenue you are losing to "No-Shows" every single month.
              </p>
            </div>

            <div className="space-y-10">
              
                  {/* Slider 1: Lead Volume */}
                  <div className="space-y-4 group">
                    <div className="flex justify-between items-center text-sm font-medium">
                      <span className="text-slate-200 font-mono">MONTHLY_LEAD_VOLUME</span>
                      <span className="text-emerald-400 font-mono text-xl">{state.monthlyLeads}</span>
                    </div>
                    <div className="relative h-2 bg-slate-800 rounded-full">
                        <div className="absolute top-0 left-0 h-full bg-emerald-500 rounded-full" style={{width: `${(state.monthlyLeads/500)*100}%`}}></div>
                        <input 
                        type="range" 
                        min="50" 
                        max="500" 
                        step="10"
                        value={state.monthlyLeads} 
                        onChange={(e) => handleSliderChange('monthlyLeads', e.target.value)}
                        className="interactive absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        />
                         <div className="absolute top-0 left-0 w-4 h-4 bg-white rounded-full shadow-lg pointer-events-none transition-all group-hover:scale-125" style={{left: `calc(${(state.monthlyLeads/500)*100}% - 8px)`, top: '-4px'}}></div>
                    </div>
                  </div>

                  {/* Slider 2: Profit Per Install */}
                  <div className="space-y-4 group">
                    <div className="flex justify-between items-center text-sm font-medium">
                      <span className="text-slate-200 font-mono">AVG_PROFIT_PER_INSTALL</span>
                      <span className="text-emerald-400 font-mono text-xl">{formatCurrency(state.profitPerInstall)}</span>
                    </div>
                     <div className="relative h-2 bg-slate-800 rounded-full">
                        <div className="absolute top-0 left-0 h-full bg-emerald-500 rounded-full" style={{width: `${(state.profitPerInstall/10000)*100}%`}}></div>
                        <input 
                        type="range" 
                        min="3000" 
                        max="10000" 
                        step="500"
                        value={state.profitPerInstall} 
                        onChange={(e) => handleSliderChange('profitPerInstall', e.target.value)}
                        className="interactive absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        />
                         <div className="absolute top-0 left-0 w-4 h-4 bg-white rounded-full shadow-lg pointer-events-none transition-all group-hover:scale-125" style={{left: `calc(${(state.profitPerInstall/10000)*100}% - 8px)`, top: '-4px'}}></div>
                    </div>
                  </div>

                  {/* Slider 3: No Show Rate */}
                  <div className="space-y-4 group">
                    <div className="flex justify-between items-center text-sm font-medium">
                      <span className="text-slate-200 font-mono">CURRENT_NO_SHOW_RATE</span>
                      <span className="text-red-400 font-mono text-xl">{state.noShowRate}%</span>
                    </div>
                    <div className="relative h-2 bg-slate-800 rounded-full">
                        <div className="absolute top-0 left-0 h-full bg-red-500 rounded-full" style={{width: `${state.noShowRate}%`}}></div>
                        <input 
                        type="range" 
                        min="0" 
                        max="100" 
                        step="5"
                        value={state.noShowRate} 
                        onChange={(e) => handleSliderChange('noShowRate', e.target.value)}
                        className="interactive absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        />
                         <div className="absolute top-0 left-0 w-4 h-4 bg-white rounded-full shadow-lg pointer-events-none transition-all group-hover:scale-125" style={{left: `calc(${state.noShowRate}% - 8px)`, top: '-4px'}}></div>
                    </div>
                    <div className="text-xs text-slate-500 flex items-center gap-1">
                        <AlertTriangle size={12} className="text-red-500" />
                        <span>High no-show rates kill commission culture.</span>
                    </div>
                  </div>
              
            </div>
          </div>

          {/* Results Display - HUD Style */}
          <div className="lg:col-span-5 h-full">
            <TiltCard className="h-full">
                <div className={`h-full bg-slate-900/80 rounded-2xl border-2 border-red-500/30 p-8 lg:p-12 text-center flex flex-col justify-center relative backdrop-blur-xl`}>
                    
                    {/* Corner Markers */}
                    <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-slate-500 rounded-tl-lg m-2"></div>
                    <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-slate-500 rounded-tr-lg m-2"></div>
                    <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-slate-500 rounded-bl-lg m-2"></div>
                    <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-slate-500 rounded-br-lg m-2"></div>
                    
                    <div className="relative z-10">
                        <h3 className="text-red-400 font-mono text-xs tracking-[0.2em] mb-8">
                        {calculationResult.label}
                        </h3>
                        
                        <div className={`text-4xl lg:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-red-400 mb-6 font-mono break-words drop-shadow-[0_0_10px_rgba(239,68,68,0.2)]`}>
                        <CountUp end={calculationResult.val} />
                        </div>
                        
                        <button 
                        onClick={onOpenContact}
                        className={`interactive mt-8 w-full bg-emerald-500 hover:bg-emerald-400 text-white font-bold py-4 rounded font-mono uppercase tracking-wider transition-all hover:shadow-[0_0_30px_rgba(255,255,255,0.2)]`}
                        >
                        Fix My Sit Rate
                        </button>
                    </div>
                </div>
            </TiltCard>
          </div>

        </div>
      </Section>
    </div>
  );
};