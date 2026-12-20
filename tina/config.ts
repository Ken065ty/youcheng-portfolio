import { defineConfig } from "tinacms";

const branch =
  process.env.GITHUB_BRANCH ||
  process.env.VERCEL_GIT_COMMIT_REF ||
  process.env.HEAD ||
  "main";

export default defineConfig({
  branch,
  clientId: process.env.NEXT_PUBLIC_TINA_CLIENT_ID || "",
  token: process.env.TINA_TOKEN || "",
  build: {
    outputFolder: "admin",
    publicFolder: "public",
  },
  media: {
    tina: {
      mediaRoot: "images",
      publicFolder: "public",
    },
  },
  schema: {
    collections: [
      {
        name: "siteData",
        label: "個人品牌與履歷網站管理",
        path: "content",
        format: "json",
        match: { include: "site-data" },
        ui: {
          allowedActions: { create: false, delete: false },
        },
        fields: [
          {
            type: "object",
            name: "hero",
            label: "1. 首頁設定 (定位/照片/聯絡方式)",
            fields: [
              { type: "string", name: "name", label: "中文姓名" },
              { type: "string", name: "enName", label: "英文姓名" },
              { type: "string", name: "tagline", label: "核心定位一句話" },
              { type: "string", name: "subTagline", label: "副標說明", ui: { component: "textarea" } },
              { type: "image", name: "avatar", label: "個人大頭照" },
              { type: "string", name: "pdfUrl", label: "可下載 PDF 履歷路徑 (預設 /resume.pdf)" },
              {
                type: "object",
                name: "contacts",
                label: "聯絡與社群連結",
                fields: [
                  { type: "string", name: "email", label: "Email" },
                  { type: "string", name: "phone", label: "聯絡電話" },
                  { type: "string", name: "phoneNote", label: "電話備註 (例: 接聽時間說明)" },
                  { type: "string", name: "github", label: "GitHub 網址" },
                  { type: "string", name: "linkedin", label: "LinkedIn 網址" },
                  { type: "string", name: "job104", label: "104 履歷網址" },
                ],
              },
            ],
          },
          {
            type: "object",
            name: "domains",
            label: "2. 三大領域入口簡介",
            list: true,
            ui: { itemProps: (item) => ({ label: item?.title }) },
            fields: [
              { type: "string", name: "id", label: "領域代碼 (mech / semi / info)" },
              { type: "string", name: "title", label: "領域名稱" },
              { type: "string", name: "summary", label: "一句話特色描述", ui: { component: "textarea" } },
              { type: "string", name: "skills", label: "關鍵技能標籤 (逗號分隔)" },
            ],
          },
          {
            type: "object",
            name: "projects",
            label: "3. 作品集專案管理 (可隨時新增/修改)",
            list: true,
            ui: { itemProps: (item) => ({ label: `[${item?.category}] ${item?.title}` }) },
            fields: [
              {
                type: "string",
                name: "category",
                label: "所屬領域",
                options: ["機械設計", "半導體", "資訊相關"],
              },
              { type: "string", name: "title", label: "專案名稱" },
              { type: "string", name: "period", label: "時期/課程標籤" },
              { type: "image", name: "image", label: "專案圖片/圖表" },
              { type: "string", name: "metricHighlight", label: "亮點數據徽章 (顯示於卡片封面)" },
              { type: "string", name: "background", label: "① 背景 (Background)", ui: { component: "textarea" } },
              { type: "string", name: "role", label: "② 我的角色 (My Role)", ui: { component: "textarea" } },
              { type: "string", name: "approach", label: "③ 做法 (Approach)", ui: { component: "textarea" } },
              { type: "string", name: "results", label: "④ 數據成果 (Data Results)", ui: { component: "textarea" } },
              { type: "string", name: "reflection", label: "⑤ 反思 (Reflection)", ui: { component: "textarea" } },
            ],
          },
          {
            type: "object",
            name: "education",
            label: "4. 學歷背景",
            list: true,
            ui: { itemProps: (item) => ({ label: item?.school }) },
            fields: [
              { type: "string", name: "school", label: "學校名稱" },
              { type: "string", name: "major", label: "科系/學程" },
              { type: "string", name: "period", label: "就學期間" },
              { type: "string", name: "details", label: "修課與特色說明", ui: { component: "textarea" } },
            ],
          },
          {
            type: "object",
            name: "timeline",
            label: "5. 經歷時間軸 (工讀/領導/證照/社團/志工)",
            list: true,
            ui: { itemProps: (item) => ({ label: `${item?.date} - ${item?.title}` }) },
            fields: [
              { type: "string", name: "date", label: "時間 (例: 2026/06 - 2026/08)" },
              {
                type: "string",
                name: "type",
                label: "類別",
                options: ["工讀實習", "領導幹部", "專業證照", "社團與志工"],
              },
              { type: "string", name: "title", label: "職稱 / 證照 / 活動名稱" },
              { type: "string", name: "organization", label: "單位 / 學校 / 發證機構" },
              { type: "string", name: "description", label: "具體成果與數據說明", ui: { component: "textarea" } },
            ],
          },
          {
            type: "object",
            name: "resumeWeb",
            label: "6. 網頁版履歷 (中英文自傳)",
            fields: [
              { type: "string", name: "zhBio", label: "中文自傳", ui: { component: "textarea" } },
              { type: "string", name: "enSummary", label: "英文 Summary", ui: { component: "textarea" } },
            ],
          },
        ],
      },
      {
        name: "product",
        label: "商城商品管理",
        path: "content/products",
        format: "json",
        fields: [
          { type: "string", name: "title", label: "商品名稱", isTitle: true, required: true },
          { type: "string", name: "type", label: "商品類型", options: [{ value: "digital", label: "數位商品" }, { value: "physical", label: "實體商品" }] },
          { type: "number", name: "price", label: "售價 (新台幣，整數)" },
          { type: "boolean", name: "published", label: "上架中 (取消勾選即下架)" },
          { type: "string", name: "summary", label: "一句話簡介", ui: { component: "textarea" } },
          { type: "string", name: "description", label: "詳細說明", ui: { component: "textarea" } },
          { type: "image", name: "image", label: "商品圖片 (可留空)" },
          { type: "string", name: "downloadUrl", label: "數位商品下載連結 (購買後才給買家，勿公開)" },
          { type: "number", name: "stock", label: "庫存 (實體商品用，數位商品可留空)" },
        ],
      },
    ],
  },
});