import { execFileSync, spawnSync } from "node:child_process";

function runGit(repoPath, args) {
  return execFileSync(
    "git",
    ["-C", repoPath, "-c", "core.quotepath=false", ...args],
    {
      encoding: "utf8",
      maxBuffer: 32 * 1024 * 1024,
    },
  );
}

function assertSafeRelativePath(filePath) {
  if (
    !filePath ||
    filePath.startsWith("/") ||
    filePath.startsWith("\\") ||
    filePath.includes("..") ||
    filePath.includes("\0")
  ) {
    throw new Error(`Unsafe repository path rejected: ${filePath}`);
  }
}

export function getCommitMeta(repoPath, ref = "origin/develop") {
  const raw = runGit(repoPath, [
    "log",
    "-1",
    "--format=%H%n%h%n%cI%n%s",
    ref,
  ]).trim();
  const [sha = "", shortSha = "", committedAt = "", subject = ""] =
    raw.split(/\r?\n/);
  if (!/^[0-9a-f]{40}$/.test(sha)) {
    throw new Error(`Invalid commit SHA resolved for ${ref}: ${sha}`);
  }
  return {
    ref,
    sha,
    shortSha,
    committedAt,
    committedDate: committedAt.slice(0, 10),
    subject,
  };
}

export function listTrackedToolBlobs(repoPath, commitSha) {
  const raw = runGit(repoPath, ["ls-tree", "-r", "--full-tree", commitSha]);
  const blobs = new Map();
  for (const line of raw.split(/\r?\n/)) {
    if (!line.trim()) continue;
    const tabIdx = line.indexOf("\t");
    if (tabIdx < 0) continue;
    const meta = line.slice(0, tabIdx).trim().split(/\s+/);
    const filePath = line.slice(tabIdx + 1).trim();
    if (meta[1] === "blob") {
      blobs.set(filePath, meta[2]);
    }
  }
  return blobs;
}

export function listTrackedFiles(repoPath, commitSha) {
  return [...listTrackedToolBlobs(repoPath, commitSha).keys()].sort();
}

export function readTrackedFile(repoPath, commitSha, filePath) {
  assertSafeRelativePath(filePath);
  return runGit(repoPath, ["show", `${commitSha}:${filePath}`]);
}

export function readTrackedFilesBatch(repoPath, blobMap, filePaths) {
  const result = new Map();
  const validPaths = filePaths.filter((p) => {
    assertSafeRelativePath(p);
    return blobMap.has(p);
  });
  if (!validPaths.length) return result;

  const input = `${validPaths.map((p) => blobMap.get(p)).join("\n")}\n`;
  const proc = spawnSync("git", ["-C", repoPath, "cat-file", "--batch"], {
    input,
    maxBuffer: 64 * 1024 * 1024,
  });
  if (proc.status !== 0 || !proc.stdout) {
    for (const p of validPaths) {
      result.set(
        p,
        Buffer.from(readTrackedFile(repoPath, "HEAD", p), "utf8").toString(
          "utf8",
        ),
      );
    }
    return result;
  }

  const buf = proc.stdout;
  let offset = 0;
  for (const filePath of validPaths) {
    const nl = buf.indexOf(0x0a, offset);
    const header = buf
      .subarray(offset, nl)
      .toString("utf8")
      .trim()
      .split(/\s+/);
    const size = Number.parseInt(header[2], 10);
    const bodyStart = nl + 1;
    const bodyEnd = bodyStart + size;
    result.set(filePath, buf.subarray(bodyStart, bodyEnd).toString("utf8"));
    offset = bodyEnd + 1;
  }
  return result;
}
