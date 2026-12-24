import Link from 'next/link';

const socials: { label: string; href: string; icon: React.ReactNode }[] = [
  { label: 'Instagram', href: 'https://www.instagram.com/thridhavarnam?stkn=MW95Y2FnM21xdnI4OA==', icon: <IconInstagram /> },
  { label: 'YouTube', href: 'https://youtube.com/@thridhavarnam?si=d_5bYkuk34eMHPrG', icon: <IconYouTube /> },
];

export default function ApparelsFooter() {
  return (
    <footer className="bg-maroon-deep text-ivory relative">
      <div className="max-w-[1480px] mx-auto px-8 lg:px-14 py-8 relative">
        <div className="grid grid-cols-2 md:grid-cols-12 gap-x-8 gap-y-8 pb-6">
          <div className="col-span-2 md:col-span-4">
            <Link href="/apparels" aria-label="Thridha Varnam Apparels — home" className="inline-block">
              <img
                src="/brand/cream-logo-horizontal.svg"
                alt="Thridha Varnam Apparels"
                width={320}
                height={96}
                className="h-24 md:h-28 w-auto select-none"
                draggable={false}
              />
            </Link>
            <p className="mt-3 text-sm md:text-xs text-ivory/55 leading-relaxed max-w-xs">
              Hand-finished kurtas, lehengas and salwar suits — rooted in
              tradition, cut for today.
            </p>

            <div className="mt-5">
              <div className="text-xs md:text-[0.65rem] tracking-[0.2em] uppercase text-ivory/55 mb-2">
                Follow Us
              </div>
              <div className="flex items-center gap-2">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="w-8 h-8 flex items-center justify-center border border-ivory/20 text-ivory/70 hover:text-ivory hover:border-ivory/60 hover:bg-ivory/5 transition-colors"
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3 max-w-xs text-sm md:text-xs">
              <div className="min-w-0">
                <div className="text-xs md:text-[0.65rem] tracking-[0.2em] uppercase text-ivory/55 mb-1">
                  Get in touch
                </div>
                <a href="tel:+919949528787" className="text-ivory/75 hover:text-ivory">
                  +91 99495 28787
                </a>
              </div>
              <div className="min-w-0">
                <div className="text-xs md:text-[0.65rem] tracking-[0.2em] uppercase text-ivory/55 mb-1">
                  Email us
                </div>
                <a
                  href="mailto:thridhavarnam@gmail.com"
                  className="text-ivory/75 hover:text-ivory break-all md:whitespace-nowrap md:break-normal"
                >
                  thridhavarnam@gmail.com
                </a>
              </div>
            </div>
          </div>

          <div className="md:col-span-2">
            <div className="text-sm md:text-xs font-semibold tracking-[0.18em] uppercase text-ivory mb-3">Shop</div>
            <ul className="space-y-1.5 text-sm md:text-xs text-ivory/65">
              <li><Link href="/apparels/shop" className="hover:text-ivory">All Apparels</Link></li>
              <li><Link href="/apparels/shop" className="hover:text-ivory">New In</Link></li>
              <li><Link href="/apparels/shop?tier=bridal" className="hover:text-ivory">Bridal</Link></li>
              <li><Link href="/apparels/shop?tier=festive" className="hover:text-ivory">Festive</Link></li>
              <li><Link href="/apparels/shop?tier=everyday" className="hover:text-ivory">Everyday</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <div className="text-sm md:text-xs font-semibold tracking-[0.18em] uppercase text-ivory mb-3">Categories</div>
            <ul className="space-y-1.5 text-sm md:text-xs text-ivory/65">
              <li><Link href="/apparels/kurtas" className="hover:text-ivory">Kurtas</Link></li>
              <li><Link href="/apparels/lehengas" className="hover:text-ivory">Lehengas</Link></li>
              <li><Link href="/apparels/salwar-suits" className="hover:text-ivory">Salwar Suits</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <div className="text-sm md:text-xs font-semibold tracking-[0.18em] uppercase text-ivory mb-3">Company</div>
            <ul className="space-y-1.5 text-sm md:text-xs text-ivory/65">
              <li><Link href="/about" className="hover:text-ivory">About Us</Link></li>
              <li><Link href="/" className="hover:text-ivory">Our Sarees</Link></li>
              <li><Link href="/account" className="hover:text-ivory">My Account</Link></li>
              <li><Link href="/account/orders" className="hover:text-ivory">My Orders</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <div className="text-sm md:text-xs font-semibold tracking-[0.18em] uppercase text-ivory mb-3">Help &amp; Policies</div>
            <ul className="space-y-1.5 text-sm md:text-xs text-ivory/65">
              <li><Link href="/shipping" className="hover:text-ivory">Shipping Policy</Link></li>
              <li><Link href="/returns" className="hover:text-ivory">Return &amp; Refund Policy</Link></li>
              <li><Link href="/care" className="hover:text-ivory">Care Guide</Link></li>
              <li><Link href="/privacy" className="hover:text-ivory">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-ivory">Terms &amp; Conditions</Link></li>
              <li><Link href="/contact" className="hover:text-ivory">Contact Us</Link></li>
            </ul>
          </div>
        </div>

        <div
          data-footer-bottom
          className="flex flex-col md:flex-row items-start md:items-center justify-between gap-2 pt-5 border-t border-ivory/10 text-xs md:text-[0.7rem] text-ivory/45"
        >
          <div>© {new Date().getFullYear()} Thridha Varnam · Hand-finished in India · Shipping worldwide</div>
          <div className="text-xs md:text-[0.7rem] text-ivory/45">
            Developed by{' '}
            <a
              href="https://www.nakshatranamahacreations.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-ivory/65 hover:text-ivory transition-colors underline underline-offset-2"
            >
              Nakshatra Namaha Creations
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function IconInstagram() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
    </svg>
  );
}

function IconYouTube() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M22 8.2s-.2-1.4-.8-2c-.8-.8-1.6-.8-2-.9C16.3 5 12 5 12 5s-4.3 0-7.2.3c-.4.1-1.2.1-2 .9-.6.6-.8 2-.8 2S2 9.8 2 11.4v1.3C2 14.2 2 15.8 2 15.8s.2 1.4.8 2c.8.8 1.9.8 2.4.9 1.7.2 7.2.3 7.2.3s4.3 0 7.2-.3c.4-.1 1.2-.1 2-.9.6-.6.8-2 .8-2s.2-1.6.2-3.2v-1.3c0-1.6-.2-3.1-.2-3.1Z" />
      <path d="m10 9 5 3-5 3V9Z" fill="currentColor" />
    </svg>
  );
}
