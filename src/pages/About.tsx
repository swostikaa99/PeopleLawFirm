import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";
import { Target, Eye, Heart, Award, Users, BookOpen, ArrowRight, Scale, Shield, Lightbulb, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

const values = [
  {
    icon: Shield,
    title: "Integrity",
    description: "We uphold the highest ethical standards in all our dealings, ensuring trust and transparency with every client.",
    gradient: "from-blue-500 to-cyan-500"
  },
  {
    icon: TrendingUp,
    title: "Excellence",
    description: "We strive for excellence in every case, combining meticulous preparation with innovative legal strategies.",
    gradient: "from-purple-500 to-pink-500"
  },
  {
    icon: Heart,
    title: "Compassion",
    description: "We understand that legal matters often arise during life's most challenging moments. We're here with empathy.",
    gradient: "from-rose-500 to-orange-500"
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "Our commitment to innovation drives us beyond traditional practice, pioneering new approaches to legal challenges.",
    gradient: "from-amber-500 to-yellow-500"
  },
];

const milestones = [
  { year: "1999", title: "Foundation", description: "Peoples Law Firm established with a vision for accessible justice" },
  { year: "2005", title: "Research Center", description: "Launch of the Research Center for legal innovation" },
  { year: "2010", title: "Expansion", description: "Expanded to 25 attorneys across multiple practice areas" },
  { year: "2015", title: "Recognition", description: "Named Top 100 Law Firm by Legal Excellence Awards" },
  { year: "2020", title: "Innovation", description: "Pioneered hybrid legal services during global challenges" },
  { year: "2024", title: "Growth", description: "50+ attorneys serving clients nationwide" },
];

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1]
    }
  }
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1]
    }
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2
    }
  }
};

const slideInLeft = {
  hidden: { opacity: 0, x: -60 },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1]
    }
  }
};

const slideInRight = {
  hidden: { opacity: 0, x: 60 },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1]
    }
  }
};

