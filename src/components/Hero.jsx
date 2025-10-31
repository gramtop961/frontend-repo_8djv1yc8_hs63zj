import React from 'react';
import Spline from '@splinetool/react-spline';
import { Rocket, ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] w-full overflow-hidden">
      {/* 3D Interactive Cover */}
      <div className="absolute inset-0">
        <Spline scene="https://prod.spline.design/zhZFnwyOYLgqlLWk/scene.splinecode" style={{ width: '100%', height: '100%' }} />
        {/* subtle gradient tint that doesn't block interaction */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/60 via-white/30 to-white"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center justify-center px-6 pt-28 text-center sm:pt-36">
        <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-red-50 px-3 py-1 text-xs font-medium text-red-600 ring-1 ring-red-100">
          <Rocket size={16} /> Qatar’s Opportunity Platform
        </span>
        <h1 className="font-geist text-4xl font-semibold leading-tight tracking-tight text-gray-900 sm:text-5xl md:text-6xl">
          ConnectED
          <span className="block bg-gradient-to-r from-red-600 via-rose-500 to-orange-500 bg-clip-text text-transparent">
            Opportunity Management & Discovery
          </span>
        </h1>
        <p className="mt-6 max-w-2xl text-base text-gray-600 sm:text-lg">
          We help organizations, schools, and institutions across Qatar manage student opportunities while empowering students to discover and apply to extracurriculars, workshops, volunteering, and pre‑college programs — all in one place.
        </p>
        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
          <a
            href="#get-started"
            className="group inline-flex items-center justify-center rounded-lg bg-red-600 px-5 py-3 text-white shadow-lg shadow-red-600/20 transition hover:bg-red-700"
          >
            Get started
            <ArrowRight className="ml-2 transition-transform group-hover:translate-x-0.5" size={18} />
          </a>
          <a
            href="#how"
            className="inline-flex items-center justify-center rounded-lg border border-gray-200 bg-white px-5 py-3 text-gray-800 hover:border-gray-300 hover:bg-gray-50"
          >
            Learn how it works
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
