"use client";

import { ChangeEvent, DragEvent, useEffect, useRef, useState } from "react";
import { CheckCircle2, Database, FileSpreadsheet, FileText, LoaderCircle, Trash2, UploadCloud, X } from "lucide-react";
import { removeSalesDataset, saveSalesDataset, toSalesRecords } from "@/lib/sales-data";

type Category = "Sales Data" | "Inventory Data" | "Customer Data" | "Customer Reviews";
type FileType = "csv" | "xlsx";
type UploadedFile = { id: number; name: string; category: Category; date: string; status: "Imported"; type: FileType; size: number; parsedData?: string[][] };
type PendingFile = { file: File; type: FileType; parsedData: string[][] };

const storageKey = "agentgrid-data-center-files";
const maxFileSize = 1024 * 1024;
const categories: { name: Category; description: string; icon: typeof FileText; color: string }[] = [
  { name: "Sales Data", description: "Orders, revenue, and product performance data.", icon: FileSpreadsheet, color: "bg-indigo-50 text-indigo-600" },
  { name: "Inventory Data", description: "Stock levels, suppliers, and product catalog data.", icon: Database, color: "bg-violet-50 text-violet-600" },
  { name: "Customer Data", description: "Customer profiles, segments, and purchase history.", icon: FileText, color: "bg-blue-50 text-blue-600" },
  { name: "Customer Reviews", description: "Ratings, feedback, and customer sentiment data.", icon: FileText, color: "bg-emerald-50 text-emerald-600" },
];
const initialFiles: UploadedFile[] = [
  { id: 1, name: "sales_q4_2026.csv", category: "Sales Data", date: "Dec 04, 2026", status: "Imported", type: "csv", size: 184000 },
  { id: 2, name: "current_inventory.xlsx", category: "Inventory Data", date: "Dec 02, 2026", status: "Imported", type: "xlsx", size: 256000 },
  { id: 3, name: "customer_segments.csv", category: "Customer Data", date: "Nov 28, 2026", status: "Imported", type: "csv", size: 142000 },
  { id: 4, name: "product_reviews.csv", category: "Customer Reviews", date: "Nov 26, 2026", status: "Imported", type: "csv", size: 98000 },
];

