import type { Field, Kind } from "./types";

const MAX_BYTES = 12 * 1024 * 1024;
const PDF_PAGES = 30;
const OCR_MS = 50_000;

export type LoadedFile = {
  text: string;
  kind: Kind;
  fields: Field[];
  algorithmic: boolean;
  warnings: string[];
  imageUrl?: string;
  filename: string;
};

type Hooks = {
  onStatus?: (message: string) => void;
  forceOcr?: boolean;
};

export async function inspectFile(file: File, hooks: Hooks = {}): Promise<LoadedFile> {
  if (file.size > MAX_BYTES) {
    throw new Error("12MB보다 큰 파일은 열 수 없습니다. 더 작은 파일로 저장해 주세요.");
  }
  const kind = sniff(file);
  if (kind === "pdf") return readPdf(file, hooks);
  if (kind === "docx") return readDocx(file);
  if (kind === "image") return readImage(file, hooks);
  const text = await file.text();
  return {
    text,
    kind: "text",
    ...pack(file, [], false),
    warnings: [],
  };
}

function pack(file: File, fields: Field[], algorithmic: boolean): Pick<LoadedFile, "fields" | "algorithmic" | "filename"> {
  const next = [...fields, { label: "filename", value: file.name }];
  if (algorithmic) next.push({ label: "C2PA", value: "있음" });
  return { fields: next, algorithmic, filename: file.name };
}

function sniff(file: File): "pdf" | "docx" | "image" | "text" {
  const name = file.name.toLowerCase();
  if (file.type === "application/pdf" || name.endsWith(".pdf")) return "pdf";
  if (name.endsWith(".docx") || file.type.includes("wordprocessingml")) return "docx";
  if (file.type.startsWith("image/") || /\.(png|jpe?g|webp|gif)$/.test(name)) return "image";
  return "text";
}

async function readDocx(file: File): Promise<LoadedFile> {
  const { default: JSZip } = await import("jszip");
  const zip = await JSZip.loadAsync(await file.arrayBuffer());
  const documentXml = await zip.file("word/document.xml")?.async("string");
  if (!documentXml) throw new Error("Word 문서에서 본문을 찾지 못했습니다.");
  const fields: Field[] = [];
  const core = await zip.file("docProps/core.xml")?.async("string");
  const app = await zip.file("docProps/app.xml")?.async("string");
  if (core) fields.push(...xmlFields(core));
  if (app) fields.push(...xmlFields(app));
  return {
    text: docxParagraphs(documentXml),
    kind: "document",
    ...pack(file, fields, false),
    warnings: [],
  };
}

function docxParagraphs(xml: string): string {
  return xml
    .split(/<\/w:p>/)
    .map((part) => {
      const bits = [...part.matchAll(/<w:t[^>]*>([^<]*)<\/w:t>/g)].map((match) => decodeXml(match[1] ?? ""));
      return bits.join("");
    })
    .map((line) => line.trim())
    .filter(Boolean)
    .join("\n");
}

function xmlFields(xml: string): Field[] {
  const fields: Field[] = [];
  const re = /<([A-Za-z0-9]+):([A-Za-z0-9]+)[^>]*>([^<]{1,400})<\/\1:\2>/g;
  for (const match of xml.matchAll(re)) {
    const key = match[2] ?? "";
    const value = decodeXml(match[3] ?? "").trim();
    if (value) fields.push({ label: key, value });
  }
  return fields;
}

function decodeXml(value: string): string {
  return value
    .replaceAll("&" + "amp;", "&")
    .replaceAll("&" + "lt;", "<")
    .replaceAll("&" + "gt;", ">")
    .replaceAll("&" + "quot;", '"')
    .replaceAll("&" + "apos;", "'");
}

