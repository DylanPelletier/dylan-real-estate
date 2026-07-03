import React from "react";
import { Cormorant_Garamond, Inter } from "next/font/google";
import RevealOnScroll from "./RevealOnScroll";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export default function Contact(): JSX.Element {
  return (
    <section
      id="contact"
      aria-label="Contact"
      className={`${inter.className} bg-[#F7F4EE] text-[#181818] py-12 px-6 sm:py-16`}
    >
      <div className="mx-auto max-w-7xl">
        <header className="mx-auto mb-10 max-w-3xl text-center">
          <h2 className={`${cormorant.className} text-3xl leading-tight sm:text-4xl lg:text-5xl`}>
            Let's Connect
          </h2>
        </header>

        <div className="mx-auto grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <a
            href="https://instagram.com/dylanpelletierr"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 rounded-lg bg-white p-6 shadow-md hover:shadow-lg focus:outline-none focus-visible:ring-2"
            aria-label="Instagram - @dylanpelletierr"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-md bg-[#F7F4EE]">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#181818"
                strokeWidth="1.5"
                className="h-6 w-6"
                aria-hidden
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="3.2" />
                <circle cx="17.5" cy="6.5" r="0.5" />
              </svg>
            </span>

            <div>
              <p className="text-sm font-medium">Instagram</p>
              <p className="text-base font-semibold">@dylanpelletierr</p>
            </div>
          </a>

          <a
            href="mailto:Dylan@blacksheeprealty.ca"
            className="flex items-center gap-4 rounded-lg bg-white p-6 shadow-md hover:shadow-lg focus:outline-none focus-visible:ring-2"
            aria-label="Email Dylan"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-md bg-[#F7F4EE]">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#181818"
                strokeWidth="1.5"
                className="h-6 w-6"
                aria-hidden
              >
                <path d="M3 7.5v9A2.5 2.5 0 0 0 5.5 19h13a2.5 2.5 0 0 0 2.5-2.5v-9" />
                <polyline points="3 7.5 12 13 21 7.5" />
              </svg>
            </span>

            <div>
              <p className="text-sm font-medium">Email</p>
              <p className="text-base font-semibold">Dylan@blacksheeprealty.ca</p>
            </div>
          </a>

          <a
            href="tel:7803404453"
            className="flex items-center gap-4 rounded-lg bg-white p-6 shadow-md hover:shadow-lg focus:outline-none focus-visible:ring-2"
            aria-label="Phone Dylan"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-md bg-[#F7F4EE]">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#181818"
                strokeWidth="1.5"
                className="h-6 w-6"
                aria-hidden
              >
                <path d="M22 16.92V20a2 2 0 0 1-2.18 2A19.86 19.86 0 0 1 3 5.18 2 2 0 0 1 5 3h3.09a1 1 0 0 1 1 .75c.12.74.36 1.44.7 2.1a1 1 0 0 1-.24 1.05L8.91 8.91a16 16 0 0 0 6.18 6.18l1.01-1.01a1 1 0 0 1 1.05-.24c.66.34 1.36.58 2.1.7a1 1 0 0 1 .75 1V22z" />
              </svg>
            </span>

            <div>
              <p className="text-sm font-medium">Phone</p>
              <p className="text-base font-semibold">780-340-4453</p>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
