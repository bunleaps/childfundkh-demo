import {
  brandColors,
  partnersCollaboratorsCollaboratorsIntro,
} from "../../data/site";

export function CollaboratorsIntroSection() {
  return (
    <section
      className="px-5 py-16 sm:px-6 sm:py-20 lg:px-8"
      style={{
        backgroundColor: brandColors.neonGreen,
        color: brandColors.darkGreen,
      }}
    >
      <div className="mx-auto grid min-h-[200px] w-full max-w-7xl gap-8 md:grid-cols-[0.7fr_1fr] md:items-center lg:min-h-[260px]">
        <div>
          <p
            aria-hidden="true"
            className="font-block-random-2 text-[8rem] leading-[0.65] tracking-normal"
          >
            &quot;
          </p>
          <h2 className="font-block text-3xl uppercase leading-none tracking-normal sm:text-4xl">
            {partnersCollaboratorsCollaboratorsIntro.label}
          </h2>
        </div>

        <p className="font-childfund-sans max-w-xl text-left text-xl font-semibold leading-tight md:ml-auto md:text-right sm:text-2xl">
          {partnersCollaboratorsCollaboratorsIntro.text}
        </p>
      </div>
    </section>
  );
}
