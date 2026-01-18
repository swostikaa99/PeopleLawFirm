import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";
import {
  Scale,
  Users,
  BookOpen,
  Shield,
  Award,
  ArrowRight,
  Quote,
} from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import { useEffect, useState, useRef } from "react";

const practiceAreas = [
  {
    icon: Scale,
    title: "Corporate Law",
    description: "Expert guidance for businesses of all sizes",
  },
  {
    icon: Shield,
    title: "Criminal Defense",
    description: "Protecting your rights with fierce advocacy",
  },
  {
    icon: Users,
    title: "Family Law",
    description: "Compassionate support through life transitions",
  },
  {
    icon: BookOpen,
    title: "Civil Litigation",
    description: "Strategic solutions for complex disputes",
  },
];

const stats = [
  { value: "25+", label: "Years of Experience" },
  { value: "5000+", label: "Cases Won" },
  { value: "98%", label: "Client Satisfaction" },
  { value: "50+", label: "Expert Attorneys" },
];

const testimonials = [
  {
    quote:
      "The team at Peoples Law Firm provided exceptional representation. Their dedication and expertise made all the difference in my case.",
    author: "Sarah Mitchell",
    role: "Corporate Client",
  },
  {
    quote:
      "Professional, thorough, and genuinely caring. I couldn't have asked for better legal counsel during a difficult time.",
    author: "James Richardson",
    role: "Family Law Client",
  },
  {
    quote:
      "Their research center's insights were invaluable. They don't just practice law – they advance it.",
    author: "Dr. Emily Chen",
    role: "Academic Partner",
  },
];

const useCountUp = (
  end: number,
  duration: number = 2000,
  shouldStart: boolean = false,
) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!shouldStart) return;

    let startTime: number;
    let animationFrame: number;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);

      setCount(Math.floor(progress * end));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration, shouldStart]);

  return count;
};

const StatCard = ({
  value,
  suffix,
  label,
  delay,
  shouldStart,
}: {
  value: number;
  suffix: string;
  label: string;
  delay: number;
  shouldStart: boolean;
}) => {
  const count = useCountUp(value, 2000, shouldStart);

  return (
    <div
      className="text-center animate-fade-in"
      style={{ animationDelay: `${delay}ms` }}
    >
      <p className="font-heading text-4xl md:text-5xl font-bold text-accent mb-2">
        {count}
        {suffix}
      </p>
      <p className="text-muted-foreground font-medium">{label}</p>
    </div>
  );
};

const Index = () => {
  const [hasAnimated, setHasAnimated] = useState(false);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
        }
      },
      { threshold: 0.4 },
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroBg})` }}
        >
          <div className="absolute inset-0 bg-primary/80" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl animate-fade-in">
            <p className="text-gold font-medium mb-4 tracking-wide uppercase text-sm">
              Excellence in Legal Services
            </p>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 leading-tight">
              Justice Through Dedication, Results Through Expertise
            </h1>
            <p className="text-lg text-primary-foreground/90 mb-8 max-w-2xl leading-relaxed">
              At Peoples Law Firm & Research Center, we combine decades of legal
              expertise with innovative research to deliver exceptional outcomes
              for our clients.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="gold" size="xl" asChild>
                <Link to="/contact">
                  Schedule Consultation
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button variant="heroOutline" size="xl" asChild>
                <Link to="/practice-areas">Our Practice Areas</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-secondary py-16" ref={statsRef}>
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <StatCard
              value={25}
              suffix="+"
              label="Years of Experience"
              delay={0}
              shouldStart={hasAnimated}
            />
            <StatCard
              value={5000}
              suffix="+"
              label="Cases Won"
              delay={100}
              shouldStart={hasAnimated}
            />
            <StatCard
              value={98}
              suffix="%"
              label="Client Satisfaction"
              delay={200}
              shouldStart={hasAnimated}
            />
            <StatCard
              value={50}
              suffix="+"
              label="Expert Attorneys"
              delay={300}
              shouldStart={hasAnimated}
            />
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in-left">
              <p className="text-gold font-medium mb-2 tracking-wide uppercase text-sm">
                About Our Firm
              </p>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-6">
                A Legacy of Excellence in Legal Practice
              </h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Founded on the principles of integrity, diligence, and
                client-focused service, Peoples Law Firm & Research Center has
                been a cornerstone of legal excellence for over two decades. Our
                unique combination of practical legal expertise and academic
                research sets us apart in the legal landscape.
              </p>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                We believe that every client deserves access to the highest
                quality legal representation, regardless of the complexity of
                their case.
              </p>
              <Button variant="outline" size="lg" asChild>
                <Link to="/about">
                  Learn More About Us
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="bg-primary p-6 rounded-lg text-primary-foreground">
                  <Award className="h-10 w-10 text-gold mb-4" />
                  <h3 className="font-heading text-xl font-semibold mb-2">
                    Award Winning
                  </h3>
                  <p className="text-sm text-primary-foreground/80">
                    Recognized by leading legal organizations
                  </p>
                </div>
                <div className="bg-secondary p-6 rounded-lg">
                  <BookOpen className="h-10 w-10 text-accent mb-4" />
                  <h3 className="font-heading text-xl font-semibold mb-2">
                    Research Driven
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    In-house research center for cutting-edge insights
                  </p>
                </div>
              </div>
              <div className="space-y-4 mt-8">
                <div className="bg-secondary p-6 rounded-lg">
                  <Users className="h-10 w-10 text-accent mb-4" />
                  <h3 className="font-heading text-xl font-semibold mb-2">
                    Expert Team
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    50+ seasoned attorneys and researchers
                  </p>
                </div>
                <div className="bg-gold/20 p-6 rounded-lg border border-gold/30">
                  <Shield className="h-10 w-10 text-accent mb-4" />
                  <h3 className="font-heading text-xl font-semibold mb-2">
                    Client First
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Your success is our top priority
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Practice Areas */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-gold font-medium mb-2 tracking-wide uppercase text-sm">
              What We Do
            </p>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our Practice Areas
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We offer comprehensive legal services across multiple practice
              areas, providing expert guidance for both individuals and
              businesses.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {practiceAreas.map((area, index) => (
              <Link
                key={index}
                to="/practice-areas"
                className="group bg-card p-6 rounded-lg shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-border animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <area.icon className="h-12 w-12 text-accent mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="font-heading text-xl font-semibold mb-2 group-hover:text-accent transition-colors">
                  {area.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {area.description}
                </p>
              </Link>
            ))}
          </div>

          <div className="text-center mt-10">
            <Button variant="default" size="lg" asChild>
              <Link to="/practice-areas">
                View All Practice Areas
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-primary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-gold font-medium mb-2 tracking-wide uppercase text-sm">
              Testimonials
            </p>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              What Our Clients Say
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-primary-foreground/10 backdrop-blur-sm p-8 rounded-lg animate-fade-in"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <Quote className="h-10 w-10 text-gold mb-4" />
                <p className="text-primary-foreground/90 mb-6 leading-relaxed italic">
                  "{testimonial.quote}"
                </p>
                <div>
                  <p className="font-semibold text-primary-foreground">
                    {testimonial.author}
                  </p>
                  <p className="text-sm text-primary-foreground/70">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-6">
              Ready to Discuss Your Case?
            </h2>
            <p className="text-muted-foreground mb-8 text-lg">
              Schedule a free consultation with our experienced attorneys and
              take the first step towards resolving your legal matters.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="gold" size="xl" asChild>
                <Link to="/contact">
                  Get Free Consultation
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button variant="outline" size="xl" asChild>
                <Link to="/team">Meet Our Team</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
