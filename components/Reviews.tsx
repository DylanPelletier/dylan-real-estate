import React from "react";
import Image from "next/image";
import { Cormorant_Garamond, Inter } from "next/font/google";
import RevealOnScroll from "./RevealOnScroll";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
  display: "swap",
});

export default function Reviews() {
  return (
    <section
      id="reviews"
      aria-label="Client Reviews"
      className={`${inter.className} bg-[#F7F4EE] text-[#181818] px-6 py-12 sm:py-16`}
    >
      <div className="mx-auto max-w-7xl">
        <header className="mx-auto mb-8 max-w-3xl text-center sm:mb-10">
          <RevealOnScroll>
            <h2 className={`${cormorant.className} text-3xl leading-tight sm:text-4xl lg:text-5xl`}>
              What My Clients Are Saying
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-[#181818]/75 sm:text-lg">
              Real experiences from buyers and sellers I've had the pleasure of working with.
            </p>
          </RevealOnScroll>
        </header>

        <div className="grid gap-6 md:grid-cols-2 md:items-start">
          <figure className="group">
            <RevealOnScroll>
              <div className="overflow-hidden rounded-lg bg-white shadow-md transition duration-300 ease-out group-hover:-translate-y-1 group-hover:shadow-xl">
                <Image
                  src="/review%201.png"
                  alt="Client review testimonial"
                  width={1224}
                  height={576}
                  sizes="(max-width: 767px) 100vw, 50vw"
                  className="h-auto w-full object-contain"
                />
              </div>
            </RevealOnScroll>
          </figure>

          <figure className="group">
            <RevealOnScroll delay={80}>
              <div className="overflow-hidden rounded-lg bg-white shadow-md transition duration-300 ease-out group-hover:-translate-y-1 group-hover:shadow-xl">
                <Image
                  src="/review%202.png"
                  alt="Client review testimonial"
                  width={1220}
                  height={374}
                  sizes="(max-width: 767px) 100vw, 50vw"
                  className="h-auto w-full object-contain"
                />
              </div>
            </RevealOnScroll>
          </figure>
        </div>
      </div>
    </section>
  );
}
