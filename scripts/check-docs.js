// Checks that the Markdown docs still match the code.
import { spawnSync } from "node:child_process";
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const workDir = join(root, "node_modules", ".cache", "check-docs");
const markdownFiles = [
  "README.md",
  "docs/API.md",
  "docs/BEST_PRACTICES.md",
  "docs/USAGE_EXAMPLES.md",
];

// Names that snippets may use without defining them.
const placeholders = `import "temporal-polyfill/global";

declare global {
  const date: Temporal.PlainDate;
  const dates: Temporal.PlainDate[];
  const zdtArray: Temporal.ZonedDateTime[];
  const someOperation: (date: Temporal.PlainDate) => string;
  const year: number;
  const month: number;
  const day: number;
}
`;

const read = (file) => readFileSync(join(root, file), "utf8");

const exported = new Set(
  readdirSync(join(root, "src"), { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && entry.name !== "types")
    .flatMap((entry) => [
      ...read(`src/${entry.name}/index.ts`).matchAll(/^export function\*? (\w+)/gm),
    ])
    .map((match) => match[1]),
);

const apiReference = read("docs/API.md");
const problems = [...exported]
  .filter((name) => !apiReference.includes(`\`${name}(`))
  .map((name) => `docs/API.md: ${name}() is not documented`);

const snippets = [];
for (const file of markdownFiles) {
  const text = read(file);

  for (const [, name] of text.matchAll(/TemporalKit\.(\w+)/g)) {
    if (!exported.has(name)) problems.push(`${file}: TemporalKit.${name} does not exist`);
  }

  for (const match of text.matchAll(/^([ \t]*)```(?:typescript|ts)\n([\s\S]*?)^\1```/gm)) {
    const line = text.slice(0, match.index).split("\n").length;
    snippets.push({ file, line, code: match[2] });
  }
}

rmSync(workDir, { recursive: true, force: true });
mkdirSync(workDir, { recursive: true });

for (const [index, { code }] of snippets.entries()) {
  writeFileSync(join(workDir, `${index}.ts`), `${code}\nexport {};\n`);
}
writeFileSync(join(workDir, "globals.d.ts"), placeholders);
writeFileSync(
  join(workDir, "tsconfig.json"),
  JSON.stringify({
    compilerOptions: {
      strict: true,
      noEmit: true,
      skipLibCheck: true,
      target: "esnext",
      module: "esnext",
      moduleResolution: "bundler",
      types: [],
      paths: {
        "temporal-kit": [join(root, "src/index.ts")],
        "temporal-kit/polyfilled": [join(root, "src/polyfilled.ts")],
      },
    },
    include: ["*.ts"],
  }),
);

const tsc = spawnSync(
  process.execPath,
  [join(root, "node_modules/typescript/bin/tsc"), "--project", workDir, "--pretty", "false"],
  { encoding: "utf8" },
);

if (tsc.status !== 0) {
  const errors = [...tsc.stdout.matchAll(/(\d+)\.ts\((\d+),\d+\): error (.*)/g)];
  for (const [, index, line, message] of errors) {
    const snippet = snippets[Number(index)];
    problems.push(`${snippet.file}:${snippet.line + Number(line)}: ${message}`);
  }
  if (errors.length === 0) problems.push(`tsc failed:\n${tsc.stdout}${tsc.stderr}`);
}

rmSync(workDir, { recursive: true, force: true });

console.log(`Checked ${exported.size} functions and ${snippets.length} snippets.`);
if (problems.length > 0) {
  console.error(problems.join("\n"));
  process.exitCode = 1;
}
