"use client";

import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { IconPlate } from "@/components/primitives/IconPlate";
import { profile, socials } from "@/data/site";
import { SectionHeader } from "@/components/primitives/SectionHeader";
import { SplitText } from "@/components/primitives/SplitText";
import { Reveal, Stagger } from "@/components/primitives/Reveal";
import { Magnetic } from "@/components/primitives/Magnetic";

const details = [
  { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { icon: Phone, label: "Phone", value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
  { icon: MapPin, label: "Location", value: profile.location, href: undefined },
];

export function Contact() {
  return (
    <section id="contact" className="relative scroll-mt-20 pt-14 pb-10 md:pt-24">
      <div className="u-container">
        <SectionHeader num="08" label="Contact" title="Say hello." />

        <div className="mt-10 md:mt-20">
          <SplitText
            as="p"
            text={"Got something that needs to\nscale, ship, or survive a\nMonday morning? Let's talk."}
            by="word"
            stagger={0.035}
            className="u-display u-fluid-statement text-bone"
          />
        </div>

        {/* The primary call — a full-width row that floods with the accent on hover */}
        <Reveal className="mt-10 md:mt-20">
          <Magnetic strength={0.08}>
            <a
              href={`mailto:${profile.email}`}
              data-cursor="hover"
              className="group relative flex items-center justify-between gap-4 overflow-hidden rounded-2xl border border-edge px-5 py-6 sm:px-6 sm:py-8 md:px-10 md:py-12"
            >
              <span
                aria-hidden
                className="absolute inset-0 origin-bottom scale-y-0 bg-signal transition-transform duration-[700ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100"
              />
              <span className="relative z-10 grid overflow-hidden">
                <span className="u-display col-start-1 row-start-1 text-[clamp(1.05rem,3.6vw,2.6rem)] whitespace-nowrap text-bone transition-transform duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-[110%]">
                  {profile.email}
                </span>
                <span
                  aria-hidden
                  className="u-display col-start-1 row-start-1 translate-y-[110%] text-[clamp(1.05rem,3.6vw,2.6rem)] whitespace-nowrap text-void transition-transform duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0"
                >
                  Write to me
                </span>
              </span>
              <span className="relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-edge text-bone transition-colors duration-500 group-hover:border-void group-hover:bg-void group-hover:text-signal sm:h-12 sm:w-12 md:h-16 md:w-16">
                <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:h-5 sm:w-5 md:h-6 md:w-6" strokeWidth={1.5} />
              </span>
            </a>
          </Magnetic>
        </Reveal>

        <div className="mt-14 grid items-start gap-12 lg:grid-cols-12">
          <Stagger className="grid gap-px overflow-hidden rounded-2xl border border-edge bg-edge sm:grid-cols-3 lg:col-span-7">
            {details.map((detail) => {
              const Icon = detail.icon;
              const inner = (
                <>
                  <span className="flex items-center gap-2.5">
                    <Icon className="h-3.5 w-3.5 text-signal" strokeWidth={1.75} />
                    <span className="u-mono text-dim">{detail.label}</span>
                  </span>
                  <span className="mt-4 block text-[15px] leading-snug text-bone">{detail.value}</span>
                </>
              );
              return (
                <Stagger.Item key={detail.label} className="bg-ink">
                  {detail.href ? (
                    <a
                      href={detail.href}
                      data-cursor="hover"
                      className="block h-full p-6 transition-colors duration-500 hover:bg-raise"
                    >
                      {inner}
                    </a>
                  ) : (
                    <div className="h-full p-6">{inner}</div>
                  )}
                </Stagger.Item>
              );
            })}
          </Stagger>

          <div className="lg:col-span-5">
            <span className="u-mono text-dim">Elsewhere</span>
            <ul className="mt-5">
              {socials.map((social, index) => (
                <Reveal as="li" key={social.label} delay={index * 0.05} y={14}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    data-cursor="hover"
                    className="group flex items-center justify-between border-b border-edge py-4"
                  >
                    <span className="flex items-center gap-3.5">
                      <IconPlate src={social.icon} size="md" className="transition-transform duration-500 group-hover:scale-105" />
                      <span className="flex flex-wrap items-baseline gap-x-3">
                        <span className="text-base text-bone transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1">
                          {social.label}
                        </span>
                        <span className="u-mono text-dim">{social.handle}</span>
                      </span>
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-dim transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-signal"
                      strokeWidth={1.75}
                    />
                  </a>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
