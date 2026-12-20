"use client";
import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { useRouter } from "next/navigation";

export type CartItem = { slug: string; title: string; price: number; type: string; qty: number };
type Ctx = { items: CartItem[]; add: (i: Omit<CartItem, "qty">) => void; setQty: (slug: string, q: number) => void; clear: () => void };
const C = createContext<Ctx>({ items: [], add: () => {}, setQty: () => {}, clear: () => {} });
export const useCart = () => useContext(C);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  useEffect(() => { try { setItems(JSON.parse(localStorage.getItem("cart") || "[]")); } catch {} }, []);
  const save = (n: CartItem[]) => { setItems(n); try { localStorage.setItem("cart", JSON.stringify(n)); } catch {} };
  const add: Ctx["add"] = (i) => save(items.some((x) => x.slug === i.slug) ? items.map((x) => x.slug === i.slug ? { ...x, qty: x.qty + 1 } : x) : [...items, { ...i, qty: 1 }]);
  const setQty = (slug: string, q: number) => save(items.map((x) => x.slug === slug ? { ...x, qty: q } : x).filter((x) => x.qty > 0));
  return <C.Provider value={{ items, add, setQty, clear: () => save([]) }}>{children}</C.Provider>;
}

export function BuyButtons({ p }: { p: { slug: string; title: string; price: number; type: string } }) {
  const { add } = useCart();
  const router = useRouter();
  const [done, setDone] = useState(false);
  return (
    <div className="flex gap-2">
      <button onClick={() => { add(p); setDone(true); setTimeout(() => setDone(false), 1500); }}
        className="flex-1 px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-sm text-white transition">
        {done ? "已加入 ✓" : "加入購物車"}
      </button>
      <button onClick={() => { add(p); router.push("/shop/cart"); }}
        className="flex-1 px-3 py-2 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold text-sm transition">
        立即購買
      </button>
    </div>
  );
}

export function CartLink() {
  const { items } = useCart();
  const n = items.reduce((s, i) => s + i.qty, 0);
  return <a href="/shop/cart" className="text-sm text-slate-200 hover:text-sky-400">🛒 購物車{n > 0 && <span className="ml-1 bg-sky-500 text-slate-950 text-xs font-bold rounded-full px-1.5">{n}</span>}</a>;
}
