"use client";
import { Suspense, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { BarChart3, Bot, Calculator, FileText, LayoutDashboard, Megaphone, Menu, Package, Settings, Sparkles, UserRound } from "lucide-react";
import { api } from "@/lib/api";

const nav = [
  ["dashboard","Dashboard",LayoutDashboard],["assistant","AI Assistant",Bot],["costing","Food Costing",Calculator],
  ["recipes","Recipes",Sparkles],["inventory","Inventory",Package],["analytics","Analytics",BarChart3],
  ["marketing","Marketing",Megaphone],["documents","Documents",FileText],["settings","Settings",Settings],
];

export default function AppWorkspace(){
  return <Suspense fallback={<main className="grid min-h-screen place-items-center bg-[#F3F5F7]">Loading workspace...</main>}><AppWorkspaceInner/></Suspense>;
}

function AppWorkspaceInner(){
  const params=useParams(); const router=useRouter();
  const slug=(params.module as string[]|undefined)?.[0]||"dashboard";
  const [mobile,setMobile]=useState(false); const [me,setMe]=useState<any>(null);
  useEffect(()=>{api("/api/me").then(setMe).catch(()=>router.push("/login"))},[router]);
  return <main className="min-h-screen bg-[#F3F5F7] lg:flex">
    <aside className={`${mobile?"fixed":"hidden"} inset-y-0 left-0 z-40 w-64 bg-[#101827] p-5 text-white lg:fixed lg:block`}>
      <Link href="/app/dashboard" className="flex items-center gap-2 font-bold"><span className="grid h-9 w-9 place-items-center rounded-xl bg-emerald-500"><Sparkles size={18}/></span>FOODBIZ AI</Link>
      <nav className="mt-9 space-y-1">{nav.map(([key,label,Icon]:any)=><Link key={key} href={`/app/${key}`} onClick={()=>setMobile(false)} className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold ${slug===key?"bg-white/10 text-emerald-300":"text-slate-300 hover:bg-white/5"}`}><Icon size={18}/>{label}</Link>)}</nav>
      <button onClick={()=>{localStorage.removeItem("foodbiz_token");router.push("/login")}} className="mt-8 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-slate-300"><UserRound size={18}/>Log out</button>
    </aside>
    <section className="min-h-screen flex-1 lg:ml-64">
      <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-5 lg:px-8"><button onClick={()=>setMobile(!mobile)} className="lg:hidden"><Menu/></button><div><p className="text-xs text-slate-400">Workspace</p><p className="text-sm font-bold">{me?.business?.name||"Loading business..."}</p></div><span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">{me?.business?.subscription_status||"Trial"}</span></header>
      <div className="p-5 lg:p-8"><Workspace slug={slug}/></div>
    </section>
  </main>;
}

function Workspace({slug}:{slug:string}) {
  if(slug==="dashboard") return <Dashboard/>; if(slug==="assistant") return <Assistant/>; if(slug==="costing") return <Costing/>; if(slug==="inventory") return <Inventory/>; if(slug==="marketing") return <Marketing/>; if(slug==="analytics") return <Analytics/>; if(slug==="documents") return <Documents/>; if(slug==="recipes") return <Recipes/>; return <SettingsView />;
}

function Title({title,subtitle}:{title:string,subtitle:string}){return <div className="mb-6"><h1 className="text-3xl font-bold text-[#101827]">{title}</h1><p className="mt-2 text-slate-500">{subtitle}</p></div>}

function Dashboard(){
  const [analytics,setAnalytics]=useState<any>(null);useEffect(()=>{api("/api/analytics").then(setAnalytics).catch(()=>{})},[]);
  return <><Title title="Good morning" subtitle="Your food business at a glance."/><div className="grid gap-4 md:grid-cols-3"><Card label="Recorded revenue" value={`£${analytics?.recorded_revenue?.toFixed(2)||"0.00"}`}/><Card label="Recorded cost" value={`£${analytics?.recorded_cost?.toFixed(2)||"0.00"}`}/><Card label="Transactions" value={analytics?.transactions?.toString()||"0"}/></div><div className="mt-6 grid gap-5 lg:grid-cols-[1.4fr_.6fr]"><div className="rounded-2xl border border-slate-100 bg-white p-6"><h2 className="font-bold">Business actions</h2><div className="mt-5 grid gap-3 sm:grid-cols-2">{[["Cost a recipe","costing"],["Ask the AI","assistant"],["Add inventory","inventory"],["Create marketing","marketing"]].map(([l,k])=> <Link href={`/app/${k}`} key={k} className="rounded-xl border border-slate-200 p-4 text-sm font-bold hover:border-emerald-300">{l}</Link>)}</div></div><div className="rounded-2xl bg-[#101827] p-6 text-white"><p className="text-sm font-bold text-emerald-300">AI insight</p><p className="mt-3 text-sm leading-6 text-slate-300">Use the modules to record real costs and sales. FOODBIZ AI will keep advice grounded in authorised business data.</p></div></div></>;
}
function Card({label,value}:{label:string,value:string}){return <div className="rounded-2xl border border-slate-100 bg-white p-5"><p className="text-sm text-slate-500">{label}</p><p className="mt-3 text-3xl font-bold text-[#101827]">{value}</p></div>}

function Assistant(){
 const [messages,setMessages]=useState<{role:string,text:string}[]>([{role:"assistant",text:"Hello. I can help with costing, inventory, recipes, marketing and business decisions."}]);const [text,setText]=useState("");const [busy,setBusy]=useState(false);const [aiConfigured,setAiConfigured]=useState<boolean|null>(null);
 useEffect(()=>{api("/api/ai/status").then(d=>setAiConfigured(d.configured)).catch(()=>setAiConfigured(false))},[]);
 const send=async()=>{if(!text.trim())return;const m=text;setText("");setMessages(v=>[...v,{role:"user",text:m}]);setBusy(true);try{const d=await api("/api/chat",{method:"POST",body:JSON.stringify({message:m})});setMessages(v=>[...v,{role:"assistant",text:d.message}])}catch(e:any){setMessages(v=>[...v,{role:"assistant",text:e.message}])}finally{setBusy(false)}};
 return <><Title title="AI Assistant" subtitle="Business-aware guidance connected to your workspace."/>{aiConfigured===false&&<div role="status" className="mx-auto mb-4 max-w-4xl rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900"><strong>AI provider not configured.</strong> Add your private <code>OPENAI_API_KEY</code> to the project-root <code>.env</code> file, then restart the backend to enable live AI replies.</div>}<div className="mx-auto max-w-4xl rounded-2xl border border-slate-100 bg-white"><div className="h-[520px] overflow-y-auto p-5">{messages.map((m,i)=><div key={i} className={`mb-3 max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-6 ${m.role==="user"?"ml-auto bg-[#101827] text-white":"bg-slate-100 text-slate-700"}`}>{m.text}</div>)}</div><div className="flex gap-3 border-t p-4"><input value={text} onChange={e=>setText(e.target.value)} onKeyDown={e=>e.key==="Enter"&&send()} placeholder="Ask about your food business..." className="min-w-0 flex-1 rounded-xl border border-slate-200 px-4"/><button disabled={busy} onClick={send} className="rounded-xl bg-emerald-500 px-5 py-3 font-bold text-white">Send</button></div></div></>;
}

function Costing(){
 const [name,setName]=useState("Signature dish");const [servings,setServings]=useState("4");const [purchasePrice,setPurchasePrice]=useState("5");const [purchaseQty,setPurchaseQty]=useState("1000");const [purchaseUnit,setPurchaseUnit]=useState("g");const [recipeQty,setRecipeQty]=useState("250");const [recipeUnit,setRecipeUnit]=useState("g");const [packaging,setPackaging]=useState("0");const [result,setResult]=useState<any>(null);const [error,setError]=useState("");
 const calculate=async()=>{
  setError("");
  try {
   const payload={
    name,
    servings:Number(servings),
    ingredients:[{name:"Primary ingredient",purchase_price:Number(purchasePrice),purchase_quantity:Number(purchaseQty),purchase_unit:purchaseUnit,recipe_quantity:Number(recipeQty),recipe_unit:recipeUnit}],
    packaging_cost:Number(packaging),
    target_margin:70,
   };
   const data=await api("/api/costing/calculate",{method:"POST",body:JSON.stringify(payload)});
   setResult(data);
  } catch(e:any) {
   setError(e.message);
  }
 };
 return <><Title title="Food costing" subtitle="Calculate exact recipe cost and target selling price."/><div className="grid gap-5 lg:grid-cols-2"><div className="rounded-2xl border border-slate-100 bg-white p-6"><div className="grid gap-4 sm:grid-cols-2"><Field label="Recipe name" value={name} set={setName}/><Field label="Servings" value={servings} set={setServings}/><Field label="Purchase price (£)" value={purchasePrice} set={setPurchasePrice}/><Field label="Purchase quantity" value={purchaseQty} set={setPurchaseQty}/><label className="text-sm font-bold">Purchase unit<select value={purchaseUnit} onChange={e=>setPurchaseUnit(e.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3"><option>g</option><option>kg</option><option>ml</option><option>l</option><option>unit</option></select></label><Field label="Recipe quantity" value={recipeQty} set={setRecipeQty}/><label className="text-sm font-bold">Recipe unit<select value={recipeUnit} onChange={e=>setRecipeUnit(e.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3"><option>g</option><option>kg</option><option>ml</option><option>l</option><option>unit</option></select></label><Field label="Packaging (£)" value={packaging} set={setPackaging}/></div>{error&&<p className="mt-4 text-sm text-red-600">{error}</p>}<button onClick={calculate} className="mt-6 w-full rounded-xl bg-emerald-500 py-3.5 font-bold text-white">Calculate cost</button></div>{result&&<div className="rounded-2xl bg-[#101827] p-6 text-white"><p className="text-sm text-slate-400">Cost per serving</p><p className="mt-2 text-4xl font-bold">£{result.cost_per_serving.toFixed(2)}</p><div className="mt-6 grid grid-cols-2 gap-3"><Metric label="Total direct cost" value={`£${result.total_direct_cost.toFixed(2)}`}/><Metric label="Suggested price" value={`£${result.suggested_selling_price.toFixed(2)}`}/><Metric label="Gross profit" value={`£${result.gross_profit.toFixed(2)}`}/><Metric label="Food cost" value={`${result.food_cost_percentage.toFixed(1)}%`}/></div></div>}</div></>;
}
function Field({label,value,set}:{label:string,value:string,set:(v:string)=>void}){return <label className="text-sm font-bold">{label}<input value={value} onChange={e=>set(e.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3"/></label>}
function Metric({label,value}:{label:string,value:string}){return <div className="rounded-xl bg-white/5 p-4"><p className="text-xs text-slate-400">{label}</p><p className="mt-2 font-bold">{value}</p></div>}

function Inventory(){
 const [items,setItems]=useState<any[]>([]);const [name,setName]=useState("");const [quantity,setQuantity]=useState("0");const [unit,setUnit]=useState("kg");const [reorder,setReorder]=useState("0");const [cost,setCost]=useState("0");
 useEffect(()=>{api("/api/inventory").then(setItems).catch(()=>{})},[]);
 const add=async()=>{try{const item=await api("/api/inventory",{method:"POST",body:JSON.stringify({name,quantity:Number(quantity),unit,reorder_level:Number(reorder),unit_cost:Number(cost)})});setItems(v=>[...v,item]);setName("")}catch(e){alert(e instanceof Error?e.message:"Could not add inventory")}};
 return <><Title title="Inventory" subtitle="Track stock levels and reorder thresholds."/><div className="grid gap-5 lg:grid-cols-[350px_1fr]"><div className="rounded-2xl border border-slate-100 bg-white p-5"><h2 className="font-bold">Add ingredient</h2><div className="mt-4 space-y-3"><Field label="Name" value={name} set={setName}/><Field label="Quantity" value={quantity} set={setQuantity}/><label className="block text-sm font-bold">Unit<select value={unit} onChange={e=>setUnit(e.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3"><option>kg</option><option>g</option><option>l</option><option>ml</option><option>unit</option></select></label><Field label="Reorder level" value={reorder} set={setReorder}/><Field label="Unit cost (£)" value={cost} set={setCost}/></div><button onClick={add} className="mt-5 w-full rounded-xl bg-emerald-500 py-3 font-bold text-white">Add item</button></div><div className="rounded-2xl border border-slate-100 bg-white p-5"><div className="grid grid-cols-4 border-b pb-3 text-xs font-bold text-slate-400"><span>Item</span><span>Stock</span><span>Reorder</span><span>Status</span></div>{items.length===0?<p className="py-8 text-center text-sm text-slate-400">No inventory records yet.</p>:items.map(i=><div key={i.id} className="grid grid-cols-4 items-center border-b py-4 text-sm"><span className="font-bold">{i.name}</span><span>{i.quantity} {i.unit}</span><span>{i.reorder_level}</span><span className={i.low_stock?"text-red-600":"text-emerald-600"}>{i.low_stock?"Low stock":"OK"}</span></div>)}</div></div></>;
}

function Marketing(){
 const [channel,setChannel]=useState("Instagram");const [brief,setBrief]=useState("");const [tone,setTone]=useState("Professional");const [audience,setAudience]=useState("Local customers");const [content,setContent]=useState("");const [busy,setBusy]=useState(false);
 const generate=async()=>{setBusy(true);try{const d=await api("/api/marketing",{method:"POST",body:JSON.stringify({channel,brief,tone,audience})});setContent(d.content)}catch(e:any){setContent(e.message)}finally{setBusy(false)}};
 return <><Title title="Marketing assistant" subtitle="Create editable, channel-ready content without automatic publishing."/><div className="grid gap-5 lg:grid-cols-2"><div className="rounded-2xl border border-slate-100 bg-white p-6"><label className="block text-sm font-bold">Channel<select value={channel} onChange={e=>setChannel(e.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3"><option>Instagram</option><option>TikTok</option><option>Facebook</option><option>Email</option><option>Menu description</option></select></label><label className="mt-4 block text-sm font-bold">Campaign brief<textarea value={brief} onChange={e=>setBrief(e.target.value)} rows={5} className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3"/></label><div className="mt-4 grid grid-cols-2 gap-3"><label className="text-sm font-bold">Tone<input value={tone} onChange={e=>setTone(e.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3"/></label><label className="text-sm font-bold">Audience<input value={audience} onChange={e=>setAudience(e.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3"/></label></div><button disabled={busy||!brief.trim()} onClick={generate} className="mt-5 w-full rounded-xl bg-emerald-500 py-3 font-bold text-white">{busy?"Generating...":"Generate draft"}</button></div><div className="rounded-2xl border border-slate-100 bg-white p-6"><div className="flex justify-between"><h2 className="font-bold">Draft</h2><button onClick={()=>navigator.clipboard.writeText(content)} className="text-sm font-bold text-emerald-700">Copy</button></div><textarea value={content} onChange={e=>setContent(e.target.value)} placeholder="Your generated draft will appear here." className="mt-4 h-72 w-full resize-none rounded-xl bg-slate-50 p-4 text-sm leading-6"/></div></div></>;
}

function Analytics(){
 const [data,setData]=useState<any>(null);useEffect(()=>{api("/api/analytics").then(setData).catch(()=>{})},[]);
 return <><Title title="Business analytics" subtitle="Recorded sales and cost performance."/><div className="grid gap-4 md:grid-cols-3"><Card label="Revenue" value={`£${data?.recorded_revenue?.toFixed(2)||"0.00"}`}/><Card label="Cost" value={`£${data?.recorded_cost?.toFixed(2)||"0.00"}`}/><Card label="Gross profit" value={`£${data?.gross_profit?.toFixed(2)||"0.00"}`}/></div><div className="mt-6 rounded-2xl border border-slate-100 bg-white p-6"><h2 className="font-bold">Sales import</h2><p className="mt-2 text-sm text-slate-500">CSV columns: date, product, quantity, revenue, cost (cost optional).</p></div></>;
}

function Documents(){
 const [result,setResult]=useState<any>(null);
 const upload=async(e:React.ChangeEvent<HTMLInputElement>)=>{const file=e.target.files?.[0];if(!file)return;const form=new FormData();form.append("file",file);try{setResult(await api("/api/uploads",{method:"POST",body:form}))}catch(err:any){setResult({error:err.message})}};
 return <><Title title="Document workspace" subtitle="Upload and validate supported business files."/><label className="block max-w-2xl cursor-pointer rounded-2xl border-2 border-dashed border-slate-200 bg-white p-10 text-center"><p className="font-bold">Choose a file</p><p className="mt-2 text-sm text-slate-500">PDF, CSV, XLSX, DOCX or supported image — 10 MB maximum</p><input type="file" accept=".pdf,.csv,.xlsx,.docx,.png,.jpg,.jpeg,.webp" onChange={upload} className="mt-5"/></label>{result&&<div className="mt-5 max-w-2xl rounded-2xl bg-white p-5 text-sm">{result.error?<p className="text-red-600">{result.error}</p>:<><p className="font-bold">{result.filename}</p><p className="mt-2 text-slate-500">{result.preview||"File uploaded securely."}</p></>}</div>}</>;
}

function Recipes(){
 const [recipes,setRecipes]=useState<any[]>([]);useEffect(()=>{api("/api/recipes").then(setRecipes).catch(()=>{})},[]);
 return <><Title title="Recipe manager" subtitle="Saved recipes and cost records."/><div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{recipes.length?recipes.map(r=><div key={r.id} className="rounded-2xl border border-slate-100 bg-white p-5"><h2 className="font-bold">{r.name}</h2><p className="mt-3 text-sm text-slate-500">{r.servings} servings</p><p className="mt-4 text-xl font-bold">£{r.total_cost?.toFixed(2)} cost</p></div>):<div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">No saved recipes yet. Use Food Costing to create a recipe cost record.</div>}</div></>;
}

function SettingsView(){
 return <><Title title="Business settings" subtitle="Workspace, subscription and account controls."/><div className="grid gap-4 md:grid-cols-2"><div className="rounded-2xl border border-slate-100 bg-white p-6"><h2 className="font-bold">Subscription</h2><p className="mt-3 text-sm text-slate-500">Configure Stripe price IDs and secrets to enable paid checkout.</p><button className="mt-5 rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold">Billing status unavailable</button></div><div className="rounded-2xl border border-slate-100 bg-white p-6"><h2 className="font-bold">Data & privacy</h2><p className="mt-3 text-sm text-slate-500">Memory and business records are isolated by tenant.</p></div></div></>;
}
