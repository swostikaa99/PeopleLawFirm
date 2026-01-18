import { Link } from "react-router-dom";
import { Scale, Phone, Mail, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gold rounded-lg">
                <Scale className="h-6 w-6 text-accent-foreground" />
              </div>
              <div>
                <h3 className="font-heading text-lg font-semibold">
                  Peoples Law Firm
                </h3>
                <p className="text-sm text-primary-foreground/70">
                  & Research Center
                </p>
              </div>
            </div>
            <p className="text-sm text-primary-foreground/80 leading-relaxed">
              Dedicated to providing exceptional legal services with integrity,
              expertise, and a commitment to justice for all.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg font-semibold mb-4">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[
                "About Us",
                "Practice Areas",
                "Our Team",
                "Research Center",
                "Contact",
              ].map((item) => (
                <li key={item}>
                  <Link
                    to={`/${item.toLowerCase().replace(" ", "-")}`}
                    className="text-sm text-primary-foreground/80 hover:text-gold transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Practice Areas */}
          <div>
            <h4 className="font-heading text-lg font-semibold mb-4">
              Practice Areas
            </h4>
            <ul className="space-y-3">
              {[
                "Corporate Law",
                "Civil Litigation",
                "Criminal Defense",
                "Family Law",
                "Real Estate",
              ].map((item) => (
                <li key={item}>
                  <Link
                    to="/practice-areas"
                    className="text-sm text-primary-foreground/80 hover:text-gold transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading text-lg font-semibold mb-4">
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-gold shrink-0 mt-0.5" />
                <span className="text-sm text-primary-foreground/80">
                  123 Legal Avenue, Suite 500
                  <br />
                  New York, NY 10001
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-gold shrink-0" />
                <a
                  href="tel:+1234567890"
                  className="text-sm text-primary-foreground/80 hover:text-gold transition-colors"
                >
                  (123) 456-7890
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-gold shrink-0" />
                <a
                  href="mailto:info@peopleslawfirm.com"
                  className="text-sm text-primary-foreground/80 hover:text-gold transition-colors"
                >
                  info@peopleslawfirm.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-primary-foreground/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-primary-foreground/60">
              © {new Date().getFullYear()} Peoples Law Firm & Research Center.
              All rights reserved. | Powered by
              <a
                href="https://anoopinnovations.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="ml-1 text-gold hover:underline"
              >
                {" "}
                Anoop Innovations
              </a>
            </p>
            <div className="flex gap-6">
              <Link
                to="/privacy"
                className="text-sm text-primary-foreground/60 hover:text-gold transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                to="/terms"
                className="text-sm text-primary-foreground/60 hover:text-gold transition-colors"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
