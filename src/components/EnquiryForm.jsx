import { useState } from 'react';
import { CheckCircle2, Send } from 'lucide-react';

export function EnquiryForm({
  propertyTitle = '',
  agentName = 'our advisory team',
  compact = false,
}) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: propertyTitle
      ? `Hello ${agentName}, I would like to schedule a private viewing for "${propertyTitle}".`
      : '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-6 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-[#0F766E]" />
        <h3 className="mt-3 font-display text-lg font-semibold text-slate-900">
          Enquiry Sent
        </h3>
        <p className="mt-1.5 text-sm text-slate-600">
          Thank you, {form.name}. {agentName} will reach out to you at{' '}
          <span className="font-medium text-slate-800">{form.email}</span> shortly.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-4 text-xs font-semibold text-[#0F766E] hover:underline"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`rounded-2xl border border-slate-200 bg-white shadow-sm ${
        compact ? 'p-5' : 'p-6 sm:p-8'
      }`}
    >
      <h3 className="font-display text-lg font-semibold text-slate-900">
        {propertyTitle ? 'Request a Private Tour' : 'Send a Direct Message'}
      </h3>
      <p className="mt-1 text-xs text-slate-500">
        Connect directly with {agentName}.
      </p>

      <div className="mt-4 space-y-3.5">
        <div>
          <label
            htmlFor="enquiry-name"
            className="block text-xs font-semibold text-slate-700"
          >
            Full Name *
          </label>
          <input
            id="enquiry-name"
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Alex Morgan"
            className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0F766E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20"
          />
        </div>

        <div>
          <label
            htmlFor="enquiry-email"
            className="block text-xs font-semibold text-slate-700"
          >
            Email Address *
          </label>
          <input
            id="enquiry-email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="alex@example.com"
            className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0F766E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20"
          />
        </div>

        <div>
          <label
            htmlFor="enquiry-phone"
            className="block text-xs font-semibold text-slate-700"
          >
            Phone Number
          </label>
          <input
            id="enquiry-phone"
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="+1 (555) 234-5678"
            className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0F766E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20"
          />
        </div>

        <div>
          <label
            htmlFor="enquiry-message"
            className="block text-xs font-semibold text-slate-700"
          >
            Message
          </label>
          <textarea
            id="enquiry-message"
            rows={compact ? 3 : 4}
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            placeholder="Tell us about your timeline, financing, or preferred viewing dates..."
            className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0F766E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20"
          />
        </div>

        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#115E59] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] focus-visible:ring-offset-2"
        >
          <Send className="h-4 w-4" />
          Send Enquiry
        </button>
      </div>
    </form>
  );
}
