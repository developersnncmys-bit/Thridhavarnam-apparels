import { Suspense } from 'react';
import type { Metadata } from 'next';
import ApparelsShopView from '@/components/apparels/ApparelsShopView';

export const metadata: Metadata = {
  title: 'Salwar Suits · Thridha Varnam Apparels',
  description:
    'Salwar suits and anarkalis from Thridha Varnam Apparels — from everyday churidars to statement anarkali drapes.',
};

// "Salwar Suits" bundles three silhouettes — anarkali, churidar, sharara —
// into one browse page, matching the apparels nav grouping.
export default function SalwarSuitsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <ApparelsShopView defaultCategories={['Anarkali', 'Churidar', 'Sharara']} />
    </Suspense>
  );
}
