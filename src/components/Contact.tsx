import { useEffect, useState } from "react";
import {
  CheckCircle2,
  Copy,
  Download,
  Eye,
  FileText,
  Mail,
  MapPin,
  Phone,
  Send,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { CONTACT_INFO, PORTFOLIO_OWNER } from "@/data/portfolioData";

export default function Contact() {
  const [modalOpen, setModalOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  useEffect(() => {
    if (!modalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [modalOpen]);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(CONTACT_INFO.email);
    setCopiedEmail(true);
    toast.success("Email address copied to clipboard!");
    window.setTimeout(() => setCopiedEmail(false), 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const name = formData.name.trim();
    const email = formData.email.trim();
    const subject = formData.subject.trim();
    const message = formData.message.trim();

    if (!name || !email || !message) {
      toast.error("Please fill in Name, Email, and Message.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toast.error("Please enter a valid email address.");
      return;
    }

    setIsSubmitting(true);

    const mailSubject = subject
      ? `[Portfolio Contact] ${subject}`
      : `Portfolio Inquiry from ${name}`;
    const mailBody = `Hi Mishal,\n\n${message}\n\nBest regards,\n${name}\nEmail: ${email}`;
    const mailtoUrl = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
      mailSubject,
    )}&body=${encodeURIComponent(mailBody)}`;

    window.location.href = mailtoUrl;
    toast.success("Opening your email client to send the message!");

    window.setTimeout(() => {
      setIsSubmitting(false);
      setModalOpen(false);
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 600);
  };

  return (
    <>
      {/* Resume, CV & Direct Contact Details Strip */}
      <section className="mx-auto max-w-[1400px] border-t border-border px-6 py-16 md:px-14">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Resume & CV Card */}
          <div
            id="resume-cv"
            className="flex flex-col justify-between gap-6 rounded-3xl border border-border bg-card p-7 shadow-sm lg:col-span-6"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <FileText className="h-5 w-5 text-foreground" />
                  <h3 className="text-xl font-black uppercase tracking-tight text-foreground">
                    RESUME &amp; CV
                  </h3>
                </div>
                <span className="rounded-full border border-border bg-secondary px-3 py-1 font-mono text-[11px] text-muted-foreground">
                  {CONTACT_INFO.resumeFileName}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">
                View Mishal&apos;s resume online or download either the standard resume or UAE CV format.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={CONTACT_INFO.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 min-w-[135px] items-center justify-center gap-2 rounded-full border border-border bg-background px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-foreground transition hover:border-foreground"
              >
                <Eye className="h-3.5 w-3.5" />
                <span>View Resume</span>
              </a>
              <a
                href={CONTACT_INFO.resumePath}
                download={CONTACT_INFO.resumeFileName}
                className="inline-flex flex-1 min-w-[145px] items-center justify-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-background transition hover:opacity-85"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download Resume</span>
              </a>
              <a
                href={CONTACT_INFO.cvPath}
                download={CONTACT_INFO.cvFileName}
                className="inline-flex flex-1 min-w-[135px] items-center justify-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-background transition hover:opacity-85"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download CV</span>
              </a>
            </div>
          </div>

          {/* Direct Channels Card */}
          <div className="flex flex-col justify-between gap-4 rounded-3xl border border-border bg-card p-7 shadow-sm lg:col-span-6">
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-xl font-black uppercase tracking-tight text-foreground">
                DIRECT CHANNELS
              </h3>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-foreground">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                OPEN TO ROLES
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="flex items-center justify-between gap-2 rounded-2xl border border-border bg-background px-4 py-3">
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    Email
                  </p>
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="block truncate text-xs font-semibold text-foreground hover:underline"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  title="Copy email"
                  aria-label="Copy email address"
                  className="shrink-0 rounded-full border border-border p-2 text-muted-foreground transition hover:border-foreground hover:text-foreground"
                >
                  {copiedEmail ? (
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              <a
                href={CONTACT_INFO.phoneHref}
                className="flex items-center gap-3 rounded-2xl border border-border bg-background px-4 py-3 transition hover:border-foreground"
              >
                <Phone className="h-4 w-4 shrink-0 text-foreground" />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    Phone
                  </p>
                  <p className="text-xs font-semibold text-foreground">{CONTACT_INFO.phone}</p>
                </div>
              </a>

              <div className="flex items-center gap-3 rounded-2xl border border-border bg-background px-4 py-3 sm:col-span-2">
                <MapPin className="h-4 w-4 shrink-0 text-foreground" />
                <p className="text-xs font-medium text-muted-foreground">
                  <span className="font-bold text-foreground">{CONTACT_INFO.location}</span> •{" "}
                  {CONTACT_INFO.availabilityBadge}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Carbon-Indigo "LET'S COLLABORATE" Editorial Footer */}
      <footer
        id="contact"
        data-purpose="footer-section"
        className="w-full bg-[#080B14] pt-20 pb-12 text-white"
      >
        <div className="mx-auto flex max-w-[1400px] flex-col items-center px-6 md:px-14">
          <span className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-blue-400">
            OPEN FOR AI ENGINEERING &amp; FULL-STACK ROLES
          </span>

          {/* Oversized Cobalt-Silver Callout Headline */}
          <div className="w-full py-4 text-center md:py-8">
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="footer-metallic-title select-none text-[10.5vw] font-black uppercase leading-none tracking-tight transition-transform duration-300 hover:scale-[1.02] md:text-[6.8rem] lg:text-[8.6rem]"
            >
              COLLABORATE
            </button>
          </div>

          {/* Action Button Pills */}
          <div className="mt-8 mb-20 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href={CONTACT_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-slate-700 px-6 py-2.5 text-xs font-medium uppercase tracking-wider text-slate-300 transition hover:border-blue-400 hover:text-white"
            >
              LINKEDIN
            </a>
            <a
              href={CONTACT_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-slate-700 px-6 py-2.5 text-xs font-medium uppercase tracking-wider text-slate-300 transition hover:border-blue-400 hover:text-white"
            >
              GITHUB
            </a>
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="rounded-full border border-slate-700 px-6 py-2.5 text-xs font-medium uppercase tracking-wider text-slate-300 transition hover:border-blue-400 hover:text-white"
            >
              EMAIL
            </a>
            <a
              href={CONTACT_INFO.phoneHref}
              className="rounded-full border border-slate-700 px-6 py-2.5 text-xs font-medium uppercase tracking-wider text-slate-300 transition hover:border-blue-400 hover:text-white"
            >
              CALL
            </a>
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="rounded-full bg-blue-600 px-7 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition hover:scale-105 hover:bg-blue-500"
            >
              CONTACT ME
            </button>
          </div>

          {/* Bottom Credits Bar */}
          <div className="flex w-full flex-col items-center justify-between gap-4 border-t border-slate-800/80 pt-8 text-[10px] font-semibold uppercase tracking-widest text-slate-400 md:flex-row">
            <div>© {new Date().getFullYear()} {PORTFOLIO_OWNER.name}. ALL RIGHTS RESERVED</div>
            <a href="#hero" className="text-blue-400 transition hover:text-white">
              BACK TO TOP ↑
            </a>
          </div>
        </div>
      </footer>

      {/* ECHO Contact Modal */}
      <div
        onClick={(e) => {
          if (e.target === e.currentTarget) setModalOpen(false);
        }}
        className={`fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md transition-opacity duration-300 ${
          modalOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div
          className={`w-full max-w-lg rounded-3xl border border-border bg-card p-6 text-card-foreground shadow-2xl transition-transform duration-300 md:p-8 ${
            modalOpen ? "scale-100" : "scale-95"
          }`}
        >
          <div className="mb-6 flex items-center justify-between border-b border-border pb-4">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                START A CONVERSATION
              </span>
              <h3 className="text-xl font-black uppercase text-foreground">
                LET&apos;S BUILD SOMETHING
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              aria-label="Close contact form"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-muted-foreground hover:border-foreground hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="contact-name"
                className="mb-1 block text-xs font-bold uppercase tracking-wider text-foreground"
              >
                Your Name *
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                placeholder="John Doe"
                value={formData.name}
                onChange={handleChange}
                className="w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm text-foreground focus:border-foreground focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="mb-1 block text-xs font-bold uppercase tracking-wider text-foreground"
              >
                Email Address *
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                placeholder="john@company.com"
                value={formData.email}
                onChange={handleChange}
                className="w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm text-foreground focus:border-foreground focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="mb-1 block text-xs font-bold uppercase tracking-wider text-foreground"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                placeholder="AI Project Collaboration / Job Opportunity"
                value={formData.subject}
                onChange={handleChange}
                className="w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm text-foreground focus:border-foreground focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-1 block text-xs font-bold uppercase tracking-wider text-foreground"
              >
                Message *
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={3}
                required
                placeholder="Tell me about your project, goals, or role..."
                value={formData.message}
                onChange={handleChange}
                className="w-full rounded-xl border border-input bg-background px-4 py-2 text-sm text-foreground focus:border-foreground focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-foreground py-3 text-xs font-bold uppercase tracking-widest text-background transition hover:opacity-85 disabled:opacity-60"
            >
              <Send className="h-3.5 w-3.5" />
              <span>{isSubmitting ? "OPENING MAIL APP..." : "SEND MESSAGE"}</span>
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
