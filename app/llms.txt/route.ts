import { blogCategories, getAllPosts } from "@/lib/blog";
import { collections, isInStock, products } from "@/lib/products";
import { brandFacts, site } from "@/lib/site";

export const dynamic = "force-static";

const url = (path: string) => `${site.url}${path === "/" ? "" : path}`;
/** One line of text: no line breaks, so each entry stays a single list item. */
const line = (text: string) => text.replace(/\s+/g, " ").trim();

/** llms.txt (llmstxt.org): a plain summary of the site for AI search and assistants. Built from the same data as the pages. */
export function GET() {
  const posts = getAllPosts();
  const inStock = products.filter(isInStock);

  const body = `# ${site.name}

> ${site.tagline}. ${site.description}

## About ${site.name}

- ${brandFacts.base}
- ${brandFacts.soldBy}. ${brandFacts.dispatchedBy}.
- ${brandFacts.returns}
- ${brandFacts.packing}
- ${brandFacts.authenticity}
- Brands: ${brandFacts.brands.join(", ")}

## Pages

- [Home](${url("/")}): ${line(site.description)}
- [Shop](${url("/shop")}): every ${site.name} bundle in one place: Nice Smile toothpaste, XHC haircare, Mucky Pup dog shampoo, XBC liquid talc and more, each linking to its Amazon listing
- [Blog](${url("/blog")}): practical guides in ${blogCategories.length} categories (${blogCategories.map((c) => c.name).join(", ")})
- [About](${url("/about")}): UK-based ${site.name} bundles genuine Nice Smile toothpaste, XHC haircare and everyday essentials into value multi-packs, packed by ${site.name} and dispatched by Amazon
- [FAQ](${url("/faq")}): buying on Amazon, delivery, 30-day returns, Nice Smile toothpaste, XHC haircare and everyday essentials

## Collections

${collections.map((c) => `- [${c.title}](${url(`/collections/${c.slug}`)}): ${line(c.seoDescription)}`).join("\n")}

## Products

${inStock.map((p) => `- [${p.seoName ?? p.name}](${url(`/shop/${p.slug}`)}): ${line(p.summary)}`).join("\n")}

## Guides

${posts.length ? posts.map((p) => `- [${p.title}](${url(`/blog/${p.slug}`)}): ${line(p.description)}`).join("\n") : "- New guides are published regularly."}
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
