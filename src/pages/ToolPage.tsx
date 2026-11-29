import { useParams, Link } from "react-router-dom";
import { Upload, ArrowLeft, X, FileText, Download, Loader2, CheckCircle2, Sparkles, Cloud } from "lucide-react";
import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { pdfTools } from "@/lib/tools-data";
import { useAuth } from "@/contexts/AuthContext";
import { processPdf, isToolSupported } from "@/lib/pdf-api";
import { saveToCloudStorage } from "@/lib/cloud-storage";
import ToolSettings, { hasToolSettings, type ToolParams } from "@/components/ToolSettings";
import LoginModal from "@/components/LoginModal";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useToast } from "@/hooks/use-toast";

const ToolPage = () => {
  const { toolId } = useParams();
  const { isAuthenticated } = useAuth();
  const { toast } = useToast();
  const tool = pdfTools.find((t) => t.id === toolId);
  const [files, setFiles] = useState<File[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState("");
  const [resultBlob, setResultBlob] = useState<Blob | null>(null);
  const [toolParams, setToolParams] = useState<ToolParams>({});
  const [isSavingToCloud, setIsSavingToCloud] = useState(false);
  const [savedToCloud, setSavedToCloud] = useState(false);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const dropped = Array.from(e.dataTransfer.files).filter((f) => f.type === "application/pdf");
    setFiles((prev) => [...prev, ...dropped]);
  }, []);

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) setFiles((prev) => [...prev, ...Array.from(e.target.files!)]);
  };

  const handleProcess = async () => {
    if (!toolId || !isToolSupported(toolId)) {
      toast({ title: "Not supported yet", description: "This tool is not yet available via API.", variant: "destructive" });
      return;
    }
    if (toolId === "remove-pages" && !toolParams.remove_pages) {
      toast({ title: "Missing settings", description: "Please specify which pages to remove.", variant: "destructive" });
      return;
    }
    if (toolId === "extract-pages" && !toolParams.ranges) {
      toast({ title: "Missing settings", description: "Please specify which pages to extract.", variant: "destructive" });
      return;
    }
    if (toolId === "protect" && !toolParams.password) {
      toast({ title: "Missing settings", description: "Please enter a password to protect the PDF.", variant: "destructive" });
      return;
    }
    if (toolId === "watermark" && !toolParams.text) {
      toast({ title: "Missing settings", description: "Please enter watermark text.", variant: "destructive" });
      return;
    }

    setProcessing(true);
    setProgress("Starting...");
    setResultBlob(null);
    try {
      const blob = await processPdf(toolId, files, toolParams, setProgress);
      setResultBlob(blob);
      setProgress("Done!");
      toast({ title: "Success!", description: "Your PDF has been processed." });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Processing failed";
      toast({ title: "Error", description: msg, variant: "destructive" });
      setProgress("");
    } finally {
      setProcessing(false);
    }
  };

  const handleDownload = () => {
    if (!resultBlob) return;
    const url = URL.createObjectURL(resultBlob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `processed-${toolId}.pdf`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSaveToCloud = async () => {
    if (!resultBlob) return;
    setIsSavingToCloud(true);
    try {
      const fileName = files[0]?.name ? `processed-${files[0].name}` : `processed-${toolId}.pdf`;
      const record = await saveToCloudStorage(fileName, resultBlob, toolId || "pdf");
      setSavedToCloud(true);
      toast({
        title: "Uploaded to Cloud Bucket!",
        description: `Encrypted object stored at ${record.cloudPath}`,
      });
    } catch (e) {
      toast({
        title: "Cloud Upload Failed",
        description: "Failed to persist document to cloud storage.",
        variant: "destructive",
      });
    } finally {
      setIsSavingToCloud(false);
    }
  };

  if (!tool) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-muted-foreground text-lg">Tool not found.</motion.p>
      </div>
    );
  }

  const Icon = tool.icon;
  const supported = toolId ? isToolSupported(toolId) : false;
  const showSettings = toolId ? hasToolSettings(toolId) : false;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <LoginModal open={showLogin} onClose={() => setShowLogin(false)} />

      {/* Tool header with mesh bg */}
      <div className="relative overflow-hidden border-b border-border/50">
        <div className="absolute inset-0 section-mesh" />
        <div className="absolute inset-0 dot-pattern opacity-15" />
        <div className="container relative z-10 py-12">
          <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}>
            <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors font-medium">
              <ArrowLeft className="h-4 w-4" /> Back to all tools
            </Link>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="flex items-center gap-5"
          >
            <motion.div
              whileHover={{ rotate: 8, scale: 1.05 }}
              className={`inline-flex h-16 w-16 items-center justify-center rounded-2xl ${tool.bgColor} shadow-md`}
            >
              <Icon className={`h-8 w-8 ${tool.color}`} />
            </motion.div>
            <div>
              <h1 className="font-display text-2xl font-bold text-foreground md:text-4xl">{tool.name}</h1>
              <p className="text-muted-foreground text-base mt-1">{tool.description}</p>
              {!supported && (
                <p className="text-xs text-muted-foreground/50 italic mt-1">API processing not yet available</p>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      <main className="flex-1 container py-10">
        {!resultBlob ? (
          <>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              className={`mx-auto max-w-2xl rounded-2xl border-2 border-dashed p-14 text-center transition-all duration-300 ${
                isDragging
                  ? "border-primary bg-accent scale-[1.01] shadow-lg"
                  : "border-border/60 hover:border-primary/30 hover:bg-accent/30"
              }`}
            >
              <motion.div animate={isDragging ? { scale: 1.15, rotate: 3 } : { scale: 1, rotate: 0 }}>
                <div className="mx-auto h-16 w-16 rounded-2xl bg-accent flex items-center justify-center mb-5">
                  <Upload className="h-8 w-8 text-primary" />
                </div>
              </motion.div>
              <p className="text-lg font-bold text-foreground mb-1.5">Drop your PDF files here</p>
              <p className="text-sm text-muted-foreground mb-8">or click the button below to select files</p>
              <motion.label
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-primary px-8 py-3.5 font-bold text-primary-foreground shadow-md shadow-primary/20 text-base btn-glow"
              >
                Select PDF Files
                <input type="file" accept=".pdf" multiple onChange={handleFileInput} className="hidden" />
              </motion.label>
            </motion.div>

            <AnimatePresence>
              {files.length > 0 && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-2xl mt-8 space-y-3">
                  <h3 className="font-display font-bold text-foreground text-base">Selected Files ({files.length})</h3>
                  {files.map((file, i) => (
                    <motion.div key={`${file.name}-${i}`} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}
                      transition={{ delay: i * 0.05 }}
                      className="flex items-center justify-between rounded-xl border border-border/60 bg-card p-4 hover:shadow-sm transition-shadow">
                      <div className="flex items-center gap-3">
                        <div className={`h-10 w-10 rounded-xl ${tool.bgColor} flex items-center justify-center`}>
                          <FileText className={`h-5 w-5 ${tool.color}`} />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-card-foreground">{file.name}</p>
                          <p className="text-xs text-muted-foreground">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                        </div>
                      </div>
                      <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
                        onClick={() => setFiles((prev) => prev.filter((_, j) => j !== i))}
                        disabled={processing}
                        className="h-8 w-8 rounded-lg flex items-center justify-center text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors disabled:opacity-50">
                        <X className="h-4 w-4" />
                      </motion.button>
                    </motion.div>
                  ))}

                  {showSettings && toolId && (
                    <ToolSettings toolId={toolId} file={files[0]} onChange={setToolParams} />
                  )}

                  <motion.button
                    whileHover={!processing ? { scale: 1.01 } : {}}
                    whileTap={!processing ? { scale: 0.99 } : {}}
                    onClick={handleProcess}
                    disabled={processing}
                    className="w-full mt-4 rounded-xl bg-primary px-8 py-4 font-bold text-primary-foreground shadow-md shadow-primary/20 text-lg flex items-center justify-center gap-2 disabled:opacity-70 btn-glow"
                  >
                    {processing ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" />
                        {progress}
                      </>
                    ) : (
                      <>
                        {tool.name}
                      </>
                    )}
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </>
        ) : (
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="mx-auto max-w-2xl text-center space-y-6">
            <div className="rounded-2xl border border-border/60 bg-card p-12">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
              >
                <CheckCircle2 className="mx-auto h-16 w-16 text-[hsl(160,70%,42%)] mb-4" />
              </motion.div>
              <h2 className="font-display text-2xl font-bold text-foreground mb-2">Processing Complete!</h2>
              <p className="text-muted-foreground mb-8">Your file is ready for download.</p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={handleDownload}
                  className="inline-flex items-center gap-2 rounded-xl bg-primary px-8 py-4 font-bold text-primary-foreground shadow-md shadow-primary/20 text-base md:text-lg btn-glow"
                >
                  <Download className="h-5 w-5" />
                  Download PDF
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={handleSaveToCloud}
                  disabled={isSavingToCloud || savedToCloud}
                  className="inline-flex items-center gap-2 rounded-xl border border-primary/30 bg-primary/10 hover:bg-primary/20 px-6 py-4 font-bold text-primary shadow-sm text-base md:text-lg transition-colors disabled:opacity-60"
                >
                  {isSavingToCloud ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      Saving to S3 Cloud...
                    </>
                  ) : savedToCloud ? (
                    <>
                      <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                      Stored in Cloud Bucket
                    </>
                  ) : (
                    <>
                      <Cloud className="h-5 w-5" />
                      Save to Cloud Vault
                    </>
                  )}
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => { setResultBlob(null); setFiles([]); setProgress(""); setToolParams({}); setSavedToCloud(false); }}
                  className="rounded-xl border border-border px-8 py-4 font-bold text-foreground text-base md:text-lg hover:bg-muted/60 transition-colors"
                >
                  Process Another
                </motion.button>
              </div>
              {savedToCloud && (
                <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} className="mt-4">
                  <Link to="/cloud" className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline">
                    <Cloud className="h-4 w-4" /> View in Cloud Infrastructure Console →
                  </Link>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default ToolPage;