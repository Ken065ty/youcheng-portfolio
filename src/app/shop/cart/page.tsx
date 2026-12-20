"use client";
import { useState } from "react";
import { useCart } from "@/components/cart";

export default function CartPage() {
  const { items, setQty, clear } = useCart();
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const total = items.reduce((s, i) => s + i.price * i.qty, 0);

  async function checkout() {
    setBusy(true); setMsg(null);
    try {
      const r = await fetch("/api/checkout", { method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, items: items.map(({ slug, qty }) => ({ slug, qty })) }) });
      const d = await r.json();
      if (d.redirectUrl) { window.location.href = d.redirectUrl; return; } // 未來接金流：導向付款頁
      setMsg({ ok: !!d.ok, text: d.message || "完成" });
      if (d.ok) clear();
    } catch { setMsg({ ok: false, text: "連線失敗，請稍後再試" }); }
    setBusy(false);
  }

  return (
    <>
      <h1 className="text-3xl font-extrabold text-white mb-6">購物車</h1>
      {msg && <div className={`mb-6 p-4 rounded-lg border text-sm ${msg.ok ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300" : "border-amber-500/40 bg-amber-500/10 text-amber-300"}`}>{msg.text}</div>}
      {items.length === 0 ? <p className="text-slate-400">購物車是空的。<a href="/shop" className="text-sky-400">去逛逛商城</a></p> : (
        <div className="space-y-4 max-w-2xl">
          {items.map((i) => (
            <div key={i.slug} className="flex items-center justify-between gap-3 bg-[#131C31] border border-slate-800 rounded-lg p-4">
              <div><div className="text-white font-semibold">{i.title}</div><div className="text-sm text-slate-400">NT$ {i.price.toLocaleString("zh-TW")}</div></div>
              <div className="flex items-center gap-2">
                <button onClick={() => setQty(i.slug, i.qty - 1)} className="w-8 h-8 rounded bg-slate-800 hover:bg-slate-700">−</button>
                <span className="w-6 text-center">{i.qty}</span>
                <button onClick={() => setQty(i.slug, i.qty + 1)} className="w-8 h-8 rounded bg-slate-800 hover:bg-slate-700">+</button>
              </div>
            </div>
          ))}
          <div className="text-right text-xl font-bold text-white">合計 NT$ {total.toLocaleString("zh-TW")}</div>
          <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="收件 Email（數位商品將寄到這裡）" type="email"
            className="w-full px-4 py-2.5 rounded-lg bg-slate-900 border border-slate-700 text-sm text-white" />
          <button onClick={checkout} disabled={busy} className="w-full px-4 py-3 rounded-lg bg-sky-500 hover:bg-sky-400 disabled:opacity-50 text-slate-950 font-semibold transition">
            {busy ? "處理中…" : "前往結帳（示範）"}
          </button>
        </div>
      )}
    </>
  );
}
