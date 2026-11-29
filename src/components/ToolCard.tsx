import { Link } from "react-router-dom";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { PdfTool } from "@/lib/tools-data";
import { useRef } from "react";

interface ToolCardProps {
  tool: PdfTool;
  index: number;
}

const ToolCard = ({ tool, index }: ToolCardProps) => {
  const Icon = tool.icon;
  const cardRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), { stiffness: 300, damping: 30 });
  const glowX = useSpring(useTransform(mouseX, [-0.5, 0.5], [0, 100]), { stiffness: 300, damping: 30 });
  const glowY = useSpring(useTransform(mouseY, [-0.5, 0.5], [0, 100]), { stiffness: 300, damping: 30 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 800 }}
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      >
        <Link
          to={`/tool/${tool.id}`}
          className="group relative flex flex-col rounded-2xl border border-border/60 bg-card p-5 overflow-hidden transition-all duration-300 hover:shadow-[var(--shadow-card-hover)] hover:border-primary/30"
        >
          {/* Dynamic glow that follows cursor */}
          <motion.div
            className="absolute w-40 h-40 rounded-full blur-[60px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none -translate-x-1/2 -translate-y-1/2"
            style={{
              left: useTransform(glowX, (v) => `${v}%`),
              top: useTransform(glowY, (v) => `${v}%`),
              background: "hsl(var(--primary) / 0.12)",
            }}
          />

          {/* Shine sweep on hover */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none overflow-hidden">
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-primary-foreground/[0.04] to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"
            />
          </div>

          <div className="relative z-10" style={{ transform: "translateZ(20px)" }}>
            <div className="flex items-start justify-between mb-4">
              <motion.div
                whileHover={{ scale: 1.15, rotate: 8 }}
                transition={{ type: "spring", stiffness: 400, damping: 12 }}
                className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${tool.bgColor} shadow-sm`}
              >
                <Icon className={`h-6 w-6 ${tool.color}`} />
              </motion.div>
              <div className="h-8 w-8 rounded-full flex items-center justify-center text-muted-foreground/0 group-hover:text-primary group-hover:bg-accent transition-all duration-300 overflow-hidden">
                <motion.div
                  initial={false}
                  className="group-hover:translate-x-0 -translate-x-2 opacity-0 group-hover:opacity-100 transition-all duration-300"
                >
                  <ArrowRight className="h-4 w-4" />
                </motion.div>
              </div>
            </div>
            <h3 className="font-display text-base font-bold text-card-foreground group-hover:text-primary transition-colors duration-200 mb-1">
              {tool.name}
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{tool.description}</p>
          </div>

          {/* Bottom border glow */}
          <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary/0 to-transparent group-hover:via-primary/50 transition-all duration-500" />
        </Link>
      </motion.div>
    </motion.div>
  );
};

export default ToolCard;
