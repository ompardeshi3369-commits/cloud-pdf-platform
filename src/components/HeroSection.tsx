import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Sparkles, Zap, Shield, ArrowRight, FileText, Scissors, FileDown, Merge, Cloud } from "lucide-react";
import { useRef, useEffect, useState } from "react";

const morphWords = ["Master PDFs", "Edit PDFs", "Convert PDFs", "Compress PDFs"];

const quickTools = [
  { icon: Merge, label: "Merge", color: "from-[hsl(250,85%,60%)] to-[hsl(280,80%,55%)]" },
  { icon: Scissors, label: "Split", color: "from-[hsl(330,80%,55%)] to-[hsl(350,75%,50%)]" },
  { icon: FileDown, label: "Compress", color: "from-[hsl(160,70%,42%)] to-[hsl(180,65%,40%)]" },
  { icon: FileText, label: "Convert", color: "from-[hsl(200,90%,50%)] to-[hsl(220,85%,55%)]" },
];

const HeroSection = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setWordIndex((p) => (p + 1) % morphWords.length), 2800);
    return () => clearInterval(interval);
  }, []);

  return (
    <section ref={ref} className="relative overflow-hidden min-h-[100vh] flex items-center">
      {/* Mesh gradient background */}
      <div className="absolute inset-0 hero-mesh" />
      <div className="absolute inset-0 noise-overlay" />

      {/* Floating orbs */}
      <motion.div
        animate={{ x: [0, 40, 0], y: [0, -30, 0], scale: [1, 1.2, 1] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[15%] left-[5%] w-[500px] h-[500px] rounded-full blur-[120px] opacity-50"
        style={{ background: "hsl(250 85% 60% / 0.3)" }}
      />
      <motion.div
        animate={{ x: [0, -30, 0], y: [0, 40, 0], scale: [1.1, 1, 1.1] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[10%] right-[5%] w-[450px] h-[450px] rounded-full blur-[120px] opacity-40"
        style={{ background: "hsl(330 80% 55% / 0.25)" }}
      />
      <motion.div
        animate={{ x: [0, 20, 0], y: [0, 20, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[50%] left-[40%] w-[350px] h-[350px] rounded-full blur-[100px] opacity-30"
        style={{ background: "hsl(200 90% 50% / 0.2)" }}
      />

      {/* Dot pattern overlay */}
      <div className="absolute inset-0 dot-pattern opacity-30" />

      {/* Content */}
      <motion.div style={{ y: textY, opacity }} className="container relative z-10 py-20 md:py-28">
        <div className="mx-auto max-w-5xl text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2.5 rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-5 py-2.5 text-sm text-primary-foreground/90 backdrop-blur-xl mb-10 shadow-lg"
          >
            <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-semibold tracking-wide flex items-center gap-1.5">
              <Cloud className="h-4 w-4 text-emerald-300" /> Cloud-Native Serverless & Edge Document Platform
            </span>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display text-5xl font-extrabold tracking-tight text-primary-foreground md:text-7xl lg:text-[5.5rem] leading-[1.05]"
          >
            Every Tool to
            <br />
            <span className="relative inline-flex h-[1.15em] overflow-hidden align-bottom justify-center w-full max-w-[10ch]">
              {morphWords.map((word, i) => (
                <motion.span
                  key={word}
                  className="absolute gradient-text"
                  style={{ backgroundImage: "linear-gradient(135deg, hsl(250 85% 75%), hsl(330 80% 70%), hsl(200 90% 65%))" }}
                  initial={false}
                  animate={{
                    y: i === wordIndex ? 0 : i === (wordIndex - 1 + morphWords.length) % morphWords.length ? -80 : 80,
                    opacity: i === wordIndex ? 1 : 0,
                    filter: i === wordIndex ? "blur(0px)" : "blur(8px)",
                  }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  {word}
                </motion.span>
              ))}
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-8 text-lg text-primary-foreground/75 md:text-xl max-w-2xl mx-auto leading-relaxed font-medium"
          >
            Powered by distributed Serverless Cloud Edge Functions (FaaS), Managed PostgreSQL (BaaS), and Encrypted S3 Document Storage.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <motion.a
              href="#organize"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="group relative rounded-2xl bg-foreground px-10 py-4 font-bold text-background text-lg overflow-hidden btn-glow shadow-lg"
            >
              <span className="relative z-10 flex items-center gap-2">
                Explore Cloud Tools
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </span>
            </motion.a>
            <motion.a
              href="#/cloud"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 rounded-2xl border border-primary-foreground/25 px-8 py-4 font-bold text-primary-foreground text-lg backdrop-blur-xl bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-all duration-300 shadow-md"
            >
              <Cloud className="h-5 w-5 text-emerald-300" />
              Cloud Console
            </motion.a>
          </motion.div>

          {/* Quick tool pills */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="mt-16 flex flex-wrap items-center justify-center gap-3"
          >
            <span className="text-sm text-primary-foreground/30 font-medium mr-2">Popular:</span>
            {quickTools.map((tool, i) => (
              <motion.div
                key={tool.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7 + i * 0.08 }}
                whileHover={{ scale: 1.08, y: -3 }}
                className="flex items-center gap-2 rounded-full bg-primary-foreground/8 border border-primary-foreground/10 backdrop-blur-xl px-4 py-2 cursor-pointer hover:bg-primary-foreground/12 transition-all"
              >
                <div className={`h-6 w-6 rounded-lg bg-gradient-to-br ${tool.color} flex items-center justify-center`}>
                  <tool.icon className="h-3.5 w-3.5 text-primary-foreground" />
                </div>
                <span className="text-sm font-semibold text-primary-foreground/70">{tool.label}</span>
              </motion.div>
            ))}
          </motion.div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.75 }}
            className="mt-16 flex items-center justify-center gap-8 md:gap-16"
          >
            {[
              { icon: Zap, value: "30+", label: "PDF Tools" },
              { icon: Shield, value: "100%", label: "Private" },
              { icon: Sparkles, value: "Free", label: "Forever" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -4 }}
                className="flex flex-col items-center gap-1 cursor-default"
              >
                <stat.icon className="h-4 w-4 text-primary-foreground/30 mb-1" />
                <span className="text-2xl font-extrabold text-primary-foreground">{stat.value}</span>
                <span className="text-xs text-primary-foreground/40 font-medium">{stat.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        animate={{ y: [0, 8, 0], opacity: [0.4, 0.8, 0.4] }}
        transition={{ duration: 2.5, repeat: Infinity }}
      >
        <ArrowDown className="h-5 w-5 text-primary-foreground/40" />
      </motion.div>

      {/* Wave divider */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" className="w-full" preserveAspectRatio="none">
          <path d="M0 60V30C360 0 720 50 1080 25C1260 12 1380 40 1440 30V60H0Z" fill="hsl(var(--background))" />
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;