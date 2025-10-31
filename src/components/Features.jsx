import React from 'react';
import { Users, Shield, Globe, BookOpen } from 'lucide-react';
import { motion } from 'framer-motion';

const features = [
  {
    title: 'Centralized Management',
    desc: 'Streamline opportunities across departments with powerful tools for publishing, tracking, and reporting.',
    icon: BookOpen,
  },
  {
    title: 'Student Discovery',
    desc: 'Help students find extracurriculars, workshops, volunteering, and pre‑college programs that match their goals.',
    icon: Globe,
  },
  {
    title: 'Secure & Compliant',
    desc: 'Enterprise‑grade security and privacy by design to protect your community and data.',
    icon: Shield,
  },
  {
    title: 'Built for Qatar',
    desc: 'Localized for institutions across Qatar with multi‑lingual interfaces and regional support.',
    icon: Users,
  },
];

const Features = () => {
  return (
    <section id="features" className="relative mx-auto max-w-7xl px-6 py-20">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="font-geist text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl">Why ConnectED</h2>
        <p className="mt-4 text-gray-600">
          A modern platform that connects institutions and students with clarity, speed, and measurable outcomes.
        </p>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
            className="group rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:shadow-md"
          >
            <div className="mb-4 inline-flex rounded-xl bg-red-50 p-3 text-red-600 ring-1 ring-red-100">
              <f.icon size={22} />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">{f.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-gray-600">{f.desc}</p>
          </motion.div>
        ))}
      </div>

      <div className="pointer-events-none absolute inset-x-0 -z-0 top-1/3 h-64 bg-gradient-to-b from-rose-50/60 to-transparent blur-2xl" />
    </section>
  );
};

export default Features;
