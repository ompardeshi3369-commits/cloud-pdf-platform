import { motion } from "framer-motion";
import { Upload, Settings, Download, ArrowRight } from "lucide-react";

const steps = [
  { icon: Upload, title: "Upload Your File", description: "Drag & drop or select your PDF files from your device.", num: "01" },
  { icon: Settings, title: "Choose Your Action", description: "Pick from 30+ tools — merge, split, compress and more.", num: "02" },
  { icon: Download, title: "Download Result", description: "Get your processed file instantly. No signup needed.", num: "03" },
];

const HowItWorks = () => {
  return (
    <section className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/40 to-background" />

      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-1.5 text-sm font-semibold text-accent-foreground mb-5">
            ⚡ Simple Process
          </div>
          <h2 className="font-display text-4xl font-black text-foreground md:text-6xl lg:text-7xl tracking-tight">
            Three Steps,{" "}
            <span
              className="gradient-text"
              style={{ backgroundImage: "linear-gradient(135deg, hsl(var(--primary)), hsl(var(--mesh-3)))" }}
            >
              That's It
            </span>
          </h2>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3 max-w-5xl mx-auto">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className="relative rounded-2xl bg-card border border-border/60 p-10 text-center group hover:shadow-[var(--shadow-card-hover)] hover:border-primary/20 transition-all duration-300"
            >
              {/* Large step number */}
              <span className="absolute top-4 right-5 text-6xl font-black text-muted/40 font-display select-none">
                {step.num}
              </span>

              <div className="relative z-10">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: -6 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="mx-auto mb-6 inline-flex h-20 w-20 items-center justify-center rounded-2xl bg-accent group-hover:bg-primary/10 transition-colors duration-300"
                >
                  <step.icon className="h-10 w-10 text-primary" />
                </motion.div>
                <h3 className="font-display text-xl font-bold text-foreground mb-3">{step.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-16 text-center"
        >
          <motion.a
            href="#organize"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 rounded-2xl bg-primary px-8 py-4 font-bold text-primary-foreground text-lg shadow-lg btn-glow"
          >
            Start Processing Now
            <ArrowRight className="h-5 w-5" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorks;
