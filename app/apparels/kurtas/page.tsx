import { Suspense } from 'react';
import type { Metadata } from 'next';
import ApparelsShopView from '@/components/apparels/ApparelsShopView';

export const metadata: Metadata = {
  title: 'Kurtas · Thridha Varnam Apparels',
  description:
    'Hand-finished kurtas and kurta sets from Thridha Varnam Apparels — lightweight silks and cottons, cut for easy elegance.',
};

export default function KurtasPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <ApparelsShopView defaultCategories={['Kurta']} />
    </Suspense>
  );
}
