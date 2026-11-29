import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

const CtaBanner = () => {
  return (
    <section className="relative py-32 overflow-hidden">
      {/* Dark dramatic background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-foreground/[0.97] to-foreground" />
      <div className="absolute inset-0 noise-overlay" />

      {/* Accent glow orbs */}
      <motion.div
        animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full blur-[150px]"
        style={{ background: "hsl(var(--primary) / 0.3)" }}
      />
      <motion.div
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 10, repeat: Infinity }}
        className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full blur-[120px]"
        style={{ background: "hsl(var(--mesh-3) / 0.2)" }}
      />

      <div className="container relative z-10 text-center">
        {/* Oversized display text */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-background/20 bg-background/10 backdrop-blur-xl px-5 py-2.5 text-sm text-background/70 mb-10">
            <Sparkles className="h-4 w-4" />
            <span className="font-medium">Ready to get started?</span>
          </div>

          <h2 className="font-display text-5xl md:text-7xl lg:text-[6rem] font-black text-background leading-[1.05] tracking-tight mb-6">
            Start Working
            <br />
            <span className="gradient-text" style={{ backgroundImage: "linear-gradient(135deg, hsl(var(--primary)), hsl(var(--mesh-2)), hsl(var(--mesh-3)))" }}>
              Smarter Today
            </span>
          </h2>

          <p className="text-lg md:text-xl text-background/40 max-w-xl mx-auto mb-12 leading-relaxed">
            Join thousands of users who trust PDFly for fast, private, and free PDF processing.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.a
              href="#organize"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="group relative rounded-2xl bg-primary px-12 py-5 font-bold text-primary-foreground text-lg overflow-hidden shadow-2xl shadow-primary/30"
            >
              <span className="relative z-10 flex items-center gap-2">
                Explore All Tools
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </span>
              {/* Shine effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-primary-foreground/20 to-transparent"
                animate={{ x: ["-100%", "200%"] }}
                transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
              />
            </motion.a>
          </div>
        </motion.div>

        {/* Decorative large text */}
        <div className="mt-20 overflow-hidden">
          <motion.div
            initial={{ x: "0%" }}
            animate={{ x: "-50%" }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="flex whitespace-nowrap gap-8"
          >
            {Array.from({ length: 8 }).map((_, i) => (
              <span
                key={i}
                className="text-[8rem] md:text-[12rem] font-display font-black text-background/[0.03] leading-none tracking-tight select-none"
              >
                PDFLY
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CtaBanner;
