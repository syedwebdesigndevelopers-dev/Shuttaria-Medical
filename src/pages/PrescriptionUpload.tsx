import { useState } from "react";
import { motion } from "framer-motion";
import { Upload, MessageCircle, FileImage, X, Phone } from "lucide-react";
import { PHONE_NUMBER, WHATSAPP_NUMBER } from "@/config/contact";
import { fadeInUp } from "@/lib/animations";

const PrescriptionUpload = () => {
  const [fileName, setFileName] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: "", phone: "", address: "", notes: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setFileName(file.name);
  };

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
            Upload Prescription
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="text-primary-foreground/80 text-lg max-w-xl mx-auto"
          >
            Send us your prescription and we'll prepare your medicines. Orders confirmed after pharmacist review.
          </motion.p>
        </div>
      </section>

      <section className="py-20 bg-background overflow-hidden">
        <div className="container mx-auto px-4 max-w-2xl">
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="text-center bg-card rounded-2xl p-10 shadow-card border border-border"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 300 }}
                className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mx-auto mb-6"
              >
                <Upload className="w-8 h-8 text-primary" />
              </motion.div>
              <h2 className="font-heading text-2xl font-bold text-foreground mb-3">Request Submitted!</h2>
              <p className="text-muted-foreground mb-6">Our pharmacist will review your prescription and contact you shortly to confirm your order.</p>
              <button onClick={() => { setSubmitted(false); setFileName(null); setFormData({ name: "", phone: "", address: "", notes: "" }); }} className="text-primary font-semibold text-sm hover:underline">
                Submit Another Request
              </button>
            </motion.div>
          ) : (
            <motion.form
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              onSubmit={handleSubmit}
              className="bg-card rounded-2xl p-8 shadow-card border border-border"
            >
              {/* Upload Area */}
              <div className="mb-6">
                <label className="block font-heading font-semibold text-foreground mb-3">Prescription Image / PDF</label>
                <motion.label
                  whileHover={{ scale: 1.01, borderColor: "hsl(var(--primary))" }}
                  className="relative flex flex-col items-center justify-center border-2 border-dashed border-border rounded-xl p-8 cursor-pointer hover:bg-secondary/50 transition-colors"
                >
                  <input type="file" accept="image/*,.pdf" className="absolute inset-0 opacity-0 cursor-pointer" onChange={handleFileChange} />
                  {fileName ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex items-center gap-3"
                    >
                      <FileImage className="w-6 h-6 text-primary" />
                      <span className="text-foreground text-sm font-medium">{fileName}</span>
                      <button type="button" onClick={(e) => { e.preventDefault(); setFileName(null); }} className="text-muted-foreground hover:text-destructive">
                        <X className="w-4 h-4" />
                      </button>
                    </motion.div>
                  ) : (
                    <>
                      <motion.div animate={{ y: [0, -5, 0] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}>
                        <Upload className="w-10 h-10 text-muted-foreground mb-3" />
                      </motion.div>
                      <p className="text-muted-foreground text-sm">Click or drag to upload prescription</p>
                      <p className="text-muted-foreground/60 text-xs mt-1">Supports images and PDF</p>
                    </>
                  )}
                </motion.label>
              </div>

              {/* Form Fields */}
              <div className="space-y-4">
                {[
                  { label: "Full Name *", type: "text", key: "name", placeholder: "Your full name", required: true, maxLen: 100 },
                  { label: "Phone Number *", type: "tel", key: "phone", placeholder: "Your phone number", required: true, maxLen: 15 },
                  { label: "Delivery Address", type: "text", key: "address", placeholder: "Your delivery address (optional)", maxLen: 200 },
                ].map((field, i) => (
                  <motion.div
                    key={field.key}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 + i * 0.08 }}
                  >
                    <label className="block text-sm font-medium text-foreground mb-1.5">{field.label}</label>
                    <input
                      type={field.type}
                      required={field.required}
                      maxLength={field.maxLen}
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
                  transition={{ delay: 0.39 }}
                >
                  <label className="block text-sm font-medium text-foreground mb-1.5">Additional Notes</label>
                  <textarea
                    maxLength={500}
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    rows={3}
                    className="w-full px-4 py-3 rounded-xl border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring/30 resize-none transition-shadow"
                    placeholder="Any special instructions..."
                  />
                </motion.div>
              </div>

              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full mt-6 bg-primary text-primary-foreground py-3.5 rounded-xl font-semibold hover:opacity-90 transition-opacity"
              >
                Submit Request
              </motion.button>

              <p className="text-muted-foreground text-xs text-center mt-4">
                Orders will be confirmed after pharmacist review. No online payment required.
              </p>
            </motion.form>
          )}

          {/* WhatsApp Alternative */}
          <motion.div
            {...fadeInUp}
            className="mt-8 text-center"
          >
            <p className="text-muted-foreground text-sm mb-4">Or send your prescription directly via:</p>
            <div className="flex justify-center gap-4">
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hi%2C%20I%20would%20like%20to%20upload%20my%20prescription`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border-2 border-border text-foreground px-5 py-3 rounded-xl font-semibold text-sm hover:bg-muted transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-primary" />
                WhatsApp
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href={`tel:+91${PHONE_NUMBER}`}
                className="inline-flex items-center gap-2 border-2 border-border text-foreground px-5 py-3 rounded-xl font-semibold text-sm hover:bg-muted transition-colors"
              >
                <Phone className="w-4 h-4 text-primary" />
                Call Us
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default PrescriptionUpload;
