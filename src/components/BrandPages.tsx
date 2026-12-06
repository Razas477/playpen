import { useState } from 'react';
import { ArrowRight, CheckCircle2, MapPin, Phone, Mail, Clock, BookOpen, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { PLAYPEN_IMAGES } from '../data/catalog';
import { PageRoute } from '../types/store';
import { ResilientImage } from './ResilientImage';
import { buildWhatsAppHelpUrl, DEFAULT_WHATSAPP_PHONE } from './WhatsAppHelpButton';

interface BrandPagesProps {
  route: 'about' | 'contact' | 'journal' | 'privacy' | 'terms';
  onNavigate: (route: PageRoute) => void;
  supportPhone?: string;
}

const JOURNAL_ESSAYS = [
  {
    id: 'essay-1',
    kicker: 'Buying Guide · 4 min read',
    title: 'Mesh Playpens vs. HDPE Activity Fences: Which Suits Your Home?',
    excerpt:
      'Learn how floor type, air conditioning, and room space help you pick between breathable cationic mesh and a solid HDPE fence.',
    image: PLAYPEN_IMAGES.p6_1,
    body: 'Many apartments and villas across Dubai and Abu Dhabi have cool tile or marble floors with air conditioning running all day. Our breathable mesh playpens maximize 360-degree airflow and let you watch your baby clearly, while our heavy-duty HDPE activity fence features thickened lockable panels and built-in toys for active toddlers.',
    targetRoute: 'mesh' as PageRoute,
    cta: 'Shop Mesh Playpens',
  },
  {
    id: 'essay-2',
    kicker: 'Baby Safety · 5 min read',
    title: 'What Makes an Activity Fence Safe from Crawling to First Steps',
    excerpt:
      'Why non-tipping interlocking panels, soft floor cushioning, and outer safety locks matter as your baby pulls up to stand.',
    image: PLAYPEN_IMAGES.p4_1,
    body: 'As babies start standing and cruising along rails, stability becomes essential. Our extra-large HDPE activity play yard uses thickened interlocking panels with 360-degree rotatable joints and an outer walk-through safety latch so toddlers stay safely inside without tipping.',
    targetRoute: 'large' as PageRoute,
    cta: 'View Activity Playpens',
  },
  {
    id: 'essay-3',
    kicker: 'Comfort & Care · 3 min read',
    title: 'Choosing the Right Play Mat Thickness: 1 cm vs. 1.3 cm XPE Foam',
    excerpt:
      'Compare our compact 120×120 cm reversible mat and spacious 150×180 cm extra-thick cushioned mat for tile or wood floors.',
    image: PLAYPEN_IMAGES.p1_2,
    body: 'A waterproof XPE foam mat turns any hard floor into a warm, cushioned tummy-time and play zone. Choose the 120×120×1 cm mat for compact corners or the 150×180×1.3 cm extra-thick mat when you want extra padding across larger lounges.',
    targetRoute: 'foldable' as PageRoute,
    cta: 'Shop Play Mats',
  },
];

export function BrandPages({ route, onNavigate, supportPhone }: BrandPagesProps) {
  const contactPhone = supportPhone?.trim() || DEFAULT_WHATSAPP_PHONE;
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [boutique, setBoutique] = useState('Dubai Design District (d3) Showroom');
  const [message, setMessage] = useState('');
  const [botAnswer, setBotAnswer] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [formError, setFormError] = useState('');
  const [lastSubmitAt, setLastSubmitAt] = useState(0);
  const [expandedEssay, setExpandedEssay] = useState<string | null>('essay-1');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot.trim().length > 0) return;
    const now = Date.now();
    if (now - lastSubmitAt < 5000) {
      setFormError('Please wait a few seconds before preparing another inquiry.');
      return;
    }
    if (botAnswer.trim() !== '7') {
      setFormError('Please answer the quick human verification check (3 + 4 = 7).');
      return;
    }
    setFormError('');
    setLastSubmitAt(now);
    setSubmitted(true);
  };

  if (route === 'privacy') {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.35 }}
        className="bg-[#F6F9FE] pt-24 sm:pt-28 pb-16 lg:pb-24"
      >
        <div className="max-w-4xl mx-auto px-5 sm:px-8 lg:px-12 space-y-8 text-[#0B2142]">
          <div className="pb-6 border-b border-[#0B2142]/10">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#1672C2]">
              PLAYPEN UAE · Legal &amp; Privacy
            </p>
            <h1 className="mt-2 font-serif text-3xl sm:text-5xl font-extrabold leading-tight text-[#0B2142]">
              Privacy Policy
            </h1>
            <p className="mt-3 text-sm text-[#5B7394]">
              Last updated: November 2026 · Applies to PLAYPEN UAE storefront &amp; customer accounts.
            </p>
          </div>

          <div className="space-y-6 text-sm sm:text-[15px] text-[#314866] leading-relaxed">
            <section className="space-y-2">
              <h2 className="font-serif text-xl font-extrabold text-[#0B2142]">1. Information We Collect</h2>
              <p>
                When you sign in with Google or place a Cash on Delivery order, we collect your name,
                email address, UAE phone number, Emirate, delivery street address, wishlist items, and
                order history. Your shopping bag is saved locally in your browser.
              </p>
            </section>
            <section className="space-y-2">
              <h2 className="font-serif text-xl font-extrabold text-[#0B2142]">2. Why We Use Your Data</h2>
              <p>
                We use this information solely to confirm Cash on Delivery orders, coordinate UAE
                delivery and courier updates, save your preferred delivery addresses, and provide
                customer support when you reach out. We do not collect payment card numbers on this
                website and we do not run ad trackers or behavioral analytics scripts.
              </p>
            </section>
            <section className="space-y-2">
              <h2 className="font-serif text-xl font-extrabold text-[#0B2142]">3. Who We Share Data With</h2>
              <p>
                Your account authentication and database records are hosted securely on Google
                Firebase, and your delivery contact details are shared only with our PLAYPEN UAE
                dispatch team to fulfill your order. We never sell or rent customer data.
              </p>
            </section>
            <section className="space-y-2">
              <h2 className="font-serif text-xl font-extrabold text-[#0B2142]">4. Retention &amp; Account Deletion</h2>
              <p>
                You can edit your profile and saved addresses anytime under <strong>My Account</strong>.
                You can also permanently delete your account and personal details directly inside{' '}
                <strong>My Account → Settings → Delete Account &amp; Data</strong>, which erases your
                profile, saved addresses, and removes personal contact details from order records.
              </p>
            </section>
            <section className="space-y-2">
              <h2 className="font-serif text-xl font-extrabold text-[#0B2142]">5. Privacy Contact</h2>
              <p>
                Questions or data requests can be sent to{' '}
                <a href="mailto:concierge@playpen.ae" className="underline text-[#1672C2]">
                  concierge@playpen.ae
                </a>{' '}
                or via WhatsApp at {contactPhone}.
              </p>
            </section>
          </div>
        </div>
      </motion.div>
    );
  }

  if (route === 'terms') {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.35 }}
        className="bg-[#F6F9FE] pt-24 sm:pt-28 pb-16 lg:pb-24"
      >
        <div className="max-w-4xl mx-auto px-5 sm:px-8 lg:px-12 space-y-8 text-[#0B2142]">
          <div className="pb-6 border-b border-[#0B2142]/10">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#1672C2]">
              PLAYPEN UAE · Customer Agreement
            </p>
            <h1 className="mt-2 font-serif text-3xl sm:text-5xl font-extrabold leading-tight text-[#0B2142]">
              Terms of Service
            </h1>
            <p className="mt-3 text-sm text-[#5B7394]">
              Last updated: November 2026 · Terms for ordering from PLAYPEN UAE.
            </p>
          </div>

          <div className="space-y-6 text-sm sm:text-[15px] text-[#314866] leading-relaxed">
            <section className="space-y-2">
              <h2 className="font-serif text-xl font-extrabold text-[#0B2142]">1. Eligibility &amp; Accounts</h2>
              <p>
                Orders on PLAYPEN UAE are intended for parents and adult buyers aged 18 and older. You
                are responsible for providing accurate UAE delivery details when signing in with Google.
              </p>
            </section>
            <section className="space-y-2">
              <h2 className="font-serif text-xl font-extrabold text-[#0B2142]">2. Pricing &amp; Cash on Delivery</h2>
              <p>
                All prices are listed in UAE Dirhams (AED) and include applicable VAT. Currently all
                orders are fulfilled via Cash on Delivery — payment is collected upon arrival at your
                delivery address. Orders are verified against live catalog pricing at submission.
              </p>
            </section>
            <section className="space-y-2">
              <h2 className="font-serif text-xl font-extrabold text-[#0B2142]">3. Cancellations &amp; 14-Day Returns</h2>
              <p>
                You may cancel your order directly from <strong>My Account</strong> before dispatch.
                Unused items in original packaging are eligible for a 14-day return or exchange across
                all seven Emirates by contacting our team on WhatsApp ({contactPhone}).
              </p>
            </section>
            <section className="space-y-2">
              <h2 className="font-serif text-xl font-extrabold text-[#0B2142]">4. Safe Product Use</h2>
              <p>
                All playpens and mats are designed for supervised infant and toddler play. Always follow
                assembly checks and age guidance listed on each product page.
              </p>
            </section>
          </div>
        </div>
      </motion.div>
    );
  }

  if (route === 'journal') {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.35 }}
        className="bg-[#F6F9FE] pt-24 sm:pt-28 pb-16 lg:pb-24"
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl pb-10 border-b border-[#0B2142]/10">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#1672C2]">
              PLAYPEN Parent Guides
            </p>
            <h1
              className="mt-2 font-serif font-extrabold text-[#0B2142] leading-[1.12]"
              style={{ fontSize: 'clamp(2rem, 3.8vw, 3.1rem)', textWrap: 'balance' }}
            >
              Simple Guides to Safe Play Spaces at Home
            </h1>
            <p className="mt-4 text-sm sm:text-base text-[#314866] leading-relaxed">
              Practical tips from our Dubai team on choosing playpen sizes, safe materials, and room
              layouts for babies and toddlers across the UAE.
            </p>
          </div>

          <div className="mt-10 space-y-8">
            {JOURNAL_ESSAYS.map((essay) => {
              const isOpen = expandedEssay === essay.id;
              return (
                <article
                  key={essay.id}
                  className="rounded-3xl bg-white border border-[#0B2142]/10 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch shadow-[0_12px_36px_rgba(11,33,66,0.05)]"
                >
                  <div className="lg:col-span-5 aspect-[4/3] bg-[#EDF4FC]">
                    <ResilientImage
                      src={essay.image}
                      alt={essay.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between">
                    <div>
                      <p className="text-xs font-semibold text-[#1672C2]">
                        {essay.kicker}
                      </p>
                      <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-extrabold text-[#0B2142] leading-snug">
                        {essay.title}
                      </h2>
                      <p className="mt-3 text-sm sm:text-[15px] text-[#314866] leading-relaxed">
                        {essay.excerpt}
                      </p>
                      {isOpen && (
                        <p className="mt-4 pt-4 border-t border-[#0B2142]/10 text-sm sm:text-[15px] text-[#0B2142] leading-relaxed">
                          {essay.body}
                        </p>
                      )}
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-4">
                      <button
                        type="button"
                        onClick={() => setExpandedEssay(isOpen ? null : essay.id)}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2B9DF4] text-white text-xs sm:text-sm font-semibold hover:bg-[#1E8AE0] transition-colors cursor-pointer"
                      >
                        <BookOpen className="w-4 h-4" />
                        <span>{isOpen ? 'Close Guide' : 'Read Guide'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onNavigate(essay.targetRoute)}
                        className="text-sm font-semibold text-[#0B2142] hover:text-[#1672C2] hover:underline underline-offset-4 inline-flex items-center gap-1 cursor-pointer"
                      >
                        <span>{essay.cta}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </motion.div>
    );
  }

  if (route === 'about') {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.35 }}
        className="bg-[#F6F9FE] pt-20 sm:pt-24"
      >
        <section className="bg-[#0B2142] text-white border-b border-[#2B9DF4]/20">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#3BA9F8]">
                About PLAYPEN · Dubai, UAE
              </p>
              <h1
                className="mt-3 font-serif font-extrabold text-white leading-[1.12]"
                style={{ fontSize: 'clamp(2rem, 3.8vw, 3.25rem)', textWrap: 'balance' }}
              >
                A Safer Space. <span className="text-[#3BA9F8]">A Happier</span> Childhood.
              </h1>
              <p className="mt-5 text-sm sm:text-base text-[#D7E6F7] leading-relaxed max-w-xl">
                Based in Dubai Design District, PLAYPEN provides safe, everyday baby playpens,
                waterproof foldable XPE mats, and BPA-free ocean balls for families across the UAE.
                Everything is built with baby-safe materials, breathable mesh panels, and simple,
                tool-free assembly.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('shop')}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#2B9DF4] text-white text-sm font-semibold hover:bg-[#1E8AE0] transition-colors cursor-pointer"
                >
                  <span>Shop Now</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="px-6 py-3.5 rounded-full border border-white/30 text-sm font-semibold text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  Contact Us
                </button>
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden aspect-[4/3] bg-[#143461] shadow-2xl border border-white/10">
                <ResilientImage
                  src={PLAYPEN_IMAGES.p5_1}
                  alt="PLAYPEN cushioned baby playpen and pit balls set"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 lg:py-20">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="p-7 rounded-3xl bg-white border border-[#0B2142]/10 shadow-xs">
                <span className="text-xs font-bold text-[#1672C2] tabular-nums">01.</span>
                <h2 className="mt-2 font-serif text-2xl font-extrabold text-[#0B2142]">
                  Certified Safe
                </h2>
                <p className="mt-2.5 text-sm sm:text-[15px] text-[#314866] leading-relaxed">
                  Every playpen features sturdy non-tipping joints, strong floor stability, external
                  safety zippers or latches, and child-safe rounded edges.
                </p>
              </div>

              <div className="p-7 rounded-3xl bg-white border border-[#0B2142]/10 shadow-xs">
                <span className="text-xs font-bold text-[#1672C2] tabular-nums">02.</span>
                <h2 className="mt-2 font-serif text-2xl font-extrabold text-[#0B2142]">
                  Baby-Safe Materials
                </h2>
                <p className="mt-2.5 text-sm sm:text-[15px] text-[#314866] leading-relaxed">
                  We select breathable cationic fabric, waterproof BPA-free XPE foam, food-grade
                  HDPE panels, and crush-proof virgin PE plastic balls.
                </p>
              </div>

              <div className="p-7 rounded-3xl bg-white border border-[#0B2142]/10 shadow-xs">
                <span className="text-xs font-bold text-[#1672C2] tabular-nums">03.</span>
                <h2 className="mt-2 font-serif text-2xl font-extrabold text-[#0B2142]">
                  UAE Delivery &amp; Setup
                </h2>
                <p className="mt-2.5 text-sm sm:text-[15px] text-[#314866] leading-relaxed">
                  From compact apartments to large family villas, we deliver across all seven
                  Emirates with optional assembly in your room.
                </p>
              </div>
            </div>
          </div>
        </section>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35 }}
      className="bg-[#F6F9FE] pt-24 sm:pt-28 pb-16 lg:pb-24"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Showroom Directory */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#1672C2]">
              Showrooms &amp; Support · UAE
            </p>
            <h1
              className="mt-2 font-serif font-extrabold text-[#0B2142] leading-[1.12]"
              style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)' }}
            >
              Contact Us
            </h1>
            <p className="mt-3 text-sm sm:text-[15px] text-[#314866] leading-relaxed">
              Visit our showroom, ask about sizing for your room, or get help choosing the right
              playpen from our UAE team.
            </p>
          </div>

          <div className="space-y-4">
            <div className="p-5 rounded-2xl bg-white border border-[#0B2142]/10 space-y-2 shadow-xs">
              <div className="flex items-center gap-2 text-sm font-bold text-[#0B2142]">
                <MapPin className="w-4 h-4 text-[#2B9DF4]" />
                <span>Dubai · Design District (d3) Showroom</span>
              </div>
              <p className="text-xs sm:text-sm text-[#314866]">
                Building 7, Ground Gallery, Dubai Design District, Dubai, UAE
              </p>
              <div className="flex items-center gap-2 text-xs text-[#5B7394]">
                <Clock className="w-3.5 h-3.5" />
                <span>Daily 10:00 AM – 9:00 PM</span>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-[#0B2142]/10 space-y-2 shadow-xs">
              <div className="flex items-center gap-2 text-sm font-bold text-[#0B2142]">
                <MapPin className="w-4 h-4 text-[#2B9DF4]" />
                <span>Abu Dhabi · Saadiyat Showroom</span>
              </div>
              <p className="text-xs sm:text-sm text-[#314866]">
                Mamsha Al Saadiyat Pavilion, Suite 4, Abu Dhabi, UAE
              </p>
              <div className="flex items-center gap-2 text-xs text-[#5B7394]">
                <Clock className="w-3.5 h-3.5" />
                <span>By Appointment · Thu–Sun Open Hours</span>
              </div>
            </div>

            <div className="pt-2 space-y-2 text-xs sm:text-sm font-medium text-[#314866]">
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#1672C2]" />
                <span>{contactPhone} (UAE Customer Support)</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#1672C2]" />
                <span>concierge@playpen.ae</span>
              </p>
              <div className="pt-2">
                <a
                  href={buildWhatsAppHelpUrl(contactPhone)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-[#0B2142] text-white text-xs sm:text-sm font-semibold hover:bg-[#143461] transition-colors shadow-sm"
                >
                  <MessageCircle className="w-4 h-4 text-[#25D366]" />
                  <span>Chat on WhatsApp for Help</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right Inquiry & Room Sizing Form */}
        <div className="lg:col-span-7">
          <div className="rounded-3xl bg-white border border-[#0B2142]/10 p-5 sm:p-10 shadow-[0_14px_40px_rgba(11,33,66,0.06)]">
            {submitted ? (
              <div className="py-10 text-center space-y-4">
                <div className="w-12 h-12 mx-auto rounded-full bg-[#EDF4FC] flex items-center justify-center text-[#1672C2]">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h2 className="font-serif text-2xl font-extrabold text-[#0B2142]">
                  Ready to Send Your Inquiry
                </h2>
                <p className="text-sm sm:text-[15px] text-[#314866] max-w-md mx-auto leading-relaxed">
                  Choose WhatsApp or Email below to deliver your message directly to our{' '}
                  <strong>{boutique}</strong> team — nothing is stored or dropped.
                </p>
                <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
                  <a
                    href={`${buildWhatsAppHelpUrl(contactPhone).split('?')[0]}?text=${encodeURIComponent(
                      `Hello PLAYPEN UAE (${boutique}),\nName: ${name}\nEmail: ${email}\nInquiry: ${message}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto min-h-[48px] px-7 py-3 rounded-full bg-[#0B2142] text-white text-sm font-semibold hover:bg-[#143461] inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#25D366]" />
                    <span>Send via WhatsApp</span>
                  </a>
                  <a
                    href={`mailto:concierge@playpen.ae?subject=${encodeURIComponent(
                      `PLAYPEN Inquiry · ${boutique}`
                    )}&body=${encodeURIComponent(
                      `Name: ${name}\nEmail: ${email}\nShowroom: ${boutique}\n\n${message}`
                    )}`}
                    className="w-full sm:w-auto min-h-[48px] px-7 py-3 rounded-full border border-[#0B2142]/20 text-[#0B2142] text-sm font-semibold hover:bg-[#EDF4FC] inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Send via Email</span>
                  </a>
                </div>
                <div>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setBotAnswer('');
                    }}
                    className="mt-2 text-xs font-semibold underline text-[#5B7394] hover:text-[#0B2142] cursor-pointer"
                  >
                    Edit Inquiry Details
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <h2 className="font-serif text-2xl font-extrabold text-[#0B2142]">
                    Book a Visit or Ask a Question
                  </h2>
                  <p className="mt-1 text-xs sm:text-sm text-[#5B7394]">
                    Tell us your room size or which playpen you like, then send directly via WhatsApp or email.
                  </p>
                </div>

                {/* Honeypot anti-bot field */}
                <div className="hidden" aria-hidden="true">
                  <label>
                    Company Website
                    <input
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#0B2142] mb-1.5">
                      Full Name
                    </label>
                    <input
                      required
                      minLength={2}
                      maxLength={100}
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Amna Al Suwaidi"
                      className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-[#F6F9FE] text-base sm:text-sm text-[#0B2142] border border-[#0B2142]/12 focus:outline-none focus:border-[#2B9DF4]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0B2142] mb-1.5">
                      Email Address
                    </label>
                    <input
                      required
                      maxLength={160}
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="amna@example.ae"
                      className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-[#F6F9FE] text-base sm:text-sm text-[#0B2142] border border-[#0B2142]/12 focus:outline-none focus:border-[#2B9DF4]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0B2142] mb-1.5">
                    Preferred Showroom or Service
                  </label>
                  <select
                    value={boutique}
                    onChange={(e) => setBoutique(e.target.value)}
                    className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-[#F6F9FE] text-base sm:text-sm text-[#0B2142] border border-[#0B2142]/12 focus:outline-none focus:border-[#2B9DF4]"
                  >
                    <option>Dubai Design District (d3) Showroom</option>
                    <option>Abu Dhabi · Saadiyat Showroom</option>
                    <option>Home Sizing &amp; Video Help</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0B2142] mb-1.5">
                    Your Room Size or Question
                  </label>
                  <textarea
                    required
                    minLength={5}
                    maxLength={800}
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your room measurements, preferred style (mesh playpen, activity fence, play mat), or any questions..."
                    className="w-full px-4 py-3 rounded-xl bg-[#F6F9FE] text-base sm:text-sm text-[#0B2142] border border-[#0B2142]/12 focus:outline-none focus:border-[#2B9DF4]"
                  />
                </div>

                <div className="max-w-xs">
                  <label className="block text-xs font-semibold text-[#0B2142] mb-1.5">
                    Human Check: What is 3 + 4?
                  </label>
                  <input
                    required
                    type="text"
                    inputMode="numeric"
                    maxLength={4}
                    value={botAnswer}
                    onChange={(e) => setBotAnswer(e.target.value)}
                    placeholder="Enter answer"
                    className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-[#F6F9FE] text-base sm:text-sm text-[#0B2142] border border-[#0B2142]/12 focus:outline-none focus:border-[#2B9DF4]"
                  />
                </div>

                {formError && (
                  <p className="text-xs font-medium text-[#6F251F]">{formError}</p>
                )}

                <button
                  type="submit"
                  className="w-full sm:w-auto min-h-[48px] px-8 py-3 rounded-full bg-[#2B9DF4] text-white text-sm font-semibold hover:bg-[#1E8AE0] transition-colors shadow-sm cursor-pointer"
                >
                  Prepare Direct Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
