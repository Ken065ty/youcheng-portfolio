import { CartProvider, CartLink } from "@/components/cart";

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return (
    <CartProvider>
      <div className="min-h-screen bg-[#0B1120] text-slate-200">
        <header className="sticky top-0 z-50 backdrop-blur-md bg-[#0B1120]/85 border-b border-slate-800">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
            <a href="/" className="text-sm text-slate-300 hover:text-sky-400">← 回個人首頁</a>
            <a href="/shop" className="font-bold text-white">林宥丞 數位商城</a>
            <CartLink />
          </div>
        </header>
        <main className="max-w-6xl mx-auto px-4 sm:px-6 py-12">{children}</main>
        <footer className="border-t border-slate-800 py-8 text-center text-xs text-slate-500">示範商城：目前尚未開放真實付款</footer>
      </div>
    </CartProvider>
  );
}
