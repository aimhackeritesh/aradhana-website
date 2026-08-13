import fs from 'node:fs';
import path from 'node:path';

export type BlogPost = {
  slug: string;
  title: string;
  date: string; // ISO yyyy-mm-dd
  image: string;
};

const POSTS_DIR = path.join(process.cwd(), 'content', 'blog');

/**
 * Blog posts are one markdown file per post in /content/blog, each with
 * title / date / image front matter. Dr. Aradhana adds them through the CMS at
 * /admin, which commits a new file here and triggers a Netlify rebuild — so
 * this is read at build time, never at request time.
 *
 * Deliberately hand-parsed rather than pulling in gray-matter: the front matter
 * is three known scalar keys and nothing else.
 */
function parseFrontMatter(raw: string): Record<string, string> {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return {};
  const out: Record<string, string> = {};
  for (const line of match[1].split(/\r?\n/)) {
    const kv = line.match(/^([A-Za-z_][\w-]*):\s*(.*)$/);
    if (!kv) continue;
    let value = kv[2].trim();
    // strip surrounding quotes and unescape
    if (
      (value.startsWith('"') && value.endsWith('"') && value.length > 1) ||
      (value.startsWith("'") && value.endsWith("'") && value.length > 1)
    ) {
      value = value.slice(1, -1).replace(/\\"/g, '"').replace(/\\\\/g, '\\');
    }
    out[kv[1]] = value;
  }
  return out;
}

function loadPosts(): BlogPost[] {
  let files: string[] = [];
  try {
    files = fs.readdirSync(POSTS_DIR).filter((f) => f.endsWith('.md'));
  } catch {
    return []; // no content directory yet — render an empty blog rather than failing the build
  }

  return files
    .map((file) => {
      const fm = parseFrontMatter(fs.readFileSync(path.join(POSTS_DIR, file), 'utf8'));
      const slug = file.replace(/\.md$/, '');
      if (!fm.image) return null; // a post with no image has nothing to show
      return {
        slug,
        title: fm.title || 'Astrological insight',
        // CMS datetime widgets can emit a full timestamp; keep only the date part
        date: (fm.date || '').slice(0, 10),
        image: fm.image,
      } satisfies BlogPost;
    })
    .filter((p): p is BlogPost => p !== null)
    .sort((a, b) => (a.date === b.date ? b.slug.localeCompare(a.slug) : b.date.localeCompare(a.date)));
}

export const BLOG_POSTS: BlogPost[] = loadPosts();

export const getPostBySlug = (slug: string) => BLOG_POSTS.find((p) => p.slug === slug);
