// import { motion } from 'framer-motion'
// import { Link } from 'react-router-dom'
// import { HiArrowRight } from 'react-icons/hi2'

// const joiningSteps = [
//   {
//     number: '01',
//     title: 'Discover the opportunity',
//     text: 'Learn how XYBUZ membership can support your business goals and unlock more earning potential.',
//   },
//   {
//     number: '02',
//     title: 'Explore your options',
//     text: 'Review the details and choose the path that suits your needs — and your earnings ambitions.',
//   },
//   {
//     number: '03',
//     title: 'Connect with our team',
//     text: 'Reach out and we’ll guide you through getting started and earning more.',
//     cta: {
//       label: 'Log in',
//       href: 'https://www.nexusventuresllc.in/login',
//     },
//   },
// ]

// export default function MembershipBenefitsSection() {
//   return (
//     <section id="member-benefits" className="bg-brand-cream py-20 md:py-24">
//       <div className="mx-auto max-w-7xl px-6">
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.5 }}
//           className="mx-auto mb-12 max-w-2xl text-center"
//         >
//           <span className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-green">
//             Membership opportunity
//           </span>
//           <h2 className="mt-3 text-3xl font-bold text-brand-mid md:text-4xl">
//             Getting started is simple.
//           </h2>
//           <p className="mx-auto mt-4 max-w-xl leading-relaxed text-slate-600">
//             Follow a few simple steps to explore the opportunity, earn more
//             earnings, and find the right way to join.
//           </p>
//         </motion.div>

//         <div className="grid gap-5 md:grid-cols-3">
//           {joiningSteps.map((step, index) => (
//             <motion.article
//               key={step.number}
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ duration: 0.45, delay: index * 0.08 }}
//               className="flex flex-col rounded-3xl border border-slate-100 bg-white p-7 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-brand-green/25 hover:shadow-hover sm:p-8"
//             >
//               <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-light text-sm font-bold text-brand-green">
//                 {step.number}
//               </span>
//               <h3 className="mt-6 text-xl font-bold text-brand-dark">
//                 {step.title}
//               </h3>
//               <p className="mt-3 text-sm leading-relaxed text-slate-600">
//                 {step.text}
//               </p>
//               {step.cta && (
//                 <a
//                   href={step.cta.href}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-brand-green px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-mid focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-2"
//                 >
//                   {step.cta.label}
//                   <HiArrowRight />
//                 </a>
//               )}
//             </motion.article>
//           ))}
//         </div>

//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.5, delay: 0.15 }}
//           className="group relative mt-8 min-h-56 overflow-hidden rounded-3xl sm:min-h-64"
//         >
//           <img
//             src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1600&q=85"
//             alt=""
//             loading="lazy"
//             className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
//           />
//           <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/95 via-brand-dark/75 to-brand-dark/25" />
//           <div className="relative flex h-full min-h-56 flex-col items-start justify-center gap-6 p-7 sm:min-h-64 sm:flex-row sm:items-center sm:justify-between sm:p-10">
//             <div className="max-w-xl text-white">
//               <h3 className="text-2xl font-bold sm:text-3xl">
//                 Ready to earn more earnings?
//               </h3>
//               <p className="mt-2 text-sm leading-relaxed text-white/80 sm:text-base">
//                 Explore the joining options, find the right fit for your
//                 business, and start maximizing your earnings.
//               </p>
//             </div>
//             <Link
//               to="/membership-benefits"
//               className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand-dark transition hover:bg-brand-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-yellow focus-visible:ring-offset-2 focus-visible:ring-offset-brand-dark"
//             >
//               View joining options
//               <HiArrowRight />
//             </Link>
//           </div>
//         </motion.div>
//       </div>
//     </section>
//   )
// }

import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  HiArrowRight,
  HiSparkles,
  HiCreditCard,
  HiArrowTrendingUp,
} from 'react-icons/hi2'

const options = [
  { name: 'XYBUZ Prime Membership', icon: HiSparkles },
  { name: 'Zyphoriz Business Digital Card', icon: HiCreditCard },
]

const growthSymbols = [HiArrowTrendingUp, HiSparkles, HiCreditCard]

export default function MembershipBenefitsSection() {
  return (
    <section id="member-benefits" className="bg-brand-cream py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="group relative overflow-hidden rounded-3xl shadow-soft"
        >
          {/* Growth / success background image */}
          <img
            src="https://images.unsplash.com/photo-1553729459-efe14ef6055d?auto=format&fit=crop&w=1600&q=85"
            alt=""
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          {/* Dark gradient overlay for readability */}
          <div className="absolute inset-0 bg-gradient-to-br from-brand-dark/95 via-brand-mid/85 to-brand-green/70" />

          {/* Soft glow accents */}
          <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-brand-yellow/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-white/10 blur-3xl" />

          <div className="relative px-7 py-14 text-center sm:px-12 sm:py-20">
            <div className="mx-auto max-w-2xl">
              {/* Growth symbols row */}
              <div className="mb-6 flex items-center justify-center gap-3">
                {growthSymbols.map((Icon, i) => (
                  <span
                    key={i}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-brand-yellow backdrop-blur"
                  >
                    <Icon className="text-lg" />
                  </span>
                ))}
              </div>

              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-brand-yellow backdrop-blur">
                <HiSparkles />
              Members benefits
              </span>

              <h2 className="mt-5 text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl">
                Get more financial freedom opportunity.
              </h2>

              <p className="mx-auto mt-4 max-w-xl leading-relaxed text-white/80">
                Choose the path that fits your goals — unlock a simple,
                rewarding way to earn more and move toward the financial
                freedom you deserve.
              </p>

              {/* The two options */}
              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                {options.map((option) => {
                  const Icon = option.icon
                  return (
                    <span
                      key={option.name}
                      className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur"
                    >
                      <Icon className="text-brand-yellow" />
                      {option.name}
                    </span>
                  )
                })}
              </div>

              <Link
                to="/membership-benefits"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand-dark transition hover:bg-brand-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-yellow focus-visible:ring-offset-2 focus-visible:ring-offset-brand-dark"
              >
                Explore the opportunity
                <HiArrowRight />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}