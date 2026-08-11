"use client";

import Image from "next/image";
import { Mail } from "lucide-react";
import { TEAM_MEMBERS } from "@/lib/site-content";

type Props = {
  className?: string;
};

/** Same team grid used on the homepage — reused on About and elsewhere. */
export default function TeamGrid({ className = "" }: Props) {
  return (
    <div className={`w-full mt-12 max-w-[1200px] mx-auto px-4 ${className}`}>
      <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {TEAM_MEMBERS.map((member, index) => (
          <div key={member.id} className="group overflow-hidden">
            <div className="relative h-96 w-full overflow-hidden rounded-md transition-all duration-500 group-hover:rounded-xl">
              <Image
                className="h-full w-full object-cover object-top"
                src={member.image}
                alt={`${member.name}, ${member.role} at Vgen studio, Goa`}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                loading={index === 0 ? "eager" : "lazy"}
                priority={index === 0}
              />
            </div>
            <div className="px-2 pt-4 pb-2 flex justify-between items-start">
              <div className="flex flex-col max-w-[75%] pr-2">
                <h3 className="text-base font-medium transition-all duration-500 group-hover:tracking-wider text-white">
                  {member.name}
                </h3>
                <span className="text-white/60 mt-1 text-sm leading-snug md:translate-y-6 md:opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  {member.role}
                </span>
              </div>
              <div className="flex flex-col items-end gap-3 flex-shrink-0">
                <span className="text-xs text-white/40">_0{index + 1}</span>
                <div className="flex items-center gap-2 mt-1">
                  {member.social.instagram && (
                    <a
                      href={member.social.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white bg-white/20 p-2 rounded-full hover:bg-white/30 transition-colors shadow-sm"
                      aria-label={`${member.name} on Instagram`}
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                      </svg>
                    </a>
                  )}
                  {member.social.linkedin && (
                    <a
                      href={member.social.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white bg-white/20 p-2 rounded-full hover:bg-white/30 transition-colors shadow-sm"
                      aria-label={`${member.name} on LinkedIn`}
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                      </svg>
                    </a>
                  )}
                </div>
              </div>
            </div>
            <div className="px-2 pb-4 pt-1.5 flex flex-col gap-2">
              <p className="text-[13px] text-white/50 leading-relaxed font-sans">
                {member.desc}
              </p>
              <a
                href="mailto:support@vgen.studio"
                className="inline-flex items-center gap-1.5 text-xs text-white/30 hover:text-white/80 transition-colors duration-150 font-sans self-start"
              >
                <Mail className="w-3.5 h-3.5" />
                support@vgen.studio
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
