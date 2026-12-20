import fs from "fs";
import path from "path";

export type Product = {
  slug: string; title: string; type: "digital" | "physical"; price: number;
  published?: boolean; summary?: string; description?: string; image?: string;
  downloadUrl?: string; stock?: number;
};

const DIR = path.join(process.cwd(), "content", "products");

export function getProducts(): Product[] {
  if (!fs.existsSync(DIR)) return [];
  return fs.readdirSync(DIR).filter((f) => f.endsWith(".json")).map((f) => {
    const data = JSON.parse(fs.readFileSync(path.join(DIR, f), "utf-8"));
    return { ...data, slug: f.replace(/\.json$/, "") } as Product;
  }).filter((p) => p.published !== false);
}

export const getProduct = (slug: string) => getProducts().find((p) => p.slug === slug);

// 給前端用：移除下載連結，避免未付款就外流
export const toPublic = ({ downloadUrl, ...rest }: Product) => rest;
export const fmt = (n: number) => `NT$ ${n.toLocaleString("zh-TW")}`;
