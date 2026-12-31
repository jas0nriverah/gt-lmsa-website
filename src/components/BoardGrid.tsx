import Image from "next/image";
import { boardMembers, chapterInfo } from "@/lib/site-data";

export function BoardGrid({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2";
  const Name = standalone ? "h2" : "h3";
  return (
    <section id="executive-board" aria-labelledby="board-heading" className="bg-gt-cream px-5 py-10 sm:px-8 lg:py-14">
      <div className="mx-auto max-w-6xl">
        <Heading id="board-heading" className={`mb-2 text-gt-navy ${standalone ? "text-4xl font-black sm:text-5xl" : "text-2xl font-bold sm:text-3xl"}`}>Executive board</Heading>
        <p className="mb-7 text-pretty leading-relaxed text-slate-700">
          Stacy Lomeli and the first executive board founded LMSA+ at Georgia Tech in {chapterInfo.foundingYear}.
        </p>
        <div className="grid grid-cols-2 gap-x-4 gap-y-7 sm:gap-x-6 md:grid-cols-4 lg:gap-x-8">
          {boardMembers.map((member) => (
            <article key={`${member.role}-${member.name}`} className="board-person min-w-0">
              <div className="board-portrait relative aspect-[9/10] overflow-hidden rounded-md border border-gt-gold/35 bg-white">
                {member.image ? (
                  <Image
                    src={member.image.src}
                    alt={member.image.alt}
                    fill
                    sizes="(max-width: 767px) 46vw, (max-width: 1200px) 22vw, 264px"
                    className={member.image.fit === "contain" ? "object-contain p-8" : "object-cover object-[center_30%]"}
                  />
                ) : (
                  <div
                    aria-hidden="true"
                    className="flex h-full items-center justify-center bg-gt-navy text-3xl font-black text-white"
                  >
                    {member.initials}
                  </div>
                )}
              </div>
              <Name className="mt-3 text-base font-bold leading-snug text-gt-navy sm:text-lg">{member.name}</Name>
              <p className="mt-1 text-sm leading-snug text-gt-dark-gold">{member.role}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
