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
  Eye,
} from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";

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

      {/* About Preview - Premium Redesign */}
      <section className="relative py-24 overflow-hidden">
  
        <div className="absolute inset-0 z-0">
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: "url('https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=2070&auto=format&fit=crop')",
            }}
          />
          {/* Strong dark overlay for text visibility */}
          <div className="absolute inset-0 bg-background/96" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/70 via-primary/20 to-transparent" />
        </div>

        <div className="absolute inset-0 z-0 opacity-30">
          <div className="absolute top-20 right-20 w-72 h-72 bg-accent/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 left-20 w-96 h-96 bg-gold/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <div className="animate-fade-in-left">
              <p className="text-gold font-medium mb-3 tracking-[0.2em] uppercase text-sm">
                About Our Firm
              </p>
              <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6 text-white">
                A Legacy of{" "}
                <span className="bg-gradient-to-r from-accent via-gold to-accent bg-clip-text text-transparent">
                  Excellence
                </span>
              </h2>
              <p className="text-muted-foreground mb-6 leading-relaxed text-lg text-white">
                Founded on the principles of integrity, diligence, and
                client-focused service, Peoples Law Firm & Research Center has
                been a cornerstone of legal excellence for over two decades.
              </p>
              <p className="text-muted-foreground mb-8 leading-relaxed text-lg text-white">
                Our unique combination of practical legal expertise and academic
                research sets us apart, ensuring every client receives
                cutting-edge legal representation backed by innovative insights.
              </p>
              
              {/* Enhanced Button */}
              <Button variant="outline" size="lg" asChild className="group relative overflow-hidden border-2 border-gold text-gold transition-all duration-300 hover:border-accent hover:shadow-lg hover:shadow-accent/20">
                <Link to="/about" className="relative z-10">
                  <span className="relative z-10 group-hover:text-accent transition-colors duration-300">Learn More About Us</span>
                  <ArrowRight className="ml-2 h-4 w-4 relative z-10 transition-all duration-300 group-hover:translate-x-1 group-hover:text-accent" />
                  <div className="absolute inset-0 bg-gradient-to-r from-accent/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-out" />
                </Link>
              </Button>
            </div>

            {/* Right - Feature Cards Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                {/* Award Winning Card */}
                <div className="group relative bg-gradient-to-br from-primary to-primary/90 p-8 rounded-2xl overflow-hidden shadow-xl transition-all duration-500 hover:shadow-2xl hover:shadow-gold/20 hover:-translate-y-2 cursor-default">
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-gold/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* Icon with gradient bg */}
                  <div className="relative z-10 w-14 h-14 rounded-xl bg-gradient-to-br from-gold to-yellow-600 flex items-center justify-center mb-5 shadow-lg transition-all duration-500 group-hover:scale-110 group-hover:rotate-6">
                    <Award className="h-7 w-7 text-primary" />
                  </div>
                  
                  <h3 className="font-heading text-xl font-bold text-primary-foreground mb-2 relative z-10">
                    Award Winning
                  </h3>
                  <p className="text-sm text-primary-foreground/80 relative z-10">
                    Recognized by leading legal organizations
                  </p>

                  {/* Shimmer Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                </div>

                {/* Research Driven Card */}
                <div className="group relative bg-gradient-to-br from-card to-card/50 backdrop-blur-sm p-8 rounded-2xl border border-border/50 overflow-hidden shadow-lg transition-all duration-500 hover:shadow-2xl hover:shadow-accent/10 hover:-translate-y-2 cursor-default">
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* Icon */}
                  <div className="relative z-10 w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mb-5 shadow-lg transition-all duration-500 group-hover:scale-110 group-hover:rotate-6">
                    <BookOpen className="h-7 w-7 text-white" />
                  </div>
                  
                  <h3 className="font-heading text-xl font-bold mb-2 relative z-10 group-hover:text-accent transition-colors duration-300">
                    Research Driven
                  </h3>
                  <p className="text-sm text-muted-foreground relative z-10">
                    In-house research center for cutting-edge insights
                  </p>

                  {/* Shimmer */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                </div>
              </div>

              <div className="space-y-4 mt-8">
                {/* Expert Team Card */}
                <div className="group relative bg-gradient-to-br from-card to-card/50 backdrop-blur-sm p-8 rounded-2xl border border-border/50 overflow-hidden shadow-lg transition-all duration-500 hover:shadow-2xl hover:shadow-accent/10 hover:-translate-y-2 cursor-default">
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* Icon */}
                  <div className="relative z-10 w-14 h-14 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mb-5 shadow-lg transition-all duration-500 group-hover:scale-110 group-hover:rotate-6">
                    <Users className="h-7 w-7 text-white" />
                  </div>
                  
                  <h3 className="font-heading text-xl font-bold mb-2 relative z-10 group-hover:text-accent transition-colors duration-300">
                    Expert Team
                  </h3>
                  <p className="text-sm text-muted-foreground relative z-10">
                    50+ seasoned attorneys and researchers
                  </p>

                  {/* Shimmer */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                </div>

                {/* Client First Card */}
                <div className="group relative bg-gradient-to-br from-gold/20 to-gold/10 backdrop-blur-sm p-8 rounded-2xl border-2 border-gold/40 overflow-hidden shadow-lg transition-all duration-500 hover:shadow-2xl hover:shadow-gold/30 hover:-translate-y-2 cursor-default hover:border-gold/60">
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-gold/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* Icon */}
                  <div className="relative z-10 w-14 h-14 rounded-xl bg-gradient-to-br from-amber-500 to-yellow-500 flex items-center justify-center mb-5 shadow-lg transition-all duration-500 group-hover:scale-110 group-hover:rotate-6">
                    <Shield className="h-7 w-7 text-white" />
                  </div>
                  
                  <h3 className="font-heading text-xl font-bold mb-2 relative z-10 group-hover:text-gold transition-colors duration-300">
                    Client First
                  </h3>
                  <p className="text-sm text-muted-foreground relative z-10">
                    Your success is our top priority
                  </p>

                  {/* Shimmer */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />

                  {/* Corner Accent */}
                  <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-gold/20 to-transparent rounded-bl-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Practice Areas - Premium Redesign */}
      <section className="relative py-24 bg-gradient-to-b from-secondary via-secondary/50 to-background overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{ 
            backgroundImage: `radial-gradient(circle at 25px 25px, hsl(var(--accent)) 2%, transparent 0%), radial-gradient(circle at 75px 75px, hsl(var(--gold)) 2%, transparent 0%)`,
            backgroundSize: '100px 100px'
          }} />
        </div>

        {/* Floating Decorative Elements */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-40 left-10 w-64 h-64 bg-accent/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 right-20 w-80 h-80 bg-gold/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1.5s" }} />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          {/* Header */}
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-gold font-medium mb-3 tracking-[0.2em] uppercase text-sm">
              What We Do
            </p>
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">
              Our{" "}
              <span className="bg-gradient-to-r from-accent via-gold to-accent bg-clip-text text-transparent">
                Practice Areas
              </span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg leading-relaxed">
              We offer comprehensive legal services across multiple practice
              areas, providing expert guidance for both individuals and
              businesses.
            </p>
          </motion.div>

          {/* Practice Area Cards */}
          <motion.div 
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ 
              staggerChildren: 0.1,
              delayChildren: 0.2 
            }}
          >
            {practiceAreas.map((area, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ 
                  duration: 0.5, 
                  delay: index * 0.1,
                  ease: [0.22, 1, 0.36, 1]
                }}
              >
                <Link
                  to="/practice-areas"
                  className="group block relative h-full"
                >
                  <div className="relative h-full bg-gradient-to-br from-card to-card/50 backdrop-blur-sm p-8 rounded-2xl border border-border/50 shadow-lg transition-all duration-500 hover:shadow-2xl hover:shadow-accent/20 hover:-translate-y-3 hover:border-accent/50 overflow-hidden">
                    {/* Gradient overlay on hover */}
                    <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-gold/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    
                    {/* Icon with gradient background */}
                    <div className="relative z-10 w-16 h-16 rounded-2xl bg-gradient-to-br from-accent to-gold flex items-center justify-center mb-6 shadow-lg transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 group-hover:shadow-accent/50">
                      <area.icon className="h-8 w-8 text-white" />
                    </div>
                    
                    {/* Content */}
                    <h3 className="relative z-10 font-heading text-xl font-bold mb-3 transition-all duration-300 group-hover:text-accent">
                      {area.title}
                    </h3>
                    <p className="relative z-10 text-muted-foreground text-sm leading-relaxed">
                      {area.description}
                    </p>

                    {/* Shimmer effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                    
                    {/* Arrow indicator */}
                    <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
                      <ArrowRight className="h-5 w-5 text-accent" />
                    </div>

                    {/* Corner accent */}
                    <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-accent/10 to-transparent rounded-bl-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA Button */}
          <motion.div 
            className="text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <Button variant="gold" size="xl" asChild className="group relative overflow-hidden shadow-lg hover:shadow-xl hover:shadow-gold/30 transition-all duration-300">
              <Link to="/practice-areas" className="relative z-10">
                <span className="relative z-10">View All Practice Areas</span>
                <ArrowRight className="ml-2 h-5 w-5 relative z-10 transition-transform duration-300 group-hover:translate-x-1" />
                {/* Animated shine */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Testimonials - Premium Redesign */}
      <section className="relative py-24 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: "url('https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=2071&auto=format&fit=crop')",
            }}
          />
          <div className="absolute inset-0 bg-primary/95" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-primary/50 to-transparent" />
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-gold font-medium mb-3 tracking-[0.2em] uppercase text-sm">
              Testimonials
            </p>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
              What Our Clients Say
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-6" />
          </motion.div>

          <motion.div 
            className="grid md:grid-cols-3 gap-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ staggerChildren: 0.15 }}
          >
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                className="relative group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="h-full bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-md p-8 rounded-2xl border border-white/10 shadow-xl transition-all duration-500 hover:shadow-2xl hover:bg-white/10 hover:-translate-y-2 hover:border-gold/30">
                  {/* Quote Icon */}
                  <div className="absolute -top-5 left-8 w-12 h-12 bg-gradient-to-br from-gold to-yellow-600 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <Quote className="h-6 w-6 text-primary-foreground" />
                  </div>

                  <div className="mt-6 mb-6">
                    {/* Stars (Static for design) */}
                    <div className="flex gap-1 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <div key={i} className="w-4 h-4 text-gold fill-gold">★</div>
                      ))}
                    </div>
                    
                    <p className="text-primary-foreground/90 leading-relaxed italic text-lg opacity-90 group-hover:opacity-100 transition-opacity">
                      "{testimonial.quote}"
                    </p>
                  </div>

                  <div className="flex items-center gap-4 mt-auto pt-6 border-t border-white/10">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent to-gold flex items-center justify-center text-primary-foreground font-bold text-lg">
                      {testimonial.author.charAt(0)}
                    </div>
                    <div>
                      <p className="font-heading font-semibold text-primary-foreground text-lg group-hover:text-gold transition-colors">
                        {testimonial.author}
                      </p>
                      <p className="text-sm text-primary-foreground/60">
                        {testimonial.role}
                      </p>
                    </div>
                  </div>
                  
                  {/* Decorative corner */}
                  <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-white/5 to-transparent rounded-tr-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-6 flex items-center justify-center gap-3">
              Ready to Discuss Your Case
              <motion.div
                initial={{ scaleY: 1 }}
                animate={{ scaleY: [1, 0.1, 1] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  repeatDelay: 1, // Slow blinking (eyes open for 1s between blinks)
                  times: [0, 0.1, 0.2], // Fast blink (100ms close, 100ms open)
                  ease: "easeInOut"
                }}
                className="inline-block text-accent text-3xl md:text-4xl"
              >
                😉 ?
              </motion.div>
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
              <Button variant="outline" size="xl" asChild className="text-gold border-gold">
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
