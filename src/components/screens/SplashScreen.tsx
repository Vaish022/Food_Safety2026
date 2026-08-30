import React from 'react';
import { useApp } from '../../context/AppContext';
import { ShieldCheck, Sun, QrCode, Sparkles, ArrowRight, Activity, Leaf, Lock } from 'lucide-react';
import { UserRole } from '../../types';

export const SplashScreen: React.FC = () => {
  const { setCurrentScreen, setRole, role } = useApp();

  const handleStart = (selectedRole: UserRole) => {
    setRole(selectedRole);
    setCurrentScreen('dashboard');
  };

  const roles: { role: UserRole; title: string; desc: string; icon: string }[] = [
    {
      role: 'farmer',
      title: 'Farmer / FPO Producer',
      desc: 'Register harvest batches, generate blockchain-ready QR codes, and monitor solar cold rooms.',
      icon: '👨‍🌾'
    },
    {
      role: 'storage_manager',
      title: 'Cold Storage & Packhouse Manager',
      desc: 'Monitor chamber micro-climates, solar backup reserves, and dynamic shelf-life predictions.',
      icon: '🏢'
    },
    {
      role: 'transporter',
      title: 'Solar Reefer Transporter',
      desc: 'Verify digital tamper seals, log temperature in transit, and execute chain-of-custody handovers.',
      icon: '🚚'
    },
    {
      role: 'regulator',
      title: 'Food Safety Officer / FSSAI Auditor',
      desc: 'Inspect tamper logs, analyze cold chain compliance certificates, and run smear defense audits.',
      icon: '🛡️'
    },
    {
      role: 'consumer',
      title: 'Consumer & Retail Buyer',
      desc: 'Scan produce QR codes to trace farm origin, verify zero-adulteration, and see cold-chain journey.',
      icon: '🛒'
    }
  ];

  return (
    <div className="min-h-screen bg-[#FDFCF8] text-[#2D3129] flex flex-col justify-between p-4 sm:p-8 animate-fadeIn">
      {/* Header Branding */}
      <div className="max-w-4xl mx-auto w-full pt-4 text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EBF7EE] text-[#2D5A27] border border-[#A7F3D0] text-xs font-bold">
          <Leaf className="w-3.5 h-3.5" />
          <span>Solar-Powered Smart Cold Chain & Traceability</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black text-[#2D3129] tracking-tight">
          Farm<span className="text-[#4A7C44]">2</span>Fresh
        </h1>
        <p className="text-sm sm:text-base text-[#7A786E] max-w-xl mx-auto">
          Protecting harvest value with solar-resilient cold chain intelligence, real-time spoilage prediction, and tamper-proof digital traceability.
        </p>
      </div>

      {/* Role Selection Grid */}
      <div className="max-w-3xl mx-auto w-full my-6 sm:my-8 space-y-3">
        <h2 className="text-xs font-bold uppercase tracking-wider text-[#7A786E] text-center mb-4">
          Select Your Operational Role to Enter
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {roles.map((item) => (
            <button
              key={item.role}
              onClick={() => handleStart(item.role)}
              className="p-4 rounded-3xl bg-white border border-[#E8E6DA] hover:border-[#2D5A27] hover:shadow-md transition text-left flex items-start gap-3 group"
            >
              <span className="text-3xl p-2 bg-[#FDFCF8] rounded-2xl border border-[#E8E6DA] shrink-0">
                {item.icon}
              </span>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h3 className="font-extrabold text-sm text-[#2D3129] group-hover:text-[#2D5A27] transition">
                    {item.title}
                  </h3>
                  <ArrowRight className="w-4 h-4 text-[#7A786E] group-hover:text-[#2D5A27] group-hover:translate-x-0.5 transition" />
                </div>
                <p className="text-xs text-[#7A786E] mt-1 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Direct Quick Launch */}
      <div className="max-w-md mx-auto w-full text-center space-y-3 pb-4">
        <button
          onClick={() => handleStart('storage_manager')}
          className="w-full py-3.5 px-6 rounded-2xl bg-[#2D5A27] hover:bg-[#1E3A1D] text-white font-extrabold text-sm shadow-md transition flex items-center justify-center gap-2"
        >
          <span>Launch Full Platform</span>
          <ArrowRight className="w-4 h-4" />
        </button>

        <div className="flex items-center justify-center gap-4 text-xs text-[#7A786E]">
          <span className="flex items-center gap-1">
            <Sun className="w-3.5 h-3.5 text-[#D97706]" /> Solar Resilient
          </span>
          <span className="flex items-center gap-1">
            <Lock className="w-3.5 h-3.5 text-[#2D5A27]" /> Tamper-Proof
          </span>
          <span className="flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-[#1E40AF]" /> AI Spoilage Model
          </span>
        </div>
      </div>
    </div>
  );
};