async function readPdf(file: File, hooks: Hooks): Promise<LoadedFile> {
  hooks.onStatus?.("문서를 읽는 중입니다");
  const pdfjs = await import("pdfjs-dist");
  const worker = await import("pdfjs-dist/build/pdf.worker.min.mjs?url");
  pdfjs.GlobalWorkerOptions.workerSrc = worker.default;
  const data = new Uint8Array(await file.arrayBuffer());
  const task = pdfjs.getDocument({ data });
  try {
    const pdf = await task.promise;
    const warnings: string[] = [];
    const pageCount = Math.min(pdf.numPages, PDF_PAGES);
    if (pdf.numPages > PDF_PAGES) warnings.push(`앞 ${PDF_PAGES}페이지만 읽었습니다.`);
    const fields: Field[] = [];
    const meta = await pdf.getMetadata().catch(() => null);
    const info = (meta?.info ?? {}) as Record<string, unknown>;
    for (const [key, value] of Object.entries(info)) {
      if (typeof value === "string" && value.trim()) fields.push({ label: key, value: value.trim().slice(0, 500) });
    }
    const chunks: string[] = [];
    for (let i = 1; i <= pageCount; i += 1) {
      const page = await pdf.getPage(i);
      const content = await page.getTextContent();
      const line = content.items
        .map((item) => (item && typeof item === "object" && "str" in item ? String(item.str) : ""))
        .join(" ")
        .replace(/\s+/g, " ")
        .trim();
      if (line) chunks.push(line);
    }
    let text = chunks.join("\n");
    if (text.replace(/\s/g, "").length < 40) {
      hooks.onStatus?.("글자가 거의 없어 앞 페이지를 그림으로 다시 읽습니다");
      const ocr = await ocrPdfPages(pdf, Math.min(2, pageCount), hooks);
      if (ocr.text.trim()) {
        text = ocr.text;
        if (ocr.confidence < 40) warnings.push("글자 인식 결과가 불안정합니다. 표시된 문장을 원본과 비교하세요.");
      } else {
        warnings.push("문서에서 글자를 거의 찾지 못했습니다.");
      }
    }
    const algorithmic = hasC2pa(data);
    return {
      text,
      kind: "document",
      ...pack(file, fields, algorithmic),
      warnings,
    };
  } finally {
    await task.destroy().catch(() => undefined);
  }
}

async function ocrPdfPages(
  pdf: { getPage: (n: number) => Promise<any> },
  pages: number,
  hooks: Hooks,
): Promise<{ text: string; confidence: number }> {
  const parts: string[] = [];
  let confidence = 0;
  for (let i = 1; i <= pages; i += 1) {
    const page = await pdf.getPage(i);
    const viewport = page.getViewport({ scale: 1.4 });
    const canvas = document.createElement("canvas");
    canvas.width = Math.ceil(viewport.width);
    canvas.height = Math.ceil(viewport.height);
    const ctx = canvas.getContext("2d");
    if (!ctx) continue;
    await page.render({ canvas, canvasContext: ctx, viewport }).promise;
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/png"));
    if (!blob) continue;
    const read = await recognize(blob, hooks);
    confidence = read.confidence;
    if (read.text.trim()) parts.push(read.text.trim());
  }
  return { text: parts.join("\n"), confidence };
}

async function readImage(file: File, hooks: Hooks): Promise<LoadedFile> {
  hooks.onStatus?.("이미지 정보를 읽는 중입니다");
  const buf = new Uint8Array(await file.arrayBuffer());
  const fields: Field[] = [...pngTexts(buf)];
  try {
    const exifr = await import("exifr");
    const parse = exifr.default?.parse ?? exifr.parse;
    const parsed = await parse(file, { tiff: true, xmp: true, iptc: true, mergeOutput: true });
    if (parsed && typeof parsed === "object") flatten(parsed, "", fields, 0);
  } catch {
    /* metadata is optional */
  }
  const pixel = await pixelStats(file).catch(() => undefined);
  const algorithmic = hasC2pa(buf);
  const screenshot =
    hooks.forceOcr ||
    /screenshot|screen.?shot|캡처|capture/i.test(file.name) ||
    (pixel ? pixel.flatRatio >= 0.7 && pixel.edgeMean < 22 : false);
  const warnings: string[] = [];
  let text = "";
  if (screenshot) {
    const read = await recognize(file, hooks);
    text = read.text.trim();
    if (read.confidence < 40 && text) warnings.push("글자 인식 결과가 불안정합니다. 표시된 문장을 화면과 비교하세요.");
    if (!text) warnings.push("화면에서 글자를 읽지 못했습니다.");
  }
  return {
    text,
    kind: screenshot ? "screenshot" : "image",
    ...pack(file, fields, algorithmic),
    warnings,
    imageUrl: URL.createObjectURL(file),
  };
}

export async function pixelStats(file: Blob): Promise<{ flatRatio: number; edgeMean: number }> {
  const bitmap = await createImageBitmap(file);
  const w = 48;
  const h = 48;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) {
    bitmap.close();
    return { flatRatio: 0, edgeMean: 0 };
  }
  ctx.drawImage(bitmap, 0, 0, w, h);
  bitmap.close();
  const data = ctx.getImageData(0, 0, w, h).data;
  const luma = (x: number, y: number) => {
    const i = (y * w + x) * 4;
    return (data[i] ?? 0) * 0.2126 + (data[i + 1] ?? 0) * 0.7152 + (data[i + 2] ?? 0) * 0.0722;
  };
  let flat = 0;
  let edge = 0;
  let n = 0;
  for (let y = 0; y < h; y += 1) {
    for (let x = 0; x < w - 1; x += 1) {
      const d = Math.abs(luma(x, y) - luma(x + 1, y));
      edge += d;
      if (d < 5) flat += 1;
      n += 1;
    }
  }
  return { flatRatio: n ? flat / n : 0, edgeMean: n ? edge / n : 0 };
}

