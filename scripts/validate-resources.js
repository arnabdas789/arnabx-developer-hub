const fs = require("fs");
const path = require("path");

const directory = path.join(__dirname, "../resources");
const files = fs
  .readdirSync(directory)
  .filter((file) => file.endsWith(".json"))
  .sort();

const errors = [];
const seenUrls = new Map();
let total = 0;

for (const file of files) {
  const filePath = path.join(directory, file);
  let resources;

  try {
    resources = JSON.parse(fs.readFileSync(filePath, "utf8"));
  } catch (error) {
    errors.push(`${file}: Invalid JSON - ${error.message}`);
    continue;
  }

  if (!Array.isArray(resources)) {
    errors.push(`${file}: Root must be an array`);
    continue;
  }

  resources.forEach((item, index) => {
    const location = `${file}[${index}]`;

    if (!item || typeof item !== "object" || Array.isArray(item)) {
      errors.push(`${location}: Resource must be an object`);
      return;
    }

    for (const field of ["name", "url", "description", "category"]) {
      if (typeof item[field] !== "string" || !item[field].trim()) {
        errors.push(`${location}: Missing or invalid "${field}"`);
      }
    }

    if (typeof item.url === "string" && item.url.trim()) {
      try {
        const parsed = new URL(item.url);

        if (!["http:", "https:"].includes(parsed.protocol)) {
          errors.push(`${location}: Only HTTP/HTTPS URLs allowed`);
        }

        const normalized = parsed.href.replace(/\/$/, "");

        if (seenUrls.has(normalized)) {
          errors.push(
            `${location}: Duplicate URL also found in ${seenUrls.get(normalized)}`,
          );
        } else {
          seenUrls.set(normalized, location);
        }
      } catch {
        errors.push(`${location}: Invalid URL`);
      }
    }

    total++;
  });
}

console.log("\n=== ARNABX RESOURCE VALIDATOR ===");
console.log(`Files scanned: ${files.length}`);
console.log(`Resources scanned: ${total}`);

if (errors.length) {
  console.error(`\n${errors.length} validation error(s):`);
  errors.forEach((error) => console.error(`- ${error}`));
  process.exitCode = 1;
} else {
  console.log("\nAll resource databases passed validation.");
}
