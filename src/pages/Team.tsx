import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";
import { Mail, Linkedin, ArrowRight, Briefcase } from "lucide-react";
import { motion } from "framer-motion";

const attorneys = [
  {
    name: "Robert J. Peoples",
    title: "Founding Partner",
    specialty: "Corporate Law & Litigation",
    education: "Harvard Law School",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop&crop=face",
    bio: "With over 30 years of experience, Robert founded the firm with a vision of combining legal excellence with innovative research.",
  },
  {
    name: "Sarah Chen",
    title: "Managing Partner",
    specialty: "Criminal Defense",
    education: "Yale Law School",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=face",
    bio: "Sarah's strategic approach to criminal defense has resulted in landmark acquittals and has shaped legal precedent.",
  },
  {
    name: "Michael Thompson",
    title: "Senior Partner",
    specialty: "Family Law",
    education: "Stanford Law School",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face",
    bio: "Michael brings compassion and expertise to family law matters, helping families navigate difficult transitions.",
  },
  {
    name: "Dr. Emily Rodriguez",
    title: "Research Director",
    specialty: "Legal Research & Policy",
    education: "Columbia Law School",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop&crop=face",
    bio: "Emily leads our Research Center, bridging academic scholarship with practical legal strategy.",
  },
  {
    name: "James O'Connor",
    title: "Partner",
    specialty: "Real Estate Law",
    education: "NYU School of Law",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
    bio: "James has handled billions in real estate transactions, representing developers, investors, and institutions.",
  },
  {
    name: "Amanda Williams",
    title: "Partner",
    specialty: "Intellectual Property",
    education: "Berkeley Law",
    image: "https://images.unsplash.com/photo-1598550874175-4d0ef436c909?w=400&h=400&fit=crop&crop=face",
    bio: "Amanda protects innovations for tech companies and creative professionals with her IP expertise.",
  },
  {
    name: "David Kim",
    title: "Senior Associate",
    specialty: "Civil Litigation",
    education: "Georgetown Law",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop&crop=face",
    bio: "David's meticulous approach to civil litigation has secured significant victories for our clients.",
  },
  {
    name: "Lisa Patel",
    title: "Associate",
    specialty: "Immigration Law",
    education: "UCLA Law School",
    image: "https://images.unsplash.com/photo-1551836022-deb4988cc6c0?w=400&h=400&fit=crop&crop=face",
    bio: "Lisa helps families and businesses navigate the complex immigration system with care and precision.",
  },
];

