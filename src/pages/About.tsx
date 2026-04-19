import { motion } from "framer-motion";
import { Heart, Shield, Users, Award } from "lucide-react";
import pharmacistImage from "@/assets/pharmacist.jpg";
import SectionHeading from "@/components/SectionHeading";
import { fadeInUp, fadeInLeft, fadeInRight, blurIn, scaleIn } from "@/lib/animations";

const values = [
  { icon: Heart, title: "Compassionate Care", desc: "We treat every customer like family, going the extra mile to ensure their health and well-being." },
  { icon: Shield, title: "Trust & Safety", desc: "Only genuine, licensed medicines from verified distributors. Your safety is our top priority." },
  { icon: Users, title: "Community First", desc: "We're deeply rooted in our community, serving neighbors with personalized attention." },
  { icon: Award, title: "Professional Excellence", desc: "Our certified pharmacists stay updated with the latest in pharmaceutical care." },
];

const milestones = [
  { year: "2005", text: "Founded with a mission to provide affordable, quality healthcare" },
  { year: "2010", text: "Expanded to serve 5,000+ families in the community" },
  { year: "2018", text: "Introduced home delivery and digital prescription uploads" },
  { year: "2024", text: "Recognized as a trusted pharmacy by the local health board" },
];

const About = () => (
  <div className="page-enter">
    {/* Hero */}
    <section className="bg-gradient-hero py-20 md:py-28 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-32 -right-32 w-80 h-80 rounded-full bg-primary-foreground/5 animate-morph" />
        <div className="absolute -bottom-20 -left-20 w-60 h-60 rounded-full bg-primary-foreground/5 animate-morph" style={{ animationDelay: "4s" }} />
      </div>
      <div className="container mx-auto px-4 text-center relative z-10">
        <motion.h1
          initial={{ opacity: 0, y: 30, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.8 }}
          className="font-heading text-4xl md:text-5xl font-bold text-primary-foreground mb-4"
        >
          About Shuttaria Medical
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="text-primary-foreground/80 text-lg max-w-xl mx-auto"
        >
          Serving our community with trusted medicines and compassionate care since 2005.
        </motion.p>
      </div>
    </section>

    {/* Story */}
    <section className="py-20 bg-background overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
          <motion.div
            {...fadeInLeft}
            whileHover={{ scale: 1.02, transition: { duration: 0.3 } }}
          >
            <img src={pharmacistImage} alt="Our Pharmacist" loading="lazy" width={800} height={1024} className="rounded-2xl shadow-elevated object-cover w-full max-h-[500px]" />
          </motion.div>
          <motion.div {...fadeInRight}>
            <motion.span
              {...scaleIn}
              className="inline-block bg-secondary text-secondary-foreground text-xs font-semibold px-3 py-1 rounded-full mb-4 uppercase tracking-wider"
            >
              Our Story
            </motion.span>
            <h2 className="font-heading text-3xl font-bold text-foreground mb-4">Nearly Two Decades of Trusted Healthcare</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>Shuttaria Medical was founded in 2005 with a simple yet powerful vision: to make quality healthcare accessible to every family in our neighborhood.</p>
              <p>What started as a small dispensary has grown into one of the most trusted pharmacies in the community. We take pride in our relationships — our pharmacists know our customers by name and understand their unique health needs.</p>
              <p>Every medicine we stock is sourced from licensed distributors, ensuring you receive only genuine, safe products. Our team of certified pharmacists is always ready to guide you with professionalism and warmth.</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>

    {/* Values */}
    <section className="py-20 bg-gradient-accent overflow-hidden">
      <div className="container mx-auto px-4">
        <SectionHeading badge="Our Values" title="What We Stand For" description="These core values guide every interaction and decision at Shuttaria Medical." />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {values.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ delay: i * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6, transition: { duration: 0.25 } }}
              className="bg-card rounded-2xl p-6 shadow-card border border-border hover-glow group cursor-default"
            >
              <motion.div
                whileHover={{ scale: 1.15, rotate: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center mb-4"
              >
                <v.icon className="w-6 h-6 text-primary" />
              </motion.div>
              <h3 className="font-heading font-semibold text-lg text-foreground mb-2">{v.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Timeline */}
    <section className="py-20 bg-background overflow-hidden">
      <div className="container mx-auto px-4">
        <SectionHeading badge="Our Journey" title="Milestones Along the Way" />
        <div className="max-w-2xl mx-auto space-y-8">
          {milestones.map((m, i) => (
            <motion.div
              key={m.year}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ delay: i * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="flex gap-6 items-start group"
            >
              <div className="w-16 shrink-0 text-right">
                <motion.span
                  whileInView={{ scale: [0.8, 1.1, 1] }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.12 + 0.2, duration: 0.4 }}
                  className="font-heading font-bold text-primary text-lg inline-block"
                >
                  {m.year}
                </motion.span>
              </div>
              <div className="relative">
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.12, type: "spring", stiffness: 300 }}
                  className="w-3 h-3 rounded-full bg-primary mt-1.5 group-hover:scale-150 transition-transform duration-300"
                />
                {i < milestones.length - 1 && (
                  <motion.div
                    initial={{ height: 0 }}
                    whileInView={{ height: "3rem" }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.12 + 0.3, duration: 0.4 }}
                    className="absolute left-1.5 top-4 w-px bg-border overflow-hidden"
                  />
                )}
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed pt-0.5">{m.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Certifications */}
    <section className="py-16 bg-muted overflow-hidden">
      <motion.div
        {...blurIn}
        className="container mx-auto px-4 text-center"
      >
        <p className="text-muted-foreground text-sm mb-2">Licensed & Certified</p>
        <p className="font-heading font-semibold text-foreground">Drug License No: DL-2024-XXXXX &nbsp;|&nbsp; GST: XXXXXXXXXXXXX</p>
      </motion.div>
    </section>
  </div>
);

export default About;
