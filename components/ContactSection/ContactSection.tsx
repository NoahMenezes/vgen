"use client";

import { useMediaQuery } from "@react-hook/media-query";
import ContactDesktop from "./ContactDesktop";
import ContactMobile from "./ContactMobile";

export default function ContactSection() {
const isDesktop = useMediaQuery("(min-width: 1024px)");
  return (
    <section className="relative flex min-h-screen w-full bg-black selection:bg-white/30 p-2 lg:h-screen lg:overflow-hidden lg:p-4 z-20">
      <div className="flex w-full h-full gap-4 relative">
       {!isDesktop ? <ContactMobile/>:<ContactDesktop/> }
      </div>
    </section>
  );
}
