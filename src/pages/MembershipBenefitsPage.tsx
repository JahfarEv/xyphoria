import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  HiArrowLeft,
  HiArrowRight,
  HiOutlineBuildingStorefront,
  HiOutlineCreditCard,
  HiOutlineCheckCircle,
  HiOutlineEnvelope,
} from 'react-icons/hi2'

const benefits = [
  {
    icon: HiOutlineBuildingStorefront,
    eyebrow: 'Pocket Store',
    title: 'XYBUZ Prime Membership',
    description:
      'Build your online presence with a two-year Pocket Store subscription.',
    features: [
      'Two-year Pocket Store subscription',
      'Shop creation',
      'Product listings for 1,000+ products',
    ],
    action: 'Ask about XYBUZ Prime Membership',
    emailSubject: 'XYBUZ Prime Membership',
  },
  {
    icon: HiOutlineCreditCard,
    eyebrow: 'Digital business cards',
    title: 'Create cards for your businesses',
    description:
      'Create 20 digital business cards, with a different card for each of 20 businesses.',
    features: [
      '20 digital business cards',
      'Create a card for 20 different businesses',
      'Share your business details digitally',
    ],
    action: 'Request digital business cards',
    emailSubject: 'Digital Business Cards',
  },
]

export default function MembershipBenefitsPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <section className="relative overflow-hidden bg-brand-dark">
        <div className="absolute -right-24 -top-32 h-96 w-96 rounded-full border border-white/10" />
        <div className="absolute -right-8 -top-16 h-64 w-64 rounded-full border border-white/10" />
        <div className="relative mx-auto max-w-7xl px-6 py-16 md:px-8 md:py-24">
          <Link
            to="/"
            className="mb-10 inline-flex items-center gap-2 text-sm text-white/75 transition hover:text-white"
          >
            <HiArrowLeft />
            Back to home
          </Link>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-300">
              XYBUZ membership
            </span>
            <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
              Benefits built for your business
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/75 md:text-lg">
              Choose the tools that help you set up your shop and present your
              businesses online.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <div className="mb-10 max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-green">
              Choose how to join
            </span>
            <h2 className="mt-3 text-3xl font-bold text-brand-mid md:text-4xl">
              Select the option that fits your business
            </h2>
            <p className="mt-4 leading-relaxed text-slate-600">
              Choose Pocket Store membership or digital business cards, then
              contact our team to get started.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon

              return (
                <motion.article
                  key={benefit.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.1 }}
                  className="rounded-3xl border border-slate-100 bg-brand-cream p-7 sm:p-9"
                >
                  <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-light text-brand-green">
                    <Icon className="text-2xl" />
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-[0.15em] text-brand-green">
                    {benefit.eyebrow}
                  </span>
                  <h3 className="mt-2 text-2xl font-bold text-brand-dark">
                    {benefit.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-slate-600">
                    {benefit.description}
                  </p>
                  <ul className="mt-7 space-y-3 border-t border-slate-200 pt-6">
                    {benefit.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm text-slate-700"
                      >
                        <HiOutlineCheckCircle className="mt-0.5 shrink-0 text-lg text-brand-green" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={`mailto:hello@zyphoriz.com?subject=${encodeURIComponent(
                      benefit.emailSubject,
                    )}`}
                    className="mt-8 inline-flex items-center justify-center gap-2 self-start rounded-full bg-brand-green px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-2"
                  >
                    <HiOutlineEnvelope className="text-base" />
                    {benefit.action}
                  </a>
                </motion.article>
              )
            })}
          </div>

          <div className="mt-10 flex justify-center">
            <Link
              to="/#services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand-green transition hover:text-brand-dark"
            >
              Explore our services
              <HiArrowRight />
            </Link>
          </div>
        </div>
      </section>
    </motion.div>
  )
}
