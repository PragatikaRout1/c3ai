import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Image } from '@/components/ui/image';
import { LoadingSpinner } from '@/components/ui/loading-spinner';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { BaseCrudService } from '@/integrations';
import type { Services } from '@/entities';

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

export default function ServicesPage() {
  const [services, setServices] = useState<Services[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadServices = async () => {
      try {
        const result = await BaseCrudService.getAll<Services>('services', {}, { limit: 50 });
        setServices(result.items);
      } catch (error) {
        console.error('Error loading services:', error);
      } finally {
        setIsLoading(false);
      }
    };
    loadServices();
  }, []);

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
              Enterprise AI Services
            </h1>
            <p className="text-lg md:text-xl text-foreground/70">
              Comprehensive consulting and support services to help your organization implement and scale enterprise AI
              solutions
            </p>
          </AnimatedElement>
        </div>
      </section>

      {/* Value Proposition Section */}
      <section className="py-20 bg-gradient-to-b from-background to-background/50">
        <div className="container mx-auto px-4">
          <AnimatedElement className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-6">
              Why Choose C3 AI Services
            </h2>
            <p className="text-lg text-foreground/70 max-w-3xl mx-auto">
              Our proven methodology delivers measurable results in weeks, not years
            </p>
          </AnimatedElement>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <AnimatedElement className="delay-100">
              <Card className="h-full bg-background border-border/50 hover:shadow-lg transition-all duration-300">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-heading font-bold text-foreground mb-4">Rapid Time-to-Value</h3>
                  <p className="text-foreground/70">
                    Deploy enterprise AI applications and see measurable results in weeks with our proven implementation
                    methodology
                  </p>
                </CardContent>
              </Card>
            </AnimatedElement>

            <AnimatedElement className="delay-200">
              <Card className="h-full bg-background border-border/50 hover:shadow-lg transition-all duration-300">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-heading font-bold text-foreground mb-4">Industry Expertise</h3>
                  <p className="text-foreground/70">
                    Leverage 15 years of enterprise AI experience across manufacturing, energy, financial services, and
                    more
                  </p>
                </CardContent>
              </Card>
            </AnimatedElement>

            <AnimatedElement className="delay-300">
              <Card className="h-full bg-background border-border/50 hover:shadow-lg transition-all duration-300">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-heading font-bold text-foreground mb-4">End-to-End Support</h3>
                  <p className="text-foreground/70">
                    From strategy development to deployment and optimization, we support you at every stage of your AI
                    journey
                  </p>
                </CardContent>
              </Card>
            </AnimatedElement>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-gradient-to-b from-background/50 to-background">
        <div className="container mx-auto px-4">
          <AnimatedElement className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">Our Services</h2>
            <p className="text-lg text-foreground/70 max-w-3xl mx-auto">
              Comprehensive solutions to accelerate your enterprise AI transformation
            </p>
          </AnimatedElement>

          <div className="min-h-[400px]">
            {isLoading ? (
              <div className="flex justify-center items-center py-20">
                <LoadingSpinner />
              </div>
            ) : services.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {services.map((service, index) => (
                  <AnimatedElement key={service._id} className={`delay-${(index % 4) * 100}`}>
                    <Card className="h-full hover:shadow-xl transition-all duration-300 hover:scale-[1.02] bg-background border-border/50">
                      <CardContent className="p-0">
                        {service.serviceImage && (
                          <div className="relative h-64 overflow-hidden rounded-t-lg">
                            <Image
                              src={service.serviceImage}
                              alt={service.title || 'Service'}
                              className="w-full h-full object-cover"
                              width={600}
                            />
                          </div>
                        )}
                        <div className="p-8">
                          <h3 className="text-2xl font-heading font-bold text-foreground mb-4">{service.title}</h3>
                          {service.summary && (
                            <p className="text-foreground/80 mb-4 text-lg">{service.summary}</p>
                          )}
                          {service.valueProposition && (
                            <div className="mb-4">
                              <h4 className="font-semibold text-foreground mb-2">Value Proposition:</h4>
                              <p className="text-foreground/70">{service.valueProposition}</p>
                            </div>
                          )}
                          {service.methodology && (
                            <div className="mb-4">
                              <h4 className="font-semibold text-foreground mb-2">Methodology:</h4>
                              <p className="text-foreground/70">{service.methodology}</p>
                            </div>
                          )}
                          {service.details && (
                            <p className="text-foreground/70 mb-6">{service.details}</p>
                          )}
                          <Button
                            asChild
                            variant="outline"
                            className="w-full hover:scale-105 transition-all duration-200"
                          >
                            <Link to="/contact">
                              Learn More <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </AnimatedElement>
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <p className="text-foreground/60 text-lg">No services information available at this time.</p>
              </div>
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
                Ready to Get Started?
              </h2>
              <p className="text-lg text-foreground/70 mb-8">
                Contact us today to discuss how C3 AI services can help transform your enterprise
              </p>
              <Button
                asChild
                size="lg"
                className="bg-primary text-white hover:bg-primary/90 hover:scale-105 transition-all duration-200"
              >
                <Link to="/contact">
                  Contact Us <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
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
        .delay-300 { transition-delay: 0.3s; }
      `}</style>
    </div>
  );
}
