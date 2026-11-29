import { motion } from "framer-motion";
import { Globe, Lock, Zap, CloudOff, Check } from "lucide-react";

const features = [
  { icon: CloudOff, title: "100% Client-Side", description: "All processing happens in your browser. Your files never touch our servers.", accent: "250 85% 60%", num: "01" },
  { icon: Zap, title: "Blazing Fast", description: "Instant results powered by modern browser APIs. No waiting, no queues.", accent: "35 95% 55%", num: "02" },
  { icon: Lock, title: "Fully Secure", description: "Your documents stay private. No uploads, no data collection, no tracking.", accent: "160 70% 42%", num: "03" },
  { icon: Globe, title: "Works Everywhere", description: "Use on any device with a modern browser. Desktop, tablet or mobile.", accent: "200 90% 50%", num: "04" },
];

const FeaturesSection = () => {
  return (
    <section id="features" className="relative py-32 overflow-hidden section-mesh">
      <div className="absolute inset-0 dot-pattern opacity-20" />

      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-1.5 text-sm font-semibold text-accent-foreground mb-5">
            <Check className="h-3.5 w-3.5" />
            Why Choose Us
          </div>
          <h2 className="font-display text-4xl font-black text-foreground md:text-6xl lg:text-7xl tracking-tight">
            Built{" "}
            <span
              className="gradient-text"
              style={{ backgroundImage: "linear-gradient(135deg, hsl(var(--primary)), hsl(var(--mesh-2)))" }}
            >
              Different
            </span>
          </h2>
          <p className="mt-5 text-muted-foreground text-lg max-w-xl mx-auto leading-relaxed">
            Unlike other tools, we process everything in your browser. Zero compromise on privacy.
          </p>
        </motion.div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -10, transition: { duration: 0.2 } }}
              className="group rounded-2xl bg-card border border-border/60 p-8 overflow-hidden hover:border-primary/20 hover:shadow-[var(--shadow-card-hover)] transition-all duration-300 relative"
            >
              {/* Accent glow */}
              <div
                className="absolute -top-20 left-1/2 -translate-x-1/2 w-40 h-40 rounded-full blur-[60px] opacity-0 group-hover:opacity-30 transition-opacity duration-500"
                style={{ background: `hsl(${feature.accent})` }}
              />

              {/* Number */}
              <span className="absolute top-4 right-5 text-5xl font-black text-muted/50 font-display select-none">
                {feature.num}
              </span>

              <div className="relative z-10">
                <motion.div
                  whileHover={{ rotate: 10, scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl transition-all duration-300"
                  style={{
                    background: `hsl(${feature.accent} / 0.1)`,
                  }}
                >
                  <feature.icon className="h-8 w-8" style={{ color: `hsl(${feature.accent})` }} />
                </motion.div>
                <h3 className="font-display text-xl font-bold text-card-foreground mb-3">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
