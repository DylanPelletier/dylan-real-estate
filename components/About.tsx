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

export default function About(): JSX.Element {
  return (
    <section
      aria-label="About"
      className={`${inter.className} bg-[#F7F4EE] text-[#181818] py-12 px-6 sm:py-16`}
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto grid items-center gap-5 lg:grid-cols-2">
          <figure className="order-2 lg:order-1">
            <div className="mx-auto max-w-md overflow-hidden rounded-lg shadow-md lg:max-w-full">
              <RevealOnScroll>
                <Image
                  src="/about%20me.jpg"
                  alt="Dylan Pelletier"
                  width={1200}
                  height={1200}
                  className="w-full h-auto object-cover"
                />
              </RevealOnScroll>
            </div>
          </figure>

          <div className="order-1 prose mx-auto max-w-2xl text-lg leading-relaxed lg:order-2 lg:text-xl">
            <RevealOnScroll delay={80}>
              <h2 className={`${cormorant.className} mb-3 text-3xl leading-tight sm:text-4xl lg:text-5xl`}>
                About Dylan
              </h2>
              <p>
                Buying or selling a home is one of life's biggest financial decisions. My goal is to
                make that process clear, straightforward, and enjoyable through honest advice,
                responsive communication, and modern marketing. Whether you're purchasing your first
                home, preparing to sell, or simply exploring your options, I'd love the opportunity to
                help.
              </p>
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
}
