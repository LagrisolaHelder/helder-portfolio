import { useState } from 'react';
import {
  Copy,
  Check,
  Mail,
  Github,
  Linkedin,
  Globe,
} from 'lucide-react';
import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';
import { site } from '../data/site.js';

const SOCIAL_ICONS = {
  github: Github,
  linkedin: Linkedin,
  globe: Globe,
};

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
    } catch {
      // Fallback for older browsers / non-secure contexts.
      const textarea = document.createElement('textarea');
      textarea.value = site.email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="flex flex-col items-center text-center">
            <SectionHeading
              align="center"
              eyebrow="Contact"
              title="Let's work together"
              description="Have a project in mind, or just want to say hi? My inbox is always open."
            />

            <div className="mt-10">
              <button
                type="button"
                onClick={copyEmail}
                className="group inline-flex items-center gap-3 rounded-full border border-line bg-surface px-6 py-4 text-base font-medium text-ink transition-colors hover:border-accent md:text-lg"
              >
                <Mail className="text-accent" size={20} />
                {site.email}
                {copied ? (
                  <Check className="text-accent" size={18} />
                ) : (
                  <Copy
                    className="text-muted transition-colors group-hover:text-accent"
                    size={18}
                  />
                )}
              </button>
              <p className="mt-3 text-sm text-muted" aria-live="polite">
                {copied ? 'Copied to clipboard!' : 'Click to copy email address'}
              </p>
            </div>

            <div className="mt-10 flex gap-3">
              {site.socials.map((social) => {
                const Icon = SOCIAL_ICONS[social.icon] || Github;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white text-muted transition-colors hover:border-accent hover:bg-accent/10 hover:text-ink"
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
