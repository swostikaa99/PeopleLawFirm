import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";
import { Target, Eye, Heart, Award, Users, BookOpen, ArrowRight } from "lucide-react";

const values = [
  {
    icon: Target,
    title: "Integrity",
    description: "We uphold the highest ethical standards in all our dealings, ensuring trust and transparency with every client.",
  },
  {
    icon: Eye,
    title: "Excellence",
    description: "We strive for excellence in every case, combining meticulous preparation with innovative legal strategies.",
  },
  {
    icon: Heart,
    title: "Compassion",
    description: "We understand that legal matters often arise during life's most challenging moments. We're here with empathy.",
  },
  {
    icon: Award,
    title: "Dedication",
    description: "Our commitment to our clients goes beyond the courtroom. We're dedicated to achieving the best possible outcomes.",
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

const About = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-primary py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl animate-fade-in">
            <p className="text-gold font-medium mb-4 tracking-wide uppercase text-sm">
              About Us
            </p>
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
              Our Story of Excellence
            </h1>
            <p className="text-lg text-primary-foreground/90 leading-relaxed">
              For over two decades, Peoples Law Firm & Research Center has been at the 
              forefront of legal excellence, combining traditional advocacy with innovative research.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="animate-fade-in">
              <div className="bg-secondary p-8 rounded-lg h-full">
                <Target className="h-12 w-12 text-accent mb-6" />
                <h2 className="font-heading text-2xl font-bold text-foreground mb-4">
                  Our Mission
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  To provide exceptional legal representation that combines expertise, 
                  integrity, and personalized attention. We are committed to advancing 
                  justice while making high-quality legal services accessible to all who need them.
                </p>
              </div>
            </div>
            <div className="animate-fade-in" style={{ animationDelay: "150ms" }}>
              <div className="bg-primary p-8 rounded-lg h-full">
                <Eye className="h-12 w-12 text-gold mb-6" />
                <h2 className="font-heading text-2xl font-bold text-primary-foreground mb-4">
                  Our Vision
                </h2>
                <p className="text-primary-foreground/80 leading-relaxed">
                  To be the leading law firm that bridges the gap between legal practice 
                  and academic research, setting new standards for legal excellence and 
                  contributing to the evolution of law for the betterment of society.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-gold font-medium mb-2 tracking-wide uppercase text-sm">
              Our Foundation
            </p>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
              Core Values
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              These principles guide everything we do, from how we interact with clients 
              to how we approach each case.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-card p-6 rounded-lg shadow-sm animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <value.icon className="h-10 w-10 text-accent mb-4" />
                <h3 className="font-heading text-xl font-semibold mb-3">{value.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* History Timeline */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-gold font-medium mb-2 tracking-wide uppercase text-sm">
              Our Journey
            </p>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
              Milestones
            </h2>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <div
                  key={index}
                  className="flex gap-6 items-start animate-fade-in"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="shrink-0 w-20 text-right">
                    <span className="font-heading text-2xl font-bold text-accent">
                      {milestone.year}
                    </span>
                  </div>
                  <div className="relative pb-8 pl-8 border-l-2 border-border">
                    <div className="absolute -left-2 top-1 w-4 h-4 rounded-full bg-accent" />
                    <h3 className="font-heading text-xl font-semibold mb-2">
                      {milestone.title}
                    </h3>
                    <p className="text-muted-foreground">{milestone.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Research Center Intro */}
      <section className="py-20 bg-primary">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <BookOpen className="h-16 w-16 text-gold mb-6" />
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
                The Research Center
              </h2>
              <p className="text-primary-foreground/90 mb-6 leading-relaxed">
                What sets us apart is our integrated Research Center, where legal scholars 
                and practitioners collaborate to analyze emerging legal trends, contribute 
                to academic discourse, and develop innovative legal strategies.
              </p>
              <p className="text-primary-foreground/80 mb-8 leading-relaxed">
                Our research informs our practice, ensuring our clients benefit from 
                cutting-edge legal insights and forward-thinking approaches.
              </p>
              <Button variant="gold" size="lg" asChild>
                <Link to="/research">
                  Explore Our Research
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-primary-foreground/10 p-6 rounded-lg">
                <p className="font-heading text-4xl font-bold text-gold mb-2">150+</p>
                <p className="text-primary-foreground/80">Published Papers</p>
              </div>
              <div className="bg-primary-foreground/10 p-6 rounded-lg">
                <p className="font-heading text-4xl font-bold text-gold mb-2">50+</p>
                <p className="text-primary-foreground/80">Research Partners</p>
              </div>
              <div className="bg-primary-foreground/10 p-6 rounded-lg">
                <p className="font-heading text-4xl font-bold text-gold mb-2">20+</p>
                <p className="text-primary-foreground/80">Years of Research</p>
              </div>
              <div className="bg-primary-foreground/10 p-6 rounded-lg">
                <p className="font-heading text-4xl font-bold text-gold mb-2">30+</p>
                <p className="text-primary-foreground/80">Case Studies</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-heading text-3xl font-bold text-foreground mb-6">
            Join Our Legacy of Excellence
          </h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Whether you need legal representation or want to collaborate with our research team, 
            we're here to help.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="gold" size="lg" asChild>
              <Link to="/contact">Contact Us Today</Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link to="/team">Meet Our Team</Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
