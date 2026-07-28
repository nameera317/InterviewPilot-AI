import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import CursorGlow from '@/components/CursorGlow';
import Nav from '@/components/landing/Nav';
import Hero from '@/components/landing/Hero';
import Features from '@/components/landing/Features';
import Companies from '@/components/landing/Companies';
import RecruiterSection from '@/components/landing/RecruiterSection';
import { Stats, Testimonials } from '@/components/landing/Sections';
import Footer from '@/components/landing/Footer';
import Dashboard from '@/components/Dashboard';
import Setup from '@/components/interview/Setup';
import Interview from '@/components/interview/Interview';
import Scorecard from '@/components/interview/Scorecard';
import ResumeAnalyzer from '@/components/interview/ResumeAnalyzer';
import type { InterviewConfig } from '@/lib/nova';
import type { Report } from '@/lib/scoring';

type View = 'landing' | 'dashboard' | 'setup' | 'interview' | 'scorecard' | 'resume';

export default function App() {
  const [view, setView] = useState<View>('landing');
  const [config, setConfig] = useState<InterviewConfig | null>(null);
  const [report, setReport] = useState<Report | null>(null);

  const goLanding = () => { setView('landing'); window.scrollTo({ top: 0 }); };
  const goDashboard = () => { setView('dashboard'); window.scrollTo({ top: 0 }); };
  const goSetup = () => { setView('setup'); window.scrollTo({ top: 0 }); };
  const goResume = () => { setView('resume'); window.scrollTo({ top: 0 }); };

  const startInterview = (c: InterviewConfig) => {
    setConfig(c);
    setReport(null);
    setView('interview');
    window.scrollTo({ top: 0 });
  };

  const finishInterview = (r: Report) => {
    setReport(r);
    setView('scorecard');
    window.scrollTo({ top: 0 });
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-ink-950 text-ink-100">
      <CursorGlow />

      {view === 'landing' && (
        <div className="pointer-events-none fixed inset-0 bg-grid bg-grid-faint opacity-[0.4] mask-fade-b" />
      )}

      {view === 'landing' && <Nav onStart={goDashboard} />}

      <AnimatePresence mode="wait">
        <motion.main
          key={view}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3 }}
        >
          {view === 'landing' && (
            <>
              <Hero onStart={goDashboard} onWatchDemo={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })} />
              <Features />
              <Companies />
              <RecruiterSection />
              <Stats />
              <section id="testimonials">
                <Testimonials />
              </section>
              <Footer />
            </>
          )}

          {view === 'dashboard' && (
            <Dashboard onStartInterview={goSetup} onResume={goResume} onBack={goLanding} />
          )}

          {view === 'setup' && <Setup onStart={startInterview} onBack={goDashboard} />}

          {view === 'interview' && config && (
            <Interview config={config} onFinish={finishInterview} onExit={goDashboard} />
          )}

          {view === 'scorecard' && report && config && (
            <Scorecard report={report} config={config} onRetry={goSetup} onHome={goDashboard} />
          )}

          {view === 'resume' && <ResumeAnalyzer onBack={goDashboard} />}
        </motion.main>
      </AnimatePresence>
    </div>
  );
}
