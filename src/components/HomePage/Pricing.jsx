"use client"

import React from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Check, ArrowRight } from "lucide-react"

const PricingSection = () => {
  const freePlanFeatures = [
    "Generate up to 2 AI courses",
    "Enroll in up to 2 courses",
    "Maximum 10 chapters per course",
    "Interactive AI course workspace",
  ]

  return (
    <section
      id="pricing"
      className="py-16 sm:py-24 bg-white border-y border-neutral-200"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Compact Section Header */}
        <div className="text-center max-w-lg mx-auto">
          <p className="text-xs font-semibold uppercase tracking-widest text-neutral-500">
            Pricing
          </p>
          <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-black">
            Start learning for free
          </h2>
          <p className="mt-2 text-sm text-neutral-600">
            Simple access with everything you need to create and study courses.
          </p>
        </div>

        {/* Compact Monochrome Free Plan Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35 }}
          className="mt-10 max-w-sm mx-auto"
        >
          <div className="rounded-2xl bg-white border border-neutral-900 p-6 sm:p-7 shadow-sm">
            {/* Top Row: Plan Name & Badge */}
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-black">Free Plan</h3>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-black text-white">
                Current Tier
              </span>
            </div>

            <p className="mt-1.5 text-xs text-neutral-500">
              For individual learners exploring AI-generated courses.
            </p>

            {/* Price */}
            <div className="mt-5 pb-5 border-b border-neutral-200 flex items-baseline gap-1">
              <span className="text-4xl font-extrabold tracking-tight text-black">
                $0
              </span>
              <span className="text-xs font-medium text-neutral-500">
                / forever
              </span>
            </div>

            {/* Compact Feature List */}
            <ul className="mt-5 space-y-3">
              {freePlanFeatures.map((feature) => (
                <li
                  key={feature}
                  className="flex items-center gap-2.5 text-sm text-neutral-800"
                >
                  <span className="w-4 h-4 rounded-full bg-black text-white flex items-center justify-center shrink-0">
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            {/* CTA Button */}
            <Link
              href="/workspace"
              className="group mt-6 w-full py-2.5 px-4 rounded-xl bg-black hover:bg-neutral-800 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
            >
              <span>Get Started</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>

            <p className="mt-3 text-center text-[11px] text-neutral-400">
              No credit card required
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default PricingSection