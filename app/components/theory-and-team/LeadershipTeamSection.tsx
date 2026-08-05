import Image from "next/image";
import Link from "next/link";
import { brandColors, theoryAndTeamLeadership } from "../../data/site";

export function LeadershipTeamSection() {
  return (
    <section
      className="px-5 py-14 sm:px-6 sm:py-16 lg:px-8"
      style={{ backgroundColor: brandColors.neonGreen }}
    >
      <div className="mx-auto grid w-full max-w-7xl gap-10 lg:grid-cols-[1.15fr_1fr] lg:items-center">
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:max-w-2xl">
          {theoryAndTeamLeadership.members.map((member) => (
            <article
              className="font-childfund-sans flex min-h-[260px] flex-col items-center rounded-[18px] px-4 py-8 text-center text-white sm:min-h-[300px]"
              key={member.name}
              style={{ backgroundColor: brandColors.darkGreen }}
            >
              <Image
                alt={member.image.alt}
                className="size-28 rounded-full object-cover sm:size-32"
                height={member.image.height}
                src={member.image.src}
                width={member.image.width}
              />

              <h2 className="mt-8 text-base font-bold leading-tight sm:text-lg">
                {member.name}
              </h2>
              <p className="mt-4 max-w-32 text-xs leading-tight sm:text-sm">
                {member.role}
              </p>
            </article>
          ))}
        </div>

        <div className="flex flex-col items-center text-center lg:items-end lg:self-stretch lg:py-4 lg:text-right">
          <h2
            className="font-block text-4xl uppercase leading-tight tracking-normal sm:text-5xl lg:text-6xl xl:text-7xl"
            style={{ color: brandColors.darkGreen }}
          >
            {theoryAndTeamLeadership.title.map((line) => (
              <span className="block" key={line}>
                {line}
              </span>
            ))}
          </h2>

          <Link
            className="font-childfund-sans mt-10 flex h-12 items-center justify-center rounded-full px-8 text-sm font-bold uppercase text-white transition hover:brightness-110 sm:text-base lg:mt-auto"
            href={theoryAndTeamLeadership.cta.href}
            style={{ backgroundColor: brandColors.darkGreen }}
          >
            {theoryAndTeamLeadership.cta.label}
          </Link>
        </div>
      </div>
    </section>
  );
}
