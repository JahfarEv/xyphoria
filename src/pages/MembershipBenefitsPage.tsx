// import { Link } from 'react-router-dom'
// import { motion } from 'framer-motion'
// import {
//   HiArrowLeft,
//   HiArrowRight,
//   HiOutlineBuildingStorefront,
//   HiOutlineCreditCard,
//   HiOutlineCheckCircle,
//   HiOutlineEnvelope,
// } from 'react-icons/hi2'

// const benefits = [
//   {
//     icon: HiOutlineBuildingStorefront,
//     eyebrow: 'Pocket Store',
//     title: 'XYBUZ Prime Membership',
//     description:
//       'Build your online presence with a two-year Pocket Store subscription.',
//     features: [
//       'Two-year Pocket Store subscription',
//       'Shop creation',
//       'Product listings for 1,000+ products',
//     ],
//     action: 'Ask about XYBUZ Prime Membership',
//     emailSubject: 'XYBUZ Prime Membership',
//   },
//   {
//     icon: HiOutlineCreditCard,
//     eyebrow: 'Digital business cards',
//     title: 'Create cards for your businesses',
//     description:
//       'Create 20 digital business cards, with a different card for each of 20 businesses.',
//     features: [
//       '20 digital business cards',
//       'Create a card for 20 different businesses',
//       'Share your business details digitally',
//     ],
//     action: 'Request digital business cards',
//     emailSubject: 'Digital Business Cards',
//   },
// ]

// export default function MembershipBenefitsPage() {
//   return (
//     <motion.div
//       initial={{ opacity: 0 }}
//       animate={{ opacity: 1 }}
//       exit={{ opacity: 0 }}
//       transition={{ duration: 0.4 }}
//     >
//       <section className="relative overflow-hidden bg-brand-dark">
//         <div className="absolute -right-24 -top-32 h-96 w-96 rounded-full border border-white/10" />
//         <div className="absolute -right-8 -top-16 h-64 w-64 rounded-full border border-white/10" />
//         <div className="relative mx-auto max-w-7xl px-6 py-16 md:px-8 md:py-24">
//           <Link
//             to="/"
//             className="mb-10 inline-flex items-center gap-2 text-sm text-white/75 transition hover:text-white"
//           >
//             <HiArrowLeft />
//             Back to home
//           </Link>
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6 }}
//             className="max-w-3xl"
//           >
//             <span className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-300">
//               XYBUZ membership
//             </span>
//             <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
//               Benefits built for your business
//             </h1>
//             <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/75 md:text-lg">
//               Choose the tools that help you set up your shop and present your
//               businesses online.
//             </p>
//           </motion.div>
//         </div>
//       </section>

//       <section className="bg-white py-16 md:py-20">
//         <div className="mx-auto max-w-7xl px-6 md:px-8">
//           <div className="mb-10 max-w-2xl">
//             <span className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-green">
//               Choose how to join
//             </span>
//             <h2 className="mt-3 text-3xl font-bold text-brand-mid md:text-4xl">
//               Select the option that fits your business
//             </h2>
//             <p className="mt-4 leading-relaxed text-slate-600">
//               Choose Pocket Store membership or digital business cards, then
//               contact our team to get started.
//             </p>
//           </div>

//           <div className="grid gap-6 lg:grid-cols-2">
//             {benefits.map((benefit, index) => {
//               const Icon = benefit.icon

