import Link from "next/link";
import { ArrowRight, BarChart3, Bot, Calculator, Package, Sparkles } from "lucide-react";

const features = [
  { icon: Bot, title: "AI business assistant", text: "Ask questions, analyse decisions and turn daily operations into clear next steps." },
  { icon: Calculator, title: "Precision food costing", text: "Calculate recipe costs, margins and selling prices with reliable unit conversions." },
  { icon: Package, title: "Live inventory control", text: "Track stock, supplier purchases, waste and reorder levels in one workspace." },
  { icon: BarChart3, title: "Connected analytics", text: "Turn imported sales data into revenue, cost and product performance insight." },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <Link href="/" className="flex items-center gap-2 font-bold text-[#101827]"><span className="grid h-9 w-9 place-items-center rounded-xl bg-[#10B981] text-white"><Sparkles size={18}/></span>FOODBIZ AI</Link>
        <div className="hidden items-center gap-7 text-sm font-semibold text-slate-600 md:flex">
          <Link href="/features">Features</Link><Link href="/pricing">Pricing</Link><Link href="/about">About</Link>
          <Link href="/login" className="rounded-lg px-4 py-2 text-[#101827]">Log in</Link>
          <Link href="/register" className="rounded-lg bg-[#101827] px-5 py-3 text-white">Start free</Link>
        </div>
      </nav>
      <section className="mx-auto grid max-w-7xl gap-12 px-6 pb-20 pt-16 lg:grid-cols-[1.05fr_.95fr] lg:items-center">
        <div>
          <div className="mb-5 inline-flex rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">Built for modern food businesses</div>
          <h1 className="max-w-3xl text-5xl font-bold leading-[1.05] tracking-tight text-[#101827] md:text-7xl">Run a more profitable food business.</h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-slate-600">FOODBIZ AI brings costing, inventory, sales insight and marketing into one intelligent workspace built for restaurants, cafes and independent food brands.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/register" className="inline-flex items-center gap-2 rounded-xl bg-[#10B981] px-6 py-4 font-bold text-white shadow-lg shadow-emerald-200">Start free <ArrowRight size={18}/></Link>
            <Link href="/features" className="rounded-xl border border-slate-200 px-6 py-4 font-bold text-[#101827]">Explore features</Link>
          </div>
        </div>
        <div className="rounded-[28px] bg-[#101827] p-5 shadow-2xl">
          <div className="rounded-2xl bg-white p-5">
            <div className="mb-5 flex items-center justify-between"><div><p className="text-xs font-bold uppercase text-slate-400">Performance</p><p className="mt-1 text-lg font-bold">Monthly overview</p></div><span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">Live data</span></div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-slate-50 p-4"><p className="text-xs text-slate-500">Gross margin</p><p className="mt-2 text-2xl font-bold text-[#101827]">Track live</p></div>
              <div className="rounded-xl bg-slate-50 p-4"><p className="text-xs text-slate-500">Low stock</p><p className="mt-2 text-2xl font-bold text-[#101827]">Get alerts</p></div>
            </div>
            <div className="mt-4 rounded-xl border border-slate-100 p-4"><p className="text-sm font-bold">AI insight</p><p className="mt-2 text-sm leading-6 text-slate-600">Review high-volume menu items alongside recorded ingredient costs to improve profitability.</p></div>
          </div>
        </div>
      </section>
      <section className="border-y border-slate-100 bg-[#F3F5F7] py-20">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-sm font-bold uppercase tracking-widest text-emerald-600">One connected platform</p>
          <h2 className="mt-3 max-w-xl text-4xl font-bold tracking-tight text-[#101827]">Less admin. Better decisions.</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">{features.map(({icon: Icon,title,text}) => <div key={title} className="rounded-2xl border border-slate-100 bg-white p-6"><span className="grid h-11 w-11 place-items-center rounded-xl bg-emerald-50 text-emerald-600"><Icon size={21}/></span><h3 className="mt-5 font-bold">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{text}</p></div>)}</div>
        </div>
      </section>
    </main>
  );
}
