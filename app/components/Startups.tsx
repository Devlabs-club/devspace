import { ArrowUpRight } from "@geist-ui/icons";
import React from "react";
function Startups({ className }: { className: string }) {
  return (
    <section className="relative mt-24 mx-6 md:mx-0   md:px-0 pb-24 overflow-hidden carousel-pause-on-hover">
      <div className="relative">
        <div className="flex gap-8">
          <BentoGrid className="md:flex " />
          <BentoGrid className="md:flex hidden" />
        </div>

        {/* Left fade overlay */}
        <div className="hidden md:block absolute left-0 top-0 h-full w-32 pointer-events-none bg-linear-to-r from-black to-transparent z-10"></div>

        {/* Right fade overlay */}
        <div className="hidden md:block absolute right-0 top-0 h-full w-32 pointer-events-none bg-linear-to-l from-black to-transparent z-10"></div>
      </div>
    </section>
  );
}

const BENTO_STARTUPS = {
  clozyt: {
    name: "Clozyt",
    industry: "Fashion Tech",
    website: "https://clozyt.com",
    logo: "https://clozyt.com/logos/logo.png",
    videoUrl:
      "https://cdn.coverr.co/videos/coverr-soft-neon-lights-6332/1080p.mp4",
    description:
      "AI-powered fashion discovery platform helping users find their perfect style through personalized recommendations and virtual try-ons.",
  },
  obotiq: {
    name: "Obotiq",
    slug: "",
    industry: "Robotics",
    website: "https://obotiqlabs.com/",
    image:
      "https://customer-assets.emergentagent.com/job_fc2220b9-0904-4b87-9c87-41a4c0f3cf0d/artifacts/1b6wlluq_Asset%2021%404x.png",

    videoUrl: "https://cdn.coverr.co/videos/coverr-prism-lights-4696/1080p.mp4",
    description:
      "Obotiq builds the software behind our service robots — managing diner profiles, waitlists, payments, and AI personalization. By owning both hardware and software, we create a seamless, humanlike dining experience.",
  },
  trezzit: {
    name: "Trezzit",
    industry: "Fin Tech",
    website: "https://trezzit.com",
    image: "https://trezzit.com/trezzit%20icon%20square%20final.png",
    videoUrl: "https://cdn.coverr.co/videos/coverr-amber-lights-4651/1080p.mp4",
    description:
      "Trezzit is a smart money app for roommates and friends to track shared expenses, split bills, and manage monthly budgets—all in one place.",
  },
  stilled: {
    name: "Stilled",
    industry: "Fashion Tech",
    website: "https://thestiled.com/",
    videoUrl:
      "https://cdn.coverr.co/videos/coverr-city-lights-timelapse-8077/1080p.mp4",
    description:
      "We are a SaaS-enabled marketplace for stylists and their clients: combining discovery, booking, and client management, while laying the foundation for AI-powered styling., , The program would sharpen our MVP through validation, refine our roadmap for STILED AI, and connect us with the resources needed to scale!",
  },
  clearcast: {
    name: "Clear Cast",
    industry: "Hardware",
    website: "https://clearcastrescue.com",
    videoUrl:
      "https://cdn.coverr.co/videos/coverr-rotating-lights-0006/1080p.mp4",
    description:
      "Rescue develops autonomous drone swarms that rapidly locate and assist people in emergencies—using AI, robotics, and swarm coordination to make rescues faster and safer.",
  },
  crunch: {
    name: "Crunch",
    industry: "Fitness Tech",
    website: "https://crunch-asu-landing.vercel.app/",
    videoUrl:
      "https://cdn.coverr.co/videos/coverr-blurred-neon-lights-7982/1080p.mp4",
    description:
      "Helping students stay consistent with fitness and nutrition through real accountability, AI-driven plans, and campus-based coaching pilots.",
  },
  ezera: {
    name: "Ezera AI",
    industry: "AI",
    website: "https://ezeraai.vercel.app",
    videoUrl:
      "https://cdn.coverr.co/videos/coverr-blurred-neon-lights-7982/1080p.mp4",
    description:
      "EzeraAI is a veteran-founded platform simplifying VA claims by unifying evidence gathering, record retrieval, and advocacy support into one transparent experience.",
  },

  spark: {
    name: "Spark QC Systems",
    image:
      "https://media.licdn.com/dms/image/v2/D560BAQHRewET7jgcZA/company-logo_200_200/B56ZWMv5F_HEAI-/0/1741823120062/spark_qc_systems_logo?e=1764806400&v=beta&t=XTy-tsypIiZ-HYP9-JidOclweaJNhs1nvurMvfYEtfo",
    industry: "Cybersecurity",
    website: "https://www.linkedin.com/company/spark-qc-systems/",
    videoUrl:
      "https://cdn.coverr.co/videos/coverr-blurred-neon-lights-7982/1080p.mp4",
    description:
      "We automate quality control by integrating scanning technology with real-time data visualization. Our connected software will transform our prototype into a powerful, market-ready solution.",
    subtitle: "spark-qc-systems",
  },

  dunk: {
    name: "Dunk Rank",
    industry: "Sports",
    image:
      "https://support-dunkrank.netlify.app/static/media/logo.9d7b7407b02a08544ed3.png",
    website: "https://support-dunkrank.netlify.app",
    videoUrl:
      "https://cdn.coverr.co/videos/coverr-blurred-neon-lights-7982/1080p.mp4",
    description:
      "The best app for ranking casual basketball players through 1v1 game results.",
  },
  nexus: {
    name: "Nexus Learn",
    industry: "Ed Tech",
    website: "https://preview--nexus-learn11.lovable.app/",
    videoUrl:
      "https://cdn.coverr.co/videos/coverr-blurred-neon-lights-7982/1080p.mp4",
    description:
      "Platform that would bring the power of the flipped classroom to high school students everywhere. Nexus Learn is just a place for video lectures; it would be a complete platform with interactive videos, social forums, and various teaching styles in the videos.",
  },
} as const;

