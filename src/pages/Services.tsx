import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Pill, ShieldCheck, Heart, Upload, Truck, Stethoscope, ArrowRight } from "lucide-react";
import { blurIn } from "@/lib/animations";

const services = [
  { icon: Pill, title: "Prescription Medicines", desc: "We stock a comprehensive range of prescription medications. Our pharmacist carefully verifies every prescription before dispensing to ensure your safety.", note: "Valid prescription required" },
  { icon: ShieldCheck, title: "Over-the-Counter Medicines", desc: "Common medications for colds, allergies, pain relief, digestive issues, and more — all from trusted brands and manufacturers." },
  { icon: Heart, title: "Health & Wellness Products", desc: "Vitamins, supplements, first-aid supplies, personal care products, and wellness essentials for the whole family." },
  { icon: Upload, title: "Prescription Upload", desc: "Upload a photo of your prescription through our website or WhatsApp. We'll prepare your medicines and contact you for confirmation.", cta: { label: "Upload Prescription", path: "/prescription" } },
  { icon: Truck, title: "Home Delivery", desc: "Can't make it to the store? Request home delivery through WhatsApp or phone. Our team will deliver your medicines to your doorstep.", note: "Available within city limits" },
  { icon: Stethoscope, title: "Pharmacist Consultation", desc: "Our experienced pharmacists are available to answer your questions about medications, dosages, and potential interactions.", note: "Not a substitute for medical advice" },
];

const Services = () => (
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
          Our Services
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="text-primary-foreground/80 text-lg max-w-xl mx-auto"
        >
          Comprehensive pharmacy services designed around your health needs.
        </motion.p>
      </div>
    </section>

    <section className="py-20 bg-background overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 50, scale: 0.92 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ delay: i * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -8, scale: 1.02, transition: { duration: 0.25 } }}
              className="bg-card rounded-2xl p-7 shadow-card border border-border hover-glow flex flex-col cursor-default"
            >
              <motion.div
                whileHover={{ scale: 1.15, rotate: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center mb-5"
              >
                <s.icon className="w-6 h-6 text-primary" />
              </motion.div>
              <h3 className="font-heading font-semibold text-lg text-foreground mb-2">{s.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed flex-1">{s.desc}</p>
              {s.note && (
                <p className="text-xs text-primary font-medium mt-3 pt-3 border-t border-border">{s.note}</p>
              )}
              {s.cta && (
                <Link to={s.cta.path} className="inline-flex items-center gap-2 text-primary font-semibold text-sm mt-4 hover:gap-3 transition-all link-underline">
                  {s.cta.label} <ArrowRight className="w-4 h-4" />
                </Link>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Disclaimer */}
    <section className="py-12 bg-muted overflow-hidden">
      <motion.div {...blurIn} className="container mx-auto px-4 text-center max-w-2xl">
        <p className="text-muted-foreground text-sm leading-relaxed">
          <strong className="text-foreground">Important:</strong> Prescription medicines will only be provided after valid prescription verification. We do not provide medical advice or diagnosis. Always consult your physician before taking any medication.
        </p>
      </motion.div>
    </section>
  </div>
);

export default Services;