async function recognize(file: Blob, hooks: Hooks): Promise<{ text: string; confidence: number }> {
  hooks.onStatus?.("글자 인식 준비 중입니다");
  const { createWorker } = await import("tesseract.js");
  const worker = await createWorker("kor+eng", 1, {
    logger: (message) => {
      if (message.status === "recognizing text" && typeof message.progress === "number") {
        hooks.onStatus?.(`글자를 인식하는 중입니다 · ${Math.round(message.progress * 100)}%`);
      }
    },
  });
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    const result = await Promise.race([
      worker.recognize(file),
      new Promise<never>((_, reject) => {
        timer = setTimeout(() => reject(new Error("글자 인식 시간이 너무 깁니다. 중단했습니다.")), OCR_MS);
      }),
    ]);
    return {
      text: result.data.text ?? "",
      confidence: result.data.confidence ?? 0,
    };
  } finally {
    if (timer) clearTimeout(timer);
    await worker.terminate().catch(() => undefined);
  }
}

function pngTexts(buf: Uint8Array): Field[] {
  const sig = [137, 80, 78, 71, 13, 10, 26, 10];
  if (buf.length < 8 || sig.some((byte, i) => buf[i] !== byte)) return [];
  const view = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
  const fields: Field[] = [];
  let o = 8;
  while (o + 12 <= buf.length) {
    const len = view.getUint32(o);
    if (len < 0 || o + 12 + len > buf.length) break;
    const type = String.fromCharCode(buf[o + 4] ?? 0, buf[o + 5] ?? 0, buf[o + 6] ?? 0, buf[o + 7] ?? 0);
    const data = buf.subarray(o + 8, o + 8 + len);
    if (type === "tEXt") {
      const zero = data.indexOf(0);
      if (zero > 0) {
        fields.push({
          label: decodeBytes(data.subarray(0, zero)),
          value: decodeBytes(data.subarray(zero + 1)).slice(0, 800),
        });
      }
    } else if (type === "iTXt") {
      const parsed = parseItxt(data);
      if (parsed) fields.push(parsed);
    }
    o += 12 + len;
    if (type === "IEND") break;
  }
  return fields;
}

function parseItxt(data: Uint8Array): Field | null {
  const zero = data.indexOf(0);
  if (zero <= 0 || zero + 2 >= data.length) return null;
  if (data[zero + 1] !== 0) return null;
  const key = decodeBytes(data.subarray(0, zero));
  let i = zero + 2;
  const langEnd = data.indexOf(0, i);
  if (langEnd < 0) return null;
  i = langEnd + 1;
  const transEnd = data.indexOf(0, i);
  if (transEnd < 0) return null;
  const value = decodeBytes(data.subarray(transEnd + 1)).slice(0, 800);
  if (!key || !value) return null;
  return { label: key, value };
}

function decodeBytes(data: Uint8Array): string {
  return new TextDecoder("utf-8", { fatal: false }).decode(data).replace(/\0/g, "").trim();
}

function flatten(value: unknown, prefix: string, out: Field[], depth: number) {
  if (depth > 3 || value == null) return;
  if (typeof value === "string" || typeof value === "number" || typeof value === "boolean") {
    const text = String(value).trim();
    if (text && text.length < 500 && prefix) out.push({ label: prefix, value: text });
    return;
  }
  if (typeof value === "object" && !ArrayBuffer.isView(value)) {
    for (const [key, child] of Object.entries(value as Record<string, unknown>)) {
      if (key === "thumbnail" || key === "MakerNote" || key === "UserComment") continue;
      flatten(child, prefix ? `${prefix}.${key}` : key, out, depth + 1);
    }
  }
}

function hasC2pa(buf: Uint8Array): boolean {
  return hasAscii(buf, "c2pa") || hasAscii(buf, "C2PA") || hasAscii(buf, "JUMBF");
}

function hasAscii(buf: Uint8Array, ascii: string): boolean {
  const n = ascii.length;
  if (buf.length < n) return false;
  const codes = [...ascii].map((char) => char.charCodeAt(0));
  const first = codes[0] ?? 0;
  outer: for (let i = 0; i <= buf.length - n; i += 1) {
    if (buf[i] !== first) continue;
    for (let j = 1; j < n; j += 1) {
      if (buf[i + j] !== codes[j]) continue outer;
    }
    return true;
  }
  return false;
}
