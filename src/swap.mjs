#!/usr/bin/env node
/**
 * Zero-dependency CLI & module for swapping a product description into
 * Plantain Prompts ecommerce photography templates.
 *
 * Usage:
 *   node src/swap.mjs "a matte black ceramic espresso mug" --id graphic-engagement-pearl-room
 *   node src/swap.mjs "a frosted amber glass dropper bottle" --list 5
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_PATH = path.resolve(__dirname, "../prompts/product-photography-templates.json");

export function loadTemplates() {
  return JSON.parse(fs.readFileSync(DATA_PATH, "utf8")).templates;
}

export function renderPrompt(templateStr, productName) {
  const clean = String(productName || "").trim();
  if (!clean) throw new Error("A non-empty product description is required.");
  return templateStr.replaceAll("{{PRODUCT}}", clean);
}

export function renderAll(productName) {
  return loadTemplates().map((item) => ({
    id: item.id,
    title: item.title,
    scene_url: item.scene_url,
    prompt: renderPrompt(item.template, productName),
  }));
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  const product = args.find((a) => !a.startsWith("--"));
  if (!product) {
    console.error('Usage: node src/swap.mjs "<product description>" [--id <slug>] [--list <n>]');
    process.exit(1);
  }
  const idIdx = args.indexOf("--id");
  const listIdx = args.indexOf("--list");
  const rendered = renderAll(product);

  if (idIdx !== -1 && args[idIdx + 1]) {
    const match = rendered.find((r) => r.id === args[idIdx + 1]);
    if (!match) {
      console.error(`Template id "${args[idIdx + 1]}" not found.`);
      process.exit(1);
    }
    console.log(match.prompt);
  } else {
    const limit = listIdx !== -1 ? Number(args[listIdx + 1]) || 5 : 3;
    for (const item of rendered.slice(0, limit)) {
      console.log(`=== ${item.title} (${item.id}) ===\n${item.prompt}\n`);
    }
  }
}
