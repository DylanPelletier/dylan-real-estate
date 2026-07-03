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

export default function Commission(): JSX.Element {
  return (
    <section
      aria-label="Commission"
      className={`${inter.className} bg-[#F7F4EE] text-[#181818] py-10 px-6 sm:py-14`}
    >
      <div className="mx-auto max-w-7xl">
        <header className="mx-auto mb-6 max-w-3xl text-center">
          <h2 className={`${cormorant.className} text-3xl leading-tight sm:text-4xl lg:text-5xl`}>
            List Your Home for as Low as <span className="font-sans text-[2.9rem] sm:text-[3.4rem] lg:text-[4rem] font-semibold">1%</span>
          </h2>
        </header>

        <div className="mx-auto grid gap-6 lg:grid-cols-2 lg:items-start">
          <figure className="flex items-center justify-center">
            <div className="w-full max-w-3xl rounded-lg shadow-soft overflow-hidden">
              <RevealOnScroll>
                <Image
                  src="/commission%20breakdown.avif"
                  alt="Commission breakdown"
                  width={1600}
                  height={1000}
                  className="w-full h-auto object-cover"
                />
              </RevealOnScroll>
            </div>
          </figure>

          <figure className="flex flex-col items-center justify-center">
            <div className="w-full max-w-3xl rounded-lg shadow-soft overflow-hidden">
              <RevealOnScroll delay={80}>
                <Image
                  src="/commission%202.avif"
                  alt="Commission details"
                  width={1600}
                  height={1000}
                  className="w-full h-auto object-cover"
                />
              </RevealOnScroll>
            </div>
          </figure>
        </div>

        <div className="mx-auto mt-6 max-w-3xl">
          <div className="grid gap-6 lg:grid-cols-[auto_1fr] lg:items-center">
            <RevealOnScroll>
              <div className="flex justify-start lg:justify-start">
                <div className="w-[260px] sm:w-[280px] lg:w-[300px]">
                  <Image
                    src="/Black Sheep Assets_NO BS_Blue.png"
                    alt="Black Sheep Realty logo"
                    width={320}
                    height={92}
                    className="object-contain"
                  />
                </div>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={80}>
              <div className="lg:pl-0">
                <p className="text-lg leading-relaxed text-[#181818]/90">
                  Black Sheep Realty offers a modern low-commission model without sacrificing the quality of
                  service. Clients still receive professional photography, MLS® exposure, strategic
                  marketing, expert negotiation, and full-service representation from start to finish.
                </p>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
}

