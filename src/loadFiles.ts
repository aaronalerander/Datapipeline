import { readFileSync } from "fs";

function loadFiles(): object[][] {
  const filePaths = process.argv.slice(2); // all arguments after script name

  if (filePaths.length === 0) {
    console.log("Error:No Json files provided.");
    console.log("Usage: ts-node src/index.ts <file1.json> [file2.json...]");
    process.exit(1);
  }

  const jsonObjects = filePaths.map((path) => {
    const raw = readFileSync(path, "utf8");
    return JSON.parse(raw);
  });

  return jsonObjects;
}

export { loadFiles };
