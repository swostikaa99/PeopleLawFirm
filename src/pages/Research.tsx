import { useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";
import { BookOpen, FileText, Users, Award, Download, ArrowRight, Calendar, Search } from "lucide-react";
import { motion, useScroll, useTransform, useInView, animate } from "framer-motion";
import { jsPDF } from "jspdf";

const publications = [
  {
    title: "The Future of Digital Privacy Law in the AI Era",
    authors: "Dr. Emily Rodriguez, Sarah Chen",
    date: "December 2025",
    category: "Technology Law",
    abstract: "An analysis of emerging privacy challenges and legal frameworks in the age of artificial intelligence.",
  },
  {
    title: "Corporate Governance Best Practices: A 2025 Review",
    authors: "Robert J. Peoples, Amanda Williams",
    date: "November 2025",
    category: "Corporate Law",
    abstract: "Comprehensive review of corporate governance trends and recommendations for modern enterprises.",
  },
  {
    title: "Family Law in Transition: Modern Approaches to Custody",
    authors: "Michael Thompson",
    date: "October 2025",
    category: "Family Law",
    abstract: "Examining evolving standards in child custody determinations and co-parenting frameworks.",
  },
  {
    title: "Immigration Policy Analysis: Pathways to Reform",
    authors: "Lisa Patel, Dr. Emily Rodriguez",
    date: "September 2025",
    category: "Immigration Law",
    abstract: "Policy recommendations for comprehensive immigration reform based on comparative legal analysis.",
  },
  {
    title: "Real Estate Development Law: Environmental Considerations",
    authors: "James O'Connor",
    date: "August 2025",
    category: "Real Estate Law",
    abstract: "Legal strategies for sustainable development and environmental compliance in real estate projects.",
  },
];

const researchAreas = [
  {
    icon: BookOpen,
    title: "Legal Scholarship",
    description: "Publishing peer-reviewed articles and books that contribute to legal discourse and shape policy discussions.",
  },
  {
    icon: FileText,
    title: "Policy Analysis",
    description: "Providing in-depth analysis of proposed legislation and regulatory changes for government and advocacy groups.",
  },
  {
    icon: Users,
    title: "Academic Partnerships",
    description: "Collaborating with leading law schools and research institutions on joint research initiatives.",
  },
  {
    icon: Award,
    title: "Continuing Education",
    description: "Hosting seminars and workshops for legal professionals on emerging legal topics and best practices.",
  },
];

// Counter Component
const StatCard = ({ stat, index }: { stat: any, index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 0.5, once: true });
  const countRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (isInView && countRef.current) {
      const numericValue = parseInt(stat.number.replace(/\D/g, ""));
      const suffix = stat.number.replace(/\d/g, "");
      
      const controls = animate(0, numericValue, {
        duration: 2,
        ease: "easeOut",
        onUpdate: (value) => {
          if (countRef.current) {
            countRef.current.textContent = Math.floor(value) + suffix;
          }
        },
      });
      return () => controls.stop();
    }
  }, [isInView, stat.number]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="text-center group"
    >
      <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-accent/10 flex items-center justify-center group-hover:scale-110 group-hover:bg-accent/20 transition-all duration-300">
        <stat.icon className="w-6 h-6 text-accent" />
      </div>
      <p 
        ref={countRef}
        className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-2 group-hover:text-accent transition-colors duration-300"
      >
        0{stat.number.replace(/\d/g, "")}
      </p>
      <p className="text-muted-foreground font-medium">{stat.label}</p>
    </motion.div>
  );
};
const Research = () => {
  const containerRef = useRef(null);

  const handleDownloadPDF = (pub: any) => {
    const doc = new jsPDF();
    const margin = 20;
    let yPos = 20;

    // Logo/Header Background
    doc.setFillColor(0, 31, 63); // Navy Blue (Primary)
    doc.rect(0, 0, 210, 40, "F");

    // Firm Name
    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(22);
    doc.text("Peoples Law Firm", margin, 20);

    doc.setFontSize(12);
    doc.setFont("helvetica", "normal");
    doc.text("& Research Center", margin, 28);

    doc.setFontSize(10);
    doc.setTextColor(212, 175, 55); // Metallic Gold
    doc.text("EXCELLENCE IN LEGAL SCHOLARSHIP", margin, 35);

    // Reset Y position for content
    yPos = 55;

    // Publication Category Tag
    doc.setFillColor(240, 240, 240);
    doc.roundedRect(margin, yPos - 5, 40, 8, 2, 2, "F");
    doc.setTextColor(0, 31, 63);
    doc.setFontSize(9);
    doc.setFont("helvetica", "bold");
    doc.text(pub.category.toUpperCase(), margin + 5, yPos);

    yPos += 15;

    // Title
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(18);
    doc.setFont("helvetica", "bold");
    const titleLines = doc.splitTextToSize(pub.title, 170);
    doc.text(titleLines, margin, yPos);
    yPos += titleLines.length * 10;

    // Authors & Date
    doc.setFontSize(11);
    doc.setFont("helvetica", "italic");
    doc.setTextColor(100, 100, 100);
    doc.text(`By ${pub.authors}`, margin, yPos);
    yPos += 7;
    doc.text(`Published: ${pub.date}`, margin, yPos);
    yPos += 15;

    // Horizontal Line
    doc.setDrawColor(200, 200, 200);
    doc.line(margin, yPos, 190, yPos);
    yPos += 15;

    // Abstract Header
    doc.setFontSize(13);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(0, 0, 0);
    doc.text("ABSTRACT", margin, yPos);
    yPos += 10;

    // Abstract Content
    doc.setFontSize(11);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(60, 60, 60);
    const abstractLines = doc.splitTextToSize(pub.abstract, 170);
    doc.text(abstractLines, margin, yPos);
    yPos += abstractLines.length * 7 + 20;

    // Disclaimer/Footer
    doc.setFontSize(9);
    doc.setTextColor(150, 150, 150);
    doc.setFont("helvetica", "italic");
    const disclaimer = "This document is a summary provided by Peoples Law Firm & Research Center. For the full publication or legal consultation, please visit our website at www.peopleslawfirm.com or contact us directly.";
    const footerLines = doc.splitTextToSize(disclaimer, 170);
    doc.text(footerLines, margin, 270);

    // Save PDF
    const filename = `${pub.title.toLowerCase().replace(/\s+/g, "_")}.pdf`;
    doc.save(filename);
  };

  return (
    <Layout>
      {/* Hero Section - Premium Redesign */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: "url('https://images.unsplash.com/photo-1481627834876-b7833e8f5570?q=80&w=2028&auto=format&fit=crop')", // Library/Books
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

        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-4xl mx-auto"
          >
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-gold mb-8 hover:bg-white/20 transition-colors cursor-default"
            >
              <Search className="w-4 h-4" />
              <span className="text-sm font-medium tracking-wide uppercase">Research Center</span>
            </motion.div>

            <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold text-primary-foreground mb-8 leading-tight">
              Advancing Legal{" "}
              <span className="bg-gradient-to-r from-accent via-gold to-accent bg-clip-text text-transparent">
                Knowledge
              </span>
            </h1>
            <p className="text-xl text-primary-foreground/80 leading-relaxed max-w-2xl mx-auto mb-10">
              Bridging the gap between legal practice and academic scholarship to 
              shape the future of law and policy.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats - Premium Redesign */}
      <section className="bg-secondary relative py-16 overflow-hidden border-y border-border/50">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: "150+", label: "Publications", icon: FileText },
              { number: "50+", label: "Research Partners", icon: Users },
              { number: "30+", label: "Case Studies", icon: BookOpen },
              { number: "20+", label: "Years of Analysis", icon: Award },
            ].map((stat, index) => (
              <StatCard key={index} stat={stat} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Research Areas - Premium Redesign */}
      <section className="py-24 bg-background relative" ref={containerRef}>
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <p className="text-gold font-medium mb-3 tracking-[0.2em] uppercase text-sm">
              What We Do
            </p>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-6">
              Research Focus Areas
            </h2>
            <div className="w-24 h-1 bg-accent mx-auto rounded-full" />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {researchAreas.map((area, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="group relative h-full"
              >
                <div className="h-full bg-card border border-border/50 p-8 rounded-2xl hover:shadow-xl hover:shadow-accent/5 hover:-translate-y-2 transition-all duration-300 flex flex-col items-center text-center relative overflow-hidden">
                  {/* Hover Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-accent group-hover:text-white transition-all duration-500 relative z-10">
                    <area.icon className="h-7 w-7 text-accent group-hover:text-white transition-colors duration-500" />
                  </div>
                  
                  <h3 className="font-heading text-xl font-bold mb-4 relative z-10 group-hover:text-accent transition-colors">
                    {area.title}
                  </h3>
                  
                  <p className="text-muted-foreground text-sm leading-relaxed relative z-10">
                    {area.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Publications - Premium Redesign */}
      <section className="py-24 bg-secondary relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-background/50 to-transparent" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <p className="text-gold font-medium mb-3 tracking-[0.2em] uppercase text-sm">
                Latest Insights
              </p>
              <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground">
                Recent Publications
              </h2>
            </div>
            
          </div>

          <div className="grid gap-6 max-w-7xl mx-auto">
            {publications.map((pub, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="group bg-card hover:bg-card/50 border border-border/50 rounded-xl p-6 md:p-8 hover:border-accent/30 hover:shadow-lg transition-all duration-300 relative overflow-hidden"
              >
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-accent transform -translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-3 mb-3">
                      <span className="text-xs font-bold px-3 py-1 bg-accent/10 text-accent rounded-full border border-accent/20">
                        {pub.category}
                      </span>
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {pub.date}
                      </span>
                    </div>
                    
                    <h3 className="font-heading text-xl md:text-2xl font-bold mb-2 group-hover:text-accent transition-colors cursor-pointer">
                      {pub.title}
                    </h3>
                    
                    <p className="text-sm text-muted-foreground mb-3 font-medium">
                      By <span className="text-foreground">{pub.authors}</span>
                    </p>
                    
                    <p className="text-muted-foreground text-sm leading-relaxed max-w-3xl">
                      {pub.abstract}
                    </p>
                  </div>
                  
                  <div className="shrink-0 flex items-center">
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="group/btn text-accent hover:text-accent hover:bg-accent/10"
                      onClick={() => handleDownloadPDF(pub)}
                    >
                      <Download className="h-4 w-4 mr-2 group-hover/btn:translate-y-1 transition-transform" />
                      Download PDF
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-10 md:hidden">
            <Button variant="default" size="lg" className="w-full">
              View All Publications
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Collaboration CTA - Premium Redesign */}
      <section className="relative py-24 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: "url('https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop')", // Meeting/Collaboration
              backgroundAttachment: "fixed"
            }}
          />
          <div className="absolute inset-0 bg-primary/95" />
          <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent" />
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-6">
              Partner With Our Research Center
            </h2>
            <p className="text-white/80 mb-10 text-xl leading-relaxed">
              We welcome collaboration with academic institutions, policy organizations, 
              and legal professionals interested in advancing legal knowledge.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="gold" size="xl" asChild className="shadow-2xl hover:shadow-gold/50">
                <Link to="/contact">
                  Discuss Partnership
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button variant="heroOutline" size="xl" className="backdrop-blur-sm">
                Subscribe to Updates
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Research;
