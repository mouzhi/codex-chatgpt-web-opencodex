// The only exception is glob 7 in packaging tools (@electron/asar and rimraf).
// It is not shipped with the app. Remove the exception when these tools accept
// a patched glob. The launcher pins the patched tar for its archive consumers.
const { spawnSync } = require("node:child_process");

const BUILD_TOOL_ONLY = [
  // glob 7.2.3 via @electron/asar 3.4.1 and rimraf 2.6.3.
  "GHSA-c6wh-w8c3-cv3g",
];

const result = spawnSync(process.execPath, ["audit", ...BUILD_TOOL_ONLY.map(id => `--ignore=${id}`)], {
  cwd: require("node:path").resolve(__dirname, ".."),
  stdio: "inherit",
});
process.exit(result.status ?? 1);
