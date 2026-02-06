import { Hero } from './Hero';
import { Problem } from './Problem';
import { Solution } from './Solution';
import { Features } from './Features';
import { HowItWorks } from './HowItWorks';
import { Benefits } from './Benefits';
import { Demo } from './Demo';
import { Testimonials } from './Testimonials';
import { CTA } from './CTA';
import { Footer } from './Footer';
import { Navbar } from './Navbar';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <Problem />
      <Solution />
      <Features />
      <HowItWorks />
      <Benefits />
      <Demo />
      <Testimonials />
      <CTA />
      <Footer />
    </div>
  );
}
