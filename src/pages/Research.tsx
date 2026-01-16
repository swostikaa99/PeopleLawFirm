import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";
import { BookOpen, FileText, Users, Award, Download, ArrowRight, Calendar } from "lucide-react";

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

const Research = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-primary py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl animate-fade-in">
            <p className="text-gold font-medium mb-4 tracking-wide uppercase text-sm">
              Research Center
            </p>
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
              Advancing Legal Knowledge
            </h1>
            <p className="text-lg text-primary-foreground/90 leading-relaxed">
              Our Research Center bridges the gap between legal practice and academic 
              scholarship, producing cutting-edge research that informs our practice 
              and contributes to the evolution of law.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-secondary py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center animate-fade-in">
              <p className="font-heading text-4xl font-bold text-accent mb-2">150+</p>
              <p className="text-muted-foreground">Publications</p>
            </div>
            <div className="text-center animate-fade-in" style={{ animationDelay: "100ms" }}>
              <p className="font-heading text-4xl font-bold text-accent mb-2">50+</p>
              <p className="text-muted-foreground">Research Partners</p>
            </div>
            <div className="text-center animate-fade-in" style={{ animationDelay: "200ms" }}>
              <p className="font-heading text-4xl font-bold text-accent mb-2">30+</p>
              <p className="text-muted-foreground">Case Studies</p>
            </div>
            <div className="text-center animate-fade-in" style={{ animationDelay: "300ms" }}>
              <p className="font-heading text-4xl font-bold text-accent mb-2">20+</p>
              <p className="text-muted-foreground">Years of Research</p>
            </div>
          </div>
        </div>
      </section>

      {/* Research Areas */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-gold font-medium mb-2 tracking-wide uppercase text-sm">
              What We Do
            </p>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
              Research Focus Areas
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {researchAreas.map((area, index) => (
              <div
                key={index}
                className="bg-card border border-border p-6 rounded-lg hover:shadow-lg transition-all duration-300 animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <area.icon className="h-10 w-10 text-accent mb-4" />
                <h3 className="font-heading text-xl font-semibold mb-3">{area.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {area.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Publications */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-gold font-medium mb-2 tracking-wide uppercase text-sm">
              Latest Research
            </p>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
              Recent Publications
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Explore our latest research papers, policy analyses, and legal scholarship.
            </p>
          </div>

          <div className="space-y-6 max-w-4xl mx-auto">
            {publications.map((pub, index) => (
              <div
                key={index}
                className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-all duration-300 animate-fade-in"
                style={{ animationDelay: `${index * 75}ms` }}
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-xs font-medium px-3 py-1 bg-accent/20 text-accent rounded-full">
                        {pub.category}
                      </span>
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {pub.date}
                      </span>
                    </div>
                    <h3 className="font-heading text-xl font-semibold mb-2 hover:text-accent transition-colors cursor-pointer">
                      {pub.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-2">By {pub.authors}</p>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {pub.abstract}
                    </p>
                  </div>
                  <Button variant="outline" size="sm" className="shrink-0">
                    <Download className="h-4 w-4 mr-2" />
                    Download PDF
                  </Button>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Button variant="default" size="lg">
              View All Publications
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Collaboration CTA */}
      <section className="py-20 bg-primary">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
              Partner With Our Research Center
            </h2>
            <p className="text-primary-foreground/80 mb-8 text-lg">
              We welcome collaboration with academic institutions, policy organizations, 
              and legal professionals interested in advancing legal knowledge.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="gold" size="lg" asChild>
                <Link to="/contact">
                  Discuss Partnership
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="heroOutline" size="lg">
                Subscribe to Updates
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Research;
