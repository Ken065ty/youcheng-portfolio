import { notFound } from "next/navigation";
import { getProducts, getProduct, toPublic, fmt } from "@/lib/products";
import { BuyButtons } from "@/components/cart";

export const generateStaticParams = () => getProducts().map((p) => ({ slug: p.slug }));

export default function ProductPage({ params }: { params: { slug: string } }) {
  const found = getProduct(params.slug);
  if (!found) notFound();
  const p = toPublic(found);
  const soldOut = p.type === "physical" && p.stock !== undefined && p.stock !== null && p.stock <= 0;
  return (
    <div className="grid md:grid-cols-2 gap-10">
      {p.image ? <img src={p.image} alt={p.title} className="w-full rounded-xl border border-slate-800" />
        : <div className="h-72 rounded-xl bg-gradient-to-br from-sky-500/20 to-indigo-500/20 flex items-center justify-center text-7xl">{p.type === "digital" ? "💾" : "📦"}</div>}
      <div className="space-y-4">
        <span className="text-xs text-sky-300">{p.type === "digital" ? "數位商品（付款後以 Email 提供下載）" : "實體商品"}</span>
        <h1 className="text-3xl font-extrabold text-white">{p.title}</h1>
        <div className="text-2xl font-bold text-white">{fmt(p.price)}</div>
        <p className="text-slate-300 whitespace-pre-line leading-relaxed">{p.description || p.summary}</p>
        {soldOut ? <div className="text-amber-400">已售完</div> : <BuyButtons p={p} />}
        <a href="/shop" className="inline-block text-sm text-slate-400 hover:text-sky-400">← 回商城</a>
      </div>
    </div>
  );
}
