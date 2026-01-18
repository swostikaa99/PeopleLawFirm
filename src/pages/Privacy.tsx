import Layout from "@/components/layout/Layout";
import {
  Shield,
  Lock,
  Eye,
  FileText,
  UserCheck,
  Database,
  AlertCircle,
  Mail,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const privacySections = [
  {
    icon: FileText,
    title: "Information We Collect",
    content: [
      "We collect information that you provide directly to us, including your name, email address, phone number, and details about your legal matter when you schedule a consultation or contact us.",
      "We may also automatically collect certain information about your device and how you interact with our website, including IP address, browser type, and pages visited.",
    ],
  },
  {
    icon: Database,
    title: "How We Use Your Information",
    content: [
      "To provide legal services and respond to your inquiries",
      "To communicate with you about your case or legal matters",
      "To improve our website and services",
      "To send you updates, newsletters, or marketing communications (with your consent)",
      "To comply with legal obligations and protect our rights",
    ],
  },
  {
    icon: Lock,
    title: "Data Security",
    content: [
      "We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.",
      "All sensitive data is encrypted during transmission using SSL/TLS technology.",
      "We regularly review and update our security practices to ensure the highest level of protection.",
    ],
  },
  {
    icon: Eye,
    title: "Information Sharing",
    content: [
      "We do not sell, trade, or rent your personal information to third parties.",
      "We may share information with trusted service providers who assist us in operating our website and conducting our business, subject to confidentiality agreements.",
      "We may disclose information when required by law or to protect our rights and safety.",
    ],
  },
  {
    icon: UserCheck,
    title: "Your Rights",
    content: [
      "You have the right to access, correct, or delete your personal information.",
      "You can opt-out of marketing communications at any time.",
      "You may request a copy of the personal data we hold about you.",
      "You have the right to object to processing of your personal information in certain circumstances.",
    ],
  },
  {
    icon: AlertCircle,
    title: "Cookies and Tracking",
    content: [
      "We use cookies and similar tracking technologies to enhance your browsing experience and analyze website traffic.",
      "You can control cookie preferences through your browser settings.",
      "Essential cookies are necessary for the website to function properly and cannot be disabled.",
    ],
  },
];

const PrivacySection = ({
  section,
  index,
}: {
  section: (typeof privacySections)[0];
  index: number;
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 },
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const Icon = section.icon;

  return (
    <div
      ref={sectionRef}
      className={`transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="bg-card border border-border rounded-lg p-8 hover:shadow-lg transition-shadow duration-300">
        <div className="flex items-start gap-4 mb-4">
          <div className="bg-accent/10 p-3 rounded-lg">
            <Icon className="h-6 w-6 text-accent" />
          </div>
          <h3 className="font-heading text-2xl font-bold text-foreground flex-1">
            {section.title}
          </h3>
        </div>
        <div className="space-y-3">
          {section.content.map((item, idx) => (
            <p
              key={idx}
              className="text-muted-foreground leading-relaxed pl-16"
            >
              {item}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
};

const Privacy = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative bg-primary py-20 md:py-28">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-primary/80" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center animate-fade-in">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gold/20 rounded-full mb-6">
              <Shield className="h-10 w-10 text-gold" />
            </div>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6">
              Privacy Policy
            </h1>
            <p className="text-lg text-primary-foreground/90 max-w-2xl mx-auto leading-relaxed">
              Your privacy is of utmost importance to us. This policy outlines
              how we collect, use, and protect your personal information.
            </p>
            <p className="text-sm text-primary-foreground/70 mt-4">
              Last Updated: January 18, 2026
            </p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-accent/10 border-l-4 border-accent p-6 rounded-r-lg animate-fade-in">
              <p className="text-foreground leading-relaxed">
                At{" "}
                <span className="font-semibold">
                  Peoples Law Firm & Research Center
                </span>
                , we are committed to protecting your privacy and ensuring the
                security of your personal information. This Privacy Policy
                explains our practices regarding the collection, use, and
                disclosure of information we receive through our website and
                services. By using our website, you consent to the practices
                described in this policy.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Privacy Sections */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-8">
            {privacySections.map((section, index) => (
              <PrivacySection key={index} section={section} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Data Retention */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-card border border-border rounded-lg p-8 animate-fade-in">
              <div className="flex items-start gap-4 mb-4">
                <div className="bg-accent/10 p-3 rounded-lg">
                  <Database className="h-6 w-6 text-accent" />
                </div>
                <div className="flex-1">
                  <h3 className="font-heading text-2xl font-bold text-foreground mb-4">
                    Data Retention
                  </h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    We retain your personal information only for as long as
                    necessary to fulfill the purposes outlined in this Privacy
                    Policy, unless a longer retention period is required or
                    permitted by law. When information is no longer needed, we
                    will securely delete or anonymize it.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    For active clients, we maintain records in accordance with
                    legal and professional obligations. After the completion of
                    legal services, we may retain certain information for a
                    period as required by applicable law or professional
                    standards.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Children's Privacy */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-primary/5 border border-primary/20 rounded-lg p-8 animate-fade-in">
              <h3 className="font-heading text-2xl font-bold text-foreground mb-4">
                Children's Privacy
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Our website is not intended for children under the age of 13. We
                do not knowingly collect personal information from children
                under 13. If you are a parent or guardian and believe that your
                child has provided us with personal information, please contact
                us immediately, and we will take steps to remove such
                information from our systems.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Changes to Policy */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-card border border-border rounded-lg p-8 animate-fade-in">
              <h3 className="font-heading text-2xl font-bold text-foreground mb-4">
                Changes to This Privacy Policy
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We may update this Privacy Policy from time to time to reflect
                changes in our practices or for other operational, legal, or
                regulatory reasons. We will notify you of any material changes
                by posting the updated policy on our website with a new "Last
                Updated" date.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We encourage you to review this Privacy Policy periodically to
                stay informed about how we protect your information. Your
                continued use of our website after any changes constitutes your
                acceptance of the updated policy.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-primary">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <Mail
              className="h-16 w-16 text-gold mx-auto mb-6 animate-bounce"
              style={{ animationDuration: "3s" }}
            />
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
              Questions About Our Privacy Policy?
            </h2>
            <p className="text-lg text-primary-foreground/90 mb-8 leading-relaxed">
              If you have any questions, concerns, or requests regarding this
              Privacy Policy or our data practices, please don't hesitate to
              contact us.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="gold" size="lg" asChild>
                <Link to="/contact">Contact Us</Link>
              </Button>
              <Button variant="heroOutline" size="lg" asChild>
                <Link to="/">Back to Home</Link>
              </Button>
            </div>
            <div className="mt-8 pt-8 border-t border-primary-foreground/20">
              <p className="text-sm text-primary-foreground/70">
                Email: privacy@peopleslawfirm.com | Phone: (977) 606-12345
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Privacy;
