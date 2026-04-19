import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { motion } from "framer-motion";
import logo from "@/assets/pharmacy-logo.png";
import { PHONE_NUMBER, PHONE_DISPLAY, EMAIL, ADDRESS, HOURS_WEEKDAY, HOURS_WEEKEND, DRUG_LICENSE } from "@/config/contact";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background overflow-hidden">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <img src={logo} alt="Shuttaria Medical" width={36} height={36} className="w-9 h-9 brightness-200" />
              <span className="font-heading font-bold text-xl">Shuttaria Medical</span>
            </div>
            <p className="text-background/70 text-sm leading-relaxed mb-4">
              Your trusted neighborhood pharmacy, committed to providing quality medicines and compassionate care since 2005.
            </p>
            <p className="text-background/50 text-xs">
              Drug License No: {DRUG_LICENSE}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
          >
            <h4 className="font-heading font-semibold text-lg mb-4">Quick Links</h4>
            <div className="flex flex-col gap-2">
              {[
                { label: "Home", path: "/" },
                { label: "About Us", path: "/about" },
                { label: "Services", path: "/services" },
                { label: "Upload Prescription", path: "/prescription" },
                { label: "Contact", path: "/contact" },
              ].map((link) => (
                <Link key={link.path} to={link.path} className="text-background/70 hover:text-background text-sm transition-colors hover:translate-x-1 inline-block transform duration-200">
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <h4 className="font-heading font-semibold text-lg mb-4">Contact Info</h4>
            <div className="flex flex-col gap-3">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 text-primary shrink-0" />
                <span className="text-background/70 text-sm">{ADDRESS}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-primary shrink-0" />
                <a href={`tel:+91${PHONE_NUMBER}`} className="text-background/70 hover:text-background text-sm transition-colors">{PHONE_DISPLAY}</a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-primary shrink-0" />
                <a href={`mailto:${EMAIL}`} className="text-background/70 hover:text-background text-sm transition-colors">{EMAIL}</a>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 mt-0.5 text-primary shrink-0" />
                <div className="text-background/70 text-sm">
                  <p>{HOURS_WEEKDAY}</p>
                  <p>{HOURS_WEEKEND}</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <h4 className="font-heading font-semibold text-lg mb-4">Disclaimer</h4>
            <p className="text-background/60 text-xs leading-relaxed">
              Prescription medicines will only be provided after valid prescription verification. We do not provide medical advice or diagnosis. Always consult your physician before taking any medication.
            </p>
            <div className="mt-4 pt-4 border-t border-background/10">
              <Link to="/contact" className="text-primary text-sm font-medium hover:underline">
                Privacy Policy
              </Link>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="border-t border-background/10 mt-12 pt-8 text-center"
        >
          <p className="text-background/50 text-sm">
            © {new Date().getFullYear()} Shuttaria Medical. All rights reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
