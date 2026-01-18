import Layout from "@/components/layout/Layout";
import {
  FileText,
  Scale,
  AlertTriangle,
  UserX,
  Copyright,
  Shield,
  Gavel,
  Globe,
  Ban,
  Link2,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const termsSections = [
  {
    icon: FileText,
    title: "Acceptance of Terms",
    content: [
      "By accessing and using the Peoples Law Firm & Research Center website, you accept and agree to be bound by these Terms and Conditions. If you do not agree with any part of these terms, you should not use our website.",
      "These terms apply to all visitors, users, and others who access or use our services. Your continued use of the website constitutes acceptance of any updates or modifications to these terms.",
    ],
  },
  {
    icon: Globe,
    title: "Use of Website",
    content: [
      "You may use our website for lawful purposes only. You agree not to use the website in any way that violates applicable laws or regulations.",
      "You may not use our website to transmit or distribute viruses, malware, or any other harmful code.",
      "You agree not to attempt to gain unauthorized access to any portion of the website or any systems or networks connected to the website.",
      "We reserve the right to modify, suspend, or discontinue any aspect of our website at any time without notice.",
    ],
  },
  {
    icon: Scale,
    title: "No Attorney-Client Relationship",
    content: [
      "The information provided on this website is for general informational purposes only and does not constitute legal advice. Viewing our website or contacting us does not create an attorney-client relationship.",
      "An attorney-client relationship is established only through a formal written agreement signed by both parties. Do not send us confidential information until such a relationship has been established.",
      "You should not act or rely on any information on this website without seeking the advice of a qualified attorney regarding your specific legal matter.",
    ],
  },
  {
    icon: Copyright,
    title: "Intellectual Property",
    content: [
      "All content on this website, including text, graphics, logos, images, and software, is the property of Peoples Law Firm & Research Center or its content suppliers and is protected by copyright laws.",
      "You may not reproduce, distribute, modify, create derivative works of, publicly display, or exploit any content from this website without our prior written permission.",
      "The trademarks, service marks, and logos displayed on this website are registered and unregistered marks of Peoples Law Firm & Research Center. You may not use these marks without our express written consent.",
    ],
  },
  {
    icon: AlertTriangle,
    title: "Disclaimer of Warranties",
    content: [
      "This website and all information, content, materials, and services are provided 'as is' and 'as available' without warranties of any kind, either express or implied.",
      "We do not warrant that the website will be uninterrupted, error-free, or free from viruses or other harmful components.",
      "We make no representations or warranties regarding the accuracy, completeness, or reliability of any information on this website.",
      "Any reliance you place on information from this website is strictly at your own risk.",
    ],
  },
  {
    icon: Shield,
    title: "Limitation of Liability",
    content: [
      "To the fullest extent permitted by law, Peoples Law Firm & Research Center shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising out of your use of or inability to use this website.",
      "This includes damages for loss of profits, data, or other intangible losses, even if we have been advised of the possibility of such damages.",
      "Some jurisdictions do not allow the exclusion or limitation of liability for consequential or incidental damages, so the above limitation may not apply to you.",
    ],
  },
  {
    icon: Link2,
    title: "Third-Party Links",
    content: [
      "Our website may contain links to third-party websites for your convenience. We do not endorse or control these external sites and are not responsible for their content or practices.",
      "We encourage you to review the privacy policies and terms of service of any third-party websites you visit.",
      "Your interactions with third-party websites are solely between you and those third parties.",
    ],
  },
  {
    icon: Ban,
    title: "User Conduct",
    content: [
      "You agree not to engage in any conduct that restricts or inhibits anyone's use or enjoyment of the website.",
      "You may not post or transmit any unlawful, threatening, abusive, defamatory, or obscene information or material.",
      "You may not use the website to impersonate any person or entity, or falsely state or misrepresent your affiliation with any person or entity.",
      "We reserve the right to terminate or restrict your access to the website for any violation of these terms.",
    ],
  },
];

const TermsSection = ({
  section,
  index,
}: {
  section: (typeof termsSections)[0];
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
      <div className="bg-card border border-border rounded-lg p-8 hover:shadow-lg hover:border-accent/50 transition-all duration-300">
        <div className="flex items-start gap-4 mb-4">
          <div className="bg-accent/10 p-3 rounded-lg group-hover:bg-accent/20 transition-colors">
            <Icon className="h-6 w-6 text-accent" />
          </div>
          <h3 className="font-heading text-2xl font-bold text-foreground flex-1">
            {section.title}
          </h3>
        </div>
        <div className="space-y-3">
          {section.content.map((item, idx) => (
            <div key={idx} className="flex gap-3 pl-16">
              <span className="text-accent mt-1.5">•</span>
              <p className="text-muted-foreground leading-relaxed flex-1">
                {item}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const Terms = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative bg-primary py-20 md:py-28">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/90 to-accent/20" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center animate-fade-in">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gold/20 rounded-full mb-6 animate-pulse">
              <Gavel className="h-10 w-10 text-gold" />
            </div>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6">
              Terms & Conditions
            </h1>
            <p className="text-lg text-primary-foreground/90 max-w-2xl mx-auto leading-relaxed">
              Please read these terms and conditions carefully before using our
              website and services.
            </p>
            <p className="text-sm text-primary-foreground/70 mt-4">
              Last Updated: January 18, 2026
            </p>
          </div>
        </div>
      </section>

      {/* Important Notice */}
      <section className="py-12 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-accent/10 border-l-4 border-accent p-6 rounded-r-lg shadow-md animate-fade-in">
              <div className="flex items-start gap-4">
                <AlertTriangle className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-foreground text-lg mb-2">
                    Important Legal Notice
                  </h3>
                  <p className="text-foreground leading-relaxed">
                    These Terms and Conditions govern your use of the{" "}
                    <span className="font-semibold">
                      Peoples Law Firm & Research Center
                    </span>{" "}
                    website. By accessing or using our website, you acknowledge
                    that you have read, understood, and agree to be bound by
                    these terms. If you do not agree with these terms, please
                    discontinue use of our website immediately.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Terms Sections */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-8">
            {termsSections.map((section, index) => (
              <TermsSection key={index} section={section} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Governing Law */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-card border border-border rounded-lg p-8 animate-fade-in">
              <div className="flex items-start gap-4 mb-4">
                <div className="bg-accent/10 p-3 rounded-lg">
                  <Scale className="h-6 w-6 text-accent" />
                </div>
                <div className="flex-1">
                  <h3 className="font-heading text-2xl font-bold text-foreground mb-4">
                    Governing Law and Jurisdiction
                  </h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    These Terms and Conditions shall be governed by and
                    construed in accordance with the laws of the jurisdiction in
                    which Peoples Law Firm & Research Center operates, without
                    regard to its conflict of law provisions.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    Any disputes arising out of or relating to these terms or
                    your use of the website shall be subject to the exclusive
                    jurisdiction of the courts located in our primary place of
                    business. You consent to the personal jurisdiction of such
                    courts and waive any objection based on inconvenient forum.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Severability */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
            <div className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow animate-fade-in">
              <h3 className="font-heading text-xl font-bold text-foreground mb-3 flex items-center gap-2">
                <FileText className="h-5 w-5 text-accent" />
                Severability
              </h3>
              <p className="text-muted-foreground leading-relaxed text-sm">
                If any provision of these Terms and Conditions is found to be
                invalid or unenforceable, the remaining provisions shall remain
                in full force and effect. The invalid provision shall be
                modified to the minimum extent necessary to make it valid and
                enforceable.
              </p>
            </div>
            <div className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow animate-fade-in">
              <h3 className="font-heading text-xl font-bold text-foreground mb-3 flex items-center gap-2">
                <UserX className="h-5 w-5 text-accent" />
                Waiver
              </h3>
              <p className="text-muted-foreground leading-relaxed text-sm">
                Our failure to enforce any right or provision of these terms
                shall not constitute a waiver of such right or provision. No
                waiver of any term shall be deemed a further or continuing
                waiver of such term or any other term.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Changes to Terms */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-primary/5 border border-primary/20 rounded-lg p-8 animate-fade-in">
              <h3 className="font-heading text-2xl font-bold text-foreground mb-4">
                Changes to These Terms
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We reserve the right to modify or replace these Terms and
                Conditions at any time at our sole discretion. Material changes
                will be effective immediately upon posting to the website with
                an updated "Last Updated" date.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                It is your responsibility to review these terms periodically. By
                continuing to access or use our website after any modifications
                become effective, you agree to be bound by the revised terms. If
                you do not agree to the new terms, you must stop using the
                website.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-primary">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="relative inline-block mb-6">
              <Gavel
                className="h-16 w-16 text-gold mx-auto animate-bounce"
                style={{ animationDuration: "3s" }}
              />
              <div className="absolute -inset-4 bg-gold/20 rounded-full blur-xl animate-pulse" />
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
              Questions About These Terms?
            </h2>
            <p className="text-lg text-primary-foreground/90 mb-8 leading-relaxed">
              If you have any questions or concerns about our Terms and
              Conditions, please contact us. We're here to help clarify any
              aspect of our terms.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="gold" size="lg" asChild>
                <Link to="/contact">Contact Us</Link>
              </Button>
              <Button variant="heroOutline" size="lg" asChild>
                <Link to="/privacy">Privacy Policy</Link>
              </Button>
            </div>
            <div className="mt-8 pt-8 border-t border-primary-foreground/20">
              <p className="text-sm text-primary-foreground/70">
                Email: legal@peopleslawfirm.com | Phone: (555) 123-4567
              </p>
              <p className="text-xs text-primary-foreground/60 mt-2">
                © 2026 Peoples Law Firm & Research Center. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Terms;
