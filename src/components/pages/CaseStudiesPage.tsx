import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Image } from '@/components/ui/image';
import { LoadingSpinner } from '@/components/ui/loading-spinner';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { BaseCrudService } from '@/integrations';
import type { CaseStudies } from '@/entities';

const AnimatedElement: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('is-visible');
          observer.unobserve(el);
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={ref} className={`${className || ''} animate-reveal`}>
      {children}
    </div>
  );
};

export default function CaseStudiesPage() {
  const [caseStudies, setCaseStudies] = useState<CaseStudies[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasNext, setHasNext] = useState(false);
  const [skip, setSkip] = useState(0);
  const [selectedIndustry, setSelectedIndustry] = useState<string>('all');

  const loadCaseStudies = async (skipValue: number = 0) => {
    try {
      setIsLoading(true);
      const result = await BaseCrudService.getAll<CaseStudies>('casestudies', {}, { limit: 12, skip: skipValue });
      if (skipValue === 0) {
        setCaseStudies(result.items);
      } else {
        setCaseStudies((prev) => [...prev, ...result.items]);
      }
      setHasNext(result.hasNext);
      setSkip(result.nextSkip || 0);
    } catch (error) {
      console.error('Error loading case studies:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadCaseStudies();
  }, []);

  const industries = ['all', ...Array.from(new Set(caseStudies.map((study) => study.industry).filter(Boolean)))];

  const filteredCaseStudies =
    selectedIndustry === 'all'
      ? caseStudies
      : caseStudies.filter((study) => study.industry === selectedIndustry);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-primary/10 via-background to-background overflow-hidden">
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(24,99,220,0.4) 1px, transparent 1px)',
            backgroundSize: '30px 30px',
          }}
        />
        <div className="relative container mx-auto px-4">
          <AnimatedElement className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground mb-6">
              Success Stories
            </h1>
            <p className="text-lg md:text-xl text-foreground/70">
              Discover how leading organizations are achieving measurable results with C3 AI enterprise solutions
            </p>
          </AnimatedElement>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-background border-b border-border/40">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-3 justify-center">
            {industries.map((industry) => (
              <Button
                key={industry}
                variant={selectedIndustry === industry ? 'default' : 'outline'}
                onClick={() => setSelectedIndustry(industry)}
                className="capitalize hover:scale-105 transition-all duration-200"
              >
                {industry}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="min-h-[600px]">
            {isLoading && caseStudies.length === 0 ? (
              <div className="flex justify-center items-center py-20">
                <LoadingSpinner />
              </div>
            ) : filteredCaseStudies.length > 0 ? (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredCaseStudies.map((study, index) => (
                    <AnimatedElement key={study._id} className={`delay-${(index % 6) * 100}`}>
                      <Link to={`/case-studies/${study._id}`}>
                        <Card className="h-full hover:shadow-xl transition-all duration-300 hover:scale-[1.02] bg-background border-border/50">
                          <CardContent className="p-0">
                            {study.clientLogo && (
                              <div className="relative h-56 bg-foreground/5 flex items-center justify-center p-8 rounded-t-lg">
                                <Image
                                  src={study.clientLogo}
                                  alt={study.clientName || 'Client'}
                                  className="max-h-full max-w-full object-contain"
                                  width={300}
                                />
                              </div>
                            )}
                            <div className="p-6">
                              <h3 className="text-xl font-heading font-bold text-foreground mb-2">{study.title}</h3>
                              {study.clientName && (
                                <p className="text-sm text-primary font-medium mb-3">{study.clientName}</p>
                              )}
                              {study.industry && (
                                <p className="text-sm text-foreground/60 mb-3">{study.industry}</p>
                              )}
                              <p className="text-foreground/80 line-clamp-3 mb-4">{study.summary}</p>
                              {study.resultsAchieved && (
                                <p className="text-sm text-foreground/70 mb-4 line-clamp-2">
                                  <strong>Results:</strong> {study.resultsAchieved}
                                </p>
                              )}
                              <div className="flex items-center text-primary hover:text-primary/80 transition-colors">
                                <Play className="h-4 w-4 mr-2" />
                                <span className="text-sm font-medium">Watch Video</span>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </Link>
                    </AnimatedElement>
                  ))}
                </div>

                {hasNext && (
                  <div className="text-center mt-12">
                    <Button
                      onClick={() => loadCaseStudies(skip)}
                      disabled={isLoading}
                      size="lg"
                      variant="outline"
                      className="hover:scale-105 transition-all duration-200"
                    >
                      {isLoading ? 'Loading...' : 'Load More Case Studies'}
                    </Button>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-20">
                <p className="text-foreground/60 text-lg">No case studies found for the selected industry.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      <Footer />

      <style>{`
        .animate-reveal {
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.6s ease-out, transform 0.6s ease-out;
        }
        .animate-reveal.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
        .delay-100 { transition-delay: 0.1s; }
        .delay-200 { transition-delay: 0.2s; }
        .delay-300 { transition-delay: 0.3s; }
        .delay-400 { transition-delay: 0.4s; }
        .delay-500 { transition-delay: 0.5s; }
      `}</style>
    </div>
  );
}
