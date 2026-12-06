import { useState, useEffect, useRef } from 'react';
import {
  Search,
  ShoppingCart,
  Menu,
  X,
  User as UserIcon,
  LogOut,
  Package,
  MapPin,
  Heart,
  ShieldCheck,
  ChevronDown,
} from 'lucide-react';
import { User } from 'firebase/auth';
import { formatAed } from '../data/catalog';
import { PageRoute, Product } from '../types/store';

interface HeaderProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenSearch: () => void;
  user: User | null;
  isAdmin: boolean;
  onOpenAuth: () => void;
  onLogout: () => void;
  isSearchOpen: boolean;
  onCloseSearch: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  searchResults: Product[];
  onSelectProduct: (product: Product) => void;
}

export function Header({
  currentRoute,
  onNavigate,
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenSearch,
  user,
  isAdmin,
  onOpenAuth,
  onLogout,
  isSearchOpen,
  onCloseSearch,
  searchQuery,
  onSearchChange,
  searchResults,
  onSelectProduct,
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const [collectionsMenuOpen, setCollectionsMenuOpen] = useState(false);
  const accountRef = useRef<HTMLDivElement>(null);
  const collectionsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (accountRef.current && !accountRef.current.contains(e.target as Node)) {
        setAccountMenuOpen(false);
      }
      if (collectionsRef.current && !collectionsRef.current.contains(e.target as Node)) {
        setCollectionsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navItems: { label: string; route: PageRoute; hasDropdown?: boolean }[] = [
    { label: 'Home', route: 'home' },
    { label: 'Collections', route: 'collections', hasDropdown: true },
    { label: 'Shop Now', route: 'shop' },
    { label: 'About', route: 'about' },
    { label: 'Contact Us', route: 'contact' },
  ];

  const collectionDropdownItems: Array<{
    label: string;
    route: PageRoute;
    desc: string;
  }> = [
    { label: 'All Collections', route: 'collections', desc: 'Complete 4-chapter lookbook' },
    { label: 'Mesh Playpens', route: 'mesh', desc: 'Breathable 360° mesh playards' },
    { label: 'Gate & Activity Playpens', route: 'large', desc: 'Sturdy HDPE fence & hoop' },
    { label: 'Foldable Play Mats', route: 'foldable', desc: 'Waterproof XPE foam mats' },
    { label: 'Ocean Ball Sets', route: 'balls', desc: 'Crush-proof 5.5cm BPA-free balls' },
  ];

  const mobileMenuLinks: Array<{
    label: string;
    route: PageRoute;
    sublabel?: string;
  }> = [
    { label: 'Home', route: 'home' },
    { label: 'Shop Now', route: 'shop', sublabel: 'All Playpens, Mats & Balls' },
    { label: 'Mesh Playpens', route: 'mesh', sublabel: 'Breathable 360° Mesh Sides' },
    { label: 'Gate & Activity Playpens', route: 'large', sublabel: 'Sturdy HDPE Panels & Hoop' },
    { label: 'Foldable Play Mats', route: 'foldable', sublabel: 'Waterproof XPE Foam Mats' },
    { label: 'Ocean Ball Sets', route: 'balls', sublabel: 'Soft 5.5cm BPA-Free Balls' },
    { label: 'About Us', route: 'about' },
    { label: 'Contact Us', route: 'contact', sublabel: 'Dubai & Abu Dhabi Support' },
    {
      label: 'My Account',
      route: 'account',
      sublabel: user ? user.email || 'Account & Orders' : 'Orders & Tracking',
    },
  ];

  const isCollectionRoute = (
    ['collections', 'mesh', 'large', 'foldable', 'balls'] as PageRoute[]
  ).includes(currentRoute);

  const go = (route: PageRoute) => {
    setMobileMenuOpen(false);
    setAccountMenuOpen(false);
    setCollectionsMenuOpen(false);
    onNavigate(route);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          !scrolled && currentRoute === 'home'
            ? 'lg:pt-2.5 lg:px-4'
            : ''
        }`}
      >
        <div
          className={`bg-[#0B2142]/96 backdrop-blur-md text-white transition-all duration-300 ${
            !scrolled && currentRoute === 'home'
              ? 'lg:max-w-[1440px] lg:mx-auto lg:rounded-2xl lg:border lg:border-white/12 shadow-[0_14px_34px_rgba(8,22,46,0.28)]'
              : 'border-b border-white/10 shadow-[0_10px_28px_rgba(8,22,46,0.22)]'
          }`}
        >
          {/* Mobile Compact Sticky Header (< lg) */}
          <div className="flex lg:hidden items-center justify-between px-4 h-14">
            <button
              type="button"
              onClick={() => go('home')}
              className="flex items-center gap-2 text-left py-1 pr-2 cursor-pointer focus:outline-none"
              aria-label="PLAYPEN Home"
            >
              <svg
                viewBox="0 0 36 36"
                fill="none"
                aria-hidden="true"
                className="w-7 h-7 text-white shrink-0"
              >
                <path
                  d="M18 30.5C18 30.5 6 22.8 6 13.8C6 9.9 9.1 6.8 13 6.8C15.4 6.8 17.5 8 18 9.7C18.5 8 20.6 6.8 23 6.8C26.9 6.8 30 9.9 30 13.8C30 22.8 18 30.5 18 30.5Z"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="18" cy="14.5" r="2.8" stroke="currentColor" strokeWidth="1.9" />
                <path
                  d="M13.5 22.2C14.3 19.8 16 18.7 18 18.7C20 18.7 21.7 19.8 22.5 22.2"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                />
              </svg>
              <div>
                <span className="font-serif text-[19px] font-extrabold tracking-[0.06em] uppercase text-white leading-none block">
                  PLAYPEN
                </span>
                <span className="text-[10px] font-medium text-[#9CC5EE] leading-none block mt-0.5">
                  Smart Play. Happy Baby.
                </span>
              </div>
            </button>

            <div className="flex items-center gap-0.5 -mr-1.5">
              <button
                type="button"
                onClick={onOpenSearch}
                aria-label="Search playpens"
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <Search className="w-[18px] h-[18px]" />
              </button>

              <button
                type="button"
                onClick={onOpenCart}
                aria-label={`Open shopping bag (${cartCount} items)`}
                className="min-w-[44px] min-h-[44px] px-2 flex items-center justify-center rounded-full text-white hover:bg-white/10 transition-colors cursor-pointer relative"
              >
                <ShoppingCart className="w-[18px] h-[18px]" />
                <span className="ml-0.5 -mt-3 min-w-[18px] h-[18px] px-1 rounded-full bg-[#2B9DF4] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                  {cartCount}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open navigation menu"
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Desktop 3-Zone Header (lg+) matching Deep Navy & Sky Blue design */}
          <div className="hidden lg:flex max-w-[1440px] mx-auto px-6 xl:px-10 h-[70px] items-center justify-between gap-8">
            {/* Zone 1: Brand Mark + Tagline */}
            <button
              onClick={() => go('home')}
              className="flex items-center gap-2.5 text-left group cursor-pointer focus:outline-none shrink-0"
              aria-label="PLAYPEN Home"
            >
              <svg
                viewBox="0 0 36 36"
                fill="none"
                aria-hidden="true"
                className="w-9 h-9 text-white group-hover:text-[#3BA9F8] transition-colors shrink-0"
              >
                <path
                  d="M18 30.5C18 30.5 6 22.8 6 13.8C6 9.9 9.1 6.8 13 6.8C15.4 6.8 17.5 8 18 9.7C18.5 8 20.6 6.8 23 6.8C26.9 6.8 30 9.9 30 13.8C30 22.8 18 30.5 18 30.5Z"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="18" cy="14.5" r="2.8" stroke="currentColor" strokeWidth="1.9" />
                <path
                  d="M13.5 22.2C14.3 19.8 16 18.7 18 18.7C20 18.7 21.7 19.8 22.5 22.2"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                />
              </svg>
              <div>
                <span className="font-serif text-[21px] font-extrabold tracking-[0.06em] uppercase text-white leading-none block whitespace-nowrap">
                  PLAYPEN
                </span>
                <span className="text-[10.5px] font-medium tracking-[0.02em] text-[#B9D5F4] block mt-1 whitespace-nowrap">
                  Smart Play. Happy Baby.
                </span>
              </div>
            </button>

            {/* Zone 2: Clean Center Navigation */}
            <nav className="flex items-center gap-2 xl:gap-4" aria-label="Primary">
              {navItems.map((item) => {
                const isActive =
                  currentRoute === item.route ||
                  (item.route === 'collections' && isCollectionRoute);

                if (item.hasDropdown) {
                  return (
                    <div key={item.route} className="relative" ref={collectionsRef}>
                      <button
                        type="button"
                        onClick={() => setCollectionsMenuOpen((prev) => !prev)}
                        aria-expanded={collectionsMenuOpen}
                        className={`inline-flex items-center gap-1 px-4 py-1.5 rounded-full text-[13.5px] font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                          isActive
                            ? 'bg-[#2B9DF4] text-white shadow-[0_6px_16px_rgba(43,157,244,0.35)]'
                            : 'text-white/90 hover:text-white hover:bg-white/10'
                        }`}
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform ${
                            collectionsMenuOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      {collectionsMenuOpen && (
                        <div className="absolute left-0 mt-3 w-64 rounded-2xl bg-white border border-[#0B2142]/10 shadow-[0_20px_50px_rgba(11,33,66,0.18)] p-2 z-50 text-[#0B2142]">
                          {collectionDropdownItems.map((sub) => (
                            <button
                              key={sub.route}
                              type="button"
                              onClick={() => go(sub.route)}
                              className={`w-full text-left px-3.5 py-2.5 rounded-xl transition-colors cursor-pointer ${
                                currentRoute === sub.route
                                  ? 'bg-[#EDF4FC] text-[#0B2142]'
                                  : 'hover:bg-[#F4F8FD]'
                              }`}
                            >
                              <span className="block text-[13px] font-bold text-[#0B2142]">
                                {sub.label}
                              </span>
                              <span className="block text-[11px] text-[#5B7394] mt-0.5">
                                {sub.desc}
                              </span>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <button
                    key={item.route}
                    type="button"
                    onClick={() => go(item.route)}
                    className={`px-4 py-1.5 rounded-full text-[13.5px] font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-[#2B9DF4] text-white shadow-[0_6px_16px_rgba(43,157,244,0.35)]'
                        : 'text-white/90 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            {/* Zone 3: Right Actions */}
            <div className="flex items-center gap-1.5 shrink-0">
              {isAdmin && (
                <button
                  type="button"
                  onClick={() => go('admin')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] uppercase tracking-[0.1em] font-semibold transition-colors cursor-pointer mr-1 ${
                    currentRoute === 'admin'
                      ? 'bg-[#2B9DF4] text-white'
                      : 'bg-white/12 text-white hover:bg-[#2B9DF4]'
                  }`}
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Admin
                </button>
              )}

              <button
                type="button"
                onClick={onOpenSearch}
                aria-label="Search playpens"
                className="w-10 h-10 flex items-center justify-center rounded-full text-white/90 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <Search className="w-[18px] h-[18px]" />
              </button>

              {/* Account Dropdown */}
              <div className="relative" ref={accountRef}>
                <button
                  type="button"
                  onClick={() => {
                    if (!user) {
                      onOpenAuth();
                    } else {
                      setAccountMenuOpen((prev) => !prev);
                    }
                  }}
                  aria-label={user ? 'Open account menu' : 'Sign in with Google'}
                  className="w-10 h-10 flex items-center justify-center rounded-full text-white/90 hover:text-white hover:bg-white/10 transition-colors cursor-pointer relative"
                >
                  {user?.photoURL ? (
                    <img
                      src={user.photoURL}
                      alt={user.displayName || 'Customer'}
                      className="w-7 h-7 rounded-full object-cover border border-white/30"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <UserIcon className="w-[18px] h-[18px]" />
                  )}
                  {wishlistCount > 0 && !user && (
                    <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#2B9DF4]" />
                  )}
                </button>

                {accountMenuOpen && user && (
                  <div className="absolute right-0 mt-3 w-64 rounded-2xl bg-white border border-[#0B2142]/10 shadow-[0_20px_50px_rgba(11,33,66,0.18)] p-2 z-50 text-[#0B2142]">
                    <div className="px-3 py-2.5 border-b border-[#0B2142]/10 mb-1">
                      <p className="text-sm font-semibold text-[#0B2142] truncate">
                        {user.displayName || 'PLAYPEN Customer'}
                      </p>
                      <p className="text-xs text-[#5B7394] truncate">{user.email}</p>
                    </div>
                    <button
                      onClick={() => go('account')}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-[13px] font-medium text-[#0B2142] hover:bg-[#EDF4FC] transition-colors text-left cursor-pointer"
                    >
                      <UserIcon className="w-4 h-4 text-[#2B9DF4]" />
                      My Account
                    </button>
                    <button
                      onClick={() => go('account')}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-[13px] font-medium text-[#0B2142] hover:bg-[#EDF4FC] transition-colors text-left cursor-pointer"
                    >
                      <Package className="w-4 h-4 text-[#2B9DF4]" />
                      My Orders &amp; Tracking
                    </button>
                    <button
                      onClick={() => go('account')}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-[13px] font-medium text-[#0B2142] hover:bg-[#EDF4FC] transition-colors text-left cursor-pointer"
                    >
                      <MapPin className="w-4 h-4 text-[#2B9DF4]" />
                      Saved Addresses
                    </button>
                    <button
                      onClick={() => go('account')}
                      className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-[13px] font-medium text-[#0B2142] hover:bg-[#EDF4FC] transition-colors text-left cursor-pointer"
                    >
                      <span className="flex items-center gap-2.5">
                        <Heart className="w-4 h-4 text-[#2B9DF4]" />
                        Saved Playpens
                      </span>
                      <span className="text-xs font-semibold text-[#5B7394]">{wishlistCount}</span>
                    </button>
                    {isAdmin && (
                      <button
                        onClick={() => go('admin')}
                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-[13px] font-semibold text-[#0B2142] bg-[#EDF4FC] hover:bg-[#DCEBFA] transition-colors text-left cursor-pointer mt-1"
                      >
                        <ShieldCheck className="w-4 h-4 text-[#0B2142]" />
                        Admin Dashboard
                      </button>
                    )}
                    <div className="border-t border-[#0B2142]/10 mt-1 pt-1">
                      <button
                        onClick={() => {
                          setAccountMenuOpen(false);
                          onLogout();
                        }}
                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-[13px] font-medium text-[#873029] hover:bg-[#873029]/10 transition-colors text-left cursor-pointer"
                      >
                        <LogOut className="w-4 h-4" />
                        Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Shopping Cart Trigger with Sky-Blue Counter Badge */}
              <button
                type="button"
                onClick={onOpenCart}
                aria-label={`Open shopping cart (${cartCount} items)`}
                className="relative w-10 h-10 flex items-center justify-center rounded-full text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <ShoppingCart className="w-[18px] h-[18px]" />
                <span className="absolute -top-0.5 -right-0.5 min-w-[19px] h-[19px] px-1 rounded-full bg-[#2B9DF4] text-white text-[10.5px] font-bold flex items-center justify-center tabular-nums shadow-sm">
                  {cartCount}
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Full-Screen Mobile Navigation Overlay */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-50 lg:hidden bg-[#F6F9FE] flex flex-col"
        >
          {/* Overlay Sticky Top Bar */}
          <div className="flex items-center justify-between px-4 h-14 bg-[#0B2142] text-white shrink-0">
            <div>
              <span className="font-serif text-[20px] font-extrabold tracking-[0.08em] uppercase text-white leading-none block">
                PLAYPEN
              </span>
              <span className="text-[10.5px] font-medium text-[#9CC5EE] block mt-0.5">
                Smart Play. Happy Baby.
              </span>
            </div>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close navigation menu"
              className="min-w-[44px] min-h-[44px] -mr-1.5 rounded-full flex items-center justify-center text-white hover:bg-white/10 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Scrollable Full-Screen Link List */}
          <nav
            aria-label="Mobile Primary"
            className="flex-1 overflow-y-auto px-5 pt-2 pb-6 divide-y divide-[#0B2142]/10"
          >
            {mobileMenuLinks.map((item) => {
              const isActive = currentRoute === item.route;
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => {
                    if (item.route === 'account' && !user) {
                      setMobileMenuOpen(false);
                      onOpenAuth();
                    } else {
                      go(item.route);
                    }
                  }}
                  className="w-full min-h-[52px] py-3 flex items-center justify-between gap-4 text-left cursor-pointer group"
                >
                  <div className="min-w-0">
                    <span
                      className={`font-serif text-[19px] font-bold leading-tight block transition-colors ${
                        isActive ? 'text-[#2B9DF4] underline underline-offset-4' : 'text-[#0B2142]'
                      }`}
                    >
                      {item.label}
                    </span>
                    {item.sublabel && (
                      <span className="text-xs text-[#5B7394] block mt-0.5 truncate">
                        {item.sublabel}
                      </span>
                    )}
                  </div>
                  <span className="text-sm font-medium text-[#5B7394] shrink-0">→</span>
                </button>
              );
            })}

            {/* Additional Collection Editions */}
            <div className="py-5">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#5B7394] mb-3">
                Explore Collections
              </p>
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    ['mesh', 'Mesh Playpens'],
                    ['large', 'Gate & Activity Playpens'],
                    ['foldable', 'Foldable Play Mats'],
                    ['balls', 'Ocean Ball Sets'],
                    ['collections', 'Lookbook'],
                  ] as Array<[PageRoute, string]>
                ).map(([route, label]) => (
                  <button
                    key={route}
                    type="button"
                    onClick={() => go(route)}
                    className="min-h-[40px] px-4 py-2 rounded-full bg-[#E3EEF9] text-xs font-semibold text-[#0B2142] active:bg-[#DCEBFA] cursor-pointer"
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </nav>

          {/* Sticky Bottom Member / Admin Bar */}
          <div className="px-5 py-4 pb-safe border-t border-[#0B2142]/10 bg-white space-y-2.5 shrink-0">
            {isAdmin && (
              <button
                type="button"
                onClick={() => go('admin')}
                className="w-full min-h-[44px] py-2.5 px-4 rounded-full border border-[#0B2142]/20 bg-[#EDF4FC] text-[#0B2142] text-xs font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Admin Dashboard</span>
              </button>
            )}
            {user ? (
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => go('account')}
                  className="flex-1 min-h-[48px] py-3 px-4 rounded-full bg-[#2B9DF4] text-white text-sm font-semibold cursor-pointer"
                >
                  My Orders &amp; Tracking
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onLogout();
                  }}
                  className="min-h-[48px] px-4 rounded-full border border-[#0B2142]/20 text-xs font-semibold text-[#873029] cursor-pointer"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAuth();
                }}
                className="w-full min-h-[48px] py-3 px-4 rounded-full bg-[#0B2142] text-white text-sm font-semibold cursor-pointer"
              >
                Sign In with Google
              </button>
            )}
          </div>
        </div>
      )}

      {/* Search Overlay */}
      {isSearchOpen && (
        <div className="fixed inset-0 z-50 bg-[#0B2142]/55 backdrop-blur-sm flex items-start justify-center p-3 sm:p-4 sm:pt-24">
          <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-[#0B2142]/10 overflow-hidden mt-1 sm:mt-0">
            <div className="flex items-center gap-3 px-4 sm:px-5 py-3.5 sm:py-4 border-b border-[#0B2142]/10">
              <Search className="w-4 h-4 text-[#2B9DF4] shrink-0" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search playpens, play mats, or ocean balls..."
                className="flex-1 bg-transparent text-base sm:text-sm text-[#0B2142] placeholder:text-[#5B7394] focus:outline-none min-w-0"
              />
              <button
                type="button"
                onClick={onCloseSearch}
                aria-label="Close search"
                className="min-w-[44px] min-h-[44px] -mr-2 rounded-full flex items-center justify-center text-[#314866] hover:bg-[#EDF4FC] cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-[68vh] sm:max-h-[60vh] overflow-y-auto p-3 sm:p-4 divide-y divide-[#0B2142]/8">
              {searchResults.length === 0 ? (
                <p className="py-10 text-center text-sm text-[#5B7394]">
                  No products match “{searchQuery}”. Try searching “Mesh”, “Mat”, “Gate”, or “Balls”.
                </p>
              ) : (
                searchResults.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      onSelectProduct(p);
                      onCloseSearch();
                    }}
                    className="w-full min-h-[68px] flex items-center gap-3.5 sm:gap-4 py-3 px-2 hover:bg-[#F4F8FD] rounded-xl transition-colors text-left cursor-pointer"
                  >
                    <img
                      src={p.image}
                      alt={p.name}
                      className="w-16 h-12 rounded-lg object-cover bg-[#EDF4FC] shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-serif text-base font-bold text-[#0B2142] truncate">
                        {p.name}
                      </p>
                      <p className="text-xs text-[#5B7394] truncate">
                        {p.categoryLabel} · {p.dimensions}
                      </p>
                    </div>
                    <span className="text-xs font-bold text-[#0B2142] tabular-nums whitespace-nowrap">
                      {p.priceRangeMaxAed
                        ? `${formatAed(p.priceAed)} – ${formatAed(p.priceRangeMaxAed)}`
                        : formatAed(p.priceAed)}
                    </span>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
