// 金流抽象層：之後接綠界(ECPay)/藍新(NewebPay)/Stripe，只需新增一個 provider 並在下方註冊。
export type OrderItem = { slug: string; title: string; price: number; qty: number; type: string };
export type Order = { id: string; email: string; items: OrderItem[]; total: number };
export type CheckoutResult = { ok: boolean; message?: string; redirectUrl?: string };

export interface PaymentProvider {
  name: string;
  createCheckout(order: Order): Promise<CheckoutResult>;
}

// 示範模式：不扣款、不建立真實訂單
const demo: PaymentProvider = {
  name: "demo",
  async createCheckout(order) {
    return { ok: true, message: `【示範模式】訂單 ${order.id} 共 NT$ ${order.total}，尚未開放真實付款，不會扣款。` };
  },
};

// TODO 接金流時：實作 createCheckout（建立訂單、產生簽章、回傳 redirectUrl 導向付款頁），
// 另外新增 /api/payment/callback 接收付款結果，成功後才寄出數位商品下載連結。
const providers: Record<string, PaymentProvider> = { demo };

export const getProvider = () => providers[process.env.PAYMENT_PROVIDER || "demo"] || demo;
