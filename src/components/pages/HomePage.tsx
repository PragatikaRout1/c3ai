// WI-HPI
import React, { useEffect, useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  ArrowRight, 
  Play, 
  ChevronRight, 
  Globe, 
  Shield, 
  Zap, 
  BarChart3, 
  Database, 
  Cpu, 
  Code, 
  Terminal, 
  Layers 
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Image } from '@/components/ui/image';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { LoadingSpinner } from '@/components/ui/loading-spinner';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { BaseCrudService } from '@/integrations';
import type { AIApplications, CaseStudies } from '@/entities';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';

// --- UTILITY COMPONENTS ---

const FadeIn = ({ children, delay = 0, className = "" }: { children: React.ReactNode, delay?: number, className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.6, delay, ease: "easeOut" }}
    className={className}
  >
    {children}
  </motion.div>
);

const StaggerContainer = ({ children, className = "", staggerDelay = 0.1 }: { children: React.ReactNode, className?: string, staggerDelay?: number }) => (
  <motion.div
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, margin: "-50px" }}
    variants={{
      visible: { transition: { staggerChildren: staggerDelay } }
    }}
    className={className}
  >
    {children}
  </motion.div>
);

const StaggerItem = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => (
  <motion.div
    variants={{
      hidden: { opacity: 0, y: 20 },
      visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
    }}
    className={className}
  >
    {children}
  </motion.div>
);

// --- 3D CUBE COMPONENT (CSS ONLY) ---
const Cube = () => {
  return (
    <div className="w-full h-64 flex items-center justify-center perspective-1000">
      <style>{`
        .perspective-1000 { perspective: 1000px; }
        .cube-container {
          width: 100px;
          height: 100px;
          position: relative;
          transform-style: preserve-3d;
          animation: rotateCube 20s infinite linear;
        }
        .cube-face {
          position: absolute;
          width: 100px;
          height: 100px;
          border: 1px solid rgba(255, 255, 255, 0.3);
          background: rgba(24, 99, 220, 0.1);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 20px;
          color: white;
          box-shadow: 0 0 20px rgba(24, 99, 220, 0.2);
        }
        .face-front  { transform: rotateY(0deg) translateZ(50px); }
        .face-back   { transform: rotateY(180deg) translateZ(50px); }
        .face-right  { transform: rotateY(90deg) translateZ(50px); }
        .face-left   { transform: rotateY(-90deg) translateZ(50px); }
        .face-top    { transform: rotateX(90deg) translateZ(50px); }
        .face-bottom { transform: rotateX(-90deg) translateZ(50px); }
        
        @keyframes rotateCube {
          from { transform: rotateX(-15deg) rotateY(0deg); }
          to { transform: rotateX(-15deg) rotateY(360deg); }
        }
      `}</style>
      <div className="cube-container">
        <div className="cube-face face-front"></div>
        <div className="cube-face face-back"></div>
        <div className="cube-face face-right"></div>
        <div className="cube-face face-left"></div>
        <div className="cube-face face-top"></div>
        <div className="cube-face face-bottom"></div>
      </div>
    </div>
  );
};

// --- MAIN PAGE COMPONENT ---

