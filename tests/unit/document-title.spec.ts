import { describe, expect, it } from "vitest";
import { docsConfig } from "@/docs.config";
import { docsDocumentTitle } from "@/shell/lib/document-title";

describe("docs document title", () => {
  it("matches site.name on /", () => {
    expect(docsDocumentTitle("/")).toBe(docsConfig.site.name);
  });

  it("formats subpage titles with site.titleSuffix", () => {
    expect(docsDocumentTitle("/guides/getting-started", "Getting Started")).toBe(
      `Getting Started — ${docsConfig.site.titleSuffix}`,
    );
    expect(docsDocumentTitle("/unknown")).toBe(docsConfig.site.taglineTitle);
  });
});
