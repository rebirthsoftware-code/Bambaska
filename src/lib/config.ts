/** Canonical public address of the site. */
export const SITE_URL = "https://bambaskawaffle.com";

/** Where the admin panel stores content: a branch of the site's own Git repository. */
export const CONTENT_REPO =
  process.env.GITHUB_REPO || "rebirthsoftware-code/Bambaska";
export const CONTENT_BRANCH = process.env.CONTENT_BRANCH || "content";
export const CONTENT_FILE = "content.json";
export const MEDIA_DIR = "media";

/** Uploads pass through a serverless function, whose request body is capped at 4.5 MB. */
export const MAX_UPLOAD_BYTES = 4 * 1024 * 1024;
