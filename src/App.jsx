import React from 'react';
import Hero from './components/Hero';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import CTA from './components/CTA';

const App = () => {
  return (
    <div className="min-h-screen bg-white antialiased">
      <header className="absolute left-0 right-0 top-0 z-20">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a href="#" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-red-600 to-orange-500 text-white font-bold">C</div>
            <span className="font-geist text-lg font-semibold tracking-tight text-gray-900">ConnectED</span>
          </a>
          <div className="hidden items-center gap-6 text-sm text-gray-700 sm:flex">
            <a href="#features" className="hover:text-gray-900">Features</a>
            <a href="#how" className="hover:text-gray-900">How it works</a>
            <a href="#get-started" className="rounded-lg bg-gray-900 px-4 py-2 text-white hover:bg-black">Get started</a>
          </div>
        </nav>
      </header>

      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <CTA />
      </main>
    </div>
  );
};

export default App;
