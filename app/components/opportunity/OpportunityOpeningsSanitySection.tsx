import { client } from "../../../sanity/lib/client";
import { JOBS_QUERY } from "../../../sanity/lib/queries";
import {
  OpportunityOpeningsSection,
  type SanityOpportunityJob,
} from "./OpportunityOpeningsSection";

async function getJobs() {
  try {
    return await client
      .withConfig({ useCdn: false })
      .fetch<SanityOpportunityJob[]>(JOBS_QUERY);
  } catch (error) {
    console.error("Failed to load Sanity job opportunities", error);
    return [];
  }
}

export async function OpportunityOpeningsSanitySection() {
  const jobs = await getJobs();

  return <OpportunityOpeningsSection jobs={jobs} />;
}
