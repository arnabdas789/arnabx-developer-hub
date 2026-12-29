const fs = require("node:fs");
const path = require("node:path");

const resourceDir = path.join(__dirname, "..", "resources");
const files = fs
  .readdirSync(resourceDir)
  .filter((file) => file.endsWith(".json"));

const resources = files.flatMap((file) => {
  const data = JSON.parse(
    fs.readFileSync(path.join(resourceDir, file), "utf8"),
  );
  return data.map((item) => ({ ...item, source: file }));
});

async function checkLink(item) {
  const url = item.url;

  try {
    const response = await fetch(url, {
      method: "HEAD",
      redirect: "follow",
      signal: AbortSignal.timeout(12000),
      headers: { "User-Agent": "ArnabX-Developer-Hub-Link-Validator/1.0" },
    });

    if (response.status === 405 || response.status === 501) {
      const fallback = await fetch(url, {
        method: "GET",
        redirect: "follow",
        signal: AbortSignal.timeout(12000),
        headers: { "User-Agent": "ArnabX-Developer-Hub-Link-Validator/1.0" },
      });
      if (fallback.status === 404 || fallback.status === 410) {
        return { type: "broken", item, status: fallback.status };
      }
      return { type: "ok", item, status: fallback.status };
    }

    if (response.status === 404 || response.status === 410) {
      return { type: "broken", item, status: response.status };
    }

    if (response.status >= 400) {
      return { type: "warning", item, status: response.status };
    }

    return { type: "ok", item, status: response.status };
  } catch (error) {
    return { type: "warning", item, message: error.message };
  }
}

async function main() {
  console.log("\n=== ARNABX LINK VALIDATOR ===");
  console.log(`Resources to check: ${resources.length}\n`);

  const results = await Promise.all(resources.map(checkLink));

  for (const result of results) {
    if (result.type === "broken") {
      console.log(
        `BROKEN [${result.status}] ${result.item.name} — ${result.item.url}`,
      );
    } else if (result.type === "warning") {
      console.log(
        `WARNING ${result.item.name} — ${result.status || result.message}`,
      );
    } else {
      console.log(`OK [${result.status}] ${result.item.name}`);
    }
  }

  const broken = results.filter((result) => result.type === "broken").length;
  const warnings = results.filter((result) => result.type === "warning").length;

  console.log("\n===== LINK CHECK SUMMARY =====");
  console.log(`Checked: ${results.length}`);
  console.log(`Broken: ${broken}`);
  console.log(`Warnings: ${warnings}`);

  if (broken > 0) {
    console.error("\nBroken links found. Please review the resource database.");
    process.exitCode = 1;
  } else {
    console.log("\nNo confirmed broken links found.");
  }
}

main().catch((error) => {
  console.error("Link validator failed:", error);
  process.exitCode = 1;
});