const About = () => {
  return (
    <Layout>
      {/* Hero Section with Background */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: "url('https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=2070&auto=format&fit=crop')",
            }}
          />
          {/* Gradient Overlays */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/85 to-primary/70" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/20 to-primary" />
        </div>

        {/* Decorative Elements */}
        <div className="absolute inset-0 z-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-gold rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
        </div>

        <div className="container mx-auto px-4 z-10 relative">
          <motion.div 
            className="max-w-4xl mx-auto text-center"
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
          >
            <motion.p 
              className="text-gold font-medium mb-6 tracking-[0.3em] uppercase text-sm"
              variants={fadeIn}
            >
              About Us
            </motion.p>
            <motion.h1 
              className="font-heading text-5xl md:text-7xl font-bold text-primary-foreground mb-6 leading-tight"
              variants={fadeInUp}
            >
              Our Story of{" "}
              <span className="bg-gradient-to-r from-gold via-yellow-300 to-gold bg-clip-text text-transparent">
                Excellence
              </span>
            </motion.h1>
            <motion.p 
              className="text-xl md:text-2xl text-primary-foreground/90 leading-relaxed max-w-3xl mx-auto"
              variants={fadeInUp}
            >
              For over two decades, Peoples Law Firm & Research Center has been at the 
              forefront of legal excellence, combining traditional advocacy with innovative research.
            </motion.p>

            {/* Stats Row */}
            <motion.div 
              className="grid grid-cols-3 gap-8 mt-16 max-w-3xl mx-auto"
              variants={staggerContainer}
            >
              {[
                { number: "25+", label: "Years Experience" },
                { number: "50+", label: "Expert Attorneys" },
                { number: "10K+", label: "Cases Won" }
              ].map((stat, index) => (
                <motion.div key={index} variants={fadeInUp} className="text-center">
                  <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gold to-yellow-300 bg-clip-text text-transparent mb-2">
                    {stat.number}
                  </div>
                  <div className="text-primary-foreground/80 text-sm uppercase tracking-wide">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom Wave */}
        <div className="absolute bottom-0 left-0 right-0 z-10">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="currentColor" className="text-background"/>
          </svg>
        </div>
      </section>

      {/* Mission & Vision with Images */}
      <section className="py-20 bg-background relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            className="grid lg:grid-cols-2 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
          >
            {/* Mission Card */}
            <motion.div variants={slideInLeft} className="group">
              <div className="relative h-full bg-gradient-to-br from-card to-card/50 backdrop-blur-sm rounded-3xl overflow-hidden border border-border/50 shadow-xl transition-all duration-500 hover:shadow-2xl hover:-translate-y-2">
                {/* Image */}
                <div className="h-64 overflow-hidden relative">
                  <div 
                    className="absolute inset-0 bg-cover bg-center transform group-hover:scale-110 transition-transform duration-700"
                    style={{
                      backgroundImage: "url('https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop')",
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
                  
                  {/* Icon Badge */}
                  <div className="absolute top-6 left-6 w-16 h-16 bg-accent/90 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-lg">
                    <Target className="h-8 w-8 text-primary-foreground" />
                  </div>
                </div>

                {/* Content */}
                <div className="p-8 relative">
                  <h2 className="font-heading text-3xl font-bold mb-4 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text">
                    Our Mission
                  </h2>
                  <p className="text-muted-foreground leading-relaxed text-lg">
                    To provide exceptional legal representation that combines expertise, 
                    integrity, and personalized attention. We are committed to advancing 
                    justice while making high-quality legal services accessible to all who need them.
                  </p>
                </div>

                {/* Decorative Corner */}
                <div className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-tl from-accent/10 to-transparent rounded-tl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </motion.div>

            {/* Vision Card */}
            <motion.div variants={slideInRight} className="group">
              <div className="relative h-full bg-gradient-to-br from-primary to-primary/90 rounded-3xl overflow-hidden shadow-xl transition-all duration-500 hover:shadow-2xl hover:shadow-gold/20 hover:-translate-y-2">
                {/* Image */}
                <div className="h-64 overflow-hidden relative">
                  <div 
                    className="absolute inset-0 bg-cover bg-center transform group-hover:scale-110 transition-transform duration-700"
                    style={{
                      backgroundImage: "url('https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2070&auto=format&fit=crop')",
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/60 to-transparent" />
                  
                  {/* Icon Badge */}
                  <div className="absolute top-6 left-6 w-16 h-16 bg-gold/90 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-lg">
                    <Eye className="h-8 w-8 text-primary" />
                  </div>
                </div>

                {/* Content */}
                <div className="p-8 relative">
                  <h2 className="font-heading text-3xl font-bold text-primary-foreground mb-4">
                    Our Vision
                  </h2>
                  <p className="text-primary-foreground/90 leading-relaxed text-lg">
                    To be the leading law firm that bridges the gap between legal practice 
                    and academic research, setting new standards for legal excellence and 
                    contributing to the evolution of law for the betterment of society.
                  </p>
                </div>

                {/* Decorative Corner */}
                <div className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-tl from-gold/20 to-transparent rounded-tl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Core Values - Enhanced */}
      <section className="py-24 bg-secondary/30 relative overflow-hidden">
        {/* Background Gradient Orbs */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gold/10 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            className="text-center mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeInUp}
          >
            <p className="text-gold font-medium mb-3 tracking-[0.2em] uppercase text-sm">
              Our Foundation
            </p>
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">
              Core <span className="bg-gradient-to-r from-accent to-gold bg-clip-text text-transparent">Values</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              These principles guide everything we do, from how we interact with clients 
              to how we approach each case.
            </p>
          </motion.div>

          <motion.div 
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
          >
            {values.map((value, index) => (
              <motion.div
                key={index}
                className="group cursor-pointer"
                variants={fadeInUp}
              >
                <div className="relative h-full bg-gradient-to-br from-card to-card/50 backdrop-blur-sm p-8 rounded-2xl border border-border/50 shadow-lg transition-all duration-500 hover:shadow-2xl hover:-translate-y-3 hover:border-accent/30 overflow-hidden">
                  {/* Gradient Overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${value.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
                  
                  {/* Icon with gradient background */}
                  <div className={`relative z-10 w-16 h-16 rounded-2xl bg-gradient-to-br ${value.gradient} flex items-center justify-center mb-6 shadow-lg transition-all duration-500 group-hover:scale-110 group-hover:rotate-6`}>
                    <value.icon className="h-8 w-8 text-white" />
                  </div>
                  
                  <h3 className="font-heading text-2xl font-bold mb-3 relative z-10 transition-colors duration-300 group-hover:text-accent">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed relative z-10">
                    {value.description}
                  </p>

                  {/* Shimmer Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* History Timeline */}
      <section className="py-24 bg-background relative">
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeInUp}
          >
            <p className="text-gold font-medium mb-3 tracking-[0.2em] uppercase text-sm">
              Our Journey
            </p>
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
              Key <span className="bg-gradient-to-r from-accent to-gold bg-clip-text text-transparent">Milestones</span>
            </h2>
          </motion.div>
          
          <motion.div 
            className="max-w-4xl mx-auto relative"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={staggerContainer}
          >
            {/* Animated Timeline Line */}
            <div className="absolute left-[88px] top-0 bottom-0 w-0.5 bg-gradient-to-b from-accent/20 via-accent/40 to-accent/20" />
            
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={index}
                  className="relative flex gap-8 items-start group"
                  variants={fadeInUp}
                >
                  {/* Year with enhanced styling */}
                  <div className="shrink-0 w-20 text-right pt-2">
                    <span className="inline-block font-heading text-2xl font-bold bg-gradient-to-r from-accent via-gold to-accent bg-clip-text text-transparent transition-all duration-500 group-hover:scale-110 group-hover:drop-shadow-lg">
                      {milestone.year}
                    </span>
                  </div>
                  
                  {/* Timeline Dot - Enhanced with glow */}
                  <div className="shrink-0 relative pt-3">
                    <div className="w-5 h-5 rounded-full bg-gradient-to-br from-accent to-gold shadow-lg transition-all duration-500 group-hover:scale-150 group-hover:shadow-2xl group-hover:shadow-accent/50 relative z-10">
                      {/* Inner glow */}
                      <div className="absolute inset-0.5 rounded-full bg-gradient-to-br from-white/40 to-transparent" />
                    </div>
                    {/* Outer ring on hover */}
                    <div className="absolute inset-0 w-5 h-5 mt-3 rounded-full border-2 border-accent/30 scale-0 group-hover:scale-[2] opacity-0 group-hover:opacity-100 transition-all duration-500" />
                  </div>
                  
                  {/* Content Card with glassmorphism */}
                  <div className="flex-1 pb-4">
                    <div className="relative bg-gradient-to-br from-card/60 to-card/30 backdrop-blur-md p-6 rounded-xl border border-border/40 shadow-md transition-all duration-500 group-hover:shadow-2xl group-hover:shadow-accent/10 group-hover:-translate-y-1 group-hover:border-accent/40 overflow-hidden">
                      {/* Gradient overlay */}
                      <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-gold/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      
                      {/* Shimmer effect */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                      
                      {/* Content */}
                      <div className="relative z-10">
                        <h3 className="font-heading text-2xl font-bold mb-2 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text transition-all duration-300 group-hover:from-accent group-hover:to-gold">
                          {milestone.title}
                        </h3>
                        <p className="text-muted-foreground leading-relaxed transition-colors duration-300 group-hover:text-foreground">
                          {milestone.description}
                        </p>
                      </div>
                      
                      {/* Corner accent */}
                      <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-gold/10 to-transparent rounded-bl-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Research Center with Image */}
      <section className="py-24 bg-primary relative overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 opacity-10">
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: "url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=80&w=2787&auto=format&fit=crop')",
            }}
          />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={slideInLeft}
            >
              <BookOpen className="h-20 w-20 text-gold mb-6 animate-float" />
              <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
                The Research <span className="text-gold">Center</span>
              </h2>
              <p className="text-primary-foreground/90 mb-6 leading-relaxed text-lg">
                What sets us apart is our integrated Research Center, where legal scholars 
                and practitioners collaborate to analyze emerging legal trends, contribute 
                to academic discourse, and develop innovative legal strategies.
              </p>
              <p className="text-primary-foreground/80 mb-8 leading-relaxed text-lg">
                Our research informs our practice, ensuring our clients benefit from 
                cutting-edge legal insights and forward-thinking approaches.
              </p>
              <Button variant="gold" size="lg" asChild className="group overflow-hidden relative">
                <Link to="/research" className="relative z-10">
                  <span className="relative z-10">Explore Our Research</span>
                  <ArrowRight className="ml-2 h-4 w-4 relative z-10 transition-transform duration-300 group-hover:translate-x-1" />
                  <div className="absolute inset-0 bg-gradient-to-r from-gold/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-out" />
                </Link>
              </Button>
            </motion.div>
            
            <motion.div 
              className="grid grid-cols-2 gap-6"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={staggerContainer}
            >
              {[
                { number: "150+", label: "Published Papers", icon: BookOpen },
                { number: "50+", label: "Research Partners", icon: Users },
                { number: "20+", label: "Years of Research", icon: TrendingUp },
                { number: "30+", label: "Case Studies", icon: Scale }
              ].map((stat, index) => (
                <motion.div 
                  key={index}
                  className="bg-primary-foreground/10 backdrop-blur-sm p-8 rounded-2xl group cursor-default transition-all duration-500 hover:bg-primary-foreground/20 hover:scale-105 hover:shadow-2xl hover:shadow-gold/20 relative overflow-hidden border border-primary-foreground/20"
                  variants={fadeInUp}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-gold/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  <stat.icon className="h-10 w-10 text-gold/60 mb-4 relative z-10 transition-all duration-300 group-hover:text-gold group-hover:scale-110" />
                  <p className="font-heading text-4xl font-bold text-gold mb-2 relative z-10 transition-transform duration-300 group-hover:scale-110">{stat.number}</p>
                  <p className="text-primary-foreground/80 relative z-10 text-sm uppercase tracking-wide">{stat.label}</p>
                  
                  {/* Shimmer */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA with Background */}
      <section className="relative py-32 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: "url('https://images.unsplash.com/photo-1505664194779-8beaceb93744?q=80&w=2070&auto=format&fit=crop')",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/90 to-accent/95" />
        </div>

        {/* Animated Particles */}
        <div className="absolute inset-0 opacity-20">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-gold rounded-full animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${3 + Math.random() * 2}s`
              }}
            />
          ))}
        </div>

        <motion.div 
          className="container mx-auto px-4 text-center relative z-10"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeInUp}
        >
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
            Join Our Legacy of <span className="text-gold">Excellence</span>
          </h2>
          <p className="text-primary-foreground/90 mb-10 max-w-2xl mx-auto text-lg">
            Whether you need legal representation or want to collaborate with our research team, 
            we're here to help.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button variant="gold" size="lg" asChild className="group overflow-hidden relative text-lg px-8">
              <Link to="/contact" className="relative z-10">
                <span className="relative z-10">Contact Us Today</span>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-[200%] group-hover:translate-x-[200%] transition-transform duration-1000 ease-out skew-x-12" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild className="group relative overflow-hidden border-2 border-primary-foreground/50 text-primary-foreground transition-all duration-300 hover:border-gold hover:shadow-lg text-lg px-8 bg-transparent hover:bg-primary-foreground/10">
              <Link to="/team" className="relative z-10">
                <span className="relative z-10 group-hover:text-gold transition-colors duration-300">Meet Our Team</span>
              </Link>
            </Button>
          </div>
        </motion.div>
      </section>
    </Layout>
  );
};

export default About;
