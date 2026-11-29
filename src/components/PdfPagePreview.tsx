import { useState, useEffect, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import { Loader2, Check, RotateCw } from "lucide-react";
import * as pdfjsLib from "pdfjs-dist";

// Set worker
pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.4.168/pdf.worker.min.mjs`;

interface PageThumbnail {
  pageNum: number;
  dataUrl: string;
}

interface PdfPagePreviewProps {
  file: File;
  selectedPages?: Set<number>;
  onPageToggle?: (pageNum: number) => void;
  onTotalPages?: (total: number) => void;
  selectable?: boolean;
}

const PdfPagePreview = ({ file, selectedPages, onPageToggle, onTotalPages, selectable = true }: PdfPagePreviewProps) => {
  const [thumbnails, setThumbnails] = useState<PageThumbnail[]>([]);
  const [loading, setLoading] = useState(true);
  const [totalPages, setTotalPages] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const generateThumbnails = useCallback(async () => {
    setLoading(true);
    try {
      const arrayBuffer = await file.arrayBuffer();
      const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
      const total = pdf.numPages;
      setTotalPages(total);
      onTotalPages?.(total);

      const thumbs: PageThumbnail[] = [];
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d")!;

      for (let i = 1; i <= total; i++) {
        const page = await pdf.getPage(i);
        const viewport = page.getViewport({ scale: 0.4 });
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        await page.render({ canvasContext: ctx, viewport }).promise;
        
        thumbs.push({ pageNum: i, dataUrl: canvas.toDataURL("image/jpeg", 0.7) });
      }

      setThumbnails(thumbs);
    } catch (err) {
      console.error("Failed to generate thumbnails:", err);
    } finally {
      setLoading(false);
    }
  }, [file, onTotalPages]);

  useEffect(() => {
    generateThumbnails();
  }, [generateThumbnails]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <span className="ml-3 text-sm text-muted-foreground">Loading pages...</span>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <p className="text-sm font-medium text-foreground">{totalPages} pages found</p>
        {selectable && selectedPages && (
          <p className="text-xs text-muted-foreground">{selectedPages.size} selected</p>
        )}
      </div>
      <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 gap-3">
        {thumbnails.map((thumb) => {
          const isSelected = selectedPages?.has(thumb.pageNum) ?? false;
          return (
            <motion.button
              key={thumb.pageNum}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => selectable && onPageToggle?.(thumb.pageNum)}
              className={`relative rounded-xl overflow-hidden border-2 transition-all ${
                selectable
                  ? isSelected
                    ? "border-primary shadow-lg shadow-primary/20"
                    : "border-border hover:border-primary/40"
                  : "border-border cursor-default"
              }`}
            >
              <img
                src={thumb.dataUrl}
                alt={`Page ${thumb.pageNum}`}
                className="w-full aspect-[3/4] object-cover bg-card"
              />
              {/* Page number badge */}
              <span className="absolute bottom-1 left-1/2 -translate-x-1/2 text-[10px] font-bold bg-background/80 backdrop-blur-sm text-foreground px-2 py-0.5 rounded-full">
                {thumb.pageNum}
              </span>
              {/* Selection indicator */}
              {selectable && isSelected && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute top-1 right-1 h-5 w-5 rounded-full bg-primary flex items-center justify-center"
                >
                  <Check className="h-3 w-3 text-primary-foreground" />
                </motion.div>
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};

export default PdfPagePreview;
