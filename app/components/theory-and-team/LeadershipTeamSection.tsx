import Image from "next/image";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { brandColors, theoryAndTeamLeadership } from "../../data/site";

function LeadershipTitle({ className = "" }: { className?: string }) {
  return (
    <h2
      className={`font-block text-5xl uppercase leading-tight tracking-normal sm:text-6xl lg:text-6xl xl:text-7xl ${className}`}
      style={{ color: brandColors.darkGreen }}
    >
      {theoryAndTeamLeadership.title.map((line) => (
        <span className="block" key={line}>
          {line}
        </span>
      ))}
    </h2>
  );
}

function LeadershipCard({
  member,
  className = "",
}: {
  member: (typeof theoryAndTeamLeadership.members)[number];
  className?: string;
}) {
  return (
    <article
      className={`font-childfund-sans flex flex-col items-center rounded-[18px] px-4 py-8 text-center text-white ${className}`}
      style={{ backgroundColor: brandColors.darkGreen }}
    >
      <Image
        alt={member.image.alt}
        className="size-28 rounded-full object-cover sm:size-32"
        height={member.image.height}
        src={member.image.src}
        width={member.image.width}
      />

      <h3 className="mt-8 text-base font-bold leading-tight sm:text-lg">
        {member.name}
      </h3>
      <p className="mt-4 max-w-32 text-xs leading-tight sm:text-sm">
        {member.role}
      </p>
    </article>
  );
}

function CareersLink({ className = "" }: { className?: string }) {
  return (
    <Link
      className={`font-childfund-sans flex h-12 items-center justify-center rounded-full px-8 text-sm font-bold uppercase text-white transition hover:brightness-110 sm:text-base ${className}`}
      href={theoryAndTeamLeadership.cta.href}
      style={{ backgroundColor: brandColors.darkGreen }}
    >
      {theoryAndTeamLeadership.cta.label}
    </Link>
  );
}

export function LeadershipTeamSection() {
  return (
    <section
      className="overflow-hidden px-5 py-14 sm:px-6 sm:py-16 lg:px-8"
      style={{ backgroundColor: brandColors.neonGreen }}
    >
      <div className="lg:hidden">
        <LeadershipTitle />

        <div className="-mr-5 ml-3 mt-10 flex snap-x gap-6 overflow-x-auto pb-3 pl-0 pr-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {theoryAndTeamLeadership.members.map((member) => (
            <LeadershipCard
              className="min-h-[316px] w-[207px] shrink-0 snap-start rounded-[22px]"
              key={member.name}
              member={member}
            />
          ))}
        </div>

        <p
          className="font-childfund-sans mt-8 flex items-center justify-center gap-2 text-sm uppercase"
          style={{ color: brandColors.lightGreen }}
        >
          Swipe to see more
          <FiArrowRight aria-hidden="true" className="size-5" />
        </p>

        <CareersLink className="mx-auto mt-8 w-fit" />
      </div>

      <div className="mx-auto hidden w-full max-w-7xl gap-10 lg:grid lg:grid-cols-[1.15fr_1fr] lg:items-center">
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:max-w-2xl">
          {theoryAndTeamLeadership.members.map((member) => (
            <LeadershipCard
              className="min-h-[300px]"
              key={member.name}
              member={member}
            />
          ))}
        </div>

        <div className="flex flex-col items-center text-center lg:items-end lg:self-stretch lg:py-4 lg:text-right">
          <LeadershipTitle />
          <CareersLink className="mt-auto" />
        </div>
      </div>
    </section>
  );
}
