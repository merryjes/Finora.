
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const quotes = [
  {
    text: "Great things are done by a series of small things brought together.",
    author: "Vincent van Gogh",
  },
  {
    text: "Beware of little expenses. A small leak will sink a great ship.",
    author: "Benjamin Franklin",
  },
  {
    text: "It is not enough to be busy; so are the ants. The question is: What are we busy about?",
    author: "Henry David Thoreau",
  },
];

export default function WelcomePage() {
  const [showSplash, setShowSplash] = useState(true);
  const [quoteIndex, setQuoteIndex] = useState(0);

  useEffect(() => {
    const splashTimer = window.setTimeout(() => {
      setShowSplash(false);
    }, 2400);

    const quoteTimer = window.setInterval(() => {
      setQuoteIndex((current) => (current + 1) % quotes.length);
    }, 6000);

    return () => {
      window.clearTimeout(splashTimer);
      window.clearInterval(quoteTimer);
    };
  }, []);

  return (
    <main className="relative min-h-screen overflow-hidden bg-white text-[#202923]">
      {showSplash ? (
        <section
          className="absolute inset-0 flex items-center justify-center bg-white"
          aria-label="finora opening"
        >
          <h1 className="animate-finora-splash text-5xl font-semibold tracking-[-0.07em] text-[#24563B] sm:text-6xl">
            finora.
          </h1>
        </section>
      ) : (
        <section className="flex min-h-screen flex-col items-center justify-center px-6 py-16 text-center">
          <div className="animate-finora-welcome w-full max-w-xl">
            <Link
              href="/"
              className="inline-block text-3xl font-semibold tracking-[-0.07em] text-[#24563B]"
              aria-label="finora home"
            >
              finora.
            </Link>

            <div className="mx-auto mt-16 max-w-lg">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#66836D]">
                A clearer way forward
              </p>

              <h2 className="mt-5 text-4xl font-semibold leading-tight tracking-[-0.05em] sm:text-5xl">
                Welcome to a better way of managing your finances.
              </h2>

              <p className="mx-auto mt-5 max-w-md text-base leading-7 text-[#778078]">
                A thoughtful space to organize your records, understand your
                numbers, and move your business forward.
              </p>
            </div>

            <div className="mx-auto mt-10 flex w-full max-w-sm flex-col gap-3">
              <Link
                href="/signup"
                className="rounded-xl bg-[#24563B] px-6 py-4 text-sm font-semibold text-white transition duration-200 hover:bg-[#1B432D] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#24563B]"
              >
                Get started
              </Link>

              <Link
                href="/login"
                className="rounded-xl border border-[#DDE5DE] bg-white px-6 py-4 text-sm font-semibold text-[#24563B] transition duration-200 hover:bg-[#F5F8F5] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#24563B]"
              >
                Sign in
              </Link>
            </div>

            <div className="mx-auto mt-20 min-h-24 max-w-md">
              <div className="h-px w-10 mx-auto bg-[#DDE5DE]" />

              <p className="mt-6 text-sm leading-6 text-[#68736B] transition-opacity duration-500">
                “{quotes[quoteIndex].text}”
              </p>

              <p className="mt-3 text-xs font-medium text-[#24563B]">
                — {quotes[quoteIndex].author}
              </p>
            </div>
          </div>

          <footer className="absolute bottom-6 text-xs text-[#A0A9A1]">
            © 2026 finora. All rights reserved.
          </footer>
        </section>
      )}

      <style jsx global>{`
        @keyframes finoraSplash {
          0% {
            opacity: 0;
            transform: translateY(8px);
          }
          25% {
            opacity: 1;
            transform: translateY(0);
          }
          70% {
            opacity: 1;
            transform: translateY(0);
          }
          100% {
            opacity: 0;
            transform: translateY(-8px);
          }
        }

        @keyframes finoraWelcome {
          from {
            opacity: 0;
            transform: translateY(12px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-finora-splash {
          animation: finoraSplash 2.4s ease-in-out both;
        }

        .animate-finora-welcome {
          animation: finoraWelcome 0.8s ease-out both;
        }

        @media (prefers-reduced-motion: reduce) {
          .animate-finora-splash,
          .animate-finora-welcome {
            animation: none;
          }
        }
      `}</style>
    </main>
  );
}
