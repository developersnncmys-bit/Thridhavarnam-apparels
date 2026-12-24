import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { APPARELS } from '@/lib/apparels';
import ApparelsProductDetail from '@/components/apparels/ApparelsProductDetail';

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return APPARELS.map((a) => ({ id: a.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const apparel = APPARELS.find((a) => a.id === id);
  if (!apparel) return { title: 'Not found · Thridha Varnam' };
  return {
    title: `${apparel.name} · Thridha Varnam Apparels`,
    description: `${apparel.name} — hand-finished ${apparel.category.toLowerCase()} from Thridha Varnam Apparels.`,
  };
}

function pickSimilar(current: (typeof APPARELS)[number]) {
  const sameCategory = APPARELS.filter(
    (a) => a.id !== current.id && a.category === current.category,
  );
  if (sameCategory.length >= 4) return sameCategory.slice(0, 8);
  // Fall back to other bestsellers so the rail never looks empty.
  const bestsellers = APPARELS.filter(
    (a) => a.id !== current.id && a.flags.includes('bestseller'),
  );
  return [...sameCategory, ...bestsellers].slice(0, 8);
}

export default async function ApparelsProductPage({ params }: Props) {
  const { id } = await params;
  const apparel = APPARELS.find((a) => a.id === id);
  if (!apparel) notFound();
  return (
    <ApparelsProductDetail
      apparel={apparel}
      similar={pickSimilar(apparel)}
    />
  );
}
