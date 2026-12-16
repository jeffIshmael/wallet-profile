import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Marked } from "marked";
import { CopyButton } from "@/components/CopyButton";
import { Footer, Nav } from "@/components/Site";
import { DOCS } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => DOCS.map((d) => ({ slug: d.slug ? [d.slug] : [] }));

type Props = { params: { slug?: string[] } };
const pageOf = ({ params }: Props) => DOCS.find((d) => d.slug === (params.slug ?? []).join("/"));

export function generateMetadata(props: Props): Metadata {
  return { title: pageOf(props)?.title };
}

const idOf = (text: string) => text.toLowerCase().replace(/<[^>]+>/g, "").replace(/&[^;]+;/g, "").replace(/[^\w]+/g, "-").replace(/^-|-$/g, "");
const toolIds = /^[a-z]+(_[a-z]+)+$/;

/** Our own files only, so the HTML can be trusted. */
function render(text: string) {
  const toc: { id: string; title: string; tool: boolean }[] = [];
  const marked = new Marked({
    renderer: {
      heading({ tokens, depth }) {
        const inner = this.parser.parseInline(tokens);
        const id = toolIds.test(inner) ? inner : idOf(inner);
        if (depth === 2 || toolIds.test(inner)) toc.push({ id, title: inner, tool: toolIds.test(inner) });
        return depth === 1 ? `<h1>${inner}</h1>` : `<h${depth} id="${id}"${toolIds.test(inner) ? ' class="tool"' : ""}>${inner}</h${depth}>`;
      },
      table(token) {
        const cells = (row: typeof token.header, tag: string) => `<tr>${row.map((c) => `<${tag}>${this.parser.parseInline(c.tokens)}</${tag}>`).join("")}</tr>`;
        const empty = token.header.every((c) => !c.text);
        return `<div class="table"><table>${empty ? "" : `<thead>${cells(token.header, "th")}</thead>`}<tbody>${token.rows.map((r) => cells(r, "td")).join("")}</tbody></table></div>`;
      },
    },
  });
  return { html: marked.parse(text, { async: false }), toc };
}

export default function DocsPage(props: Props) {
  const page = pageOf(props);
  if (!page) notFound();
  const file = `${page.slug || "index"}.md`;
  const text = readFileSync(join(process.cwd(), "public", "docs-md", file), "utf8");
  const { html, toc } = render(text);
  return (
    <>
      <Nav />
      <div className="wrap docs">
        <nav className="docs-nav" aria-label="Docs">
          {DOCS.map((d) => (
            <Link key={d.slug} href={d.slug ? `/docs/${d.slug}` : "/docs"} aria-current={d.slug === page.slug ? "page" : undefined}>
              {d.title}
            </Link>
          ))}
        </nav>
        <main>
          <div className="docs-tools">
            <CopyButton text={text} label="Copy page for an agent" />
            <a href={`/docs-md/${file}`}>View as Markdown</a>
          </div>
          <article className="prose" dangerouslySetInnerHTML={{ __html: html }} />
        </main>
        <aside className="docs-toc" aria-label="On this page">
          <p>On this page</p>
          {toc.map((t) => (
            <a key={t.id} href={`#${t.id}`} className={t.tool ? "toc-tool" : undefined}>
              {t.title.replace(/&#39;/g, "’")}
            </a>
          ))}
        </aside>
      </div>
      <Footer />
    </>
  );
}
