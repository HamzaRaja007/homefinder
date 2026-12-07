import { useState } from 'react';
import { Clock, Mail, MapPin, Phone, Star } from 'lucide-react';
import { AGENTS } from '../data/properties';
import { EnquiryForm } from '../components/EnquiryForm';

export function ContactPage() {
  const agentList = Object.values(AGENTS);
  const [selectedAgent, setSelectedAgent] = useState(agentList[0]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#0F766E]">
          Advisory Team
        </p>
        <h1 className="mt-1 font-display text-3xl font-bold text-slate-900 sm:text-4xl">
          Contact an Agent
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Select a specialist below or send a general enquiry to schedule private tours, request disclosures, or discuss land acquisitions.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Agent Directory */}
        <div className="space-y-6 lg:col-span-7">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {agentList.map((agent) => {
              const isSelected = selectedAgent.id === agent.id;
              return (
                <button
                  key={agent.id}
                  type="button"
                  onClick={() => setSelectedAgent(agent)}
                  className={`flex flex-col items-start rounded-2xl border p-5 text-left transition-all ${
                    isSelected
                      ? 'border-[#0F766E] bg-[#F0FDFA]/70 ring-2 ring-[#0F766E]/20 shadow-sm'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <img
                      src={agent.avatar}
                      alt={agent.name}
                      className="h-12 w-12 rounded-full object-cover"
                    />
                    <div>
                      <h2 className="font-display text-base font-bold text-slate-900">
                        {agent.name}
                      </h2>
                      <p className="text-xs text-slate-500">{agent.role}</p>
                    </div>
                  </div>

                  <div className="mt-4 w-full space-y-1.5 border-t border-slate-100 pt-3 text-xs text-slate-600">
                    <p className="flex items-center gap-2">
                      <Phone className="h-3.5 w-3.5 text-[#0F766E]" />
                      {agent.phone}
                    </p>
                    <p className="flex items-center gap-2">
                      <Mail className="h-3.5 w-3.5 text-[#0F766E]" />
                      {agent.email}
                    </p>
                    <p className="flex items-center gap-1.5 pt-1 font-semibold text-amber-600">
                      <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                      {agent.rating} &middot; {agent.deals} closed transactions
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="font-display text-lg font-semibold text-slate-900">
              Flagship Brokerage Office
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-4 text-sm text-slate-600 sm:grid-cols-2">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0F766E]" />
                <div>
                  <p className="font-semibold text-slate-900">San Francisco HQ</p>
                  <p className="text-xs text-slate-500">450 Sutter St, Suite 1400, CA 94108</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#0F766E]" />
                <div>
                  <p className="font-semibold text-slate-900">Office Hours</p>
                  <p className="text-xs text-slate-500">Mon &ndash; Sat: 9:00 AM &ndash; 6:30 PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-5">
          <EnquiryForm agentName={selectedAgent.name} />
        </div>
      </div>
    </div>
  );
}
