import { getProducts, toPublic, fmt } from "@/lib/products";
import { BuyButtons } from "@/components/cart";

export const metadata = { title: "商城 | 林宥丞" };

export default function Shop() {
  const products = getProducts().map(toPublic);
  return (
    <>
      <h1 className="text-3xl font-extrabold text-white">商城</h1>
      <p className="text-slate-400 mt-2 mb-8">數位商品為主，部分實體商品。目前為示範資料，不會真的扣款。</p>
      {products.length === 0 && <p className="text-slate-500">目前沒有上架商品。</p>}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((p) => (
          <div key={p.slug} className="bg-[#131C31] border border-slate-800 rounded-xl overflow-hidden flex flex-col">
            <a href={`/shop/${p.slug}`}>
              {p.image ? <img src={p.image} alt={p.title} className="w-full h-44 object-cover" />
                : <div className="h-44 bg-gradient-to-br from-sky-500/20 to-indigo-500/20 flex items-center justify-center text-5xl">{p.type === "digital" ? "💾" : "📦"}</div>}
            </a>
            <div className="p-4 flex flex-col gap-3 flex-1">
              <span className="text-xs text-sky-300">{p.type === "digital" ? "數位商品" : "實體商品"}</span>
              <a href={`/shop/${p.slug}`} className="font-bold text-white hover:text-sky-400">{p.title}</a>
              <p className="text-sm text-slate-400 flex-1">{p.summary}</p>
              <div className="text-lg font-bold text-white">{fmt(p.price)}</div>
              <BuyButtons p={p} />
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
