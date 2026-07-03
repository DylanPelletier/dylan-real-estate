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

export default function Footer(): JSX.Element {
  return (
    <footer aria-label="Footer" className={`bg-[#181818] text-[#F7F4EE] ${inter.className}`}>
      <div className="mx-auto w-full max-w-[1100px] px-6">
        <div className="border-t border-white/5" />

        <div className="mx-auto flex max-w-[1100px] flex-col items-center gap-6 py-8 text-center">
          <div className="space-y-1">
            <p className={`${cormorant.className} text-base font-medium`}>© Dylan Pelletier Real Estate</p>
            <p className="text-sm font-semibold">Black Sheep Realty</p>
            <p className="mt-2 text-sm italic">"The People Person's Real Estate People."</p>
          </div>

          <div className="mt-6 w-full">
            <div className="mx-auto max-w-[980px] text-left text-[13px] leading-6 text-[#F7F4EE]/90">
              <p className="mb-4">
                Information Courtesy of Black Sheep Realty &amp; Dylan Pelletier Real Estate. This
                website is not intended to solicit buyers or sellers already under contract with
                another brokerage.
              </p>

              <p className="mb-4">
                REALTOR®, MLS®, and REALTOR.ca are property of the Canadian Real Estate
                Association. Information deemed reliable but not guaranteed.
              </p>

              <p className="mb-4">
                "Commission savings" are based on comparing our commissions to a commission of 7% on
                the first $100,000 and 3% on the balance. "Saving thousands on commissions" is
                based on comparing our 1% listing fee to a commission of 3.5% on the first
                $100,000 and 1.5% on the remaining balance of the sale price + GST. These numbers
                are used as examples based on their prevalence in the market. Fees are not fixed
                and all commissions are negotiable.
              </p>

              <p className="mb-4">
                Commissions are negotiable in the province of Alberta. We refer to "traditional
                agents" and "traditional fees" to describe the 7/3 and 3.5/1.5 fee models outlined
                above, which are common in the markets in which we operate, but this does not imply
                or assume that any other brokerage charges these commissions.
              </p>

              <p className="mb-4">
                All commissions are subject to a minimum fee. In Edmonton and the surrounding area,
                we charge 1% of the sale price + GST, or for homes with a list price under $400,000,
                a flat fee of $4,000 + GST on the listing side. Our packages apply only when Black
                Sheep Realty is the listing brokerage and do not include the cooperating commission
                paid to the buyer's brokerage.
              </p>

              <p>
                REALTOR®, MLS®, and REALTOR.ca trademarks are owned or controlled by The Canadian
                Real Estate Association (CREA) and identify real estate professionals who are
                members of CREA and/or the quality of services they provide.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
