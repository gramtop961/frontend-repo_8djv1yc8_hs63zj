import React from 'react';
import { ArrowRight, Mail } from 'lucide-react';

const CTA = () => {
  return (
    <section id="get-started" className="relative overflow-hidden py-20">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(244,63,94,0.12),transparent_60%)]" />
      <div className="relative mx-auto max-w-5xl rounded-3xl border border-gray-100 bg-white/90 p-10 shadow-xl backdrop-blur-sm md:p-14">
        <div className="mx-auto max-w-3xl text-center">
          <h3 className="font-geist text-2xl font-semibold tracking-tight text-gray-900 sm:text-3xl">
            Ready to accelerate opportunities across Qatar?
          </h3>
          <p className="mt-3 text-gray-600">
            Join institutions modernizing student engagement with ConnectED. Get a demo or early access today.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="mailto:hello@connected.qa"
              className="inline-flex items-center justify-center rounded-lg bg-gray-900 px-5 py-3 text-white shadow-lg transition hover:bg-black"
            >
              <Mail size={18} className="mr-2" /> Request a demo
            </a>
            <a
              href="#features"
              className="group inline-flex items-center justify-center rounded-lg border border-gray-200 bg-white px-5 py-3 text-gray-800 hover:border-gray-300 hover:bg-gray-50"
            >
              Explore features
              <ArrowRight size={18} className="ml-2 transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>
      </div>

      <div className="mt-10 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} ConnectED — Qatar’s Opportunity Management & Discovery Platform
      </div>
    </section>
  );
};

export default CTA;
