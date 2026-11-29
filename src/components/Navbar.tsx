import { Link, useNavigate } from "react-router-dom";
import { FileText, Menu, X, ChevronDown, User, LogOut, Sun, Moon, Cloud } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { categories, pdfTools } from "@/lib/tools-data";
import { useAuth } from "@/contexts/AuthContext";
import { useTheme } from "@/hooks/use-theme";

const topNavItems = [
  { label: "Merge PDF", href: "/tool/merge" },
  { label: "Split PDF", href: "/tool/split" },
  { label: "Compress PDF", href: "/tool/compress" },
  { label: "Convert PDF", href: "#convert-to" },
];

const Navbar = () => {
  const { user, profile, isAuthenticated, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [convertOpen, setConvertOpen] = useState(false);
  const megaRef = useRef<HTMLDivElement>(null);
  const convertRef = useRef<HTMLDivElement>(null);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (megaRef.current && !megaRef.current.contains(e.target as Node)) setMegaOpen(false);
      if (convertRef.current && !convertRef.current.contains(e.target as Node)) setConvertOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const displayName = profile?.display_name || user?.email?.split("@")[0] || "User";

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`sticky top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-border/50 bg-card/80 backdrop-blur-2xl shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 group">
          <motion.div
            whileHover={{ rotate: 10, scale: 1.1 }}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary shadow-md shadow-primary/20"
          >
            <FileText className="h-4.5 w-4.5 text-primary-foreground" />
          </motion.div>
          <span className="font-display text-xl font-bold text-foreground">
            PDF<span className="text-primary">ly</span>
          </span>
        </Link>

        <div className="hidden items-center gap-0.5 lg:flex">
          {topNavItems.map((item) =>
            item.label === "Convert PDF" ? (
              <div key={item.label} ref={convertRef} className="relative">
                <button
                  onClick={() => { setConvertOpen(!convertOpen); setMegaOpen(false); }}
                  className={`inline-flex items-center gap-1 px-3.5 py-2 rounded-xl text-sm font-medium transition-all ${
                    convertOpen ? "text-primary bg-accent" : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
                  }`}
                >
                  Convert PDF
                  <ChevronDown className={`h-3.5 w-3.5 transition-transform ${convertOpen ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence>
                  {convertOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.96 }}
                      transition={{ duration: 0.2 }}
                      className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-[420px] rounded-2xl border border-border/60 bg-card shadow-[var(--shadow-elevated)] p-5 z-50"
                    >
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <h4 className="text-xs font-bold text-primary uppercase tracking-wider mb-3">Convert to PDF</h4>
                          {pdfTools.filter(t => t.category === "convert-to").map(tool => {
                            const Icon = tool.icon;
                            return (
                              <Link key={tool.id} to={`/tool/${tool.id}`} onClick={() => setConvertOpen(false)}
                                className="flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-sm text-foreground hover:bg-accent transition-colors group">
                                <div className={`h-7 w-7 rounded-lg ${tool.bgColor} flex items-center justify-center`}>
                                  <Icon className={`h-3.5 w-3.5 ${tool.color}`} />
                                </div>
                                <span className="group-hover:text-primary transition-colors font-medium">{tool.name}</span>
                              </Link>
                            );
                          })}
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-primary uppercase tracking-wider mb-3">Convert from PDF</h4>
                          {pdfTools.filter(t => t.category === "convert-from").map(tool => {
                            const Icon = tool.icon;
                            return (
                              <Link key={tool.id} to={`/tool/${tool.id}`} onClick={() => setConvertOpen(false)}
                                className="flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-sm text-foreground hover:bg-accent transition-colors group">
                                <div className={`h-7 w-7 rounded-lg ${tool.bgColor} flex items-center justify-center`}>
                                  <Icon className={`h-3.5 w-3.5 ${tool.color}`} />
                                </div>
                                <span className="group-hover:text-primary transition-colors font-medium">{tool.name}</span>
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : item.href.startsWith("/") ? (
              <Link key={item.label} to={item.href}
                className="px-3.5 py-2 rounded-xl text-sm font-medium text-muted-foreground transition-all hover:text-foreground hover:bg-muted/60">
                {item.label}
              </Link>
            ) : (
              <a key={item.label} href={item.href}
                className="px-3.5 py-2 rounded-xl text-sm font-medium text-muted-foreground transition-all hover:text-foreground hover:bg-muted/60">
                {item.label}
              </a>
            )
          )}

          <div ref={megaRef} className="relative ml-1">
            <motion.button
              onClick={() => { setMegaOpen(!megaOpen); setConvertOpen(false); }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                megaOpen
                  ? "text-primary-foreground bg-primary shadow-md shadow-primary/25"
                  : "text-primary bg-accent hover:bg-primary hover:text-primary-foreground hover:shadow-md hover:shadow-primary/25"
              }`}
            >
              ALL TOOLS
              <motion.div animate={{ rotate: megaOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
                <ChevronDown className="h-3.5 w-3.5" />
              </motion.div>
            </motion.button>

            <AnimatePresence>
              {megaOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.96 }}
                  transition={{ duration: 0.2 }}
                  className="absolute right-0 top-full mt-2 w-[860px] rounded-2xl border border-border/60 bg-card shadow-[var(--shadow-elevated)] p-6 z-50"
                >
                  <div className="grid grid-cols-4 gap-x-6 gap-y-5">
                    {categories.map((category, catIdx) => {
                      const tools = pdfTools.filter((t) => t.category === category.id);
                      return (
                        <motion.div key={category.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: catIdx * 0.03 }}>
                          <h4 className="text-xs font-bold text-primary uppercase tracking-wider mb-2.5">{category.label}</h4>
                          <div className="space-y-0.5">
                            {tools.map((tool) => {
                              const Icon = tool.icon;
                              return (
                                <Link key={tool.id} to={`/tool/${tool.id}`} onClick={() => setMegaOpen(false)}
                                  className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm text-foreground hover:bg-accent transition-colors group">
                                  <div className={`h-6 w-6 rounded-md ${tool.bgColor} flex items-center justify-center flex-shrink-0`}>
                                    <Icon className={`h-3 w-3 ${tool.color}`} />
                                  </div>
                                  <span className="group-hover:text-primary transition-colors font-medium text-xs">{tool.name}</span>
                                </Link>
                              );
                            })}
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Cloud Infrastructure Console Button */}
          <Link
            to="/cloud"
            className="ml-2 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/25 transition-all shadow-sm"
          >
            <Cloud className="h-3.5 w-3.5 animate-pulse text-emerald-500" />
            Cloud Console
          </Link>

          {/* Theme toggle */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={toggleTheme}
            className="ml-2 h-9 w-9 rounded-xl flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-all"
          >
            <AnimatePresence mode="wait" initial={false}>
              {theme === "dark" ? (
                <motion.div key="sun" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}>
                  <Sun className="h-4 w-4" />
                </motion.div>
              ) : (
                <motion.div key="moon" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}>
                  <Moon className="h-4 w-4" />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>

          {/* Auth */}
          <div className="ml-2">
            {isAuthenticated ? (
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-muted/60 border border-border/40">
                  {profile?.avatar_url ? (
                    <img src={profile.avatar_url} alt="" className="h-6 w-6 rounded-lg object-cover" />
                  ) : (
                    <div className="h-6 w-6 rounded-lg bg-primary flex items-center justify-center">
                      <span className="text-[10px] font-bold text-primary-foreground">{displayName[0]?.toUpperCase()}</span>
                    </div>
                  )}
                  <span className="text-sm font-medium text-foreground">{displayName}</span>
                </div>
                <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={logout}
                  className="h-8 w-8 rounded-xl flex items-center justify-center text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors">
                  <LogOut className="h-4 w-4" />
                </motion.button>
              </div>
            ) : (
              <Link to="/login">
                <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-bold shadow-md shadow-primary/20 hover:shadow-lg hover:shadow-primary/30 transition-all">
                  <User className="h-4 w-4" />
                  Login
                </motion.button>
              </Link>
            )}
          </div>
        </div>

        {/* Mobile */}
        <div className="flex items-center gap-2 lg:hidden">
          <motion.button whileTap={{ scale: 0.9 }} onClick={toggleTheme}
            className="h-9 w-9 rounded-xl flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-colors">
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </motion.button>
          {!isAuthenticated && (
            <Link to="/login" className="text-sm font-bold text-primary">Login</Link>
          )}
          <button onClick={() => setOpen(!open)} className="text-foreground p-2 rounded-xl hover:bg-muted/60 transition-colors">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
            className="border-t border-border/50 bg-card/95 backdrop-blur-2xl overflow-hidden lg:hidden">
            <div className="p-4 space-y-1 max-h-[70vh] overflow-y-auto">
              <div className="mb-4">
                <Link
                  to="/cloud"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-600 dark:text-emerald-400 font-bold text-sm"
                >
                  <span className="flex items-center gap-2">
                    <Cloud className="h-4 w-4" /> Cloud Infrastructure Console
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 font-bold uppercase tracking-wider">Live</span>
                </Link>
              </div>
              {categories.map((category) => {
                const tools = pdfTools.filter((t) => t.category === category.id);
                return (
                  <div key={category.id} className="mb-4">
                    <h4 className="text-xs font-bold text-primary uppercase tracking-wider px-4 mb-2">{category.label}</h4>
                    {tools.map((tool) => {
                      const Icon = tool.icon;
                      return (
                        <Link key={tool.id} to={`/tool/${tool.id}`} onClick={() => setOpen(false)}
                          className="flex items-center gap-3 py-2.5 px-4 rounded-xl text-sm font-medium text-muted-foreground hover:bg-muted/60 hover:text-foreground transition-colors">
                          <div className={`h-7 w-7 rounded-lg ${tool.bgColor} flex items-center justify-center flex-shrink-0`}>
                            <Icon className={`h-3.5 w-3.5 ${tool.color}`} />
                          </div>
                          {tool.name}
                        </Link>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;