//               return (
//                 <motion.article
//                   key={benefit.title}
//                   initial={{ opacity: 0, y: 20 }}
//                   whileInView={{ opacity: 1, y: 0 }}
//                   viewport={{ once: true }}
//                   transition={{ duration: 0.45, delay: index * 0.1 }}
//                   className="rounded-3xl border border-slate-100 bg-brand-cream p-7 sm:p-9"
//                 >
//                   <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-light text-brand-green">
//                     <Icon className="text-2xl" />
//                   </div>
//                   <span className="text-xs font-semibold uppercase tracking-[0.15em] text-brand-green">
//                     {benefit.eyebrow}
//                   </span>
//                   <h3 className="mt-2 text-2xl font-bold text-brand-dark">
//                     {benefit.title}
//                   </h3>
//                   <p className="mt-3 leading-relaxed text-slate-600">
//                     {benefit.description}
//                   </p>
//                   <ul className="mt-7 space-y-3 border-t border-slate-200 pt-6">
//                     {benefit.features.map((feature) => (
//                       <li
//                         key={feature}
//                         className="flex items-start gap-3 text-sm text-slate-700"
//                       >
//                         <HiOutlineCheckCircle className="mt-0.5 shrink-0 text-lg text-brand-green" />
//                         {feature}
//                       </li>
//                     ))}
//                   </ul>
//                   <a
//                     href={`mailto:hello@zyphoriz.com?subject=${encodeURIComponent(
//                       benefit.emailSubject,
//                     )}`}
//                     className="mt-8 inline-flex items-center justify-center gap-2 self-start rounded-full bg-brand-green px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-2"
//                   >
//                     <HiOutlineEnvelope className="text-base" />
//                     {benefit.action}
//                   </a>
//                 </motion.article>
//               )
//             })}
//           </div>

//           <div className="mt-10 flex justify-center">
//             <Link
//               to="/#services"
//               className="inline-flex items-center gap-2 text-sm font-semibold text-brand-green transition hover:text-brand-dark"
//             >
//               Explore our services
//               <HiArrowRight />
//             </Link>
//           </div>
//         </div>
//       </section>
//     </motion.div>
//   )
// }

import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import {
  HiArrowLeft,
  HiArrowRight,
  HiOutlineBuildingStorefront,
  HiOutlineCreditCard,
  HiOutlineEnvelope,
  HiOutlineSparkles,
  HiOutlineBanknotes,
  HiOutlineArrowPath,
  HiOutlineUserGroup,
  HiOutlineChartBar,
  HiOutlineShoppingBag,
  HiOutlineGift,
} from 'react-icons/hi2'

const offers = [
  {
    id: 'xybuz-prime',
    icon: HiOutlineBuildingStorefront,
    eyebrow: 'Pocket Store · XYBUZ Prime',
    title: 'XYBUZ Prime Membership',
    price: '₹10,000',
    priceNote: 'one-time',
    tag: 'Most complete',
    featured: true,
    description:
      'Your complete Pocket Store membership — build your shop, list products, and grow with company-backed benefits.',
    features: [
      { icon: HiOutlineBuildingStorefront, text: '2-year Pocket Store subscription' },
      { icon: HiOutlineShoppingBag, text: 'List 1,000+ products in your shop' },
      { icon: HiOutlineArrowPath, text: 'Change your subscription to any plan, anytime' },
      { icon: HiOutlineBanknotes, text: '54 months of dividend benefits' },
      { icon: HiOutlineGift, text: 'All company benefits included' },
      { icon: HiOutlineChartBar, text: 'Growth tied to company performance' },
    ],
    action: 'Ask about XYBUZ Prime Membership',
    emailSubject: 'XYBUZ Prime Membership — ₹10,000',
  },
  {
    id: 'zyphoriz-card',
    icon: HiOutlineCreditCard,
    eyebrow: 'Digital business cards · Zyphoriz',
    title: 'Zyphoriz Business Digital Card',
    price: '₹10,000',
    priceNote: 'one-time',
    tag: 'Best for sharing',
    featured: false,
    description:
      'Get 25 digital business card subscriptions — sell them or provide them to 25 businesses, and earn with company growth.',
    features: [
      { icon: HiOutlineCreditCard, text: '25 digital business card subscriptions' },
      { icon: HiOutlineUserGroup, text: 'Sell them or provide to 25 businesses' },
      { icon: HiOutlineGift, text: 'All company benefits included' },
      { icon: HiOutlineChartBar, text: 'Growth tied to company performance' },
    ],
    action: 'Request Zyphoriz business cards',
    emailSubject: 'Zyphoriz Business Digital Card — ₹10,000',
  },
]

const sharedBenefits = [
  { icon: HiOutlineGift, label: 'All company benefits' },
  { icon: HiOutlineChartBar, label: 'Company growth-based rewards' },
  { icon: HiOutlineBanknotes, label: 'Earning opportunity' },
]

type OfferCardProps = {
  offer: (typeof offers)[number]
  index: number
  reduceMotion: ReturnType<typeof useReducedMotion>
}

