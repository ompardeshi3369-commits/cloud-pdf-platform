import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version, x-iloveapi-token',
};

const ILOVEAPI_BASE = "https://api.ilovepdf.com/v1";

// Map our tool IDs to iLoveAPI tool names
const toolMap: Record<string, string> = {
  merge: "merge",
  split: "split",
  compress: "compress",
  "pdf-to-jpg": "pdfjpg",
  "jpg-to-pdf": "imagepdf",
  "pdf-to-word": "pdfoffice",
  "word-to-pdf": "officepdf",
  "pdf-to-ppt": "pdfoffice",
  "ppt-to-pdf": "officepdf",
  "pdf-to-excel": "pdfoffice",
  "excel-to-pdf": "officepdf",
  rotate: "rotate",
  watermark: "watermark",
  "page-numbers": "pagenumber",
  unlock: "unlock",
  protect: "protect",
  repair: "repair",
  "html-to-pdf": "htmlpdf",
  "pdf-to-pdfa": "pdfa",
  ocr: "pdfocr",
  "remove-pages": "split",
  "extract-pages": "split",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  const ILOVEAPI_PUBLIC_KEY = Deno.env.get("ILOVEAPI_PUBLIC_KEY");
  if (!ILOVEAPI_PUBLIC_KEY) {
    return new Response(JSON.stringify({ error: "ILOVEAPI_PUBLIC_KEY is not configured" }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  try {
    const { action, toolId, taskId, server, files, params } = await req.json();

    // Step 1: Authenticate and get token
    if (action === "auth") {
      const res = await fetch(`${ILOVEAPI_BASE}/auth`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ public_key: ILOVEAPI_PUBLIC_KEY }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(`Auth failed [${res.status}]: ${JSON.stringify(data)}`);
      return new Response(JSON.stringify(data), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Step 2: Start a task
    if (action === "start") {
      const apiTool = toolMap[toolId];
      if (!apiTool) throw new Error(`Unsupported tool: ${toolId}`);

      // We need the token from auth step
      const token = req.headers.get("x-iloveapi-token");
      if (!token) throw new Error("Missing x-iloveapi-token header");

      const res = await fetch(`${ILOVEAPI_BASE}/start/${apiTool}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(`Start failed [${res.status}]: ${JSON.stringify(data)}`);
      return new Response(JSON.stringify(data), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Step 3: Upload file (receives base64)
    if (action === "upload") {
      const token = req.headers.get("x-iloveapi-token");
      if (!token) throw new Error("Missing x-iloveapi-token header");

      const formData = new FormData();
      formData.append("task", taskId);
      formData.append("cloud_file", files[0].data); // base64
      // For local file upload we send as file content
      const blob = base64ToBlob(files[0].data, "application/pdf");
      const uploadForm = new FormData();
      uploadForm.append("task", taskId);
      uploadForm.append("file", blob, files[0].name);

      const res = await fetch(`https://${server}/v1/upload`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: uploadForm,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(`Upload failed [${res.status}]: ${JSON.stringify(data)}`);
      return new Response(JSON.stringify(data), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Step 4: Process
    if (action === "process") {
      const token = req.headers.get("x-iloveapi-token");
      if (!token) throw new Error("Missing x-iloveapi-token header");
      const apiTool = toolMap[toolId];

      const body: Record<string, unknown> = {
        task: taskId,
        tool: apiTool,
        files: files,
        ...params,
      };

      const res = await fetch(`https://${server}/v1/process`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(`Process failed [${res.status}]: ${JSON.stringify(data)}`);
      return new Response(JSON.stringify(data), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Step 5: Download - stream binary directly
    if (action === "download") {
      const token = req.headers.get("x-iloveapi-token");
      if (!token) throw new Error("Missing x-iloveapi-token header");

      const res = await fetch(`https://${server}/v1/download/${taskId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(`Download failed [${res.status}]: ${text}`);
      }

      return new Response(res.body, {
        headers: {
          ...corsHeaders,
          "Content-Type": "application/octet-stream",
          "Content-Disposition": `attachment; filename="processed.pdf"`,
        },
      });
    }

    throw new Error(`Unknown action: ${action}`);
  } catch (error: unknown) {
    console.error("iLoveAPI error:", error);
    const message = error instanceof Error ? error.message : "Unknown error";
    return new Response(JSON.stringify({ error: message }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});

function base64ToBlob(base64: string, mime: string): Blob {
  // Remove data URL prefix if present
  const cleanBase64 = base64.includes(",") ? base64.split(",")[1] : base64;
  const byteCharacters = atob(cleanBase64);
  const byteNumbers = new Array(byteCharacters.length);
  for (let i = 0; i < byteCharacters.length; i++) {
    byteNumbers[i] = byteCharacters.charCodeAt(i);
  }
  return new Blob([new Uint8Array(byteNumbers)], { type: mime });
}
