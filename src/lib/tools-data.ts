import {
  Merge,
  Scissors,
  FileDown,
  FileUp,
  RotateCw,
  Droplets,
  Lock,
  Unlock,
  FileText,
  Image,
  Stamp,
  PenTool,
  FileSpreadsheet,
  Presentation,
  BookOpen,
  SortAsc,
  Trash2,
  FileOutput,
  ScanLine,
  Wrench,
  FileSearch,
  Crop,
  Languages,
  GitCompare,
  EyeOff,
  Code,
  type LucideIcon,
} from "lucide-react";

export interface PdfTool {
  id: string;
  name: string;
  description: string;
  icon: LucideIcon;
  color: string;
  bgColor: string;
  category: "organize" | "optimize" | "convert-to" | "convert-from" | "edit" | "security" | "intelligence";
}

export const pdfTools: PdfTool[] = [
  // ORGANIZE
  { id: "merge", name: "Merge PDF", description: "Combine multiple PDFs into one file", icon: Merge, color: "text-tool-merge", bgColor: "bg-tool-merge/10", category: "organize" },
  { id: "split", name: "Split PDF", description: "Separate one PDF into multiple files", icon: Scissors, color: "text-tool-split", bgColor: "bg-tool-split/10", category: "organize" },
  { id: "remove-pages", name: "Remove Pages", description: "Delete unwanted pages from your PDF", icon: Trash2, color: "text-tool-merge", bgColor: "bg-tool-merge/10", category: "organize" },
  { id: "extract-pages", name: "Extract Pages", description: "Extract specific pages from a PDF", icon: FileOutput, color: "text-tool-split", bgColor: "bg-tool-split/10", category: "organize" },
  { id: "sort", name: "Organize PDF", description: "Reorder, delete or add pages to your PDF", icon: SortAsc, color: "text-tool-split", bgColor: "bg-tool-split/10", category: "organize" },
  { id: "scan-to-pdf", name: "Scan to PDF", description: "Capture documents with your camera", icon: ScanLine, color: "text-tool-merge", bgColor: "bg-tool-merge/10", category: "organize" },

  // OPTIMIZE
  { id: "compress", name: "Compress PDF", description: "Reduce file size while maintaining quality", icon: FileDown, color: "text-tool-compress", bgColor: "bg-tool-compress/10", category: "optimize" },
  { id: "repair", name: "Repair PDF", description: "Fix corrupted or damaged PDF files", icon: Wrench, color: "text-tool-compress", bgColor: "bg-tool-compress/10", category: "optimize" },
  { id: "ocr", name: "OCR PDF", description: "Make scanned PDFs searchable with OCR", icon: FileSearch, color: "text-tool-compress", bgColor: "bg-tool-compress/10", category: "optimize" },

  // CONVERT TO PDF
  { id: "jpg-to-pdf", name: "JPG to PDF", description: "Convert images to PDF documents", icon: Image, color: "text-tool-convert", bgColor: "bg-tool-convert/10", category: "convert-to" },
  { id: "word-to-pdf", name: "Word to PDF", description: "Convert Word documents to PDF format", icon: FileUp, color: "text-tool-convert", bgColor: "bg-tool-convert/10", category: "convert-to" },
  { id: "ppt-to-pdf", name: "PowerPoint to PDF", description: "Convert presentations to PDF", icon: Presentation, color: "text-tool-convert", bgColor: "bg-tool-convert/10", category: "convert-to" },
  { id: "excel-to-pdf", name: "Excel to PDF", description: "Convert spreadsheets to PDF", icon: FileSpreadsheet, color: "text-tool-convert", bgColor: "bg-tool-convert/10", category: "convert-to" },
  { id: "html-to-pdf", name: "HTML to PDF", description: "Convert web pages to PDF", icon: Code, color: "text-tool-convert", bgColor: "bg-tool-convert/10", category: "convert-to" },

  // CONVERT FROM PDF
  { id: "pdf-to-jpg", name: "PDF to JPG", description: "Extract images from your PDF documents", icon: Image, color: "text-tool-convert", bgColor: "bg-tool-convert/10", category: "convert-from" },
  { id: "pdf-to-word", name: "PDF to Word", description: "Convert PDF documents to editable Word files", icon: FileText, color: "text-tool-convert", bgColor: "bg-tool-convert/10", category: "convert-from" },
  { id: "pdf-to-ppt", name: "PDF to PowerPoint", description: "Convert PDF to PowerPoint presentations", icon: Presentation, color: "text-tool-convert", bgColor: "bg-tool-convert/10", category: "convert-from" },
  { id: "pdf-to-excel", name: "PDF to Excel", description: "Convert PDF tables to Excel spreadsheets", icon: FileSpreadsheet, color: "text-tool-convert", bgColor: "bg-tool-convert/10", category: "convert-from" },
  { id: "pdf-to-pdfa", name: "PDF to PDF/A", description: "Convert to archival PDF format", icon: FileText, color: "text-tool-convert", bgColor: "bg-tool-convert/10", category: "convert-from" },

  // EDIT
  { id: "rotate", name: "Rotate PDF", description: "Rotate pages in your PDF document", icon: RotateCw, color: "text-tool-edit", bgColor: "bg-tool-edit/10", category: "edit" },
  { id: "page-numbers", name: "Add Page Numbers", description: "Add page numbers to your PDF document", icon: BookOpen, color: "text-tool-edit", bgColor: "bg-tool-edit/10", category: "edit" },
  { id: "watermark", name: "Add Watermark", description: "Stamp text or images over your PDF pages", icon: Droplets, color: "text-tool-edit", bgColor: "bg-tool-edit/10", category: "edit" },
  { id: "crop", name: "Crop PDF", description: "Crop and resize PDF pages", icon: Crop, color: "text-tool-edit", bgColor: "bg-tool-edit/10", category: "edit" },
  { id: "edit-pdf", name: "Edit PDF", description: "Add text, shapes, images and annotations", icon: PenTool, color: "text-tool-edit", bgColor: "bg-tool-edit/10", category: "edit" },

  // SECURITY
  { id: "unlock", name: "Unlock PDF", description: "Remove password protection from PDF", icon: Unlock, color: "text-tool-security", bgColor: "bg-tool-security/10", category: "security" },
  { id: "protect", name: "Protect PDF", description: "Add password protection to your PDF", icon: Lock, color: "text-tool-security", bgColor: "bg-tool-security/10", category: "security" },
  { id: "sign", name: "Sign PDF", description: "Add your signature to PDF documents", icon: Stamp, color: "text-tool-edit", bgColor: "bg-tool-edit/10", category: "security" },
  { id: "redact", name: "Redact PDF", description: "Permanently remove sensitive content", icon: EyeOff, color: "text-tool-security", bgColor: "bg-tool-security/10", category: "security" },
  { id: "compare", name: "Compare PDF", description: "Compare two PDFs side by side", icon: GitCompare, color: "text-tool-security", bgColor: "bg-tool-security/10", category: "security" },

  // INTELLIGENCE
  { id: "translate", name: "Translate PDF", description: "Translate PDF documents to other languages", icon: Languages, color: "text-tool-edit", bgColor: "bg-tool-edit/10", category: "intelligence" },
];

export const categories = [
  { id: "organize", label: "Organize PDF" },
  { id: "optimize", label: "Optimize PDF" },
  { id: "convert-to", label: "Convert to PDF" },
  { id: "convert-from", label: "Convert from PDF" },
  { id: "edit", label: "Edit PDF" },
  { id: "security", label: "PDF Security" },
  { id: "intelligence", label: "PDF Intelligence" },
] as const;
