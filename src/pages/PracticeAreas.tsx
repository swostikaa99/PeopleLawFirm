import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";
import { 
  Building2, Shield, Users, FileText, Home, Gavel, 
  Scale, Briefcase, Globe, Heart, ArrowRight 
} from "lucide-react";
import { motion } from "framer-motion";
import { useEffect } from "react";

const practiceAreas = [
  {
    icon: Building2,
    title: "Corporate Law",
    description: "Comprehensive legal services for businesses including formation, governance, mergers and acquisitions, contracts, and compliance. We guide companies from startups to established enterprises.",
    services: ["Business Formation", "Mergers & Acquisitions", "Corporate Governance", "Contract Drafting"],
  },
  {
    icon: Shield,
    title: "Criminal Defense",
    description: "Aggressive and strategic defense for individuals facing criminal charges. Our experienced attorneys protect your rights and fight for the best possible outcomes.",
    services: ["Federal Crimes", "White Collar Defense", "DUI/DWI", "Appeals"],
  },
  {
    icon: Users,
    title: "Family Law",
    description: "Compassionate representation for families navigating difficult transitions including divorce, custody disputes, adoption, and estate planning matters.",
    services: ["Divorce & Separation", "Child Custody", "Adoption", "Prenuptial Agreements"],
  },
  {
    icon: FileText,
    title: "Civil Litigation",
    description: "Strategic advocacy in civil disputes, from contract disagreements to complex multi-party litigation. We pursue resolution through negotiation or trial.",
    services: ["Contract Disputes", "Business Litigation", "Class Actions", "Appeals"],
  },
  {
    icon: Home,
    title: "Real Estate Law",
    description: "Full-service real estate legal support for residential and commercial transactions, development projects, and property disputes.",
    services: ["Property Transactions", "Commercial Leasing", "Land Use & Zoning", "Title Issues"],
  },
  {
    icon: Gavel,
    title: "Employment Law",
    description: "Representing both employers and employees in workplace matters including discrimination, wrongful termination, and contract negotiations.",
    services: ["Discrimination Claims", "Wrongful Termination", "Employment Contracts", "Workplace Policies"],
  },
  {
    icon: Scale,
    title: "Personal Injury",
    description: "Dedicated advocates for injury victims seeking fair compensation. We handle accident cases with compassion and aggressive representation.",
    services: ["Auto Accidents", "Medical Malpractice", "Product Liability", "Wrongful Death"],
  },
  {
    icon: Briefcase,
    title: "Intellectual Property",
    description: "Protecting your innovations and creative works through patent, trademark, and copyright services, plus IP litigation support.",
    services: ["Patents", "Trademarks", "Copyrights", "IP Litigation"],
  },
  {
    icon: Globe,
    title: "Immigration Law",
    description: "Navigating the complex immigration system with expertise in visas, green cards, citizenship, and deportation defense.",
    services: ["Work Visas", "Family Immigration", "Citizenship", "Deportation Defense"],
  },
  {
    icon: Heart,
    title: "Estate Planning",
    description: "Comprehensive estate planning to protect your legacy and provide for your loved ones, including wills, trusts, and probate.",
    services: ["Wills & Trusts", "Probate", "Asset Protection", "Healthcare Directives"],
  },
];

