import { motion } from "framer-motion";
import { pdfTools, categories } from "@/lib/tools-data";
import ToolCard from "./ToolCard";

const categoryIcons: Record<string, string> = {
  organize: "📂",
  optimize: "⚡",
  "convert-to": "📥",
  "convert-from": "📤",
  edit: "✏️",
  security: "🔒",
  intelligence: "🧠",
};

const categoryDescriptions: Record<string, string> = {
  organize: "Organize and manage your PDF files with ease.",
  optimize: "Optimize your PDFs for size, quality and accessibility.",
  "convert-to": "Convert popular file formats into PDF.",
  "convert-from": "Convert PDFs to popular file formats.",
  edit: "Edit and annotate your PDF documents.",
  security: "Protect, sign, and secure your PDF files.",
  intelligence: "Smart AI-powered PDF tools.",
};

const ToolsGrid = () => {
  return (
    <section className="relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Gradient base to lift the dark background */}
        <div className="absolute inset-0 dark:bg-gradient-to-b dark:from-[hsl(225,22%,9%)] dark:via-[hsl(230,20%,11%)] dark:to-[hsl(225,22%,8%)]" />

        {/* Large glowing orbs - more visible in dark mode */}
        <motion.div
          animate={{ x: [0, 100, 0], y: [0, -60, 0], scale: [1, 1.5, 1] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[0%] left-[-5%] w-[600px] h-[600px] rounded-full blur-[160px] opacity-[0.08] dark:opacity-[0.15]"
          style={{ background: "hsl(var(--primary))" }}
        />
        <motion.div
          animate={{ x: [0, -80, 0], y: [0, 90, 0], scale: [1.2, 0.8, 1.2] }}
          transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[12%] right-[-5%] w-[550px] h-[550px] rounded-full blur-[150px] opacity-[0.06] dark:opacity-[0.12]"
          style={{ background: "hsl(var(--mesh-3))" }}
        />
        <motion.div
          animate={{ x: [0, 60, 0], y: [0, -50, 0], scale: [1, 1.3, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut", delay: 3 }}
          className="absolute top-[30%] left-[15%] w-[500px] h-[500px] rounded-full blur-[140px] opacity-[0.05] dark:opacity-[0.12]"
          style={{ background: "hsl(var(--mesh-2))" }}
        />
        <motion.div
          animate={{ x: [0, -70, 0], y: [0, 60, 0], scale: [1.1, 0.9, 1.1] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut", delay: 5 }}
          className="absolute top-[50%] right-[10%] w-[550px] h-[550px] rounded-full blur-[150px] opacity-[0.06] dark:opacity-[0.14]"
          style={{ background: "hsl(var(--primary))" }}
        />
        <motion.div
          animate={{ x: [0, 40, 0], y: [0, -40, 0] }}
          transition={{ duration: 17, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute top-[70%] left-[5%] w-[450px] h-[450px] rounded-full blur-[130px] opacity-[0.05] dark:opacity-[0.11]"
          style={{ background: "hsl(var(--mesh-4))" }}
        />
        <motion.div
          animate={{ x: [0, -50, 0], y: [0, 50, 0], scale: [1, 1.4, 1] }}
          transition={{ duration: 26, repeat: Infinity, ease: "easeInOut", delay: 4 }}
          className="absolute top-[85%] right-[20%] w-[400px] h-[400px] rounded-full blur-[120px] opacity-[0.05] dark:opacity-[0.1]"
          style={{ background: "hsl(var(--mesh-3))" }}
        />

        {/* Floating PDF icons drifting from left to right */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={`pdf-${i}`}
            animate={{
              x: ["-10vw", "110vw"],
              y: [0, (i % 2 === 0 ? -40 : 40), 0],
              rotate: [0, (i % 2 === 0 ? 15 : -15), 0],
            }}
            transition={{
              duration: 25 + i * 5,
              repeat: Infinity,
              ease: "linear",
              delay: i * 4,
            }}
            className="absolute"
            style={{ top: `${8 + i * 16}%` }}
          >
            <div className="relative opacity-[0.04] dark:opacity-[0.06]">
              {/* PDF document shape */}
              <svg width={50 + i * 8} height={65 + i * 10} viewBox="0 0 50 65" fill="none">
                <path
                  d="M5 0H35L50 15V60C50 62.76 47.76 65 45 65H5C2.24 65 0 62.76 0 60V5C0 2.24 2.24 0 5 0Z"
                  fill="currentColor"
                  className="text-primary"
                />
                <path
                  d="M35 0L50 15H40C37.24 15 35 12.76 35 10V0Z"
                  fill="currentColor"
                  className="text-primary/70"
                />
                <text x="10" y="45" fontSize="14" fontWeight="800" fill="currentColor" className="text-primary-foreground/50" fontFamily="sans-serif">
                  PDF
                </text>
              </svg>
            </div>
          </motion.div>
        ))}

        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -(120 + i * 25), 0],
              x: [0, (i % 2 === 0 ? 15 : -15), 0],
              opacity: [0, 0.7, 0],
              scale: [0.5, 1.2, 0.5],
            }}
            transition={{
              duration: 6 + i * 0.6,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.7,
            }}
            className="absolute rounded-full"
            style={{
              width: `${2 + (i % 4)}px`,
              height: `${2 + (i % 4)}px`,
              background: `hsl(var(--primary) / ${0.2 + (i % 5) * 0.06})`,
              boxShadow: `0 0 ${8 + i}px hsl(var(--primary) / 0.2)`,
              left: `${3 + i * 4.8}%`,
              top: `${10 + (i % 7) * 13}%`,
            }}
          />
        ))}

        {/* Dot grid */}
        <div className="absolute inset-0 dot-pattern opacity-[0.12] dark:opacity-[0.04]" />
      </div>

      <div className="container relative z-10 py-24 space-y-24">
        {categories.map((category, catIdx) => {
          const tools = pdfTools.filter((t) => t.category === category.id);
          return (
            <div key={category.id} id={category.id}>
              <motion.div
                initial={{ opacity: 0, x: -40, filter: "blur(8px)" }}
                whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, delay: catIdx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="mb-10"
              >
                <div className="flex items-center gap-3 mb-3">
                  <motion.span
                    initial={{ scale: 0, rotate: -20 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 300, damping: 15, delay: catIdx * 0.05 + 0.2 }}
                    className="text-2xl"
                  >
                    {categoryIcons[category.id]}
                  </motion.span>
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: catIdx * 0.05 + 0.3 }}
                    className="h-px flex-1 bg-gradient-to-r from-primary/40 to-transparent max-w-[100px] origin-left"
                  />
                </div>
                <h2 className="font-display text-2xl font-bold text-foreground md:text-3xl">{category.label}</h2>
                <p className="text-muted-foreground text-base mt-1.5 max-w-lg">{categoryDescriptions[category.id]}</p>
              </motion.div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {tools.map((tool, i) => (
                  <ToolCard key={tool.id} tool={tool} index={i} />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default ToolsGrid;
