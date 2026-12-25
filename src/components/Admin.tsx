import React, { useState } from 'react';
import { Check, FileText, Link as LinkIcon, Sparkles } from 'lucide-react';
import { coupleNames } from '../config';
import { buildGuestLink, getDisplayName, PREFIXES, type Prefix } from '../guest';

const labelClass = 'block text-xs font-semibold text-[#2f6aa3] uppercase tracking-[0.15em] mb-2';
const fieldClass =
  'w-full h-12 px-4 rounded-xl border border-[#5b9bd5]/40 bg-white text-[#1b3f66] focus:border-[#2f6aa3] focus:ring-2 focus:ring-[#5b9bd5]/30 outline-none transition-all';
const copyButtonClass =
  'h-12 shrink-0 sm:flex-1 flex items-center justify-center gap-2 rounded-xl border border-[#2f6aa3]/40 bg-white text-[#2f6aa3] font-medium transition-all hover:bg-[#eaf4fc] disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-white';

const buildMessage = (displayName: string, link: string) => `Dear ${displayName} ❤️

With joyful hearts, we warmly invite you to celebrate one of the most special days of our lives as we begin our journey together.

Please view our wedding invitation and all the event details through the link below 🌐:

${link}

Your presence would truly mean the world to us, and we would be honored to celebrate this beautiful moment together.

With love,
❤️ ${coupleNames}`;

export const Admin: React.FC = () => {
  const [prefix, setPrefix] = useState<Prefix>('Mr.');
  const [guestName, setGuestName] = useState('');
  const [generated, setGenerated] = useState<{ link: string; message: string } | null>(null);
  const [toast, setToast] = useState<{ text: string; ok: boolean } | null>(null);

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    const displayName = getDisplayName(prefix, guestName);
    if (!displayName) return;
    const link = buildGuestLink(window.location.origin, prefix, guestName);
    setGenerated({ link, message: buildMessage(displayName, link) });
  };

  const copy = async (text: string, success: string) => {
    let next = { text: success, ok: true };
    try {
      await navigator.clipboard.writeText(text);
    } catch (err) {
      console.error('Copy failed', err);
      next = { text: 'Could not copy. Please select the text and copy it.', ok: false };
    }
    setToast(next);
    setTimeout(() => setToast((t) => (t === next ? null : t)), 2500);
  };

  return (
    <div className="min-h-screen bg-brand-ivory p-4 py-10 md:p-12 font-sans flex items-start justify-center">
      <main className="max-w-xl w-full bg-white rounded-3xl shadow-xl p-6 sm:p-8 border border-[#5b9bd5]/30">
        <h1 className="text-2xl sm:text-3xl text-center text-[#1b3f66]">Invitation Link Generator</h1>
        <p className="text-center text-sm text-[#2f6aa3] mt-2 mb-8">{coupleNames}</p>

        <form onSubmit={handleGenerate} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div>
              <label htmlFor="prefix" className={labelClass}>Select Prefix</label>
              <select
                id="prefix"
                value={prefix}
                onChange={(e) => {
                  setPrefix(e.target.value as Prefix);
                  setGenerated(null); // never copy a link for the previous guest
                }}
                className={fieldClass}
              >
                {PREFIXES.map((p) => (
                  <option key={p.label} value={p.label}>{p.label}</option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="guest-name" className={labelClass}>Guest Name</label>
              <input
                id="guest-name"
                type="text"
                autoComplete="off"
                placeholder="e.g. Sanjaya"
                value={guestName}
                onChange={(e) => {
                  setGuestName(e.target.value);
                  setGenerated(null);
                }}
                className={fieldClass}
              />
            </div>
          </div>
          <button
            type="submit"
            disabled={!guestName.trim()}
            className="btn-sky w-full h-12 flex items-center justify-center gap-2 rounded-xl font-medium disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <Sparkles className="w-4 h-4" /> Generate Link
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-[#5b9bd5]/20 space-y-5">
          {generated ? (
            <>
              <div>
                <h2 className={`${labelClass} font-sans`}>Generated Link</h2>
                <a
                  href={generated.link}
                  target="_blank"
                  rel="noreferrer"
                  className="block p-4 rounded-xl bg-[#eaf4fc] text-[#1b3f66] text-sm break-all underline underline-offset-2"
                >
                  {generated.link}
                </a>
              </div>
              <div>
                <h2 className={`${labelClass} font-sans`}>Message Preview</h2>
                <p className="p-4 rounded-xl bg-[#eaf4fc] text-[#1b3f66] text-sm leading-relaxed whitespace-pre-wrap break-words">
                  {generated.message}
                </p>
              </div>
            </>
          ) : (
            <p className="text-center text-sm text-[#24476b]/70">Enter a guest name and press Generate Link.</p>
          )}

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              disabled={!generated}
              onClick={() => generated && copy(generated.link, 'Link copied!')}
              className={copyButtonClass}
            >
              <LinkIcon className="w-4 h-4" /> Copy Link Only
            </button>
            <button
              type="button"
              disabled={!generated}
              onClick={() => generated && copy(generated.message, 'Message copied!')}
              className={copyButtonClass}
            >
              <FileText className="w-4 h-4" /> Copy Full Message
            </button>
          </div>
        </div>
      </main>

      <div role="status" className="fixed bottom-6 inset-x-4 flex justify-center pointer-events-none">
        {toast && (
          <span className={`flex items-center gap-2 px-5 py-3 rounded-full text-white text-sm shadow-xl ${toast.ok ? 'bg-[#1b3f66]' : 'bg-red-700'}`}>
            {toast.ok && <Check className="w-4 h-4" />} {toast.text}
          </span>
        )}
      </div>
    </div>
  );
};
