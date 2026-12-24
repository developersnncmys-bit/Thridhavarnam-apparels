import type { Metadata } from 'next';
import ApparelsNav from '@/components/apparels/ApparelsNav';
import ApparelsFooter from '@/components/apparels/ApparelsFooter';

export const metadata: Metadata = {
  title: 'Apparels · Thridha Varnam',
  description:
    'Thridha Varnam Apparels — hand-finished kurtas, lehengas, and salwar suits. Rooted in tradition, cut for today.',
};

// Padding mirrors the sarees SiteShell spacer (see SiteShell.tsx) so content
// clears the fixed ApparelsNav. Promo strip (~34px) + main row + optional
// search row + sub-row stack to the same heights as the sarees navbar, so
// the same breakpoints apply.
const MAIN_PADDING =
  'pt-[168px] sm:pt-[176px] md:pt-[216px] lg:pt-[176px] bg-ivory no-pattern';

export default function ApparelsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <ApparelsNav />
      <main className={MAIN_PADDING}>{children}</main>
      <ApparelsFooter />
    </>
  );
}
