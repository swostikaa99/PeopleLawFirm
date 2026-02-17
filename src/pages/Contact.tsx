import { useState } from "react";
import { motion } from "framer-motion";

import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle, HelpCircle } from "lucide-react";
import { toast } from "sonner";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const contactInfo = [
  {
    icon: MapPin,
    title: "Address",
    content: "123 Legal Avenue, Suite 500\nNew York, NY 10001",
  },
  {
    icon: Phone,
    title: "Phone",
    content: "(123) 456-7890\n(123) 456-7891 (Fax)",
  },
  {
    icon: Mail,
    title: "Email",
    content: "info@peopleslawfirm.com\nresearch@peopleslawfirm.com",
  },
  {
    icon: Clock,
    title: "Office Hours",
    content: "Monday - Friday: 9:00 AM - 6:00 PM\nSaturday: By Appointment",
  },
];

const practiceAreas = [
  "Corporate Law",
  "Criminal Defense",
  "Family Law",
  "Civil Litigation",
  "Real Estate Law",
  "Employment Law",
  "Personal Injury",
  "Intellectual Property",
  "Immigration Law",
  "Estate Planning",
  "Other",
];

const faqData = [
  {
    question: "Do you offer free initial consultations?",
    answer: "Yes, we offer a complimentary 30-minute initial consultation for all new clients to discuss their legal needs and determine how we can assist."
  },
  {
    question: "What should I bring to my first meeting?",
    answer: "Please bring any relevant documents related to your case, including contracts, correspondence, court notices, and a valid ID. A written summary of events is also helpful."
  },
  {
    question: "How does your billing structure work?",
    answer: "We offer various billing arrangements depending on the case type, including hourly rates, flat fees, and contingency fees for personal injury cases. We will clearly explain all costs upfront."
  },
  {
    question: "Can you represent clients outside of Kathmandu?",
    answer: "Yes, our firm represents clients throughout Nepal. We can handle many matters remotely or arrange for travel as necessary for court appearances."
  }
];

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    practiceArea: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSubmitted(true);
    toast.success("Your message has been sent successfully!");
  };

  return (
    <Layout>
      {/* Hero Section - Premium Redesign */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
        {/* Background Image with Parallax Effect */}
        <div className="absolute inset-0 z-0">
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: "url('https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop')", // Modern Office/Handshake
              backgroundAttachment: "fixed"
            }}
          />
          <div className="absolute inset-0 bg-primary/90" />
          <div className="absolute inset-0 bg-gradient-to-br from-background/80 via-primary/50 to-transparent" />
        </div>

        {/* Decorative Elements */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-gold/10 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center">
          <div className="max-w-4xl mx-auto">
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-gold font-medium mb-6 tracking-[0.2em] uppercase text-sm"
            >
              Contact Us
            </motion.p>
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-8 leading-tight"
            >
              Let's Discuss Your <br />
              <span className="bg-gradient-to-r from-accent via-gold to-accent bg-clip-text text-transparent">
                Legal Needs
              </span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-xl text-white/80 leading-relaxed max-w-2xl mx-auto"
            >
              Ready to take the next step? Contact us for a free consultation 
              and let our experienced team guide you through your legal journey.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Contact Info & Form Section */}
      <section className="py-24 bg-background relative z-10 -mt-20">
        <div className="container mx-auto px-4">
          
          {/* Contact Information Cards */}
          <div className="grid md:grid-cols-2 gap-6 mb-20 relative z-20">
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="group"
              >
                <div className="h-full bg-card/50 backdrop-blur-xl border border-white/10 dark:border-white/5 p-8 rounded-2xl shadow-xl hover:shadow-2xl hover:shadow-accent/10 hover:-translate-y-2 transition-all duration-300 relative overflow-hidden">
                  {/* Animated Colored Top Line */}
                  <div className="absolute top-0 left-0 right-0 h-1 z-20 overflow-hidden rounded-t-2xl">
                    <motion.div
                      animate={{
                        x: ["-50%", "0%"],
                      }}
                      transition={{
                        repeat: Infinity,
                        duration: 3,
                        ease: "linear",
                      }}
                      className="w-[200%] h-full bg-gradient-to-r from-yellow-400 via-blue-600 via-black to-yellow-400 bg-[length:50%_100%]"
                    />
                  </div>

                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-accent/20 to-transparent flex items-center justify-center mb-6 border border-accent/20 group-hover:scale-110 transition-transform duration-300 relative z-10">
                    <info.icon className="h-6 w-6 text-accent" />
                  </div>
                  
                  <h3 className="font-heading text-xl font-bold text-foreground mb-3 group-hover:text-accent transition-colors">
                    {info.title}
                  </h3>
                  <p className="text-muted-foreground whitespace-pre-line leading-relaxed">
                    {info.content}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-12">
            {/* Map Placeholder - Styled */}
            <div className="lg:col-span-1 space-y-8">
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="h-full min-h-[400px] bg-secondary/50 rounded-2xl border border-border/50 flex flex-col items-center justify-center text-center p-8 relative overflow-hidden group"
              >
                {/* Animated Colored Top Line */}
                <div className="absolute top-0 left-0 right-0 h-1 z-20 overflow-hidden rounded-t-2xl">
                  <motion.div
                    animate={{
                      x: ["-50%", "0%"],
                    }}
                    transition={{
                      repeat: Infinity,
                      duration: 3,
                      ease: "linear",
                    }}
                    className="w-[200%] h-full bg-gradient-to-r from-yellow-400 via-blue-600 via-black to-yellow-400 bg-[length:50%_100%]"
                  />
                </div>

                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1774&auto=format&fit=crop')] bg-cover bg-center opacity-20 transition-opacity duration-500 group-hover:opacity-30" />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                
                <div className="relative z-10 bg-background/80 backdrop-blur-sm p-6 rounded-full mb-6 border border-border">
                  <MapPin className="h-10 w-10 text-accent animate-bounce" />
                </div>
                
                <h3 className="relative z-10 font-heading text-2xl font-bold mb-2">Visit Our Office</h3>
                <p className="relative z-10 text-muted-foreground max-w-xs mb-8">
                  Located in the heart of the financial district, easily accessible by public transport.
                </p>
                
                <Button variant="outline" className="relative z-10">
                  Get Directions
                </Button>
              </motion.div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <motion.div 
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-card border border-border/50 rounded-2xl p-8 md:p-10 shadow-lg relative overflow-hidden"
              >
                {/* Animated Colored Top Line */}
                <div className="absolute top-0 left-0 right-0 h-1 z-20 overflow-hidden rounded-t-2xl">
                  <motion.div
                    animate={{
                      x: ["-50%", "0%"],
                    }}
                    transition={{
                      repeat: Infinity,
                      duration: 3,
                      ease: "linear",
                    }}
                    className="w-[200%] h-full bg-gradient-to-r from-yellow-400 via-blue-600 via-black to-yellow-400 bg-[length:50%_100%]"
                  />
                </div>

                {/* Decorative background gradient */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
                
                <h2 className="font-heading text-3xl font-bold text-foreground mb-2 relative z-10">
                  Free Consultation Request
                </h2>
                <p className="text-muted-foreground mb-8 relative z-10">
                  Fill out the form below and we'll get back to you within 24 hours.
                </p>

                {isSubmitted ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-16"
                  >
                    <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle className="h-10 w-10 text-green-500" />
                    </div>
                    <h3 className="font-heading text-2xl font-bold text-foreground mb-2">
                      Message Sent Successfully!
                    </h3>
                    <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                      Thank you for reaching out. One of our attorneys will review your information and contact you shortly.
                    </p>
                    <Button
                      variant="outline"
                      onClick={() => setIsSubmitted(false)}
                      className="min-w-[200px]"
                    >
                      Send Another Message
                    </Button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="name" className="text-foreground/80">Full Name *</Label>
                        <Input
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="John Doe"
                          required
                          className="bg-background/50 border-input/50 focus:border-accent focus:ring-accent/20 transition-all duration-300 h-12"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email" className="text-foreground/80">Email Address *</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="john@example.com"
                          required
                          className="bg-background/50 border-input/50 focus:border-accent focus:ring-accent/20 transition-all duration-300 h-12"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="phone" className="text-foreground/80">Phone Number</Label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="(123) 456-7890"
                          className="bg-background/50 border-input/50 focus:border-accent focus:ring-accent/20 transition-all duration-300 h-12"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="practiceArea" className="text-foreground/80">Practice Area *</Label>
                        <div className="relative">
                          <select
                            id="practiceArea"
                            name="practiceArea"
                            value={formData.practiceArea}
                            onChange={handleChange}
                            required
                            className="w-full h-12 px-3 rounded-md border border-input/50 bg-background/50 text-sm focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all duration-300 appearance-none"
                          >
                            <option value="">Select a practice area</option>
                            {practiceAreas.map((area) => (
                              <option key={area} value={area}>
                                {area}
                              </option>
                            ))}
                          </select>
                          <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-muted-foreground">
                            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <path d="M2.5 4.5L6 8L9.5 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message" className="text-foreground/80">How Can We Help? *</Label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Please describe your legal matter..."
                        rows={6}
                        required
                        className="bg-background/50 border-input/50 focus:border-accent focus:ring-accent/20 transition-all duration-300 resize-none"
                      />
                    </div>

                    <p className="text-xs text-muted-foreground flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent inline-block" />
                      We respect your privacy. All information is kept strictly confidential.
                    </p>

                    <Button
                      type="submit"
                      variant="gold"
                      size="lg"
                      disabled={isSubmitting}
                      className="w-full md:w-auto min-w-[180px] shadow-lg hover:shadow-gold/25"
                    >
                      {isSubmitting ? (
                        "Sending..."
                      ) : (
                        <>
                          Send Message
                          <Send className="ml-2 h-4 w-4" />
                        </>
                      )}
                    </Button>
                  </form>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-background relative z-10">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <p className="text-gold font-medium mb-3 tracking-[0.2em] uppercase text-sm">
                Common Questions
              </p>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground">
                Frequently Asked Questions
              </h2>
            </div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-2xl p-6 md:p-8"
            >
              <Accordion type="single" collapsible className="w-full">
                {faqData.map((faq, index) => (
                  <AccordionItem key={index} value={`item-${index}`} className="border-b-border/50">
                    <AccordionTrigger className="text-lg font-heading font-medium hover:text-accent transition-colors text-left">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground leading-relaxed">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Emergency Contact - Premium Redesign */}
      <section className="py-20 bg-secondary relative overflow-hidden border-t border-border/50">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5" />
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-accent/5 to-transparent" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="bg-card/30 backdrop-blur-sm border border-accent/20 rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 max-w-5xl mx-auto shadow-2xl">
            <div className="flex items-start gap-6">
              <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center shrink-0 animate-pulse">
                <Phone className="h-8 w-8 text-red-500" />
              </div>
              <div>
                <h3 className="font-heading text-2xl font-bold text-foreground mb-2">
                  Need Immediate Legal Assistance?
                </h3>
                <p className="text-muted-foreground text-lg mb-4">
                  For urgent matters requiring immediate attention, our emergency line is available 24/7.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 rounded-full bg-background border border-border text-xs font-semibold text-muted-foreground">
                    Criminal Defense
                  </span>
                  <span className="px-3 py-1 rounded-full bg-background border border-border text-xs font-semibold text-muted-foreground">
                    Arrest
                  </span>
                  <span className="px-3 py-1 rounded-full bg-background border border-border text-xs font-semibold text-muted-foreground">
                    Emergency Injunctions
                  </span>
                </div>
              </div>
            </div>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <a href="tel:+977-9876423199">
                <Button variant="gold" size="xl" className="shadow-xl whitespace-nowrap">
                  <Phone className="mr-2 h-5 w-5" />
                  (977) 98764-23199
                </Button>
              </a>
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