// a classname parameter
function BentoGrid({ className }: { className: string }) {
  return (
    <>
      <div
        className={`flex md:flex-row flex-col gap-6 lg:gap-10 animate-scroll-left ${className}`}
      >
        {/* Column 1 */}
        <div className="flex flex-col gap-6 md:h-[620px] md:w-[357px]">
          <div className="flex-1 md:h-[238px] rounded-3xl border border-white/5 bg-linear-to-br from-neutral-900/80 via-neutral-900/70 to-neutral-950/90 p-6 md:p-8 backdrop-blur-md overflow-hidden relative group hover:border-white/10 transition-all duration-300">
            {/* Subtle glow effect */}
            <div className="absolute -top-20 -right-20 h-40 w-40 rounded-full bg-orange-500/10 blur-3xl group-hover:bg-orange-500/20 transition-all duration-500" />

            <div className="flex h-full flex-col justify-between relative z-10">
              <div className="flex flex-row items-start justify-between">
                <div className="flex flex-col gap-2">
                  <span className="text-xs uppercase tracking-[0.3em] text-orange-400/80 font-medium">
                    {BENTO_STARTUPS.clozyt.industry}
                  </span>
                  <h3 className="text-3xl font-semibold text-white md:text-4xl">
                    {BENTO_STARTUPS.clozyt.name}
                  </h3>
                </div>
                {/* Logo */}
                <div className="relative flex h-14 w-14 items-center justify-center rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 overflow-hidden">
                  <img
                    src={BENTO_STARTUPS.clozyt.logo}
                    alt={BENTO_STARTUPS.clozyt.name}
                    className="h-14 w-14 object-contain"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <p className="text-xs text-slate-300/80 leading-relaxed line-clamp-2">
                  {BENTO_STARTUPS.clozyt.description}
                </p>
                <a
                  href={BENTO_STARTUPS.clozyt.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center underline gap-2 text-sm text-slate-300/70 hover:text-orange-300 transition-colors group/link w-fit"
                >
                  <span>Visit Website</span>
                  <ArrowUpRight
                    size={16}
                    className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform"
                  />
                </a>
              </div>
            </div>
          </div>
          <div className="flex-1 md:h-[358px] rounded-3xl border border-white/5 bg-linear-to-br from-neutral-950 via-neutral-900 to-stone-900 p-6 md:p-8 shadow-2xl ">
            <div className="flex h-full flex-col justify-between">
              <div>
                <h3 className="mt-3 text-2xl font-semibold text-white md:text-3xl">
                  Try
                  {BENTO_STARTUPS.obotiq.name}
                </h3>
                <p className="mt-4 text-sm text-slate-200/80 md:text-base">
                  {BENTO_STARTUPS.obotiq.description}
                </p>
              </div>
              <div className="mt-5 flex items-center gap-4">
                <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl bg-zinc-950/80  ">
                  <div className="absolute inset-0 rounded-2xl bg-linear-to-br from-orange-400/40 via-orange-500/30 to-amber-400/40 blur-xl" />
                  <div className="flex flex-row justify-center items-center  h-16 w-16 rounded-2xl  bg-white backdrop-blur-sm">
                    <img
                      src={BENTO_STARTUPS.obotiq.image}
                      className="h-10 w-10  "
                    />
                  </div>
                </div>
                <div className="flex flex-col items-start gap-2">
                  <p className="mt-1 text-base font-medium text-white">
                    {BENTO_STARTUPS.obotiq.name}
                  </p>
                  <a
                    href={BENTO_STARTUPS.obotiq.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center underline gap-1 text-sm text-slate-300/70 hover:text-orange-300 transition-colors group/link w-fit"
                  >
                    View Website
                    <ArrowUpRight size={16} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Column 2 */}
        <div className="flex flex-col gap-6 md:h-[620px] md:w-[357px]">
          <div className="flex-1 md:h-[417px] overflow-hidden rounded-3xl border border-white/5 bg-neutral-900/70 p-8 shadow-2xl ">
            <div className="relative flex h-full flex-col justify-between">
              <div className="absolute -top-24 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-linear-to-r from-orange-400/40 via-orange-500/10 to-orange-400/10 blur-3xl" />
              <div className="relative">
                <a
                  href={BENTO_STARTUPS.clearcast.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center underline gap-1 text-sm text-slate-300/70 hover:text-orange-300 transition-colors group/link w-fit"
                >
                  View Website
                  <ArrowUpRight size={16} />
                </a>
                <h3 className="mt-4 text-4xl font-semibold text-white md:text-5xl">
                  {BENTO_STARTUPS.clearcast.name}
                </h3>
                <p className="mt-4 max-w-xs text-sm text-slate-200/80 md:text-base">
                  {BENTO_STARTUPS.clearcast.description}
                </p>
              </div>
            </div>
          </div>
          <div className="flex-1 md:h-[179px] rounded-3xl border border-white/5 bg-neutral-900/70 p-6 md:p-4 ">
            <div className="flex h-full flex-col justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-300/70">
                  {BENTO_STARTUPS.stilled.industry}
                </p>
                <h4 className="mt-2 text-lg font-semibold text-white">
                  {BENTO_STARTUPS.stilled.name}
                </h4>
                <a
                  href={BENTO_STARTUPS.stilled.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-slate-300/70 hover:text-orange-300 transition-colors underline items-center flex flex-row gap-1 w-fit"
                >
                  View
                  <ArrowUpRight size={16} />
                </a>
              </div>
              <div className="mt-6 flex  justify-between">
                <p className="text-xs ">{BENTO_STARTUPS.stilled.description}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Column 3 */}
        <div className="flex flex-col gap-6 md:h-[620px] md:w-[357px]">
          <a
            href={BENTO_STARTUPS.trezzit.website}
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="flex-2 md:h-[417px] overflow-hidden rounded-3xl border border-white/5 bg-neutral-900/70 p-8 shadow-2xl ">
              <div className="relative flex h-full flex-col justify-between">
                <div className="absolute -top-24 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-linear-to-r from-orange-400/40 via-orange-500/10 to-orange-400/10 blur-3xl" />
                <div className="relative">
                  <h3 className="mt-4 text-4xl font-semibold text-white md:text-5xl">
                    {BENTO_STARTUPS.trezzit.name}
                  </h3>
                  <p className="mt-4 max-w-xs text-sm text-slate-200/80 md:text-base">
                    {BENTO_STARTUPS.trezzit.description}
                  </p>
                </div>
                <div className="relative mt-5 flex justify-center">
                  <img
                    className="h-40 w-40 rounded-3xl border border-rose-200/20 bg-white/10 backdrop-blur-3xl shadow-[0_45px_90px_-30px] shadow-orange-500/50"
                    src={BENTO_STARTUPS.trezzit.image}
                  />
                </div>
              </div>
            </div>
          </a>
          <div className="flex-1 md:h-[238px] rounded-3xl border border-white/5 bg-neutral-900/70 p-6 md:p-8 ">
            <div className="flex h-full flex-col justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-orange-300/80">
                  {BENTO_STARTUPS.crunch.industry}
                </p>
                <h3 className="mt-3 text-3xl font-semibold text-white flex flex-row justify-between items-center">
                  {BENTO_STARTUPS.crunch.name}
                  <a
                    href={BENTO_STARTUPS.crunch.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-slate-300/70 hover:text-orange-300 transition-colors underline items-center flex flex-row gap-1"
                  >
                    View
                    <ArrowUpRight size={16} />
                  </a>
                </h3>
                <p className="mt-3 text-sm text-slate-200/80 md:text-base">
                  {BENTO_STARTUPS.crunch.description}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Column 4 */}
        <div className="flex flex-col gap-6 md:h-[620px] md:w-[357px]">
          <div className="flex-1 md:h-[238px] rounded-3xl border border-white/5 bg-neutral-900/70 p-6 md:p-8   backdrop-blur-md">
            <div className="flex h-full flex-col justify-between">
              <div className="flex flex-row justify-between items-center">
                <div className="flex flex-col gap-2">
                  <a
                    href={BENTO_STARTUPS.ezera.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center underline gap-1 text-sm text-slate-300/70 hover:text-orange-300 transition-colors group/link w-fit"
                  >
                    View Website
                    <ArrowUpRight size={16} />
                  </a>
                  <h3 className="text-3xl font-semibold text-white md:text-4xl">
                    {BENTO_STARTUPS.ezera.name}
                  </h3>
                </div>
                <div className="h-10 aspect-square rounded-full bg-linear-to-br from-amber-400 via-orange-500 to-orange-400 shadow-inner shadow-black/30"></div>
              </div>

              <div className="mt-2 flex flex-row items-center gap-4">
                <p className="text-xs text-slate-300/70">
                  {BENTO_STARTUPS.ezera.description}
                </p>
              </div>
            </div>
          </div>
          <div className="flex-1 md:h-[358px] rounded-3xl border border-white/5 bg-linear-to-br from-neutral-950 via-neutral-900 to-stone-900 p-6 md:p-8 shadow-2xl ">
            <div className="flex h-full flex-col justify-between">
              <div>
                <h3 className="mt-3 text-2xl font-semibold text-white md:text-3xl">
                  {BENTO_STARTUPS.spark.name}
                </h3>
                <p className="mt-4 text-sm text-slate-200/80 md:text-base">
                  {BENTO_STARTUPS.spark.description}
                </p>
              </div>
              <div className="mt-5 flex items-center gap-4">
                <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl bg-zinc-950/80  ">
                  <div className="absolute inset-0 rounded-2xl bg-linear-to-br from-orange-400/40 via-orange-500/30 to-amber-400/40 blur-xl" />
                  <div className="flex flex-row justify-center items-center  h-16 w-16 rounded-2xl  bg-white backdrop-blur-sm">
                    <img
                      src={BENTO_STARTUPS.spark.image}
                      className="h-10 w-10  "
                    />
                  </div>{" "}
                </div>
                <div className="flex flex-col items-start gap-2">
                  <p className="mt-1 text-base font-medium text-white">
                    {BENTO_STARTUPS.spark.name}
                  </p>
                  <a
                    href={BENTO_STARTUPS.spark.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center underline gap-1 text-sm text-slate-300/70 hover:text-orange-300 transition-colors group/link w-fit"
                  >
                    View Website
                    <ArrowUpRight size={16} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Column 5 */}
        <div className="flex flex-col gap-6 md:h-[620px] md:w-[357px]">
          <div className="flex-2 md:h-[417px] overflow-hidden rounded-3xl border border-white/5 bg-neutral-900/70 p-8 shadow-2xl ">
            <div className="relative flex h-full flex-col justify-between">
              <div className="absolute -top-24 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-linear-to-r from-orange-400/40 via-orange-500/10 to-orange-400/10 blur-3xl" />
              <div className="relative">
                <p className="text-sm uppercase tracking-[0.35em] text-slate-300/70">
                  {BENTO_STARTUPS.dunk.industry}
                </p>
                <h3 className="mt-4 text-4xl font-semibold text-white md:text-5xl">
                  {BENTO_STARTUPS.dunk.name}
                </h3>
                <p className="mt-4 max-w-xs text-sm text-slate-200/80 md:text-base">
                  {BENTO_STARTUPS.dunk.description}
                </p>
              </div>
              <div className="relative mt-10 flex justify-center">
                <img
                  className="h-45 w-45 rounded-3xl border border-rose-200/20 bg-white/10 backdrop-blur-3xl shadow-[0_45px_90px_-30px] shadow-orange-500/50"
                  src={BENTO_STARTUPS.dunk.image}
                />
              </div>
              <div className="relative mt-8 flex items-center justify-between text-xs uppercase tracking-[0.4em] text-slate-200/60">
                <span>{BENTO_STARTUPS.dunk.industry}</span>
                <span>{BENTO_STARTUPS.dunk.industry}</span>
              </div>
            </div>
          </div>
          <div className="flex-1 md:h-[179px] rounded-3xl border border-white/5 bg-neutral-900/70 p-6 md:p-4 ">
            <div className="flex h-full flex-col justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-300/70">
                  {BENTO_STARTUPS.nexus.industry}
                </p>
                <h4 className="mt-2 text-lg font-semibold text-white">
                  {BENTO_STARTUPS.nexus.name}
                </h4>
                <a
                  href={BENTO_STARTUPS.nexus.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-slate-300/70 hover:text-orange-300 transition-colors underline items-center flex flex-row gap-1 w-fit"
                >
                  View
                  <ArrowUpRight size={16} />
                </a>
              </div>
              <div className="mt-6 flex  justify-between">
                <p className="text-xs ">{BENTO_STARTUPS.nexus.description}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Startups;
