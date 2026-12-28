interface TechIconProps {
  name: string;
}

export function TechIcon({ name }: TechIconProps) {
  const key = name.toLowerCase();

  // Compact rounded-square tile matching the portfolio aesthetic
  const tile =
    'flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] select-none';

  switch (key) {
    case 'react':
      return (
        <span
          aria-hidden="true"
          className={`${tile} bg-[#56D2F5] text-white dark:bg-[#193A47] dark:text-[#67E8F9]`}
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
            <circle cx="12" cy="12" r="1.9" fill="currentColor" />
            <ellipse
              cx="12"
              cy="12"
              rx="9"
              ry="3.5"
              stroke="currentColor"
              strokeWidth="1.4"
            />
            <ellipse
              cx="12"
              cy="12"
              rx="9"
              ry="3.5"
              transform="rotate(60 12 12)"
              stroke="currentColor"
              strokeWidth="1.4"
            />
            <ellipse
              cx="12"
              cy="12"
              rx="9"
              ry="3.5"
              transform="rotate(120 12 12)"
              stroke="currentColor"
              strokeWidth="1.4"
            />
          </svg>
        </span>
      );

    case 'typescript':
      return (
        <span
          aria-hidden="true"
          className={`${tile} bg-[#3178C6] text-white dark:border dark:border-white/10`}
        >
          <span className="mt-1 ml-1 text-[14px] font-bold tracking-[-0.04em]">
            TS
          </span>
        </span>
      );

    case 'javascript':
      return (
        <span
          aria-hidden="true"
          className={`${tile} bg-[#F7DF1E] text-[#111113] dark:border dark:border-white/10`}
        >
          <span className="mt-1 ml-1 text-[14px] font-bold tracking-[-0.04em]">
            JS
          </span>
        </span>
      );

    case 'html':
      return (
        <span
          aria-hidden="true"
          className={`${tile} bg-[#E34F26] text-white`}
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
            <path
              d="M4.5 3.5h15l-1.4 15-6.1 2-6.1-2-1.4-15z"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path
              d="M8.5 8.5h7l-.25 2.5h-6.5l.3 3.2 2.95.9 2.95-.9.2-2.2"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      );

    case 'css':
      return (
        <span
          aria-hidden="true"
          className={`${tile} bg-[#2563EB] text-white`}
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
            <path
              d="M4.5 3.5h15l-1.4 15-6.1 2-6.1-2-1.4-15z"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path
              d="M8.5 8.5h7l-.4 3.5H10l.25 2.5 1.75.6 1.75-.6.2-1.5"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      );

    case 'vite':
      return (
        <span
          aria-hidden="true"
          className={`${tile} bg-[#646CFF] text-white`}
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
            <path
              d="M19.5 5.5 12.2 19a.4.4 0 0 1-.7 0L4.5 5.5a.4.4 0 0 1 .45-.58l6.85 1.25c.13.02.27.02.4 0L19.05 4.9a.4.4 0 0 1 .45.6Z"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinejoin="round"
            />
            <path
              d="M13.5 5.5 10.7 11h3.2l-2.3 4.8"
              stroke="#FDE047"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      );

    case 'tailwind css':
      return (
        <span
          aria-hidden="true"
          className={`${tile} bg-[#0EA5E9] text-white dark:bg-[#0C354A] dark:text-[#38BDF8]`}
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor">
            <path d="M12 6.5c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.09 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C15.61 7.65 14.5 6.5 12 6.5ZM7 12.5c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.91 1.35.98 1 2.09 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35-.98-1-2.09-2.15-4.59-2.15Z" />
          </svg>
        </span>
      );

    case 'motion':
      return (
        <span
          aria-hidden="true"
          className={`${tile} bg-[#FFF033] text-[#111113]`}
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
            <path d="M4.5 17.5 9.8 6.5h3.4L7.9 17.5H4.5Zm6.2 0L16 6.5h3.5l-5.3 11h-3.5Z" />
          </svg>
        </span>
      );

    case 'node.js':
      return (
        <span
          aria-hidden="true"
          className={`${tile} bg-[#689F63] text-white`}
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
            <path
              d="M12 3.2 19.6 7.6v8.8L12 20.8l-7.6-4.4V7.6L12 3.2Z"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <text
              x="12"
              y="14.5"
              textAnchor="middle"
              fill="currentColor"
              fontSize="7.2"
              fontWeight="700"
              fontFamily="ui-sans-serif, system-ui, sans-serif"
            >
              JS
            </text>
          </svg>
        </span>
      );

    case 'express':
      return (
        <span
          aria-hidden="true"
          className={`${tile} bg-[#111113] text-white border border-transparent dark:border-white/15`}
        >
          <span className="text-[15px] font-light tracking-[-0.04em]">ex</span>
        </span>
      );

    case 'gemini api':
    case 'gemini':
      return (
        <span
          aria-hidden="true"
          className={`${tile} bg-[#4F7DF3] text-white`}
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
            <path d="M12 2.5c.35 4.85 4.65 9.15 9.5 9.5-4.85.35-9.15 4.65-9.5 9.5-.35-4.85-4.65-9.15-9.5-9.5 4.85-.35 9.15-4.65 9.5-9.5Z" />
          </svg>
        </span>
      );

    case 'dotenv':
      return (
        <span
          aria-hidden="true"
          className={`${tile} bg-[#ECD53F] text-[#111113]`}
        >
          <span className="font-mono text-[10px] font-bold tracking-[-0.04em]">
            .ENV
          </span>
        </span>
      );

    case 'figma':
      return (
        <span
          aria-hidden="true"
          className={`${tile} bg-[#111113] border border-transparent dark:border-white/15`}
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
            <path d="M9 3h3v6H9a3 3 0 0 1 0-6Z" fill="#F24E1E" />
            <path d="M12 3h3a3 3 0 0 1 0 6h-3V3Z" fill="#FF7262" />
            <path d="M15 9a3 3 0 1 1 0 6 3 3 0 0 1 0-6Z" fill="#1ABCFE" />
            <path d="M9 9h3v6H9a3 3 0 0 1 0-6Z" fill="#A259FF" />
            <path d="M9 15h3v3a3 3 0 1 1-3-3Z" fill="#0ACF83" />
          </svg>
        </span>
      );

    case 'adobe xd':
      return (
        <span
          aria-hidden="true"
          className={`${tile} bg-[#470137] text-[#FF61F6] border border-transparent dark:border-[#FF61F6]/25`}
        >
          <span className="text-[14px] font-bold tracking-[-0.03em]">Xd</span>
        </span>
      );

    case 'illustrator':
      return (
        <span
          aria-hidden="true"
          className={`${tile} bg-[#330000] text-[#FF9A00] border border-transparent dark:border-[#FF9A00]/25`}
        >
          <span className="text-[14px] font-bold tracking-[-0.03em]">Ai</span>
        </span>
      );

    case 'framer':
      return (
        <span
          aria-hidden="true"
          className={`${tile} bg-[#111113] text-white border border-transparent dark:border-white/15`}
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
            <path d="M6.5 3.5h11v5.5H12L6.5 3.5Zm0 5.5H12l5.5 5.5h-11V9Zm0 5.5H12v6l-5.5-6Z" />
          </svg>
        </span>
      );

    case 'claude':
      return (
        <span
          aria-hidden="true"
          className={`${tile} bg-[#D97757] text-white`}
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
            <path
              d="M12 4v16M4 12h16M6.34 6.34l11.32 11.32M17.66 6.34 6.34 17.66"
              stroke="currentColor"
              strokeWidth="2.1"
              strokeLinecap="round"
            />
          </svg>
        </span>
      );

    case 'cursor':
      return (
        <span
          aria-hidden="true"
          className={`${tile} bg-[#18181B] text-white border border-transparent dark:border-white/15`}
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
            <path
              d="M12 3.5 19.5 7.8v8.4L12 20.5l-7.5-4.3V7.8L12 3.5Z"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <path
              d="M12 12 19.5 7.8M12 12v8.5M12 12 4.5 7.8"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      );

    case 'chatgpt':
      return (
        <span
          aria-hidden="true"
          className={`${tile} bg-[#10A37F] text-white`}
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
            <circle
              cx="12"
              cy="12"
              r="7.2"
              stroke="currentColor"
              strokeWidth="1.7"
            />
            <path
              d="M8.5 10.5 12 8.5l3.5 2v3L12 15.5l-3.5-2v-3Z"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      );

    case 'git':
      return (
        <span
          aria-hidden="true"
          className={`${tile} bg-[#F05032] text-white`}
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
            <circle cx="8" cy="6.5" r="2" fill="currentColor" />
            <circle cx="8" cy="17.5" r="2" fill="currentColor" />
            <circle cx="16.5" cy="9.5" r="2" fill="currentColor" />
            <path
              d="M8 8.5v7M8 12.5c0-1.5 1.2-2.2 3-2.5l3.5-.5"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        </span>
      );

    case 'github':
      return (
        <span
          aria-hidden="true"
          className={`${tile} bg-[#111113] text-white border border-transparent dark:border-white/15`}
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.49.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02A9.56 9.56 0 0 1 12 6.84c.85 0 1.71.11 2.5.34 1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 22 12c0-5.52-4.48-10-10-10Z" />
          </svg>
        </span>
      );

    case 'vs code':
      return (
        <span
          aria-hidden="true"
          className={`${tile} bg-[#007ACC] text-white`}
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
            <path
              d="m16.8 4.2 3 1.4v12.8l-3 1.4L7.2 12l9.6-7.8Z"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinejoin="round"
            />
            <path
              d="M4.2 8.7 9.8 12l-5.6 3.3"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      );

    case 'cal.com':
      return (
        <span
          aria-hidden="true"
          className={`${tile} bg-[#18181B] text-white border border-transparent dark:border-white/15`}
        >
          <span className="text-[12px] font-bold tracking-[-0.03em]">
            Cal
          </span>
        </span>
      );

    default:
      return (
        <span
          aria-hidden="true"
          className={`${tile} bg-[var(--surface)] text-[14px] font-semibold text-[var(--text-primary)]`}
        >
          {name.slice(0, 2).toUpperCase()}
        </span>
      );
  }
}
