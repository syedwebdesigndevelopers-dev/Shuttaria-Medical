import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { Phone, MessageCircle, ShieldCheck, Award, Truck, Clock, Star, Upload, ArrowRight, Sparkles } from "lucide-react";
import { useRef } from "react";
import heroVideo from "@/assets/hero-video.mp4";
import SectionHeading from "@/components/SectionHeading";
import { PHONE_NUMBER, WHATSAPP_NUMBER, GOOGLE_MAPS_EMBED_URL } from "@/config/contact";
import { fadeInUp, fadeInLeft, fadeInRight, scaleIn, blurIn } from "@/lib/animations";

const highlights = [
  { icon: ShieldCheck, title: "Certified Medicines", desc: "100% genuine medicines from licensed distributors" },
  { icon: Award, title: "Expert Pharmacists", desc: "Qualified professionals with years of experience" },
  { icon: Truck, title: "Home Delivery", desc: "Convenient delivery to your doorstep on request" },
  { icon: Clock, title: "Quick Service", desc: "Fast prescription processing and dispensing" },
];

const services = [
  { title: "Prescription Medicines", desc: "Full range of prescription drugs with pharmacist verification" },
  { title: "OTC Medicines", desc: "Over-the-counter medications for common ailments" },
  { title: "Health Products", desc: "Vitamins, supplements, and wellness essentials" },
  { title: "Prescription Upload", desc: "Upload your prescription and we'll prepare your order" },
];

const testimonials = [
  { name: "Sarah M.", text: "Shuttaria Medical has been our family pharmacy for 5 years. Always reliable and caring.", rating: 5 },
  { name: "Raj P.", text: "The home delivery service is a lifesaver. Genuine medicines every time.", rating: 5 },
  { name: "Emily C.", text: "The pharmacist always takes time to explain my medications. Truly professional.", rating: 5 },
];

