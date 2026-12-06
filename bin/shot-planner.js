#!/usr/bin/env node
import fs from "node:fs/promises";
import {
  TOOL_VERSION,
  compareShotPlans,
  evaluateShotPlan,
  formatComparisonCsv,
  formatPlanCsv,
  formatPlanMarkdown,
} from "../index.js";

function usage() {
  return [
    `generatoraifree-shot-planner v${TOOL_VERSION} (offline AI video preflight & credit planner)`,
    "",
    "Usage:",
    "  gaf-shot-planner <plan.json> [--format json|csv|markdown]",
    "  gaf-shot-planner --stdin [--format json|csv|markdown]",
    "  gaf-shot-planner --compare <planA.json> <planB.json> [--format json|csv]",
    "  gaf-shot-planner --help | --version",
    "",
    "Exit codes:",
    "  0  Valid plan / comparison succeeded",
    "  1  Validation failed (invalid shot parameters, frame metadata, or budget)",
    "  2  CLI usage error, missing file, or malformed JSON",
  ].join("\n");
}

async function readStdin() {
  const chunks = [];
  for await (const chunk of process.stdin) {
    chunks.push(chunk);
  }
  return Buffer.concat(chunks).toString("utf8");
}

function parseJson(raw, sourceLabel) {
  try {
    return JSON.parse(raw);
  } catch (err) {
    process.stderr.write(`Invalid JSON in ${sourceLabel}: ${err.message}\n`);
    process.exit(2);
  }
}

async function main() {
  const args = process.argv.slice(2);
  if (args.length === 0 || args.includes("--help") || args.includes("-h")) {
    process.stdout.write(usage() + "\n");
    process.exit(args.length === 0 ? 2 : 0);
  }
  if (args.includes("--version") || args.includes("-v")) {
    process.stdout.write(`${TOOL_VERSION}\n`);
    process.exit(0);
  }

  let format = "json";
  const positional = [];
  let useStdin = false;
  let compareMode = false;

  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === "--format" || a === "-f") {
      format = String(args[++i] || "").toLowerCase();
    } else if (a === "--stdin") {
      useStdin = true;
    } else if (a === "--compare") {
      compareMode = true;
    } else if (a.startsWith("-")) {
      process.stderr.write(`Unknown option: ${a}\n`);
      process.exit(2);
    } else {
      positional.push(a);
    }
  }

  if (!["json", "csv", "markdown"].includes(format)) {
    process.stderr.write(`Unsupported --format "${format}". Use json, csv, or markdown.\n`);
    process.exit(2);
  }

  if (compareMode) {
    if (positional.length !== 2 || format === "markdown") {
      process.stderr.write("Usage: gaf-shot-planner --compare <planA.json> <planB.json> [--format json|csv]\n");
      process.exit(2);
    }
    let rawA, rawB;
    try {
      [rawA, rawB] = await Promise.all([
        fs.readFile(positional[0], "utf8"),
        fs.readFile(positional[1], "utf8"),
      ]);
    } catch (err) {
      process.stderr.write(`Unable to read comparison file: ${err.message}\n`);
      process.exit(2);
    }
    const result = compareShotPlans(parseJson(rawA, positional[0]), parseJson(rawB, positional[1]));
    if (!result.valid) {
      process.stdout.write(JSON.stringify(result, null, 2) + "\n");
      process.exit(1);
    }
    process.stdout.write(
      format === "csv" ? formatComparisonCsv(result) : JSON.stringify(result, null, 2) + "\n",
    );
    process.exit(0);
  }

  let raw = "";
  let label = "stdin";
  if (useStdin) {
    raw = await readStdin();
  } else if (positional.length === 1) {
    label = positional[0];
    try {
      raw = await fs.readFile(label, "utf8");
    } catch (err) {
      process.stderr.write(`Unable to read file "${label}": ${err.message}\n`);
      process.exit(2);
    }
  } else {
    process.stderr.write("Provide exactly one plan JSON path, --stdin, or --compare <A> <B>.\n");
    process.exit(2);
  }

  const evaluated = evaluateShotPlan(parseJson(raw, label));
  if (!evaluated.valid) {
    process.stdout.write(JSON.stringify(evaluated, null, 2) + "\n");
    process.exit(1);
  }

  if (format === "csv") {
    process.stdout.write(formatPlanCsv(evaluated));
  } else if (format === "markdown") {
    process.stdout.write(formatPlanMarkdown(evaluated));
  } else {
    process.stdout.write(JSON.stringify(evaluated, null, 2) + "\n");
  }
  process.exit(0);
}

main().catch((err) => {
  process.stderr.write(`Unexpected CLI error: ${err?.message || err}\n`);
  process.exit(2);
});
