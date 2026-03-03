import { useEffect, useRef, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Play, Calendar, TrendingUp } from 'lucide-react';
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

export default function CaseStudyDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [caseStudy, setCaseStudy] = useState<CaseStudies | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadCaseStudy = async () => {
      if (!id) return;
      try {
        const data = await BaseCrudService.getById<CaseStudies>('casestudies', id);
        setCaseStudy(data);
      } catch (error) {
        console.error('Error loading case study:', error);
      } finally {
        setIsLoading(false);
      }
    };
    loadCaseStudy();
  }, [id]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="min-h-[600px] flex items-center justify-center">
          <LoadingSpinner />
        </div>
        <Footer />
      </div>
    );
  }

  if (!caseStudy) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-3xl font-heading font-bold text-foreground mb-4">Case Study Not Found</h1>
          <p className="text-foreground/70 mb-8">The case study you&apos;re looking for doesn&apos;t exist.</p>
          <Button asChild variant="outline">
            <Link to="/case-studies">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Case Studies
            </Link>
          </Button>
        </div>
        <Footer />
      </div>
    );
  }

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
          <AnimatedElement>
            <Button asChild variant="ghost" className="mb-6 hover:scale-105 transition-all duration-200">
              <Link to="/case-studies">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Case Studies
              </Link>
            </Button>
          </AnimatedElement>

          <div className="max-w-4xl mx-auto text-center">
            {caseStudy.clientLogo && (
              <AnimatedElement className="delay-100">
                <div className="mb-8 flex justify-center">
                  <div className="bg-background rounded-2xl p-8 shadow-lg">
                    <Image
                      src={caseStudy.clientLogo}
                      alt={caseStudy.clientName || 'Client'}
                      className="max-h-24 max-w-full object-contain"
                      width={300}
                    />
                  </div>
                </div>
              </AnimatedElement>
            )}

            <AnimatedElement className="delay-200">
              {caseStudy.industry && <p className="text-primary font-medium mb-4">{caseStudy.industry}</p>}
              <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6">{caseStudy.title}</h1>
              {caseStudy.clientName && (
                <p className="text-xl text-foreground/70 mb-8">{caseStudy.clientName}</p>
              )}
              {caseStudy.caseStudyUrl && (
                <Button
                  asChild
                  size="lg"
                  className="bg-primary text-white hover:bg-primary/90 hover:scale-105 transition-all duration-200"
                >
                  <a href={caseStudy.caseStudyUrl} target="_blank" rel="noopener noreferrer">
                    <Play className="mr-2 h-5 w-5" />
                    Watch Video
                  </a>
                </Button>
              )}
            </AnimatedElement>
          </div>
        </div>
      </section>

      {/* Summary Section */}
      {caseStudy.summary && (
        <section className="py-20 bg-gradient-to-b from-background to-background/50">
          <div className="container mx-auto px-4">
            <AnimatedElement>
              <Card className="bg-background border-border/50 shadow-lg max-w-4xl mx-auto">
                <CardContent className="p-8 md:p-12">
                  <h2 className="text-3xl font-heading font-bold text-foreground mb-6">Overview</h2>
                  <p className="text-lg text-foreground/80 leading-relaxed">{caseStudy.summary}</p>
                </CardContent>
              </Card>
            </AnimatedElement>
          </div>
        </section>
      )}

      {/* Key Information Grid */}
      <section className="py-20 bg-gradient-to-b from-background/50 to-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {caseStudy.resultsAchieved && (
              <AnimatedElement className="delay-100">
                <Card className="h-full bg-background border-border/50 hover:shadow-xl transition-all duration-300">
                  <CardContent className="p-8">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <TrendingUp className="h-6 w-6 text-primary" />
                      </div>
                      <h3 className="text-2xl font-heading font-bold text-foreground">Results Achieved</h3>
                    </div>
                    <p className="text-foreground/80 leading-relaxed">{caseStudy.resultsAchieved}</p>
                  </CardContent>
                </Card>
              </AnimatedElement>
            )}

            {caseStudy.implementationTimeline && (
              <AnimatedElement className="delay-200">
                <Card className="h-full bg-background border-border/50 hover:shadow-xl transition-all duration-300">
                  <CardContent className="p-8">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <Calendar className="h-6 w-6 text-primary" />
                      </div>
                      <h3 className="text-2xl font-heading font-bold text-foreground">Implementation Timeline</h3>
                    </div>
                    <p className="text-foreground/80 leading-relaxed">{caseStudy.implementationTimeline}</p>
                  </CardContent>
                </Card>
              </AnimatedElement>
            )}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary/10 via-background to-background">
        <div className="container mx-auto px-4">
          <AnimatedElement>
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-6">
                Ready to Achieve Similar Results?
              </h2>
              <p className="text-lg text-foreground/70 mb-8">
                Contact us to learn how C3 AI can help transform your organization
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  asChild
                  size="lg"
                  className="bg-primary text-white hover:bg-primary/90 hover:scale-105 transition-all duration-200"
                >
                  <Link to="/contact">Get Started</Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="hover:scale-105 transition-all duration-200"
                >
                  <Link to="/applications">View Applications</Link>
                </Button>
              </div>
            </div>
          </AnimatedElement>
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
      `}</style>
    </div>
  );
}