const PracticeAreas = () => {
  return (
    <Layout>
      {/* Hero Section - Premium Redesign */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden ">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: "url('https://images.unsplash.com/photo-1505664194779-8beaceb93744?q=80&w=2073&auto=format&fit=crop')", // Architectural columns, no text
            }}
          />
          <div className="absolute inset-0 bg-primary/90" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-primary/50 to-transparent" />
        </div>

        {/* Decorative Particles */}
        <div className="absolute inset-0 z-0 opacity-20">
          <div className="absolute top-20 left-20 w-72 h-72 bg-accent/30 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-gold/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "2s" }} />
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center mt-10">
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
              Practice Areas
            </motion.p>
            <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold text-primary-foreground mb-8 leading-tight">
              Comprehensive Legal{" "}
              <span className="bg-gradient-to-r from-accent via-gold to-accent bg-clip-text text-transparent">
                Solutions
              </span>
            </h1>
            <p className="text-xl text-primary-foreground/80 leading-relaxed max-w-2xl mx-auto mb-10">
              Our diverse team of attorneys provides expert legal representation across 
              a wide range of practice areas, ensuring you receive specialized guidance 
              for your unique legal needs.
            </p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              <Button variant="gold" size="xl" asChild className="group relative overflow-hidden shadow-lg hover:shadow-xl hover:shadow-gold/30 transition-all duration-300">
                <Link to="/contact" className="relative z-10">
                  <span className="relative z-10">Schedule Consultation</span>
                  <ArrowRight className="ml-2 h-5 w-5 relative z-10 transition-transform duration-300 group-hover:translate-x-1" />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Practice Areas Grid - Premium Redesign */}
      <section className="py-24 bg-background relative overflow-hidden">
        {/* Background Decorative Elements */}
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-40 right-10 w-64 h-64 bg-accent/5 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-40 left-10 w-80 h-80 bg-gold/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1.5s" }} />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ staggerChildren: 0.1 }}
          >
            {practiceAreas.map((area, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="group relative h-full"
              >
                <div className="h-full bg-gradient-to-br from-card to-card/50 backdrop-blur-sm p-8 rounded-2xl border border-border/50 shadow-lg transition-all duration-500 hover:shadow-2xl hover:shadow-accent/10 hover:-translate-y-2 hover:border-accent/30 overflow-hidden flex flex-col">
                  {/* Hover Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  <div className="flex items-start gap-6 mb-6 relative z-10">
                    <div className="shrink-0 p-4 rounded-xl bg-gradient-to-br from-secondary to-background border border-border/50 shadow-inner group-hover:from-accent group-hover:to-accent/80 transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 group-hover:shadow-lg group-hover:shadow-accent/30">
                      <area.icon className="h-8 w-8 text-accent group-hover:text-white transition-colors duration-500" />
                    </div>
                    <div>
                      <h3 className="font-heading text-2xl font-bold mb-2 group-hover:text-accent transition-colors duration-300">
                        {area.title}
                      </h3>
                      <div className="w-12 h-1 bg-accent/30 rounded-full group-hover:w-full group-hover:bg-accent transition-all duration-500" />
                    </div>
                  </div>

                  <p className="text-muted-foreground mb-6 leading-relaxed relative z-10 flex-grow">
                    {area.description}
                  </p>

                  <div className="flex flex-wrap gap-2 relative z-10 mt-auto">
                    {area.services.map((service, i) => (
                      <span
                        key={i}
                        className="text-xs font-medium px-3 py-1 bg-secondary/50 border border-border/50 rounded-full text-muted-foreground group-hover:bg-accent/10 group-hover:text-accent group-hover:border-accent/20 transition-all duration-300"
                      >
                        {service}
                      </span>
                    ))}
                  </div>

                  {/* Corner Accent */}
                  <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-accent/10 to-transparent rounded-bl-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* Shimmer Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us - Premium Redesign */}
      <section className="py-24 bg-secondary relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            className="max-w-3xl mx-auto text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-gold font-medium mb-3 tracking-[0.2em] uppercase text-sm">
              Why Choose Us
            </p>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-6">
              The Peoples Law Firm Difference
            </h2>
            <div className="w-24 h-1 bg-accent mx-auto rounded-full" />
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                number: "01",
                title: "Personalized Approach",
                description: "Every case receives individual attention with strategies tailored to your specific circumstances and goals.",
                gradient: "from-blue-500 to-cyan-500"
              },
              {
                number: "02",
                title: "Research-Backed Strategy",
                description: "Our integrated Research Center provides cutting-edge legal insights that inform our litigation strategies.",
                gradient: "from-purple-500 to-pink-500"
              },
              {
                number: "03",
                title: "Proven Track Record",
                description: "Over 25 years of successful case outcomes and satisfied clients across all practice areas.",
                gradient: "from-gold to-yellow-600"
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index === 0 ? -30 : index === 2 ? 30 : 0, y: 30 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2, ease: "easeOut" }}
                className="relative group p-8 rounded-2xl bg-card border border-border/50 hover:border-border transition-all duration-300 hover:shadow-xl dark:hover:shadow-accent/5"
              >
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${item.gradient} flex items-center justify-center mb-6 shadow-lg transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                  <span className="font-heading text-2xl font-bold text-white">
                    {item.number}
                  </span>
                </div>
                
                <h3 className="font-heading text-2xl font-semibold mb-4 group-hover:text-accent transition-colors duration-300">
                  {item.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {item.description}
                </p>

                {/* Decorative Elements */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-accent/5 to-transparent rounded-tr-2xl rounded-bl-[100px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              </motion.div>
            ))}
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
              backgroundImage: "url('https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2070&auto=format&fit=crop')",
              backgroundAttachment: "fixed"
            }}
          />
          <div className="absolute inset-0 bg-primary/90" />
          <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-transparent" />
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-6">
              Need Legal Assistance?
            </h2>
            <p className="text-white/80 mb-10 max-w-2xl mx-auto text-xl leading-relaxed">
              Schedule a free consultation to discuss your case with one of our 
              experienced attorneys. We're here to fight for your rights.
            </p>
            
            <Button variant="gold" size="xl" asChild className="group relative overflow-hidden shadow-2xl hover:shadow-gold/50 transition-all duration-300">
              <Link to="/contact" className="relative z-10">
                <span className="relative z-10">Get Free Consultation</span>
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

export default PracticeAreas;
