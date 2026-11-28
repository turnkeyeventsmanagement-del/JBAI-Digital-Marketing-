import React, { useState } from 'react';
import { Send, Zap, MessageSquare, Database, BellRing, CheckCircle, ArrowRight, Shield, RefreshCw } from 'lucide-react';
import { BUSINESS_INFO } from '../data/servicesData';

interface BroadcastCRMSectionProps {
  onOpenInquiry: (service?: string) => void;
}

export const BroadcastCRMSection: React.FC<BroadcastCRMSectionProps> = ({ onOpenInquiry }) => {
  const [testTriggered, setTestTriggered] = useState(false);
  const [stepActive, setStepActive] = useState<number | null>(null);

  const handleSimulateWebhook = () => {
    setTestTriggered(true);
    setStepActive(1);

    setTimeout(() => setStepActive(2), 600);
    setTimeout(() => setStepActive(3), 1200);
    setTimeout(() => setStepActive(4), 1800);
  };

  const handleReset = () => {
    setTestTriggered(false);
    setStepActive(null);
  };

  return (
    <section id="broadcast-crm" className="py-20 bg-[#070B19] relative border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-teal-500/10 text-teal-400 border border-teal-500/30">
            <Send className="w-3.5 h-3.5 text-teal-400" />
            Zero-Fatigue Automation
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Automated Message Broadcast System & <span className="gold-gradient-text">Netlify CRM</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Eliminate slow lead response times. We build lightning-fast serverless pipelines hosted on Netlify that instantly alert your team on WhatsApp and send automated personalized replies the millisecond an inquiry arrives.
          </p>
        </div>

        {/* Workflow Diagram & Interactive Test Console */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: 4 Pipeline Stages */}
          <div className="lg:col-span-7 space-y-4 text-left">
            
            {/* Step 1 */}
            <div className={`p-4 rounded-xl border transition-all ${
              stepActive === 1 ? 'bg-amber-500/15 border-amber-400 scale-[1.01]' : 'bg-slate-900/80 border-slate-800'
            }`}>
              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-sm shrink-0">
                  01
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white flex items-center gap-2">
                    <span>Client Inquires on Web / Landing Page</span>
                    {stepActive && stepActive >= 1 && <CheckCircle className="w-4 h-4 text-emerald-400" />}
                  </h4>
                  <p className="text-xs text-slate-300 mt-1">
                    Prospect enters their name, phone number, and service requirements on your high-speed HTML/Blogger site.
                  </p>
                </div>
              </div>
            </div>

            {/* Step 2 */}
            <div className={`p-4 rounded-xl border transition-all ${
              stepActive === 2 ? 'bg-cyan-500/15 border-cyan-400 scale-[1.01]' : 'bg-slate-900/80 border-slate-800'
            }`}>
              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-lg bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold text-sm shrink-0">
                  02
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white flex items-center gap-2">
                    <span>Netlify Edge Function Executes (Zero Server Upkeep)</span>
                    {stepActive && stepActive >= 2 && <CheckCircle className="w-4 h-4 text-emerald-400" />}
                  </h4>
                  <p className="text-xs text-slate-300 mt-1">
                    Cloud serverless webhook securely validates data, filters spam bots, and triggers concurrent broadcast streams.
                  </p>
                </div>
              </div>
            </div>

            {/* Step 3 */}
            <div className={`p-4 rounded-xl border transition-all ${
              stepActive === 3 ? 'bg-emerald-500/15 border-emerald-400 scale-[1.01]' : 'bg-slate-900/80 border-slate-800'
            }`}>
              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-sm shrink-0">
                  03
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white flex items-center gap-2">
                    <span>Instant WhatsApp Notification Pings Your Phone</span>
                    {stepActive && stepActive >= 3 && <CheckCircle className="w-4 h-4 text-emerald-400" />}
                  </h4>
                  <p className="text-xs text-slate-300 mt-1">
                    Your phone buzzes with client details: "New Inquiry from Sector 67 Gurugram - Get Quote Request - Click to Call".
                  </p>
                </div>
              </div>
            </div>

            {/* Step 4 */}
            <div className={`p-4 rounded-xl border transition-all ${
              stepActive === 4 ? 'bg-teal-500/15 border-teal-400 scale-[1.01]' : 'bg-slate-900/80 border-slate-800'
            }`}>
              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-lg bg-teal-500/20 text-teal-400 flex items-center justify-center font-bold text-sm shrink-0">
                  04
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white flex items-center gap-2">
                    <span>Automated Auto-Reply + Google Sheet CRM Entry</span>
                    {stepActive && stepActive >= 4 && <CheckCircle className="w-4 h-4 text-emerald-400" />}
                  </h4>
                  <p className="text-xs text-slate-300 mt-1">
                    Prospect receives instant WhatsApp greeting with your catalog/Smart Profile link. Zero manual data entry needed!
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Live Interactive Simulator Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-gradient-to-b from-[#0F172E] to-[#080E21] border border-teal-500/30 p-6 space-y-5 text-left shadow-xl glow-gold">
              
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <BellRing className="w-4 h-4 text-teal-400 animate-pulse" />
                  <span className="text-xs font-bold text-teal-300 uppercase tracking-wider">
                    Live Broadcast Hook Console
                  </span>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded bg-teal-500/10 text-teal-300 border border-teal-500/20 font-mono">
                  LATENCY &lt; 850ms
                </span>
              </div>

              {/* Console Body */}
              <div className="bg-[#050914] rounded-xl p-4 font-mono text-xs border border-slate-800/80 space-y-2">
                <div className="text-slate-500">// Status: Listening on /api/broadcast-webhook</div>
                
                {testTriggered ? (
                  <div className="space-y-1.5 text-slate-300 pt-1">
                    <p className="text-emerald-400">⚡ [200 OK] Lead Received from Sector 67, Gurugram</p>
                    <p className="text-teal-300">↳ Name: "Priya Sharma (Retail Exporter)"</p>
                    <p className="text-amber-400">↳ Service: "SEO & Netlify CRM Broadcast"</p>
                    <p className="text-cyan-400">↳ WhatsApp API Dispatched to Sales Phone (+91 8287876038)</p>
                    <p className="text-emerald-300">↳ Auto-Reply Sent to Client WhatsApp with PDF Brochure</p>
                    <p className="text-slate-400">↳ Row #419 Appended to Google Sheets CRM</p>
                  </div>
                ) : (
                  <p className="text-slate-400 py-4 text-center">
                    Click "Test Live Automation Trigger" below to simulate an incoming lead dispatch.
                  </p>
                )}
              </div>

              {/* Action Trigger Buttons */}
              <div className="flex items-center gap-2 pt-1">
                {!testTriggered ? (
                  <button
                    onClick={handleSimulateWebhook}
                    className="flex-1 py-3 px-4 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-black text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-lg shadow-teal-500/20"
                  >
                    <Zap className="w-4 h-4" />
                    <span>Test Live Automation Trigger</span>
                  </button>
                ) : (
                  <button
                    onClick={handleReset}
                    className="flex-1 py-3 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <RefreshCw className="w-4 h-4 text-amber-400" />
                    <span>Reset Simulation</span>
                  </button>
                )}
              </div>

              {/* Deploy for your business */}
              <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
                <div className="text-xs text-slate-300">
                  Ready to automate your pipeline?
                </div>
                <button
                  onClick={() => onOpenInquiry('Automated Message Broadcast System (Netlify CRM)')}
                  className="px-3.5 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition-colors cursor-pointer"
                >
                  Deploy for My Business →
                </button>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
