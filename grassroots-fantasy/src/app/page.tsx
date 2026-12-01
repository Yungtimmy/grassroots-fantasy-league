export const dynamic = "force-dynamic";

import Link from "next/link";
import { redirect } from "next/navigation";
import { getAuthUser } from "@/lib/auth";
import { CometMark } from "@/components/brand/comet-mark";
import { HoloSwirl } from "@/components/brand/holo-swirl";

const cards = [
  { src: "/landing/REPLACE-card-player-1.svg", name: "Striker", kit: "bg-[#e7f8c4]" },
  { src: "/landing/REPLACE-card-player-2.svg", name: "Midfield", kit: "bg-[#d9f5ea]" },
  { src: "/landing/REPLACE-card-player-3.svg", name: "Defence", kit: "bg-[#efe7ff]" },
  { src: "/landing/REPLACE-card-player-4.svg", name: "Keeper", kit: "bg-[#f3ffe0]" },
  { src: "/landing/REPLACE-card-player-1.svg", name: "Winger", kit: "bg-[#e7f8c4]" },
];

export default async function HomePage() {
  const user = await getAuthUser();
  if (user) redirect("/dashboard");

  return (
    <div className="bg-white">
      <section className="relative overflow-hidden">
        <div className="relative h-[220px] sm:h-[280px] md:h-[340px]">
          <div className="absolute inset-0 bg-gradient-to-r from-[#c6f432] via-[#7dce3a] to-[#14967a]" />
          <div className="absolute inset-y-0 left-0 flex items-end pl-2 sm:pl-10 md:pl-16">
            <img
              src="/landing/REPLACE-hero-player-left.svg"
              alt="Placeholder footballer in a green kit. Replace public/landing/REPLACE-hero-player-left.svg"
              className="h-[92%] w-auto object-contain"
            />
            <img
              src="/landing/REPLACE-hero-player-right.svg"
              alt="Placeholder footballer in a green patterned kit. Replace public/landing/REPLACE-hero-player-right.svg"
              className="-ml-8 h-[98%] w-auto object-contain sm:-ml-6"
            />
          </div>
          <CometMark className="pointer-events-none absolute right-[-28%] top-1/2 h-[115%] w-auto -translate-y-1/2 text-white sm:right-[-18%] md:right-[-8%] md:h-[130%]" />
        </div>
      </section>

      <section className="relative z-10 mx-auto -mt-8 max-w-3xl px-4 md:-mt-14">
        <div className="overflow-hidden rounded-[24px] bg-[#111] px-5 py-7 text-white shadow-[0_18px_50px_rgba(17,17,17,0.18)] sm:px-8 md:px-12 md:py-10">
          <div className="relative mb-2 flex h-36 items-center justify-center md:h-44">
            <HoloSwirl className="absolute inset-x-0 top-0 h-full w-full" />
            <CometMark className="relative z-10 h-24 w-auto text-white md:h-28" />
          </div>
          <h1 className="text-center font-display text-[1.65rem] font-semibold leading-[1.15] tracking-tight sm:text-4xl">
            Register to Play Grassroots Fantasy League
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-center text-sm leading-relaxed text-white/90 md:text-[15px]">
            Grassroots Fantasy League (GRFL) is a multi-competition fantasy football platform designed to bring organized grassroots football competitions universities, polytechnics, academies, community leagues, departmental tournaments and other verified local competitions into one digital ecosystem.
          </p>
          <div className="mt-6 flex gap-3">
            <Link
              href="/auth/login"
              className="flex h-12 flex-1 items-center justify-center rounded-full border border-white bg-transparent text-sm font-semibold text-white"
            >
              Log in
            </Link>
            <Link
              href="/auth/register"
              className="flex h-12 flex-1 items-center justify-center rounded-full bg-white text-sm font-semibold text-[#111]"
            >
              Register now
            </Link>
          </div>
        </div>
      </section>

      <section className="mt-8 rounded-t-[28px] bg-gradient-to-r from-[#c6f432] via-[#2dd4bf] to-[#7c3aed] px-4 pb-10 pt-6 md:mt-12 md:rounded-t-[36px]">
        <div className="mx-auto flex max-w-6xl gap-3 overflow-x-auto pb-2 md:justify-center">
          {cards.map((card, index) => (
            <article
              key={`${card.name}-${index}`}
              className="w-[132px] shrink-0 overflow-hidden rounded-2xl border border-white/70 bg-white shadow-md md:w-[160px]"
            >
              <div className={`flex h-[150px] items-end justify-center ${card.kit}`}>
                <img src={card.src} alt="" className="h-[140px] w-auto object-contain" />
              </div>
              <div className="bg-[#157a3a] px-2 py-2 text-center">
                <p className="text-xs font-bold text-white">{card.name}</p>
                <p className="text-[9px] font-medium uppercase tracking-wide text-white/80">Placeholder</p>
              </div>
            </article>
          ))}
        </div>
        <p className="mx-auto mt-4 max-w-xl text-center text-[11px] font-semibold text-[#111]/70">
          Player art is a placeholder. Replace the files in public/landing/ (names start with REPLACE-).
        </p>
      </section>
    </div>
  );
}
