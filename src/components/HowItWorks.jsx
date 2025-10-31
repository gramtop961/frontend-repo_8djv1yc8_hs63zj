import React from 'react';
import { motion } from 'framer-motion';
import { Building2, Search, ClipboardList, CheckCircle2 } from 'lucide-react';

const steps = [
  {
    title: 'Publish & Manage',
    desc: 'Organizations and schools create opportunities with eligibility, timelines, capacity, and custom fields.',
    icon: Building2,
  },
  {
    title: 'Discover',
    desc: 'Students browse a curated catalog and get personalized matches based on interests and goals.',
    icon: Search,
  },
  {
    title: 'Apply & Track',
    desc: 'Unified applications, status updates, and messaging keep everyone aligned and on time.',
    icon: ClipboardList,
  },
  {
    title: 'Measure Impact',
    desc: 'Dashboards and exports quantify participation, outcomes, and institutional impact.',
    icon: CheckCircle2,
  },
];

const HowItWorks = () => {
  return (
    <section id="how" className="bg-gradient-to-b from-white to-gray-50/70 py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-geist text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl">How it works</h2>
          <p className="mt-4 text-gray-600">Designed to be effortless for teams and empowering for students.</p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="relative rounded-2xl border border-gray-100 bg-white p-6 shadow-sm"
            >
              <div className="mb-4 inline-flex rounded-xl bg-gray-50 p-3 text-gray-700 ring-1 ring-gray-100">
                <s.icon size={22} />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
