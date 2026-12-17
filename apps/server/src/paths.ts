import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
let cursor = path.dirname(fileURLToPath(import.meta.url));
while (true) {
  try {
    if (
      JSON.parse(fs.readFileSync(path.join(cursor, "package.json"), "utf8"))
        .name === "tinker"
    )
      break;
  } catch {
    /* Keep walking from source or compiled output. */
  }
  const parent = path.dirname(cursor);
  if (parent === cursor)
    throw new Error(
      "Cannot locate Tinker workspace root. Keep the built server inside the checkout.",
    );
  cursor = parent;
}
export const projectRoot = cursor;
export const exampleDirectory = path.join(
  projectRoot,
  "examples",
  "compatibility",
);
