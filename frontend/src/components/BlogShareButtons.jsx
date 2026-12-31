
"use client";

import { useState, useSyncExternalStore } from "react";

function LinkedInIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="currentColor"
    >
      <path d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5ZM.5 8h4V23h-4V8Zm7.5 0h3.83v2.05h.05c.53-1 1.84-2.05 3.78-2.05C19.7 8 20.5 10.66 20.5 14.12V23h-4v-7.87c0-1.88-.03-4.3-2.62-4.3-2.62 0-3.02 2.05-3.02 4.17V23h-4V8H8Z" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="currentColor"
    >
      <path d="M22 12.06C22 6.48 17.52 2 11.94 2S2 6.48 2 12.06c0 5.02 3.66 9.19 8.44 9.94v-7.03H7.9v-2.91h2.54V9.84c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.23.2 2.23.2v2.45h-1.26c-1.24 0-1.63.77-1.63 1.56v1.9h2.78l-.44 2.91h-2.34V22C18.34 21.25 22 17.08 22 12.06Z" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="currentColor"
    >
      <path d="M18.9 2H22l-6.78 7.75L23.2 22h-6.25l-4.9-6.4L6.45 22H3.34l7.25-8.29L2.95 2h6.4l4.43 5.86L18.9 2Zm-1.1 17.84h1.72L8.42 4.05H6.57l11.23 15.79Z" />
    </svg>
  );
}

function LinkIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M10 13a5 5 0 0 0 7.07 0l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.07 0l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </svg>
  );
}

function subscribeToUrl() {
  return () => {};
}

function getCurrentUrl() {
  return window.location.href;
}

function getServerUrl() {
  return "";
}

export default function BlogShareButtons({ title = "" }) {
  const currentUrl = useSyncExternalStore(
    subscribeToUrl,
    getCurrentUrl,
    getServerUrl
  );

  const [copied, setCopied] = useState(false);

  const encodedUrl = encodeURIComponent(currentUrl);
  const encodedTitle = encodeURIComponent(title);

  const linkedInShareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`;
  const facebookShareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`;
  const twitterShareUrl = `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`;

  async function handleCopyLink() {
    if (!currentUrl) return;

    try {
      await navigator.clipboard.writeText(currentUrl);
      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 1800);
    } catch {
      setCopied(false);
    }
  }

  const buttonClass =
    "inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/80 px-4 py-2 text-sm font-semibold text-slate-300 transition hover:border-blue-500/50 hover:text-white";

  return (
    <div className="mt-10 flex flex-wrap items-center gap-3">
      <p className="w-full text-sm font-medium text-slate-400 sm:w-auto">
        Share this blog:
      </p>

      <a
        href={linkedInShareUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={buttonClass}
      >
        <LinkedInIcon />
        LinkedIn
      </a>

      <a
        href={facebookShareUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={buttonClass}
      >
        <FacebookIcon />
        Facebook
      </a>

      <a
        href={twitterShareUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={buttonClass}
      >
        <XIcon />X
      </a>

      <button
        type="button"
        onClick={handleCopyLink}
        className={buttonClass}
      >
        <LinkIcon />
        {copied ? "Copied!" : "Copy Link"}
      </button>
    </div>
  );
}
