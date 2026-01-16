import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";
import { 
  Building2, Shield, Users, FileText, Home, Gavel, 
  Scale, Briefcase, Globe, Heart, ArrowRight 
} from "lucide-react";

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
      {/* Hero Section */}
      <section className="bg-primary py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl animate-fade-in">
            <p className="text-gold font-medium mb-4 tracking-wide uppercase text-sm">
              Practice Areas
            </p>
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
              Comprehensive Legal Services
            </h1>
            <p className="text-lg text-primary-foreground/90 leading-relaxed">
              Our diverse team of attorneys provides expert legal representation across 
              a wide range of practice areas, ensuring you receive specialized guidance 
              for your unique legal needs.
            </p>
          </div>
        </div>
      </section>

      {/* Practice Areas Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            {practiceAreas.map((area, index) => (
              <div
                key={index}
                className="group bg-card border border-border rounded-lg p-8 hover:shadow-lg transition-all duration-300 animate-fade-in"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="flex items-start gap-6">
                  <div className="shrink-0 p-4 bg-secondary rounded-lg group-hover:bg-accent/20 transition-colors">
                    <area.icon className="h-8 w-8 text-accent" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-heading text-2xl font-semibold mb-3 group-hover:text-accent transition-colors">
                      {area.title}
                    </h3>
                    <p className="text-muted-foreground mb-4 leading-relaxed">
                      {area.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {area.services.map((service, i) => (
                        <span
                          key={i}
                          className="text-xs font-medium px-3 py-1 bg-secondary rounded-full text-foreground"
                        >
                          {service}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <p className="text-gold font-medium mb-2 tracking-wide uppercase text-sm">
              Why Choose Us
            </p>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
              The Peoples Law Firm Difference
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center animate-fade-in">
              <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="font-heading text-2xl font-bold text-accent">1</span>
              </div>
              <h3 className="font-heading text-xl font-semibold mb-3">
                Personalized Approach
              </h3>
              <p className="text-muted-foreground">
                Every case receives individual attention with strategies tailored to 
                your specific circumstances and goals.
              </p>
            </div>
            <div className="text-center animate-fade-in" style={{ animationDelay: "150ms" }}>
              <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="font-heading text-2xl font-bold text-accent">2</span>
              </div>
              <h3 className="font-heading text-xl font-semibold mb-3">
                Research-Backed Strategy
              </h3>
              <p className="text-muted-foreground">
                Our integrated Research Center provides cutting-edge legal insights 
                that inform our litigation strategies.
              </p>
            </div>
            <div className="text-center animate-fade-in" style={{ animationDelay: "300ms" }}>
              <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="font-heading text-2xl font-bold text-accent">3</span>
              </div>
              <h3 className="font-heading text-xl font-semibold mb-3">
                Proven Track Record
              </h3>
              <p className="text-muted-foreground">
                Over 25 years of successful case outcomes and satisfied clients 
                across all practice areas.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
            Need Legal Assistance?
          </h2>
          <p className="text-primary-foreground/80 mb-8 max-w-2xl mx-auto text-lg">
            Schedule a free consultation to discuss your case with one of our 
            experienced attorneys.
          </p>
          <Button variant="gold" size="xl" asChild>
            <Link to="/contact">
              Get Free Consultation
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default PracticeAreas;
