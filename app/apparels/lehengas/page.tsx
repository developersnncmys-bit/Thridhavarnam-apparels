import { Suspense } from 'react';
import type { Metadata } from 'next';
import ApparelsShopView from '@/components/apparels/ApparelsShopView';

export const metadata: Metadata = {
  title: 'Lehengas · Thridha Varnam Apparels',
  description:
    'Bridal and occasion lehengas from Thridha Varnam Apparels — heirloom zari, modern silhouettes.',
};

export default function LehengasPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <ApparelsShopView defaultCategories={['Lehenga']} />
    </Suspense>
  );
}
