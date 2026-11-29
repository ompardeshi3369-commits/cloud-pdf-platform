import { FileText, Heart, ArrowUpRight, Github, Twitter } from "lucide-react";
import { motion } from "framer-motion";
import { categories } from "@/lib/tools-data";

const Footer = () => {
  return (
    <footer className="relative border-t border-border/50 bg-card/50 backdrop-blur-sm overflow-hidden">
      <div className="container py-16 relative z-10">
        <div className="grid gap-12 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary">
                <FileText className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="font-display text-lg font-bold text-foreground">
                PDF<span className="text-primary">ly</span>
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              Free online PDF tools. All processing happens in your browser — your files stay private.
            </p>
          </div>

          {/* Tools */}
          <div>
            <h4 className="font-display font-bold text-foreground mb-4 text-sm">Tools</h4>
            <div className="space-y-2">
              {categories.slice(0, 5).map((cat) => (
                <a key={cat.id} href={`/#${cat.id}`} className="group flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-colors">
                  {cat.label}
                  <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              ))}
            </div>
          </div>

          {/* More */}
          <div>
            <h4 className="font-display font-bold text-foreground mb-4 text-sm">More</h4>
            <div className="space-y-2">
              {categories.slice(5).map((cat) => (
                <a key={cat.id} href={`/#${cat.id}`} className="group flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-colors">
                  {cat.label}
                  <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              ))}
            </div>
          </div>

          {/* About */}
          <div>
            <h4 className="font-display font-bold text-foreground mb-4 text-sm">About</h4>
            <p className="text-sm text-muted-foreground leading-relaxed">
              A powerful suite of PDF tools designed for speed, privacy, and simplicity. All processing runs entirely in your browser — no uploads, no servers, no compromises.
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-border/50">
        <div className="container py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">© {new Date().getFullYear()} PDFly. All rights reserved.</p>
          <p className="text-xs text-muted-foreground flex items-center gap-1">
            Made with{" "}
            <motion.span animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 1.5, repeat: Infinity }}>
              <Heart className="h-3 w-3 text-primary fill-primary" />
            </motion.span>{" "}
            by the PDFly team
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;