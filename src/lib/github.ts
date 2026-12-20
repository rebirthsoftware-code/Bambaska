import "server-only";
import { CONTENT_BRANCH, CONTENT_REPO } from "./config";

/** Overridable so the storage layer can be exercised against a stand-in server in tests. */
const API = process.env.GITHUB_API_URL || "https://api.github.com";

export class GitHubError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}

export const githubToken = () => process.env.GITHUB_TOKEN || "";

async function gh<T>(path: string, init: RequestInit = {}): Promise<T> {
  const res = await fetch(`${API}/repos/${CONTENT_REPO}${path}`, {
    ...init,
    cache: "no-store",
    headers: {
      accept: "application/vnd.github+json",
      authorization: `Bearer ${githubToken()}`,
      "x-github-api-version": "2022-11-28",
      "user-agent": "bambaska-admin",
      ...(init.body ? { "content-type": "application/json" } : {}),
      ...init.headers,
    },
  });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new GitHubError(
      res.status,
      `GitHub ${res.status} ${path}: ${text.slice(0, 200)}`,
    );
  }
  return (res.status === 204 ? undefined : await res.json()) as T;
}

type ContentsFile = { sha: string; content: string; encoding: string };
type PutResult = {
  content: { sha: string; path: string };
  commit: { sha: string };
};

/** Reads a text file from the content branch, or null when it does not exist. */
export async function readFile(
  path: string,
): Promise<{ text: string; sha: string } | null> {
  try {
    const file = await gh<ContentsFile>(
      `/contents/${path}?ref=${encodeURIComponent(CONTENT_BRANCH)}`,
    );
    return {
      text: Buffer.from(file.content, "base64").toString("utf8"),
      sha: file.sha,
    };
  } catch (err) {
    if (err instanceof GitHubError && err.status === 404) return null;
    throw err;
  }
}

/**
 * Creates the content branch when it is missing. It is an orphan branch that
 * holds only data, plus a vercel.json that tells Vercel not to deploy it, so
 * saving content never spends a build.
 */
export async function ensureBranch(): Promise<void> {
  try {
    await gh(`/git/ref/heads/${CONTENT_BRANCH}`);
    return;
  } catch (err) {
    if (!(err instanceof GitHubError) || err.status !== 404) throw err;
  }
  const vercel =
    JSON.stringify({ git: { deploymentEnabled: false } }, null, 2) + "\n";
  const readme =
    "# Site içeriği\n\nBu dal yönetim paneli tarafından yazılır: `content.json` ve `media/`.\nElle düzenlemeyin; değişiklikleri panelden yapın.\n";
  const tree = await gh<{ sha: string }>(`/git/trees`, {
    method: "POST",
    body: JSON.stringify({
      tree: [
        { path: "vercel.json", mode: "100644", type: "blob", content: vercel },
        { path: "README.md", mode: "100644", type: "blob", content: readme },
      ],
    }),
  });
  const commit = await gh<{ sha: string }>(`/git/commits`, {
    method: "POST",
    body: JSON.stringify({
      message: "İçerik dalını oluştur",
      tree: tree.sha,
      parents: [],
    }),
  });
  await gh(`/git/refs`, {
    method: "POST",
    body: JSON.stringify({
      ref: `refs/heads/${CONTENT_BRANCH}`,
      sha: commit.sha,
    }),
  });
}

/** Creates or replaces a file on the content branch and returns the new commit hash. */
export async function writeFile(
  path: string,
  data: Buffer,
  message: string,
): Promise<string> {
  await ensureBranch();
  // A retry covers the case where another save landed between our read and write.
  for (let attempt = 0; ; attempt++) {
    const existing = await gh<ContentsFile>(
      `/contents/${path}?ref=${encodeURIComponent(CONTENT_BRANCH)}`,
    ).catch((err) => {
      if (err instanceof GitHubError && err.status === 404) return null;
      throw err;
    });
    try {
      const result = await gh<PutResult>(`/contents/${path}`, {
        method: "PUT",
        body: JSON.stringify({
          message,
          branch: CONTENT_BRANCH,
          content: data.toString("base64"),
          ...(existing ? { sha: existing.sha } : {}),
        }),
      });
      return result.commit.sha;
    } catch (err) {
      if (
        attempt < 2 &&
        err instanceof GitHubError &&
        (err.status === 409 || err.status === 422)
      )
        continue;
      throw err;
    }
  }
}

/**
 * Reads a text file, lets `next` produce its new contents and writes them
 * back. If someone else saved in between, it reads again and repeats, so
 * nothing they wrote is lost. `next` returning null leaves the file alone.
 */
export async function updateFile(
  path: string,
  next: (current: string | null) => string | null,
  message: string,
): Promise<void> {
  await ensureBranch();
  for (let attempt = 0; ; attempt++) {
    const existing = await readFile(path);
    const text = next(existing?.text ?? null);
    if (text === null) return;
    try {
      await gh<PutResult>(`/contents/${path}`, {
        method: "PUT",
        body: JSON.stringify({
          message,
          branch: CONTENT_BRANCH,
          content: Buffer.from(text, "utf8").toString("base64"),
          ...(existing ? { sha: existing.sha } : {}),
        }),
      });
      return;
    } catch (err) {
      if (
        attempt < 4 &&
        err instanceof GitHubError &&
        (err.status === 409 || err.status === 422)
      )
        continue;
      throw err;
    }
  }
}

/** A permanent CDN link to a file at an exact commit: correct MIME type, range requests, immutable cache. */
export const cdnUrl = (commit: string, path: string) =>
  `https://cdn.jsdelivr.net/gh/${CONTENT_REPO}@${commit}/${path}`;
