"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { api } from "@/lib/api";

export default function Login() {
  const router = useRouter();
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const [error,setError]=useState("");
  const submit=async(e:React.FormEvent)=>{e.preventDefault();setError("");try{const data=await api("/api/auth/login",{method:"POST",body:JSON.stringify({email,password})});localStorage.setItem("foodbiz_token",data.access_token);router.push("/app/dashboard")}catch(err:any){setError(err.message)}};
  return <main className="grid min-h-screen place-items-center bg-[#F3F5F7] px-6"><form onSubmit={submit} className="w-full max-w-md rounded-3xl bg-white p-8 shadow-xl"><Link href="/" className="font-bold text-[#101827]">FOODBIZ AI</Link><h1 className="mt-8 text-3xl font-bold">Welcome back</h1><label className="mt-8 block text-sm font-bold">Email<input required type="email" value={email} onChange={e=>setEmail(e.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3"/></label><label className="mt-5 block text-sm font-bold">Password<input required type="password" value={password} onChange={e=>setPassword(e.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3"/></label>{error&&<p className="mt-4 text-sm text-red-600">{error}</p>}<button className="mt-6 w-full rounded-xl bg-[#10B981] py-3.5 font-bold text-white">Log in</button><p className="mt-5 text-center text-sm text-slate-500">New here? <Link href="/register" className="font-bold text-emerald-700">Create account</Link></p></form></main>;
}
