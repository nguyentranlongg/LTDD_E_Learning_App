// Đẩy dữ liệu mẫu (scripts/seed-data.json) lên MockAPI.
//
// Cách dùng:
//   node scripts/seed-mockapi.mjs https://<project-id>.mockapi.io/api/v1
//   node scripts/seed-mockapi.mjs https://<project-id>.mockapi.io/api/v1 --reset   (xóa dữ liệu cũ trước)
//
// Yêu cầu: trên MockAPI đã tạo 2 resource tên "courses" và "users".

import { readFile } from "node:fs/promises";

const [baseUrl, flag] = process.argv.slice(2);
if (!baseUrl) {
  console.error("Usage: node scripts/seed-mockapi.mjs <MOCKAPI_BASE_URL> [--reset]");
  process.exit(1);
}
const api = baseUrl.replace(/\/$/, "");
const seed = JSON.parse(await readFile(new URL("./seed-data.json", import.meta.url), "utf8"));

async function request(method, path, body) {
  const res = await fetch(`${api}${path}`, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (res.status === 404 && method === "GET") return [];
  if (!res.ok) throw new Error(`${method} ${path} -> ${res.status} ${await res.text()}`);
  return res.json();
}

for (const resource of ["courses", "users"]) {
  const existing = await request("GET", `/${resource}`);
  if (existing.length > 0 && flag !== "--reset") {
    console.log(`"${resource}" already has ${existing.length} items, skipping (use --reset to replace).`);
    continue;
  }
  for (const item of existing) await request("DELETE", `/${resource}/${item.id}`);
  for (const item of seed[resource]) {
    const created = await request("POST", `/${resource}`, item);
    console.log(`+ ${resource}/${created.id}  ${item.title ?? item.email}`);
  }
}
console.log("\nDone! Demo account: demo@elearning.com / 123456");
