type PortableTextSpan = {
  text?: string;
};

type PortableTextBlock = {
  _type?: string;
  children?: PortableTextSpan[];
  text?: string;
};

export type SanityJobDetail = {
  _id?: string;
  slug?: string;
  title?: string;
  location?: string;
  position?: string;
  employmentType?: string;
  deadline?: string;
  description?: PortableTextBlock[];
  scope?: string[];
  criteria?: string[];
  jobDescriptionFileUrl?: string;
  applyLabel?: string;
};

export type NormalizedOpportunityJob = {
  slug: string;
  title: string;
  location: string;
  position: string;
  employmentType?: string;
  deadline: string;
  description: string[];
  scope: string[];
  criteria: string[];
  jobDescriptionFileUrl?: string;
  applyLabel: string;
};

function blockToText(block: PortableTextBlock) {
  if (block.text) {
    return block.text;
  }

  return block.children
    ?.map((child) => child.text)
    .filter(Boolean)
    .join("") || "";
}

function portableTextToParagraphs(blocks?: PortableTextBlock[]) {
  return blocks
    ?.filter((block) => block._type === "block")
    .map(blockToText)
    .map((text) => text.trim())
    .filter(Boolean) || [];
}

function formatDate(value?: string) {
  if (!value) {
    return "";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

export function normalizeSanityJob(
  job: SanityJobDetail,
): NormalizedOpportunityJob | null {
  if (!job.slug || !job.title) {
    return null;
  }

  return {
    slug: job.slug,
    title: job.title,
    location: job.location || "Cambodia",
    position: job.position || "Open role",
    employmentType: job.employmentType,
    deadline: formatDate(job.deadline) || "Open until filled",
    description: portableTextToParagraphs(job.description),
    scope: job.scope || [],
    criteria: job.criteria || [],
    jobDescriptionFileUrl: job.jobDescriptionFileUrl,
    applyLabel: job.applyLabel || "Apply Now",
  };
}
