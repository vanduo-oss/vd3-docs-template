import { describe, expect, it } from "vitest";
import { domToMarkdown } from "@/shell/lib/html-to-markdown";
import { findNavParent } from "@/shell/composables/useNavParent";
import { flattenNav, type NavTree } from "@/nav";

describe("domToMarkdown", () => {
  it("converts headings, tables, and multi-tab code snippets while stripping UI chrome", () => {
    const container = document.createElement("div");
    container.className = "doc-content";

    const actions = document.createElement("div");
    actions.className = "doc-page-actions";
    actions.textContent = "Copy as Markdown";
    container.appendChild(actions);

    const h1 = document.createElement("h1");
    h1.textContent = "Button Reference";
    container.appendChild(h1);

    const p = document.createElement("p");
    p.textContent = "Use ";
    const code = document.createElement("code");
    code.textContent = "VdButton";
    p.appendChild(code);
    p.appendChild(document.createTextNode(" for actions. "));
    const link = document.createElement("a");
    link.href = "/guides/theming";
    link.textContent = "Theming guide";
    p.appendChild(link);
    container.appendChild(p);

    const table = document.createElement("table");
    const thead = document.createElement("thead");
    const hrow = document.createElement("tr");
    for (const label of ["Prop", "Type"]) {
      const th = document.createElement("th");
      th.textContent = label;
      hrow.appendChild(th);
    }
    thead.appendChild(hrow);
    table.appendChild(thead);
    const tbody = document.createElement("tbody");
    const brow = document.createElement("tr");
    for (const val of ["variant", '"primary" | "ink"']) {
      const td = document.createElement("td");
      td.textContent = val;
      brow.appendChild(td);
    }
    tbody.appendChild(brow);
    table.appendChild(tbody);
    container.appendChild(table);

    const snippet = document.createElement("div");
    snippet.className = "vd-code-snippet";
    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.textContent = "Hide Code";
    snippet.appendChild(toggle);
    const preHtml = document.createElement("pre");
    preHtml.setAttribute("data-lang", "html");
    const codeHtml = document.createElement("code");
    const span = document.createElement("span");
    span.textContent = '<button class="vd-btn">Save</button>';
    codeHtml.appendChild(span);
    preHtml.appendChild(codeHtml);
    snippet.appendChild(preHtml);

    const preVue = document.createElement("pre");
    preVue.setAttribute("data-lang", "vue");
    preVue.textContent = '<VdButton variant="primary">Save</VdButton>';
    snippet.appendChild(preVue);
    container.appendChild(snippet);

    const md = domToMarkdown(container, {
      title: "Button",
      url: "https://docs.example.com/components/button",
      section: "Components",
      updated: "2026-12-06",
    });

    expect(md).toContain('title: "Button"');
    expect(md).toContain('url: "https://docs.example.com/components/button"');
    expect(md).toContain('section: "Components"');
    expect(md).toContain("# Button Reference");
    expect(md).toContain("[Theming guide](https://docs.example.com/guides/theming)");
    expect(md).toContain("| Prop | Type |\n| --- | --- |\n| variant | \"primary\" \\| \"ink\" |");
    expect(md).toContain("```html\n<button class=\"vd-btn\">Save</button>\n```");
    expect(md).toContain("```vue\n<VdButton variant=\"primary\">Save</VdButton>\n```");
    expect(md).not.toContain("Copy as Markdown");
    expect(md).not.toContain("Hide Code");
  });
});

describe("NavPage.children helpers", () => {
  it("resolves parent page and flattens child sections", () => {
    const sample: NavTree = {
      pages: [
        {
          id: "bundle",
          title: "Bundle Index",
          route: "/bundle",
          keywords: ["bundle"],
          children: [
            {
              id: "sub-one",
              title: "Sub One",
              route: "/bundle/sub-one",
              keywords: ["sub"],
            },
          ],
        },
      ],
      tabs: [],
    };

    expect(findNavParent("/bundle/sub-one", sample)?.id).toBe("bundle");
    expect(findNavParent("/other", sample)).toBeNull();
    expect(flattenNav(sample).map((s) => s.id)).toEqual(["sub-one"]);
  });
});
