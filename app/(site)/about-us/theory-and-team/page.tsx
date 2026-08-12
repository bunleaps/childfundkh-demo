import { LeadershipTeamSection } from "../../../components/theory-and-team/LeadershipTeamSection";
import { PovertyReasonsSection } from "../../../components/theory-and-team/PovertyReasonsSection";
import { ProgramThemesSection } from "../../../components/theory-and-team/ProgramThemesSection";
import { TheoryAndTeamHero } from "../../../components/theory-and-team/TheoryAndTeamHero";
import { ContactSection } from "../../../components/ContactSection";
import { brandColors } from "../../../data/site";

export default function OurTheoryAndTeam() {
    return (
        <>
            <TheoryAndTeamHero />
            <PovertyReasonsSection />
            <ProgramThemesSection />
            <LeadershipTeamSection />
            <ContactSection backgroundColor={brandColors.darkGreen} />
        </>
    );
}