function formatFileSize(bytes: number) { return bytes < maxFileSize ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / maxFileSize).toFixed(1)} MB`; }

function parseCsv(content: string): string[][] | null {
  const rows: string[][] = []; let row: string[] = []; let cell = ""; let quoted = false;
  for (let index = 0; index < content.length; index += 1) {
    const char = content[index]; const next = content[index + 1];
    if (char === '"' && quoted && next === '"') { cell += '"'; index += 1; }
    else if (char === '"') quoted = !quoted;
    else if (char === "," && !quoted) { row.push(cell.trim()); cell = ""; }
    else if ((char === "\n" || char === "\r") && !quoted) { if (char === "\r" && next === "\n") index += 1; row.push(cell.trim()); if (row.some(Boolean)) rows.push(row); row = []; cell = ""; }
    else cell += char;
  }
  if (quoted) return null;
  row.push(cell.trim()); if (row.some(Boolean)) rows.push(row);
  return rows.length > 1 && rows[0].some(Boolean) ? rows : null;
}

export default function DataCenterPage() {
  const inputRef = useRef<HTMLInputElement>(null);
  const nextId = useRef(initialFiles.length);
  const [category, setCategory] = useState<Category>("Sales Data");
  const [pending, setPending] = useState<PendingFile | null>(null);
  const [files, setFiles] = useState<UploadedFile[]>(initialFiles);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let savedFiles: UploadedFile[] | null = null;
    try {
      const saved = window.localStorage.getItem(storageKey);
      const parsed = saved ? JSON.parse(saved) as UploadedFile[] : null;
      savedFiles = Array.isArray(parsed) ? parsed : null;
      if (savedFiles) nextId.current = Math.max(0, ...savedFiles.map((file) => file.id));
    } catch {
      window.localStorage.removeItem(storageKey);
    }
    const timer = window.setTimeout(() => {
      if (savedFiles) setFiles(savedFiles);
      setLoaded(true);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(files));
    } catch {
      window.setTimeout(() => setError("Unable to save this upload in browser storage. Try a smaller file."), 0);
    }
  }, [files, loaded]);

  const selectFile = async (file?: File) => {
    if (!file) return;
    const type = file.name.split(".").pop()?.toLowerCase();
    if (type !== "csv" && type !== "xlsx") return setError("Unsupported file type. Please select a CSV or XLSX file.");
    if (file.size === 0) return setError("This file is empty. Choose a file with a header and at least one data row.");
    if (file.size > maxFileSize) return setError("This file is too large. Choose a CSV or XLSX file smaller than 1 MB.");
    setError(""); setStatus("");
    if (type === "csv") { const parsedData = parseCsv(await file.text()); if (!parsedData) return setError("This CSV appears empty or malformed. Check its headers and quoted values."); if (category === "Sales Data") { const result = toSalesRecords(parsedData); if (result.error) return setError(result.error); } setPending({ file, type, parsedData }); return; }
    const signature = new Uint8Array(await file.slice(0, 2).arrayBuffer());
    if (signature[0] !== 0x50 || signature[1] !== 0x4b) return setError("This XLSX file appears malformed. Please choose a valid Excel workbook.");
    setPending({ file, type, parsedData: [] });
  };

  const clear = () => { setPending(null); setError(""); setStatus(""); if (inputRef.current) inputRef.current.value = ""; };
  const handleInput = (event: ChangeEvent<HTMLInputElement>) => void selectFile(event.target.files?.[0]);
  const handleDrop = (event: DragEvent<HTMLDivElement>) => { event.preventDefault(); setDragging(false); void selectFile(event.dataTransfer.files[0]); };
  const importFile = () => { if (!pending) return; setStatus("Validating file..."); window.setTimeout(() => { const id = ++nextId.current; if (category === "Sales Data") { const result = toSalesRecords(pending.parsedData); if (!result.records) { setError(result.error ?? "Unable to import this sales CSV."); setStatus(""); return; } saveSalesDataset(id, result.records); } setFiles((current) => [{ id, name: pending.file.name, category, date: "Just now", status: "Imported", type: pending.type, size: pending.file.size, parsedData: pending.parsedData }, ...current]); setPending(null); if (inputRef.current) inputRef.current.value = ""; setStatus("Import successful. Your demo data is saved in this browser."); }, 500); };
  const deleteFile = (file: UploadedFile) => { if (file.category === "Sales Data") removeSalesDataset(file.id); setFiles((current) => current.filter((item) => item.id !== file.id)); };

  return <div className="space-y-6 p-6 lg:p-8">
    <div><p className="mb-2 text-xs text-slate-400">Workspace / Data Center</p><h1 className="text-2xl font-bold tracking-tight text-slate-900">Data Center</h1><p className="mt-1 text-sm text-slate-500">Upload and manage your business data.</p></div>
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">{categories.map((item) => { const Icon = item.icon; const count = files.filter((file) => file.category === item.name).length; return <div key={item.name} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"><div className="flex items-center justify-between"><p className="font-semibold text-slate-900">{item.name}</p><div className={`rounded-lg p-2 ${item.color}`}><Icon size={19} /></div></div><p className="mt-3 text-sm leading-5 text-slate-500">{item.description}</p><p className="mt-4 text-xs font-medium text-slate-400">{count} uploaded {count === 1 ? "file" : "files"}</p></div>; })}</div>
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"><div><h2 className="font-semibold text-slate-900">Upload business data</h2><p className="mt-1 text-sm text-slate-500">Choose a category, then upload a CSV or XLSX file up to 1 MB.</p></div><div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1fr)_220px]"><div onDragOver={(event) => { event.preventDefault(); setDragging(true); }} onDragLeave={() => setDragging(false)} onDrop={handleDrop} className={`flex min-h-52 flex-col items-center justify-center rounded-xl border-2 border-dashed p-6 text-center transition ${dragging ? "border-indigo-400 bg-indigo-50" : "border-slate-200 bg-slate-50/70"}`}><div className="rounded-xl bg-indigo-50 p-3 text-indigo-600"><UploadCloud size={24} /></div><p className="mt-3 text-sm font-semibold text-slate-700">Drop your file here, or choose a file</p><p className="mt-1 text-xs text-slate-400">Supported formats: CSV and XLSX</p><button onClick={() => inputRef.current?.click()} className="mt-4 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 shadow-sm hover:bg-slate-50">Select file</button><input ref={inputRef} type="file" accept=".csv,.xlsx,text/csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" onChange={handleInput} className="hidden" /></div><div><label htmlFor="data-category" className="text-sm font-medium text-slate-700">Data category</label><select id="data-category" value={category} onChange={(event) => setCategory(event.target.value as Category)} className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-indigo-400">{categories.map((item) => <option key={item.name}>{item.name}</option>)}</select><p className="mt-4 rounded-lg bg-amber-50 p-3 text-xs leading-5 text-amber-800">Demo uploads are saved only in this browser&apos;s local storage.</p></div></div>
      {error && <p className="mt-4 text-sm font-medium text-red-600">{error}</p>}{status && <p className="mt-4 flex items-center gap-1.5 text-sm font-medium text-emerald-700">{status.startsWith("Validating") ? <LoaderCircle size={16} className="animate-spin text-indigo-600" /> : <CheckCircle2 size={16} />}{status}</p>}
      {pending && <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4"><div className="flex flex-wrap items-center justify-between gap-3"><div className="flex min-w-0 items-center gap-3"><FileSpreadsheet size={20} className="shrink-0 text-indigo-600" /><div className="min-w-0"><p className="truncate text-sm font-medium text-slate-800">{pending.file.name}</p><p className="mt-0.5 text-xs text-slate-400">{formatFileSize(pending.file.size)} · {category}</p></div></div><button onClick={clear} aria-label="Remove selected file" className="rounded-lg p-1.5 text-slate-400 hover:bg-white hover:text-slate-600"><X size={18} /></button></div>{pending.type === "csv" ? <div className="mt-4 overflow-x-auto rounded-lg border border-slate-200 bg-white"><table className="w-full min-w-[500px] text-left text-xs"><thead className="bg-slate-50 text-slate-500"><tr>{pending.parsedData[0].map((cell, index) => <th key={`${cell}-${index}`} className="px-3 py-2 font-medium">{cell}</th>)}</tr></thead><tbody className="divide-y divide-slate-100">{pending.parsedData.slice(1, 6).map((row, rowIndex) => <tr key={rowIndex}>{pending.parsedData[0].map((_, cellIndex) => <td key={cellIndex} className="px-3 py-2 text-slate-600">{row[cellIndex] || "—"}</td>)}</tr>)}</tbody></table></div> : <p className="mt-4 text-xs text-slate-500">Excel workbook selected. Its filename will be imported; row previews require an XLSX parser that is not installed in this frontend.</p>}<div className="mt-4 flex flex-wrap gap-3"><button onClick={importFile} disabled={status.startsWith("Validating")} className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-60">Import Data</button><button onClick={clear} className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50">Cancel</button></div></div>}
    </section>
    <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"><div className="border-b border-slate-100 p-5"><h2 className="font-semibold text-slate-900">Uploaded files</h2><p className="mt-1 text-xs text-slate-400">Files available in this demo workspace</p></div><div className="overflow-x-auto"><table className="w-full min-w-[700px] text-left text-sm"><thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-400"><tr><th className="px-5 py-3 font-medium">File Name</th><th className="px-5 py-3 font-medium">Category</th><th className="px-5 py-3 font-medium">Upload Date</th><th className="px-5 py-3 font-medium">Status</th><th className="px-5 py-3 font-medium">Actions</th></tr></thead><tbody className="divide-y divide-slate-100">{files.map((file) => <tr key={file.id} className="hover:bg-slate-50/70"><td className="px-5 py-4 font-medium text-slate-800">{file.name}</td><td className="px-5 py-4 text-slate-600">{file.category}</td><td className="px-5 py-4 text-slate-500">{file.date}</td><td className="px-5 py-4"><span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">{file.status}</span></td><td className="px-5 py-4"><div className="flex items-center gap-3"><button onClick={() => setStatus(`${file.name}: ${formatFileSize(file.size)}, ${file.type.toUpperCase()}, ${file.parsedData?.length ? `${file.parsedData.length - 1} parsed rows` : "no row preview available"}.`)} className="text-sm font-medium text-indigo-600 hover:text-indigo-700">View details</button><button onClick={() => deleteFile(file)} className="flex items-center gap-1.5 text-sm font-medium text-red-600 hover:text-red-700"><Trash2 size={15} />Remove</button></div></td></tr>)}{files.length === 0 && <tr><td colSpan={5} className="px-5 py-10 text-center text-slate-400">No uploaded files yet.</td></tr>}</tbody></table></div></section>
  </div>;
}
