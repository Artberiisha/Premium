import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  ShieldCheck, 
  ChevronRight, 
  Layers,
  BarChart3
} from 'lucide-react';

// --- COMPONENTS ---

const SolutionCard: React.FC<{ icon: React.ReactNode; title: string; desc: string }> = ({ icon, title, desc }) => (
  <div className="group p-8 bg-premium-dark border border-white/5 hover:border-premium-gold/30 transition-all duration-500 cursor-pointer relative overflow-hidden">
    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
      {icon}
    </div>
    <div className="mb-6">{icon}</div>
    <h3 className="text-xl font-bold mb-4">{title}</h3>
    <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
    <div className="mt-8 h-1 w-0 group-hover:w-full bg-premium-gold transition-all duration-500" />
  </div>
);

// Helper to scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

// --- PAGES ---

// 1. SOLUTIONS PAGE
const SolutionsPage = () => (
  <div className="pt-32 pb-20 container mx-auto px-6 text-center min-h-screen">
    <h1 className="text-5xl font-bold text-premium-gold mb-6">Our Solutions</h1>
    <p className="text-gray-400">Detailed breakdown of our security and infrastructure solutions.</p>
  </div>
);

// 2. ENTERPRISES PAGE
const EnterprisesPage = () => (
  <div className="pt-32 pb-20 container mx-auto px-6 text-center min-h-screen">
    <h1 className="text-5xl font-bold text-premium-gold mb-6">For Enterprises</h1>
    <p className="text-gray-400">How we help Fortune 500 companies scale.</p>
  </div>
);

// 3. CASE STUDIES PAGE
const CaseStudiesPage = () => (
  <div className="pt-32 pb-20 container mx-auto px-6 text-center min-h-screen">
    <h1 className="text-5xl font-bold text-premium-gold mb-6">Case Studies</h1>
    <p className="text-gray-400">Real world examples of our success.</p>
  </div>
);

// 4. HOME PAGE (Updated with Video Background)
const HomePage = () => (
  <>
    {/* Hero Section */}
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      
      {/* --- VIDEO BACKGROUND START --- */}
      <div className="absolute inset-0 w-full h-full z-0">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline 
          className="w-full h-full object-cover opacity-85" // Adjust opacity (0.1 - 1) to make it darker/lighter
        >
          {/* I included a high-quality abstract tech video link here. 
              You can replace this URL with your own local file path later. */}
          <source 
            src="14203481_3840_2160_25fps.mp4" 
            type="video/mp4" 
          />
        </video>
        
        {/* Dark Overlay: Ensures text is readable over the video */}
        <div className="absolute inset-0 bg-black/50"></div>
        
        {/* Gradient: Smoothly fades the bottom of video into the next section */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-premium-black"></div>
      </div>
      {/* --- VIDEO BACKGROUND END --- */}

      {/* Content Container (Added z-10 to sit ON TOP of video) */}
      <div className="container mx-auto px-6 relative z-10 text-center">
        <span className="inline-block py-1 px-3 rounded-full border border-premium-gold/30 text-[10px] uppercase tracking-[0.3em] text-premium-gold mb-8 bg-black/30 backdrop-blur-sm">
          Next Generation Infrastructure
        </span>
        <h1 className="text-5xl md:text-8xl font-bold tracking-tighter mb-8 leading-tight">
          We architect the <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-premium-gold via-yellow-100 to-premium-gold">
            Future of Fortune 500
          </span>
        </h1>
        <p className="max-w-2xl mx-auto text-gray-300 text-lg md:text-xl mb-12 font-light drop-shadow-md">
          Premium provides bespoke digital solutions for the world's most demanding enterprises.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link to="/solutions" className="bg-white text-black px-10 py-4 font-bold uppercase tracking-widest text-sm hover:bg-premium-gold transition-all flex items-center gap-2 group">
            Explore Enterprise Solutions
            <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>

    {/* Trust Section */}
    <section className="py-20 border-y border-white/5 bg-premium-dark/50">
      <div className="container mx-auto px-6">
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-40 grayscale hover:grayscale-0 transition-all duration-700">
          <span className="text-3xl font-bold tracking-tighter italic">amazon</span>
          <span className="text-3xl font-black italic border-b-4 border-red-600">KFC</span>
          <span className="text-3xl font-serif">SAMSUNG</span>
          <span className="text-3xl font-mono tracking-widest">TESLA</span>
        </div>
      </div>
    </section>

    {/* Solutions Grid */}
    <section className="py-24 bg-premium-black">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <SolutionCard 
            icon={<ShieldCheck className="text-premium-gold" size={32} />}
            title="Global Security"
            desc="Bank-level encryption for global transactions."
          />
          <SolutionCard 
            icon={<Layers className="text-premium-gold" size={32} />}
            title="Legacy Integration"
            desc="Seamlessly connect modern cloud infrastructure."
          />
          <SolutionCard 
            icon={<BarChart3 className="text-premium-gold" size={32} />}
            title="Real-time Analytics"
            desc="Visualize global supply chains with ease."
          />
        </div>
      </div>
    </section>
  </>
);

// --- MAIN APP COMPONENT ---

const App: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <Router>
      <ScrollToTop />
      <div className="bg-premium-black text-white min-h-screen font-sans selection:bg-premium-gold selection:text-black">
        
        {/* Navigation */}
        <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-black/80 backdrop-blur-md py-4' : 'bg-transparent py-6'}`}>
          <div className="container mx-auto px-6 flex justify-between items-center">
            
            {/* Logo - Links back to Home */}
            <Link to="/" className="flex items-center space-x-2 group cursor-pointer">
              <div className="w-8 h-8 bg-gradient-to-tr from-premium-gold to-yellow-200 rounded-sm rotate-45 group-hover:rotate-90 transition-transform duration-500" />
              <span className="text-2xl font-bold tracking-tighter uppercase">Premium</span>
            </Link>

            {/* Desktop Menu - Functional Links with Updated Styling */}
            <div className="hidden md:flex space-x-6 text-sm font-medium uppercase tracking-widest text-gray-400">
              <Link 
                to="/solutions" 
                className="px-4 py-2 rounded-md hover:bg-premium-gold hover:text-black transition-all duration-300"
              >
                Solutions
              </Link>
              <Link 
                to="/enterprises" 
                className="px-4 py-2 rounded-md hover:bg-premium-gold hover:text-black transition-all duration-300"
              >
                Enterprises
              </Link>
              <Link 
                to="/case-studies" 
                className="px-4 py-2 rounded-md hover:bg-premium-gold hover:text-black transition-all duration-300"
              >
                Case Studies
              </Link>
            </div>

            <button className="border border-premium-gold/50 px-6 py-2 text-xs uppercase tracking-widest hover:bg-premium-gold hover:text-black transition-all duration-300">
              Get Consultation
            </button>
          </div>
        </nav>

        {/* Route Configuration */}
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/solutions" element={<SolutionsPage />} />
          <Route path="/enterprises" element={<EnterprisesPage />} />
          <Route path="/case-studies" element={<CaseStudiesPage />} />
        </Routes>

      </div>
    </Router>
  );
};

export default App;