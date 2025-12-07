import HeadlineTemplates from '@/components/templates/headline-templates';

async function getTalentsData() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'}/api/talents`, {
    cache: 'no-store',
  });
  if (!res.ok) throw new Error('Failed to fetch hero data');
  return res.json();
}

async function getFeaturesData() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'}/api/features`, {
    cache: 'no-store',
  });
  if (!res.ok) throw new Error('Failed to fetch features data');
  return res.json();
}

export default async function Home() {
  const [talentsData, featuresData] = await Promise.all([getTalentsData(), getFeaturesData()]);

  return <HeadlineTemplates talentData={talentsData} featuresData={featuresData} />;
}
