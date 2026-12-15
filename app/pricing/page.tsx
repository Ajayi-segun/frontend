import Link from "next/link";

const plans = [
  ["Starter","£9.99","Essential costing and assistant tools"],
  ["Professional","£24.99","Advanced analytics, inventory and marketing"],
  ["Business","£59.99","Team operations and higher usage limits"],
] as const;
export default function Pricing() {
  return <main className="min-h-screen bg-[#101827] px-6 py-16"><div className="mx-auto max-w-6xl"><Link href="/" className="font-bold text-white">FOODBIZ AI</Link><h1 className="mt-10 text-5xl font-bold text-white">Simple, commercial pricing.</h1><div className="mt-10 grid gap-5 md:grid-cols-3">{plans.map(([name,price,text],i) => <div key={name} className={`rounded-3xl p-7 ${i===1?"bg-emerald-500 text-white":"bg-white text-[#101827]"}`}><p className="font-bold">{name}</p><p className="mt-5 text-4xl font-bold">{price}<span className="text-base font-normal"> / month</span></p><p className="mt-5 text-sm opacity-80">{text}</p><Link href="/register" className={`mt-8 block rounded-xl px-5 py-3 text-center font-bold ${i===1?"bg-white text-emerald-700":"bg-[#101827] text-white"}`}>Choose plan</Link></div>)}</div></div></main>;
}
