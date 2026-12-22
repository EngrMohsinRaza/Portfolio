import type { NextConfig } from "next";
import { siteConfig } from "./src/data/site";

const nextConfig: NextConfig = {
  /**
   * 📄 NICE DOWNLOAD NAME FOR YOUR RESUME
   * Without this, the file is saved on a visitor's computer as plain
   * "resume.pdf". With it, it is saved as the name set in
   * src/data/site.ts → resume.fileName (e.g. "Muhammad-Mohsin-Raza-Resume.pdf").
   * "View Resume" still opens the PDF in the browser as before.
   */
  async headers() {
    const { path, fileName } = siteConfig.resume;

    // Only applies when the resume is a file on this site (path starts with "/").
    if (!path.startsWith("/")) return [];

    const safeName = fileName.replace(/["\\\r\n]/g, "");

    return [
      {
        source: path,
        headers: [
          {
            key: "Content-Disposition",
            value: `inline; filename="${safeName}"`,
          },
        ],
      },
    ];
  },
};

export default nextConfig;
