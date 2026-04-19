import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, MessageCircle, Send } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { PHONE_NUMBER, PHONE_DISPLAY, WHATSAPP_NUMBER, EMAIL, ADDRESS, HOURS_WEEKDAY, HOURS_WEEKEND, GOOGLE_MAPS_EMBED_URL } from "@/config/contact";
import { fadeInLeft, fadeInRight, blurIn } from "@/lib/animations";

const contactInfo = [
  { icon: MapPin, label: "Address", value: ADDRESS },
  { icon: Phone, label: "Phone", value: PHONE_DISPLAY, href: `tel:+91${PHONE_NUMBER}` },
  { icon: Mail, label: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
  { icon: Clock, label: "Opening Hours", value: `${HOURS_WEEKDAY} | ${HOURS_WEEKEND}` },
];

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="page-enter">
      <section className="bg-gradient-hero py-20 md:py-28 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-32 -right-32 w-80 h-80 rounded-full bg-primary-foreground/5 animate-morph" />
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 30, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.8 }}
            className="font-heading text-4xl md:text-5xl font-bold text-primary-foreground mb-4"
          >
            Contact Us
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="text-primary-foreground/80 text-lg max-w-xl mx-auto"
          >
            We'd love to hear from you. Reach out via phone, WhatsApp, or visit our store.
          </motion.p>
        </div>
      </section>

      <section className="py-20 bg-background overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {/* Contact Info */}
            <motion.div {...fadeInLeft}>
              <h2 className="font-heading text-2xl font-bold text-foreground mb-6">Get in Touch</h2>
              <div className="space-y-5 mb-8">
                {contactInfo.map((c, i) => (
                  <motion.div
                    key={c.label}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="flex items-start gap-4 group"
                  >
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center shrink-0"
                    >
                      <c.icon className="w-5 h-5 text-primary" />
                    </motion.div>
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wider mb-0.5">{c.label}</p>
                      {c.href ? (
                        <a href={c.href} className="text-foreground font-medium text-sm hover:text-primary transition-colors link-underline">{c.value}</a>
                      ) : (
                        <p className="text-foreground font-medium text-sm">{c.value}</p>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-5 py-3 rounded-xl font-semibold text-sm hover:opacity-90 transition-opacity icon-bounce"
              >
                <MessageCircle className="w-4 h-4" />
                Chat on WhatsApp
              </motion.a>
            </motion.div>

            {/* Contact Form */}
            <motion.div {...fadeInRight}>
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: "spring", stiffness: 200 }}
                  className="bg-card rounded-2xl p-10 shadow-card border border-border text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: "spring", stiffness: 300 }}
                    className="w-14 h-14 rounded-full bg-secondary flex items-center justify-center mx-auto mb-4"
                  >
                    <Send className="w-7 h-7 text-primary" />
                  </motion.div>
                  <h3 className="font-heading text-xl font-bold text-foreground mb-2">Message Sent!</h3>
                  <p className="text-muted-foreground text-sm">We'll get back to you as soon as possible.</p>
                  <button onClick={() => { setSubmitted(false); setFormData({ name: "", email: "", phone: "", message: "" }); }} className="text-primary font-semibold text-sm mt-4 hover:underline">
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="bg-card rounded-2xl p-8 shadow-card border border-border space-y-4">
                  <h3 className="font-heading text-xl font-bold text-foreground mb-2">Send a Message</h3>
                  {[
                    { label: "Name *", type: "text", key: "name", placeholder: "Your name", required: true },
                    { label: "Email *", type: "email", key: "email", placeholder: "your@email.com", required: true },
                    { label: "Phone", type: "tel", key: "phone", placeholder: "Your phone (optional)" },
                  ].map((field, i) => (
                    <motion.div
                      key={field.key}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 + i * 0.08 }}
                    >
                      <label className="block text-sm font-medium text-foreground mb-1.5">{field.label}</label>
                      <input
                        type={field.type}
                        required={field.required}
                        maxLength={field.type === "email" ? 255 : 100}
                        value={formData[field.key as keyof typeof formData]}
                        onChange={(e) => setFormData({ ...formData, [field.key]: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring/30 transition-shadow"
                        placeholder={field.placeholder}
                      />
                    </motion.div>
                  ))}
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.34 }}
                  >
                    <label className="block text-sm font-medium text-foreground mb-1.5">Message *</label>
                    <textarea required maxLength={1000} value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} rows={4} className="w-full px-4 py-3 rounded-xl border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring/30 resize-none transition-shadow" placeholder="How can we help?" />
                  </motion.div>
                  <motion.button
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full bg-primary text-primary-foreground py-3.5 rounded-xl font-semibold hover:opacity-90 transition-opacity"
                  >
                    Send Message
                  </motion.button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="pb-20 bg-background overflow-hidden">
        <div className="container mx-auto px-4 max-w-5xl">
          <SectionHeading badge="Location" title="Find Us on the Map" />
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-2xl overflow-hidden shadow-card border border-border h-80 hover-lift"
          >
            <iframe
              title="Shuttaria Medical Location"
              src={GOOGLE_MAPS_EMBED_URL}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
