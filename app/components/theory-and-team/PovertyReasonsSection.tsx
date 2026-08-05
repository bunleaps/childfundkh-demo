import { brandColors, theoryAndTeamPoverty } from "../../data/site";

export function PovertyReasonsSection() {
  return (
    <section
      className="text-[#0B3D25]"
      style={{ backgroundColor: "#FDF0E3" }}
    >
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 py-14 sm:px-6 sm:py-16 lg:grid-cols-[38%_1fr] lg:items-center lg:gap-16 lg:px-8">
        <div>
          <p
            aria-hidden="true"
            className="font-block-random-2 text-[10rem] leading-[0.72] tracking-normal sm:text-[13rem]"
            style={{ color: brandColors.darkGreen }}
          >
            &quot;
          </p>

          <p className="font-childfund-sans mt-6 max-w-md text-2xl font-semibold leading-tight sm:text-3xl">
            {theoryAndTeamPoverty.lead}
          </p>
        </div>

        <div className="flex flex-col gap-6">
          {theoryAndTeamPoverty.reasons.map((reason) => (
            <p
              className="font-childfund-sans rounded-full px-8 py-6 text-center text-lg font-semibold leading-tight text-white sm:px-10 sm:text-xl"
              key={reason}
              style={{ backgroundColor: brandColors.darkGreen }}
            >
              {reason}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
