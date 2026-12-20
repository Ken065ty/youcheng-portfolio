import { NextResponse } from "next/server";
import { getProduct } from "@/lib/products";
import { getProvider, OrderItem } from "@/lib/payment";

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const email = String(body?.email || "").trim();
  if (!/^\S+@\S+\.\S+$/.test(email)) return NextResponse.json({ ok: false, message: "請輸入有效的 Email" }, { status: 400 });

  // 價格一律以伺服器端商品資料為準，不信任前端送來的金額
  const items: OrderItem[] = [];
  for (const it of body?.items || []) {
    const p = getProduct(String(it.slug));
    const qty = Math.max(1, Math.min(99, Number(it.qty) || 1));
    if (p) items.push({ slug: p.slug, title: p.title, price: p.price, qty, type: p.type });
  }
  if (!items.length) return NextResponse.json({ ok: false, message: "購物車是空的" }, { status: 400 });

  const total = items.reduce((s, i) => s + i.price * i.qty, 0);
  const result = await getProvider().createCheckout({ id: "DEMO-" + Date.now().toString(36).toUpperCase(), email, items, total });
  return NextResponse.json(result);
}
