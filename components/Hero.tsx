"use client";

import React from "react";
import Image from "next/image";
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

export default function Hero(): JSX.Element {
  const scrollToContact = () => {
    const contactEl = document.querySelector('[aria-label="Contact"]');
    if (contactEl) {
      (contactEl as HTMLElement).scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      aria-label="Hero section"
      className={`w-full bg-[#F7F4EE] text-[#181818] py-10 px-6 sm:py-14 ${inter.className}`}
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
          <div className="order-2 lg:order-1 lg:pr-12">
            <h1
              className={`${cormorant.className} mb-3 text-6xl leading-tight tracking-tight sm:text-7xl lg:text-8xl`}
            >
              DYLAN PELLETIER
            </h1>
            <p className="mb-4 text-2xl font-medium text-[#181818]/90">REALTOR<sup className="align-super ml-1 text-base">®</sup></p>

            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={scrollToContact}
                className="inline-flex w-full items-center justify-center rounded-md border border-transparent bg-[#181818] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 sm:w-auto"
                aria-label="Buy a home - scroll to contact"
              >
                BUY A HOME
              </button>

              <button
                type="button"
                onClick={scrollToContact}
                className="inline-flex w-full items-center justify-center rounded-md border border-[#181818] bg-white px-6 py-3 text-sm font-semibold text-[#181818] shadow-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 sm:w-auto"
                aria-label="Sell a home - scroll to contact"
              >
                SELL A HOME
              </button>
            </div>

            <RevealOnScroll>
              <div className="mt-8 flex items-center justify-start">
                <div className="w-[280px] sm:w-[320px]">
                  <Image
                    src="/Black Sheep_Logo Left_Black.png"
                    alt="Black Sheep Realty logo"
                    width={330}
                    height={88}
                    className="object-contain"
                  />
                </div>
              </div>
            </RevealOnScroll>
          </div>

          <div className="order-1 flex items-start justify-center lg:order-2">
            <div className="relative w-[280px] max-w-[45vw] sm:w-[340px] lg:w-[440px]">
              <Image
                src="/headshot1.jpg"
                alt="Dylan Pelletier headshot"
                width={840}
                height={840}
                className="rounded-md object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
