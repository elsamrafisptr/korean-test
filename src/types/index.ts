export type TalentData = {
  badge: string;
  headline: string;
  subtext: string;
  pricing: {
    badge: string;
  };
  talents: Array<{
    id: number;
    name: string;
    role: string;
    experience: string;
    image: string;
    skills: string[];
  }>;
  features: Array<{
    id: number;
    text: string;
    checked: boolean;
  }>;
  ctaLink: string;
};

export type Feature = {
  id: number;
  icon: string;
  title: string;
};
