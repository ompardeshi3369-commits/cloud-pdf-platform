import { useState, useCallback, useEffect } from "react";
import { motion } from "framer-motion";
import { Settings2 } from "lucide-react";
import PdfPagePreview from "./PdfPagePreview";
import DragReorderPages from "./DragReorderPages";

export interface ToolParams {
  [key: string]: unknown;
}

interface ToolSettingsProps {
  toolId: string;
  file?: File;
  onChange: (params: ToolParams) => void;
}

// Helper: convert Set<number> to ranges string like "1-3, 5, 7-9"
function pagesToRanges(pages: Set<number>): string {
  const sorted = [...pages].sort((a, b) => a - b);
  if (!sorted.length) return "";
  const ranges: string[] = [];
  let start = sorted[0], end = sorted[0];
  for (let i = 1; i < sorted.length; i++) {
    if (sorted[i] === end + 1) { end = sorted[i]; }
    else { ranges.push(start === end ? `${start}` : `${start}-${end}`); start = sorted[i]; end = sorted[i]; }
  }
  ranges.push(start === end ? `${start}` : `${start}-${end}`);
  return ranges.join(", ");
}

// Split settings
const SplitSettings = ({ onChange, file }: { onChange: (p: ToolParams) => void; file?: File }) => {
  const [mode, setMode] = useState<"ranges" | "fixed">("ranges");
  const [selectedPages, setSelectedPages] = useState<Set<number>>(new Set());
  const [fixedRange, setFixedRange] = useState("2");
  const [mergeAfter, setMergeAfter] = useState(false);
  const [totalPages, setTotalPages] = useState(0);

  const handlePageToggle = useCallback((pageNum: number) => {
    setSelectedPages(prev => {
      const next = new Set(prev);
      next.has(pageNum) ? next.delete(pageNum) : next.add(pageNum);
      const ranges = pagesToRanges(next);
      onChange({ split_mode: "ranges", ranges, merge_after: mergeAfter });
      return next;
    });
  }, [onChange, mergeAfter]);

  const selectAll = () => {
    const all = new Set(Array.from({ length: totalPages }, (_, i) => i + 1));
    setSelectedPages(all);
    onChange({ split_mode: "ranges", ranges: pagesToRanges(all), merge_after: mergeAfter });
  };
  const selectNone = () => { setSelectedPages(new Set()); onChange({ split_mode: "ranges", ranges: "", merge_after: mergeAfter }); };

  return (
    <div className="space-y-4">
      <div>
        <label className="text-sm font-medium text-foreground">Split Mode</label>
        <div className="flex gap-2 mt-2">
          {[{ v: "ranges" as const, l: "Select Pages" }, { v: "fixed" as const, l: "Every N Pages" }].map((opt) => (
            <button key={opt.v} onClick={() => { setMode(opt.v); if (opt.v === "fixed") onChange({ split_mode: "fixed_range", fixed_range: parseInt(fixedRange), merge_after: mergeAfter }); }}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${mode === opt.v ? "bg-primary text-primary-foreground shadow-md" : "bg-muted text-muted-foreground hover:bg-accent"}`}>
              {opt.l}
            </button>
          ))}
        </div>
      </div>
      {mode === "ranges" ? (
        <>
          {file && (
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-sm text-muted-foreground">Click pages to select split points</span>
                <button onClick={selectAll} className="text-xs text-primary hover:underline">Select All</button>
                <button onClick={selectNone} className="text-xs text-muted-foreground hover:underline">Clear</button>
              </div>
              <PdfPagePreview file={file} selectedPages={selectedPages} onPageToggle={handlePageToggle} onTotalPages={setTotalPages} />
            </div>
          )}
          <p className="text-xs text-muted-foreground">Selected: {pagesToRanges(selectedPages) || "None"}</p>
        </>
      ) : (
        <div>
          <label className="text-sm font-medium text-foreground">Split every N pages</label>
          <input type="number" min="1" value={fixedRange} onChange={(e) => { setFixedRange(e.target.value); onChange({ split_mode: "fixed_range", fixed_range: parseInt(e.target.value), merge_after: mergeAfter }); }}
            className="w-full mt-1 rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring" />
        </div>
      )}
      <label className="flex items-center gap-2 cursor-pointer">
        <input type="checkbox" checked={mergeAfter} onChange={(e) => { setMergeAfter(e.target.checked); onChange(mode === "ranges" ? { split_mode: "ranges", ranges: pagesToRanges(selectedPages), merge_after: e.target.checked } : { split_mode: "fixed_range", fixed_range: parseInt(fixedRange), merge_after: e.target.checked }); }}
          className="rounded border-border" />
        <span className="text-sm text-foreground">Merge all splits into one PDF</span>
      </label>
    </div>
  );
};

// Remove pages with visual selection
const RemovePagesSettings = ({ onChange, file }: { onChange: (p: ToolParams) => void; file?: File }) => {
  const [selectedPages, setSelectedPages] = useState<Set<number>>(new Set());
  const [totalPages, setTotalPages] = useState(0);

  const handlePageToggle = useCallback((pageNum: number) => {
    setSelectedPages(prev => {
      const next = new Set(prev);
      next.has(pageNum) ? next.delete(pageNum) : next.add(pageNum);
      onChange({ remove_pages: pagesToRanges(next) });
      return next;
    });
  }, [onChange]);

  return (
    <div className="space-y-3">
      <p className="text-sm text-muted-foreground">Click pages you want to <strong className="text-destructive">remove</strong></p>
      {file && <PdfPagePreview file={file} selectedPages={selectedPages} onPageToggle={handlePageToggle} onTotalPages={setTotalPages} />}
      <p className="text-xs text-muted-foreground">Pages to remove: <span className="font-medium text-foreground">{pagesToRanges(selectedPages) || "None"}</span></p>
    </div>
  );
};

// Extract pages with visual selection
const ExtractPagesSettings = ({ onChange, file }: { onChange: (p: ToolParams) => void; file?: File }) => {
  const [selectedPages, setSelectedPages] = useState<Set<number>>(new Set());
  const [totalPages, setTotalPages] = useState(0);

  const handlePageToggle = useCallback((pageNum: number) => {
    setSelectedPages(prev => {
      const next = new Set(prev);
      next.has(pageNum) ? next.delete(pageNum) : next.add(pageNum);
      onChange({ ranges: pagesToRanges(next) });
      return next;
    });
  }, [onChange]);

  return (
    <div className="space-y-3">
      <p className="text-sm text-muted-foreground">Click pages you want to <strong className="text-primary">extract</strong></p>
      {file && <PdfPagePreview file={file} selectedPages={selectedPages} onPageToggle={handlePageToggle} onTotalPages={setTotalPages} />}
      <p className="text-xs text-muted-foreground">Pages to extract: <span className="font-medium text-foreground">{pagesToRanges(selectedPages) || "None"}</span></p>
    </div>
  );
};

// Compress settings
const CompressSettings = ({ onChange }: { onChange: (p: ToolParams) => void }) => {
  const [level, setLevel] = useState("recommended");
  return (
    <div>
      <label className="text-sm font-medium text-foreground">Compression Level</label>
      <div className="grid grid-cols-3 gap-2 mt-2">
        {[
          { v: "low", l: "Low", d: "Better quality" },
          { v: "recommended", l: "Recommended", d: "Good balance" },
          { v: "extreme", l: "Extreme", d: "Max compression" },
        ].map((opt) => (
          <button key={opt.v} onClick={() => { setLevel(opt.v); onChange({ compression_level: opt.v }); }}
            className={`p-3 rounded-xl text-center transition-all ${level === opt.v ? "bg-primary text-primary-foreground shadow-md" : "bg-muted text-muted-foreground hover:bg-accent"}`}>
            <p className="text-sm font-medium">{opt.l}</p>
            <p className="text-xs mt-0.5 opacity-70">{opt.d}</p>
          </button>
        ))}
      </div>
    </div>
  );
};

// Rotate with page preview
const RotateSettings = ({ onChange, file }: { onChange: (p: ToolParams) => void; file?: File }) => {
  const [angle, setAngle] = useState(90);
  const [selectedPages, setSelectedPages] = useState<Set<number>>(new Set());
  const [totalPages, setTotalPages] = useState(0);

  const handlePageToggle = useCallback((pageNum: number) => {
    setSelectedPages(prev => {
      const next = new Set(prev);
      next.has(pageNum) ? next.delete(pageNum) : next.add(pageNum);
      onChange({ rotate: angle, pages: pagesToRanges(next) || "all" });
      return next;
    });
  }, [onChange, angle]);

  return (
    <div className="space-y-4">
      <div>
        <label className="text-sm font-medium text-foreground">Rotation Angle</label>
        <div className="flex gap-2 mt-2">
          {[90, 180, 270].map((a) => (
            <button key={a} onClick={() => { setAngle(a); onChange({ rotate: a, pages: pagesToRanges(selectedPages) || "all" }); }}
              className={`flex-1 px-4 py-3 rounded-xl text-sm font-medium transition-all ${angle === a ? "bg-primary text-primary-foreground shadow-md" : "bg-muted text-muted-foreground hover:bg-accent"}`}>
              {a}°
            </button>
          ))}
        </div>
      </div>
      {file && (
        <div>
          <p className="text-sm text-muted-foreground mb-2">Select pages to rotate (leave empty for all)</p>
          <PdfPagePreview file={file} selectedPages={selectedPages} onPageToggle={handlePageToggle} onTotalPages={setTotalPages} />
        </div>
      )}
    </div>
  );
};

// Watermark settings
const WatermarkSettings = ({ onChange, file }: { onChange: (p: ToolParams) => void; file?: File }) => {
  const [text, setText] = useState("CONFIDENTIAL");
  const [fontSize, setFontSize] = useState(48);
  const [rotation, setRotation] = useState(45);
  const [opacity, setOpacity] = useState(50);

  useEffect(() => {
    onChange({ text, mosaic: 0, vertical_position: "middle", font_size: fontSize, font_color: "#000000", rotation, transparency: opacity, pages: "all" });
  }, []);

  const update = (t: string, fs: number, rot: number, op: number) => {
    onChange({ text: t, mosaic: 0, vertical_position: "middle", font_size: fs, font_color: "#000000", rotation: rot, transparency: op, pages: "all" });
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="text-sm font-medium text-foreground">Watermark Text</label>
        <input value={text} onChange={(e) => { setText(e.target.value); update(e.target.value, fontSize, rotation, opacity); }}
          className="w-full mt-1 rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring" />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-medium text-foreground">Font Size</label>
          <input type="number" min="8" max="120" value={fontSize}
            onChange={(e) => { const v = parseInt(e.target.value); setFontSize(v); update(text, v, rotation, opacity); }}
            className="w-full mt-1 rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring" />
        </div>
        <div>
          <label className="text-sm font-medium text-foreground">Rotation (°)</label>
          <input type="number" min="0" max="360" value={rotation}
            onChange={(e) => { const v = parseInt(e.target.value); setRotation(v); update(text, fontSize, v, opacity); }}
            className="w-full mt-1 rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring" />
        </div>
      </div>
      <div>
        <label className="text-sm font-medium text-foreground">Opacity: {opacity}%</label>
        <input type="range" min="10" max="100" value={opacity}
          onChange={(e) => { const v = parseInt(e.target.value); setOpacity(v); update(text, fontSize, rotation, v); }}
          className="w-full mt-1 accent-primary" />
      </div>
      {file && (
        <div>
          <p className="text-xs text-muted-foreground mb-2">Preview of your pages:</p>
          <PdfPagePreview file={file} selectable={false} />
        </div>
      )}
    </div>
  );
};

// Protect settings
const ProtectSettings = ({ onChange }: { onChange: (p: ToolParams) => void }) => {
  const [password, setPassword] = useState("");
  return (
    <div>
      <label className="text-sm font-medium text-foreground">Set Password</label>
      <input type="password" value={password} onChange={(e) => { setPassword(e.target.value); onChange({ password: e.target.value }); }}
        placeholder="Enter password to protect PDF" className="w-full mt-1 rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring" />
      <p className="text-xs text-muted-foreground mt-1">This password will be required to open the PDF.</p>
    </div>
  );
};

// Unlock settings
const UnlockSettings = ({ onChange }: { onChange: (p: ToolParams) => void }) => {
  const [password, setPassword] = useState("");
  return (
    <div>
      <label className="text-sm font-medium text-foreground">Current Password</label>
      <input type="password" value={password} onChange={(e) => { setPassword(e.target.value); onChange({ password: e.target.value }); }}
        placeholder="Enter the PDF's current password" className="w-full mt-1 rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring" />
    </div>
  );
};

// Page numbers settings
const PageNumberSettings = ({ onChange, file }: { onChange: (p: ToolParams) => void; file?: File }) => {
  const [position, setPosition] = useState("bottom-center");
  const [startingNumber, setStartingNumber] = useState(1);

  useEffect(() => {
    const [v, h] = position.split("-");
    onChange({ facing_pages: false, vertical_position: v, horizontal_position: h, starting_number: startingNumber, pages: "all" });
  }, []);

  return (
    <div className="space-y-4">
      <div>
        <label className="text-sm font-medium text-foreground">Position</label>
        <div className="grid grid-cols-3 gap-2 mt-2">
          {["bottom-left", "bottom-center", "bottom-right", "top-left", "top-center", "top-right"].map((pos) => (
            <button key={pos} onClick={() => { setPosition(pos); const [v, h] = pos.split("-"); onChange({ facing_pages: false, vertical_position: v, horizontal_position: h, starting_number: startingNumber, pages: "all" }); }}
              className={`px-3 py-2 rounded-xl text-xs font-medium transition-all capitalize ${position === pos ? "bg-primary text-primary-foreground shadow-md" : "bg-muted text-muted-foreground hover:bg-accent"}`}>
              {pos.replace("-", " ")}
            </button>
          ))}
        </div>
      </div>
      <div>
        <label className="text-sm font-medium text-foreground">Starting Number</label>
        <input type="number" min="1" value={startingNumber}
          onChange={(e) => { const v = parseInt(e.target.value); setStartingNumber(v); const [vp, hp] = position.split("-"); onChange({ facing_pages: false, vertical_position: vp, horizontal_position: hp, starting_number: v, pages: "all" }); }}
          className="w-full mt-1 rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring" />
      </div>
      {file && (
        <div>
          <p className="text-xs text-muted-foreground mb-2">Your pages:</p>
          <PdfPagePreview file={file} selectable={false} />
        </div>
      )}
    </div>
  );
};

// Organize (reorder) - drag and drop
const OrganizeSettings = ({ onChange, file }: { onChange: (p: ToolParams) => void; file?: File }) => {
  const handleOrderChange = useCallback((order: number[]) => {
    // Convert to ranges string that iLoveAPI understands
    onChange({ ranges: order.join(", ") });
  }, [onChange]);

  return (
    <div className="space-y-3">
      {file ? (
        <DragReorderPages file={file} onOrderChange={handleOrderChange} />
      ) : (
        <p className="text-sm text-muted-foreground">Upload a PDF to start reordering pages.</p>
      )}
    </div>
  );
};

const noSettingsTools = ["merge", "repair", "ocr", "jpg-to-pdf", "word-to-pdf", "ppt-to-pdf", "excel-to-pdf", "html-to-pdf", "pdf-to-jpg", "pdf-to-word", "pdf-to-ppt", "pdf-to-excel", "pdf-to-pdfa"];

export function hasToolSettings(toolId: string): boolean {
  return !noSettingsTools.includes(toolId);
}

const ToolSettings = ({ toolId, file, onChange }: ToolSettingsProps) => {
  const settingsMap: Record<string, JSX.Element> = {
    split: <SplitSettings onChange={onChange} file={file} />,
    "remove-pages": <RemovePagesSettings onChange={onChange} file={file} />,
    "extract-pages": <ExtractPagesSettings onChange={onChange} file={file} />,
    compress: <CompressSettings onChange={onChange} />,
    rotate: <RotateSettings onChange={onChange} file={file} />,
    watermark: <WatermarkSettings onChange={onChange} file={file} />,
    protect: <ProtectSettings onChange={onChange} />,
    unlock: <UnlockSettings onChange={onChange} />,
    "page-numbers": <PageNumberSettings onChange={onChange} file={file} />,
    sort: <OrganizeSettings onChange={onChange} file={file} />,
  };

  const settings = settingsMap[toolId];
  if (!settings) return null;

  return (
    <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-2xl mt-6">
      <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <Settings2 className="h-5 w-5 text-primary" />
          <h3 className="font-display font-semibold text-foreground">Settings</h3>
        </div>
        {settings}
      </div>
    </motion.div>
  );
};

export default ToolSettings;
