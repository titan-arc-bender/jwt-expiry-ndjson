import { readFileSync, writeFileSync, renameSync } from "node:fs";
const lines = readFileSync(0, "utf8").trim().split("\n").filter(Boolean);
const out = lines.map((tok) => {
  const payload = JSON.parse(Buffer.from(tok.split(".")[1] || "e30=", "base64url").toString());
  return JSON.stringify({ exp: payload.exp ?? null, sub: payload.sub ?? "" });
}).join("\n") + "\n";
const tmp = `/tmp/jwt-${process.pid}.ndjson`;
writeFileSync(tmp, out, "utf8");
renameSync(tmp, process.argv[2] || "expiry.ndjson");