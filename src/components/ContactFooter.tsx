import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { portfolio } from '../data/portfolio';
import { Reveal } from './Reveal';

export function ContactFooter() {
  const { contact, profile, socialLinks, footerNav } = portfolio;
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(profile.email);
      } else {
        const input = document.createElement('input');
        input.value = profile.email;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="pt-16 pb-36 sm:pt-28 sm:pb-40"
    >
      <div className="mx-auto max-w-[920px] px-5 sm:px-6">
        {/* Centered heading + primary pill CTA inspired by reference image */}
        <Reveal>
          <div className="mx-auto mb-12 max-w-[600px] text-center">
            <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.16em] text-[var(--text-tertiary)] sm:text-[13px]">
              {contact.eyebrow}
            </p>
            <h2
              id="contact-heading"
              className="text-balance text-[38px] font-semibold leading-[1.08] tracking-[-0.03em] text-[var(--text-primary)] sm:text-[50px]"
            >
              {contact.heading}
            </h2>
            <p className="mx-auto mt-3 max-w-[460px] text-[15px] leading-[1.6] text-[var(--text-secondary)]">
              {contact.intro}
            </p>
            <div className="mt-7 flex justify-center">
              <a
                href={profile.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[var(--accent)] px-7 py-2.5 text-[15px] font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--accent-hover)] whitespace-nowrap"
              >
                Book a Call
              </a>
            </div>
          </div>
        </Reveal>

        {/* Two wide soft-gray contact cards */}
        <Reveal delayMs={50}>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col items-center justify-center gap-2 rounded-[26px] bg-[var(--surface)] px-6 py-8 text-center">
              <p className="text-[13px] font-medium text-[var(--text-tertiary)]">
                Let&apos;s Talk
              </p>
              <a
                href={`mailto:${profile.email}`}
                className="break-all text-[20px] font-semibold tracking-[-0.02em] text-[var(--text-primary)] transition-colors hover:text-[var(--accent)] sm:text-[22px]"
              >
                {profile.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label={
                  copied
                    ? 'Email address copied to clipboard'
                    : 'Copy email address'
                }
                className="mt-1 inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[var(--bg)] px-3.5 py-1.5 text-[12.5px] font-semibold text-[var(--text-secondary)] transition-colors hover:bg-[var(--surface-strong)] hover:text-[var(--text-primary)]"
              >
                {copied ? (
                  <>
                    <Check
                      className="h-3.5 w-3.5 text-[var(--presence)]"
                      aria-hidden="true"
                    />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    Copy email
                  </>
                )}
              </button>
            </div>

            <div className="flex flex-col items-center justify-center gap-2 rounded-[26px] bg-[var(--surface)] px-6 py-8 text-center">
              <p className="text-[13px] font-medium text-[var(--text-tertiary)]">
                Direct &amp; Location
              </p>
              <a
                href={profile.phoneHref}
                className="tabular-nums text-[20px] font-semibold tracking-[-0.02em] text-[var(--text-primary)] transition-colors hover:text-[var(--accent)] sm:text-[22px]"
              >
                {profile.phone}
              </a>
              <p className="mt-1 text-[13px] font-medium text-[var(--text-secondary)]">
                {profile.location}
              </p>
            </div>
          </div>
        </Reveal>

        {/* Bento footer modeled after attached reference image */}
        <Reveal delayMs={90}>
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-12">
            {/* Left personal card with avatar */}
            <div className="flex flex-col items-center justify-between gap-6 rounded-[28px] bg-[var(--surface)] px-6 pt-8 pb-6 text-center md:col-span-4">
              <div>
                <p className="text-[15px] font-semibold tracking-[-0.01em] text-[var(--text-primary)]">
                  Hi, I&apos;m {profile.shortName}.
                </p>
                <p className="mt-1 text-[13.5px] leading-[1.45] text-[var(--text-secondary)]">
                  Building products for the AI era.
                </p>
              </div>
              <div className="h-[132px] w-[132px] overflow-hidden rounded-[28px] border border-[var(--border)] bg-[var(--bg)]">
                {profile.avatarUrl ? (
                  <img
                    src={profile.avatarUrl}
                    alt={profile.avatarAlt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-[32px] font-semibold text-[var(--text-primary)]">
                    {profile.initials}
                  </div>
                )}
              </div>
            </div>

            {/* Right 3-column links + copyright card */}
            <div className="flex flex-col justify-between gap-10 rounded-[28px] bg-[var(--surface)] p-7 sm:p-8 md:col-span-8">
              <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
                {/* Menu column */}
                <nav aria-label="Footer navigation">
                  <p className="mb-3 text-[13px] font-medium text-[var(--text-tertiary)]">
                    Menu
                  </p>
                  <ul className="space-y-1.5">
                    {footerNav.slice(0, 4).map((link) => (
                      <li key={link.href}>
                        <a
                          href={link.href}
                          className="text-[18px] font-semibold tracking-[-0.02em] text-[var(--text-primary)] transition-colors hover:text-[var(--accent)]"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>

                {/* Follow column */}
                <div>
                  <p className="mb-3 text-[13px] font-medium text-[var(--text-tertiary)]">
                    Follow
                  </p>
                  <ul className="space-y-1.5">
                    {socialLinks.slice(0, 3).map((social) => (
                      <li key={social.label}>
                        <a
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[18px] font-semibold tracking-[-0.02em] text-[var(--text-primary)] transition-colors hover:text-[var(--accent)]"
                        >
                          {social.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Explore column */}
                <div className="col-span-2 sm:col-span-1">
                  <p className="mb-3 text-[13px] font-medium text-[var(--text-tertiary)]">
                    Explore
                  </p>
                  <ul className="space-y-1.5">
                    {socialLinks.slice(3).map((social) => (
                      <li key={social.label}>
                        <a
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[18px] font-semibold tracking-[-0.02em] text-[var(--text-primary)] transition-colors hover:text-[var(--accent)]"
                        >
                          {social.label}
                        </a>
                      </li>
                    ))}
                    <li>
                      <a
                        href="#experience"
                        className="text-[18px] font-semibold tracking-[-0.02em] text-[var(--text-primary)] transition-colors hover:text-[var(--accent)]"
                      >
                        Experience
                      </a>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-5">
                <p className="text-[13px] font-medium text-[var(--text-tertiary)]">
                  © {currentYear}, {profile.name}
                </p>
                <a
                  href="#home"
                  className="text-[13px] font-semibold text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
                >
                  Back to Top
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
