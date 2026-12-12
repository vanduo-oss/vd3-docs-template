import { describe, expect, it } from "vitest";
import {
  allowlistedEntry,
  buildLlmsIndex,
  classifyMarkdownRequest,
  markdownFromHtml,
  normalizeRequestPath,
  routeFromMdPath,
  toMdRoute,
} from "../../scripts/shell/markdown-corpus.mjs";

describe("markdown corpus routes", () => {
  it("maps index and nested routes", () => {
    expect(toMdRoute("/")).toBe("/index.md");
    expect(toMdRoute("/components/button")).toBe("/components/button.md");
    expect(routeFromMdPath("/index.md")).toBe("/");
    expect(routeFromMdPath("/components/button.md")).toBe(
      "/components/button",
    );
    expect(routeFromMdPath("/.md")).toBeNull();
    expect(routeFromMdPath("/foo/../bar.md")).toBeNull();
    expect(
      allowlistedEntry(
        [{ title: "Button", route: "/components/button", section: "Components" }],
        "/components/button.md",
      )?.title,
    ).toBe("Button");
    expect(
      allowlistedEntry(
        [{ title: "Secret", route: "/secret", section: "X" }],
        "/does-not-exist.md",
      ),
    ).toBeNull();
    expect(classifyMarkdownRequest("/llms.txt")).toBe("llms");
    expect(classifyMarkdownRequest("/llms-full.txt")).toBe("llms-full");
    expect(classifyMarkdownRequest("/components/button.md")).toBe("md");
    expect(classifyMarkdownRequest("/effects/surfaces")).toBeNull();
  });

  it("strips the vite base and rejects traversal", () => {
    expect(normalizeRequestPath("/docs/llms.txt?x=1", "/docs/")).toBe(
      "/llms.txt",
    );
    expect(normalizeRequestPath("/components/button.md", "/")).toBe(
      "/components/button.md",
    );
    expect(normalizeRequestPath("/../llms.txt", "/")).toBeNull();
    expect(normalizeRequestPath("/%2e%2e/llms.txt", "/")).toBeNull();
  });

  it("builds the llms index from grouped entries", () => {
    const groups = [
      {
        heading: "Components",
        items: [
          {
            title: "Button",
            route: "/components/button",
            section: "Components",
          },
        ],
      },
    ];
    const summaries = new Map([["/components/button", "A button."]]);
    const llms = buildLlmsIndex({
      siteName: "Docs",
      description: "Reference",
      baseUrl: "https://example.com",
      groups,
      summaries,
    });
    expect(llms).toContain("# Docs");
    expect(llms).toContain(
      "- [Button](https://example.com/components/button.md): A button.",
    );
    expect(llms.endsWith("\n")).toBe(true);
  });

  it("converts prerendered html from .doc-content", () => {
    const md = markdownFromHtml(
      `<div class="doc-content"><h1>Button</h1><p>Hello</p></div>`,
      {
        title: "Button",
        url: "https://example.com/components/button",
        section: "Components",
      },
    );
    expect(md.startsWith("---\n")).toBe(true);
    expect(md).toContain('title: "Button"');
    expect(md).toContain("Hello");
  });
});
