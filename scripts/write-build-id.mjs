import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { writeFileSync } from "node:fs";

let revision = process.env.WORKERS_CI_COMMIT_SHA || process.env.GITHUB_SHA;
if (!revision) {
  try {
    revision = execFileSync("git", ["rev-parse", "HEAD"], { encoding: "utf8" }).trim();
  } catch {
    console.warn("No Git revision available for this local build.");
    revision = "local";
  }
}

writeFileSync("public/build-id.txt", createHash("sha256").update(revision).digest("hex"));