const Team = () => {
  return (
    <Layout>
      {/* Hero Section - Premium Redesign */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: "url('https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop')",
            }}
          />
          <div className="absolute inset-0 bg-primary/90" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-primary/50 to-transparent" />
        </div>

        {/* Decorative Particles */}
        <div className="absolute inset-0 z-0 opacity-20">
          <div className="absolute top-20 right-20 w-72 h-72 bg-accent/30 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 left-20 w-96 h-96 bg-gold/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "2s" }} />
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-4xl mx-auto"
          >
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-gold font-medium mb-6 tracking-[0.2em] uppercase text-sm"
            >
              Our Team
            </motion.p>
            <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold text-primary-foreground mb-8 leading-tight">
              Meet Our{" "}
              <span className="bg-gradient-to-r from-accent via-gold to-accent bg-clip-text text-transparent">
                Attorneys
              </span>
            </h1>
            <p className="text-xl text-primary-foreground/80 leading-relaxed max-w-2xl mx-auto mb-10">
              Our team of experienced lawyers brings diverse expertise and a shared 
              commitment to excellence. Each member contributes unique skills that 
              strengthen our ability to serve clients across all practice areas.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Team Grid - Premium Redesign */}
      <section className="py-24 bg-background relative overflow-hidden">
        {/* Background Decorative Elements */}
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-40 left-10 w-64 h-64 bg-accent/5 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-40 right-10 w-80 h-80 bg-gold/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1.5s" }} />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ staggerChildren: 0.1 }}
          >
            {attorneys.map((attorney, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="group relative h-full"
              >
                <div className="h-full bg-gradient-to-br from-card to-card/50 backdrop-blur-sm rounded-2xl border border-border/50 shadow-lg transition-all duration-500 hover:shadow-2xl hover:shadow-accent/10 hover:-translate-y-3 hover:border-accent/30 overflow-hidden flex flex-col">
                  {/* Image Container with Zoom Effect */}
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10 opacity-60 group-hover:opacity-40 transition-opacity duration-500" />
                    <img
                      src={attorney.image}
                      alt={attorney.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                    />
                    
                    {/* Floating Social Links */}
                    <div className="absolute bottom-4 right-4 z-20 flex flex-col gap-2 translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                      <a
                        href="#"
                        className="p-2 bg-white/10 backdrop-blur-md rounded-full hover:bg-accent hover:text-white text-white transition-colors border border-white/20"
                        aria-label={`Email ${attorney.name}`}
                      >
                        <Mail className="h-4 w-4" />
                      </a>
                      <a
                        href="#"
                        className="p-2 bg-white/10 backdrop-blur-md rounded-full hover:bg-accent hover:text-white text-white transition-colors border border-white/20"
                        aria-label={`LinkedIn profile of ${attorney.name}`}
                      >
                        <Linkedin className="h-4 w-4" />
                      </a>
                    </div>
                  </div>

                  <div className="p-6 flex flex-col flex-grow relative">
                    {/* Hover Glow Background */}
                    <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                    
                    <div className="relative z-10">
                      <p className="text-accent font-medium text-sm mb-1 uppercase tracking-wider">{attorney.title}</p>
                      <h3 className="font-heading text-xl font-bold mb-2 group-hover:text-accent transition-colors duration-300">
                        {attorney.name}
                      </h3>
                      <div className="w-10 h-0.5 bg-border group-hover:w-full group-hover:bg-accent/50 transition-all duration-500 mb-4" />
                      
                      <div className="space-y-2 mb-4">
                        <p className="text-sm font-medium flex items-center gap-2">
                          <Briefcase className="h-3 w-3 text-gold" />
                          {attorney.specialty}
                        </p>
                        <p className="text-xs text-muted-foreground flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-border" />
                          {attorney.education}
                        </p>
                      </div>

                      <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-3 group-hover:line-clamp-none transition-all duration-300">
                        {attorney.bio}
                      </p>
                    </div>

                    {/* Corner Accent */}
                    <div className="absolute bottom-0 right-0 w-16 h-16 bg-gradient-to-tl from-accent/5 to-transparent rounded-tl-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Join Our Team - Premium Redesign */}
      <section className="py-24 bg-secondary relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Visual Side */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2664&auto=format&fit=crop" 
                  alt="Team Collaboration" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/80 to-transparent" />
                <div className="absolute bottom-8 left-8 text-white max-w-sm">
                  <p className="font-heading text-2xl font-bold mb-2">Build Your Legacy</p>
                  <p className="text-white/80">Join a firm that values innovation, integrity, and impact.</p>
                </div>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-gold/20 rounded-full blur-3xl" />
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-accent/20 rounded-full blur-3xl" />
            </motion.div>

            {/* Content Side */}
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <p className="text-gold font-medium mb-3 tracking-[0.2em] uppercase text-sm">
                Careers
              </p>
              <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-6">
                Join Our Team
              </h2>
              <p className="text-muted-foreground mb-6 text-lg leading-relaxed">
                We're always looking for talented attorneys who share our commitment to 
                excellence and client service. We believe in fostering a collaborative 
                environment where every voice is heard and every contribution matters.
              </p>
              <p className="text-muted-foreground mb-8 text-lg leading-relaxed">
                Whether you're an experienced litigator or a recent law school graduate, 
                Peoples Law Firm provides the platform and support you need to advance 
                your career and make a meaningful difference.
              </p>
              
              <Button variant="default" size="xl" asChild className="hover:bg-accent hover:text-white transition-colors shadow-lg">
                <Link to="/contact">
                  View Open Positions
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA - Premium Redesign */}
      <section className="relative py-24 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: "url('https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=2069&auto=format&fit=crop')", // Modern Office
              backgroundAttachment: "fixed"
            }}
          />
          <div className="absolute inset-0 bg-primary/90" />
          <div className="absolute inset-0 bg-gradient-to-br from-gold/10 to-transparent" />
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Work With Our Team?
            </h2>
            <p className="text-white/80 mb-10 max-w-2xl mx-auto text-xl leading-relaxed">
              Schedule a consultation to discuss your legal needs with one of our 
              experienced attorneys. We are ready to advocate for you.
            </p>
            
            <Button variant="gold" size="xl" asChild className="group relative overflow-hidden shadow-2xl hover:shadow-gold/50 transition-all duration-300">
              <Link to="/contact" className="relative z-10">
                <span className="relative z-10">Schedule Consultation</span>
                <ArrowRight className="ml-2 h-5 w-5 relative z-10 transition-transform duration-300 group-hover:translate-x-1" />
                {/* Animated shine */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Team;
