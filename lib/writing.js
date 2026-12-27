// Articles live in content/writing/*.md, one file each. Everything here runs at
// build time only: pages receive finished HTML, so readers download no
// Markdown, maths or highlighting code. See content/writing/README.md.
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { imageSize } from "image-size";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import remarkSmartypants from "remark-smartypants";
import remarkRehype from "remark-rehype";
import rehypeSlug from "rehype-slug";
import rehypeKatex from "rehype-katex";
import rehypeHighlight from "rehype-highlight";
import rehypeStringify from "rehype-stringify";
import { visit, SKIP } from "unist-util-visit";

const DIR = path.join(process.cwd(), "content", "writing");
const SLUG = /^[a-z0-9][a-z0-9-]*\.md$/;

// Drafts show up under `npm run dev` and never reach a production build.
export const showDrafts = process.env.NODE_ENV === "development";

const textOf = (node) => (node.type === "text" ? node.value : (node.children || []).map(textOf).join(""));
const el = (tagName, properties, children = []) => ({ type: "element", tagName, properties, children });
const text = (value) => ({ type: "text", value });

const isoDate = (value) => (value instanceof Date ? value.toISOString().slice(0, 10) : String(value || ""));

function readFile(file) {
  const { data, content } = matter(fs.readFileSync(path.join(DIR, file), "utf8"));
  const slug = file.replace(/\.md$/, "");
  const date = isoDate(data.date);
  for (const key of ["title", "dek"]) if (!data[key]) throw new Error(`content/writing/${file}: "${key}" is missing`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error(`content/writing/${file}: "date" must look like 2027-01-15`);
  const words = content
    .replace(/<svg[\s\S]*?<\/svg>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .split(/\s+/)
    .filter((w) => /\w/.test(w)).length;
  return {
    meta: {
      slug,
      title: data.title,
      dek: data.dek,
      // For places without the page's design around them: search results, link
      // previews, RSS and the home page. Default to title and dek.
      fullTitle: data.fullTitle || data.title,
      description: data.description || data.dek,
      date,
      updated: isoDate(data.updated) || null,
      topic: data.topic || null,
      draft: Boolean(data.draft),
      minutes: data.minutes || Math.max(1, Math.round(words / 220)),
      // Has its own hand-designed page in pages/writing/<slug>.js
      page: Boolean(data.page),
      related: data.related || null,
      // First published elsewhere: { name: "Medium", url: "https://…" }
      original: data.original || null,
    },
    content,
  };
}

export function listArticles({ drafts = showDrafts } = {}) {
  if (!fs.existsSync(DIR)) return [];
  return fs
    .readdirSync(DIR)
    .filter((f) => SLUG.test(f))
    .map((f) => readFile(f).meta)
    .filter((a) => drafts || !a.draft)
    .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}

// Footnotes become notes in the margin (CSS moves them inline on phones). The
// checkbox gives phones a tap-to-open note without any JavaScript.
function rehypeMarginNotes() {
  return (tree) => {
    const notes = new Map();
    visit(tree, "element", (node, index, parent) => {
      if (!("dataFootnotes" in (node.properties || {}))) return undefined;
      visit(node, "element", (li) => {
        if (li.tagName !== "li") return;
        visit(li, "element", (a, i, p) => {
          if (a.properties && "dataFootnoteBackref" in a.properties) {
            p.children.splice(i, 1);
            return [SKIP, i];
          }
          return undefined;
        });
        const paragraphs = li.children.filter((c) => c.tagName === "p");
        notes.set(
          `#${li.properties.id}`,
          paragraphs.flatMap((p, i) => (i ? [el("br", {}), ...p.children] : p.children))
        );
      });
      parent.children.splice(index, 1);
      return [SKIP, index];
    });

    let n = 0;
    visit(tree, "element", (node, index, parent) => {
      const link = node.tagName === "sup" && node.children[0];
      if (!link || !link.properties || !("dataFootnoteRef" in link.properties)) return undefined;
      n += 1;
      const id = `note-${n}`;
      parent.children[index] = el("span", { className: ["note"] }, [
        el("input", { type: "checkbox", id, className: ["noteToggle"], ariaLabel: `Show note ${n}` }),
        el("label", { htmlFor: id, className: ["noteNum"] }, [text(String(n))]),
        el("span", { className: ["noteBody"], role: "note" }, [
          el("span", { className: ["noteIndex"], ariaHidden: "true" }, [text(String(n))]),
          ...structuredClone(notes.get(link.properties.href) || []),
        ]),
      ]);
      return SKIP;
    });
  };
}

// ![alt](/images/x.jpg "Caption") on its own line becomes a captioned figure,
// served through the site's image optimiser. Add #wide to the path to let it
// run into the margin.
function rehypeFigures() {
  const optimised = (src, w) => `/_next/image?url=${encodeURIComponent(src)}&w=${w}&q=80`;
  return (tree) => {
    visit(tree, "element", (node, index, parent) => {
      const only = node.tagName === "p" && node.children.length === 1 && node.children[0];
      if (!only || only.tagName !== "img") return undefined;
      const [src, hash] = only.properties.src.split("#");
      const wide = hash === "wide";
      const props = { src, alt: only.properties.alt || "", loading: "lazy", decoding: "async" };
      if (src.startsWith("/")) {
        const { width, height } = imageSize(fs.readFileSync(path.join(process.cwd(), "public", src)));
        Object.assign(props, { width, height });
        if (!src.endsWith(".svg")) {
          Object.assign(props, {
            src: optimised(src, 1200),
            srcSet: [640, 828, 1200, 1920].map((w) => `${optimised(src, w)} ${w}w`).join(", "),
            sizes: wide ? "(max-width: 1180px) 100vw, 988px" : "(max-width: 760px) 100vw, 680px",
          });
        }
      }
      parent.children[index] = el("figure", { className: wide ? ["wide"] : [] }, [
        el("img", props),
        ...(only.properties.title ? [el("figcaption", {}, [text(only.properties.title)])] : []),
      ]);
      return SKIP;
    });
  };
}

// Wide tables and code scroll inside their own box, reachable by keyboard.
// Links to other sites open in a new tab, like the rest of the site.
function rehypeTidy() {
  return (tree) => {
    visit(tree, "element", (node, index, parent) => {
      if (node.tagName === "table") {
        parent.children[index] = el("div", { className: ["tableWrap"], tabIndex: 0, role: "region", ariaLabel: "Table" }, [node]);
        return SKIP;
      }
      if (node.tagName === "pre") node.properties.tabIndex = 0;
      if (node.tagName === "a" && /^https?:/.test(node.properties.href || "")) {
        Object.assign(node.properties, { target: "_blank", rel: ["noopener", "noreferrer"] });
      }
      return undefined;
    });
  };
}

function rehypeContents() {
  return (tree, file) => {
    file.data.toc = tree.children.filter((c) => c.tagName === "h2").map((c) => ({ id: c.properties.id, label: textOf(c) }));
  };
}

export async function getArticle(slug) {
  const { meta, content } = readFile(`${slug}.md`);
  const file = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkMath)
    .use(remarkSmartypants, { dashes: false })
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeSlug)
    .use(rehypeContents)
    .use(rehypeKatex, { output: "mathml" })
    .use(rehypeHighlight)
    .use(rehypeMarginNotes)
    .use(rehypeFigures)
    .use(rehypeTidy)
    .use(rehypeStringify, { allowDangerousHtml: true })
    .process(content);
  return { ...meta, html: String(file), toc: file.data.toc };
}
