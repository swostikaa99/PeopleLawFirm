import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";
import { Mail, Linkedin, ArrowRight } from "lucide-react";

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
      {/* Hero Section */}
      <section className="bg-primary py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl animate-fade-in">
            <p className="text-gold font-medium mb-4 tracking-wide uppercase text-sm">
              Our Team
            </p>
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
              Meet Our Attorneys
            </h1>
            <p className="text-lg text-primary-foreground/90 leading-relaxed">
              Our team of experienced attorneys brings diverse expertise and a shared 
              commitment to excellence. Each member contributes unique skills that 
              strengthen our ability to serve clients across all practice areas.
            </p>
          </div>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {attorneys.map((attorney, index) => (
              <div
                key={index}
                className="group bg-card border border-border rounded-lg overflow-hidden hover:shadow-xl transition-all duration-300 animate-fade-in"
                style={{ animationDelay: `${index * 75}ms` }}
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={attorney.image}
                    alt={attorney.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-heading text-xl font-semibold mb-1 group-hover:text-accent transition-colors">
                    {attorney.name}
                  </h3>
                  <p className="text-accent font-medium text-sm mb-2">{attorney.title}</p>
                  <p className="text-muted-foreground text-sm mb-3">{attorney.specialty}</p>
                  <p className="text-muted-foreground text-xs mb-4">{attorney.education}</p>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    {attorney.bio}
                  </p>
                  <div className="flex gap-3">
                    <a
                      href="#"
                      className="p-2 bg-secondary rounded-md hover:bg-accent/20 transition-colors"
                      aria-label={`Email ${attorney.name}`}
                    >
                      <Mail className="h-4 w-4 text-foreground" />
                    </a>
                    <a
                      href="#"
                      className="p-2 bg-secondary rounded-md hover:bg-accent/20 transition-colors"
                      aria-label={`LinkedIn profile of ${attorney.name}`}
                    >
                      <Linkedin className="h-4 w-4 text-foreground" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Join Our Team */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-gold font-medium mb-2 tracking-wide uppercase text-sm">
              Careers
            </p>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-6">
              Join Our Team
            </h2>
            <p className="text-muted-foreground mb-8 text-lg">
              We're always looking for talented attorneys who share our commitment to 
              excellence and client service. Join a firm that values your growth and 
              supports your ambitions.
            </p>
            <Button variant="default" size="lg" asChild>
              <Link to="/contact">
                View Open Positions
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-heading text-3xl font-bold text-primary-foreground mb-6">
            Ready to Work With Our Team?
          </h2>
          <p className="text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
            Schedule a consultation to discuss your legal needs with one of our 
            experienced attorneys.
          </p>
          <Button variant="gold" size="xl" asChild>
            <Link to="/contact">
              Schedule Consultation
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default Team;
