// tina/config.ts
import { defineConfig } from "tinacms";
var branch = process.env.GITHUB_BRANCH || process.env.VERCEL_GIT_COMMIT_REF || process.env.HEAD || "main";
var config_default = defineConfig({
  branch,
  clientId: process.env.NEXT_PUBLIC_TINA_CLIENT_ID || "",
  token: process.env.TINA_TOKEN || "",
  build: {
    outputFolder: "admin",
    publicFolder: "public"
  },
  media: {
    tina: {
      mediaRoot: "images",
      publicFolder: "public"
    }
  },
  schema: {
    collections: [
      {
        name: "siteData",
        label: "\u500B\u4EBA\u54C1\u724C\u8207\u5C65\u6B77\u7DB2\u7AD9\u7BA1\u7406",
        path: "content",
        format: "json",
        match: { include: "site-data" },
        ui: {
          allowedActions: { create: false, delete: false }
        },
        fields: [
          {
            type: "object",
            name: "hero",
            label: "1. \u9996\u9801\u8A2D\u5B9A (\u5B9A\u4F4D/\u7167\u7247/\u806F\u7D61\u65B9\u5F0F)",
            fields: [
              { type: "string", name: "name", label: "\u4E2D\u6587\u59D3\u540D" },
              { type: "string", name: "enName", label: "\u82F1\u6587\u59D3\u540D" },
              { type: "string", name: "tagline", label: "\u6838\u5FC3\u5B9A\u4F4D\u4E00\u53E5\u8A71" },
              { type: "string", name: "subTagline", label: "\u526F\u6A19\u8AAA\u660E", ui: { component: "textarea" } },
              { type: "image", name: "avatar", label: "\u500B\u4EBA\u5927\u982D\u7167" },
              { type: "string", name: "pdfUrl", label: "\u53EF\u4E0B\u8F09 PDF \u5C65\u6B77\u8DEF\u5F91 (\u9810\u8A2D /resume.pdf)" },
              {
                type: "object",
                name: "contacts",
                label: "\u806F\u7D61\u8207\u793E\u7FA4\u9023\u7D50",
                fields: [
                  { type: "string", name: "email", label: "Email" },
                  { type: "string", name: "phone", label: "\u806F\u7D61\u96FB\u8A71" },
                  { type: "string", name: "phoneNote", label: "\u96FB\u8A71\u5099\u8A3B (\u4F8B: \u63A5\u807D\u6642\u9593\u8AAA\u660E)" },
                  { type: "string", name: "github", label: "GitHub \u7DB2\u5740" },
                  { type: "string", name: "linkedin", label: "LinkedIn \u7DB2\u5740" },
                  { type: "string", name: "job104", label: "104 \u5C65\u6B77\u7DB2\u5740" }
                ]
              }
            ]
          },
          {
            type: "object",
            name: "domains",
            label: "2. \u4E09\u5927\u9818\u57DF\u5165\u53E3\u7C21\u4ECB",
            list: true,
            ui: { itemProps: (item) => ({ label: item?.title }) },
            fields: [
              { type: "string", name: "id", label: "\u9818\u57DF\u4EE3\u78BC (mech / semi / info)" },
              { type: "string", name: "title", label: "\u9818\u57DF\u540D\u7A31" },
              { type: "string", name: "summary", label: "\u4E00\u53E5\u8A71\u7279\u8272\u63CF\u8FF0", ui: { component: "textarea" } },
              { type: "string", name: "skills", label: "\u95DC\u9375\u6280\u80FD\u6A19\u7C64 (\u9017\u865F\u5206\u9694)" }
            ]
          },
          {
            type: "object",
            name: "projects",
            label: "3. \u4F5C\u54C1\u96C6\u5C08\u6848\u7BA1\u7406 (\u53EF\u96A8\u6642\u65B0\u589E/\u4FEE\u6539)",
            list: true,
            ui: { itemProps: (item) => ({ label: `[${item?.category}] ${item?.title}` }) },
            fields: [
              {
                type: "string",
                name: "category",
                label: "\u6240\u5C6C\u9818\u57DF",
                options: ["\u6A5F\u68B0\u8A2D\u8A08", "\u534A\u5C0E\u9AD4", "\u8CC7\u8A0A\u76F8\u95DC"]
              },
              { type: "string", name: "title", label: "\u5C08\u6848\u540D\u7A31" },
              { type: "string", name: "period", label: "\u6642\u671F/\u8AB2\u7A0B\u6A19\u7C64" },
              { type: "image", name: "image", label: "\u5C08\u6848\u5716\u7247/\u5716\u8868" },
              { type: "string", name: "metricHighlight", label: "\u4EAE\u9EDE\u6578\u64DA\u5FBD\u7AE0 (\u986F\u793A\u65BC\u5361\u7247\u5C01\u9762)" },
              { type: "string", name: "background", label: "\u2460 \u80CC\u666F (Background)", ui: { component: "textarea" } },
              { type: "string", name: "role", label: "\u2461 \u6211\u7684\u89D2\u8272 (My Role)", ui: { component: "textarea" } },
              { type: "string", name: "approach", label: "\u2462 \u505A\u6CD5 (Approach)", ui: { component: "textarea" } },
              { type: "string", name: "results", label: "\u2463 \u6578\u64DA\u6210\u679C (Data Results)", ui: { component: "textarea" } },
              { type: "string", name: "reflection", label: "\u2464 \u53CD\u601D (Reflection)", ui: { component: "textarea" } }
            ]
          },
          {
            type: "object",
            name: "education",
            label: "4. \u5B78\u6B77\u80CC\u666F",
            list: true,
            ui: { itemProps: (item) => ({ label: item?.school }) },
            fields: [
              { type: "string", name: "school", label: "\u5B78\u6821\u540D\u7A31" },
              { type: "string", name: "major", label: "\u79D1\u7CFB/\u5B78\u7A0B" },
              { type: "string", name: "period", label: "\u5C31\u5B78\u671F\u9593" },
              { type: "string", name: "details", label: "\u4FEE\u8AB2\u8207\u7279\u8272\u8AAA\u660E", ui: { component: "textarea" } }
            ]
          },
          {
            type: "object",
            name: "timeline",
            label: "5. \u7D93\u6B77\u6642\u9593\u8EF8 (\u5DE5\u8B80/\u9818\u5C0E/\u8B49\u7167/\u793E\u5718/\u5FD7\u5DE5)",
            list: true,
            ui: { itemProps: (item) => ({ label: `${item?.date} - ${item?.title}` }) },
            fields: [
              { type: "string", name: "date", label: "\u6642\u9593 (\u4F8B: 2026/06 - 2026/08)" },
              {
                type: "string",
                name: "type",
                label: "\u985E\u5225",
                options: ["\u5DE5\u8B80\u5BE6\u7FD2", "\u9818\u5C0E\u5E79\u90E8", "\u5C08\u696D\u8B49\u7167", "\u793E\u5718\u8207\u5FD7\u5DE5"]
              },
              { type: "string", name: "title", label: "\u8077\u7A31 / \u8B49\u7167 / \u6D3B\u52D5\u540D\u7A31" },
              { type: "string", name: "organization", label: "\u55AE\u4F4D / \u5B78\u6821 / \u767C\u8B49\u6A5F\u69CB" },
              { type: "string", name: "description", label: "\u5177\u9AD4\u6210\u679C\u8207\u6578\u64DA\u8AAA\u660E", ui: { component: "textarea" } }
            ]
          },
          {
            type: "object",
            name: "resumeWeb",
            label: "6. \u7DB2\u9801\u7248\u5C65\u6B77 (\u4E2D\u82F1\u6587\u81EA\u50B3)",
            fields: [
              { type: "string", name: "zhBio", label: "\u4E2D\u6587\u81EA\u50B3", ui: { component: "textarea" } },
              { type: "string", name: "enSummary", label: "\u82F1\u6587 Summary", ui: { component: "textarea" } }
            ]
          }
        ]
      },
      {
        name: "product",
        label: "\u5546\u57CE\u5546\u54C1\u7BA1\u7406",
        path: "content/products",
        format: "json",
        fields: [
          { type: "string", name: "title", label: "\u5546\u54C1\u540D\u7A31", isTitle: true, required: true },
          { type: "string", name: "type", label: "\u5546\u54C1\u985E\u578B", options: [{ value: "digital", label: "\u6578\u4F4D\u5546\u54C1" }, { value: "physical", label: "\u5BE6\u9AD4\u5546\u54C1" }] },
          { type: "number", name: "price", label: "\u552E\u50F9 (\u65B0\u53F0\u5E63\uFF0C\u6574\u6578)" },
          { type: "boolean", name: "published", label: "\u4E0A\u67B6\u4E2D (\u53D6\u6D88\u52FE\u9078\u5373\u4E0B\u67B6)" },
          { type: "string", name: "summary", label: "\u4E00\u53E5\u8A71\u7C21\u4ECB", ui: { component: "textarea" } },
          { type: "string", name: "description", label: "\u8A73\u7D30\u8AAA\u660E", ui: { component: "textarea" } },
          { type: "image", name: "image", label: "\u5546\u54C1\u5716\u7247 (\u53EF\u7559\u7A7A)" },
          { type: "string", name: "downloadUrl", label: "\u6578\u4F4D\u5546\u54C1\u4E0B\u8F09\u9023\u7D50 (\u8CFC\u8CB7\u5F8C\u624D\u7D66\u8CB7\u5BB6\uFF0C\u52FF\u516C\u958B)" },
          { type: "number", name: "stock", label: "\u5EAB\u5B58 (\u5BE6\u9AD4\u5546\u54C1\u7528\uFF0C\u6578\u4F4D\u5546\u54C1\u53EF\u7559\u7A7A)" }
        ]
      }
    ]
  }
});
export {
  config_default as default
};
