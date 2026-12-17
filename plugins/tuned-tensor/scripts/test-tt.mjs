import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const root = mkdtempSync(join(tmpdir(), "tt-plugin-"));
const run = (args, status = 0) => {
  const result = spawnSync("tt", [...args, "--json"], {
    cwd: root, encoding: "utf8", env: { ...process.env, CI: "1",
      TUNED_TENSOR_HOME: join(root, "home"), TT_LOCAL_HOME: join(root, "store") },
  });
  assert.equal(result.status, status, result.error?.message ?? result.stderr + result.stdout);
  return JSON.parse(result.stdout);
};
try {
  const { schema_version, commands } = run(["commands"]);
  assert.equal(schema_version, 1);
  const skills = new URL("../skills/", import.meta.url);
  for (const dir of readdirSync(skills, { withFileTypes: true }).filter(dir => dir.isDirectory())) {
    const source = readFileSync(new URL(dir.name + "/SKILL.md", skills), "utf8");
    for (const [line] of source.matchAll(/^tt .+$/gm)) {
      if (line === "tt --version") continue;
      const entry = commands.filter(({ path }) => (line + " ").startsWith("tt " + path + " "))
        .sort((a, b) => b.path.length - a.path.length)[0];
      assert.ok(entry, line);
      for (const [flag] of line.matchAll(/--[a-z-]+/g)) {
        assert.ok(flag === "--json" || entry.flags.some(item => item.name === flag), line);
      }
    }
  }
  const describe = path => run(["commands", "describe", path]).command;
  for (const path of ["init", "validate", "pipeline plan", "pipeline run", "runs report"]) {
    assert.deepEqual(describe(path), commands.find(entry => entry.path === path));
  }
  const file = join(root, "tunedtensor.json");
  assert.ok(run(["init", "--name", "Plugin check", "--model", "Qwen/Qwen3.5-2B"]).ok);
  const spec = JSON.parse(readFileSync(file, "utf8"));
  spec.system_prompt = "Classify sentiment in one word.";
  spec.examples = [{ input: "Great", output: "positive" }, { input: "Awful", output: "negative" }];
  writeFileSync(file, JSON.stringify(spec));
  const sha = createHash("sha256").update(readFileSync(file)).digest("hex");
  assert.equal(run(["spec", "validate"]).scope, "document");
  assert.equal(run(["validate", "tunedtensor.json"]).spec.sha256, sha);
  const pipeline = (step, ...args) => run(["pipeline", step, "--spec", "tunedtensor.json", ...args]);
  assert.equal(pipeline("validate").valid, true);
  const plan = pipeline("plan");
  const dry = pipeline("run", "--dry-run");
  assert.equal(dry.dry_run, true);
  assert.equal(dry.spec.sha256, sha);
  assert.deepEqual(plan.steps, dry.steps);
  assert.equal(run(["runs", "report", "missing"], 1).error.code, "LOCAL_CLI_ERROR");
  writeFileSync(file, JSON.stringify({ ...spec, hyperparamters: {} }));
  assert.match(run(["validate"], 1).error.message, /hyperparamters/);
  console.log("Verified skill examples, catalog, creation, validation, preview and missing report handling.");
} finally {
  rmSync(root, { recursive: true, force: true });
}
