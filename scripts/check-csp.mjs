import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

const config = JSON.parse(readFileSync("vercel.json", "utf8"));
const policy = config.headers.find(rule => rule.source === "/(.*)").headers
  .find(header => header.key === "Content-Security-Policy").value;
for (const page of ["index.html", "404.html", "status.html"]) {
  const html = readFileSync("dist/" + page, "utf8");
  for (const [, code] of html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)) {
    if (!code.trim()) continue;
    const hash = createHash("sha256").update(code).digest("base64");
    if (!policy.includes("'sha256-" + hash + "'")) {
      throw new Error("Review the inline script in " + page + " and update vercel.json with 'sha256-" + hash + "'");
    }
  }
}
