import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function AboutContact() {
  const [avatarFailed, setAvatarFailed] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [copiedDraft, setCopiedDraft] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const buildDraftBody = () => {
    const cleanName = senderName.trim() || 'Visitor';
    const cleanEmail = senderEmail.trim();
    return `${message.trim()}\n\n— ${cleanName}${cleanEmail ? ` (${cleanEmail})` : ''}`;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !message.trim()) {
      setFormError('Please enter your name and a short message.');
      return;
    }
    setFormError(null);
    const subject = encodeURIComponent(`Portfolio Inquiry from ${senderName.trim()}`);
    const body = encodeURIComponent(buildDraftBody());
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const handleCopyDraft = async () => {
    if (!message.trim()) {
      setFormError('Write a brief message first to copy it.');
      return;
    }
    setFormError(null);
    try {
      await navigator.clipboard.writeText(`To: ${PROFILE.email}\n\n${buildDraftBody()}`);
      setCopiedDraft(true);
      window.setTimeout(() => setCopiedDraft(false), 2000);
    } catch {
      setFormError('Unable to copy automatically. Please use the email button instead.');
    }
  };

  return (
    <section id="about" className="bg-[#FFFFFF]">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* About column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-4">
              <div className="h-16 w-16 rounded-full overflow-hidden border border-[#DDE2EA] bg-[#EFF2F6] shrink-0">
                {!avatarFailed ? (
                  <img
                    src={PROFILE.avatarUrl}
                    alt={PROFILE.name}
                    referrerPolicy="no-referrer"
                    onError={() => setAvatarFailed(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center font-display text-lg font-semibold text-[#1D4ED8]">
                    NO
                  </div>
                )}
              </div>
              <div>
                <p className="text-sm font-medium text-[#1D4ED8]">About</p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#0B1220]">
                  {PROFILE.name}
                </h2>
              </div>
            </div>

            <p className="text-base sm:text-lg leading-[1.65] text-[#0B1220] max-w-[54ch]">
              {PROFILE.aboutLead}
            </p>

            <p className="text-[15px] leading-[1.7] text-[#435065] max-w-[56ch]">
              {PROFILE.aboutDetails}
            </p>

            <div className="border-t border-[#DDE2EA] pt-6 space-y-3 text-sm">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 font-medium text-[#0B1220] hover:text-[#1D4ED8] transition-colors"
                >
                  <Mail className="h-4 w-4 text-[#647287]" aria-hidden="true" />
                  <span>{PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#435065] hover:text-[#1D4ED8] transition-colors cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#0F766E]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy email</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between gap-3">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-[#0B1220] hover:text-[#1D4ED8] transition-colors"
                >
                  <span>github.com/{PROFILE.handle}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#647287]" aria-hidden="true" />
                </a>
                <span className="text-xs text-[#647287]">Joined {PROFILE.memberSince}</span>
              </div>
            </div>
          </div>

          {/* Contact composer column */}
          <div id="contact" className="lg:col-span-6 lg:border-l lg:border-[#DDE2EA] lg:pl-12 scroll-mt-24">
            <p className="text-sm font-medium text-[#1D4ED8] mb-2">Get in Touch</p>
            <h3 className="font-display text-2xl sm:text-[28px] font-bold tracking-[-0.02em] text-[#0B1220]">
              Start a conversation
            </h3>
            <p className="mt-2 text-sm text-[#435065]">
              Reach out about internships, full-time roles, or project collaborations. Sending opens your default email client pre-filled with your note.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-[#435065] mb-1.5">
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Alex Rivera"
                    className="w-full rounded-lg border border-[#C7D0DC] bg-[#F7F8FA] px-3.5 py-2.5 text-sm text-[#0B1220] placeholder:text-[#647287] focus:border-[#1D4ED8] focus:bg-[#FFFFFF]"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-[#435065] mb-1.5">
                    Your email (optional)
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="alex@example.com"
                    className="w-full rounded-lg border border-[#C7D0DC] bg-[#F7F8FA] px-3.5 py-2.5 text-sm text-[#0B1220] placeholder:text-[#647287] focus:border-[#1D4ED8] focus:bg-[#FFFFFF]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-medium text-[#435065] mb-1.5">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the role, project, or question…"
                  className="w-full rounded-lg border border-[#C7D0DC] bg-[#F7F8FA] px-3.5 py-2.5 text-sm text-[#0B1220] placeholder:text-[#647287] focus:border-[#1D4ED8] focus:bg-[#FFFFFF] resize-y"
                />
              </div>

              {formError && (
                <p role="alert" className="text-xs font-medium text-[#B91C1C]">
                  {formError}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0B1220] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 hover:bg-[#1D4ED8] transition-colors cursor-pointer"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Open Email Draft</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyDraft}
                  className="inline-flex items-center gap-1.5 py-2 text-sm font-medium text-[#435065] hover:text-[#0B1220] transition-colors cursor-pointer"
                >
                  {copiedDraft ? (
                    <>
                      <Check className="h-4 w-4 text-[#0F766E]" aria-hidden="true" />
                      <span>Message copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Copy message</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
