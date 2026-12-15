import Link from "next/link";
import { Bot, Calculator, Package, BarChart3, Megaphone, Files } from "lucide-react";

const items = [
  [Bot, "AI Assistant", "Persistent, business-aware answers for operations and planning."],
  [Calculator, "Food Costing", "Decimal calculations, unit conversion and margin analysis."],
  [Package, "Inventory", "Stock quantities, reorder points and valuation."],
  [BarChart3, "Analytics", "Import CSV sales and review real recorded performance."],
  [Megaphone, "Marketing", "Create editable drafts for every major social channel."],
  [Files, "Documents", "Upload PDF, CSV, XLSX, DOCX and supported images."],
] as const;

export default function Features() {
  return <main className="min-h-screen bg-[#F3F5F7] px-6 py-16"><div className="mx-auto max-w-6xl"><Link href="/" className="font-bold text-[#101827]">FOODBIZ AI</Link><h1 className="mt-10 text-5xl font-bold text-[#101827]">Everything your food business needs.</h1><div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{items.map(([Icon,title,text]) => <div key={title} className="rounded-2xl bg-white p-7 shadow-sm"><Icon className="text-emerald-600"/><h2 className="mt-5 text-xl font-bold">{title}</h2><p className="mt-2 text-slate-600">{text}</p></div>)}</div><Link href="/register" className="mt-10 inline-block rounded-xl bg-[#10B981] px-6 py-4 font-bold text-white">Start free</Link></div></main>;
}