const Index = () => {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [0.2, 0]);

  return (
    <div className="page-enter">
      {/* Hero */}
      <section ref={heroRef} className="relative overflow-hidden bg-gradient-hero min-h-[85vh] flex items-center">
        {/* Animated background shapes */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-primary-foreground/5 animate-morph" />
          <div className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full bg-primary-foreground/5 animate-morph" style={{ animationDelay: "4s" }} />
          <div className="absolute top-1/3 right-1/4 w-32 h-32 rounded-full bg-primary-foreground/3 animate-float-slow" style={{ animationDelay: "2s" }} />
        </div>
        <motion.div className="absolute inset-0" style={{ scale: heroScale, opacity: heroOpacity }}>
          <video
            src={heroVideo}
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
          />
        </motion.div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl">
            <motion.span
              initial={{ opacity: 0, y: 20, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 bg-primary-foreground/10 backdrop-blur-sm text-primary-foreground text-sm font-medium px-4 py-1.5 rounded-full mb-6 border border-primary-foreground/20"
            >
              <Sparkles className="w-4 h-4" />
              Your Trusted Neighborhood Pharmacy
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 30, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ delay: 0.15, duration: 0.8 }}
              className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6"
            >
              Quality Healthcare,{" "}
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.8 }}
                transition={{ delay: 0.5, duration: 0.8 }}
              >
                Right in Your Neighborhood
              </motion.span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="text-primary-foreground/80 text-lg md:text-xl mb-8 leading-relaxed"
            >
              Trusted medicines, expert pharmacists, and personalized care. We're here to serve your health needs with integrity and compassion.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.7 }}
              className="flex flex-wrap gap-4"
            >
              <a
                href={`tel:+91${PHONE_NUMBER}`}
                className="inline-flex items-center gap-2 bg-primary-foreground text-foreground px-6 py-3.5 rounded-xl font-semibold text-base hover-magnetic shadow-elevated pulse-ring"
              >
                <Phone className="w-5 h-5" />
                Call Us Now
              </a>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border-2 border-primary-foreground/30 text-primary-foreground px-6 py-3.5 rounded-xl font-semibold text-base hover:bg-primary-foreground/10 hover-magnetic"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp
              </a>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-6 h-10 rounded-full border-2 border-primary-foreground/30 flex justify-center pt-2"
          >
            <motion.div className="w-1.5 h-1.5 rounded-full bg-primary-foreground/60" />
          </motion.div>
        </motion.div>
      </section>

      {/* Highlights */}
      <section className="py-20 bg-background overflow-hidden">
        <div className="container mx-auto px-4">
          <SectionHeading badge="Why Choose Us" title="Trusted by Thousands of Families" description="We combine quality medicines with compassionate service to keep your family healthy." />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 50, rotateX: 15 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className="bg-card rounded-2xl p-6 shadow-card hover-glow border border-border group cursor-default"
              >
                <motion.div
                  whileHover={{ scale: 1.15, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center mb-4"
                >
                  <item.icon className="w-6 h-6 text-primary" />
                </motion.div>
                <h3 className="font-heading font-semibold text-lg text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-gradient-accent overflow-hidden">
        <div className="container mx-auto px-4">
          <SectionHeading badge="Our Services" title="Comprehensive Pharmacy Services" description="From prescription medicines to health products, we've got you covered." />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {services.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40, scale: 0.95 }}
                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ scale: 1.02, x: 5, transition: { duration: 0.2 } }}
                className="bg-card rounded-2xl p-6 shadow-card border border-border flex items-start gap-4 group cursor-default"
              >
                <motion.div
                  whileHover={{ scale: 2 }}
                  className="w-2 h-2 rounded-full bg-primary mt-2.5 shrink-0 transition-all duration-300"
                />
                <div>
                  <h3 className="font-heading font-semibold text-foreground mb-1">{s.title}</h3>
                  <p className="text-muted-foreground text-sm">{s.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
          <motion.div {...fadeInUp} className="text-center mt-10">
            <Link to="/services" className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all link-underline">
              View All Services <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Upload CTA */}
      <section className="py-20 bg-background overflow-hidden">
        <div className="container mx-auto px-4">
          <motion.div
            {...scaleIn}
            className="bg-gradient-hero rounded-3xl p-8 md:p-14 flex flex-col md:flex-row items-center gap-8 overflow-hidden relative"
            style={{ backgroundSize: "200% 200%" }}
          >
            {/* Animated decorative blobs */}
            <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full bg-primary-foreground/5 animate-morph" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 rounded-full bg-primary-foreground/5 animate-morph" style={{ animationDelay: "4s" }} />
            <div className="absolute top-1/2 right-1/3 w-20 h-20 rounded-full bg-primary-foreground/3 animate-float" style={{ animationDelay: "2s" }} />
            <div className="flex-1 relative z-10">
              <motion.h2
                {...blurIn}
                className="font-heading text-3xl md:text-4xl font-bold text-primary-foreground mb-4"
              >
                Upload Your Prescription
              </motion.h2>
              <motion.p
                {...fadeInUp}
                className="text-primary-foreground/80 text-lg mb-6"
              >
                Simply upload a photo of your prescription. Our pharmacist will review it and contact you to confirm your order.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                <Link
                  to="/prescription"
                  className="inline-flex items-center gap-2 bg-primary-foreground text-foreground px-6 py-3.5 rounded-xl font-semibold hover-magnetic hover:gap-3"
                >
                  <Upload className="w-5 h-5" />
                  Upload Now
                </Link>
              </motion.div>
            </div>
            <motion.div
              animate={{
                y: [0, -12, 0],
                rotate: [0, 2, -2, 0],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="w-48 h-48 rounded-2xl bg-primary-foreground/10 flex items-center justify-center relative z-10"
            >
              <Upload className="w-16 h-16 text-primary-foreground/60" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-muted overflow-hidden">
        <div className="container mx-auto px-4">
          <SectionHeading badge="Testimonials" title="What Our Customers Say" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.15, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                className="bg-card rounded-2xl p-6 shadow-card border border-border group cursor-default"
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <motion.div
                      key={j}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.15 + j * 0.08, type: "spring", stiffness: 300 }}
                    >
                      <Star className="w-4 h-4 fill-primary text-primary" />
                    </motion.div>
                  ))}
                </div>
                <p className="text-foreground text-sm leading-relaxed mb-4 italic">"{t.text}"</p>
                <p className="font-heading font-semibold text-sm text-foreground">{t.name}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Preview */}
      <section className="py-20 bg-background overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
            <motion.div {...fadeInLeft}>
              <SectionHeading badge="Visit Us" title="Find Our Store" centered={false} />
              <div className="space-y-4 text-muted-foreground">
                <p className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                  Mon - Sat: 8 AM - 10 PM &nbsp;|&nbsp; Sun: 9 AM - 6 PM
                </p>
                <p>Near, Arbon Ki Masjid Rd</p>
              </div>
              <div className="flex gap-4 mt-6">
                <a href={`tel:+91${PHONE_NUMBER}`} className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-5 py-3 rounded-xl font-semibold text-sm hover-magnetic icon-bounce">
                  <Phone className="w-4 h-4" /> Call Us
                </a>
                <Link to="/contact" className="inline-flex items-center gap-2 border-2 border-border text-foreground px-5 py-3 rounded-xl font-semibold text-sm hover:bg-muted hover-magnetic">
                  Get Directions
                </Link>
              </div>
            </motion.div>
            <motion.div {...fadeInRight} className="rounded-2xl overflow-hidden shadow-card border border-border h-72 hover-lift">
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
        </div>
      </section>
    </div>
  );
};

export default Index;
