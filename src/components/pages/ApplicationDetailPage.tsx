import { useEffect, useRef, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Image } from '@/components/ui/image';
import { LoadingSpinner } from '@/components/ui/loading-spinner';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { BaseCrudService } from '@/integrations';
import type { AIApplications } from '@/entities';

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

export default function ApplicationDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [application, setApplication] = useState<AIApplications | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadApplication = async () => {
      if (!id) return;
      try {
        const data = await BaseCrudService.getById<AIApplications>('aiapplications', id);
        setApplication(data);
      } catch (error) {
        console.error('Error loading application:', error);
      } finally {
        setIsLoading(false);
      }
    };
    loadApplication();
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

  if (!application) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-3xl font-heading font-bold text-foreground mb-4">Application Not Found</h1>
          <p className="text-foreground/70 mb-8">The application you&apos;re looking for doesn&apos;t exist.</p>
          <Button asChild variant="outline">
            <Link to="/applications">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Applications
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
              <Link to="/applications">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Applications
              </Link>
            </Button>
          </AnimatedElement>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <AnimatedElement className="delay-100">
              <div>
                {application.industry && (
                  <p className="text-primary font-medium mb-4">{application.industry}</p>
                )}
                <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6">
                  {application.applicationName}
                </h1>
                {application.solutionType && (
                  <p className="text-lg text-foreground/70 mb-6">{application.solutionType}</p>
                )}
                <Button
                  asChild
                  size="lg"
                  className="bg-primary text-white hover:bg-primary/90 hover:scale-105 transition-all duration-200"
                >
                  <Link to="/contact">Request Demo</Link>
                </Button>
              </div>
            </AnimatedElement>

            {application.applicationImage && (
              <AnimatedElement className="delay-200">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                  <Image
                    src={application.applicationImage}
                    alt={application.applicationName || 'Application'}
                    className="w-full h-auto"
                    width={800}
                  />
                </div>
              </AnimatedElement>
            )}
          </div>
        </div>
      </section>

      {/* Overview Section */}
      {application.overview && (
        <section className="py-20 bg-gradient-to-b from-background to-background/50">
          <div className="container mx-auto px-4">
            <AnimatedElement>
              <Card className="bg-background border-border/50 shadow-lg">
                <CardContent className="p-8 md:p-12">
                  <h2 className="text-3xl font-heading font-bold text-foreground mb-6">Overview</h2>
                  <p className="text-lg text-foreground/80 leading-relaxed">{application.overview}</p>
                </CardContent>
              </Card>
            </AnimatedElement>
          </div>
        </section>
      )}

      {/* Use Cases Section */}
      {application.useCases && (
        <section className="py-20 bg-gradient-to-b from-background/50 to-background">
          <div className="container mx-auto px-4">
            <AnimatedElement>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-12 text-center">
                Key Use Cases
              </h2>
            </AnimatedElement>

            <div className="max-w-4xl mx-auto">
              <AnimatedElement className="delay-100">
                <Card className="bg-background border-border/50 shadow-lg">
                  <CardContent className="p-8 md:p-12">
                    <div className="space-y-4">
                      {application.useCases.split('\n').map((useCase, index) => (
                        <div key={index} className="flex items-start gap-4">
                          <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                          <p className="text-foreground/80 text-lg">{useCase}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </AnimatedElement>
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary/10 via-background to-background">
        <div className="container mx-auto px-4">
          <AnimatedElement>
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-6">
                Ready to Transform Your Operations?
              </h2>
              <p className="text-lg text-foreground/70 mb-8">
                Contact us to learn how {application.applicationName} can deliver measurable results for your
                organization
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  asChild
                  size="lg"
                  className="bg-primary text-white hover:bg-primary/90 hover:scale-105 transition-all duration-200"
                >
                  <Link to="/contact">Request Demo</Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="hover:scale-105 transition-all duration-200"
                >
                  <Link to="/case-studies">View Case Studies</Link>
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
