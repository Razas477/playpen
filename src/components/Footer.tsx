import { MessageCircle, ShieldCheck } from 'lucide-react';
import { PageRoute } from '../types/store';
import { buildWhatsAppHelpUrl } from './WhatsAppHelpButton';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
  onOpenAuth: () => void;
  isSignedIn: boolean;
  isAdmin: boolean;
  supportPhone?: string;
}

export function Footer({
  onNavigate,
  onOpenAuth,
  isSignedIn,
  isAdmin,
  supportPhone,
}: FooterProps) {
  return (
    <footer className="relative overflow-hidden bg-[#2C1A12] text-[#FFF8F3] border-t border-[#E8B973]/20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 w-[720px] h-[280px] rounded-full bg-[radial-gradient(circle,rgba(232,185,115,0.16)_0%,transparent_70%)]"
      />
      <div className="relative max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14 pt-12 sm:pt-16 pb-10 sm:pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-9 sm:gap-10 pb-12 sm:pb-14 border-b border-[#E8B973]/18">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <div>
              <h2 className="font-serif font-bold text-3xl tracking-[0.18em] uppercase text-[#FFF8F3]">
                PLAYPEN
              </h2>
              <p className="text-xs font-medium uppercase tracking-[0.1em] text-[#EBD2BE] mt-1.5">
                Safe Baby Playpens · UAE
              </p>
            </div>
            <p className="text-sm text-[#F3DFCE] leading-relaxed max-w-sm">
              Safe, breathable mesh playpens, HDPE activity fences, waterproof folding play mats,
              and non-toxic ocean balls for modern UAE homes.
            </p>
            <div className="pt-2 text-xs text-[#D8B79E] space-y-1">
              <p>Showroom: Dubai Design District (d3), Building 7</p>
              <p>Fast UAE Delivery · Cash on Delivery Available</p>
            </div>
          </div>

          {/* 4 Playpen Collections */}
          <div className="lg:col-span-4 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-[#EBD2BE]">
              Collections
            </h3>
            <div className="grid grid-cols-1 gap-y-1 sm:gap-y-1.5 text-sm text-[#F3DFCE]">
              {(
                [
                  ['mesh', 'Mesh Playpens'],
                  ['large', 'Gate & Activity Playpens'],
                  ['foldable', 'Foldable Play Mats'],
                  ['balls', 'Ocean Ball Sets'],
                ] as Array<[PageRoute, string]>
              ).map(([route, label]) => (
                <button
                  key={route}
                  onClick={() => onNavigate(route)}
                  className="text-left py-1.5 hover:text-white transition-colors cursor-pointer"
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Brand & Info */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-[#EBD2BE]">
              Company
            </h3>
            <ul className="space-y-1 text-sm text-[#F3DFCE]">
              <li>
                <button
                  onClick={() => onNavigate('shop')}
                  className="py-1.5 hover:text-white transition-colors cursor-pointer"
                >
                  Shop Now
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('collections')}
                  className="py-1.5 hover:text-white transition-colors cursor-pointer"
                >
                  Collections
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('about')}
                  className="py-1.5 hover:text-white transition-colors cursor-pointer"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('journal')}
                  className="py-1.5 hover:text-white transition-colors cursor-pointer"
                >
                  Parent Guides
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('contact')}
                  className="py-1.5 hover:text-white transition-colors cursor-pointer"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Customer Account */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-[#EBD2BE]">
              Customer Care
            </h3>
            <ul className="space-y-1 text-sm text-[#F3DFCE]">
              <li>
                <button
                  onClick={() => (isSignedIn ? onNavigate('account') : onOpenAuth())}
                  className="py-1.5 hover:text-white transition-colors cursor-pointer text-left"
                >
                  {isSignedIn ? 'My Account' : 'Sign In'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => (isSignedIn ? onNavigate('account') : onOpenAuth())}
                  className="py-1.5 hover:text-white transition-colors cursor-pointer text-left"
                >
                  Track Order
                </button>
              </li>
              <li>
                <button
                  onClick={() => (isSignedIn ? onNavigate('account') : onOpenAuth())}
                  className="py-1.5 hover:text-white transition-colors cursor-pointer text-left"
                >
                  Saved Addresses
                </button>
              </li>
              <li>
                <a
                  href={buildWhatsAppHelpUrl(supportPhone)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-1.5 inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                  <span>WhatsApp Help</span>
                </a>
              </li>
              {isAdmin && (
                <li>
                  <button
                    onClick={() => onNavigate('admin')}
                    className="py-1.5 inline-flex items-center gap-1.5 text-[#E8B973] hover:text-white transition-colors cursor-pointer"
                  >
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Admin Dashboard
                  </button>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#D8B79E]">
          <p>© {new Date().getFullYear()} PLAYPEN UAE. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('privacy')}
              className="hover:text-white underline underline-offset-4 transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onNavigate('terms')}
              className="hover:text-white underline underline-offset-4 transition-colors cursor-pointer"
            >
              Terms of Service
            </button>
            <span>Certified Safe (EN 12227 &amp; ASTM F406) · Prices in AED</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
