import { readFile } from "node:fs/promises";
import path from "node:path";
import { PDFDocument } from "pdf-lib";
import { siteConfig } from "@/data/site";

/**
 * 📄 RESUME DETAILS, READ FROM THE PDF ITSELF
 * -----------------------------------------------------------------------------
 * Reads the number of pages and the "last modified" date straight from
 * public/resume.pdf — so when you swap in a new resume you never have to type
 * "Updated <month year>" or the page count by hand.
 *
 * ⚙️ Runs on the SERVER while the site is being built (it is called from
 *    src/app/page.tsx). Visitors download nothing extra.
 *
 * Rules:
 *  - A value typed in src/data/site.ts (resume.pages / resume.updated) always
 *    wins over the automatic one.
 *  - If the PDF can't be read for any reason, that piece of text is simply left
 *    out of the caption. The site never breaks and never shows a wrong date.
 */
export interface ResumeMeta {
  /** e.g. "2 pages" — empty string when unknown */
  pages: string;
  /** e.g. "August 2026" — empty string when unknown */
  updated: string;
}

export async function getResumeMeta(): Promise<ResumeMeta> {
  let pages: string = siteConfig.resume.pages;
  let updated: string = siteConfig.resume.updated;

  // Nothing to read if both values were typed in by hand, or if the resume is
  // an external link (only files that live in /public can be read here).
  const needsPdf = !pages || !updated;
  const isLocalFile = siteConfig.resume.path.startsWith("/");

  if (needsPdf && isLocalFile) {
    try {
      const file = path.join(process.cwd(), "public", siteConfig.resume.path);
      const bytes = await readFile(file);

      const pdf = await PDFDocument.load(bytes, {
        ignoreEncryption: true,
        // Important: stops the library from stamping "today" over the real dates.
        updateMetadata: false,
      });

      if (!pages) {
        const count = pdf.getPageCount();
        pages = `${count} ${count === 1 ? "page" : "pages"}`;
      }

      if (!updated) {
        const date = pdf.getModificationDate() ?? pdf.getCreationDate();
        if (date && !Number.isNaN(date.getTime())) {
          updated = date.toLocaleDateString("en-US", {
            month: "long",
            year: "numeric",
            timeZone: "UTC",
          });
        }
      }
    } catch {
      // Unreadable / missing PDF → leave the unknown parts blank (see above).
    }
  }

  return { pages, updated };
}