function OfferCard({ offer, index, reduceMotion }: OfferCardProps) {
  const Icon = offer.icon
  const dark = offer.featured

  const styles = dark
    ? {
        card: 'bg-brand-dark text-white border-white/10 shadow-hover',
        iconBox: 'bg-white/10 text-emerald-300',
        eyebrow: 'text-emerald-300',
        title: 'text-white',
        price: 'text-white',
        priceNote: 'text-emerald-300',
        desc: 'text-white/75',
        divider: 'border-white/15',
        featureText: 'text-white/90',
        featureIcon: 'bg-white/10 text-emerald-300',
        tag: 'bg-brand-yellow text-brand-dark',
        button:
          'bg-white text-brand-dark hover:bg-brand-light focus-visible:ring-white focus-visible:ring-offset-brand-dark',
      }
    : {
        card: 'bg-white text-brand-dark border-slate-200 shadow-soft',
        iconBox: 'bg-brand-light text-brand-green',
        eyebrow: 'text-brand-green',
        title: 'text-brand-dark',
        price: 'text-brand-dark',
        priceNote: 'text-brand-green',
        desc: 'text-slate-600',
        divider: 'border-slate-200',
        featureText: 'text-slate-700',
        featureIcon: 'bg-brand-light text-brand-green',
        tag: 'bg-brand-light text-brand-green',
        button:
          'bg-brand-green text-white hover:bg-brand-dark focus-visible:ring-brand-green focus-visible:ring-offset-white',
      }

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45, delay: index * 0.1 }}
      className={`relative flex flex-col overflow-hidden rounded-[2rem] border p-6 sm:p-9 ${styles.card}`}
    >
      {dark && (
        <>
          <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-brand-green/25 blur-3xl" />
          <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full border border-white/10" />
        </>
      )}

      {/* Top row: icon + tag */}
      <div className="relative flex items-start justify-between gap-4">
        <div
          className={`flex h-14 w-14 items-center justify-center rounded-2xl ${styles.iconBox}`}
        >
          <Icon className="text-2xl" />
        </div>
        <span
          className={`rounded-full px-3 py-1.5 text-xs font-semibold ${styles.tag}`}
        >
          {offer.tag}
        </span>
      </div>

      {/* Title block */}
      <p className={`relative mt-6 text-sm font-semibold ${styles.eyebrow}`}>
        {offer.eyebrow}
      </p>
      <h3
        className={`relative mt-1.5 text-2xl font-bold leading-tight sm:text-3xl ${styles.title}`}
      >
        {offer.title}
      </h3>

      {/* Price */}
      <div className="relative mt-5 flex items-baseline gap-2">
        <span
          className={`text-4xl font-extrabold tracking-tight sm:text-5xl ${styles.price}`}
        >
          {offer.price}
        </span>
        <span className={`text-sm font-semibold ${styles.priceNote}`}>
          {offer.priceNote}
        </span>
      </div>

      <p className={`relative mt-4 max-w-prose leading-relaxed ${styles.desc}`}>
        {offer.description}
      </p>

      {/* Features */}
      <ul
        className={`relative mt-7 grid flex-1 content-start gap-3.5 border-t pt-6 ${styles.divider} ${
          dark ? 'sm:grid-cols-2' : ''
        }`}
      >
        {offer.features.map((feature) => {
          const FeatureIcon = feature.icon
          return (
            <li
              key={feature.text}
              className={`flex items-center gap-3 text-sm leading-snug ${styles.featureText}`}
            >
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${styles.featureIcon}`}
              >
                <FeatureIcon className="text-lg" />
              </span>
              {feature.text}
            </li>
          )
        })}
      </ul>

      {/* CTA */}
      <a
        href={`mailto:hello@zyphoriz.com?subject=${encodeURIComponent(
          offer.emailSubject,
        )}`}
        className={`relative mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 sm:w-auto sm:self-start ${styles.button}`}
      >
        <HiOutlineEnvelope className="text-base" />
        {offer.action}
      </a>
    </motion.article>
  )
}

export default function MembershipBenefitsPage() {
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Hero */}
     
{/* Premium Membership Hero */}
<section className="relative isolate overflow-hidden bg-gradient-to-br from-brand-cream via-white to-brand-light">
  {/* Decorative background */}
  <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-brand-green/10 blur-3xl" />
  <div className="pointer-events-none absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-emerald-200/20 blur-3xl" />

  <div className="relative mx-auto max-w-7xl px-5 py-8 sm:px-6 md:px-8 md:py-14">
    <Link
      to="/"
      className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/70 px-4 py-2 text-sm font-medium text-slate-600 shadow-sm transition hover:border-brand-green hover:text-brand-green"
    >
      <HiArrowLeft />
      Back to home
    </Link>

    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="mx-auto mt-12 max-w-4xl text-center md:mt-16"
    >
      {/* Badge */}
      <div className="inline-flex items-center gap-2 rounded-full border border-brand-green/20 bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-brand-green shadow-sm sm:text-sm">
        <HiOutlineSparkles className="text-lg" />
        XYBUZ Business Membership
      </div>

      {/* Heading */}
      <h1 className="mt-7 text-4xl font-extrabold leading-[1.15] tracking-tight text-brand-dark sm:text-5xl md:text-6xl">
        More Than Membership.
        <span className="mt-2 block text-brand-green">
          An Opportunity to Grow.
        </span>
      </h1>

      {/* Description */}
      <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
        Take your business further with XYBUZ. Discover membership
        opportunities designed to help you build your digital presence,
        connect with businesses, and grow together.
      </p>

      {/* CTA buttons */}
      <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <a
          href="#offers"
          className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-brand-green px-8 py-4 text-sm font-bold text-white shadow-lg shadow-brand-green/20 transition duration-300 hover:-translate-y-1 hover:bg-brand-dark hover:shadow-xl sm:w-auto"
        >
          Explore Membership Plans
          <HiArrowRight className="transition-transform group-hover:translate-x-1" />
        </a>

        <a
          href="mailto:hello@zyphoriz.com?subject=XYBUZ%20Membership%20Enquiry"
          className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-8 py-4 text-sm font-bold text-brand-dark shadow-sm transition hover:-translate-y-1 hover:border-brand-green hover:text-brand-green sm:w-auto"
        >
          <HiOutlineEnvelope className="text-lg" />
          Talk to Our Team
        </a>
      </div>

      {/* Benefits strip */}
      <div className="mx-auto mt-12 grid max-w-3xl grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
        {[
          { icon: HiOutlineBuildingStorefront, text: "Digital Business Growth" },
          { icon: HiOutlineUserGroup, text: "Business Opportunities" },
          { icon: HiOutlineChartBar, text: "Growth-Based Benefits" },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.text}
              className="flex items-center justify-center gap-3 rounded-2xl border border-white bg-white/75 px-4 py-4 shadow-sm backdrop-blur-sm"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-light text-brand-green">
                <Icon className="text-xl" />
              </span>
              <span className="text-left text-sm font-semibold text-brand-dark">
                {item.text}
              </span>
            </div>
          );
        })}
      </div>
    </motion.div>
  </div>
</section>


      {/* Offers */}
      <section
        id="offers"
        className="scroll-mt-4 bg-gradient-to-b from-brand-cream to-white py-14 md:py-20"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-6 md:px-8">
     

          <div className="grid items-stretch gap-6 lg:grid-cols-[1.25fr_1fr]">
            {offers.map((offer, index) => (
              <OfferCard
                key={offer.id}
                offer={offer}
                index={index}
                reduceMotion={reduceMotion}
              />
            ))}
          </div>

          {/* Shared benefits */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="mt-6 rounded-[2rem] border border-brand-green/15 bg-brand-light px-6 py-7 sm:px-9"
          >
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-center gap-3 text-brand-dark">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-brand-green shadow-soft">
                  <HiOutlineSparkles className="text-2xl" />
                </span>
                <p className="text-base font-semibold">
                  Included with both options
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {sharedBenefits.map((benefit) => {
                  const BenefitIcon = benefit.icon
                  return (
                    <span
                      key={benefit.label}
                      className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-brand-dark shadow-soft"
                    >
                      <BenefitIcon className="text-brand-green" />
                      {benefit.label}
                    </span>
                  )
                })}
              </div>

              <Link
                to="/#services"
                className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-brand-green transition hover:text-brand-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-2"
              >
                Explore our services
                <HiArrowRight className="transition group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </motion.div>
  )
}