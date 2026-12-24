import { parse } from "csv-parse/sync";
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import assert from "node:assert/strict";
const month = process.argv[2] ?? new Date().toISOString().slice(0, 7);
assert.match(month, /^20\d\d-(0[1-9]|1[0-2])$/);
const questions = parse(readFileSync("geo/questions.csv"), { columns: true });
const engines = ["Google", "Gemini", "ChatGPT", "Claude"];
const file = "geo/results/" + month + ".csv";
const keys = [
  "id",
  "engine",
  "branded",
  "question",
  "expected",
  "date",
  "product",
  "mentioned",
  "cited",
  "url",
  "correct",
  "notes",
];
const expected = questions.flatMap((q) =>
  engines.map((engine) => ({ ...q, engine })),
);
if (!existsSync(file)) {
  mkdirSync("geo/results", { recursive: true });
  const quote = (s) => '"' + String(s ?? "").replaceAll('"', '""') + '"';
  writeFileSync(
    file,
    [
      keys.join(","),
      ...expected.map((row) => keys.map((k) => quote(row[k])).join(",")),
    ].join("\n") + "\n",
    { flag: "wx" },
  );
}
const rows = parse(readFileSync(file), { columns: true, bom: true });
assert.equal(rows.length, expected.length);
const seen = new Set();
for (const row of rows) {
  const key = row.id + row.engine;
  assert(
    !seen.has(key) &&
      expected.some(
        (r) =>
          r.id === row.id &&
          r.engine === row.engine &&
          r.branded === row.branded &&
          r.question === row.question,
      ),
    key,
  );
  seen.add(key);
  for (const k of ["mentioned", "cited", "correct"])
    assert(["", "yes", "no", "na"].includes(row[k]), key + " " + k);
  if (row.cited === "yes")
    assert(
      /^https:\/\/(www\.)?algohusky\.com\//.test(row.url),
      key + " citation URL",
    );
}
console.log(file);
for (const engine of engines)
  for (const branded of ["no", "yes"]) {
    const group = rows.filter(
      (r) => r.engine === engine && r.branded === branded,
    );
    const done = group.filter(
      (r) =>
        r.date &&
        r.product &&
        ["yes", "no"].includes(r.mentioned) &&
        ["yes", "no"].includes(r.cited) &&
        r.correct,
    );
    const counts = ["mentioned", "cited", "correct"].map(
      (k) =>
        k +
        "=" +
        done.filter((r) => r[k] === "yes").length +
        "/" +
        done.filter((r) => r[k] !== "na").length,
    );
    console.log(
      engine,
      "branded=" + branded,
      done.length + "/" + group.length,
      "complete",
      ...counts,
    );
  }