export default function HomePage() {
  const navigate = useNavigate();
  const [applications, setApplications] = useState<AIApplications[]>([]);
  const [caseStudies, setCaseStudies] = useState<CaseStudies[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Scroll parallax for hero
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 500], [0, 150]);
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0]);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [appsResult, casesResult] = await Promise.all([
          BaseCrudService.getAll<AIApplications>('aiapplications', {}, { limit: 6 }),
          BaseCrudService.getAll<CaseStudies>('casestudies', {}, { limit: 6 }),
        ]);
        setApplications(appsResult.items);
        setCaseStudies(casesResult.items);
      } catch (error) {
        console.error('Error loading data:', error);
      } finally {
        setIsLoading(false);
      }
    };
    loadData();
  }, []);

  // Fallback data if CMS is empty to ensure UI looks good for demo
  const displayCases = caseStudies.length > 0 ? caseStudies : Array(6).fill({
    _id: 'demo',
    title: 'Digital Transformation at Scale',
    clientName: 'Global Enterprise',
    summary: 'Leveraging enterprise AI to optimize operations and reduce carbon footprint across global facilities.',
    industry: 'Manufacturing'
  });

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-primary selection:text-white overflow-x-hidden">
      <Header />

      {/* HERO SECTION */}
      <section className="relative h-[85vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background Image with Parallax */}
        <motion.div 
          style={{ y: heroY, opacity: heroOpacity }}
          className="absolute inset-0 z-0"
        >
          <div className="absolute inset-0 bg-black/40 z-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10" />
          <Image 
            src="https://static.wixstatic.com/media/ba20d1_669f1ffb0d8349d6aad63b71ccfe5b16~mv2.png?originWidth=1152&originHeight=576" 
            alt="Wind Turbines Enterprise AI" 
            className="w-full h-full object-cover opacity-80"
          />
        </motion.div>

        {/* Hero Content */}
        <div className="relative z-20 container mx-auto px-4 text-center pt-20">
          <FadeIn delay={0.2}>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6 text-white drop-shadow-2xl">
              This is Enterprise AI.
            </h1>
          </FadeIn>
          
          <FadeIn delay={0.4}>
            <p className="text-xl md:text-2xl text-gray-200 mb-10 font-light tracking-wide max-w-2xl mx-auto">
              Fifteen Years of Enterprise AI Success
            </p>
          </FadeIn>
          
          <FadeIn delay={0.6}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button 
                onClick={() => navigate('/contact')}
                size="lg" 
                className="bg-transparent border border-white text-white hover:bg-white hover:text-black transition-all duration-300 text-lg px-8 py-6 rounded-none min-w-[200px]"
              >
                Get Started
              </Button>
              <Button 
                onClick={() => navigate('/applications')}
                variant="ghost" 
                className="text-white hover:text-primary hover:bg-transparent transition-colors text-lg group"
              >
                C3 AI Applications <ChevronRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* CASE STUDIES SECTION (Dark Theme) */}
      <section className="py-24 bg-black relative z-10">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-white/10 pb-8">
            <FadeIn className="max-w-3xl">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">
                C3 AI Driving Results for Customers
              </h2>
              <p className="text-lg text-gray-400 leading-relaxed">
                C3 AI provides over 40 turnkey Enterprise AI applications that meet the business-critical needs of global enterprises in manufacturing, financial services, government, utilities, oil and gas, chemicals, agribusiness, defense and intelligence, and more.
              </p>
            </FadeIn>
            <FadeIn delay={0.2} className="mt-6 md:mt-0 shrink-0">
              <Button 
                onClick={() => navigate('/case-studies')}
                variant="outline" 
                className="border-white/30 text-white hover:bg-white hover:text-black rounded-none"
              >
                See Case Studies
              </Button>
            </FadeIn>
          </div>

          {isLoading ? (
            <div className="h-96 flex items-center justify-center">
              <LoadingSpinner className="text-primary" />
            </div>
          ) : (
            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {displayCases.map((study, idx) => (
                <StaggerItem key={study._id || idx} className="group cursor-pointer h-full">
                  <Link to={study._id !== 'demo' ? `/case-studies/${study._id}` : '#'}>
                    <div className="bg-[#111] border border-white/10 h-full transition-all duration-300 hover:border-primary/50 hover:bg-[#161616] flex flex-col">
                      {/* Image Area */}
                      <div className="relative h-56 overflow-hidden bg-gray-900">
                        <div className="absolute inset-0 bg-gradient-to-t from-[#111] to-transparent z-10 opacity-60" />
                        <Image
                          src={study.clientLogo || "https://static.wixstatic.com/media/ba20d1_e6bf3f19d49c4234b3f7c45fcc4045c3~mv2.png?originWidth=768&originHeight=448"}
                          alt={study.clientName || "Client"}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                        />
                        <div className="absolute top-4 left-4 z-20">
                          <Badge variant="secondary" className="bg-white/10 text-white hover:bg-white/20 backdrop-blur-sm border-none rounded-sm uppercase tracking-wider text-[10px]">
                            {study.industry || "Enterprise"}
                          </Badge>
                        </div>
                      </div>
                      
                      {/* Content Area */}
                      <div className="p-8 flex flex-col flex-grow">
                        <div className="mb-4">
                          <h3 className="text-xl font-bold text-white leading-tight group-hover:text-primary transition-colors">
                            {study.title}
                          </h3>
                        </div>
                        <p className="text-gray-400 text-sm line-clamp-3 mb-6 flex-grow">
                          {study.summary}
                        </p>
                        
                        <div className="flex items-center text-xs font-bold tracking-widest uppercase text-white/60 group-hover:text-white transition-colors mt-auto pt-6 border-t border-white/5">
                          <span className="flex items-center mr-6">
                            <Play className="w-3 h-3 mr-2 fill-current" /> Customer Video
                          </span>
                          <span className="flex items-center">
                            <ArrowRight className="w-3 h-3 mr-2" /> News Release
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </StaggerItem>
              ))}
            </StaggerContainer>
          )}
        </div>
      </section>

      {/* LOGO MARQUEE */}
      <section className="py-16 bg-[#0a0a0a] border-y border-white/5 overflow-hidden">
        <div className="container mx-auto px-4 mb-8">
          <p className="text-sm font-bold text-gray-500 uppercase tracking-widest">Trusted by 300+ clients and partners</p>
        </div>
        
        <div className="relative flex overflow-x-hidden group">
          <div className="animate-marquee whitespace-nowrap flex items-center gap-16 px-8">
            {[...Array(2)].map((_, i) => (
              <React.Fragment key={i}>
                {['Shell', 'US Air Force', 'Koch', 'Baker Hughes', 'Con Edison', 'Holcim', 'Raytheon', 'Cargill', 'Swift', 'Engie'].map((name, idx) => (
                  <div key={`${i}-${idx}`} className="flex items-center justify-center min-w-[150px] opacity-40 hover:opacity-100 transition-opacity duration-300 grayscale hover:grayscale-0">
                    <span className="text-2xl font-bold text-white font-heading">{name}</span>
                  </div>
                ))}
              </React.Fragment>
            ))}
          </div>
          <div className="absolute top-0 animate-marquee2 whitespace-nowrap flex items-center gap-16 px-8">
            {[...Array(2)].map((_, i) => (
              <React.Fragment key={i}>
                {['Shell', 'US Air Force', 'Koch', 'Baker Hughes', 'Con Edison', 'Holcim', 'Raytheon', 'Cargill', 'Swift', 'Engie'].map((name, idx) => (
                  <div key={`${i}-${idx}`} className="flex items-center justify-center min-w-[150px] opacity-40 hover:opacity-100 transition-opacity duration-300 grayscale hover:grayscale-0">
                    <span className="text-2xl font-bold text-white font-heading">{name}</span>
                  </div>
                ))}
              </React.Fragment>
            ))}
          </div>
        </div>
        <style>{`
          .animate-marquee { animation: marquee 40s linear infinite; }
          .animate-marquee2 { animation: marquee2 40s linear infinite; }
          @keyframes marquee { 0% { transform: translateX(0%); } 100% { transform: translateX(-100%); } }
          @keyframes marquee2 { 0% { transform: translateX(100%); } 100% { transform: translateX(0%); } }
        `}</style>
      </section>

      {/* SOFTWARE / PLATFORM SECTION */}
      <section className="py-32 bg-black relative overflow-hidden">
        {/* Background Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-20">
            <FadeIn>
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">C3 AI Software</h2>
              <div className="flex justify-center gap-8 text-sm font-medium text-gray-400 uppercase tracking-widest">
                <span className="text-white border-b border-primary pb-1">AI Applications</span>
                <span className="hover:text-white cursor-pointer transition-colors">Development Tools</span>
                <span className="hover:text-white cursor-pointer transition-colors">AI Platform</span>
              </div>
            </FadeIn>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Features */}
            <div className="lg:col-span-3 space-y-12 hidden lg:block text-right">
              <FadeIn delay={0.2} className="space-y-2">
                <h3 className="text-xl font-bold text-white">Deep Science</h3>
                <p className="text-gray-500 text-sm">Advanced AI/ML algorithms for complex enterprise problems.</p>
              </FadeIn>
              <FadeIn delay={0.3} className="space-y-2">
                <h3 className="text-xl font-bold text-white">Deep Code</h3>
                <p className="text-gray-500 text-sm">Full programmatic control for developers.</p>
              </FadeIn>
            </div>

            {/* Center Cube */}
            <div className="lg:col-span-6 flex flex-col items-center justify-center py-12">
              <FadeIn delay={0.4} className="mb-12">
                <Cube />
              </FadeIn>
              <FadeIn delay={0.5} className="text-center max-w-md mx-auto">
                <h3 className="text-2xl font-bold text-white mb-4">C3 AI Studio</h3>
                <p className="text-gray-400 mb-8">
                  A unified low-code integrated development environment to build, deploy, and operate Enterprise AI applications.
                </p>
                <Button 
                  onClick={() => navigate('/services')}
                  variant="outline" 
                  className="border-white/20 text-white hover:bg-white hover:text-black rounded-none"
                >
                  Learn More
                </Button>
              </FadeIn>
            </div>

            {/* Right Features */}
            <div className="lg:col-span-3 space-y-12 hidden lg:block text-left">
              <FadeIn delay={0.2} className="space-y-2">
                <h3 className="text-xl font-bold text-white">Low Code</h3>
                <p className="text-gray-500 text-sm">Visual tools to accelerate application development.</p>
              </FadeIn>
              <FadeIn delay={0.3} className="space-y-2">
                <h3 className="text-xl font-bold text-white">No Code</h3>
                <p className="text-gray-500 text-sm">Drag-and-drop configuration for business analysts.</p>
              </FadeIn>
            </div>
            
            {/* Mobile Features Grid (Visible only on small screens) */}
            <div className="lg:hidden grid grid-cols-2 gap-8 col-span-1">
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-white">Deep Science</h3>
                <p className="text-gray-500 text-xs">Advanced AI/ML algorithms.</p>
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-white">Deep Code</h3>
                <p className="text-gray-500 text-xs">Full programmatic control.</p>
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-white">Low Code</h3>
                <p className="text-gray-500 text-xs">Visual tools to accelerate.</p>
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-white">No Code</h3>
                <p className="text-gray-500 text-xs">Drag-and-drop configuration.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TIMELINE / RESULTS SECTION */}
      <section className="py-24 bg-[#0a0a0a] border-t border-white/5">
        <div className="container mx-auto px-4">
          <FadeIn className="mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 max-w-2xl">
              Proven results in weeks, not years
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <FadeIn delay={0.2} className="space-y-8">
              <div className="relative pt-8">
                <div className="flex items-end gap-1 mb-2">
                  <div className="w-1/4 bg-primary h-4 rounded-sm relative group">
                    <span className="absolute -top-8 left-0 text-2xl font-bold text-white">6 mo</span>
                  </div>
                  <div className="w-3/4 bg-gray-800 h-4 rounded-sm relative opacity-50">
                    <span className="absolute -top-8 left-0 text-2xl font-bold text-gray-500">3 yrs</span>
                  </div>
                </div>
                <div className="flex justify-between text-xs text-gray-500 uppercase tracking-widest mt-2">
                  <span>C3 AI</span>
                  <span>Other Approaches</span>
                </div>
                <p className="mt-6 text-gray-400">
                  C3 AI applications are deployed in 3 to 6 months, delivering significant economic value. Traditional approaches take years to prototype and often fail to scale.
                </p>
              </div>
            </FadeIn>

            <div className="grid grid-cols-2 gap-8">
              <FadeIn delay={0.3} className="bg-[#111] p-8 border-l-2 border-primary">
                <h4 className="text-4xl font-bold text-white mb-2">$2B+</h4>
                <p className="text-sm text-gray-400 uppercase tracking-wider">Annual Economic Value</p>
              </FadeIn>
              <FadeIn delay={0.4} className="bg-[#111] p-8 border-l-2 border-primary">
                <h4 className="text-4xl font-bold text-white mb-2">1.1B</h4>
                <p className="text-sm text-gray-400 uppercase tracking-wider">Predictions Daily</p>
              </FadeIn>
              <FadeIn delay={0.5} className="bg-[#111] p-8 border-l-2 border-primary">
                <h4 className="text-4xl font-bold text-white mb-2">4.8M</h4>
                <p className="text-sm text-gray-400 uppercase tracking-wider">Models in Production</p>
              </FadeIn>
              <FadeIn delay={0.6} className="bg-[#111] p-8 border-l-2 border-primary">
                <h4 className="text-4xl font-bold text-white mb-2">40+</h4>
                <p className="text-sm text-gray-400 uppercase tracking-wider">Turnkey Applications</p>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* NEXT STEPS SECTION */}
      <section className="py-24 bg-black border-t border-white/5">
        <div className="container mx-auto px-4">
          <FadeIn className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-8">Take the next step</h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/10 border border-white/10">
            {[
              { title: "Contact Sales", desc: "Get a custom demo for your enterprise.", link: "/contact" },
              { title: "Investor Relations", desc: "View financial information and news.", link: "/about" },
              { title: "Support Ecosystem", desc: "Access documentation and training.", link: "/services" }
            ].map((item, idx) => (
              <div key={idx} className="bg-black p-10 group hover:bg-[#0a0a0a] transition-colors relative overflow-hidden">
                <div className="relative z-10">
                  <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                  <p className="text-gray-400 mb-8 h-12">{item.desc}</p>
                  <Button 
                    onClick={() => navigate(item.link)}
                    variant="link" 
                    className="p-0 text-primary hover:text-white transition-colors text-base font-bold uppercase tracking-wider"
                  >
                    Learn More <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}