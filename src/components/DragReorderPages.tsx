import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { Loader2, GripVertical } from "lucide-react";
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  useSortable,
  rectSortingStrategy,
  arrayMove,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import * as pdfjsLib from "pdfjs-dist";

pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.4.168/pdf.worker.min.mjs`;

interface PageItem {
  id: string;
  pageNum: number;
  originalNum: number;
  dataUrl: string;
}

interface DraggablePageProps {
  item: PageItem;
}

const DraggablePage = ({ item }: DraggablePageProps) => {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: item.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 50 : 0,
    opacity: isDragging ? 0.8 : 1,
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}
      className={`relative rounded-xl overflow-hidden border-2 cursor-grab active:cursor-grabbing transition-shadow ${isDragging ? "border-primary shadow-2xl shadow-primary/30 scale-105" : "border-border hover:border-primary/40"}`}>
      <img src={item.dataUrl} alt={`Page ${item.originalNum}`} className="w-full aspect-[3/4] object-cover bg-card" />
      <div className="absolute top-1 left-1/2 -translate-x-1/2 flex items-center gap-1 bg-background/80 backdrop-blur-sm px-2 py-0.5 rounded-full">
        <GripVertical className="h-3 w-3 text-muted-foreground" />
        <span className="text-[10px] font-bold text-foreground">{item.originalNum}</span>
      </div>
    </div>
  );
};

interface DragReorderPagesProps {
  file: File;
  onOrderChange: (order: number[]) => void;
}

const DragReorderPages = ({ file, onOrderChange }: DragReorderPagesProps) => {
  const [pages, setPages] = useState<PageItem[]>([]);
  const [loading, setLoading] = useState(true);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } })
  );

  const loadPages = useCallback(async () => {
    setLoading(true);
    try {
      const arrayBuffer = await file.arrayBuffer();
      const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d")!;
      const items: PageItem[] = [];

      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const viewport = page.getViewport({ scale: 0.4 });
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        await page.render({ canvasContext: ctx, viewport }).promise;
        items.push({
          id: `page-${i}`,
          pageNum: i,
          originalNum: i,
          dataUrl: canvas.toDataURL("image/jpeg", 0.7),
        });
      }
      setPages(items);
      onOrderChange(items.map((p) => p.originalNum));
    } catch (err) {
      console.error("Failed to load pages:", err);
    } finally {
      setLoading(false);
    }
  }, [file, onOrderChange]);

  useEffect(() => { loadPages(); }, [loadPages]);

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    setPages((prev) => {
      const oldIndex = prev.findIndex((p) => p.id === active.id);
      const newIndex = prev.findIndex((p) => p.id === over.id);
      const newOrder = arrayMove(prev, oldIndex, newIndex);
      onOrderChange(newOrder.map((p) => p.originalNum));
      return newOrder;
    });
  };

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
      <p className="text-sm text-muted-foreground mb-3">
        Drag and drop pages to reorder them. The new order will be applied when you process.
      </p>
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={pages.map((p) => p.id)} strategy={rectSortingStrategy}>
          <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 gap-3">
            {pages.map((page, index) => (
              <div key={page.id} className="relative">
                <DraggablePage item={page} />
                <span className="absolute bottom-1 left-1/2 -translate-x-1/2 text-[9px] font-medium bg-primary/90 text-primary-foreground px-2 py-0.5 rounded-full">
                  → {index + 1}
                </span>
              </div>
            ))}
          </div>
        </SortableContext>
      </DndContext>
      <p className="text-xs text-muted-foreground mt-3">
        New order: {pages.map((p) => p.originalNum).join(", ")}
      </p>
    </div>
  );
};

export default DragReorderPages;
