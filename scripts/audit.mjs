import { readFileSync } from "node:fs";

const report = JSON.parse(readFileSync(process.argv[2], "utf8"));
if (report.runtimeError) throw new Error(report.runtimeError.message);
console.log("Lighthouse", report.finalDisplayedUrl || report.finalUrl);
for (const category of Object.values(report.categories)) {
  console.log(category.title, Math.round(category.score * 100));
}
for (const audit of Object.values(report.audits)) {
  if (audit.score !== null && audit.score < 0.9) {
    console.log(audit.id, audit.displayValue || audit.title);
  }
}
const metrics = report.audits.metrics?.details?.items?.[0];
if (metrics) console.log("LCP (ms)", metrics.largestContentfulPaint, "TBT (ms)", metrics.totalBlockingTime);
